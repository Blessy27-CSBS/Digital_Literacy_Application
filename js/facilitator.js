// GramaGuide — Facilitator Mode Export / Import Validator & Helpers
// Enforces strict schema, type, and size validation on imported learner progress JSON.
// Works offline with zero network calls and never executes imported content.

(function (global) {
  const EXPORT_SCHEMA = "gramaguide-progress-v1";
  const MAX_IMPORT_BYTES = 512 * 1024; // 512 KB limit
  const MAX_PROFILES = 50;
  const ALLOWED_AVATARS = ["🌾", "👩", "👨", "👵", "👴", "👧", "👦", "🏪", "👨‍🌾", "👩‍🌾", "🧑", "📚"];
  const ALLOWED_FAMILY_ROLES = new Set(["grandparent", "parent", "child", "farmer", "shopkeeper"]);
  const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);

  function sanitizePlainText(input, maxLen = 30) {
    return String(input || "")
      .replace(/[\u0000-\u001F\u007F<>]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, maxLen);
  }

  function isPlainObject(val) {
    return Boolean(val) && typeof val === "object" && !Array.isArray(val);
  }

  function hasUnsafeKeys(obj) {
    if (!obj || typeof obj !== "object") return false;
    if (Array.isArray(obj)) return obj.some(hasUnsafeKeys);
    for (const k of Object.keys(obj)) {
      if (UNSAFE_KEYS.has(k)) return true;
      if (hasUnsafeKeys(obj[k])) return true;
    }
    return false;
  }

  function validateAndSanitizeImport(rawInput) {
    if (typeof rawInput === "string") {
      if (!rawInput.trim()) {
        return { ok: false, errorCode: "empty_input", error: "Import input is empty." };
      }
      if (rawInput.length > MAX_IMPORT_BYTES) {
        return { ok: false, errorCode: "too_large", error: "Import data exceeds the 512 KB limit." };
      }
    }

    let parsed;
    try {
      parsed = typeof rawInput === "string" ? JSON.parse(rawInput) : rawInput;
    } catch (_) {
      return { ok: false, errorCode: "invalid_json", error: "Invalid JSON syntax." };
    }

    if (hasUnsafeKeys(parsed)) {
      return { ok: false, errorCode: "unsafe_keys", error: "Unsafe object keys rejected." };
    }

    if (!isPlainObject(parsed) || parsed.schema !== EXPORT_SCHEMA || !Array.isArray(parsed.profiles)) {
      return { ok: false, errorCode: "bad_schema", error: "Expected schema 'gramaguide-progress-v1' with a profiles array." };
    }

    if (parsed.profiles.length === 0 || parsed.profiles.length > MAX_PROFILES) {
      return { ok: false, errorCode: "profile_count", error: `Profiles count must be between 1 and ${MAX_PROFILES}.` };
    }

    const sanitizedProfiles = [];
    for (const rawProf of parsed.profiles) {
      if (!isPlainObject(rawProf)) {
        return { ok: false, errorCode: "invalid_profile", error: "Each profile must be an object." };
      }
      const id = String(rawProf.id || "").trim();
      if (!/^[a-zA-Z0-9_-]{1,40}$/.test(id)) {
        return { ok: false, errorCode: "invalid_profile_id", error: "Profile id has invalid characters." };
      }
      const name = sanitizePlainText(rawProf.name, 30) || "Learner";
      const avatar = ALLOWED_AVATARS.includes(rawProf.avatar) ? rawProf.avatar : "🌾";
      const createdAt = typeof rawProf.createdAt === "string" && !isNaN(Date.parse(rawProf.createdAt))
        ? rawProf.createdAt
        : new Date().toISOString();

      // Lesson IDs: only allow safe lesson id format (l_<cat>_<num>)
      const rawLessons = Array.isArray(rawProf.completedLessons) ? rawProf.completedLessons : [];
      if (rawLessons.length > 200) {
        return { ok: false, errorCode: "too_many_lessons", error: "Too many lesson entries in profile." };
      }
      const completedLessons = Array.from(new Set(
        rawLessons
          .filter((x) => typeof x === "string" && /^l_[a-z]+_\d{1,3}$/.test(x))
      ));

      // Quiz scores: keys q<num>, values 0 or 1
      const quizScores = {};
      if (isPlainObject(rawProf.quizScores)) {
        const qKeys = Object.keys(rawProf.quizScores);
        if (qKeys.length > 200) {
          return { ok: false, errorCode: "too_many_quizzes", error: "Too many quiz entries in profile." };
        }
        for (const qk of qKeys) {
          if (/^q\d{1,4}$/.test(qk) && (rawProf.quizScores[qk] === 0 || rawProf.quizScores[qk] === 1 || typeof rawProf.quizScores[qk] === "boolean")) {
            quizScores[qk] = rawProf.quizScores[qk] ? 1 : 0;
          }
        }
      }

      // Mission completion dates: YYYY-MM-DD
      const rawMissions = Array.isArray(rawProf.missionDates) ? rawProf.missionDates : [];
      if (rawMissions.length > 2000) {
        return { ok: false, errorCode: "too_many_missions", error: "Too many mission date entries." };
      }
      const missionDates = Array.from(new Set(
        rawMissions.filter((d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d))
      ));

      // Family checklists: allowed roles -> boolean indices
      const familyChecklists = {};
      if (isPlainObject(rawProf.familyChecklists)) {
        for (const role of Object.keys(rawProf.familyChecklists)) {
          if (!ALLOWED_FAMILY_ROLES.has(role) || !isPlainObject(rawProf.familyChecklists[role])) continue;
          familyChecklists[role] = {};
          for (const idx of Object.keys(rawProf.familyChecklists[role])) {
            if (/^\d{1,2}$/.test(idx)) {
              familyChecklists[role][idx] = !!rawProf.familyChecklists[role][idx];
            }
          }
        }
      }

      // Confidence checks (forward-compatible for Stage 6, strictly sanitized)
      const rawChecks = Array.isArray(rawProf.confidenceChecks) ? rawProf.confidenceChecks : [];
      const confidenceChecks = rawChecks.slice(0, 50).filter(isPlainObject).map((c) => {
        const ans = Array.isArray(c.answers)
          ? c.answers.slice(0, 5).map((n) => Math.max(1, Math.min(5, parseInt(n, 10) || 1)))
          : [];
        return {
          id: sanitizePlainText(c.id || "", 60),
          timing: c.timing === "after" ? "after" : "before",
          answers: ans,
          avgScore: ans.length ? Number((ans.reduce((a, b) => a + b, 0) / ans.length).toFixed(2)) : 0,
          createdAt: typeof c.createdAt === "string" && !isNaN(Date.parse(c.createdAt))
            ? c.createdAt
            : new Date().toISOString()
        };
      });

      sanitizedProfiles.push({
        id,
        name,
        avatar,
        createdAt,
        completedLessons,
        quizScores,
        missionDates,
        familyChecklists,
        confidenceChecks
      });
    }

    return {
      ok: true,
      payload: {
        schema: EXPORT_SCHEMA,
        exportedAt: typeof parsed.exportedAt === "string" ? parsed.exportedAt : new Date().toISOString(),
        profiles: sanitizedProfiles
      }
    };
  }

  const api = {
    EXPORT_SCHEMA,
    MAX_IMPORT_BYTES,
    MAX_PROFILES,
    ALLOWED_AVATARS,
    sanitizePlainText,
    validateAndSanitizeImport
  };

  global.GramaFacilitator = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);

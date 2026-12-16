// GramaGuide — Consolidated IndexedDB Progress Manager & Digital Confidence Calculator
// Single source of truth in IndexedDB (GramaGuideDB v2) with synchronous localStorage mirror

const DB_NAME = "GramaGuideDB";
const DB_VERSION = 2;

let dbInstance = null;
let initPromise = null;

function getActiveProfileId() {
  return localStorage.getItem("grama_active_profile") || "default";
}

function getProfileScopedLSKey(baseKey, profileId) {
  const pid = profileId || getActiveProfileId();
  return pid === "default" ? baseKey : `${baseKey}__${pid}`;
}

// Initialize & migrate IndexedDB (v1 -> v2)
function initDB() {
  if (dbInstance) return Promise.resolve(dbInstance);
  if (initPromise) return initPromise;

  initPromise = new Promise((resolve) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      const tx = event.target.transaction;

      // 1. Create v2 stores
      if (!db.objectStoreNames.contains("profiles")) {
        db.createObjectStore("profiles", { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains("learnerProgress")) {
        const lp = db.createObjectStore("learnerProgress", { keyPath: "id" });
        lp.createIndex("byProfile", "profileId", { unique: false });
      }
      if (!db.objectStoreNames.contains("learnerQuizzes")) {
        const lq = db.createObjectStore("learnerQuizzes", { keyPath: "id" });
        lq.createIndex("byProfile", "profileId", { unique: false });
      }
      if (!db.objectStoreNames.contains("missions")) {
        const ms = db.createObjectStore("missions", { keyPath: "id" });
        ms.createIndex("byProfile", "profileId", { unique: false });
      }
      if (!db.objectStoreNames.contains("confidenceChecks")) {
        const cc = db.createObjectStore("confidenceChecks", { keyPath: "id" });
        cc.createIndex("byProfile", "profileId", { unique: false });
      }
      if (!db.objectStoreNames.contains("settings")) {
        db.createObjectStore("settings", { keyPath: "key" });
      }

      // Seed default profile if missing
      const profileStore = tx.objectStore("profiles");
      const defReq = profileStore.get("default");
      defReq.onsuccess = () => {
        if (!defReq.result) {
          profileStore.put({
            id: "default",
            name: "Learner 1",
            avatar: "🌾",
            createdAt: new Date().toISOString()
          });
        }
      };

      // 2. Migrate v1 `progress` -> `learnerProgress` before removing v1 store
      if (db.objectStoreNames.contains("progress")) {
        const oldProgReq = tx.objectStore("progress").getAll();
        oldProgReq.onsuccess = () => {
          const rows = oldProgReq.result || [];
          const newProgStore = tx.objectStore("learnerProgress");
          rows.forEach((r) => {
            if (r && r.lessonId) {
              newProgStore.put({
                id: `default:${r.lessonId}`,
                profileId: "default",
                lessonId: r.lessonId,
                completed: r.completed !== false,
                score: typeof r.score === "number" ? r.score : 100,
                completedAt: r.completedAt || new Date().toISOString()
              });
            }
          });
          db.deleteObjectStore("progress");
        };
      }

      // 3. Migrate v1 `quizResults` -> `learnerQuizzes` before removing v1 store
      if (db.objectStoreNames.contains("quizResults")) {
        const oldQuizReq = tx.objectStore("quizResults").getAll();
        oldQuizReq.onsuccess = () => {
          const rows = oldQuizReq.result || [];
          const newQuizStore = tx.objectStore("learnerQuizzes");
          rows.forEach((r) => {
            if (r && r.quizId) {
              newQuizStore.put({
                id: `default:${r.quizId}`,
                profileId: "default",
                quizId: r.quizId,
                correct: !!r.correct,
                timestamp: r.timestamp || new Date().toISOString()
              });
            }
          });
          db.deleteObjectStore("quizResults");
        };
      }

      // 4. Remove unused v1 stores (`lessons`, `syncQueue`, `users`)
      if (db.objectStoreNames.contains("lessons")) {
        db.deleteObjectStore("lessons");
      }
      if (db.objectStoreNames.contains("syncQueue")) {
        db.deleteObjectStore("syncQueue");
      }
      if (db.objectStoreNames.contains("users")) {
        db.deleteObjectStore("users");
      }
    };

    request.onsuccess = async (event) => {
      dbInstance = event.target.result;
      await hydrateFromDB(dbInstance);
      resolve(dbInstance);
    };

    request.onerror = (event) => {
      console.error("IndexedDB error:", event.target.error);
      resolve(null); // Fallback gracefully to localStorage if IDB is blocked
    };
  });

  return initPromise;
}

// Reconcile IndexedDB <-> localStorage mirror so there is one consolidated state
async function hydrateFromDB(db) {
  if (!db) return;
  const profileId = getActiveProfileId();

  try {
    // Ensure active profile record exists
    const pTx = db.transaction(["profiles"], "readwrite");
    const pStore = pTx.objectStore("profiles");
    const pGet = await idbReq(pStore.get(profileId));
    if (!pGet) {
      pStore.put({
        id: profileId,
        name: profileId === "default" ? "Learner 1" : profileId,
        avatar: "🌾",
        createdAt: new Date().toISOString()
      });
    }

    // Read lessons & quizzes from IDB
    const tx = db.transaction(["learnerProgress", "learnerQuizzes"], "readwrite");
    const progStore = tx.objectStore("learnerProgress");
    const quizStore = tx.objectStore("learnerQuizzes");

    const dbProgRows = await idbReq(progStore.index("byProfile").getAll(profileId));
    const dbQuizRows = await idbReq(quizStore.index("byProfile").getAll(profileId));

    const dbLessonIds = new Set(dbProgRows.map((r) => r.lessonId));
    const lsLessonIds = getLocalProgressList();

    // Backfill any localStorage-only lessons into IDB
    lsLessonIds.forEach((lessonId) => {
      if (!dbLessonIds.has(lessonId)) {
        dbLessonIds.add(lessonId);
        progStore.put({
          id: `${profileId}:${lessonId}`,
          profileId,
          lessonId,
          completed: true,
          score: 100,
          completedAt: new Date().toISOString()
        });
      }
    });

    // Backfill any localStorage-only quiz scores into IDB
    const dbQuizMap = {};
    dbQuizRows.forEach((r) => {
      dbQuizMap[r.quizId] = r.correct ? 1 : 0;
    });
    const lsQuizMap = getLocalQuizScores();
    Object.keys(lsQuizMap).forEach((quizId) => {
      if (dbQuizMap[quizId] === undefined) {
        const isCorrect = lsQuizMap[quizId] === 1;
        dbQuizMap[quizId] = isCorrect ? 1 : 0;
        quizStore.put({
          id: `${profileId}:${quizId}`,
          profileId,
          quizId,
          correct: isCorrect,
          timestamp: new Date().toISOString()
        });
      }
    });

    // Sync localStorage mirror from consolidated DB state
    localStorage.setItem(getProfileScopedLSKey("grama_completed_lessons", profileId), JSON.stringify(Array.from(dbLessonIds)));
    localStorage.setItem(getProfileScopedLSKey("grama_quiz_scores", profileId), JSON.stringify(dbQuizMap));

    // Sync missions store <-> localStorage mirror
    const mTx = db.transaction(["missions"], "readwrite");
    const mStore = mTx.objectStore("missions");
    const dbMissionRows = await idbReq(mStore.index("byProfile").getAll(profileId));
    const dbMissionDates = new Set(dbMissionRows.map((r) => r.dateKey).filter(Boolean));
    const lsMissionDates = getMissionDatesCompleted(profileId);
    lsMissionDates.forEach((dateKey) => {
      if (!dbMissionDates.has(dateKey)) {
        dbMissionDates.add(dateKey);
        mStore.put({
          id: `${profileId}:${dateKey}`,
          profileId,
          dateKey,
          missionId: "restored",
          completed: true,
          completedAt: new Date().toISOString()
        });
      }
    });
    localStorage.setItem(getProfileScopedLSKey("grama_mission_dates", profileId), JSON.stringify(Array.from(dbMissionDates).sort()));

    // Sync profiles store -> localStorage list
    const allProfTx = db.transaction(["profiles"], "readonly");
    const allProfs = await idbReq(allProfTx.objectStore("profiles").getAll());
    if (Array.isArray(allProfs) && allProfs.length > 0) {
      localStorage.setItem("grama_profiles_list", JSON.stringify(allProfs));
    }

    // Sync confidenceChecks store <-> localStorage mirror
    const ccTx = db.transaction(["confidenceChecks"], "readwrite");
    const ccStore = ccTx.objectStore("confidenceChecks");
    const dbChecks = await idbReq(ccStore.index("byProfile").getAll(profileId));
    const lsChecks = getConfidenceChecks(profileId);
    const byCheckId = new Map();
    dbChecks.forEach((r) => { if (r && r.id) byCheckId.set(r.id, r); });
    lsChecks.forEach((r) => {
      if (r && r.id && !byCheckId.has(r.id)) {
        const rec = {
          id: r.id,
          profileId,
          timing: r.timing === "after" ? "after" : "before",
          answers: Array.isArray(r.answers) ? r.answers : [],
          avgScore: typeof r.avgScore === "number" ? r.avgScore : 0,
          createdAt: r.createdAt || new Date().toISOString()
        };
        byCheckId.set(rec.id, rec);
        ccStore.put(rec);
      }
    });
    const mergedChecks = Array.from(byCheckId.values()).sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    localStorage.setItem(getProfileScopedLSKey("grama_confidence_checks", profileId), JSON.stringify(mergedChecks));
  } catch (e) {
    console.warn("[GramaProgress] Hydration warning:", e);
  }
}

function idbReq(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Mark lesson as completed
async function markLessonCompleted(lessonId, score = 100) {
  const profileId = getActiveProfileId();
  const record = {
    id: `${profileId}:${lessonId}`,
    profileId,
    lessonId,
    completed: true,
    score,
    completedAt: new Date().toISOString()
  };

  // Update synchronous mirror immediately so callers/navigation see completion right away
  const progressList = getLocalProgressList();
  if (!progressList.includes(lessonId)) {
    progressList.push(lessonId);
    localStorage.setItem(getProfileScopedLSKey("grama_completed_lessons", profileId), JSON.stringify(progressList));
  }

  calculateDigitalConfidence();
  checkBadgeUnlocks();

  // Persist in IndexedDB
  const db = await initDB();
  if (db) {
    try {
      const tx = db.transaction(["learnerProgress"], "readwrite");
      tx.objectStore("learnerProgress").put(record);
    } catch (e) {
      console.warn("Could not write to IndexedDB learnerProgress store", e);
    }
  }
}

function isLessonCompleted(lessonId) {
  return getLocalProgressList().includes(lessonId);
}

// Legacy lesson ID -> merged category lookup so saved progress for removed lessons stays valid
const LEGACY_LESSON_CATEGORIES = {
  l_phone_4: "phone_internet",
  l_net_1: "phone_internet",
  l_net_2: "phone_internet",
  l_net_3: "phone_internet",
  l_net_4: "phone_internet",
  l_pay_1: "payments",
  l_gov_1: "daily_life",
  l_gov_2: "daily_life",
  l_gov_3: "daily_life",
  l_gov_4: "daily_life",
  l_gov_5: "daily_life",
  l_farm_1: "daily_life",
  l_farm_2: "daily_life",
  l_farm_4: "daily_life",
  l_farm_5: "daily_life",
  l_biz_1: "business",
  l_biz_3: "business",
  l_biz_4: "business",
  l_comm_3: "daily_life",
  l_comm_4: "daily_life",
  l_maps_2: "daily_life",
  l_maps_3: "daily_life",
  l_ai_1: "safety",
  l_ai_2: "phone_internet",
  l_ai_3: "daily_life",
  l_ai_4: "daily_life"
};

function getLocalProgressList() {
  try {
    const raw = localStorage.getItem(getProfileScopedLSKey("grama_completed_lessons"));
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

// Completed IDs filtered to current active curriculum (never exceeds active lesson count)
function getActiveCompletedList() {
  const lessons = window.LESSONS_DATA || [];
  if (lessons.length === 0) return getLocalProgressList();
  const activeIds = new Set(lessons.map((l) => l.id));
  return getLocalProgressList().filter((id) => activeIds.has(id));
}

function getLocalQuizScores() {
  try {
    const raw = localStorage.getItem(getProfileScopedLSKey("grama_quiz_scores"));
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

// Save Quiz Score
async function saveQuizResult(quizId, isCorrect) {
  const db = await initDB();
  const profileId = getActiveProfileId();
  const scores = getLocalQuizScores();
  scores[quizId] = isCorrect ? 1 : 0;
  localStorage.setItem(getProfileScopedLSKey("grama_quiz_scores", profileId), JSON.stringify(scores));

  if (db) {
    try {
      const tx = db.transaction(["learnerQuizzes"], "readwrite");
      tx.objectStore("learnerQuizzes").put({
        id: `${profileId}:${quizId}`,
        profileId,
        quizId,
        correct: !!isCorrect,
        timestamp: new Date().toISOString()
      });
    } catch (e) {
      console.warn("Quiz DB write error", e);
    }
  }

  calculateDigitalConfidence();
  checkBadgeUnlocks();
}

// Calculate Digital Confidence Score (0 to 100)
// Preserves legacy completed lesson IDs via LEGACY_LESSON_CATEGORIES without overflowing active counts
function calculateDigitalConfidence() {
  const completedAll = getLocalProgressList();
  const activeCompleted = getActiveCompletedList();
  const lessons = window.LESSONS_DATA || [];
  let score = 0;

  const catCount = {};
  completedAll.forEach((id) => {
    const l = lessons.find((x) => x.id === id);
    const cat = l ? l.category : LEGACY_LESSON_CATEGORIES[id];
    if (cat) {
      catCount[cat] = (catCount[cat] || 0) + 1;
    }
  });

  if (catCount["phone_internet"]) score += Math.min(20, catCount["phone_internet"] * 4);
  if (catCount["payments"]) score += Math.min(20, catCount["payments"] * 5);
  if (catCount["safety"]) score += Math.min(25, catCount["safety"] * 3);
  if (catCount["daily_life"]) score += Math.min(15, catCount["daily_life"] * 3);
  if (catCount["business"]) score += Math.min(10, catCount["business"] * 5);

  const quizzes = getLocalQuizScores();
  const correctQuizCount = Object.values(quizzes).filter((x) => x === 1).length;
  score += Math.min(10, correctQuizCount * 1);

  const finalScore = Math.min(100, Math.round(score));
  localStorage.setItem(getProfileScopedLSKey("grama_confidence_score"), finalScore.toString());

  let levelKey = "levelBeginner";
  if (finalScore >= 80) levelKey = "levelChampion";
  else if (finalScore >= 50) levelKey = "levelConfident";
  else if (finalScore >= 20) levelKey = "levelExplorer";

  localStorage.setItem(getProfileScopedLSKey("grama_user_level"), levelKey);

  updateConfidenceUI(finalScore, levelKey, activeCompleted.length, correctQuizCount);
  return { score: finalScore, levelKey };
}

function updateConfidenceUI(score, levelKey, completedCount, quizCount) {
  const bar = document.getElementById("confidence-progress-bar");
  const num = document.getElementById("confidence-number");
  const badge = document.getElementById("confidence-level-badge");
  const compEl = document.getElementById("stats-completed-count");
  const quizEl = document.getElementById("stats-quiz-count");

  if (bar) bar.style.width = `${score}%`;
  if (num) num.textContent = `${score} / 100`;
  if (badge) badge.textContent = window.t(levelKey);
  if (compEl) compEl.textContent = completedCount.toString();
  if (quizEl) quizEl.textContent = quizCount.toString();
}

// Badges system
const BADGES = [
  {
    id: "badge_first",
    name: { en: "First Lesson", ta: "முதல் பாடம்", hi: "पहला पाठ" },
    icon: "🏅",
    desc: { en: "Completed your very first lesson", ta: "உங்கள் முதல் பாடத்தை முடித்தீர்கள்", hi: "अपना पहला पाठ पूरा किया" }
  },
  {
    id: "badge_phone",
    name: { en: "Phone Starter", ta: "போன் தொடக்கநிலை", hi: "फोन आरंभकर्ता" },
    icon: "📱",
    desc: { en: "Mastered making calls & messages", ta: "அழைப்பு மற்றும் செய்தி அனுப்ப கற்றீர்கள்", hi: "कॉल और मैसेज करना सीख लिया" }
  },
  {
    id: "badge_pay",
    name: { en: "Payment Learner", ta: "கட்டண பயிலுநர்", hi: "पेमेंट सीखने वाला" },
    icon: "💳",
    desc: { en: "Practiced UPI payments safely", ta: "பாதுகாப்பாக UPI பணம் செலுத்த கற்றீர்கள்", hi: "सुरक्षित यूपीआई पेमेंट सीखा" }
  },
  {
    id: "badge_safety",
    name: { en: "Safety Champion", ta: "பாதுகாப்பு சாம்பியன்", hi: "सुरक्षा रक्षक" },
    icon: "🛡️",
    desc: { en: "Learned never to share OTP & spot scams", ta: "OTP பகிராமல் இருக்க மற்றும் மோசடிகளைத் தடுக்க கற்றீர்கள்", hi: "ओटीपी न बताना और फ्रॉड पहचानना सीखा" }
  },
  {
    id: "badge_kisan",
    name: { en: "Smart Kisan", ta: "ஸ்மார்ட் உழவர்", hi: "स्मार्ट किसान" },
    icon: "🌾",
    desc: { en: "Practiced taking sick-crop photos", ta: "பயிர் நோயை படம் பிடிக்க கற்றீர்கள்", hi: "बीमार फसल की फोटो खींचना सीखा" }
  },
  {
    id: "badge_vyapar",
    name: { en: "Smart Vyapar", ta: "ஸ்மார்ட் வணிகர்", hi: "स्मार्ट व्यापारी" },
    icon: "🏪",
    desc: { en: "Learned digital khata & spotting fake screenshots", ta: "டிஜிட்டல் கணக்கு மற்றும் போலி ஸ்கிரீன்ஷாட் தடுக்க கற்றீர்கள்", hi: "डिजिटल खाता और नकली स्क्रीनशॉट पहचानना सीखा" }
  },
  {
    id: "badge_champ",
    name: { en: "Digital Champion", ta: "டிஜிட்டல் சாம்பியன்", hi: "डिजिटल चैंपियन" },
    icon: "🏆",
    desc: { en: "Attained 80+ Digital Confidence", ta: "80+ டிஜிட்டல் நம்பிக்கையைப் பெற்றீர்கள்", hi: "80+ डिजिटल आत्मविश्वास हासिल किया" }
  }
];

function checkBadgeUnlocks() {
  const completed = getLocalProgressList();
  const rawScore = parseInt(localStorage.getItem(getProfileScopedLSKey("grama_confidence_score")) || "0", 10);
  const unlocked = getUnlockedBadges();

  if (completed.length >= 1 && !unlocked.includes("badge_first")) unlocked.push("badge_first");
  if (completed.includes("l_phone_1") && !unlocked.includes("badge_phone")) unlocked.push("badge_phone");
  if (completed.includes("l_pay_3") && !unlocked.includes("badge_pay")) unlocked.push("badge_pay");
  if (completed.includes("l_safe_1") && !unlocked.includes("badge_safety")) unlocked.push("badge_safety");
  if ((completed.includes("l_farm_3") || completed.includes("l_farm_1")) && !unlocked.includes("badge_kisan")) unlocked.push("badge_kisan");
  if ((completed.includes("l_biz_2") || completed.includes("l_biz_5") || completed.includes("l_biz_1")) && !unlocked.includes("badge_vyapar")) unlocked.push("badge_vyapar");
  if (rawScore >= 80 && !unlocked.includes("badge_champ")) unlocked.push("badge_champ");

  localStorage.setItem(getProfileScopedLSKey("grama_badges"), JSON.stringify(unlocked));
  const countEl = document.getElementById("stats-badge-count");
  if (countEl) countEl.textContent = unlocked.length.toString();
}

function getUnlockedBadges() {
  try {
    return JSON.parse(localStorage.getItem(getProfileScopedLSKey("grama_badges")) || "[]");
  } catch (e) {
    return [];
  }
}

// "Try Demo" Mode: Prepopulates sample realistic progress for exploration
async function activateDemoMode() {
  const sampleLessons = ["l_phone_1", "l_phone_2", "l_pay_3", "l_pay_4", "l_safe_1", "l_safe_2", "l_farm_3", "l_biz_5"];
  const sampleQuizzes = { q1: 1, q2: 1, q3: 1, q5: 1, q6: 1 };

  for (const id of sampleLessons) {
    await markLessonCompleted(id, 100);
  }
  for (const [qId, val] of Object.entries(sampleQuizzes)) {
    await saveQuizResult(qId, val === 1);
  }

  calculateDigitalConfidence();
  checkBadgeUnlocks();

  alert("Demo Mode Activated! 🎉 Sample progress, scores, and badges are now loaded.");
  if (window.renderCurrentRoute) window.renderCurrentRoute();
}

// Reset Progress in both localStorage and IndexedDB for the active profile
async function resetAllProgress() {
  if (!confirm("Are you sure you want to reset all your progress and badges?")) return;

  const profileId = getActiveProfileId();
  localStorage.removeItem(getProfileScopedLSKey("grama_completed_lessons", profileId));
  localStorage.removeItem(getProfileScopedLSKey("grama_quiz_scores", profileId));
  localStorage.removeItem(getProfileScopedLSKey("grama_confidence_score", profileId));
  localStorage.removeItem(getProfileScopedLSKey("grama_badges", profileId));
  localStorage.removeItem(getProfileScopedLSKey("grama_user_level", profileId));
  localStorage.removeItem(getProfileScopedLSKey("grama_confidence_checks", profileId));

  const db = await initDB();
  if (db) {
    try {
      const tx = db.transaction(["learnerProgress", "learnerQuizzes", "confidenceChecks"], "readwrite");
      const progStore = tx.objectStore("learnerProgress");
      const quizStore = tx.objectStore("learnerQuizzes");
      const ccStore = tx.objectStore("confidenceChecks");

      const pKeys = await idbReq(progStore.index("byProfile").getAllKeys(profileId));
      pKeys.forEach((k) => progStore.delete(k));

      const qKeys = await idbReq(quizStore.index("byProfile").getAllKeys(profileId));
      qKeys.forEach((k) => quizStore.delete(k));

      const cKeys = await idbReq(ccStore.index("byProfile").getAllKeys(profileId));
      cKeys.forEach((k) => ccStore.delete(k));
    } catch (e) {
      console.warn("Failed clearing IndexedDB profile records", e);
    }
  }

  calculateDigitalConfidence();
  checkBadgeUnlocks();
  if (window.renderCurrentRoute) window.renderCurrentRoute();
}

// =========================================================================
// STAGE 4: DAILY MISSIONS & MULTI-LEARNER FACILITATOR PROFILES
// =========================================================================
function getMissionDatesCompleted(profileId) {
  const pid = profileId || getActiveProfileId();
  try {
    const raw = localStorage.getItem(getProfileScopedLSKey("grama_mission_dates", pid));
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function getTodayDateKey() {
  if (window.GramaMissions && window.GramaMissions.getLocalDateKey) {
    return window.GramaMissions.getLocalDateKey();
  }
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function isMissionDoneToday(profileId) {
  const pid = profileId || getActiveProfileId();
  return getMissionDatesCompleted(pid).includes(getTodayDateKey());
}

async function markMissionDoneToday(missionId) {
  const pid = getActiveProfileId();
  const dateKey = getTodayDateKey();
  const list = getMissionDatesCompleted(pid);
  if (!list.includes(dateKey)) {
    list.push(dateKey);
    list.sort();
    localStorage.setItem(getProfileScopedLSKey("grama_mission_dates", pid), JSON.stringify(list));
  }

  const db = await initDB();
  if (db) {
    try {
      const tx = db.transaction(["missions"], "readwrite");
      tx.objectStore("missions").put({
        id: `${pid}:${dateKey}`,
        profileId: pid,
        dateKey,
        missionId: missionId || "daily",
        completed: true,
        completedAt: new Date().toISOString()
      });
    } catch (e) {
      console.warn("Could not save mission to IndexedDB:", e);
    }
  }
  return list.length;
}

function getProfiles() {
  try {
    const raw = localStorage.getItem("grama_profiles_list");
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (_) {}
  const def = [{ id: "default", name: "Learner 1", avatar: "🌾", createdAt: new Date().toISOString() }];
  localStorage.setItem("grama_profiles_list", JSON.stringify(def));
  return def;
}

function saveProfilesList(list) {
  localStorage.setItem("grama_profiles_list", JSON.stringify(list));
}

async function createProfile(name, avatar) {
  const cleanName = (window.GramaFacilitator && window.GramaFacilitator.sanitizePlainText)
    ? window.GramaFacilitator.sanitizePlainText(name, 30)
    : String(name || "").trim().slice(0, 30);
  const profiles = getProfiles();
  if (profiles.length >= 50) return null;

  const allowed = (window.GramaFacilitator && window.GramaFacilitator.ALLOWED_AVATARS) || ["🌾"];
  const safeAvatar = allowed.includes(avatar) ? avatar : "🌾";
  const finalName = cleanName || `Learner ${profiles.length + 1}`;
  const id = `prof_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const profile = { id, name: finalName, avatar: safeAvatar, createdAt: new Date().toISOString() };

  profiles.push(profile);
  saveProfilesList(profiles);

  const db = await initDB();
  if (db) {
    try {
      const tx = db.transaction(["profiles"], "readwrite");
      tx.objectStore("profiles").put(profile);
    } catch (e) {
      console.warn("Failed storing profile in IDB:", e);
    }
  }

  await switchProfile(id);
  return profile;
}

async function switchProfile(profileId) {
  const profiles = getProfiles();
  if (!profiles.some((p) => p.id === profileId)) return false;

  localStorage.setItem("grama_active_profile", profileId);
  const db = await initDB();
  if (db) {
    await hydrateFromDB(db);
  }
  calculateDigitalConfidence();
  checkBadgeUnlocks();
  if (window.renderCurrentRoute) window.renderCurrentRoute();
  return true;
}

async function deleteProfile(profileId) {
  if (!profileId || profileId === "default") return false;
  let profiles = getProfiles();
  if (profiles.length <= 1) return false;

  profiles = profiles.filter((p) => p.id !== profileId);
  saveProfilesList(profiles);

  ["grama_completed_lessons", "grama_quiz_scores", "grama_confidence_score", "grama_badges", "grama_user_level", "grama_mission_dates", "grama_family_checks", "grama_confidence_checks"].forEach((k) => {
    localStorage.removeItem(getProfileScopedLSKey(k, profileId));
  });

  const db = await initDB();
  if (db) {
    try {
      const tx = db.transaction(["profiles", "learnerProgress", "learnerQuizzes", "missions", "confidenceChecks"], "readwrite");
      tx.objectStore("profiles").delete(profileId);
      for (const storeName of ["learnerProgress", "learnerQuizzes", "missions", "confidenceChecks"]) {
        const st = tx.objectStore(storeName);
        const keys = await idbReq(st.index("byProfile").getAllKeys(profileId));
        keys.forEach((k) => st.delete(k));
      }
    } catch (e) {
      console.warn("Failed deleting profile records from IDB:", e);
    }
  }

  if (getActiveProfileId() === profileId) {
    await switchProfile("default");
  } else if (window.renderCurrentRoute) {
    window.renderCurrentRoute();
  }
  return true;
}

function computeConfidenceForLists(completedList, quizMap) {
  const lessons = window.LESSONS_DATA || [];
  let score = 0;
  const catCount = {};
  (completedList || []).forEach((id) => {
    const l = lessons.find((x) => x.id === id);
    const cat = l ? l.category : LEGACY_LESSON_CATEGORIES[id];
    if (cat) catCount[cat] = (catCount[cat] || 0) + 1;
  });
  if (catCount["phone_internet"]) score += Math.min(20, catCount["phone_internet"] * 4);
  if (catCount["payments"]) score += Math.min(20, catCount["payments"] * 5);
  if (catCount["safety"]) score += Math.min(25, catCount["safety"] * 3);
  if (catCount["daily_life"]) score += Math.min(15, catCount["daily_life"] * 3);
  if (catCount["business"]) score += Math.min(10, catCount["business"] * 5);
  const correctQuizCount = Object.values(quizMap || {}).filter((x) => x === 1).length;
  score += Math.min(10, correctQuizCount);
  return Math.min(100, Math.round(score));
}

function getProfileSummaryList() {
  const profiles = getProfiles();
  const activeId = getActiveProfileId();
  const allLessons = window.LESSONS_DATA || [];
  const activeIds = new Set(allLessons.map((l) => l.id));

  return profiles.map((prof) => {
    let comp = [];
    let quizzes = {};
    let missions = [];
    try {
      comp = JSON.parse(localStorage.getItem(getProfileScopedLSKey("grama_completed_lessons", prof.id)) || "[]");
    } catch (_) {}
    try {
      quizzes = JSON.parse(localStorage.getItem(getProfileScopedLSKey("grama_quiz_scores", prof.id)) || "{}");
    } catch (_) {}
    try {
      missions = JSON.parse(localStorage.getItem(getProfileScopedLSKey("grama_mission_dates", prof.id)) || "[]");
    } catch (_) {}

    const activeDoneCount = allLessons.length > 0 ? comp.filter((id) => activeIds.has(id)).length : comp.length;
    const quizEntries = Object.values(quizzes);
    const quizCorrect = quizEntries.filter((v) => v === 1).length;
    const confidenceScore = computeConfidenceForLists(comp, quizzes);

    return {
      id: prof.id,
      name: prof.name,
      avatar: prof.avatar || "🌾",
      lessonsDone: activeDoneCount,
      totalLessons: allLessons.length || 25,
      quizCorrect,
      quizTotal: quizEntries.length,
      missionDays: Array.isArray(missions) ? missions.length : 0,
      confidenceScore,
      isActive: prof.id === activeId
    };
  });
}

async function exportProgressPayload() {
  const db = await initDB();
  const profiles = getProfiles();
  const exportProfiles = [];

  for (const prof of profiles) {
    let completedLessons = [];
    let quizScores = {};
    let missionDates = [];
    let familyChecklists = {};
    let confidenceChecks = getConfidenceChecks(prof.id);

    try { completedLessons = JSON.parse(localStorage.getItem(getProfileScopedLSKey("grama_completed_lessons", prof.id)) || "[]"); } catch (_) {}
    try { quizScores = JSON.parse(localStorage.getItem(getProfileScopedLSKey("grama_quiz_scores", prof.id)) || "{}"); } catch (_) {}
    try { missionDates = JSON.parse(localStorage.getItem(getProfileScopedLSKey("grama_mission_dates", prof.id)) || "[]"); } catch (_) {}
    try { familyChecklists = JSON.parse(localStorage.getItem(getProfileScopedLSKey("grama_family_checks", prof.id)) || "{}"); } catch (_) {}

    if (db) {
      try {
        const tx = db.transaction(["learnerProgress", "learnerQuizzes", "missions", "confidenceChecks"], "readonly");
        const lp = await idbReq(tx.objectStore("learnerProgress").index("byProfile").getAll(prof.id));
        const lq = await idbReq(tx.objectStore("learnerQuizzes").index("byProfile").getAll(prof.id));
        const ms = await idbReq(tx.objectStore("missions").index("byProfile").getAll(prof.id));
        const cc = await idbReq(tx.objectStore("confidenceChecks").index("byProfile").getAll(prof.id));

        const lSet = new Set(completedLessons);
        lp.forEach((r) => { if (r.lessonId) lSet.add(r.lessonId); });
        completedLessons = Array.from(lSet);

        lq.forEach((r) => { if (r.quizId) quizScores[r.quizId] = r.correct ? 1 : 0; });

        const mSet = new Set(missionDates);
        ms.forEach((r) => { if (r.dateKey) mSet.add(r.dateKey); });
        missionDates = Array.from(mSet).sort();

        const cMap = new Map(confidenceChecks.map((c) => [c.id, c]));
        (Array.isArray(cc) ? cc : []).forEach((r) => { if (r && r.id) cMap.set(r.id, r); });
        confidenceChecks = Array.from(cMap.values());
      } catch (e) {
        console.warn("Export IDB read warning:", e);
      }
    }

    exportProfiles.push({
      id: prof.id,
      name: prof.name,
      avatar: prof.avatar || "🌾",
      createdAt: prof.createdAt || new Date().toISOString(),
      completedLessons,
      quizScores,
      missionDates,
      familyChecklists,
      confidenceChecks
    });
  }

  return {
    schema: "gramaguide-progress-v1",
    exportedAt: new Date().toISOString(),
    profiles: exportProfiles
  };
}

async function importProgressPayload(validatedPayload) {
  if (!validatedPayload || !Array.isArray(validatedPayload.profiles)) {
    throw new Error("Invalid validated payload");
  }

  const db = await initDB();
  const currentProfiles = getProfiles();
  const byId = new Map(currentProfiles.map((p) => [p.id, p]));

  for (const incoming of validatedPayload.profiles) {
    const existing = byId.get(incoming.id);
    if (!existing) {
      if (byId.size >= 50) break;
      byId.set(incoming.id, {
        id: incoming.id,
        name: incoming.name,
        avatar: incoming.avatar,
        createdAt: incoming.createdAt
      });
    } else if (incoming.id !== "default" || existing.name === "Learner 1") {
      existing.name = incoming.name;
      existing.avatar = incoming.avatar;
    }

    // Merge lessons union
    let curLessons = [];
    try { curLessons = JSON.parse(localStorage.getItem(getProfileScopedLSKey("grama_completed_lessons", incoming.id)) || "[]"); } catch (_) {}
    const mergedLessons = Array.from(new Set([...curLessons, ...(incoming.completedLessons || [])]));
    localStorage.setItem(getProfileScopedLSKey("grama_completed_lessons", incoming.id), JSON.stringify(mergedLessons));

    // Merge quizzes (preserve 1s)
    let curQuizzes = {};
    try { curQuizzes = JSON.parse(localStorage.getItem(getProfileScopedLSKey("grama_quiz_scores", incoming.id)) || "{}"); } catch (_) {}
    Object.entries(incoming.quizScores || {}).forEach(([qid, val]) => {
      if (curQuizzes[qid] !== 1) curQuizzes[qid] = val;
    });
    localStorage.setItem(getProfileScopedLSKey("grama_quiz_scores", incoming.id), JSON.stringify(curQuizzes));

    // Merge missions union
    let curMissions = [];
    try { curMissions = JSON.parse(localStorage.getItem(getProfileScopedLSKey("grama_mission_dates", incoming.id)) || "[]"); } catch (_) {}
    const mergedMissions = Array.from(new Set([...curMissions, ...(incoming.missionDates || [])])).sort();
    localStorage.setItem(getProfileScopedLSKey("grama_mission_dates", incoming.id), JSON.stringify(mergedMissions));

    // Merge family checklists
    let curChecklists = {};
    try { curChecklists = JSON.parse(localStorage.getItem(getProfileScopedLSKey("grama_family_checks", incoming.id)) || "{}"); } catch (_) {}
    Object.entries(incoming.familyChecklists || {}).forEach(([role, map]) => {
      curChecklists[role] = Object.assign({}, curChecklists[role] || {}, map);
    });
    localStorage.setItem(getProfileScopedLSKey("grama_family_checks", incoming.id), JSON.stringify(curChecklists));

    // Merge confidenceChecks
    const curChecks = getConfidenceChecks(incoming.id);
    const checksMap = new Map(curChecks.map((c) => [c.id, c]));
    (incoming.confidenceChecks || []).forEach((chk, idx) => {
      const rawId = chk.id || `${incoming.id}:imp_${idx}_${chk.timing || "before"}`;
      const cid = rawId.startsWith(`${incoming.id}:`) ? rawId : `${incoming.id}:${rawId}`;
      const ans = Array.isArray(chk.answers) ? chk.answers.slice(0, 3).map((n) => Math.max(1, Math.min(5, parseInt(n, 10) || 1))) : [1, 1, 1];
      const avg = ans.length ? Number((ans.reduce((a, b) => a + b, 0) / ans.length).toFixed(2)) : 0;
      if (!checksMap.has(cid)) {
        checksMap.set(cid, {
          id: cid,
          profileId: incoming.id,
          timing: chk.timing === "after" ? "after" : "before",
          answers: ans,
          avgScore: avg,
          createdAt: chk.createdAt || new Date().toISOString()
        });
      }
    });
    const mergedChecks = Array.from(checksMap.values()).sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    localStorage.setItem(getProfileScopedLSKey("grama_confidence_checks", incoming.id), JSON.stringify(mergedChecks));

    // Persist into IndexedDB stores
    if (db) {
      try {
        const tx = db.transaction(["profiles", "learnerProgress", "learnerQuizzes", "missions", "confidenceChecks"], "readwrite");
        tx.objectStore("profiles").put(byId.get(incoming.id));

        const lpStore = tx.objectStore("learnerProgress");
        mergedLessons.forEach((lessonId) => {
          lpStore.put({
            id: `${incoming.id}:${lessonId}`,
            profileId: incoming.id,
            lessonId,
            completed: true,
            score: 100,
            completedAt: new Date().toISOString()
          });
        });

        const lqStore = tx.objectStore("learnerQuizzes");
        Object.entries(curQuizzes).forEach(([quizId, val]) => {
          lqStore.put({
            id: `${incoming.id}:${quizId}`,
            profileId: incoming.id,
            quizId,
            correct: val === 1,
            timestamp: new Date().toISOString()
          });
        });

        const msStore = tx.objectStore("missions");
        mergedMissions.forEach((dateKey) => {
          msStore.put({
            id: `${incoming.id}:${dateKey}`,
            profileId: incoming.id,
            dateKey,
            missionId: "imported",
            completed: true,
            completedAt: new Date().toISOString()
          });
        });

        const ccStore = tx.objectStore("confidenceChecks");
        (incoming.confidenceChecks || []).forEach((chk, idx) => {
          ccStore.put({
            id: `${incoming.id}:${chk.id || ("imp_" + idx)}`,
            profileId: incoming.id,
            timing: chk.timing,
            answers: chk.answers,
            createdAt: chk.createdAt
          });
        });
      } catch (e) {
        console.warn("Import IDB write warning:", e);
      }
    }
  }

  saveProfilesList(Array.from(byId.values()));
  calculateDigitalConfidence();
  checkBadgeUnlocks();
  if (window.renderCurrentRoute) window.renderCurrentRoute();
  return Array.from(byId.values()).length;
}

function getConfidenceChecks(profileId) {
  const pid = profileId || getActiveProfileId();
  try {
    const raw = localStorage.getItem(getProfileScopedLSKey("grama_confidence_checks", pid));
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (_) {
    return [];
  }
}

async function saveConfidenceCheck(timing, answers) {
  const pid = getActiveProfileId();
  const safeTiming = timing === "after" ? "after" : "before";
  const cleanAns = [0, 1, 2].map((i) => Math.max(1, Math.min(5, parseInt(answers && answers[i], 10) || 1)));
  const avgScore = Number(((cleanAns[0] + cleanAns[1] + cleanAns[2]) / 3).toFixed(2));
  const nowIso = new Date().toISOString();
  const record = {
    id: `${pid}:${safeTiming}_${Date.now().toString(36)}`,
    profileId: pid,
    timing: safeTiming,
    answers: cleanAns,
    avgScore,
    createdAt: nowIso
  };

  const list = getConfidenceChecks(pid);
  list.push(record);
  localStorage.setItem(getProfileScopedLSKey("grama_confidence_checks", pid), JSON.stringify(list));

  const db = await initDB();
  if (db) {
    try {
      const tx = db.transaction(["confidenceChecks"], "readwrite");
      tx.objectStore("confidenceChecks").put(record);
    } catch (e) {
      console.warn("Could not write confidenceCheck to IDB:", e);
    }
  }
  return record;
}

window.GramaProgress = {
  initDB,
  getActiveProfileId,
  markLessonCompleted,
  isLessonCompleted,
  getLocalProgressList,
  getActiveCompletedList,
  getLocalQuizScores,
  saveQuizResult,
  calculateDigitalConfidence,
  checkBadgeUnlocks,
  getUnlockedBadges,
  BADGES,
  activateDemoMode,
  resetAllProgress,
  getMissionDatesCompleted,
  isMissionDoneToday,
  markMissionDoneToday,
  getProfiles,
  createProfile,
  switchProfile,
  deleteProfile,
  getProfileSummaryList,
  getConfidenceChecks,
  saveConfidenceCheck,
  exportProgressPayload,
  importProgressPayload
};

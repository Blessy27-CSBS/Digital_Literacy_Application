// GramaGuide — Offline Voice Intent Matcher (Token + Bounded Fuzzy + Multilingual Aliases)
// Zero network dependencies. Works in Browser and Node (tests/voiceIntents.js).

(function (global) {
  const STOPWORDS = new Set([
    // English
    "a", "an", "the", "is", "are", "was", "be", "to", "of", "for", "in", "on", "at", "by", "with", "from",
    "and", "or", "my", "me", "i", "you", "your", "this", "that", "it", "how", "what", "which", "who",
    "where", "when", "why", "can", "do", "does", "please", "open", "show", "tell", "about", "want", "learn",
    "help", "need", "go", "into", "get", "see", "start", "find", "make", "give", "using", "use", "lesson",
    // Tanglish / Hinglish fillers
    "eppadi", "seivathu", "pannuvathu", "pannu", "sollu", "kaattu", "enna", "oru", "ithu", "athu",
    "kaise", "kare", "karna", "kya", "hai", "hain", "ko", "ke", "ka", "ki", "se", "me", "batao", "dikhao",
    "sikhao", "mujhe", "mera", "meri", "aap", "ye", "wo", "kholo", "chalu", "karo", "wala", "wali",
    // Tamil fillers
    "எப்படி", "செய்வது", "சொல்லு", "காட்டு", "என்ன", "ஒரு", "இது", "அது", "பற்றி", "திற", "பாடம்",
    // Hindi fillers
    "कैसे", "करें", "करना", "क्या", "है", "हैं", "को", "के", "का", "की", "से", "में", "पर", "बताओ",
    "दिखाओ", "सिखाओ", "मुझे", "मेरा", "मेरी", "खोलें", "चालू", "करो", "वाला", "वाली", "पाठ"
  ]);

  function getKeywordsData() {
    if (global && global.VOICE_KEYWORDS_DATA) return global.VOICE_KEYWORDS_DATA;
    if (typeof require === "function") {
      try {
        return require("../data/voiceKeywords.js");
      } catch (_) {}
    }
    return { VOICE_TOOL_ROUTES: [], VOICE_LESSON_KEYWORDS: {} };
  }

  function getLessonsData(passedLessons) {
    if (Array.isArray(passedLessons)) return passedLessons;
    if (global && Array.isArray(global.LESSONS_DATA)) return global.LESSONS_DATA;
    if (global && global.window && Array.isArray(global.window.LESSONS_DATA)) return global.window.LESSONS_DATA;
    if (typeof require === "function") {
      try {
        if (typeof global.window === "undefined") global.window = global;
        const mod = require("../data/lessons.js");
        if (Array.isArray(mod)) return mod;
        if (global.window && Array.isArray(global.window.LESSONS_DATA)) return global.window.LESSONS_DATA;
        if (global && Array.isArray(global.LESSONS_DATA)) return global.LESSONS_DATA;
      } catch (_) {}
    }
    return [];
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[?!.,;:'"()\[\]{}\/\\|_~`@#$%^&*+=<>₹]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokenize(str, dropStopwords = true) {
    const norm = normalizeText(str);
    if (!norm) return [];
    const tokens = norm.split(" ").filter(Boolean);
    if (!dropStopwords) return tokens;
    return tokens.filter((t) => !STOPWORDS.has(t));
  }

  // Bounded Levenshtein edit distance for spelling typo tolerance
  function editDistance(a, b) {
    const al = a.length;
    const bl = b.length;
    if (Math.abs(al - bl) > 2) return 99;
    const dp = Array.from({ length: al + 1 }, () => new Array(bl + 1).fill(0));
    for (let i = 0; i <= al; i++) dp[i][0] = i;
    for (let j = 0; j <= bl; j++) dp[0][j] = j;
    for (let i = 1; i <= al; i++) {
      for (let j = 1; j <= bl; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[al][bl];
  }

  function tokenSimilarity(qTok, targetTok) {
    if (!qTok || !targetTok) return 0;
    if (qTok === targetTok) return 1.0;

    // Non-ASCII prefix/root overlap for Tamil & Devanagari inflections (minimum 3 chars, majority overlap)
    const isAscii = /^[\x00-\x7F]+$/.test(qTok) && /^[\x00-\x7F]+$/.test(targetTok);
    const minLen = Math.min(qTok.length, targetTok.length);
    const maxLen = Math.max(qTok.length, targetTok.length);

    if (!isAscii && minLen >= 3 && maxLen - minLen <= 4) {
      if (qTok.startsWith(targetTok) || targetTok.startsWith(qTok)) return 0.85;
      // Common prefix ratio for Tamil/Hindi case endings
      let prefix = 0;
      while (prefix < minLen && qTok[prefix] === targetTok[prefix]) prefix++;
      if (prefix >= 4 && prefix >= minLen - 1) return 0.75;
    }

    // ASCII bounded fuzzy match (never fuzzy-match very short tokens <= 3)
    if (isAscii && minLen >= 4) {
      if (qTok + "s" === targetTok || targetTok + "s" === qTok) return 0.9;
      if (targetTok.startsWith(qTok) && qTok.length >= 4 && targetTok.length - qTok.length <= 4) return 0.8;
      if (qTok.startsWith(targetTok) && targetTok.length >= 4 && qTok.length - targetTok.length <= 4) return 0.8;
      const dist = editDistance(qTok, targetTok);
      const maxAllowed = maxLen >= 7 ? 2 : 1;
      if (dist <= maxAllowed) return 0.65;
    }

    return 0;
  }

  function scoreTokenList(qTokens, targetTokens, exactWeight, fuzzyWeight) {
    let score = 0;
    let hits = 0;
    const matchedQueryIdx = new Set();

    for (let qi = 0; qi < qTokens.length; qi++) {
      const qt = qTokens[qi];
      let bestSim = 0;
      for (let ti = 0; ti < targetTokens.length; ti++) {
        const sim = tokenSimilarity(qt, targetTokens[ti]);
        if (sim > bestSim) bestSim = sim;
      }
      if (bestSim >= 0.9) {
        score += exactWeight;
        hits++;
        matchedQueryIdx.add(qi);
      } else if (bestSim >= 0.65) {
        score += fuzzyWeight;
        hits++;
        matchedQueryIdx.add(qi);
      }
    }
    return { score, hits, matchedQueryIdx };
  }

  function buildCandidates(lessons) {
    const { VOICE_TOOL_ROUTES, VOICE_LESSON_KEYWORDS } = getKeywordsData();
    const candidates = [];

    VOICE_TOOL_ROUTES.forEach((tool) => {
      const titleTokens = [
        ...tokenize(tool.title.en),
        ...tokenize(tool.title.ta),
        ...tokenize(tool.title.hi)
      ];
      const descTokens = [
        ...tokenize(tool.description.en),
        ...tokenize(tool.description.ta),
        ...tokenize(tool.description.hi)
      ];
      candidates.push({
        kind: "tool",
        id: tool.id,
        route: tool.route,
        icon: tool.icon,
        title: tool.title,
        description: tool.description,
        phrases: tool.phrases || [],
        keywords: tool.keywords || [],
        titleTokens: [...new Set(titleTokens)],
        descTokens: [...new Set(descTokens)]
      });
    });

    lessons.forEach((lesson) => {
      const kw = VOICE_LESSON_KEYWORDS[lesson.id] || { phrases: [], keywords: [] };
      const titleTokens = [
        ...tokenize(lesson.title && lesson.title.en),
        ...tokenize(lesson.title && lesson.title.ta),
        ...tokenize(lesson.title && lesson.title.hi)
      ];
      const descTokens = [
        ...tokenize(lesson.description && lesson.description.en),
        ...tokenize(lesson.description && lesson.description.ta),
        ...tokenize(lesson.description && lesson.description.hi),
        ...tokenize(lesson.category)
      ];
      candidates.push({
        kind: "lesson",
        id: lesson.id,
        route: `#lesson/${lesson.id}`,
        icon: lesson.icon || "📚",
        title: lesson.title,
        description: lesson.description,
        phrases: kw.phrases || [],
        keywords: kw.keywords || [],
        titleTokens: [...new Set(titleTokens)],
        descTokens: [...new Set(descTokens)]
      });
    });

    return candidates;
  }

  function matchVoiceIntent(rawQuery, options = {}) {
    const normQuery = normalizeText(rawQuery);
    const qTokens = tokenize(normQuery, true);

    if (!normQuery || qTokens.length === 0) {
      return {
        status: "none",
        query: rawQuery,
        best: null,
        suggestions: [],
        topScore: 0
      };
    }

    const lessons = getLessonsData(options.lessons);
    const candidates = buildCandidates(lessons);
    const scored = [];

    for (const cand of candidates) {
      let score = 0;

      // 1. Whole-phrase match against curated phrases (English, Tamil, Tanglish, Hindi)
      let phraseHit = false;
      for (const ph of cand.phrases) {
        const nph = normalizeText(ph);
        if (!nph) continue;
        // Require word boundary around short phrases to prevent substring false hits
        if (normQuery === nph) {
          score += 14;
          phraseHit = true;
          break;
        }
        const phWords = nph.split(" ").length;
        if (phWords >= 2 && normQuery.includes(nph)) {
          score += 11;
          phraseHit = true;
          break;
        }
      }

      // 2. Token match against curated keywords (+5 exact, +3 fuzzy)
      const kwRes = scoreTokenList(qTokens, cand.keywords.map(normalizeText), 5, 3);

      // 3. Token match against localized titles (+4 exact, +2 fuzzy)
      const titleRes = scoreTokenList(qTokens, cand.titleTokens, 4, 2);

      // 4. Token match against category/description (+1.5 exact, +0.8 fuzzy)
      const descRes = scoreTokenList(qTokens, cand.descTokens, 1.5, 0.8);

      // Combine without double-counting the same query word overly across title & keywords:
      // reward unique matched query tokens cleanly + depth bonus.
      const uniqueMatched = new Set([
        ...kwRes.matchedQueryIdx,
        ...titleRes.matchedQueryIdx,
        ...descRes.matchedQueryIdx
      ]);

      score += Math.max(kwRes.score, titleRes.score) + Math.min(kwRes.score, titleRes.score) * 0.45 + descRes.score * 0.5;
      if (uniqueMatched.size >= 2) {
        score += uniqueMatched.size * 1.5;
      }

      // Guard: if long unrelated sentence (>= 4 meaningful words) only hits 1 loose token, cap low
      if (!phraseHit && uniqueMatched.size === 1 && qTokens.length >= 4) {
        score = Math.min(score, 3.2);
      } else if (!phraseHit && uniqueMatched.size === 1 && qTokens.length >= 2 && score < 6.5) {
        score = Math.min(score, 5.5);
      }

      if (score > 0) {
        scored.push({
          candidate: cand,
          score: Number(score.toFixed(2)),
          matchedTokens: uniqueMatched.size,
          phraseHit
        });
      }
    }

    scored.sort((a, b) => b.score - a.score);

    const top = scored[0] || null;
    const second = scored[1] || null;
    const suggestions = scored
      .filter((s) => s.score >= 3.5)
      .slice(0, 3)
      .map((s) => ({
        kind: s.candidate.kind,
        id: s.candidate.id,
        route: s.candidate.route,
        icon: s.candidate.icon,
        title: s.candidate.title,
        description: s.candidate.description,
        score: s.score
      }));

    if (!top || top.score < 3.5) {
      return {
        status: "none",
        query: rawQuery,
        best: null,
        suggestions: [],
        topScore: top ? top.score : 0
      };
    }

    const margin = second ? top.score - second.score : top.score;
    const ambiguousSingleWord = qTokens.length === 1 && !top.phraseHit && second && second.score >= 3.5;
    const confident = !ambiguousSingleWord && top.score >= 7 && (margin >= 2.2 || (top.phraseHit && top.score >= 12 && top.score >= (second ? second.score * 1.25 : 0)));

    if (confident) {
      return {
        status: "match",
        query: rawQuery,
        best: suggestions[0],
        suggestions,
        topScore: top.score
      };
    }

    return {
      status: "clarify",
      query: rawQuery,
      best: null,
      suggestions: suggestions.slice(0, 3),
      topScore: top.score
    };
  }

  const api = {
    STOPWORDS,
    normalizeText,
    tokenize,
    editDistance,
    tokenSimilarity,
    matchVoiceIntent
  };

  global.GramaVoiceIntents = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);

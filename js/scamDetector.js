// GramaGuide — "Is This Safe?" Offline Data-Driven Scam Shield Engine
// Normalizes obfuscated spellings and evaluates weighted + structural rules from data/scamRules.js.

(function (global) {
  function getRulesData() {
    if (global && global.SCAM_RULES_DATA) return global.SCAM_RULES_DATA;
    if (typeof require === "function") {
      try {
        return require("../data/scamRules.js");
      } catch (e) {}
    }
    return { SCAM_HELPLINES: {}, SCAM_RULES: [], STRUCTURAL_RULES: [], SAFE_CONTEXT_SIGNALS: [] };
  }

  // Normalize obfuscated spellings (O-T-P, o.t.p, p.i.n, spaced letters, Tamil/Hindi transliterations)
  function normalizeForScamCheck(rawText) {
    if (!rawText || typeof rawText !== "string") return "";

    let s = rawText.replace(/[\u200B-\u200D\uFEFF]/g, "");

    // Collapse separator-obfuscated ASCII letters like o-t-p, o.t.p, p_i_n, u*p*i (2 to 6 single chars)
    s = s.replace(/\b([a-zA-Z])(?:[.\-_*]+([a-zA-Z])){1,5}\b/g, (m) => m.replace(/[.\-_*]+/g, ""));

    // Collapse space-separated runs of 3 to 6 single ASCII letters like "O T P", "P I N", "A P K"
    s = s.replace(/\b([a-zA-Z])(?:\s+([a-zA-Z])){2,5}\b/g, (m) => m.replace(/\s+/g, ""));

    // Collapse obfuscated ".apk" variants like ". a p k" or "dot apk"
    s = s.replace(/\.\s*a\s*p\s*k\b/gi, ".apk");

    // Normalize common Tamil and Hindi dotted/spaced English-acronym transliterations
    const translitReplacements = [
      [/ஓ[\s.\-]*டி[\s.\-]*பி/g, " OTP "],
      [/ஓடிபி/g, " OTP "],
      [/பி[\s.\-]*ஐ[\s.\-]*என்/g, " PIN "],
      [/யு[\s.\-]*பி[\s.\-]*ஐ|யுபிஐ/g, " UPI "],
      [/கே[\s.\-]*ஒய்[\s.\-]*சி|கேஒய்சி/g, " KYC "],
      [/ஏ[\s.\-]*பி[\s.\-]*கே|ஏபிகே/g, " .apk "],
      [/ओ[\s.\-]*टी[\s.\-]*पी/g, " ओटीपी "],
      [/पी[\s.\-]*आई[\s.\-]*एन/g, " पिन "],
      [/यू[\s.\-]*पी[\s.\-]*ई/g, " यूपीआई "],
      [/के[\s.\-]*वाई[\s.\-]*सी/g, " केवाईसी "],
      [/ए[\s.\-]*पी[\s.\-]*के/g, " .apk "],
      [/सी[\s.\-]*बी[\s.\-]*आई/g, " सीबीआई "]
    ];

    translitReplacements.forEach(([rx, rep]) => {
      s = s.replace(rx, rep);
    });

    return s.replace(/\s+/g, " ").trim();
  }

  const SAMPLE_PRESETS = [
    {
      label: { en: "🎁 Lottery ₹50,000", ta: "🎁 ₹50,000 லாட்டரி", hi: "🎁 ₹50,000 लॉटरी" },
      text: "Congratulations! Your mobile number won ₹50,000 in KBC Lucky Draw. Send ₹500 file charge to claim cash immediately."
    },
    {
      label: { en: "⚡ Electricity Cut", ta: "⚡ கரண்ட் கட் மிரட்டல்", hi: "⚡ बिजली कटने की धमकी" },
      text: "Dear Customer, Your electricity power will be disconnected tonight at 9:30 PM due to unpaid bill. Immediately call officer at 9000000003 or click bit.ly/power-pay"
    },
    {
      label: { en: "🔑 Bank KYC & OTP", ta: "🔑 வங்கி KYC & OTP", hi: "🔑 बैंक केवाईसी और ओटीपी" },
      text: "Bank Alert: Your YONO account is suspended! Share the 6-digit O-T-P received on your mobile to reactive your ATM card now."
    },
    {
      label: { en: "📲 Fake APK File", ta: "📲 போலி APK கோப்பு", hi: "📲 फर्जी APK फाइल" },
      text: "Bonus Alert: Install Kisan_Bonus_2026.apk from this link to get ₹5000 in your bank account."
    },
    {
      label: { en: "👮 Digital Arrest", ta: "👮 டிஜிட்டல் கைது", hi: "👮 डिजिटल अरेस्ट धमकी" },
      text: "CBI Cyber Police Notice: Your Aadhaar parcel contained illegal drugs. You are under Digital Arrest. Transfer ₹20,000 on UPI to avoid immediate arrest warrant."
    },
    {
      label: { en: "💼 Job Deposit Scam", ta: "💼 பகுதிநேர வேலை மோசடி", hi: "💼 घर बैठे काम ठगी" },
      text: "Earn ₹2,500 daily work from home by liking YouTube videos. Pay ₹1,000 refundable registration deposit to join today!"
    },
    {
      label: { en: "📦 Customs Parcel", ta: "📦 கஸ்டம்ஸ் பார்சல்", hi: "📦 कस्टम पार्सल ठगी" },
      text: "FedEx Customs: Your parcel is seized at airport with illegal medicines. Pay ₹4,500 customs clearance fee immediately."
    },
    {
      label: { en: "💳 UPI Collect PIN", ta: "💳 UPI பின் பொறி", hi: "💳 यूपीआई पिन चाल" },
      text: "You got ₹2,000 cashback! Open UPI app, scan QR and enter U.P.I p.i.n to receive ₹2,000 into your bank."
    },
    {
      label: { en: "✅ Genuine Bank SMS", ta: "✅ உண்மையான வங்கி SMS", hi: "✅ असली बैंक SMS" },
      text: "Your SBI Account XX4819 credited by ₹2,000. Available balance: ₹14,850. Do not share OTP with anyone. - SBI"
    }
  ];

  function analyzeText(inputText) {
    if (!inputText || inputText.trim().length === 0) {
      return null;
    }

    const normalizedText = normalizeForScamCheck(inputText);
    const { SCAM_HELPLINES, SCAM_RULES, STRUCTURAL_RULES, SAFE_CONTEXT_SIGNALS } = getRulesData();
    const matchedRules = [];
    let rawScore = 0;

    SCAM_RULES.forEach((rule) => {
      const hit = (rule.patterns || []).some((rx) => rx.test(normalizedText) || rx.test(inputText));
      if (hit) {
        matchedRules.push(rule);
        rawScore += rule.weight || 3;
      }
    });

    (STRUCTURAL_RULES || []).forEach((sRule) => {
      const c = sRule.components || {};
      const hasAuth = (c.authority || []).some((rx) => rx.test(normalizedText) || rx.test(inputText));
      const hasThreat = (c.threat || []).some((rx) => rx.test(normalizedText) || rx.test(inputText));
      const hasDemand = (c.demand || []).some((rx) => rx.test(normalizedText) || rx.test(inputText));
      if (hasAuth && hasThreat && hasDemand) {
        matchedRules.push(sRule);
        rawScore += sRule.weight || 8;
      }
    });

    const hasCriticalTrap = matchedRules.some(
      (r) =>
        r.id === "fake_apk_links" ||
        r.id === "upi_pin_trap" ||
        r.id === "digital_arrest" ||
        r.id === "authority_coercion_demand"
    );

    let safeReduction = 0;
    if (!hasCriticalTrap) {
      (SAFE_CONTEXT_SIGNALS || []).forEach((sig) => {
        if (sig.pattern && (sig.pattern.test(normalizedText) || sig.pattern.test(inputText))) {
          safeReduction += sig.reduction || 0;
        }
      });
    }

    const score = Math.max(0, rawScore - safeReduction);
    let verdict = "safe";
    if (score >= 6) {
      verdict = "dangerous";
    } else if (score >= 3) {
      verdict = "caution";
    }

    const nextSteps = matchedRules
      .map((r) => r.nextStep)
      .filter(Boolean);

    return {
      verdict,
      score,
      rawScore,
      safeReduction,
      normalizedText,
      matchedRules,
      nextSteps,
      helpline: SCAM_HELPLINES ? SCAM_HELPLINES.cyberFraud : null,
      inputText
    };
  }

  const api = {
    SAMPLE_PRESETS,
    normalizeForScamCheck,
    analyzeText
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (global) {
    global.GramaScam = api;
  }
})(typeof window !== "undefined" ? window : globalThis);

// GramaGuide — Offline Voice Intent Evaluation Test Set (48 phrases)
// Covers English, Tamil, Tanglish, Hindi, typos/reordered words, ambiguous terms, and out-of-scope queries.
const { matchVoiceIntent } = require("../js/voiceIntents.js");

const VOICE_INTENT_TESTS = [
  // --- TOOL ROUTES ---
  { id: "T01", lang: "en", phrase: "Is this WhatsApp message a scam check now", expectedRoute: "#scam-detector" },
  { id: "T02", lang: "ta", phrase: "இது மோசடி செய்தியா பரிசோதி", expectedRoute: "#scam-detector" },
  { id: "T03", lang: "tanglish", phrase: "message check pannu ithu scam ah", expectedRoute: "#scam-detector" },
  { id: "T04", lang: "hi", phrase: "संदिग्ध संदेश जांचें क्या यह ठगी है", expectedRoute: "#scam-detector" },
  { id: "T05", lang: "en", phrase: "my phone is hanging and battery drain", expectedRoute: "#phone-doctor" },
  { id: "T06", lang: "tanglish", phrase: "phone hang aaguthu battery seekiram poguthu", expectedRoute: "#phone-doctor" },
  { id: "T07", lang: "hi", phrase: "फोन डॉक्टर धीमा चल रहा है बैटरी जल्दी खत्म", expectedRoute: "#phone-doctor" },
  { id: "T08", lang: "en", phrase: "open teach family checklist for grandparents", expectedRoute: "#family" },
  { id: "T09", lang: "ta", phrase: "தாத்தா பாட்டி குடும்பத்திற்கு கற்பி", expectedRoute: "#family" },
  { id: "T10", lang: "hi", phrase: "माता पिता परिवार को सिखाएं", expectedRoute: "#family" },
  { id: "T11", lang: "en", phrase: "show my learning progress and badges", expectedRoute: "#progress" },
  { id: "T12", lang: "ta", phrase: "என் முன்னேற்றம் பதக்கங்கள் காட்டு", expectedRoute: "#progress" },
  { id: "T13", lang: "tanglish", phrase: "vinadi vina practice quiz vilayadu", expectedRoute: "#practice" },
  { id: "T14", lang: "hi", phrase: "अभ्यास क्विज शुरू करें", expectedRoute: "#practice" },
  { id: "T15", lang: "en", phrase: "open settings large text language", expectedRoute: "#settings" },
  { id: "T16", lang: "ta", phrase: "அமைப்புகள் மொழி பெரிய எழுத்து", expectedRoute: "#settings" },

  // --- LESSONS (EN / TA / TANGLISH / HI + TYPOS + REORDERED) ---
  { id: "L01", lang: "en", phrase: "how do I make a phone call", expectedRoute: "#lesson/l_phone_1" },
  { id: "L02", lang: "tanglish", phrase: "phone call pannuvathu eppadi number dial", expectedRoute: "#lesson/l_phone_1" },
  { id: "L03", lang: "hi", phrase: "फोन कॉल कैसे करें नंबर मिलाएं", expectedRoute: "#lesson/l_phone_1" },
  { id: "L04", lang: "ta", phrase: "குறுஞ்செய்தி sms அனுப்புவது எப்படி", expectedRoute: "#lesson/l_phone_2" },
  { id: "L05", lang: "en", phrase: "taking photos with phone camera gallery", expectedRoute: "#lesson/l_phone_3" },
  { id: "L06", lang: "tanglish", phrase: "screen lock pin pattern poottu", expectedRoute: "#lesson/l_phone_5" },
  { id: "L07", lang: "en", phrase: "install safe app from play store", expectedRoute: "#lesson/l_net_5" },
  { id: "L08", lang: "tanglish", phrase: "kadai qr code scan pannu", expectedRoute: "#lesson/l_pay_2" },
  { id: "L09", lang: "hi", phrase: "दुकान का क्यूआर कोड कैसे स्कैन करें", expectedRoute: "#lesson/l_pay_2" },
  { id: "L10", lang: "tanglish", phrase: "upi panam anuppu gpay payment", expectedRoute: "#lesson/l_pay_3" },
  { id: "L11", lang: "en", phrase: "fake collect request pin vs otp", expectedRoute: "#lesson/l_pay_4" },
  { id: "L12", lang: "ta", phrase: "வங்கி இருப்பு பணம் எவ்வளவு பார்க்க", expectedRoute: "#lesson/l_pay_5" },
  { id: "L13", lang: "hi", phrase: "बैंक बैलेंस कैसे चेक करें खाते में कितने पैसे", expectedRoute: "#lesson/l_pay_5" },
  { id: "L14", lang: "en", phrase: "never share otp secret number", expectedRoute: "#lesson/l_safe_1" },
  { id: "L15", lang: "tanglish", phrase: "lottery parisu won lucky draw", expectedRoute: "#lesson/l_safe_2" },
  { id: "L16", lang: "ta", phrase: "இலவச ரீசார்ஜ் ஆபத்தான லிங்க்", expectedRoute: "#lesson/l_safe_3" },
  { id: "L17", lang: "hi", phrase: "बिजली बिल कटने और केवाईसी धमकी कॉल", expectedRoute: "#lesson/l_safe_4" },
  { id: "L18", lang: "en", phrase: "social media privacy lock profile facebook", expectedRoute: "#lesson/l_safe_5" },
  { id: "L19", lang: "en", phrase: "check torch app contacts permission", expectedRoute: "#lesson/l_safe_6" },
  { id: "L20", lang: "ta", phrase: "இலவச பொது வைஃபை வங்கி ஆபத்து", expectedRoute: "#lesson/l_safe_7" },
  { id: "L21", lang: "tanglish", phrase: "panam pochu got scammed 1930 helpline", expectedRoute: "#lesson/l_safe_8" },
  { id: "L22", lang: "ta", phrase: "பயிர் நோய் இலை புகைப்படம் விவசாயம்", expectedRoute: "#lesson/l_farm_3" },
  { id: "L23", lang: "hi", phrase: "डिजिटल खाता बही उधार ग्राहक हिसाब", expectedRoute: "#lesson/l_biz_2" },
  { id: "L24", lang: "en", phrase: "fake payment screenshot soundbox shopkeeper", expectedRoute: "#lesson/l_biz_5" },
  { id: "L25", lang: "en", phrase: "watsapp video cal family priya", expectedRoute: "#lesson/l_comm_1" }, // typo tolerance
  { id: "L26", lang: "ta", phrase: "பச்சை மைக் குரல் செய்தி அனுப்புவது", expectedRoute: "#lesson/l_comm_2" },
  { id: "L27", lang: "hi", phrase: "वॉट्सऐप पर अफवाह और फर्जी खबर रोकना", expectedRoute: "#lesson/l_comm_5" },
  { id: "L28", lang: "en", phrase: "hospital directions maps find route", expectedRoute: "#lesson/l_maps_1" }, // reordered words
  { id: "L29", lang: "tanglish", phrase: "ai deepfake fake voice clone relative call", expectedRoute: "#lesson/l_ai_5" },

  // --- AMBIGUOUS PHRASES (should NOT jump silently to wrong single target; clarify expected) ---
  { id: "A01", lang: "en", phrase: "video", expectedStatus: "clarify" },
  { id: "A02", lang: "en", phrase: "bank", expectedStatus: "clarify" },

  // --- OUT-OF-SCOPE / UNRELATED PHRASES (must NOT auto-open any lesson; expect "none") ---
  { id: "N01", lang: "en", phrase: "what is the weather in chennai tomorrow", expectedRoute: null },
  { id: "N02", lang: "en", phrase: "how to cook tomato biryani recipe", expectedRoute: null },
  { id: "N03", lang: "tanglish", phrase: "innaiku cinema paatu podu", expectedRoute: null },
  { id: "N04", lang: "ta", phrase: "இன்று கிரிக்கெட் போட்டி எப்போது", expectedRoute: null },
  { id: "N05", lang: "hi", phrase: "आज का मौसम कैसा है बारिश होगी क्या", expectedRoute: null },
  { id: "N06", lang: "en", phrase: "cricket match live score update", expectedRoute: null }
];

function run() {
  let correctAuto = 0;
  let totalMatchable = 0;
  let askedClarifyOnMatchable = 0;
  let wrongRoute = 0;
  let ambiguousClarified = 0;
  let negativeRejectedCleanly = 0;
  let negativeFalseMatch = 0;
  let totalNegative = 0;
  let totalAmbiguous = 0;
  const rows = [];

  for (const tc of VOICE_INTENT_TESTS) {
    const res = matchVoiceIntent(tc.phrase);
    const actualRoute = res.best ? res.best.route : null;
    let outcome = "FAIL";

    if (tc.expectedStatus === "clarify") {
      totalAmbiguous++;
      if (res.status === "clarify" && res.suggestions.length >= 2) {
        outcome = "PASS_CLARIFY";
        ambiguousClarified++;
      } else {
        outcome = `MISS_${res.status.toUpperCase()}(${actualRoute})`;
      }
    } else if (tc.expectedRoute === null) {
      totalNegative++;
      if (res.status === "none") {
        outcome = "PASS_REJECTED";
        negativeRejectedCleanly++;
      } else if (res.status === "clarify") {
        // Clarification without silent navigation is safe vs auto-opening wrong page, still report honestly
        outcome = `SOFT_CLARIFY(${res.suggestions.map(s => s.id).join(",")})`;
      } else {
        outcome = `FALSE_OPEN(${actualRoute})`;
        negativeFalseMatch++;
      }
    } else {
      totalMatchable++;
      if (res.status === "match" && actualRoute === tc.expectedRoute) {
        outcome = "PASS";
        correctAuto++;
      } else if (res.status === "clarify" && res.suggestions.some((s) => s.route === tc.expectedRoute)) {
        outcome = `CLARIFY_CONTAINS_TARGET(${res.suggestions.map(s => s.id).join(",")})`;
        askedClarifyOnMatchable++;
      } else {
        outcome = `WRONG(${res.status}:${actualRoute}!= ${tc.expectedRoute})`;
        wrongRoute++;
      }
    }

    rows.push({
      id: tc.id,
      lang: tc.lang,
      phrase: tc.phrase.slice(0, 38),
      status: res.status,
      actualRoute: actualRoute || (res.suggestions[0]?.route ? `top:${res.suggestions[0].route}` : "-"),
      score: res.topScore,
      outcome
    });
  }

  console.table(rows);
  const summary = {
    totalPhrases: VOICE_INTENT_TESTS.length,
    matchablePhrases: totalMatchable,
    routedCorrectlyAuto: correctAuto,
    askedClarificationWithTarget: askedClarifyOnMatchable,
    routedWronglyOrMissed: wrongRoute,
    ambiguousQueriesClarified: `${ambiguousClarified}/${totalAmbiguous}`,
    unrelatedRejectedNone: `${negativeRejectedCleanly}/${totalNegative}`,
    unrelatedFalseAutoOpen: negativeFalseMatch
  };
  console.log("SUMMARY:", JSON.stringify(summary, null, 2));
}

if (require.main === module) {
  run();
}

module.exports = { VOICE_INTENT_TESTS, run };

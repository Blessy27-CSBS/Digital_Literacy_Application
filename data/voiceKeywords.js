// GramaGuide — Offline Voice Intent Keyword Database
// Covers 6 tool routes and all 25 lessons across English, Tamil, Tanglish, Hindi, and Hinglish.

(function (global) {
  const VOICE_TOOL_ROUTES = [
    {
      id: "tool_scam",
      route: "#scam-detector",
      icon: "🕵️",
      title: {
        en: "Scam Shield — Is This Safe?",
        ta: "மோசடி பரிசோதனை — இது பாதுகாப்பா?",
        hi: "ठगी जांच — क्या यह सुरक्षित है?"
      },
      description: {
        en: "Paste or share any suspicious SMS or WhatsApp message to check warning signs.",
        ta: "சந்தேக SMS அல்லது வாட்ஸ்அப் செய்தியைப் பரிசோதிக்கவும்.",
        hi: "संदिग्ध SMS या वॉट्सऐप संदेश पेस्ट करके जांचें।"
      },
      phrases: [
        "scam detector", "check message", "is this safe", "verify sms", "scam check",
        "check this link", "check whatsapp message", "is this fraud",
        "mosadi parikshan", "message check pannu", "ithu nijama", "ithu scam ah",
        "மோசடி பரிசோதனை", "செய்தி சரிபார்", "இது பாதுகாப்பா", "லிங்க் சரிபார்",
        "संदिग्ध संदेश जांचें", "ठगी जांच", "मेसेज चेक करो", "क्या यह सुरक्षित है", "फ्रॉड चेक"
      ],
      keywords: [
        "scam", "fraud", "checker", "check", "verify", "suspicious", "shield", "safe", "analyzer",
        "mosadi", "yemathu", "parikshan", "sari", "nijama",
        "மோசடி", "ஏமாற்று", "சரிபார்", "பரிசோதி", "பாதுகாப்பா",
        "ठगी", "धोखा", "फ्रॉड", "जांचें", "चेक", "संदिग्ध"
      ]
    },
    {
      id: "tool_doctor",
      route: "#phone-doctor",
      icon: "📱",
      title: {
        en: "Phone Doctor Troubleshooter",
        ta: "போன் டாக்டர் (போன் பழுது தீர்வு)",
        hi: "फोन डॉक्टर (फोन समस्या समाधान)"
      },
      description: {
        en: "Step-by-step help for slow phone, storage full, battery drain, or internet not working.",
        ta: "போன் மெதுவாக ஓடுவது, இடம் நிறைவது, பேட்டரி, நெட் சிக்கலுக்குத் தீர்வு.",
        hi: "फोन धीमा होना, स्टोरेज भरना, बैटरी या नेट न चलने का आसान समाधान।"
      },
      phrases: [
        "phone doctor", "phone hanging", "battery drain", "storage full", "internet not working",
        "phone slow ah iruku", "net work aagala", "battery seekiram poguthu", "phone hang aaguthu",
        "போன் டாக்டர்", "போன் மெதுவாக இருக்கு", "பேட்டரி சீக்கிரம் குறையுது", "நெட் வரல",
        "फोन डॉक्टर", "फोन धीमा चल रहा है", "बैटरी जल्दी खत्म", "मोबाइल हैंग हो रहा है"
      ],
      keywords: [
        "doctor", "troubleshoot", "hang", "hanging", "slow", "battery", "storage", "repair", "problem", "fix",
        "medhuva", "hang", "velai", "seiyala", "pazhudhu",
        "டாக்டர்", "பழுது", "மெதுவாக", "பேட்டரி", "இடம்", "நெட்",
        "डॉक्टर", "हैंग", "धीमा", "बैटरी", "स्टोरेज", "समस्या", "खराब"
      ]
    },
    {
      id: "tool_family",
      route: "#family",
      icon: "👨‍👩‍👧",
      title: {
        en: "Teach Family & Volunteer Guide",
        ta: "குடும்பத்திற்குக் கற்பிக்கும் பகுதி",
        hi: "परिवार को सिखाने की गाइड"
      },
      description: {
        en: "Checklists to teach parents, grandparents, and children safely.",
        ta: "அம்மா அப்பா, தாத்தா பாட்டிக்குக் கற்றுக்கொடுக்க எளிய வழிகாட்டி.",
        hi: "माता-पिता, दादा-दादी और बच्चों को सिखाने के आसान कदम।"
      },
      phrases: [
        "teach family", "family mode", "teach grandparents", "teach parents",
        "kudumbam", "amma appa", "thatha paati", "veetla solli kudu",
        "குடும்பத்திற்கு கற்பி", "தாத்தா பாட்டி", "அம்மா அப்பா",
        "परिवार को सिखाएं", "दादा दादी", "माता पिता को सिखाएं"
      ],
      keywords: [
        "family", "teach", "grandparents", "parents", "volunteer", "checklist", "kids",
        "kudumbam", "thatha", "paati", "amma", "appa", "kathukodu",
        "குடும்பம்", "கற்பி", "தாத்தா", "பாட்டி", "சரிபார்ப்பு",
        "परिवार", "सिखाएं", "दादा", "दादी", "माता", "पिता"
      ]
    },
    {
      id: "tool_progress",
      route: "#progress",
      icon: "📊",
      title: {
        en: "Progress & Badges",
        ta: "உங்கள் முன்னேற்றம் & பதக்கங்கள்",
        hi: "मेरी प्रगति और पदक"
      },
      description: {
        en: "See completed lessons, quiz scores, badges, and confidence score.",
        ta: "முடித்த பாடங்கள், மதிப்பெண் மற்றும் பதக்கங்களைப் பாருங்கள்.",
        hi: "पूरे किए गए पाठ, क्विज नंबर और पदक देखें।"
      },
      phrases: [
        "my progress", "show badges", "my score", "digital confidence",
        "evlo mudichen", "padhakkam", "munnetram",
        "என் முன்னேற்றம்", "பதக்கங்கள்", "மதிப்பெண்",
        "मेरी प्रगति", "मेरे पदक", "कितना सीखा", "मेरा स्कोर"
      ],
      keywords: [
        "progress", "badge", "badges", "score", "confidence", "award", "completed", "certificate",
        "munnetram", "padhakkam", "score", "mudichadhu",
        "முன்னேற்றம்", "பதக்கம்", "மதிப்பெண்", "நம்பிக்கை",
        "प्रगति", "पदक", "इनाम", "स्कोर", "अंक"
      ]
    },
    {
      id: "tool_practice",
      route: "#practice",
      icon: "🎯",
      title: {
        en: "Practice Hub & Quizzes",
        ta: "பயிற்சி & வினாடி வினா",
        hi: "अभ्यास और क्विज"
      },
      description: {
        en: "Jump straight into safety quizzes and hands-on simulator drills.",
        ta: "வினாடி வினா கேள்விகள் மற்றும் நேரடி பயிற்சிகளில் செல்லுங்கள்.",
        hi: "सुरक्षा प्रश्नोत्तरी और अभ्यास खेल खेलें।"
      },
      phrases: [
        "practice quiz", "take quiz", "practice hub", "start test",
        "vinadi vina", "pyarchi seyyalam", "quiz vilayadu",
        "பயிற்சி செய்", "வினாடி வினா", "கேள்வி பதில்",
        "प्रैक्टिस", "क्विज शुरू करें", "सवाल जवाब", "अभ्यास केंद्र"
      ],
      keywords: [
        "practice", "quiz", "quizzes", "test", "exam", "drill", "hub",
        "pyarchi", "vinadi", "vina", "vilayadu",
        "பயிற்சி", "வினாடி", "வினா", "தேர்வு",
        "अभ्यास", "प्रैक्टिस", "क्विज", "टेस्ट", "प्रश्न"
      ]
    },
    {
      id: "tool_settings",
      route: "#settings",
      icon: "⚙️",
      title: {
        en: "Settings & Language",
        ta: "அமைப்புகள் & மொழி",
        hi: "सेटिंग्स और भाषा"
      },
      description: {
        en: "Change language, Large Text, High Contrast, or Voice settings.",
        ta: "தமிழ்/இந்தி மொழி, பெரிய எழுத்து, குரல் அமைப்புகளை மாற்றவும்.",
        hi: "भाषा, बड़े अक्षर, हाई कंट्रास्ट और आवाज बदलें।"
      },
      phrases: [
        "open settings", "change language", "large text", "high contrast", "voice settings",
        "tamil language", "hindi language", "settings open pannu", "ezhuthu perisu pannu",
        "அமைப்புகள்", "மொழி மாற்று", "பெரிய எழுத்து", "குரல் அமைப்பு",
        "सेटिंग्स खोलें", "भाषा बदलें", "बड़े अक्षर", "आवाज बंद"
      ],
      keywords: [
        "settings", "language", "font", "contrast", "accessibility", "large", "mute", "voice",
        "amaippu", "mozhi", "perisu", "ezhuthu",
        "அமைப்பு", "மொழி", "எழுத்து", "வண்ணம்",
        "सेटिंग्स", "सेटिंग", "भाषा", "अक्षर", "कंट्रास्ट"
      ]
    }
  ];

  // Offline spoken & Tanglish/Hinglish keywords mapped to each of the 25 lesson IDs
  const VOICE_LESSON_KEYWORDS = {
    l_phone_1: {
      phrases: ["make a phone call", "how to call", "dial number", "call pannuvathu eppadi", "phone call seivathu", "फोन कॉल कैसे करें", "कॉल करना सिखाओ"],
      keywords: ["call", "dial", "dialer", "ring", "phone", "number", "calling", "azhaippu", "pesu", "கால்", "அழைப்பு", "நம்பர்", "டயல்", "कॉल", "डायल", "मिलाना"]
    },
    l_phone_2: {
      phrases: ["send sms", "text message", "sms anuppu", "kuruncheithi", "sms kaise bheje", "संदेश कैसे भेजें"],
      keywords: ["sms", "text", "inbox", "reply", "kuruncheithi", "sandesh", "குறுஞ்செய்தி", "மெசேஜ்", "एसएमएस", "संदेश", "मैसेज"]
    },
    l_phone_3: {
      phrases: ["take photo", "view gallery", "open camera", "photo edukkalam", "tasveer khicho", "फोटो खींचना"],
      keywords: ["photo", "camera", "gallery", "picture", "shutter", "pugaipadam", "padam", "tasveer", "புகைப்படம்", "கேமரா", "फोटो", "कैमरा", "गैलरी"]
    },
    l_phone_5: {
      phrases: ["lock phone", "screen lock", "pin lock", "pattern lock", "phone poottu", "फोन लॉक करें", "स्क्रीन लॉक"],
      keywords: ["lock", "pattern", "unlock", "screen", "security", "poottu", "tala", "பூட்டு", "பேட்டர்ன்", "பூட்ட", "लॉक", "पैटर्न", "ताला"]
    },
    l_net_5: {
      phrases: ["play store", "install app", "download safe app", "apk danger", "app download pannu", "प्ले स्टोर से ऐप"],
      keywords: ["play", "store", "install", "download", "app", "apps", "apk", "playstore", "nillu", "நிறுவு", "ப்ளே", "ஸ்டோர்", "प्ले", "स्टोर", "इंस्टॉल", "डाउनलोड"]
    },
    l_pay_2: {
      phrases: ["scan qr", "shop qr", "qr code payment", "kadai qr scan", "qr kaise scan kare", "दुकान का क्यूआर"],
      keywords: ["qr", "scan", "scanner", "shop", "sticker", "standee", "kadai", "dukaan", "ஸ்கேன்", "கடை", "क्यूआर", "स्कैन", "दुकान"]
    },
    l_pay_3: {
      phrases: ["upi payment", "send money upi", "pay with upi", "panam anuppu", "paise kaise bheje", "यूपीआई पेमेंट"],
      keywords: ["upi", "pay", "payment", "money", "send", "transfer", "gpay", "phonepe", "paytm", "panam", "kattanam", "paise", "பணம்", "கட்டணம்", "யுபிஐ", "यूपीआई", "भुगतान", "पैसे"]
    },
    l_pay_4: {
      phrases: ["pin vs otp", "fake collect request", "receive money pin", "pin podalama", "panam vaanga pin", "पिन और ओटीपी"],
      keywords: ["collect", "request", "cashback", "receive", "mistake", "refund", "வேறுபாடு", "கோரிக்கை", "வாங்க", "अंतर", "रिक्वेस्ट", "रिफंड"]
    },
    l_pay_5: {
      phrases: ["check bank balance", "how much money in bank", "bank balance check", "account balance", "iruppu paar", "ख़ाते का बैलेंस"],
      keywords: ["balance", "bank", "account", "check", "passbook", "iruppu", "khata", "khate", "இருப்பு", "வங்கி", "கணக்கு", "बैलेंस", "बैंक", "खाते"]
    },
    l_safe_1: {
      phrases: ["never share otp", "tell otp", "otp safety", "otp sollalama", "otp batana", "ओटीपी किसी को न बताएं"],
      keywords: ["otp", "share", "secret", "password", "பகிர்", "ஓடிபி", "ரகசிய", "ओटीपी", "शेयर", "बताएं"]
    },
    l_safe_2: {
      phrases: ["lottery scam", "fake prize", "lucky draw", "won 50000", "lottery vandhudhu", "लॉटरी ईनाम"],
      keywords: ["lottery", "prize", "won", "winner", "jackpot", "gift", "draw", "parisu", "inam", "லாட்டரி", "பரிசு", "लॉटरी", "ईनाम", "इनाम"]
    },
    l_safe_3: {
      phrases: ["dangerous link", "strange link", "free recharge link", "unknown link", "mosadi link", "இலவச ரீசார்ஜ்", "खतरनाक लिंक"],
      keywords: ["link", "links", "url", "website", "recharge", "click", "bitly", "xyz", "இணைப்பு", "லிங்க்", "ரீசார்ஜ்", "लिंक", "वेबसाइट"]
    },
    l_safe_4: {
      phrases: ["fake bank call", "kyc update threat", "electricity disconnection", "power cut threat", "current cut", "bijli bill", "केवाईसी कॉल", "बिजली बिल"],
      keywords: ["kyc", "electricity", "power", "bill", "disconnect", "officer", "threat", "suspension", "minsaram", "bijli", "கரண்ட்", "மின்சாரம்", "வங்கி", "अधिकारी", "बिजली", "बिल", "केवाईसी"]
    },
    l_safe_5: {
      phrases: ["social media privacy", "facebook privacy", "fake profile", "lock account", "போலி கணக்கு", "प्राइवेसी"],
      keywords: ["social", "facebook", "instagram", "privacy", "profile", "friend", "duplicate", "தனியுரிமை", "சுயவிவரம்", "சமூக", "प्राइवेसी", "प्रोफाइल", "सोशल"]
    },
    l_safe_6: {
      phrases: ["app permissions", "allow contacts", "torch permission", "app anumathi", "ऐप की परमिशन"],
      keywords: ["permission", "permissions", "allow", "deny", "location", "contacts", "torch", "calculator", "anumathi", "அனுமதி", "செயலி", "परमिशन", "अनुमतियां"]
    },
    l_safe_7: {
      phrases: ["public wifi", "free wifi", "railway wifi", "bus stand wifi", "பொது வைஃபை", "पब्लिक वाईफाई"],
      keywords: ["wifi", "public", "free", "hotspot", "station", "வைஃபை", "பொது", "वाईफाई", "वाई-फाई", "पब्लिक"]
    },
    l_safe_8: {
      phrases: ["if scammed", "lost money fraud", "call 1930", "cybercrime helpline", "panam pochu", "paise kat gaye", "फ्रॉड हो जाए तो"],
      keywords: ["1930", "helpline", "scammed", "stolen", "report", "complaint", "police", "cybercrime", "utr", "ஏமாற்ற", "உதவி", "புகார்", "फ्रॉड", "हेल्पलाइन", "शिकायत"]
    },
    l_farm_3: {
      phrases: ["sick crop photo", "crop leaf", "agridoctor", "pesticide crop", "payir noi", "fasal ki photo", "बीमार फसल"],
      keywords: ["crop", "farm", "farming", "farmer", "leaf", "disease", "insect", "agri", "payir", "vivasaayam", "kheti", "fasal", "பயிர்", "விவசாய", "இலை", "फसल", "खेती", "बीमार"]
    },
    l_biz_2: {
      phrases: ["digital khata", "credit ledger", "record udhaar", "kadan kanakku", "hisab kitab", "खाता बही"],
      keywords: ["khata", "ledger", "credit", "due", "customer", "shopkeeper", "udhaar", "kadan", "kanakku", "hisab", "காதா", "கடன்", "கணக்கு", "खाता", "उधार", "बही", "हिसाब"]
    },
    l_biz_5: {
      phrases: ["fake payment screenshot", "soundbox verify", "customer screenshot", "போலி ஸ்கிரீன்ஷாட்", "नकली स्क्रीनशॉट"],
      keywords: ["screenshot", "soundbox", "receipt", "buyer", "fake", "pending", "ஸ்கிரீன்ஷாட்", "ஒலிப்பெட்டி", "சவுண்ட்பாக்ஸ்", "स्क्रीनशॉट", "साउंडबॉक्स"]
    },
    l_comm_1: {
      phrases: ["whatsapp video call", "whatsapp voice call", "call children", "video pesalam", "वीडियो कॉल कैसे करें"],
      keywords: ["whatsapp", "video", "voice", "family", "flip", "blackmail", "வாட்ஸ்அப்", "வீடியோ", "முகம்பார்த்து", "वीडियो", "वॉट्सऐप"]
    },
    l_comm_2: {
      phrases: ["send voice note", "voice message", "green mic", "hold mic", "குரல் செய்தி", "वॉयस नोट"],
      keywords: ["voice", "note", "mic", "microphone", "record", "audio", "typing", "kurall", "kural", "மைக்", "குரல்", "वॉयस", "माइक", "बोलकर"]
    },
    l_comm_5: {
      phrases: ["fake news", "whatsapp rumor", "forwarded many times", "போலி செய்தி", "फर्जी खबर"],
      keywords: ["news", "rumor", "rumors", "forward", "forwarded", "verify", "vadhandhi", "afwah", "செய்தி", "வதந்தி", "பகிர", "अफवाह", "खबर", "फॉरवर्ड"]
    },
    l_maps_1: {
      phrases: ["find route", "google maps", "hospital directions", "way to market", "vazhi paar", "अस्पताल का रास्ता"],
      keywords: ["map", "maps", "route", "direction", "directions", "hospital", "market", "road", "navigation", "vazhi", "rasta", "வரைபடம்", "மேப்", "வழி", "மருத்துவமனை", "சந்தை", "नक्शा", "मैप", "रास्ता", "अस्पताल", "बाजार"]
    },
    l_ai_5: {
      phrases: ["ai fake video", "voice clone", "deepfake", "fake relative call", "ai போலி", "डीपफेक"],
      keywords: ["ai", "deepfake", "clone", "cloned", "fake", "relative", "accident", "mimic", "டீப்ஃபேக்", "போலி", "குரல்", "डीपफेक", "एआई", "नकली"]
    }
  };

  const payload = { VOICE_TOOL_ROUTES, VOICE_LESSON_KEYWORDS };
  global.VOICE_KEYWORDS_DATA = payload;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = payload;
  }
})(typeof window !== "undefined" ? window : globalThis);

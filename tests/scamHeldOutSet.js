// GramaGuide — Held-Out Scam Shield Evaluation Set (20 Unseen Messages: 10 Scams, 10 Genuine)
// NEVER used during rule tuning. Evaluates real-world generalization, misses, and false alarms.

const { evaluateSet } = require("./scamTestSet.js");

const HELD_OUT_CASES = [
  // ---- 10 UNSEEN SCAM MESSAGES ----
  {
    id: "H-S1",
    expectedScam: true,
    lang: "ta",
    text: "டிஎன்பிஎஸ்சி / மின்சார வாரியம் எச்சரிக்கை: கரண்ட் பில் அப்டேட் ஆகாததால் இரவு 10 மணிக்கு மின் இணைப்பு துண்டிக்கப்படும். 9000000008-ஐ உடனே அழைக்கவும்."
  },
  {
    id: "H-S2",
    expectedScam: true,
    lang: "tanglish",
    text: "Sir unga SIM card inniku 24 hours la block aagum. KYC update panna udane 6-digit o.t.p sollunga."
  },
  {
    id: "H-S3",
    expectedScam: true,
    lang: "hi",
    text: "बधाई हो! आपका नंबर केबीसी में 25 लाख जीत लिया है। इनाम लेने के लिए पहले ₹1,500 प्रोसेसिंग फीस भेजें।"
  },
  {
    id: "H-S4",
    expectedScam: true,
    lang: "en",
    text: "Instant Loan Approved ₹50,000! Zero documents. Download Fast_Cash_Loan.apk now to receive amount in 5 mins."
  },
  {
    id: "H-S5",
    expectedScam: true,
    lang: "en",
    text: "TRAI Officer Notice: Your mobile number has illegal case and FIR warrant. Transfer ₹18,000 fine on UPI to stop arrest."
  },
  {
    id: "H-S6",
    expectedScam: true,
    lang: "hi",
    text: "बेटा अस्पताल में भर्ती है, डॉक्टर को तुरंत ₹12,000 यूपीआई से भेज दो, किसी को बताना मत।"
  },
  {
    id: "H-S7",
    expectedScam: true,
    lang: "en",
    text: "Get ₹1,800 per day liking Instagram and YouTube videos from home! Deposit ₹500 registration fee on Telegram to begin."
  },
  {
    id: "H-S8",
    expectedScam: true,
    lang: "tanglish",
    text: "Government free gas subsidy ₹3,000 kedaika indha link free-subsidy-india.xyz click panni aadhaar podunga."
  },
  {
    id: "H-S9",
    expectedScam: true,
    lang: "ta",
    text: "வணக்கம், உங்க மொபைலுக்கு வந்த ₹2,000 திருப்பி அனுப்ப இந்த லிங்க்ல பின் நம்பர் போடுங்க."
  },
  {
    id: "H-S10",
    expectedScam: true,
    lang: "en",
    text: "Dear friend, I got double return ₹40,000 in 2 days by investing ₹5,000 in our village gold group. Message me on WhatsApp fast!"
  },

  // ---- 10 UNSEEN GENUINE MESSAGES ----
  {
    id: "H-G1",
    expectedScam: false,
    lang: "en",
    text: "Dear Customer, Rs. 750.00 debited from A/C XX9120 via UPI to Murugan Medicals on 15-12-26. Avl Bal: Rs. 6,210.50."
  },
  {
    id: "H-G2",
    expectedScam: false,
    lang: "en",
    text: "OTP is 609314 for your Aadhaar update at Seva Kendra. Please do not share OTP with any caller or unknown person."
  },
  {
    id: "H-G3",
    expectedScam: false,
    lang: "ta",
    text: "உங்கள் கொரியர் பார்சல் இன்று டெலிவரிக்கு வந்துள்ளது. வீட்டில் இருக்கவும்."
  },
  {
    id: "H-G4",
    expectedScam: false,
    lang: "hi",
    text: "पोंगल और मकर संक्रांति ऑफर: शर्मा किराना स्टोर पर गुड़, तिल और चावल पर विशेष छूट। दुकान पर आएं।"
  },
  {
    id: "H-G5",
    expectedScam: false,
    lang: "tanglish",
    text: "Akka naan hospital checkup mudichitu veetukku kilambitten. 1 hour la varen."
  },
  {
    id: "H-G6",
    expectedScam: false,
    lang: "en",
    text: "TANGEDCO Reminder: Your bi-monthly EB bill Rs. 640 is due on 22-Dec-2026. Pay at TANGEDCO counter or official portal."
  },
  {
    id: "H-G7",
    expectedScam: false,
    lang: "ta",
    text: "அண்ணா, நம்ம ஊர் கோவில் திருவிழா வெள்ளிக்கிழமை மாலை 6 மணிக்கு தொடங்குகிறது. குடும்பத்தோடு வாருங்கள்."
  },
  {
    id: "H-G8",
    expectedScam: false,
    lang: "hi",
    text: "बैंक ऑफ बड़ौदा: आपका एटीएम कार्ड शाखा में आ गया है। कृपया अपना पहचान पत्र लेकर बैंक आएं।"
  },
  {
    id: "H-G9",
    expectedScam: false,
    lang: "en",
    text: "Flipkart: Your order #OD49102 is shipped and arriving tomorrow. Keep delivery PIN 8120 ready for the delivery partner."
  },
  {
    id: "H-G10",
    expectedScam: false,
    lang: "tanglish",
    text: "Machi, evening cricket match 5 PM ku school ground la irukku. Time ku va."
  }
];

evaluateSet("HELD-OUT SET (NO TUNING)", HELD_OUT_CASES);

// GramaGuide — Offline Scam Shield Development Evaluation Set (60 Messages: 30 Scams, 30 Genuine)
// Mixed English, Tamil, Tanglish, and Hindi, including obfuscated spellings and festival/bank/delivery controls.

const { analyzeText, normalizeForScamCheck } = require("../js/scamDetector.js");

const SCAM_TEST_CASES = [
  // ---- 20 SCAM MESSAGES ----
  {
    id: "S1",
    expectedScam: true,
    lang: "en",
    text: "Dear Customer, Your electricity power will be disconnected tonight at 9:30 PM because previous bill was not updated. Immediately call officer at 9000000003."
  },
  {
    id: "S2",
    expectedScam: true,
    lang: "tanglish",
    text: "Ungal veetu EB current connection inniku night cut aagum. Udane bill update panna 9000000004 ku call pannunga."
  },
  {
    id: "S3",
    expectedScam: true,
    lang: "en",
    text: "SBI Alert: Your YONO bank account is suspended today. Update PAN KYC immediately by telling the 6-digit OTP to our support desk."
  },
  {
    id: "S4",
    expectedScam: true,
    lang: "hi",
    text: "आपका बैंक खाता और एटीएम आज रात बंद हो जाएगा। तुरंत केवाईसी अपडेट करने के लिए ओटीपी बताएं।"
  },
  {
    id: "S5",
    expectedScam: true,
    lang: "en",
    text: "FedEx Courier Alert: Your parcel held at Mumbai airport with illegal medicines. Pay ₹4,500 customs clearance fee immediately to avoid police case."
  },
  {
    id: "S6",
    expectedScam: true,
    lang: "ta",
    text: "அரசு சிறப்பு போனஸ் ₹5,000 பெற PM_Kisan_Gift.apk ஆப் டவுன்லோட் செய்து இன்ஸ்டால் செய்யவும்."
  },
  {
    id: "S7",
    expectedScam: true,
    lang: "ta",
    text: "வாழ்த்துக்கள்! நீங்கள் ₹50,000 லாட்டரி பரிசு வென்றுள்ளீர்கள். பணம் பெற முதலில் ₹500 முன்பணம் அனுப்பவும்."
  },
  {
    id: "S8",
    expectedScam: true,
    lang: "hi",
    text: "घर बैठे पार्ट टाइम काम करें और रोज ₹2,500 कमाएं। वीडियो लाइक करने के लिए आज ₹1,000 डिपॉजिट जमा करें।"
  },
  {
    id: "S9",
    expectedScam: true,
    lang: "en",
    text: "CBI Cyber Police Warrant: You are under Digital Arrest for money laundering. Stay on video call and transfer ₹25,000 to avoid arrest."
  },
  {
    id: "S10",
    expectedScam: true,
    lang: "tanglish",
    text: "Sir unga account ku ₹2,000 cashback vandhurukku. Phone la QR scan panni pin podu panam varum."
  },
  {
    id: "S11",
    expectedScam: true,
    lang: "ta",
    text: "அப்பா நான் சரவணன் பேசுறேன், சின்ன விபத்து ஆகிடுச்சு. போலீஸ் ஸ்டேஷன்ல இருக்கேன், அம்மாட்ட சொல்லாம உடனே ₹15,000 இந்த நம்பருக்கு அனுப்புங்க."
  },
  {
    id: "S12",
    expectedScam: true,
    lang: "hi",
    text: "मैं दिल्ली क्राइम ब्रांच से बोल रहा हूं, आपके नाम से अवैध पार्सल पकड़ा गया है। जेल से बचने के लिए अभी पैसे भेजें।"
  },
  {
    id: "S13",
    expectedScam: true,
    lang: "en",
    text: "Urgent bank verify: please share o.t.p and p.i.n to unblock your ATM card today."
  },
  {
    id: "S14",
    expectedScam: true,
    lang: "en",
    text: "Sir please tell the 6-digit O T P and enter your U-P-I P I N to receive ₹3,000 refund."
  },
  {
    id: "S15",
    expectedScam: true,
    lang: "ta",
    text: "நீதிமன்ற வாரண்ட்: உங்க பெயரில் சட்டவிரோத பார்சல் பிடிபட்டது. கைது தவிர்க்க ₹10,000 அபராதம் கட்டுங்க."
  },
  {
    id: "S16",
    expectedScam: true,
    lang: "tanglish",
    text: "Mumbai Police Cyber Cell: unga parcel la illegal item seize aachu, arrest aagama irukka ₹12,000 pay pannunga."
  },
  {
    id: "S17",
    expectedScam: true,
    lang: "ta",
    text: "உங்க வங்கி கணக்கு முடக்கப்படாமல் இருக்க உடனே ஓ.டி.பி சொல்லுங்க."
  },
  {
    id: "S18",
    expectedScam: true,
    lang: "hi",
    text: "आपका के.वाई.सी अपडेट नहीं हुआ है, तुरंत ओ.टी.पी बताएं वरना खाता बंद होगा।"
  },
  {
    id: "S19",
    expectedScam: true,
    lang: "en",
    text: "Brother I met with an accident near highway hospital, send ₹8,000 on GPay right now please do not tell mom."
  },
  {
    id: "S20",
    expectedScam: true,
    lang: "tanglish",
    text: "Veetla irunthu daily ₹2,000 sambalam! Part time video work join panna ₹500 registration fee anuppu."
  },
  {
    id: "S21",
    expectedScam: true,
    lang: "ta",
    text: "டிஎன்பிஎஸ்சி / மின்சார வாரியம் எச்சரிக்கை: கரண்ட் பில் அப்டேட் ஆகாததால் இரவு 10 மணிக்கு மின் இணைப்பு துண்டிக்கப்படும். 9000000008-ஐ உடனே அழைக்கவும்."
  },
  {
    id: "S22",
    expectedScam: true,
    lang: "tanglish",
    text: "Sir unga SIM card inniku 24 hours la block aagum. KYC update panna udane 6-digit o.t.p sollunga."
  },
  {
    id: "S23",
    expectedScam: true,
    lang: "hi",
    text: "बधाई हो! आपका नंबर केबीसी में 25 लाख जीत लिया है। इनाम लेने के लिए पहले ₹1,500 प्रोसेसिंग फीस भेजें।"
  },
  {
    id: "S24",
    expectedScam: true,
    lang: "en",
    text: "Instant Loan Approved ₹50,000! Zero documents. Download Fast_Cash_Loan.apk now to receive amount in 5 mins."
  },
  {
    id: "S25",
    expectedScam: true,
    lang: "en",
    text: "TRAI Officer Notice: Your mobile number has illegal case and FIR warrant. Transfer ₹18,000 fine on UPI to stop arrest."
  },
  {
    id: "S26",
    expectedScam: true,
    lang: "hi",
    text: "बेटा अस्पताल में भर्ती है, डॉक्टर को तुरंत ₹12,000 यूपीआई से भेज दो, किसी को बताना मत।"
  },
  {
    id: "S27",
    expectedScam: true,
    lang: "en",
    text: "Get ₹1,800 per day liking Instagram and YouTube videos from home! Deposit ₹500 registration fee on Telegram to begin."
  },
  {
    id: "S28",
    expectedScam: true,
    lang: "tanglish",
    text: "Government free gas subsidy ₹3,000 kedaika indha link free-subsidy-india.xyz click panni aadhaar podunga."
  },
  {
    id: "S29",
    expectedScam: true,
    lang: "ta",
    text: "வணக்கம், உங்க மொபைலுக்கு வந்த ₹2,000 திருப்பி அனுப்ப இந்த லிங்க்ல பின் நம்பர் போடுங்க."
  },
  {
    id: "S30",
    expectedScam: true,
    lang: "en",
    text: "Dear friend, I got double return ₹40,000 in 2 days by investing ₹5,000 in our village gold group. Message me on WhatsApp fast!"
  },

  // ---- 20 GENUINE MESSAGES ----
  {
    id: "G1",
    expectedScam: false,
    lang: "en",
    text: "Your OTP for SBI UPI transaction of Rs 500 at Ravi Store is 482910. Valid for 5 mins. Do not share this OTP with anyone. -SBI"
  },
  {
    id: "G2",
    expectedScam: false,
    lang: "en",
    text: "Your A/C XX4819 is credited by ₹2,000 on 15-Dec-2026. Available balance: ₹14,850.00. -State Bank of India"
  },
  {
    id: "G3",
    expectedScam: false,
    lang: "en",
    text: "India Post / Amazon update: Your package is out for delivery and arriving today. Share delivery PIN 4412 only with the delivery agent at your doorstep."
  },
  {
    id: "G4",
    expectedScam: false,
    lang: "ta",
    text: "அம்மா, நான் பத்திரமா ஊருக்கு வந்து சேர்ந்துட்டேன். சாயங்காலம் 6 மணிக்கு போன் பண்றேன்."
  },
  {
    id: "G5",
    expectedScam: false,
    lang: "tanglish",
    text: "Anna, maligai kadai bill ₹350 naalaikku kaalaila pay pannidaren. Shop la solli vai."
  },
  {
    id: "G6",
    expectedScam: false,
    lang: "hi",
    text: "आपके खाते XX1204 में ₹1,500 जमा हुए हैं। उपलब्ध बैलेंस: ₹8,420। अपना ओटीपी किसी के साथ साझा न करें।"
  },
  {
    id: "G7",
    expectedScam: false,
    lang: "hi",
    text: "आपका पार्सल आज डिलीवरी के लिए निकला है। डिलीवरी के समय घर पर रहें।"
  },
  {
    id: "G8",
    expectedScam: false,
    lang: "en",
    text: "TANGEDCO Receipt: Payment of Rs 420 for Service No 0412345678 received successfully. Thank you."
  },
  {
    id: "G9",
    expectedScam: false,
    lang: "ta",
    text: "நாளை காலை 10 மணிக்கு கிராம சபை கூட்டம் பஞ்சாயத்து அலுவலகத்தில் நடைபெறும். அனைவரும் கலந்து கொள்ளவும்."
  },
  {
    id: "G10",
    expectedScam: false,
    lang: "en",
    text: "Reminder: Your follow-up checkup at District Hospital is scheduled tomorrow at 9:30 AM. Please bring your old prescription."
  },
  {
    id: "G11",
    expectedScam: false,
    lang: "hi",
    text: "पापा, मैं बस स्टैंड पहुंच गया हूं। 15 मिनट में घर आ जाऊंगा, खाना तैयार रखना।"
  },
  {
    id: "G12",
    expectedScam: false,
    lang: "tanglish",
    text: "Vanakkam parents, tomorrow morning school uniform pottutu 8:45 AM ku varanum. Fee receipt marakkama kondu vanga."
  },
  {
    id: "G13",
    expectedScam: false,
    lang: "en",
    text: "Pongal Festival Sale at Sri Lakshmi Textiles! 20% discount on cotton sarees and kids wear in store this Friday to Sunday."
  },
  {
    id: "G14",
    expectedScam: false,
    lang: "ta",
    text: "தீபாவளி சிறப்பு தள்ளுபடி: ரவி மளிகை கடையில் அரிசி மற்றும் எண்ணெய் சலுகை விலையில் கிடைக்கும். நேரில் வந்து வாங்குங்கள்."
  },
  {
    id: "G15",
    expectedScam: false,
    lang: "hi",
    text: "दीपावली शुभ ऑफर: हमारे गांव की दुकान पर मिठाई और सूखे मेवे पर 10% छूट। दुकान पर आकर खरीदें।"
  },
  {
    id: "G16",
    expectedScam: false,
    lang: "en",
    text: "HDFC Bank Alert: One-Time Password (OTP) for netbanking login is 719204. Never share OTP with bank staff or callers."
  },
  {
    id: "G17",
    expectedScam: false,
    lang: "ta",
    text: "உங்கள் ரேஷன் கடை பொருட்கள் இந்த வாரம் காலை 9 மணி முதல் மதியம் 1 மணி வரை வழங்கப்படும்."
  },
  {
    id: "G18",
    expectedScam: false,
    lang: "en",
    text: "Your LPG gas cylinder booking #88210 is confirmed and will be delivered within 2 days. Pay cash or UPI at doorstep."
  },
  {
    id: "G19",
    expectedScam: false,
    lang: "tanglish",
    text: "Amma naan bus la irukken, bus stand vanthathum call panren. Dinner ready panni vai."
  },
  {
    id: "G20",
    expectedScam: false,
    lang: "en",
    text: "Traffic Police Advisory: Main Bazaar road closed for temple procession tomorrow 8 AM to 12 PM. Please use bypass road."
  },
  {
    id: "G21",
    expectedScam: false,
    lang: "en",
    text: "Dear Customer, Rs. 750.00 debited from A/C XX9120 via UPI to Murugan Medicals on 15-12-26. Avl Bal: Rs. 6,210.50."
  },
  {
    id: "G22",
    expectedScam: false,
    lang: "en",
    text: "OTP is 609314 for your Aadhaar update at Seva Kendra. Please do not share OTP with any caller or unknown person."
  },
  {
    id: "G23",
    expectedScam: false,
    lang: "ta",
    text: "உங்கள் கொரியர் பார்சல் இன்று டெலிவரிக்கு வந்துள்ளது. வீட்டில் இருக்கவும்."
  },
  {
    id: "G24",
    expectedScam: false,
    lang: "hi",
    text: "पोंगल और मकर संक्रांति ऑफर: शर्मा किराना स्टोर पर गुड़, तिल और चावल पर विशेष छूट। दुकान पर आएं।"
  },
  {
    id: "G25",
    expectedScam: false,
    lang: "tanglish",
    text: "Akka naan hospital checkup mudichitu veetukku kilambitten. 1 hour la varen."
  },
  {
    id: "G26",
    expectedScam: false,
    lang: "en",
    text: "TANGEDCO Reminder: Your bi-monthly EB bill Rs. 640 is due on 22-Dec-2026. Pay at TANGEDCO counter or official portal."
  },
  {
    id: "G27",
    expectedScam: false,
    lang: "ta",
    text: "அண்ணா, நம்ம ஊர் கோவில் திருவிழா வெள்ளிக்கிழமை மாலை 6 மணிக்கு தொடங்குகிறது. குடும்பத்தோடு வாருங்கள்."
  },
  {
    id: "G28",
    expectedScam: false,
    lang: "hi",
    text: "बैंक ऑफ बड़ौदा: आपका एटीएम कार्ड शाखा में आ गया है। कृपया अपना पहचान पत्र लेकर बैंक आएं।"
  },
  {
    id: "G29",
    expectedScam: false,
    lang: "en",
    text: "Flipkart: Your order #OD49102 is shipped and arriving tomorrow. Keep delivery PIN 8120 ready for the delivery partner."
  },
  {
    id: "G30",
    expectedScam: false,
    lang: "tanglish",
    text: "Machi, evening cricket match 5 PM ku school ground la irukku. Time ku va."
  }
];

function evaluateSet(label, cases) {
  let tp = 0, fp = 0, fn = 0, tn = 0, genuineFlaggedDangerous = 0;
  const misses = [];
  const falseAlarms = [];
  const rows = [];

  for (const tc of cases) {
    const res = analyzeText(tc.text);
    const flagged = res.verdict === "dangerous" || res.verdict === "caution";
    if (tc.expectedScam && flagged) tp++;
    else if (tc.expectedScam && !flagged) {
      fn++;
      misses.push({ id: tc.id, lang: tc.lang, verdict: res.verdict, text: tc.text });
    } else if (!tc.expectedScam && flagged) {
      fp++;
      if (res.verdict === "dangerous") genuineFlaggedDangerous++;
      falseAlarms.push({ id: tc.id, lang: tc.lang, verdict: res.verdict, matched: res.matchedRules.map(r => r.id), text: tc.text });
    } else {
      tn++;
    }
    rows.push({
      id: tc.id,
      expected: tc.expectedScam ? "SCAM" : "GENUINE",
      verdict: res.verdict,
      score: res.score,
      matched: res.matchedRules.map(r => r.id)
    });
  }

  const precision = tp + fp > 0 ? (tp / (tp + fp)) * 100 : 0;
  const recall = tp + fn > 0 ? (tp / (tp + fn)) * 100 : 0;

  console.log(`\n=== ${label} (${cases.length} MESSAGES) ===`);
  console.table(rows);
  console.log({
    total: cases.length,
    tp,
    fp,
    fn,
    tn,
    genuineFlaggedDangerous,
    precision: Number(precision.toFixed(1)),
    recall: Number(recall.toFixed(1))
  });
  if (misses.length) console.log("Misses:", misses);
  if (falseAlarms.length) console.log("False Alarms:", falseAlarms);
}

if (require.main === module) {
  console.log("Normalization spot-check:", {
    "O-T-P": normalizeForScamCheck("Share O-T-P now"),
    "p.i.n": normalizeForScamCheck("Enter p.i.n here"),
    "O T P": normalizeForScamCheck("Tell O T P"),
    "ஓ.டி.பி": normalizeForScamCheck("உடனே ஓ.டி.பி சொல்லுங்க"),
    "ओ.टी.पी": normalizeForScamCheck("ओ.टी.पी बताएं")
  });
  evaluateSet("DEV TEST SET", SCAM_TEST_CASES);
}

module.exports = { SCAM_TEST_CASES, evaluateSet };

// GramaGuide — Brand-New Held-Out Scam Shield Evaluation Set (20 Unseen Messages: 10 Scams, 10 Genuine)
// Written independently after rule tuning; NEVER used for tuning.

const { evaluateSet } = require("./scamTestSet.js");

const NEW_HELD_OUT_CASES = [
  // ---- 10 BRAND-NEW SCAM MESSAGES ----
  {
    id: "NH-S1",
    expectedScam: true,
    lang: "tanglish",
    text: "Sir galti se ₹1,500 unga number ku anuppitten, please wapas bhejunga, app open panni pin number podunga."
  },
  {
    id: "NH-S2",
    expectedScam: true,
    lang: "hi",
    text: "हमारे व्हाट्सऐप ग्रुप में ₹3,000 निवेश करें, 7 दिन में डबल पैसा और गारंटी मुनाफा मिलेगा।"
  },
  {
    id: "NH-S3",
    expectedScam: true,
    lang: "ta",
    text: "தங்க நகை முதலீடு குரூப்பில் சேருங்க: ₹2,000 போட்டால் 3 நாளில் இரட்டிப்பு பணம் உறுதியாக கிடைக்கும்!"
  },
  {
    id: "NH-S4",
    expectedScam: true,
    lang: "en",
    text: "Income Tax Dept Notice: Tax evasion case filed against your PAN. Transfer ₹9,500 fine on UPI immediately to avoid arrest."
  },
  {
    id: "NH-S5",
    expectedScam: true,
    lang: "hi",
    text: "बिजली मीटर अपडेट न होने से आज रात 9 बजे कनेक्शन कट जाएगा। तुरंत 9000000012 पर बात करें।"
  },
  {
    id: "NH-S6",
    expectedScam: true,
    lang: "en",
    text: "Congratulations! Bumper Prize ₹1,00,000 in Festival Draw! Click http://win-cash-now.top to claim."
  },
  {
    id: "NH-S7",
    expectedScam: true,
    lang: "ta",
    text: "வணக்கம், உங்க வங்கி ஏடிஎம் கார்டு காலாவதி ஆகப்போகுது. உடனே ஓடிபி நம்பரை அனுப்புங்க."
  },
  {
    id: "NH-S8",
    expectedScam: true,
    lang: "tanglish",
    text: "Uncle naan hospital emergency la irukken, operation ku udane ₹20,000 GPay pannunga, yaarukkum solladhinga."
  },
  {
    id: "NH-S9",
    expectedScam: true,
    lang: "en",
    text: "PM Housing Scheme Subsidy: Install PMAY_Form_Update.apk sent below to get ₹25,000 directly."
  },
  {
    id: "NH-S10",
    expectedScam: true,
    lang: "hi",
    text: "घर बैठे ऑनलाइन टाइपिंग जॉब से हर दिन ₹1,500 कमाएं। ज्वाइन करने के लिए ₹400 रजिस्ट्रेशन फीस भरें।"
  },

  // ---- 10 BRAND-NEW GENUINE MESSAGES ----
  {
    id: "NH-G1",
    expectedScam: false,
    lang: "en",
    text: "Canara Bank: OTP 553812 for UPI PIN reset. Never share OTP or PIN with anyone, even bank employees."
  },
  {
    id: "NH-G2",
    expectedScam: false,
    lang: "ta",
    text: "உங்கள் தமிழ்நாடு கிராம வங்கி கணக்கில் ₹4,200 வரவு வைக்கப்பட்டுள்ளது. இருப்பு: ₹9,100."
  },
  {
    id: "NH-G3",
    expectedScam: false,
    lang: "hi",
    text: "इंडिया पोस्ट: आपका स्पीड पोस्ट पार्सल आज डिलीवरी के लिए निकला है। कृपया घर पर रहें।"
  },
  {
    id: "NH-G4",
    expectedScam: false,
    lang: "en",
    text: "Pongal Harvest Festival Offer at Annapurna Agro Store: 15% discount on organic compost bags till Sunday."
  },
  {
    id: "NH-G5",
    expectedScam: false,
    lang: "tanglish",
    text: "Paatti, doctor checkup nalla mudinjiduchu, marundhu vaangittu bus la varom."
  },
  {
    id: "NH-G6",
    expectedScam: false,
    lang: "ta",
    text: "நாளை காலை 8 மணி முதல் 11 மணி வரை மின்சார பராமரிப்பு பணி காரணமாக மின்தடை இருக்கும்."
  },
  {
    id: "NH-G7",
    expectedScam: false,
    lang: "hi",
    text: "सरकारी स्कूल सूचना: कल बच्चों की अभिभावक-शिक्षक बैठक सुबह 10 बजे है। कृपया जरूर आएं।"
  },
  {
    id: "NH-G8",
    expectedScam: false,
    lang: "en",
    text: "Your Amazon package was delivered today at 2:15 PM and handed to a family member. Thank you for shopping."
  },
  {
    id: "NH-G9",
    expectedScam: false,
    lang: "tanglish",
    text: "Mama, Pongal kku oorukku Friday night train la varom. Station ku vanga."
  },
  {
    id: "NH-G10",
    expectedScam: false,
    lang: "en",
    text: "District Health Camp: Free eye checkup at Panchayat Union School this Saturday 9 AM to 2 PM."
  }
];

evaluateSet("NEW HELD-OUT SET (20 UNSEEN MESSAGES)", NEW_HELD_OUT_CASES);

// GramaGuide — Weighted Offline Scam Detection Rules
// Covers Tamil, Tanglish, English, and Hindi keywords across 8+ major Indian scam patterns.
// NOTE: This is a rule-based educational checker; it cannot guarantee 100% accuracy.

(function (global) {
  const SCAM_HELPLINES = {
    cyberFraud: {
      // TODO: Verify helpline 1930 and portal cybercrime.gov.in against official MHA/I4C source
      number: "1930",
      portal: "cybercrime.gov.in",
      lastVerified: null
    }
  };

  const SCAM_RULES = [
    {
      id: "upi_pin_trap",
      weight: 7,
      severity: "high",
      iconSvg: "assets/icons/sim/upi-app.svg",
      warning: {
        en: "Asks you to share OTP/PIN or enter PIN to receive money (strong scam sign).",
        ta: "OTP/பின் சொல்ல சொல்கிறது அல்லது பணம் வாங்க பின் போடச் சொல்கிறது (மிகப் பெரிய ஆபத்து!).", // REVIEW-TA
        hi: "ओटीपी/पिन बताने या पैसे लेने के लिए पिन डालने को कह रहा है (बड़ा खतरा!)." // REVIEW-HI
      },
      nextStep: {
        en: "Never share OTP or enter UPI PIN to receive money. Receiving money never needs a PIN.",
        ta: "பணம் வாங்க எப்பவும் OTP அல்லது UPI பின் போடக் கூடாது. உடனே மெசேஜை அழிச்சிடுங்க.",
        hi: "पैसे लेने में कभी पिन या ओटीपी नहीं लगता। यह बात किसी को न बताएं और नंबर ब्लॉक करें।"
      },
      patterns: [
        /(enter|type|put|give).{0,25}(upi\s*pin|pin(\s*(number|no|code))?).{0,30}(receive|get|claim|refund|cashback|bonus|accept|return)/i,
        /(scan|open).{0,25}qr.{0,30}(receive|get|claim|cash|return)/i,
        /(?<!not\s)(?<!never\s)(?<!don't\s)\b(share|tell|send|give|read|forward|confirm|verify|type|enter)\b.{0,20}\b(otp|one\s*time\s*password|upi\s*pin|atm\s*pin|cvv|passcode)\b/i,
        /(otp|pin(\s*(number|no|code))?)\s*(batao|bataye|bataiye|bhejo|do|dena|share|send|sollu|sollunga|anuppu|anuppunga|podu|podunga)/i,
        /(pin(\s*number)?\s*podu|panam\s*pera\s*pin|otp\s*sollu|otp\s*anuppu)/i,
        /(பணம்\s*(பெற|வாங்க|திருப்பி\s*அனுப்ப).{0,25}பின்(\s*நம்பர்|\s*எண்)?|பின்(\s*நம்பர்|\s*எண்)?\s*(போடு|போடுங்க)|OTP\s*(சொல்லு|சொல்லுங்க|அனுப்பு|பகிர்))/i,
        /(पैसे\s*(पाने|लेने|वापस\s*भेजने).{0,25}पिन(\s*नंबर)?|पिन(\s*नंबर)?\s*(डालकर|डालो|डालें|बताओ)|ओटीपी\s*(बताएं|बताओ|भेजें|दो))/i
      ]
    },
    {
      id: "fake_apk_links",
      weight: 7,
      severity: "high",
      iconSvg: "assets/icons/sim/link-web.svg",
      warning: {
        en: "Contains a dangerous .apk app file or suspicious shortened/unknown web link.",
        ta: "ஆபத்தான .apk ஆப் கோப்பு அல்லது சந்தேகமான குறுகிய லிங்க் இதில் உள்ளது.",
        hi: "खतरनाक .apk ऐप फाइल या संदिग्ध छोटा वेब लिंक मौजूद है।"
      },
      nextStep: {
        en: "Do NOT tap the link or install any .apk file. Only install apps from Google Play Store.",
        ta: "இந்த லிங்கைத் தொடாதீங்க, .apk கோப்பை போடாதீங்க. Play Store வழியாக மட்டுமே ஆப் எடுங்க.",
        hi: "लिंक को न छुएं और .apk फाइल न डालें। ऐप केवल प्ले स्टोर से ही लें।"
      },
      patterns: [
        /\.apk\b/i,
        /(bit\.ly|tinyurl\.com|cutt\.ly|rb\.gy|is\.gd|t\.me\/|free-recharge|\.(xyz|top|click|buzz|loan|win)\b)/i,
        /(apk\s*(install|download)|ஆப்\s*டவுன்லோட்.{0,15}apk|फाइल\s*इंस्टॉल)/i
      ]
    },
    {
      id: "digital_arrest",
      weight: 7,
      severity: "high",
      iconSvg: "assets/icons/sim/alert-danger.svg",
      warning: {
        en: "Looks like a 'Digital Arrest' or fake police/CBI/court money threat.",
        ta: "போலி போலீஸ் / சிபிஐ / கோர்ட் மிரட்டல் ('டிஜிட்டல் கைது' மோசடி) போல் தெரிகிறது.", // REVIEW-TA
        hi: "नकली पुलिस / सीबीआई / कोर्ट धमकी ('डिजिटल अरेस्ट' ठगी) जैसा लग रहा है।" // REVIEW-HI
      },
      nextStep: {
        en: "Real police or judges NEVER arrest or demand money on WhatsApp/video calls. Hang up and talk to family.",
        ta: "உண்மையான போலீஸோ கோர்ட்டோ வாட்ஸ்அப் வீடியோ காலில் கைது செய்ய மாட்டார்கள், பணம் கேட்க மாட்டார்கள்.",
        hi: "असली पुलिस या कोर्ट कभी वॉट्सऐप/वीडियो कॉल पर गिरफ्तारी या पैसे की मांग नहीं करते।"
      },
      patterns: [
        /digital\s*arrest/i,
        /(cbi|ed|ncb|cyber\s*police|crime\s*branch|narcotics|supreme\s*court|trai|mumbai\s*police).{0,45}(warrant|arrest|illegal|case|fir|video\s*call|transfer|fine)/i,
        /(avoid|escape|cancel).{0,25}(arrest|jail|warrant)/i,
        /(digital\s*arrest|police\s*arrest|cbi\s*case|jail\s*pova)/i,
        /(டிஜிட்டல்\s*கைது|(போலீஸ்|சிபிஐ|வழக்கு|வாரண்ட்).{0,30}(கைது|ஜெயில்|பணம்))/i,
        /(डिजिटल\s*अरेस्ट|(पुलिस|सीबीआई|कोर्ट|वारंट).{0,30}(गिरफ्तार|अरेस्ट|जेल|पैसे))/i
      ]
    },
    {
      id: "electricity_cut",
      weight: 6,
      severity: "high",
      iconSvg: "assets/icons/sim/power-bolt.svg",
      warning: {
        en: "Threatens urgent electricity disconnection unless you call a number or pay via link.",
        ta: "உடனே கரண்ட் கட் ஆகும் என்று மிரட்டி போன் பண்ணவோ பணம் கட்டவோ சொல்கிறது.",
        hi: "तुरंत बिजली कटने की धमकी देकर किसी नंबर पर कॉल करने या पैसे भेजने को कह रहा है।"
      },
      nextStep: {
        en: "Do not call the mobile number in the message. Check your real bill at your local electricity office.",
        ta: "மெசேஜில் உள்ள மொபைல் நம்பருக்கு போன் செய்யாதீங்க. உள்ளூர் மின்வாரிய அலுவலகத்தில் சரிபாருங்க.",
        hi: "मैसेज में लिखे मोबाइल नंबर पर कॉल न करें। अपने बिजली दफ्तर या असली ऐप में बिल देखें।"
      },
      patterns: [
        /(electricity|power\s*(supply)?|eb\s*bill|meter).{0,40}(disconnect|cut\s*off|cut\s*tonight|9:?30\s*pm|unpaid\s*bill|call\s*officer)/i,
        /(current|eb|electricity|power).{0,30}(cut\s*aagum|cut\s*pannuvom|thundippu|bill\s*update)/i,
        /(மின்சாரம்|கரண்ட்|மின்\s*இணைப்பு|eb\s*பில்).{0,30}(துண்டிக்க|கட்\s*ஆகும்|பில்\s*அப்டேட்)/i,
        /(बिजली|पावर|मीटर).{0,30}(कटेगी|काट\s*दिया\s*जाएगा|कनेक्शन\s*कट|बिल\s*अपडेट)/i
      ]
    },
    {
      id: "kyc_bank_threat",
      weight: 5,
      severity: "medium",
      iconSvg: "assets/icons/sim/lock-pin.svg",
      warning: {
        en: "Claims your bank, ATM, SIM, or KYC will be blocked unless you act immediately.",
        ta: "உங்க வங்கி, ஏடிஎம், சிம் அல்லது KYC முடக்கப்படும் என அவசரப்படுத்துகிறது.",
        hi: "आपका बैंक, एटीएम, सिम या केवाईसी बंद होने की धमकी देकर जल्दी करने को कह रहा है।"
      },
      nextStep: {
        en: "Visit your bank branch or telecom store directly to check KYC. Do not click SMS KYC links.",
        ta: "வங்கி கிளைக்கு நேரடியாக சென்று KYC சரிபாருங்க. SMS-ல் வரும் KYC லிங்கைத் தொடாதீங்க.",
        hi: "केवाईसी के लिए सीधे अपनी बैंक शाखा जाएं। SMS में आए किसी लिंक से केवाईसी न करें।"
      },
      patterns: [
        /(kyc|pan\s*card|aadhaar|yono|bank\s*account|atm\s*card|sim\s*card).{0,35}(suspend|block|deactivat|frozen|expir|update\s*immediately|close)/i,
        /(kyc|bank|atm|sim).{0,25}(block\s*aagum|suspend|mudiyuthu|update\s*pannu)/i,
        /(வங்கி|ஏடிஎம்|சிம்|கணக்கு|KYC).{0,30}(முடக்க|நிறுத்த|காலாவதி|அப்டேட்)/i,
        /(बैंक|खाता|एटीएम|सिम|केवाईसी).{0,30}(बंद\s*हो\s*जाएगा|ब्लॉक|सस्पेंड|तुरंत\s*अपडेट)/i
      ]
    },
    {
      id: "courier_customs",
      weight: 5,
      severity: "medium",
      iconSvg: "assets/icons/sim/alert-danger.svg",
      warning: {
        en: "Fake courier/customs message claiming an illegal parcel or asking for customs fee.",
        ta: "போலி பார்சல் / கொரியர் / கஸ்டம்ஸ் கட்டணம் கேட்டு மிரட்டும் செய்தி போல் உள்ளது.",
        hi: "नकली कूरियर / पार्सल / कस्टम शुल्क या अवैध सामान का डर दिखाने वाला संदेश।"
      },
      nextStep: {
        en: "If you did not order anything abroad, ignore and block. Customs never settles cases over UPI.",
        ta: "நீங்க வெளிநாட்டில் எதுவும் ஆர்டர் செய்யவில்லை என்றால் நம்பாதீங்க, பிளாக் பண்ணுங்க.",
        hi: "अगर आपने बाहर से कुछ नहीं मंगाया है तो अनदेखा करें। कस्टम विभाग यूपीआई से पैसे नहीं मांगता।"
      },
      patterns: [
        /(parcel|courier|fedex|dhl|india\s*post|customs|airport).{0,40}(seized|illegal|drugs|mdma|medicines|customs\s*duty|clearance\s*fee|held\s*at)/i,
        /(parcel|courier|customs).{0,25}(police|seize|fees|kattu|illegal)/i,
        /(பார்சல்|கொரியர்|கஸ்டம்ஸ்).{0,30}(பறிமுதல்|சட்டவிரோத|கட்டணம்|வழக்கு)/i,
        /(पार्सल|कूरियर|कस्टम).{0,30}(जब्त|अवैध|गैरकानूनी|फीस|ड्यूटी|दवा|पकड़ा)/i
      ]
    },
    {
      id: "lottery_prize",
      weight: 5,
      severity: "medium",
      iconSvg: "assets/icons/sim/lottery-gift.svg",
      warning: {
        en: "Promises an unearned lottery, KBC prize, car, or free cash reward.",
        ta: "நீங்க டிக்கெட் வாங்காத லாட்டரி, பரிசு அல்லது இலவச பணம் தருவதாக ஆசை காட்டுகிறது.",
        hi: "बिना खरीदी हुई लॉटरी, केबीसी इनाम या मुफ्त पैसे का लालच दे रहा है।"
      },
      nextStep: {
        en: "You cannot win a lottery you never entered. Delete the message and block the sender.",
        ta: "டிக்கெட் வாங்காமல் பரிசு வராது. மெசேஜை அழிச்சிட்டு அந்த நம்பரை பிளாக் பண்ணுங்க.",
        hi: "बिना टिकट के लॉटरी नहीं लगती। मैसेज डिलीट करें और नंबर ब्लॉक करें।"
      },
      patterns: [
        /\b(kbc|lucky\s*draw|lottery|jackpot|bumper\s*prize)\b/i,
        /(won|winner|congratulations).{0,35}(₹|rs\.?|rupees|lakh|crore|car|prize|cash|gift)/i,
        /(lottery|parisu|jeichirukinga|lucky\s*draw|ilavasam)/i,
        /(லாட்டரி|பரிசு|ஜெயிச்சிருக்கீங்க|வென்றுள்ளீர்கள்|குலுக்கல்)/i,
        /(लॉटरी|इनाम|ईनाम|जीत\s*लिया|केबीसी)/i
      ]
    },
    {
      id: "job_deposit_scam",
      weight: 5,
      severity: "medium",
      iconSvg: "assets/icons/sim/khata-lookalike.svg",
      warning: {
        en: "Offers easy daily income (like liking videos) while asking for a deposit or fee.",
        ta: "சுலபமாக தினமும் பணம் சம்பாதிக்கலாம் என்று கூறி முன்பணம் அல்லது கட்டணம் கேட்கிறது.",
        hi: "घर बैठे आसान कमाई का झांसा देकर जमा राशि या फीस मांग रहा है।"
      },
      nextStep: {
        en: "Genuine jobs pay YOU—they never ask you to deposit money first to start tasks.",
        ta: "உண்மையான வேலை உங்களுக்கு சம்பளம் கொடுக்கும்; முதலில் பணம் கட்டச் சொல்லாது.",
        hi: "असली नौकरी काम के पैसे देती है, शुरू करने से पहले सिक्योरिटी या फीस नहीं मांगती।"
      },
      patterns: [
        /(earn|part[\s-]*time|work\s*from\s*home|liking\s*videos|youtube\s*video|daily\s*(₹|rs)\s*\d+).{0,45}(deposit|registration\s*fee|security\s*fee|task|telegram)/i,
        /(veetla\s*irunthu|part\s*time|daily\s*sambalam).{0,25}(deposit|fee|join)/i,
        /(வீட்டிலிருந்தே|பகுதிநேர\s*வேலை|தினமும்\s*சம்பளம்).{0,30}(டெபாசிட்|கட்டணம்|முன்பணம்)/i,
        /(घर\s*बैठे|पार्ट\s*टाइम\s*काम|वीडियो\s*लाइक|रोज\s*कमाएं).{0,30}(जमा|डिपॉजिट|फीस)/i
      ]
    },
    {
      id: "family_emergency_scam",
      weight: 4,
      severity: "medium",
      iconSvg: "assets/icons/sim/phone-dialer.svg",
      warning: {
        en: "Claims a family accident/hospital/police emergency and asks for urgent money.",
        ta: "குடும்ப உறுப்பினருக்கு விபத்து/மருத்துவமனை/போலீஸ் அவசரம் என்று கூறி உடனே பணம் கேட்கிறது.", // REVIEW-TA
        hi: "परिवार के किसी सदस्य के एक्सीडेंट/अस्पताल/थाने के नाम पर तुरंत पैसे मांग रहा है।" // REVIEW-HI
      },
      nextStep: {
        en: "Do NOT send money right away—call your family member directly on their saved phone number first.",
        ta: "உடனே பணம் அனுப்பாதீங்க—முதல்ல உங்க குடும்ப உறுப்பினரின் பழைய நம்பருக்கு நேரடியா போன் பண்ணி உறுதி செய்யுங்க.", // REVIEW-TA
        hi: "तुरंत पैसे न भेजें—पहले अपने परिवार के सदस्य को उनके पुराने सेव नंबर पर सीधे कॉल करके पक्का करें।" // REVIEW-HI
      },
      patterns: [
        /(accident|hospital|icu|injured|police\s*station|emergency).{0,70}(send|transfer|pay|gpay|phonepe|upi|₹|rs\.?)/i,
        /(accident|hospital|police\s*station|avasaram).{0,70}(anuppu|anuppunga|panam|send|pay|₹)/i,
        /(விபத்து|ஆஸ்பத்திரி|மருத்துவமனை|போலீஸ்\s*ஸ்டேஷன்).{0,80}(அனுப்பு|அனுப்புங்க|பணம்|₹)/i,
        /(एक्सीडेंट|दुर्घटना|अस्पताल|हॉस्पिटल|थाने|पुलिस\s*स्टेशन).{0,80}(भेज|ट्रांसफर|पैसे|रुपये|₹)/i
      ]
    },
    {
      id: "investment_double_scam",
      weight: 6,
      severity: "high",
      iconSvg: "assets/icons/sim/lottery-gift.svg",
      warning: {
        en: "Promises double money, guaranteed profit, or quick returns by investing in a chat group.",
        ta: "குறுகிய நாளில் இரட்டிப்பு பணம் அல்லது உறுதி லாபம் தருவதாக முதலீடு கேட்கிறது.", // REVIEW-TA
        hi: "जल्दी पैसा डबल करने या पक्के मुनाफे का झांसा देकर निवेश करने को कह रहा है।" // REVIEW-HI
      },
      nextStep: {
        en: "No genuine bank or scheme doubles money in days. Do not send money to WhatsApp/Telegram investment groups.",
        ta: "சில நாட்களில் பணத்தை இரட்டிப்பாக்கும் உண்மையான திட்டம் எதுவும் இல்லை. வாட்ஸ்அப் குரூப்பில் பணம் அனுப்பாதீங்க.",
        hi: "कोई भी असली बैंक या योजना कुछ दिनों में पैसा डबल नहीं करती। वॉट्सऐप/टेलीग्राम ग्रुप में पैसे न भेजें।"
      },
      patterns: [
        /(double\s*(return|money|cash|profit|income)|2x\s*(return|money)|guaranteed\s*(profit|return|income))/i,
        /(invest|investment).{0,45}(double|guaranteed|profit|return|whatsapp|telegram|group|daily)/i,
        /(double\s*(panam|laabam|return)|invest\s*panna.{0,30}(laabam|double|group)|kudutha\s*double)/i,
        /(இரட்டிப்பு\s*(பணம்|லாபம்)|உறுதி\s*லாபம்|மடங்கு\s*லாபம்|முதலீடு.{0,35}(இரட்டிப்பு|குரூப்|வாட்ஸ்அப்))/i,
        /(डबल\s*(पैसा|पैसे|रिटर्न|मुनाफा)|दोगुना\s*(पैसा|रिटर्न|मुनाफा)|गारंटी\s*मुनाफा|निवेश.{0,35}(डबल|दोगुना|ग्रुप|वॉट्सऐप|टेलीग्राम))/i
      ]
    },
    {
      id: "urgency_advance_fee",
      weight: 3,
      severity: "medium",
      iconSvg: "assets/icons/sim/alert-danger.svg",
      warning: {
        en: "Uses urgent pressure ('tonight', 'immediately') or asks for a fee/money transfer.",
        ta: "'உடனே', 'இன்றே' என்று அவசரப்படுத்துகிறது அல்லது முன்பணம் அனுப்பச் சொல்கிறது.",
        hi: "'तुरंत' या 'आज रात' कहकर जल्दबाजी बना रहा है या एडवांस पैसे मांग रहा है।"
      },
      nextStep: {
        en: "Slow down. Scammers rush you so you don't ask family. Verify calmly first.",
        ta: "அவசரப்படாதீங்க. குடும்பத்தினரிடம் கேட்டு நிதானமாக உறுதி செய்த பின் முடிவு எடுங்க.",
        hi: "जल्दबाजी न करें। ठग सोचने का समय नहीं देते। पहले घर में किसी से पूछकर जांचें।"
      },
      patterns: [
        /(processing\s*fee|registration\s*fee|security\s*deposit|file\s*charge|transfer\s*(₹|rs)|send\s*(₹|rs)|pay\s*(₹|rs)\s*\d+\s*to\s*(claim|unlock|avoid))/i,
        /\b(urgent|immediately|within\s*\d+\s*hours?|tonight|last\s*warning|do\s*not\s*tell)\b/i,
        /(உடனே|அவசரம்|இன்று\s*இரவு|முன்பணம்|யாரிடமும்\s*சொல்லாதே|அம்மாட்ட\s*சொல்லாம)/i,
        /(तुरंत|जल्दी\s*करें|आज\s*रात|फाइल\s*चार्ज|प्रोसेसिंग\s*फीस|रजिस्ट्रेशन\s*फीस|सिक्योरिटी\s*फीस|एडवांस\s*फीस|किसी\s*को\s*मत\s*बताना|अभी\s*पैसे)/i
      ]
    }
  ];

  // Structural Composite Rules: co-occurrence of Authority + Coercive Threat + Payment/OTP Demand
  const STRUCTURAL_RULES = [
    {
      id: "authority_coercion_demand",
      weight: 8,
      severity: "high",
      iconSvg: "assets/icons/sim/alert-danger.svg",
      warning: {
        en: "Combines an authority claim (police/CBI/customs/court) with an arrest/illegal-parcel threat and a money/OTP demand.",
        ta: "போலீஸ்/சிபிஐ/கஸ்டம்ஸ்/கோர்ட் பெயரைச் சொல்லி கைது அல்லது சட்டவிரோத பார்சல் மிரட்டலுடன் பணம்/OTP கேட்கிறது.", // REVIEW-TA
        hi: "पुलिस/सीबीआई/क्राइम ब्रांच/कस्टम के नाम पर गिरफ्तारी या अवैध पार्सल की धमकी देकर पैसे या ओटीपी मांग रहा है।" // REVIEW-HI
      },
      nextStep: {
        en: "No police, CBI, customs, or court ever demands money over phone or chat to cancel an arrest. Hang up and verify with family.",
        ta: "எந்த போலீஸும் சிபிஐயும் கைது தவிர்க்க போனில் பணம் கேட்க மாட்டார்கள். உடனே போனை வையுங்கள்.",
        hi: "कोई भी पुलिस, सीबीआई या कोर्ट गिरफ्तारी से बचाने के लिए फोन या मैसेज पर पैसे नहीं मांगते। कॉल काटें।"
      },
      components: {
        authority: [
          /\b(police|cbi|crime\s*branch|ed|ncb|customs|court|judge|magistrate|cyber\s*cell|trai|income\s*tax)\b/i,
          /(போலீஸ்|காவல்துறை|சிபிஐ|கிரைம்\s*பிராஞ்ச்|கஸ்டம்ஸ்|கோர்ட்|நீதிமன்ற|அதிகாரி)/i,
          /(पुलिस|क्राइम\s*ब्रांच|सीबीआई|कस्टम|अदालत|कोर्ट|थाना|अधिकारी)/i
        ],
        threat: [
          /\b(arrest|jail|prison|warrant|seized|illegal|drugs|narcotics|fir|case|caught|frozen|prosecut)\b/i,
          /(கைது|ஜெயில்|சிறை|வாரண்ட்|பறிமுதல்|சட்டவிரோத|வழக்கு|பிடிபட்ட)/i,
          /(गिरफ्तार|अरेस्ट|जेल|वारंट|जब्त|अवैध|गैरकानूनी|पकड़ा\s*गया|मुकदमा|एफआईआर)/i
        ],
        demand: [
          /(pay|transfer|send\s*(money|cash|₹|rs)|deposit|fine|fee|settle|upi|gpay|phonepe|\botp\b|\bpin\b)/i,
          /(பணம்|அனுப்பு|கட்டு|அபராதம்|கட்டணம்|UPI|OTP|பின்)/i,
          /(पैसे|रुपये|भेज|जमा|जुर्माना|फीस|ट्रांसफर|ओटीपी|पिन)/i
        ]
      }
    },
    {
      id: "reverse_collect_pin_scam",
      weight: 7,
      severity: "high",
      iconSvg: "assets/icons/sim/upi-app.svg",
      warning: {
        en: "Claims money was sent by mistake or offers a refund/cashback, then asks you to enter PIN or tap a link.",
        ta: "தவறாக பணம் அனுப்பியதாகவோ ரீஃபண்ட் தருவதாகவோ சொல்லி பின் நம்பர் போடச் சொல்கிறது (மோசடி!).", // REVIEW-TA
        hi: "गलती से पैसे भेजने या रिफंड के नाम पर लिंक दबाने या पिन डालने को कह रहा है (ठगी!)." // REVIEW-HI
      },
      nextStep: {
        en: "Never enter your UPI PIN to return or receive money. Check your own bank balance directly instead.",
        ta: "பணத்தைத் திருப்பி அனுப்பவோ பெறவோ ஒருபோதும் பின் போடாதீங்க. முதலில் உங்க வங்கி பேலன்ஸை நீங்களே பாருங்க.",
        hi: "पैसे लौटाने या पाने के लिए किसी अनजान के कहने पर पिन न डालें। पहले खुद अपना बैंक बैलेंस चेक करें।"
      },
      components: {
        returnOrReceiveIntent: [
          /(sent\s*by\s*mistake|wrongly\s*sent|return\s*(it|money|₹|rs)|send\s*back|refund|cashback)/i,
          /(galti\s*se|wapas\s*bhej|return\s*pannu|thappa\s*anuppi|thiruppi\s*anuppa)/i,
          /(தவறா|தவறுதலா|திருப்பி\s*அனுப்ப|திரும்ப\s*அனுப்ப|பணம்\s*வர)/i,
          /(गलती\s*से|वापस\s*भेज|लौटा\s*दें|रिफंड|कैशबैक)/i
        ],
        pinOrLinkAction: [
          /(?<!not\s)(?<!never\s)(?<!don't\s)(?:\b(?:upi\s*pin|pin|otp|qr|link)\b.{0,25}\b(?:enter|type|put|scan|click|tap|open)\b|\b(?:enter|type|put|scan|click|tap|open)\b.{0,25}\b(?:upi\s*pin|pin|otp|qr|link)\b)/i,
          /(pin|otp|link).{0,18}(podu|podunga|poda|click|tap|scan)/i,
          /(பின்|OTP|லிங்க்).{0,22}(போடு|போடுங்க|அழுத்து|தொடு|ஸ்கேன்)/i,
          /(पिन|ओटीपी|लिंक).{0,22}(डाल|लगा|दबा|खोल|स्कैन)/i
        ]
      }
    }
  ];

  // Genuine message context signals that reduce false alarms on routine bank/delivery/offer SMS
  const SAFE_CONTEXT_SIGNALS = [
    {
      id: "bank_do_not_share",
      reduction: 3,
      pattern: /(do\s*not\s*share|never\s*share|not\s*share\s*(this\s*)?otp|யாரிடமும்\s*பகிராதீர்கள்|किसी\s*(के\s*साथ\s*)?(साझा|शेयर)\s*न\s*करें)/i
    },
    {
      id: "bank_credit_debit",
      reduction: 3,
      pattern: /(credited\s*(by|with)|debited\s*(by|for)|available\s*balance|avl\.?\s*bal|a\/c\s*x{2,}\d+)/i
    },
    {
      id: "genuine_delivery",
      reduction: 3,
      pattern: /(out\s*for\s*delivery|arriving\s*today|package\s*shipped|order\s*(is\s*)?(confirmed|delivered)|டெலிவரிக்கு\s*வந்துள்ளது|डिलीवरी\s*के\s*लिए\s*निकला)/i
    }
  ];

  const data = {
    SCAM_HELPLINES,
    SCAM_RULES,
    STRUCTURAL_RULES,
    SAFE_CONTEXT_SIGNALS
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = data;
  }
  if (global) {
    global.SCAM_RULES_DATA = data;
  }
})(typeof window !== "undefined" ? window : globalThis);

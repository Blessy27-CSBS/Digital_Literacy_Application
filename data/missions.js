// GramaGuide — Daily Real-World Digital Safety & Confidence Missions
// Date-seeded so the home screen gives one safe, zero-cost habit per day.
// Rule: No mission may ever ask for money, PINs, OTPs, or personal details.

(function (global) {
  const DAILY_MISSIONS_DATA = [
    {
      id: "m_delete_unknown_sms",
      icon: "📩",
      title: {
        en: "Delete One Unknown SMS",
        ta: "தெரியாத ஒரு SMS-ஐ அழியுங்கள்",
        hi: "एक अनजान SMS डिलीट करें"
      },
      task: {
        en: "Open your Messages inbox and delete one suspicious or unknown promotional SMS without tapping any link inside it.",
        ta: "உங்கள் SMS பெட்டியைத் திறந்து, லிங்கைத் தொடாமல் தெரியாத ஒரு விளம்பர/மோசடி செய்தியை அழியுங்கள்.", // REVIEW-TA
        hi: "अपना SMS इनबॉक्स खोलें और किसी लिंक को दबाए बिना एक अनजान या संदिग्ध मैसेज डिलीट करें।" // REVIEW-HI
      }
    },
    {
      id: "m_call_family",
      icon: "📞",
      title: {
        en: "Call a Loved One",
        ta: "குடும்பத்தினர் ஒருவருக்கு போன் செய்யுங்கள்",
        hi: "परिवार के किसी सदस्य को कॉल करें"
      },
      task: {
        en: "Tap the green phone icon, find a saved family member's name, and call to say hello.",
        ta: "பச்சை போன் ஐகானைத் தொட்டு, சேமித்த குடும்ப உறுப்பினரின் பெயரை எடுத்து நலம் விசாரியுங்கள்.", // REVIEW-TA
        hi: "हरा फोन आइकन दबाकर अपने सेव किए हुए रिश्तेदार को कॉल करें और हालचाल पूछें।" // REVIEW-HI
      }
    },
    {
      id: "m_check_screen_lock",
      icon: "🔒",
      title: {
        en: "Check Your Screen Lock",
        ta: "போன் திரை பூட்டு இருக்கிறதா பாருங்கள்",
        hi: "अपने फोन का स्क्रीन लॉक जांचें"
      },
      task: {
        en: "Press the side power button once, then wake the phone to check that your PIN or pattern lock is turned ON.",
        ta: "பக்கவாட்டு பவர் பொத்தானை அழுத்தி, உங்கள் போனில் பின் அல்லது பேட்டர்ன் பூட்டு வேலை செய்கிறதா எனப் பாருங்கள்.", // REVIEW-TA
        hi: "साइड वाला पावर बटन दबाकर देखें कि आपके फोन में पिन या पैटर्न लॉक लगा हुआ है या नहीं।" // REVIEW-HI
      }
    },
    {
      id: "m_check_domain_eyes",
      icon: "🏛️",
      title: {
        en: "Spot '.gov.in' With Your Eyes",
        ta: "அரசு '.gov.in' பெயரைக் கண்களால் பாருங்கள்",
        hi: "सरकारी '.gov.in' की पहचान याद करें"
      },
      task: {
        en: "Remind yourself today: real government scheme sites in India end in .gov.in — never tap .xyz or .apk links.",
        ta: "நினைவில் கொள்ளுங்கள்: இந்திய அரசு தளங்கள் .gov.in என்று முடியும்; .xyz அல்லது .apk லிங்கைத் தொடாதீர்கள்.", // REVIEW-TA
        hi: "याद दोहराएं: असली भारतीय सरकारी वेबसाइट के आखिर में .gov.in होता है — .xyz या .apk लिंक न खोलें।" // REVIEW-HI
      }
    },
    {
      id: "m_send_voice_note",
      icon: "🎙️",
      title: {
        en: "Send a Friendly Voice Note",
        ta: "ஒரு குரல் செய்தி அனுப்புங்கள்",
        hi: "एक प्यार भरा वॉइस नोट भेजें"
      },
      task: {
        en: "Instead of typing small letters today, hold the green mic in a family chat and speak a 5-second greeting.",
        ta: "இன்று எழுத்து தட்டச்சு செய்யாமல் குடும்ப அரட்டையில் பச்சை மைக்கை அழுத்தி 5 வினாடி குரல் செய்தி அனுப்புங்கள்.", // REVIEW-TA
        hi: "आज टाइप किए बिना परिवार की चैट में हरा माइक दबाकर 5 सेकंड का बोलकर संदेश भेजें।" // REVIEW-HI
      }
    },
    {
      id: "m_check_ring_volume",
      icon: "🔊",
      title: {
        en: "Check Your Ringtone Volume",
        ta: "போன் ரிங் சத்தம் சரியாக உள்ளதா பாருங்கள்",
        hi: "फोन की घंटी की आवाज जांचें"
      },
      task: {
        en: "Press the side Volume Up button once so you can clearly hear important family or bank alert calls.",
        ta: "முக்கியமான அழைப்புகளைத் தவறவிடாமல் கேட்க பக்கவாட்டு சத்தம் கூட்டும் பொத்தானைச் சரிபாருங்கள்.", // REVIEW-TA
        hi: "जरूरी कॉल सुनने के लिए फोन के साइड वाले आवाज बढ़ाने वाले बटन को दबाकर रिंग की आवाज चेक करें।" // REVIEW-HI
      }
    },
    {
      id: "m_take_daylight_photo",
      icon: "📷",
      title: {
        en: "Take One Sharp Daylight Photo",
        ta: "நல்ல வெளிச்சத்தில் ஒரு படம் பிடியுங்கள்",
        hi: "दिन की रोशनी में एक साफ फोटो खींचें"
      },
      task: {
        en: "Wipe your back camera lens gently with a soft cloth, take one sharp photo of a leaf or flower outside, and view it in Gallery.",
        ta: "கேமரா கண்ணாடியைத் துணியால் துடைத்து, வெளியில் ஒரு செடியை அல்லது பூவைத் தெளிவாகப் படம் பிடித்துப் பாருங்கள்.", // REVIEW-TA
        hi: "कैमरे का शीशा मुलायम कपड़े से पोंछें, बाहर किसी पत्ते या फूल की साफ फोटो खींचकर गैलरी में देखें।" // REVIEW-HI
      }
    },
    {
      id: "m_stop_rumor_forward",
      icon: "🛑",
      title: {
        en: "Break One Rumor Chain",
        ta: "வதந்தி பரப்புவதை நிறுத்துங்கள்",
        hi: "एक अफवाह को आगे बढ़ने से रोकें"
      },
      task: {
        en: "If you see a scary or unbelievable message today marked 'Forwarded many times', do NOT forward it to anyone.",
        ta: "'பலமுறை பகிரப்பட்டது' என வரும் பயமுறுத்தும் செய்திகளை இன்று யாருக்கும் ஃபார்வர்டு செய்யாதீர்கள்.", // REVIEW-TA
        hi: "आज अगर 'कई बार फॉरवर्ड किया गया' वाला डरावना या झूठा संदेश दिखे, तो उसे किसी को आगे न भेजें।" // REVIEW-HI
      }
    },
    {
      id: "m_check_storage",
      icon: "💾",
      title: {
        en: "Check Phone Storage Space",
        ta: "போன் சேமிப்பு இடத்தைப் பாருங்கள்",
        hi: "फोन की स्टोरेज जगह चेक करें"
      },
      task: {
        en: "If your phone feels slow, open Gallery or Downloads and delete duplicate blurry photos or unwanted forwarded videos.",
        ta: "போன் மெதுவாக இருந்தால், தேவையில்லாத இரட்டைப் படங்கள் அல்லது பழைய ஃபார்வர்டு வீடியோக்களை நீக்குங்கள்.", // REVIEW-TA
        hi: "अगर फोन धीमा है तो गैलरी में जाकर बेकार धुंधली फोटो या पुराने फॉरवर्ड वीडियो डिलीट करें।" // REVIEW-HI
      }
    },
    {
      id: "m_no_public_wifi_bank",
      icon: "📶",
      title: {
        en: "Public Wi-Fi Rule Check",
        ta: "பொது வைஃபை விதியை நினைவுகூருங்கள்",
        hi: "पब्लिक वाई-फाई का नियम दोहराएं"
      },
      task: {
        en: "Remember before leaving home today: turn Wi-Fi OFF at bus stands or railway stations and use your own SIM data for payments.",
        ta: "வீட்டை விட்டு வெளியே போகும் முன் நினைவில் வையுங்கள்: பேருந்து/ரயில் நிலைய இலவச Wi-Fi-ல் வங்கி ஆப் திறக்காதீர்கள்.", // REVIEW-TA
        hi: "बाहर निकलते समय याद रखें: बस स्टैंड या स्टेशन के फ्री वाई-फाई पर कभी बैंक या पेमेंट ऐप न चलाएं।" // REVIEW-HI
      }
    },
    {
      id: "m_tell_otp_rule",
      icon: "🔐",
      title: {
        en: "Share the Golden OTP Rule",
        ta: "OTP விதியை வீட்டில் சொல்லுங்கள்",
        hi: "परिवार में ओटीपी नियम बताएं"
      },
      task: {
        en: "Remind one person at home today: banks and electricity boards NEVER ask for your 6-digit OTP on a phone call.",
        ta: "வீட்டில் ஒருவரிடமாவது இன்று சொல்லுங்கள்: வங்கியோ மின்சார வாரியமோ ஒருபோதும் போனில் OTP கேட்காது.", // REVIEW-TA
        hi: "आज घर में किसी एक व्यक्ति को याद दिलाएं: बैंक या बिजली विभाग कभी भी फोन पर 6 अंकों का OTP नहीं मांगता।" // REVIEW-HI
      }
    },
    {
      id: "m_check_play_store_habit",
      icon: "🛍️",
      title: {
        en: "Play Store Safety Reminder",
        ta: "Play Store பாதுகாப்பை நினைவுகூருங்கள்",
        hi: "प्ले स्टोर सुरक्षा नियम याद रखें"
      },
      task: {
        en: "Check that new apps are only installed from Play Store after looking at downloads and reviews — never from chat .apk links.",
        ta: "புதிய செயலிகளை WhatsApp லிங்கில் அல்ல, Play Store-ல் மதிப்பெண்ணைப் பார்த்தே நிறுவ வேண்டும் என உறுதி செய்யுங்கள்.", // REVIEW-TA
        hi: "पक्का रखें कि कोई भी नया ऐप केवल प्ले स्टोर से ही डाउनलोड करें — चैट में आई .apk फाइल से कभी नहीं।" // REVIEW-HI
      }
    },
    {
      id: "m_maps_voice_habit",
      icon: "🗺️",
      title: {
        en: "Use Voice Guidance Safely",
        ta: "பயணத்தில் குரல் வழிகாட்டி பயன்படுத்துங்கள்",
        hi: "रास्ते में बोलने वाली दिशाएं सुनें"
      },
      task: {
        en: "Next time you check directions, turn Map Voice Directions ON instead of looking down at the screen while walking or riding.",
        ta: "அடுத்த முறை வழி பார்க்கும்போது நடக்கும் போதே திரையைப் பார்க்காமல், மேப் குரல் வழிகாட்டியை ஆன் செய்து கேளுங்கள்.", // REVIEW-TA
        hi: "अगली बार रास्ता देखते समय स्क्रीन नीचे देखने की जगह मैप्स की बोलने वाली आवाज चालू करके सुनें।" // REVIEW-HI
      }
    },
    {
      id: "m_ask_family_goal",
      icon: "👨‍👩‍👧",
      title: {
        en: "Pick Tomorrow's Family Skill",
        ta: "நாளை கற்க ஒரு திறனைத் தேர்ந்தெடுங்கள்",
        hi: "कल सीखने के लिए एक नया विषय चुनें"
      },
      task: {
        en: "Ask someone at home (or decide for yourself) one skill from GramaGuide to practice together for 5 minutes tomorrow.",
        ta: "நாளை 5 நிமிடம் பயிற்சி செய்ய கிராம கைடில் உள்ள ஒரு பாடத்தை இன்று குடும்பத்துடன் தேர்ந்தெடுங்கள்.", // REVIEW-TA
        hi: "कल 5 मिनट साथ अभ्यास करने के लिए आज ग्रामगाइड से कोई एक पाठ चुनें।" // REVIEW-HI
      }
    }
  ];

  function getLocalDateKey(dateObj) {
    const d = dateObj instanceof Date ? dateObj : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getMissionForDate(dateKey) {
    const key = dateKey || getLocalDateKey();
    const parts = key.split("-").map((n) => parseInt(n, 10));
    let index = 0;
    if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
      const daysSinceEpoch = Math.floor(Date.UTC(parts[0], parts[1] - 1, parts[2]) / 86400000);
      index = Math.abs(daysSinceEpoch) % DAILY_MISSIONS_DATA.length;
    }
    return {
      dateKey: key,
      mission: DAILY_MISSIONS_DATA[index]
    };
  }

  const api = { DAILY_MISSIONS_DATA, getLocalDateKey, getMissionForDate };
  global.DAILY_MISSIONS_DATA = DAILY_MISSIONS_DATA;
  global.GramaMissions = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);

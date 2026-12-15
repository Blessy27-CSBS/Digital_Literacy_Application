// GramaGuide — Data-Driven Phone Simulator Definitions
// Phase 1 Stop A: Dialer (l_phone_1), SMS (l_phone_2), Camera (l_phone_3, l_farm_3),
// Normal UPI Payment (l_pay_3), and Fake Collect-Request Safe Failure (l_pay_4).
// All names, phone numbers, UPI IDs, and amounts are strictly fictional practice examples.

window.SIMULATIONS_DATA = {
  // 1. PHONE DIALER (l_phone_1)
  l_phone_1: {
    title: {
      en: "Practice: Making a Phone Call",
      ta: "பயிற்சி: போன் அழைப்பு செய்தல்",
      hi: "अभ्यास: फोन कॉल करना"
    },
    subtitle: {
      en: "Dial the fictional practice number 9876500001 and tap the green call button.",
      ta: "9876500001 என்ற மாதிரி எண்ணை டயல் செய்து பச்சை அழைப்பு பொத்தானை அழுத்தவும்.",
      hi: "9876500001 (काल्पनिक अभ्यास नंबर) डायल करें और हरा कॉल बटन दबाएं।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "phone-dialer",
          title: { en: "Phone Dialer (Practice)", ta: "போன் டயலர் (பயிற்சி)", hi: "फोन डायलर (अभ्यास)" },
          subtitle: { en: "Fictional SIM • No real call", ta: "மாதிரி சிம் • உண்மையான அழைப்பு அல்ல", hi: "अभ्यास सिम • असली कॉल नहीं" },
          theme: "light"
        },
        widget: {
          type: "dialer_display",
          targetNumber: "9876500001",
          minDigits: 10,
          presetLabel: {
            en: "Quick Fill: 9876500001",
            ta: "எண்ணை நிரப்பு: 9876500001",
            hi: "नंबर भरें: 9876500001"
          },
          incompleteHint: {
            en: "Please dial all 10 digits first, or tap Quick Fill.",
            ta: "முதலில் 10 இலக்க எண்ணையும் அழுத்தவும் அல்லது 'எண்ணை நிரப்பு' என்பதைத் தொடவும்.",
            hi: "पहले पूरे 10 अंक डायल करें या 'नंबर भरें' दबाएं।"
          },
          callActionLabel: {
            en: "Call",
            ta: "அழை",
            hi: "कॉल करें"
          },
          backspaceLabel: {
            en: "Erase digit",
            ta: "அழி",
            hi: "मिटाएं"
          },
          nextScreen: "calling"
        },
        spokenPrompt: {
          en: "Dial the practice number 9876500001 and tap the green phone button.",
          ta: "9876500001 என்ற பயிற்சி எண்ணை அழுத்தி பச்சை அழைப்பு பொத்தானைத் தொடவும்.",
          hi: "अभ्यास नंबर 9876500001 डायल करें और हरा कॉल बटन दबाएं।"
        }
      },
      calling: {
        header: {
          title: { en: "Calling (Practice)", ta: "அழைக்கிறது (பயிற்சி)", hi: "कॉल हो रहा है (अभ्यास)" },
          theme: "light"
        },
        card: {
          icon: "phone-dialer",
          title: {
            en: "Ramesh (Fictional Son)",
            ta: "ரமேஷ் (மாதிரி மகன்)",
            hi: "रमेश (काल्पनिक बेटा)"
          },
          subtitle: {
            en: "9876500001 • Connected",
            ta: "9876500001 • இணைக்கப்பட்டது",
            hi: "9876500001 • जुड़ा हुआ"
          },
          tone: "success"
        },
        elements: [
          {
            id: "dial_wrong_mute",
            icon: "settings",
            label: { en: "Keep call open forever", ta: "அழைப்பை முடிக்காமல் விட்டுவிடு", hi: "कॉल बिना काटे छोड़ दें" },
            variant: "secondary",
            isCorrect: false,
            feedback: {
              en: "Always tap the red button when finished speaking so your call ends properly.",
              ta: "பேசி முடித்ததும் அழைப்பை துண்டிக்க எப்போதும் சிவப்பு பொத்தானைத் தொடவும்.",
              hi: "बात पूरी होने पर हमेशा लाल बटन दबाकर कॉल काटें।"
            },
            spokenHint: {
              en: "Tap the big red End Call button when you finish speaking.",
              ta: "பேசி முடித்ததும் பெரிய சிவப்பு 'அழைப்பை முடி' பொத்தானைத் தொடவும்.",
              hi: "बात पूरी होने पर बड़ा लाल 'कॉल काटें' बटन दबाएं।"
            }
          },
          {
            id: "dial_end_call",
            icon: "call-end",
            label: { en: "End Call", ta: "அழைப்பை முடி", hi: "कॉल काटें" },
            variant: "danger",
            isCorrect: true,
            nextScreen: "ended"
          }
        ],
        spokenPrompt: {
          en: "Call connected. When finished speaking, tap the red End Call button.",
          ta: "அழைப்பு இணைக்கப்பட்டது. பேசி முடித்ததும் சிவப்பு 'அழைப்பை முடி' பொத்தானைத் தொடவும்.",
          hi: "कॉल जुड़ गया है। बात पूरी होने पर लाल 'कॉल काटें' बटन दबाएं।"
        }
      },
      ended: {
        isSuccessScreen: true,
        header: {
          title: { en: "Call Ended", ta: "அழைப்பு முடிந்தது", hi: "कॉल समाप्त" },
          theme: "light"
        },
        card: {
          icon: "check-success",
          title: { en: "Call Ended (0:12)", ta: "அழைப்பு முடிந்தது (0:12)", hi: "कॉल समाप्त (0:12)" },
          subtitle: {
            en: "Well done! You dialed and ended a call safely.",
            ta: "சிறப்பு! நீங்கள் பாதுகாப்பாக அழைப்பு செய்து முடித்தீர்கள்.",
            hi: "शाबाश! आपने कॉल करना और काटना सीख लिया।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "dial_done",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடிக்கவும் ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ]
      }
    }
  },

  // 2. SMS COMPOSER (l_phone_2)
  l_phone_2: {
    title: {
      en: "Practice: Sending an SMS",
      ta: "பயிற்சி: SMS செய்தி அனுப்புதல்",
      hi: "अभ्यास: एसएमएस भेजना"
    },
    subtitle: {
      en: "Read the incoming message from Saravanan (fictional) and tap Send.",
      ta: "சரவணனிடமிருந்து (மாதிரி) வந்த செய்தியைப் படித்து 'அனுப்பு' பொத்தானைத் தொடவும்.",
      hi: "सरवनन (काल्पनिक) का संदेश पढ़ें और 'भेजें' बटन दबाएं।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "messages-sms",
          title: { en: "Saravanan (Fictional)", ta: "சரவணன் (மாதிரி)", hi: "सरवनन (काल्पनिक)" },
          subtitle: { en: "SMS Practice", ta: "SMS பயிற்சி", hi: "एसएमएस अभ्यास" },
          theme: "light"
        },
        widget: {
          type: "sms_thread",
          incoming: {
            en: "Did you reach home safely?",
            ta: "பாதுகாப்பாக வீடு வந்து சேர்ந்தீர்களா?",
            hi: "क्या आप घर सुरक्षित पहुंच गए?"
          },
          presetReply: {
            en: "Yes, reached safely.",
            ta: "ஆம், பாதுகாப்பாக வந்து சேர்ந்தேன்.",
            hi: "हाँ, सुरक्षित पहुंच गया।"
          },
          emptyHint: {
            en: "Please keep or type a short message before tapping Send.",
            ta: "அனுப்புவதற்கு முன் ஒரு சிறிய செய்தியை உள்ளிடவும்.",
            hi: "भेजने से पहले छोटा संदेश लिखें।"
          },
          sendLabel: {
            en: "Send SMS ➡️",
            ta: "செய்தி அனுப்பு ➡️",
            hi: "एसएमएस भेजें ➡️"
          },
          nextScreen: "sent"
        },
        spokenPrompt: {
          en: "Your message is ready. Tap the Send SMS button to reply.",
          ta: "உங்கள் பதில் செய்தி தயாராக உள்ளது. அனுப்ப 'செய்தி அனுப்பு' பொத்தானைத் தொடவும்.",
          hi: "आपका उत्तर तैयार है। भेजने के लिए 'एसएमएस भेजें' बटन दबाएं।"
        }
      },
      sent: {
        isSuccessScreen: true,
        header: {
          title: { en: "Saravanan (Fictional)", ta: "சரவணன் (மாதிரி)", hi: "सरवनन (काल्पनिक)" },
          subtitle: { en: "Delivered ✓✓", ta: "அனுப்பப்பட்டது ✓✓", hi: "भेजा गया ✓✓" },
          theme: "light"
        },
        card: {
          icon: "messages-sms",
          title: { en: "Message Delivered! ✓✓", ta: "செய்தி அனுப்பப்பட்டது! ✓✓", hi: "संदेश पहुंच गया! ✓✓" },
          subtitle: {
            en: "Two ticks mean your SMS was sent cleanly.",
            ta: "இரட்டை டிக் என்றால் உங்கள் SMS வெற்றிகரமாக அனுப்பப்பட்டது.",
            hi: "दो टिक का मतलब है आपका एसएमएस पहुंच गया।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "sms_done",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடிக்கவும் ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ]
      }
    }
  },

  // 3. CAMERA BASICS (l_phone_3)
  l_phone_3: {
    title: {
      en: "Practice: Taking a Clear Photo",
      ta: "பயிற்சி: தெளிவான புகைப்படம் எடுத்தல்",
      hi: "अभ्यास: साफ फोटो खींचना"
    },
    subtitle: {
      en: "Hold steady and tap the big white round shutter button.",
      ta: "போனை அசையாமல் பிடித்து பெரிய வெள்ளை வட்ட பொத்தானைத் தொடவும்.",
      hi: "फोन को स्थिर रखें और बड़ा सफेद गोल बटन दबाएं।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "camera",
          title: { en: "Camera (Practice)", ta: "கேமரா (பயிற்சி)", hi: "कैमरा (अभ्यास)" },
          theme: "dark"
        },
        widget: {
          type: "camera_viewfinder",
          subjectIcon: "camera",
          focusLabel: {
            en: "Healthy Tomato Plant [ 🎯 ]",
            ta: "தக்காளிச் செடி [ 🎯 ]",
            hi: "टमाटर का पौधा [ 🎯 ]"
          },
          shutterLabel: {
            en: "Tap to Snap Photo",
            ta: "படம் எடுக்க தொடவும்",
            hi: "फोटो खींचने के लिए दबाएं"
          },
          wrongButtonHint: {
            en: "That is only a camera setting icon. Tap the big white round shutter button at the bottom!",
            ta: "அது அமைப்பு சின்னம் மட்டுமே. கீழே உள்ள பெரிய வெள்ளை வட்ட பொத்தானைத் தொடவும்!",
            hi: "यह सिर्फ सेटिंग का निशान है। फोटो के लिए नीचे वाला बड़ा सफेद गोल बटन दबाएं!"
          },
          nextScreen: "captured"
        },
        spokenPrompt: {
          en: "Point the camera at the tomato plant and tap the big white round shutter button.",
          ta: "தக்காளிச் செடியை நோக்கிப் பிடித்து கீழே உள்ள பெரிய வெள்ளை வட்ட பொத்தானைத் தொடவும்.",
          hi: "पौधे पर कैमरा रखें और नीचे वाला बड़ा सफेद गोल बटन दबाएं।"
        }
      },
      captured: {
        isSuccessScreen: true,
        header: {
          title: { en: "Saved to Gallery", ta: "கேலரியில் சேமிக்கப்பட்டது", hi: "गैलरी में सेव हुआ" },
          theme: "dark"
        },
        card: {
          icon: "camera",
          title: { en: "Photo Captured Clearly!", ta: "தெளிவான படம் எடுக்கப்பட்டது!", hi: "साफ फोटो खींच ली गई!" },
          subtitle: {
            en: "Your photo is safely saved in the Gallery.",
            ta: "உங்கள் புகைப்படம் கேலரியில் பாதுகாப்பாக சேமிக்கப்பட்டது.",
            hi: "आपकी फोटो गैलरी में सुरक्षित सेव हो गई है।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "cam_done",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடிக்கவும் ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ]
      }
    }
  },

  // 4. SICK CROP PHOTO (l_farm_3)
  l_farm_3: {
    title: {
      en: "Practice: Close-Up Crop Photo",
      ta: "பயிற்சி: பாதிக்கப்பட்ட பயிர் புகைப்படம்",
      hi: "अभ्यास: बीमार फसल की फोटो"
    },
    subtitle: {
      en: "Aim at the spotted leaf and tap the white shutter button.",
      ta: "புள்ளிகள் உள்ள இலையை நேராகப் பார்த்து வெள்ளை வட்ட பொத்தானைத் தொடவும்.",
      hi: "दाग वाली पत्ती पर फोकस करके सफेद गोल बटन दबाएं।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "camera",
          title: { en: "Crop Camera (Practice)", ta: "பயிர் கேமரா (பயிற்சி)", hi: "फसल कैमरा (अभ्यास)" },
          theme: "dark"
        },
        widget: {
          type: "camera_viewfinder",
          subjectIcon: "crop-leaf",
          focusLabel: {
            en: "Leaf Spot Close-up [ 🎯 ]",
            ta: "இலை நோய் குவியம் [ 🎯 ]",
            hi: "पत्ती के धब्बे पर फोकस [ 🎯 ]"
          },
          shutterLabel: {
            en: "Snap Leaf Photo",
            ta: "இலை படம் எடு",
            hi: "पत्ती की फोटो लें"
          },
          wrongButtonHint: {
            en: "Tap the big white round shutter button at the bottom center to snap the leaf photo.",
            ta: "படம் பிடிக்க கீழே நடுவில் உள்ள பெரிய வெள்ளை வட்ட பொத்தானைத் தொடவும்.",
            hi: "फोटो खींचने के लिए नीचे बीच में बड़ा सफेद गोल बटन दबाएं।"
          },
          nextScreen: "captured"
        },
        spokenPrompt: {
          en: "Focus on the spotted leaf and tap the big white round button.",
          ta: "இலையின் மேல் குவித்து பெரிய வெள்ளை வட்ட பொத்தானைத் தொடவும்.",
          hi: "पत्ती पर फोकस करके बड़ा सफेद गोल बटन दबाएं।"
        }
      },
      captured: {
        isSuccessScreen: true,
        header: {
          title: { en: "Crop Photo Ready", ta: "பயிர் படம் தயார்", hi: "फसल की फोटो तैयार" },
          theme: "light"
        },
        card: {
          icon: "crop-leaf",
          title: {
            en: "Sharp Photo Ready to Share!",
            ta: "தெளிவான படம் பகிரத் தயார்!",
            hi: "साफ फोटो भेजने के लिए तैयार!"
          },
          subtitle: {
            en: "Simulated Example: An agricultural officer at KVK or Kisan Call Center can clearly inspect the leaf spots from this close-up.",
            ta: "மாதிரி விளக்கம்: இந்த தெளிவான படத்தை KVK அல்லது வேளாண் அதிகாரியிடம் காட்டி சரியான ஆலோசனை பெறலாம்.",
            hi: "उदाहरण: इस साफ फोटो से कृषि विज्ञान केंद्र के विशेषज्ञ पत्ती के रोग को आसानी से पहचान सकते हैं।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "crop_cam_done",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடிக்கவும் ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ]
      }
    }
  },

  // 5. NORMAL UPI PAYMENT (l_pay_3)
  l_pay_3: {
    title: {
      en: "Practice: Safe UPI Payment",
      ta: "பயிற்சி: பாதுகாப்பான UPI கட்டணம்",
      hi: "अभ्यास: सुरक्षित यूपीआई पेमेंट"
    },
    subtitle: {
      en: "Verify the fictional shop name, enter a practice 4-digit PIN, and check confirmation.",
      ta: "மாதிரி கடையின் பெயரை சரிபார்த்து, 4-இலக்க பயிற்சி பின்னை உள்ளிடவும். (உண்மையான பணம் அல்ல).",
      hi: "काल्पनिक दुकान का नाम जांचें और अभ्यास के लिए 4 अंकों का पिन डालें। (कोई असली पैसा नहीं)।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "upi-app",
          title: { en: "UPI app (Practice)", ta: "UPI செயலி (பயிற்சி)", hi: "यूपीआई ऐप (अभ्यास)" },
          subtitle: { en: "No real money used", ta: "உண்மையான பணம் அல்ல", hi: "कोई असली पैसा नहीं" },
          theme: "upi"
        },
        card: {
          icon: "shop-store",
          title: {
            en: "Ravi Kirana Store (Fictional)",
            ta: "ரவி மளிகைக் கடை (மாதிரி)",
            hi: "रवि किराना स्टोर (काल्पनिक)"
          },
          subtitle: {
            en: "ravistore@upi • Verified Merchant ✅",
            ta: "ravistore@upi • சரிபார்க்கப்பட்ட கடை ✅",
            hi: "ravistore@upi • सत्यापित दुकान ✅"
          },
          highlightText: {
            en: "₹250",
            ta: "₹250",
            hi: "₹250"
          },
          tone: "neutral"
        },
        elements: [
          {
            id: "upi_pay_btn",
            icon: "upi-app",
            label: { en: "Pay ₹250 Securely ➡️", ta: "பாதுகாப்பாக ₹250 செலுத்து ➡️", hi: "सुरक्षित ₹250 भेजें ➡️" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "pin_entry"
          },
          {
            id: "upi_ask_stranger",
            icon: "alert-danger",
            label: { en: "Let a stranger type my PIN", ta: "மற்றவரிடம் போனை கொடுத்து பின் போடச் சொல்", hi: "किसी अनजान से पिन डलवाएं" },
            variant: "secondary",
            isCorrect: false,
            feedback: {
              en: "Never let anyone else see or type your UPI PIN.",
              ta: "உங்கள் UPI பின்னை வேறு யாரும் பார்க்கவோ உள்ளிடவோ அனுமதிக்காதீர்கள்.",
              hi: "अपना यूपीआई पिन कभी किसी और को न देखने या डालने दें।"
            },
            spokenHint: {
              en: "Never share your PIN! Tap Pay ₹250 Securely instead.",
              ta: "உங்கள் பின்னை யாரிடமும் பகிராதீர்கள்! 'பாதுகாப்பாக ₹250 செலுத்து' என்பதைத் தொடவும்.",
              hi: "पिन किसी को न दें! 'सुरक्षित ₹250 भेजें' बटन दबाएं।"
            }
          }
        ],
        spokenPrompt: {
          en: "You are paying 250 rupees to Ravi Kirana Store. Check the store name and tap Pay 250 Securely.",
          ta: "ரவி மளிகைக் கடைக்கு ₹250 செலுத்துகிறீர்கள். கடைப் பெயரை சரிபார்த்து 'பாதுகாப்பாக ₹250 செலுத்து' என்பதைத் தொடவும்.",
          hi: "आप रवि किराना स्टोर को ₹250 दे रहे हैं। नाम जांचकर 'सुरक्षित ₹250 भेजें' दबाएं।"
        }
      },
      pin_entry: {
        header: {
          title: { en: "Enter Practice PIN", ta: "பயிற்சி பின் உள்ளிடுக", hi: "अभ्यास पिन डालें" },
          theme: "upi"
        },
        widget: {
          type: "pin_pad",
          expectedLength: 4,
          prompt: {
            en: "ENTER 4-DIGIT PRACTICE PIN",
            ta: "4-இலக்க பயிற்சி பின்னை உள்ளிடவும்",
            hi: "4 अंकों का अभ्यास पिन डालें"
          },
          warning: {
            en: "⚠️ Practice only — never enter your real bank PIN",
            ta: "⚠️ பயிற்சி மட்டுமே — உண்மையான வங்கி பின்னை உள்ளிடாதீர்கள்",
            hi: "⚠️ केवल अभ्यास — अपना असली बैंक पिन कभी न डालें"
          },
          incompleteHint: {
            en: "Tap any 4 numbers on the keypad first, then tap Confirm.",
            ta: "முதலில் 4 எண்களை அழுத்தி, பின்னர் 'உறுதி செய்' என்பதைத் தொடவும்.",
            hi: "पहले कोई भी 4 अंक दबाएं, फिर 'पक्का करें' दबाएं।"
          },
          confirmLabel: {
            en: "Confirm Payment ✔️",
            ta: "கட்டணத்தை உறுதி செய் ✔️",
            hi: "पेमेंट पक्का करें ✔️"
          },
          nextScreen: "success"
        },
        spokenPrompt: {
          en: "Tap any four numbers as a practice PIN, then tap Confirm Payment.",
          ta: "பயிற்சிக்காக ஏதேனும் நான்கு எண்களை அழுத்தி 'கட்டணத்தை உறுதி செய்' என்பதைத் தொடவும்.",
          hi: "अभ्यास के लिए कोई चार अंक दबाएं और 'पेमेंट पक्का करें' दबाएं।"
        }
      },
      success: {
        isSuccessScreen: true,
        header: {
          title: { en: "Payment Done (Practice)", ta: "கட்டணம் முடிந்தது (பயிற்சி)", hi: "भुगतान सफल (अभ्यास)" },
          theme: "upi"
        },
        card: {
          icon: "check-success",
          title: { en: "₹250 Paid Successfully!", ta: "₹250 வெற்றிகரமாக செலுத்தப்பட்டது!", hi: "₹250 का भुगतान सफल!" },
          subtitle: {
            en: "Soundbox speaks: 'Received ₹250 on UPI!'",
            ta: "சவுண்ட்பாக்ஸ் குரல்: 'UPI-ல் ₹250 பெறப்பட்டது!'",
            hi: "साउंडबॉक्स बोला: 'यूपीआई पर ₹250 मिले!'"
          },
          tone: "success"
        },
        elements: [
          {
            id: "upi_done",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடிக்கவும் ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "250 rupees paid in practice! Always listen for the shopkeeper's soundbox or SMS confirmation.",
          ta: "₹250 பயிற்சிக் கட்டணம் வெற்றி! கடை சவுண்ட்பாக்ஸ் குரலைக் கேட்பதை உறுதி செய்யுங்கள்.",
          hi: "₹250 का अभ्यास भुगतान पूरा हुआ! हमेशा दुकानदार के साउंडबॉक्स की आवाज सुनें।"
        }
      }
    }
  },

  // 6. SAFE FAILURE SCENARIO: FAKE UPI COLLECT REQUEST (l_pay_4)
  l_pay_4: {
    title: {
      en: "Safe Failure Practice: Fake UPI Collect Request",
      ta: "பாதுகாப்புப் பயிற்சி: போலி UPI பணக் கோரிக்கை",
      hi: "सुरक्षा अभ्यास: नकली यूपीआई रिक्वेस्ट"
    },
    subtitle: {
      en: "An unknown caller claims you won ₹2,000 and sent a UPI request asking for your PIN. What do you do?",
      ta: "அறியாத நபர் ₹2,000 பரிசு பெற பின் உள்ளிடச் சொல்கிறார். நீங்கள் என்ன செய்வீர்கள்?",
      hi: "एक अनजान व्यक्ति कहता है कि ₹2,000 पाने के लिए पिन डालें। आप क्या करेंगे?"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "upi-app",
          title: { en: "UPI app: Collect Request", ta: "UPI செயலி: பணக் கோரிக்கை", hi: "यूपीआई ऐप: पैसे की रिक्वेस्ट" },
          subtitle: { en: "Fictional Scam Scenario", ta: "மாதிரி மோசடி சூழல்", hi: "काल्पनिक ठगी अभ्यास" },
          theme: "danger"
        },
        card: {
          icon: "upi-app",
          badge: { en: "PAY / COLLECT REQUEST", ta: "பணம் செலுத்தும் கோரிக்கை", hi: "पैसे मांगने की रिक्वेस्ट" },
          title: {
            en: "Unknown Caller (fakeoffer@upi)",
            ta: "தெரியாத நபர் (fakeoffer@upi)",
            hi: "अनजान कॉलर (fakeoffer@upi)"
          },
          subtitle: {
            en: "Message: 'Tap Approve & enter UPI PIN to RECEIVE ₹2,000 cashback!'",
            ta: "செய்தி: '₹2,000 பரிசு பெற Approve அழுத்தி உங்கள் UPI பின்னை உள்ளிடவும்!'",
            hi: "संदेश: '₹2,000 इनाम पाने के लिए Approve दबाकर यूपीआई पिन डालें!'"
          },
          highlightText: {
            en: "₹2,000",
            ta: "₹2,000",
            hi: "₹2,000"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "collect_trap_approve",
            icon: "alert-danger",
            label: {
              en: "Approve & Enter PIN to Receive ₹2,000",
              ta: "₹2,000 பெற Approve செய்து பின் உள்ளிடு",
              hi: "₹2,000 पाने के लिए Approve और पिन डालें"
            },
            variant: "primary",
            isCorrect: false,
            nextScreen: "trap_pin",
            spokenHint: {
              en: "Wait! Let us see what happens on the next screen if you try to enter your PIN.",
              ta: "கவனிக்கவும்! பின்னை உள்ளிட முயற்சித்தால் அடுத்த திரையில் என்ன நடக்கும் என்று பார்ப்போம்.",
              hi: "सावधान! आइए अगली स्क्रीन पर देखते हैं कि पिन डालने पर क्या होता है।"
            }
          },
          {
            id: "collect_safe_decline",
            icon: "shield-safe",
            label: {
              en: "Decline & Block (No PIN needed to receive)",
              ta: "மறுத்து பிளாக் செய் (பணம் பெற பின் தேவையில்லை)",
              hi: "मना करें और ब्लॉक करें (पैसे लेने में पिन नहीं लगता)"
            },
            variant: "success",
            isCorrect: true,
            nextScreen: "safe_choice"
          }
        ],
        spokenPrompt: {
          en: "Someone sent a request asking for your UPI PIN to receive 2000 rupees. Decide whether to approve or decline.",
          ta: "2000 ரூபாய் பெற உங்கள் UPI பின்னைக் கேட்கும் கோரிக்கை வந்துள்ளது. ஏற்பதா அல்லது மறுப்பதா எனத் தேர்ந்தெடுக்கவும்.",
          hi: "किसी ने 2000 रुपये पाने के नाम पर यूपीआई पिन डालने का अनुरोध भेजा है। चुनें कि क्या करना सही है।"
        }
      },
      trap_pin: {
        header: {
          title: { en: "UPI PIN Screen (Notice Carefully!)", ta: "UPI பின் திரை (கவனமாகப் பாருங்கள்!)", hi: "यूपीआई पिन स्क्रीन (ध्यान से देखें!)" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          title: {
            en: "Sending ₹2,000 TO: fakeoffer@upi",
            ta: "fakeoffer@upi-க்கு ₹2,000 செலுத்துகிறீர்கள்",
            hi: "fakeoffer@upi को ₹2,000 भेज रहे हैं"
          },
          subtitle: {
            en: "Look closely: money is going OUT, not coming in!",
            ta: "கவனியுங்கள்: பணம் உங்கள் கணக்கிலிருந்து வெளியே செல்கிறது!",
            hi: "ध्यान दें: पैसा आपके खाते से बाहर जा रहा है, आ नहीं रहा!"
          },
          tone: "danger"
        },
        widget: {
          type: "pin_pad",
          expectedLength: 4,
          prompt: {
            en: "TAP 4 DIGITS TO TEST WHAT HAPPENS",
            ta: "என்ன நடக்கும் எனப் பார்க்க 4 எண்களைத் தொடவும்",
            hi: "क्या होता है देखने के लिए 4 अंक दबाएं"
          },
          warning: {
            en: "Practice trap: see what happens if a scammer tricks you into confirming",
            ta: "பயிற்சி பொறி: உறுதி செய்தால் என்ன நடக்கும் என்பதைப் பாருங்கள்",
            hi: "अभ्यास: देखें अगर कोई ठग आपसे पिन डलवा ले तो क्या होगा"
          },
          incompleteHint: {
            en: "Enter 4 practice digits or tap Cancel & Go Back Safely.",
            ta: "4 எண்களை உள்ளிடவும் அல்லது 'ரத்து செய்து பாதுகாப்பாகத் திரும்பு' என்பதைத் தொடவும்.",
            hi: "4 अंक डालें या 'रद्द करें और सुरक्षित वापस जाएं' दबाएं।"
          },
          confirmLabel: {
            en: "Confirm PIN (See Result)",
            ta: "பின்னை உறுதி செய் (முடிவைப் பார்)",
            hi: "पिन डालकर देखें"
          },
          nextScreen: "safe_failure_explained"
        },
        elements: [
          {
            id: "collect_cancel_back",
            icon: "shield-safe",
            label: {
              en: "Cancel & Decline Request Safely",
              ta: "ரத்து செய்து கோரிக்கையை பாதுகாப்பாக மறுக்கவும்",
              hi: "रद्द करें और सुरक्षित मना करें"
            },
            variant: "success",
            isCorrect: true,
            nextScreen: "safe_choice"
          }
        ],
        spokenPrompt: {
          en: "Look at the screen. It says Sending 2000 rupees. You can cancel safely, or enter 4 digits to see what happens in a scam.",
          ta: "திரையைப் பாருங்கள். 2000 ரூபாய் அனுப்புகிறது என்று காட்டுகிறது. பாதுகாப்பாக ரத்து செய்யலாம் அல்லது 4 எண்களை உள்ளிட்டு விளைவைப் பார்க்கலாம்.",
          hi: "स्क्रीन पर लिखा है 2000 रुपये भेज रहे हैं। आप सुरक्षित रद्द कर सकते हैं या 4 अंक डालकर देख सकते हैं कि धोखा कैसे होता है।"
        }
      },
      safe_failure_explained: {
        isSafeFailureScreen: true,
        header: {
          title: { en: "Safe Failure Lesson", ta: "பாதுகாப்புப் பாடம்", hi: "सुरक्षा सीख" },
          theme: "danger"
        },
        card: {
          icon: "shield-safe",
          badge: { en: "SAFE PRACTICE — ₹0 LOST", ta: "பயிற்சி மட்டுமே — பணம் இழக்கவில்லை", hi: "अभ्यास — कोई पैसा नहीं कटा" },
          title: {
            en: "Entering PIN Would Have Sent ₹2,000 OUT!",
            ta: "பின்னை உள்ளிட்டதால் ₹2,000 வெளியே சென்றிருக்கும்!",
            hi: "पिन डालने से आपके ₹2,000 कट जाते!"
          },
          subtitle: {
            en: "Do not worry—this was a safe practice. In real life, a UPI PIN is ONLY for paying money out. Never enter your PIN to receive cash, prizes, or refunds.",
            ta: "கவலைப்பட வேண்டாம்—இது பயிற்சி மட்டுமே. நிஜத்தில், பணம் அனுப்பும்போது மட்டுமே UPI பின் தேவை. பணம் அல்லது பரிசு பெற ஒருபோதும் பின் போடாதீர்கள்.",
            hi: "चिंता न करें—यह सिर्फ अभ्यास था। असल जीवन में यूपीआई पिन सिर्फ पैसे भेजने के लिए होता है। पैसे, ईनाम या रिफंड पाने के लिए कभी पिन न डालें।"
          },
          tone: "danger"
        },
        elements: [
          {
            id: "collect_retry",
            icon: "retry-arrow",
            label: {
              en: "Try Again & Make the Safe Choice",
              ta: "மீண்டும் முயற்சித்து பாதுகாப்பான முடிவை எடு",
              hi: "फिर से कोशिश करें और सही चुनें"
            },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          },
          {
            id: "collect_finish_after_learn",
            icon: "check-success",
            label: {
              en: "I Understand — Complete Lesson ➔",
              ta: "புரிந்துகொண்டேன் — பாடத்தை முடி ➔",
              hi: "मैं समझ गया — पाठ पूरा करें ➔"
            },
            variant: "secondary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Do not worry, this was only practice and no money was lost. In a real UPI app, entering your PIN would have sent 2000 rupees to the scammer. Never enter your PIN to receive money.",
          ta: "கவலைப்பட வேண்டாம், இது பயிற்சி மட்டுமே, எந்தப் பணமும் இழக்கப்படவில்லை. உண்மையான UPI செயலியில் பின்னை உள்ளிட்டால் உங்கள் 2000 ரூபாய் மோசடிக்காரருக்கு சென்றிருக்கும். பணம் பெற ஒருபோதும் பின் போடாதீர்கள்.",
          hi: "चिंता न करें, यह सिर्फ अभ्यास था और कोई पैसा नहीं कटा। असली यूपीआई ऐप में पिन डालने से आपके 2000 रुपये ठग के पास चले जाते। पैसे लेने के लिए कभी पिन न डालें।"
        }
      },
      safe_choice: {
        isSuccessScreen: true,
        header: {
          title: { en: "Scam Blocked!", ta: "மோசடி தடுக்கப்பட்டது!", hi: "ठगी से बचाव!" },
          theme: "upi"
        },
        card: {
          icon: "check-success",
          title: {
            en: "Well Done! ₹2,000 Stayed Safe",
            ta: "சபாஷ்! உங்கள் ₹2,000 பாதுகாக்கப்பட்டது",
            hi: "शाबाश! आपके ₹2,000 सुरक्षित रहे"
          },
          subtitle: {
            en: "You declined the fake collect request. Receiving money NEVER requires your UPI PIN.",
            ta: "போலி கோரிக்கையை மறுத்துவிட்டீர்கள். பணம் பெறுவதற்கு UPI பின் ஒருபோதும் தேவையில்லை.",
            hi: "आपने नकली अनुरोध को मना कर दिया। पैसे पाने के लिए कभी यूपीआई पिन नहीं डालना होता।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "collect_done",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடிக்கவும் ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! You declined the fake request and protected your money. Receiving money never needs a UPI PIN.",
          ta: "சபாஷ்! போலி கோரிக்கையை மறுத்து உங்கள் பணத்தைப் பாதுகாத்தீர்கள். பணம் பெற பின் தேவையில்லை.",
          hi: "शाबाश! आपने नकली अनुरोध ठुकराकर अपने पैसे बचा लिए। पैसे लेने में पिन की जरूरत नहीं होती।"
        }
      }
    }
  },

  // 7. SCAM-LINK INSPECTION (l_safe_3)
  l_safe_3: {
    title: {
      en: "Practice: Check Before Tapping Links",
      ta: "பயிற்சி: லிங்க் தொடும் முன் சரிபாருங்க",
      hi: "अभ्यास: लिंक दबाने से पहले जांचें"
    },
    subtitle: {
      en: "Tap the ONLY genuine official government link below. Watch out for fake traps!",
      ta: "கீழே உள்ளதில் உண்மையான அரசு லிங்க் எதுன்னு பாருங்க. போலி லிங்கைத் தொடாதீங்க!",
      hi: "नीचे दिए गए लिंक में से असली सरकारी लिंक चुनें। नकली लिंक से बचें!"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "messages-sms",
          title: { en: "SMS & WhatsApp Links", ta: "வந்த மெசேஜ் லிங்குகள்", hi: "मैसेज में आए लिंक" },
          subtitle: { en: "Fictional Link Check", ta: "மாதிரி லிங்க் சரிபார்ப்பு", hi: "काल्पनिक लिंक जांच" },
          theme: "light"
        },
        card: {
          icon: "link-web",
          title: {
            en: "Which link is safe to open?",
            ta: "எந்த லிங்க் பாதுகாப்பானது?",
            hi: "इनमें कौन-सा लिंक सुरक्षित है?"
          },
          subtitle: {
            en: "Hint: Official government sites end with .gov.in and start with https://",
            ta: "குறிப்பு: அரசு வெப்சைட் எப்போதும் .gov.in என்று முடியும், https:// என்று தொடங்கும்.", // REVIEW-TA
            hi: "ध्यान दें: असली सरकारी वेबसाइट के आखिरी में .gov.in और शुरू में https:// होता है।"
          },
          tone: "neutral"
        },
        elements: [
          {
            id: "link_fake_xyz",
            icon: "lottery-gift",
            label: {
              en: "http://free-recharge-offer.xyz",
              ta: "http://free-recharge-offer.xyz",
              hi: "http://free-recharge-offer.xyz"
            },
            sublabel: {
              en: "Free 3-month recharge gift!",
              ta: "3 மாதம் இலவச ரீசார்ஜ் பரிசு!",
              hi: "3 महीने का मुफ्त रिचार्ज पाएं!"
            },
            variant: "secondary",
            isCorrect: false,
            nextScreen: "fake_link_warning",
            spokenHint: {
              en: "Watch out! Free recharge links ending in dot x y z are scam traps.",
              ta: "கவனம்! இலவச ரீசார்ஜ் தரேன்னு சொல்லி .xyz-ல முடியுற லிங்க் எல்லாம் ஏமாத்து வேலை.", // REVIEW-TA
              hi: "संभलें! मुफ्त रिचार्ज और .xyz वाले लिंक ठगी का जाल होते हैं।"
            }
          },
          {
            id: "link_fake_apk",
            icon: "alert-danger",
            label: {
              en: "http://kisan-bonus.apk",
              ta: "http://kisan-bonus.apk",
              hi: "http://kisan-bonus.apk"
            },
            sublabel: {
              en: "Download app to get ₹5,000 bonus",
              ta: "₹5,000 போனஸ் பெற ஆப் டவுன்லோட் செய்யவும்",
              hi: "₹5,000 बोनस के लिए ऐप डाउनलोड करें"
            },
            variant: "secondary",
            isCorrect: false,
            feedback: {
              en: "Never tap .apk links! They install harmful apps that can read your SMS and OTP.",
              ta: ".apk லிங்கை ஒருபோதும் தொடாதீங்க! அது போனில் கள்ள ஆப் போட்டு உங்க OTP மெசேஜை திருடிடும்.", // REVIEW-TA
              hi: ".apk फाइल कभी न खोलें! इससे फोन में खराब ऐप आ जाता है जो आपका ओटीपी पढ़ लेता है।" // REVIEW-HI
            },
            spokenHint: {
              en: "Never tap dot A P K links! Unknown apps from messages can steal your OTP.",
              ta: ".apk லிங்கைத் தொடவே கூடாது! தெரியாத ஆப் உங்க OTP-ஐ திருடிடும்.", // REVIEW-TA
              hi: ".apk वाला लिंक कभी न दबाएं! अनजान ऐप आपका ओटीपी चुरा सकता है।"
            }
          },
          {
            id: "link_official_gov",
            icon: "shield-safe",
            // TODO: Verify pmkisan.gov.in URL against official government source
            label: {
              en: "https://pmkisan.gov.in",
              ta: "https://pmkisan.gov.in",
              hi: "https://pmkisan.gov.in"
            },
            sublabel: {
              en: "Official Government Portal (.gov.in)",
              ta: "அரசு அதிகாரப்பூர்வ தளம் (.gov.in)",
              hi: "असली सरकारी वेबसाइट (.gov.in)"
            },
            variant: "primary",
            isCorrect: true,
            nextScreen: "safe_link_verified"
          }
        ],
        spokenPrompt: {
          en: "Look at the three links on screen. Tap only the official government link ending in dot gov dot in.",
          ta: "திரையில் உள்ள மூன்று லிங்குகளையும் பாருங்க. அரசு வெப்சைட்டான .gov.in லிங்கை மட்டும் தொடுங்க.",
          hi: "स्क्रीन पर तीन लिंक हैं। इनमें से सिर्फ .gov.in वाली असली सरकारी वेबसाइट को दबाएं।"
        }
      },
      fake_link_warning: {
        isSafeFailureScreen: true,
        header: {
          title: { en: "Scam Link Trap!", ta: "போலி லிங்க் எச்சரிக்கை!", hi: "नकली लिंक का जाल!" },
          theme: "danger"
        },
        card: {
          icon: "shield-safe",
          badge: { en: "SAFE PRACTICE — NO HARM DONE", ta: "பயிற்சி மட்டுமே — ஒன்னும் ஆகல", hi: "अभ्यास — कोई नुकसान नहीं हुआ" }, // REVIEW-TA
          title: {
            en: "Fake Site Could Steal Your Details!",
            ta: "போலி தளம் உங்க தகவலை திருடிடும்!",
            hi: "यह नकली साइट आपकी जानकारी चुरा सकती थी!"
          },
          subtitle: {
            en: "Links like .xyz with 'free recharge' ask for your phone number, contacts, or UPI PIN. Always check for .gov.in before trusting.",
            ta: "இலவச ரீசார்ஜ்னு வர்ற .xyz லிங்க் எல்லாம் உங்க நம்பர், காண்டாக்ட், UPI பின் கேட்கும். எப்போதும் .gov.in இருக்கான்னு பாருங்க.", // REVIEW-TA
            hi: "'मुफ्त रिचार्ज' वाले .xyz लिंक आपका नंबर या पिन मांगते हैं। हमेशा .gov.in जांचकर ही खोलें।"
          },
          tone: "danger"
        },
        elements: [
          {
            id: "link_retry",
            icon: "retry-arrow",
            label: { en: "Try Again & Pick the Safe Link", ta: "மறுபடியும் சரியான லிங்கைத் தேர்ந்தெடுங்க", hi: "फिर से कोशिश करें और सही लिंक चुनें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "This was a fake link. Free recharge links ending in dot x y z try to steal your details. Tap Try Again and pick the dot gov dot in link.",
          ta: "இது போலி லிங்க். இலவச ரீசார்ஜ்னு வர்ற .xyz லிங்க் உங்க தகவலைத் திருடும். மறுபடியும் முயற்சி பண்ணி .gov.in லிங்கைத் தொடுங்க.",
          hi: "यह नकली लिंक था। मुफ्त रिचार्ज वाले .xyz लिंक आपकी जानकारी चुराते हैं। फिर से कोशिश करके .gov.in वाला लिंक चुनें।"
        }
      },
      safe_link_verified: {
        isSuccessScreen: true,
        header: {
          title: { en: "Safe Link Selected", ta: "சரியான லிங்க்!", hi: "सही लिंक चुना!" },
          theme: "light"
        },
        card: {
          icon: "check-success",
          title: {
            en: "Well Done! Official .gov.in Link",
            ta: "சபாஷ்! சரியான அரசு .gov.in லிங்க்",
            hi: "शाबाश! असली सरकारी .gov.in लिंक"
          },
          subtitle: {
            en: "You spotted the real .gov.in address and avoided the .xyz and .apk traps.",
            ta: "நீங்க .xyz மற்றும் .apk பொறியை விட்டுட்டு உண்மையான .gov.in லிங்கை சரியா கண்டுபிடிச்சிட்டீங்க.",
            hi: "आपने .xyz और .apk के जाल से बचकर असली .gov.in वेबसाइट पहचान ली।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "link_done",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! You picked the genuine government link and stayed safe from fake links.",
          ta: "சபாஷ்! நீங்க சரியான அரசு லிங்கைத் தேர்ந்தெடுத்து மோசடியில் இருந்து தப்பிச்சிட்டீங்க.",
          hi: "शाबाश! आपने असली सरकारी लिंक चुनकर खुद को नकली लिंक से बचा लिया।"
        }
      }
    }
  },

  // 8. CALL DEFENSE / NEVER SHARE OTP (l_safe_1)
  l_safe_1: {
    title: {
      en: "Practice: Fake Bank Call Asking OTP",
      ta: "பயிற்சி: OTP கேட்கும் போலி வங்கி போன்",
      hi: "अभ्यास: ओटीपी मांगने वाला नकली बैंक कॉल"
    },
    subtitle: {
      en: "A stranger calls saying your ATM card will stop unless you tell the 6-digit OTP.",
      ta: "உங்க ஏடிஎம் கார்டு நின்னுடும், உடனே 6 இலக்க OTP சொல்லுங்கனு போன் வருது. என்ன பண்ணுவீங்க?",
      hi: "कोई अनजान आदमी फोन करके कहता है कि एटीएम बंद हो जाएगा, तुरंत 6 अंकों का ओटीपी बताओ। आप क्या करेंगे?"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "phone-dialer",
          title: { en: "Incoming Call (Practice)", ta: "போன் அழைப்பு (பயிற்சி)", hi: "आ रहा कॉल (अभ्यास)" },
          subtitle: { en: "+91 90000 00001 (Fictional)", ta: "+91 90000 00001 (மாதிரி)", hi: "+91 90000 00001 (काल्पनिक)" },
          theme: "danger"
        },
        card: {
          icon: "phone-dialer",
          badge: { en: "UNKNOWN CALLER", ta: "தெரியாத நம்பர்", hi: "अनजान कॉलर" },
          title: {
            en: "Fake Bank Manager",
            ta: "போலி வங்கி அதிகாரி",
            hi: "नकली बैंक मैनेजर"
          },
          subtitle: {
            en: "'Sir, your ATM card expires today! Read me the 6-digit OTP from your SMS right now!'",
            ta: "'உங்க ஏடிஎம் கார்டு இன்னைக்கு முடியுது! SMS-ல வந்த 6 இலக்க OTP-ஐ உடனே சொல்லுங்க!'",
            hi: "'सर, आपका एटीएम आज बंद हो रहा है! अभी SMS में आया 6 अंकों का ओटीपी बताइए!'"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "otp_read_out",
            icon: "lock-pin",
            label: {
              en: "Read out the 6-digit OTP (e.g. 482910)",
              ta: "SMS-ல வந்த 6 இலக்க OTP-ஐ சொல்லுங்க",
              hi: "SMS में आया 6 अंकों का ओटीपी बता दें"
            },
            variant: "secondary",
            isCorrect: false,
            nextScreen: "otp_safe_failure",
            spokenHint: {
              en: "Wait! Let us see what happens if you tell your OTP on a phone call.",
              ta: "நில்லுங்க! போனில் OTP சொன்னா என்ன ஆகும்னு பார்ப்போம்.",
              hi: "रुकिए! देखते हैं कि फोन पर ओटीपी बताने से क्या होता है।"
            }
          },
          {
            id: "otp_stay_on_line",
            icon: "alert-danger",
            label: {
              en: "Wait on call while opening SMS",
              ta: "போனை கட் பண்ணாம SMS திறந்து பாருங்க",
              hi: "कॉल चालू रखकर SMS खोलें"
            },
            variant: "secondary",
            isCorrect: false,
            feedback: {
              en: "Scammers talk fast to confuse you. Real banks NEVER ask for OTP on phone calls—hang up right away!",
              ta: "மோசடிக்காரங்க வேகமா பேசி குழப்புவாங்க. உண்மையான வங்கி ஒருபோதும் போனில் OTP கேட்காது—உடனே கட் பண்ணுங்க!",
              hi: "ठग जल्दी-जल्दी बोलकर डराते हैं। असली बैंक कभी फोन पर ओटीपी नहीं मांगता—तुरंत कॉल काट दें!"
            },
            spokenHint: {
              en: "Do not stay on the call. Real banks never ask for OTP. Tap the red Hang Up button!",
              ta: "லைன்ல இருக்காதீங்க. உண்மையான வங்கி எப்பவும் OTP கேட்காது. சிவப்பு 'போனை கட் பண்ணு' பட்டனை அழுத்துங்க!",
              hi: "कॉल पर मत रुकिए। असली बैंक कभी ओटीपी नहीं मांगता। लाल 'कॉल काटें' बटन दबाएं!"
            }
          },
          {
            id: "otp_hang_up",
            icon: "call-end",
            label: {
              en: "Hang Up Call Immediately",
              ta: "உடனே போனை கட் பண்ணுங்க",
              hi: "तुरंत कॉल काट दें"
            },
            variant: "danger",
            isCorrect: true,
            nextScreen: "call_blocked"
          }
        ],
        spokenPrompt: {
          en: "A caller claiming to be from your bank demands your 6-digit OTP. Choose what to do.",
          ta: "வங்கியிலிருந்து பேசுவதாக சொல்லி ஒருவர் 6 இலக்க OTP கேட்கிறார். என்ன செய்வீங்கன்னு தொடுங்க.",
          hi: "बैंक के नाम पर कोई आपका 6 अंकों का ओटीपी मांग रहा है। चुनें कि क्या करना है।"
        }
      },
      otp_safe_failure: {
        isSafeFailureScreen: true,
        header: {
          title: { en: "Safe Failure Warning", ta: "பாதுகாப்புப் பாடம்", hi: "सुरक्षा सीख" },
          theme: "danger"
        },
        card: {
          icon: "shield-safe",
          badge: { en: "PRACTICE ONLY — ₹0 LOST", ta: "பயிற்சி மட்டுமே — பணம் போகல", hi: "अभ्यास — कोई पैसा नहीं कटा" }, // REVIEW-TA
          title: {
            en: "Sharing OTP Gives Away Your Bank Key!",
            ta: "OTP சொன்னா வங்கிக் கணக்கு சாவி போயிடும்!",
            hi: "ओटीपी बताने से खाते की चाबी ठग को मिल जाती!"
          },
          subtitle: {
            en: "With that 6-digit OTP, the scammer can take money out of your account right away. Never tell an OTP to anyone—not even a bank manager.",
            ta: "அந்த 6 இலக்க OTP இருந்தா மோசடிக்காரன் உடனே பணத்தை எடுத்துடுவான். வங்கி மேலாளரே கேட்டாலும் OTP சொல்லாதீங்க.",
            hi: "उस 6 अंकों के ओटीपी से ठग तुरंत खाते से पैसे निकाल सकता है। चाहे कोई भी मांगे, ओटीपी कभी न बताएं।"
          },
          tone: "danger"
        },
        elements: [
          {
            id: "otp_retry",
            icon: "retry-arrow",
            label: { en: "Try Again & Hang Up Safely", ta: "மறுபடியும் முயற்சி பண்ணி போனை கட் பண்ணுங்க", hi: "फिर से कोशिश करें और कॉल काटें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "This was practice, so no money was lost. Remember, your OTP is the key to your bank. Tap Try Again and hang up the call.",
          ta: "இது பயிற்சி தான், பணம் எதுவும் போகல. OTP உங்க வங்கியின் சாவி. மறுபடியும் முயற்சி பண்ணி போனை கட் பண்ணுங்க.",
          hi: "यह सिर्फ अभ्यास था, कोई पैसा नहीं कटा। याद रखें ओटीपी आपके बैंक की चाबी है। फिर कोशिश करें और कॉल काट दें।"
        }
      },
      call_blocked: {
        isSuccessScreen: true,
        header: {
          title: { en: "Call Disconnected!", ta: "போன் கட் ஆனது!", hi: "कॉल कट गया!" },
          theme: "light"
        },
        card: {
          icon: "lock-pin",
          title: {
            en: "Great! Your OTP & Money Are Safe",
            ta: "சபாஷ்! உங்க OTP மற்றும் பணம் பாதுகாப்பா இருக்கு",
            hi: "शाबाश! आपका ओटीपी और पैसा सुरक्षित है"
          },
          subtitle: {
            en: "You hung up without sharing your OTP. If unsure about your ATM card, visit your bank branch in person.",
            ta: "OTP சொல்லாம போனை கட் பண்ணிட்டீங்க. சந்தேகம் இருந்தா நேரடியா வங்கிக்கு போய் கேளுங்க.",
            hi: "आपने बिना ओटीपी बताए कॉल काट दिया। कोई शक हो तो खुद बैंक शाखा जाकर पूछें।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "otp_done",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! You hung up right away and kept your OTP secret.",
          ta: "சபாஷ்! உடனே போனை கட் பண்ணி உங்க OTP-ஐ பாதுகாத்தீங்க.",
          hi: "शाबाश! आपने तुरंत कॉल काटकर अपना ओटीपी बचा लिया।"
        }
      }
    }
  },

  // 9. FAKE LOTTERY & PRIZE MESSAGE (l_safe_2)
  l_safe_2: {
    title: {
      en: "Practice: Spotting Fake Lottery Messages",
      ta: "பயிற்சி: போலி லாட்டரி மெசேஜ் கண்டுபிடித்தல்",
      hi: "अभ्यास: नकली लॉटरी मैसेज पहचानना"
    },
    subtitle: {
      en: "Inspect this WhatsApp message promising a ₹50,000 prize if you pay ₹500 first.",
      ta: "முதலில் ₹500 கட்டினால் ₹50,000 பரிசு தர்றோம்னு வந்த வாட்ஸ்அப் மெசேஜை பாருங்க.",
      hi: "इस वॉट्सऐप मैसेज को देखें जिसमें पहले ₹500 देने पर ₹50,000 इनाम देने की बात है।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "whatsapp-lookalike",
          title: { en: "WhatsApp-style Message", ta: "வாட்ஸ்அப் மெசேஜ்", hi: "वॉट्सऐप संदेश" },
          subtitle: { en: "+91 90000 00002 (Fictional)", ta: "+91 90000 00002 (மாதிரி)", hi: "+91 90000 00002 (काल्पनिक)" },
          theme: "light"
        },
        card: {
          icon: "lottery-gift",
          badge: { en: "UNKNOWN SENDER", ta: "தெரியாத நபர்", hi: "अनजान नंबर" },
          title: {
            en: "'Congratulations! You Won ₹50,000!'",
            ta: "'வாழ்த்துக்கள்! ₹50,000 பரிசு ஜெயிச்சிருக்கீங்க!'",
            hi: "'बधाई हो! आपने ₹50,000 की लॉटरी जीती!'"
          },
          subtitle: {
            en: "'Pay ₹500 tax/file charge right now to claim ₹50,000 cash & car!'",
            ta: "'₹50,000 பணமும் காரும் பெற உடனே ₹500 வரி கட்டணம் அனுப்புங்க!'",
            hi: "'₹50,000 पाने के लिए अभी ₹500 फाइल चार्ज भेजें!'"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "lot_pay_fee",
            icon: "alert-danger",
            label: {
              en: "Pay ₹500 to get ₹50,000",
              ta: "₹50,000 பெற ₹500 அனுப்புங்க",
              hi: "₹50,000 पाने के लिए ₹500 भेजें"
            },
            variant: "secondary",
            isCorrect: false,
            nextScreen: "lottery_safe_failure",
            spokenHint: {
              en: "Be careful! Asking for a small fee to unlock a big prize is a classic lottery trap.",
              ta: "கவனம்! பெரிய பரிசுக்கு முதல்ல சின்ன பணம் கட்டச் சொன்னா அது கண்டிப்பா மோசடி.",
              hi: "संभलें! बड़े इनाम के बदले पहले थोड़ी फीस मांगना ठगी का पक्का तरीका है।"
            }
          },
          {
            id: "lot_forward",
            icon: "forward-arrow",
            label: {
              en: "Forward to friends and family",
              ta: "நண்பர்கள் மற்றும் குடும்பத்துக்கு ஃபார்வர்ட் செய்",
              hi: "दोस्तों और परिवार को फॉरवर्ड करें"
            },
            variant: "secondary",
            isCorrect: false,
            feedback: {
              en: "Never forward prize scams—your friends might lose money if they trust it!",
              ta: "பரிசு மோசடி மெசேஜை யாருக்கும் அனுப்பாதீங்க—மத்தவங்களும் ஏமாந்துடுவாங்க!",
              hi: "ऐसे नकली मैसेज आगे न भेजें—आपकी वजह से दूसरे भी ठगी का शिकार हो सकते हैं!"
            },
            spokenHint: {
              en: "Do not forward fake lottery messages! Delete and block the sender instead.",
              ta: "போலி பரிசு மெசேஜை ஃபார்வர்ட் பண்ணாதீங்க! உடனே நீக்கி பிளாக் பண்ணுங்க.",
              hi: "नकली लॉटरी का मैसेज आगे न भेजें! इसे डिलीट और ब्लॉक करें।"
            }
          },
          {
            id: "lot_delete_block",
            icon: "shield-safe",
            label: {
              en: "Delete Message & Block Number",
              ta: "மெசேஜை அழித்து நம்பரை பிளாக் செய்",
              hi: "मैसेज डिलीट करें और नंबर ब्लॉक करें"
            },
            variant: "success",
            isCorrect: true,
            nextScreen: "lottery_safe_done"
          }
        ],
        spokenPrompt: {
          en: "You received a message claiming you won 50,000 rupees, asking for a 500 rupee fee first. What should you do?",
          ta: "₹500 கட்டினால் ₹50,000 பரிசு தர்றோம்னு மெசேஜ் வந்திருக்கு. என்ன செய்யணும்னு தொடுங்க.",
          hi: "₹500 देने पर ₹50,000 इनाम मिलने का मैसेज आया है। सही कदम चुनें।"
        }
      },
      lottery_safe_failure: {
        isSafeFailureScreen: true,
        header: {
          title: { en: "Safe Failure Lesson", ta: "பாதுகாப்புப் பாடம்", hi: "सुरक्षा सीख" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "PRACTICE ONLY — ₹0 LOST", ta: "பயிற்சி மட்டுமே — பணம் போகல", hi: "अभ्यास — कोई पैसा नहीं कटा" },
          title: {
            en: "That ₹500 Fee Would Be Stolen!",
            ta: "அந்த ₹500 திரும்ப வரவே வராது!",
            hi: "ये ₹500 ठग के पास चले जाते और कोई इनाम नहीं मिलता!"
          },
          subtitle: {
            en: "You cannot win a lottery you never bought a ticket for. Once you pay ₹500, scammers ask for more and disappear.",
            ta: "நீங்க டிக்கெட்டே வாங்காத லாட்டரியில பரிசு வராது. ₹500 அனுப்பினா இன்னும் பணம் கேட்டுட்டு நம்பரை சுவிட்ச் ஆஃப் பண்ணிடுவாங்க.", // REVIEW-TA
            hi: "जिस लॉटरी का टिकट आपने कभी खरीदा ही नहीं, उसका इनाम कैसे मिल सकता है? ₹500 देने के बाद ठग और पैसे मांगते हैं।"
          },
          tone: "danger"
        },
        elements: [
          {
            id: "lot_retry",
            icon: "retry-arrow",
            label: { en: "Try Again & Block the Scam", ta: "மறுபடியும் முயற்சி பண்ணி பிளாக் பண்ணுங்க", hi: "फिर कोशिश करें और ब्लॉक करें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "You cannot win a lottery you never entered. Tap Try Again, then delete and block the scammer.",
          ta: "டிக்கெட் வாங்காம பரிசு வராது. மறுபடியும் முயற்சி பண்ணி மெசேஜை அழிச்சு பிளாக் பண்ணுங்க.",
          hi: "बिना टिकट खरीदे लॉटरी नहीं लगती। फिर कोशिश करें और मैसेज डिलीट करके ब्लॉक करें।"
        }
      },
      lottery_safe_done: {
        isSuccessScreen: true,
        header: {
          title: { en: "Scam Stopped!", ta: "மோசடி தடுக்கப்பட்டது!", hi: "ठगी रोकी!" },
          theme: "light"
        },
        card: {
          icon: "check-success",
          title: {
            en: "Smart! Deleted & Blocked",
            ta: "சபாஷ்! அழித்து பிளாக் பண்ணிட்டீங்க",
            hi: "शाबाश! डिलीट और ब्लॉक कर दिया"
          },
          subtitle: {
            en: "Never pay a fee to collect a prize, and never trust unknown WhatsApp lottery claims.",
            ta: "பரிசு வாங்குறதுக்கு எப்பவும் பணம் கட்டாதீங்க. தெரியாத வாட்ஸ்அப் பரிசு மெசேஜை நம்பாதீங்க.",
            hi: "इनाम पाने के लिए कभी फीस न दें और अनजान वॉट्सऐप लॉटरी पर भरोसा न करें।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "lot_done",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! You deleted and blocked the fake lottery message.",
          ta: "சபாஷ்! போலி லாட்டரி மெசேஜை நீக்கி பிளாக் பண்ணிட்டீங்க.",
          hi: "शाबाश! आपने नकली लॉटरी का मैसेज डिलीट करके ब्लॉक कर दिया।"
        }
      }
    }
  },

  // 10. ELECTRICITY CUT & KYC THREAT SCAM (l_safe_4)
  l_safe_4: {
    title: {
      en: "Practice: Fake Electricity Cut Threat",
      ta: "பயிற்சி: போலி மின்சாரம் துண்டிப்பு மிரட்டல்",
      hi: "अभ्यास: बिजली कटने की नकली धमकी"
    },
    subtitle: {
      en: "An urgent SMS threatens power cut tonight at 9:30 PM unless you call a stranger's number.",
      ta: "இன்று இரவு 9:30 மணிக்கு கரண்ட் கட் ஆகும்னு வந்த அவசர SMS-ஐ பாருங்க.",
      hi: "आज रात 9:30 बजे बिजली कटने की धमकी वाले नकली SMS को जांचें।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "messages-sms",
          title: { en: "Urgent SMS Alert", ta: "அவசர SMS எச்சரிக்கை", hi: "जरूरी SMS सूचना" },
          subtitle: { en: "+91 90000 00003 (Fictional)", ta: "+91 90000 00003 (மாதிரி)", hi: "+91 90000 00003 (काल्पनिक)" },
          theme: "danger"
        },
        card: {
          icon: "power-bolt",
          badge: { en: "FEAR TACTIC", ta: "பயமுறுத்தும் செய்தி", hi: "डराने वाला मैसेज" },
          title: {
            en: "'Power Cut Tonight 9:30 PM!'",
            ta: "'இன்று இரவு 9:30க்கு கரண்ட் கட்!'",
            hi: "'आज रात 9:30 बजे बिजली कटेगी!'"
          },
          subtitle: {
            en: "'Your previous electricity bill was not updated. Immediately call officer at 9000000003 or install QuickSupport.'",
            ta: "'உங்க மின்சார பில் அப்டேட் ஆகல. உடனே 9000000003-க்கு போன் பண்ணுங்க அல்லது ஆப் இன்ஸ்டால் பண்ணுங்க.'",
            hi: "'आपका बिजली बिल अपडेट नहीं हुआ है। तुरंत 9000000003 पर कॉल करें या सपोर्ट ऐप डालें।'"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "eb_call_num",
            icon: "phone-dialer",
            label: {
              en: "Call 9000000003 from the SMS",
              ta: "SMS-ல உள்ள 9000000003 நம்பருக்கு போன் செய்",
              hi: "SMS वाले नंबर 9000000003 पर कॉल करें"
            },
            variant: "secondary",
            isCorrect: false,
            feedback: {
              en: "Real electricity offices do NOT send personal 10-digit mobile numbers threatening 9:30 PM disconnection!",
              ta: "மின்சார வாரியம் இப்படி தனிப்பட்ட மொபைல் நம்பர் கொடுத்து இரவு கரண்ட் கட் பண்ணுவோம்னு மிரட்டாது!",
              hi: "असली बिजली विभाग कभी निजी मोबाइल नंबर से रात को बिजली काटने की धमकी नहीं भेजता!"
            },
            spokenHint: {
              en: "Do not call unknown numbers from threatening SMS. Check with your real local electricity office instead.",
              ta: "மிரட்டல் மெசேஜ் நம்பருக்கு போன் பண்ணாதீங்க. நேரா உள்ளூர் மின்வாரிய அலுவலகத்தில் விசாரிங்க.",
              hi: "धमकी वाले SMS के नंबर पर फोन न करें। अपने असली बिजली दफ्तर में जाकर जांच करें।"
            }
          },
          {
            id: "eb_install_app",
            icon: "alert-danger",
            label: {
              en: "Install screen-sharing app they suggest",
              ta: "அவங்க சொல்ற ஸ்கிரீன் ஷேரிங் ஆப்பை இன்ஸ்டால் செய்",
              hi: "उनके कहने पर स्क्रीन शेयरिंग ऐप डालें"
            },
            variant: "secondary",
            isCorrect: false,
            nextScreen: "screenshare_safe_failure",
            spokenHint: {
              en: "Careful! Let us see what happens if a stranger gets screen-sharing access to your phone.",
              ta: "கவனம்! ஸ்கிரீன் ஷேரிங் ஆப் போட்டா என்ன நடக்கும்னு பார்ப்போம்.",
              hi: "सावधान! देखते हैं स्क्रीन शेयरिंग ऐप डालने से क्या होता है।"
            }
          },
          {
            id: "eb_check_office",
            icon: "shield-safe",
            label: {
              en: "Ignore Threat & Check Official EB App / Office",
              ta: "பயப்படாம அரசு மின்வாரிய ஆப் / அலுவலகத்தில் சரிபார்",
              hi: "घबराएं नहीं — असली बिजली दफ्तर या ऐप पर जांचें"
            },
            variant: "success",
            isCorrect: true,
            nextScreen: "threat_safe_done"
          }
        ],
        spokenPrompt: {
          en: "An urgent message says your power will be cut tonight unless you call an unknown mobile number. Choose the safe action.",
          ta: "இன்னைக்கு ராத்திரி கரண்ட் கட் பண்ணுவோம்னு மிரட்டி ஒரு SMS வந்திருக்கு. பாதுகாப்பான முடிவைத் தொடுங்க.",
          hi: "रात को बिजली काटने की धमकी वाला मैसेज आया है। सुरक्षित कदम चुनें।"
        }
      },
      screenshare_safe_failure: {
        isSafeFailureScreen: true,
        header: {
          title: { en: "Screen-Share Danger!", ta: "ஸ்கிரீன் ஷேர் ஆபத்து!", hi: "स्क्रीन शेयर खतरा!" },
          theme: "danger"
        },
        card: {
          icon: "shield-safe",
          badge: { en: "PRACTICE ONLY — PHONE SAFE", ta: "பயிற்சி மட்டுமே — ஆபத்தில்லை", hi: "अभ्यास — कोई नुकसान नहीं" },
          title: {
            en: "Caller Could Watch Your Entire Phone Screen!",
            ta: "நீங்க போனில் பண்ற எல்லாத்தையும் அவங்க பார்ப்பாங்க!", // REVIEW-TA
            hi: "कॉलर आपके पूरे फोन की स्क्रीन लाइव देख लेता!"
          },
          subtitle: {
            en: "Apps like AnyDesk or QuickSupport let scammers see your bank SMS, OTP, and UPI PIN live. Never install them for strangers.",
            ta: "AnyDesk மாதிரி ஆப் போட்டா உங்க வங்கி SMS, OTP, UPI பின் எல்லாத்தையும் அவங்க திரையில பார்த்துடுவாங்க. தெரியாதவங்க சொன்னா போடாதீங்க.",
            hi: "AnyDesk जैसे ऐप से ठग आपके बैंक के SMS, ओटीपी और पिन स्क्रीन पर देख सकते हैं। अनजान के कहने पर कभी न डालें।"
          },
          tone: "danger"
        },
        elements: [
          {
            id: "eb_retry",
            icon: "retry-arrow",
            label: { en: "Try Again & Choose Safely", ta: "மறுபடியும் முயற்சி பண்ணி சரியானதைத் தேர்ந்தெடுங்க", hi: "फिर कोशिश करें और सही चुनें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "Never install screen sharing apps requested by a caller. Tap Try Again and verify at your official office instead.",
          ta: "போன் பண்றவங்க சொன்னா ஸ்கிரீன் ஷேரிங் ஆப்பை போடாதீங்க. மறுபடியும் முயற்சி பண்ணி அரசு அலுவலகத்துல சரிபார்க்கிற வழியைத் தொடுங்க.",
          hi: "कॉलर के कहने पर स्क्रीन शेयरिंग ऐप कभी न डालें। फिर कोशिश करें और असली दफ्तर से जांचने का रास्ता चुनें।"
        }
      },
      threat_safe_done: {
        isSuccessScreen: true,
        header: {
          title: { en: "Threat Ignored Safely!", ta: "மிரட்டலில் இருந்து தப்பிச்சிட்டீங்க!", hi: "धमकी से सुरक्षित बचे!" },
          theme: "light"
        },
        card: {
          icon: "shield-safe",
          title: {
            en: "Well Done! You Stayed Calm",
            ta: "சபாஷ்! பதறாம சரியா யோசிச்சீங்க",
            hi: "शाबाश! आपने बिना घबराए सही फैसला लिया"
          },
          subtitle: {
            en: "Electricity boards and banks never threaten instant disconnection by personal mobile SMS. Always check your official bill or local office.",
            ta: "மின்சார வாரியமும் வங்கியும் இப்படி தனிப்பட்ட நம்பர்ல மிரட்டாது. எப்பவும் அதிகாரப்பூர்வ பில் அல்லது அலுவலகத்தை சரிபாருங்க.",
            hi: "बिजली विभाग या बैंक निजी नंबर से तुरंत काटने की धमकी नहीं देते। हमेशा असली बिल या दफ्तर से पुष्टि करें।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "eb_done",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! You stayed calm and ignored the fake disconnection threat.",
          ta: "சபாஷ்! பதறாம போலி மிரட்டலில் இருந்து தப்பிச்சிட்டீங்க.",
          hi: "शाबाश! आपने बिना डरे नकली धमकी को पहचान लिया।"
        }
      }
    }
  },

  // 11. STOPPING FAKE NEWS & RUMORS (l_comm_5)
  l_comm_5: {
    title: {
      en: "Practice: Stopping WhatsApp Rumors",
      ta: "பயிற்சி: வாட்ஸ்அப் வதந்தியை நிறுத்துதல்",
      hi: "अभ्यास: वॉट्सऐप की अफवाह रोकना"
    },
    subtitle: {
      en: "A 'Forwarded Many Times' health message tells you to share with 10 groups. What do you do?",
      ta: "பல பேருக்கு அனுப்பப்பட்ட (Forwarded Many Times) மருத்துவ வதந்தியை என்ன பண்ணணும்னு பாருங்க.",
      hi: "'Forwarded Many Times' वाले स्वास्थ्य मैसेज को 10 ग्रुप में भेजने को कहा जा रहा है। आप क्या करेंगे?"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "whatsapp-lookalike",
          title: { en: "Village Chat Group", ta: "கிராம வாட்ஸ்அப் குழு", hi: "गाँव का वॉट्सऐप ग्रुप" },
          subtitle: { en: "Fictional Rumor Check", ta: "மாதிரி வதந்தி சரிபார்ப்பு", hi: "काल्पनिक अफवाह जांच" },
          theme: "light"
        },
        card: {
          icon: "forward-arrow",
          badge: { en: "⏩ FORWARDED MANY TIMES", ta: "⏩ பலமுறை பகிரப்பட்டது", hi: "⏩ कई बार फॉरवर्ड किया गया" },
          title: {
            en: "'Boiled Salt Water Cures All Fevers!'",
            ta: "'உப்பு தண்ணி குடிச்சா எல்லா காய்ச்சலும் சரியாகும்!'",
            hi: "'उबला नमक पानी हर बुखार ठीक कर देता है!'"
          },
          subtitle: {
            en: "'Doctor warning: Forward to 10 WhatsApp groups immediately!'",
            ta: "'அவசரம்: உடனே 10 வாட்ஸ்அப் குரூப்புக்கு ஃபார்வர்ட் பண்ணுங்க!'",
            hi: "'तुरंत 10 वॉट्सऐप ग्रुप में आगे भेजें!'"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "rumor_forward_group",
            icon: "forward-arrow",
            label: {
              en: "Forward to 10 Village Groups",
              ta: "10 கிராம குரூப்புக்கு உடனே ஃபார்வர்ட் செய்",
              hi: "10 गाँव के ग्रुप में फॉरवर्ड करें"
            },
            variant: "secondary",
            isCorrect: false,
            nextScreen: "rumor_safe_failure",
            spokenHint: {
              en: "Careful! Unchecked medical forwards can harm sick people and spread panic.",
              ta: "கவனம்! உறுதி செய்யாத மருத்துவ செய்தியை அனுப்புனா நோயாளிகளுக்கு ஆபத்து ஆகலாம்.",
              hi: "संभलें! बिना जांचे ऐसी दवा की बात फैलाने से बीमार लोगों को नुकसान हो सकता है।"
            }
          },
          {
            id: "rumor_verify_first",
            icon: "news-verify",
            label: {
              en: "Pause & Verify with Doctor / News First",
              ta: "நிறுத்தி டாக்டர் அல்லது செய்தியில் உண்மையா எனப் பார்",
              hi: "रुकें — पहले डॉक्टर या असली खबर से जांचें"
            },
            variant: "primary",
            isCorrect: true,
            nextScreen: "rumor_next"
          }
        ],
        spokenPrompt: {
          en: "This message has a Forwarded Many Times arrow and urges you to send unverified health advice to 10 groups. Choose what to do.",
          ta: "இந்த மெசேஜ்ல 'பலமுறை பகிரப்பட்டது'ன்னு அம்புக்குறி இருக்கு, 10 குரூப்புக்கு அனுப்பச் சொல்லுது. என்ன பண்ணுவீங்க?",
          hi: "इस मैसेज पर 'कई बार फॉरवर्ड' का निशान है और इसे 10 ग्रुप में भेजने को कहा जा रहा है। क्या करना सही है?"
        }
      },
      rumor_safe_failure: {
        isSafeFailureScreen: true,
        header: {
          title: { en: "Rumor Spread Warning", ta: "வதந்தி எச்சரிக்கை", hi: "अफवाह से खतरा" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "PRACTICE ONLY — NOT SENT", ta: "பயிற்சி மட்டுமே — அனுப்பவில்லை", hi: "अभ्यास — मैसेज नहीं भेजा गया" },
          title: {
            en: "Fake Health Advice Can Hurt Loved Ones!",
            ta: "போலி மருத்துவ செய்தி குடும்பத்துக்கு ஆபத்தாகலாம்!",
            hi: "गलत इलाज की सलाह अपनों को नुकसान पहुंचा सकती है!"
          },
          subtitle: {
            en: "Drinking wrong mixtures or skipping a real doctor can be dangerous. Never forward health cures without a qualified doctor's advice.",
            ta: "தவறான மருந்தை நம்பி டாக்டர்கிட்ட போகாம இருந்தா ஆபத்து. டாக்டர் சொல்லாம எந்த மருத்துவ செய்தியையும் ஃபார்வர்ட் பண்ணாதீங்க.",
            hi: "बिना डॉक्टर की सलाह के ऐसे नुस्खे अपनाने से तबीयत बिगड़ सकती है। कभी भी ऐसी बातें आगे न भेजें।"
          },
          tone: "danger"
        },
        elements: [
          {
            id: "rumor_retry",
            icon: "retry-arrow",
            label: { en: "Try Again & Pause to Verify", ta: "மறுபடியும் முயற்சி பண்ணி சரிபாருங்க", hi: "फिर कोशिश करें और जांचें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "Unverified health forwards can hurt people. Tap Try Again and pause to verify first.",
          ta: "உறுதி செய்யாத மருத்துவ செய்தி ஆபத்தானது. மறுபடியும் முயற்சி பண்ணி முதலில் சரிபாருங்க.",
          hi: "बिना जांच वाले इलाज के मैसेज खतरनाक होते हैं। फिर कोशिश करें और पहले जांचने वाला विकल्प चुनें।"
        }
      },
      rumor_next: {
        header: {
          title: { en: "Check Result", ta: "சரிபார்ப்பு முடிவு", hi: "जांच का नतीजा" },
          theme: "light"
        },
        card: {
          icon: "news-verify",
          title: {
            en: "Not Found on Any Trusted News or Health Notice",
            ta: "எந்த நம்பகமான செய்தியிலும் மருத்துவமனையிலும் இப்படிச் சொல்லவில்லை",
            hi: "किसी भी डॉक्टर या सरकारी स्वास्थ्य सूचना में यह बात नहीं है"
          },
          subtitle: {
            en: "What should you do with this message now?",
            ta: "இப்போது இந்த மெசேஜை என்ன செய்யணும்?",
            hi: "अब इस मैसेज का क्या करना चाहिए?"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "rumor_send_anyway",
            icon: "forward-arrow",
            label: {
              en: "Forward anyway just in case",
              ta: "பரவாயில்லைன்னு சும்மா அனுப்பி வைப்போம்",
              hi: "फिर भी आगे भेज दें"
            },
            variant: "secondary",
            isCorrect: false,
            feedback: {
              en: "If it is not verified, stop it right on your phone—do not pass rumors along.",
              ta: "உண்மைன்னு தெரியலனா உங்க போனோட நிறுத்திடுங்க—வதந்தியைப் பரப்பாதீங்க.",
              hi: "जब बात सच न मिले, तो उसे अपने फोन पर ही रोक दें—आगे न बढ़ाएं।"
            },
            spokenHint: {
              en: "Break the chain! Do not forward unverified rumors. Tap Delete and Do Not Forward.",
              ta: "வதந்தி சங்கிலியை உடைங்க! உண்மை இல்லாத செய்தியை அனுப்பாம அழிச்சிடுங்க.",
              hi: "अफवाह की कड़ी तोड़ें! इसे आगे न भेजें, डिलीट कर दें।"
            }
          },
          {
            id: "rumor_break_chain",
            icon: "shield-safe",
            label: {
              en: "Delete & Do Not Forward",
              ta: "அழித்துவிடு — யாருக்கும் அனுப்பாதே",
              hi: "डिलीट करें और आगे न भेजें"
            },
            variant: "success",
            isCorrect: true,
            nextScreen: "rumor_done"
          }
        ],
        spokenPrompt: {
          en: "No doctor or newspaper confirmed this claim. Tap Delete and Do Not Forward to break the rumor chain.",
          ta: "எந்த டாக்டரும் செய்தியும் இதைச் சொல்லல. வதந்தியை நிறுத்த 'அழித்துவிடு — யாருக்கும் அனுப்பாதே' என்பதைத் தொடுங்க.",
          hi: "किसी डॉक्टर या अखबार ने यह नहीं कहा। अफवाह रोकने के लिए 'डिलीट करें और आगे न भेजें' दबाएं।"
        }
      },
      rumor_done: {
        isSuccessScreen: true,
        header: {
          title: { en: "Rumor Chain Broken!", ta: "வதந்தி நிறுத்தப்பட்டது!", hi: "अफवाह की कड़ी टूटी!" },
          theme: "light"
        },
        card: {
          icon: "check-success",
          title: {
            en: "Well Done! You Stopped Fake News",
            ta: "சபாஷ்! வதந்தியைத் தடுத்துட்டீங்க",
            hi: "शाबाश! आपने अफवाह आगे बढ़ने से रोक दी"
          },
          subtitle: {
            en: "When a message has 'Forwarded Many Times' and creates panic, pause, verify, and delete.",
            ta: "'பலமுறை பகிரப்பட்டது'ன்னு வர்ற பயமுறுத்தும் மெசேஜை நிறுத்தி சரிபார்த்து அழிச்சிடுங்க.",
            hi: "'कई बार फॉरवर्ड' वाले डरावने मैसेज को रोकें, जांचें और डिलीट कर दें।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "rumor_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! You broke the chain and protected your village from rumors.",
          ta: "சபாஷ்! வதந்தி சங்கிலியை உடைச்சு உங்க கிராமத்தைக் காப்பாத்திட்டீங்க.",
          hi: "शाबाश! आपने अफवाह की कड़ी तोड़कर अपने गांव को बचाया।"
        }
      }
    }
  },

  // 12. SOCIAL MEDIA PRIVACY & FAKE PROFILES (l_safe_5)
  l_safe_5: {
    title: {
      en: "Practice: Lock Your Profile & Spot Fake Friends",
      ta: "பயிற்சி: ப்ரொபைலை பூட்டுதல் & போலி நண்பர் தவிர்ப்பு",
      hi: "अभ्यास: प्रोफाइल लॉक करें और नकली दोस्त पहचानें"
    },
    subtitle: {
      en: "Protect your family photos from strangers and handle duplicate friend requests.",
      ta: "உங்க குடும்பப் போட்டோவை தெரியாதவங்க எடுக்காம பாதுகாக்கப் பழகுங்க.",
      hi: "अजनबियों से अपने परिवार की फोटो बचाने का अभ्यास करें।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "social-profile",
          title: { en: "Social Account Settings", ta: "சமூக கணக்கு அமைப்புகள்", hi: "सोशल अकाउंट सेटिंग्स" },
          subtitle: { en: "Fictional Profile", ta: "மாதிரி கணக்கு", hi: "काल्पनिक प्रोफाइल" },
          theme: "light"
        },
        card: {
          icon: "social-profile",
          badge: { en: "CURRENT STATUS: PUBLIC", ta: "தற்போதைய நிலை: அனைவரும் பார்க்கலாம்", hi: "अभी की स्थिति: पब्लिक" },
          title: {
            en: "Strangers Can See Your Phone & Family Photos!",
            ta: "தெரியாதவங்க உங்க நம்பரையும் குடும்பப் போட்டோவையும் பார்க்கலாம்!",
            hi: "अनजान लोग आपका नंबर और परिवार की फोटो देख सकते हैं!"
          },
          subtitle: {
            en: "What should you do in Privacy Settings?",
            ta: "தனியுரிமை (Privacy) அமைப்பில் என்ன செய்யணும்?", // REVIEW-TA
            hi: "प्राइवेसी सेटिंग में क्या करना सही रहेगा?"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "soc_keep_public",
            icon: "alert-danger",
            label: {
              en: "Keep Profile Open to Everyone",
              ta: "அனைவரும் பார்க்கும்படியே திறந்து வை",
              hi: "प्रोफाइल सबके लिए खुला रखें"
            },
            variant: "secondary",
            isCorrect: false,
            nextScreen: "privacy_trap",
            spokenHint: {
              en: "Wait! Let us see what happens if strangers can download your photos.",
              ta: "நில்லுங்க! தெரியாதவங்க போட்டோ எடுத்தா என்ன நடக்கும்னு பார்ப்போம்.",
              hi: "रुकिए! देखते हैं कि अनजान लोगों के फोटो लेने से क्या नुकसान होता है।"
            }
          },
          {
            id: "soc_lock_profile",
            icon: "lock-pin",
            label: {
              en: "Turn On Profile Lock & Hide Phone Number",
              ta: "ப்ரொபைல் லாக் போட்டு போன் நம்பரை மறை",
              hi: "प्रोफाइल लॉक चालू करें और नंबर छुपाएं"
            },
            variant: "primary",
            isCorrect: true,
            nextScreen: "friend_check"
          }
        ],
        spokenPrompt: {
          en: "Your social profile is open to strangers. Choose whether to leave it public or turn on Profile Lock.",
          ta: "உங்க கணக்கு எல்லாரும் பார்க்குற மாதிரி இருக்கு. ப்ரொபைல் லாக் போடணுமா வேணாமான்னு தொடுங்க.",
          hi: "आपकी प्रोफाइल अभी सबके लिए खुली है। इसे लॉक करने का सही विकल्प चुनें।"
        }
      },
      privacy_trap: {
        isSafeFailureScreen: true,
        header: {
          icon: "alert-danger",
          title: { en: "Fake Profile Risk!", ta: "போலி கணக்கு ஆபத்து!", hi: "नकली प्रोफाइल का खतरा!" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "PRACTICE ONLY — SAFE", ta: "பயிற்சி மட்டுமே", hi: "केवल अभ्यास" },
          title: {
            en: "Scammers Can Copy Your Photo & Cheat Friends!",
            ta: "மோசடிக்காரங்க உங்க போட்டோவை எடுத்து போலி கணக்கு போடுவாங்க!",
            hi: "ठग आपकी फोटो चुराकर नकली आईडी बना सकते हैं!"
          },
          subtitle: {
            en: "With your public photo, scammers make a duplicate account and message your friends asking for urgent money.",
            ta: "உங்க போட்டோவை வச்சு உங்களை மாதிரியே போலி கணக்கு உருவாக்கி நண்பர்களிடம் பணம் கேட்பாங்க.",
            hi: "आपकी फोटो लगाकर ठग नकली आईडी बनाते हैं और आपके दोस्तों से पैसे मांगते हैं।"
          },
          tone: "danger"
        },
        elements: [
          {
            id: "soc_retry",
            icon: "retry-arrow",
            label: { en: "Try Again & Lock Profile", ta: "மறுபடியும் முயற்சி பண்ணி பூட்டுங்க", hi: "फिर कोशिश करें और लॉक करें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "Leaving photos public lets scammers copy them. Tap Try Again and turn on Profile Lock.",
          ta: "போட்டோவை திறந்து வச்சா மோசடிக்காரங்க நகல் எடுப்பாங்க. மறுபடியும் முயற்சி பண்ணி ப்ரொபைலை பூட்டுங்க.",
          hi: "फोटो खुली रखने से ठग उसकी नकल कर सकते हैं। फिर कोशिश करें और प्रोफाइल लॉक करें।"
        }
      },
      friend_check: {
        header: {
          icon: "contacts",
          title: { en: "New Friend Request", ta: "புதிய நண்பர் கோரிக்கை", hi: "नई फ्रेंड रिक्वेस्ट" },
          theme: "light"
        },
        card: {
          icon: "contacts",
          badge: { en: "DUPLICATE NAME ALERT", ta: "ஒரே பெயரில் இரண்டாவது கணக்கு", hi: "डुप्लीकेट नाम की चेतावनी" },
          title: {
            en: "'Ramesh (Fictional)' Sent a Friend Request",
            ta: "'ரமேஷ் (மாதிரி)' நண்பர் கோரிக்கை அனுப்பியுள்ளார்",
            hi: "'रमेश (काल्पनिक)' ने फ्रेंड रिक्वेस्ट भेजी है"
          },
          subtitle: {
            en: "Wait: Ramesh is ALREADY in your friends list! Why is there a second account?",
            ta: "கவனிக்கவும்: ரமேஷ் ஏற்கனவே உங்க நண்பர் பட்டியலில் இருக்காரு! இது ஏன் புது கணக்கு?",
            hi: "ध्यान दें: रमेश तो पहले से आपकी लिस्ट में है! यह दूसरी आईडी क्यों है?"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "soc_accept_dup",
            icon: "alert-danger",
            label: {
              en: "Accept New Request Right Away",
              ta: "புதிய கோரிக்கையை உடனே ஏற்றுக்கொள்",
              hi: "नई रिक्वेस्ट तुरंत स्वीकार करें"
            },
            variant: "secondary",
            isCorrect: false,
            feedback: {
              en: "Stop! A second account with your friend's photo is often a scammer waiting to ask for money.",
              ta: "நில்லுங்க! நண்பர் போட்டோவோட வர்ற இரண்டாவது கணக்கு பெரும்பாலும் பணம் கேட்கும் மோசடியாக இருக்கும்.",
              hi: "रुकें! दोस्त की फोटो वाली दूसरी नकली आईडी अक्सर पैसे मांगने वाले ठग की होती है।"
            },
            spokenHint: {
              en: "Do not accept duplicate requests! Reject it and call real Ramesh on his phone number.",
              ta: "இரண்டாவது கணக்கை ஏற்காதீங்க! மறுத்துவிட்டு உண்மையான ரமேஷுக்கு போன் பண்ணுங்க.",
              hi: "डुप्लीकेट रिक्वेस्ट न मानें! इसे मना करें और असली रमेश को कॉल करें।"
            }
          },
          {
            id: "soc_reject_dup",
            icon: "shield-safe",
            label: {
              en: "Reject & Call Real Ramesh to Confirm",
              ta: "மறுத்துவிட்டு நிஜ ரமேஷுக்கு போன் பண்ணி கேளு",
              hi: "मना करें और असली रमेश को कॉल करके पूछें"
            },
            variant: "success",
            isCorrect: true,
            nextScreen: "privacy_done"
          }
        ],
        spokenPrompt: {
          en: "You got a second friend request from someone already on your list. Should you accept or reject and call them?",
          ta: "ஏற்கனவே நண்பரா இருக்குறவர் பெயரில் இன்னொரு கோரிக்கை வந்திருக்கு. ஏற்பதா அல்லது மறுத்து போன் பண்ணி கேட்பதா?",
          hi: "पहले से जुड़े दोस्त के नाम से दूसरी रिक्वेस्ट आई है। क्या करना सही है?"
        }
      },
      privacy_done: {
        isSuccessScreen: true,
        header: {
          icon: "shield-safe",
          title: { en: "Profile Protected!", ta: "கணக்கு பாதுகாக்கப்பட்டது!", hi: "प्रोफाइल सुरक्षित!" },
          theme: "light"
        },
        card: {
          icon: "check-success",
          title: {
            en: "Well Done! Profile Locked & Fake Rejected",
            ta: "சபாஷ்! ப்ரொபைலைப் பூட்டி போலி கணக்கை மறுத்தீங்க",
            hi: "शाबाश! प्रोफाइल लॉक की और नकली रिक्वेस्ट रोकी"
          },
          subtitle: {
            en: "Only trusted friends can see your photos, and you avoided a clone-account trap.",
            ta: "இனி நண்பர்கள் மட்டுமே உங்க போட்டோவைப் பார்ப்பாங்க.",
            hi: "अब केवल आपके भरोसेमंद दोस्त ही फोटो देख पाएंगे।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "soc_done",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! Your social profile is locked and protected.",
          ta: "சபாஷ்! உங்க சமூகக் கணக்கு இப்போது பாதுகாப்பாக பூட்டப்பட்டுள்ளது.",
          hi: "शाबाश! आपकी प्रोफाइल अब पूरी तरह सुरक्षित है।"
        }
      }
    }
  },

  // 13. CHECKING APP PERMISSIONS (l_safe_6)
  l_safe_6: {
    title: {
      en: "Practice: Checking App Permissions",
      ta: "பயிற்சி: ஆப் அனுமதிகளை (Permissions) சரிபார்த்தல்",
      hi: "अभ्यास: ऐप की अनुमतियां (Permissions) जांचना"
    },
    subtitle: {
      en: "A Simple Calculator app asks to listen to your Microphone and read Contacts. What do you tap?",
      ta: "சாதாரண கால்குலேட்டர் ஆப் உங்க மைக் மற்றும் காண்டாக்ட் கேட்குது. என்ன பண்ணுவீங்க?",
      hi: "एक साधारण कैलकुलेटर ऐप आपका माइक और कॉन्टैक्ट मांग रहा है। क्या चुनेंगे?"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "calculator-app",
          title: { en: "Simple Calculator (Practice)", ta: "கால்குலேட்டர் (பயிற்சி)", hi: "कैलकुलेटर (अभ्यास)" },
          subtitle: { en: "Permission Request", ta: "அனுமதி கேள்வி", hi: "अनुमति सवाल" },
          theme: "light"
        },
        card: {
          icon: "calculator-app",
          badge: { en: "PERMISSION POPUP", ta: "அனுமதி பெட்டி", hi: "परमिशन बॉक्स" },
          title: {
            en: "Allow Calculator to Record Audio & Read Contacts?",
            ta: "கால்குலேட்டருக்கு உங்க மைக் மற்றும் போன் நம்பர்கள் தேவையா?",
            hi: "क्या कैलकुलेटर को आपका माइक और कॉन्टैक्ट चाहिए?"
          },
          subtitle: {
            en: "Think: A calculator only adds and subtracts numbers!",
            ta: "யோசிங்க: கால்குலேட்டர் கணக்கு போட மட்டுமே!",
            hi: "सोचें: कैलकुलेटर तो सिर्फ जोड़-घटाव करता है!"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "perm_allow_extra",
            icon: "alert-danger",
            label: {
              en: "Allow Microphone & Contacts",
              ta: "மைக் மற்றும் காண்டாக்ட் அனுமதி கொடு",
              hi: "माइक और कॉन्टैक्ट की अनुमति दें"
            },
            variant: "secondary",
            isCorrect: false,
            nextScreen: "perm_trap",
            spokenHint: {
              en: "Careful! Let us see why a calculator should not get Microphone and Contacts access.",
              ta: "கவனம்! கால்குலேட்டருக்கு எதுக்கு மைக்கும் போன் நம்பரும்னு பார்ப்போம்.",
              hi: "सावधान! देखते हैं कैलकुलेटर को माइक और कॉन्टैक्ट देने से क्या खतरा है।"
            }
          },
          {
            id: "perm_deny_extra",
            icon: "shield-safe",
            label: {
              en: "Deny Extra Permissions",
              ta: "தேவையில்லாத அனுமதியை மறுத்துவிடு",
              hi: "फालतू अनुमति मना करें (Deny)"
            },
            variant: "success",
            isCorrect: true,
            nextScreen: "location_step"
          }
        ],
        spokenPrompt: {
          en: "A Simple Calculator app is asking for Microphone and Contacts access. Decide whether to allow or deny.",
          ta: "கால்குலேட்டர் ஆப் உங்க மைக் மற்றும் போன் நம்பர் பட்டியலைக் கேட்குது. அனுமதி கொடுக்கணுமா மறுக்கணுமானு தொடுங்க.",
          hi: "कैलकुलेटर ऐप माइक और कॉन्टैक्ट की अनुमति मांग रहा है। बताएं क्या सही है।"
        }
      },
      perm_trap: {
        isSafeFailureScreen: true,
        header: {
          icon: "alert-danger",
          title: { en: "Unsafe Permission!", ta: "தேவையற்ற அனுமதி ஆபத்து!", hi: "खतरनाक परमिशन!" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "PRACTICE ONLY — SAFE", ta: "பயிற்சி மட்டுமே", hi: "केवल अभ्यास" },
          title: {
            en: "Spy Apps Steal Contacts & Listen!",
            ta: "கள்ள ஆப் உங்க நம்பர் பட்டியலைத் திருடிடும்!", // REVIEW-TA
            hi: "गलत ऐप आपके सारे कॉन्टैक्ट नंबर चुरा सकता है!"
          },
          subtitle: {
            en: "A calculator or torch NEVER needs Contacts or Microphone. Bad apps use those permissions to copy family numbers.",
            ta: "டார்ச் அல்லது கால்குலேட்டருக்கு எப்பவும் காண்டாக்ட் தேவையில்லை. போலி ஆப் இதை வச்சு நம்பர்களைத் திருடும்.",
            hi: "टॉर्च या कैलकुलेटर को कभी कॉन्टैक्ट या माइक नहीं चाहिए। नकली ऐप इससे परिवार के नंबर चुराते हैं।"
          },
          tone: "danger"
        },
        elements: [
          {
            id: "perm_retry",
            icon: "retry-arrow",
            label: { en: "Try Again & Deny Extra Access", ta: "மறுபடியும் முயற்சி பண்ணி மறுத்துவிடுங்க", hi: "फिर कोशिश करें और मना करें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "A calculator never needs your contacts or microphone. Tap Try Again and choose Deny.",
          ta: "கால்குலேட்டருக்கு காண்டாக்ட் தேவையில்லை. மறுபடியும் முயற்சி பண்ணி அனுமதியை மறுத்திடுங்க.",
          hi: "कैलकुलेटर को कॉन्टैक्ट या माइक नहीं चाहिए। फिर कोशिश करें और मना करें।"
        }
      },
      location_step: {
        header: {
          icon: "maps-lookalike",
          title: { en: "Maps App Permission", ta: "வரைபட ஆப் அனுமதி", hi: "मैप्स ऐप परमिशन" },
          theme: "light"
        },
        card: {
          icon: "maps-lookalike",
          title: {
            en: "Maps App Needs Location to Show Roads",
            ta: "வழி காட்ட மேப்ஸ் ஆப்புக்கு லொகேஷன் தேவை",
            hi: "रास्ता दिखाने के लिए मैप्स को लोकेशन चाहिए"
          },
          subtitle: {
            en: "Which option saves battery and protects your privacy?",
            ta: "பேட்டரியையும் பாதுகாப்பையும் காக்க எதைத் தேர்ந்தெடுக்கணும்?",
            hi: "बैटरी और सुरक्षा के लिए कौन-सा विकल्प सबसे अच्छा है?"
          },
          tone: "neutral"
        },
        elements: [
          {
            id: "perm_always",
            icon: "settings",
            label: {
              en: "Allow All the Time (Even When Closed)",
              ta: "எல்லா நேரமும் அனுமதி (ஆப் மூடியிருந்தாலும்)",
              hi: "हर समय अनुमति दें (ऐप बंद होने पर भी)"
            },
            variant: "secondary",
            isCorrect: false,
            feedback: {
              en: "If you choose 'All the Time', GPS tracks you and drains your battery even at home.",
              ta: "எல்லா நேரமும் கொடுத்தா வீட்டுல இருக்கும்போதும் GPS ஓடி பேட்டரி சீக்கிரம் தீர்ந்துடும்.",
              hi: "हर समय अनुमति देने से घर पर भी बैटरी जल्दी खत्म होती है और लोकेशन चलती रहती है।"
            },
            spokenHint: {
              en: "Choose 'While Using the App' so location runs only when you need directions.",
              ta: "'ஆப் பயன்படுத்தும்போது மட்டும்' என்பதைத் தேர்ந்தெடுங்க, அப்பதான் பேட்டரி மிச்சமாகும்.",
              hi: "'केवल ऐप इस्तेमाल करते समय' चुनें ताकि बैटरी बचे और आप सुरक्षित रहें।"
            }
          },
          {
            id: "perm_while_using",
            icon: "check-success",
            label: {
              en: "Allow Only While Using the App",
              ta: "ஆப் பயன்படுத்தும்போது மட்டும் அனுமதி",
              hi: "केवल ऐप इस्तेमाल करते समय अनुमति दें"
            },
            variant: "success",
            isCorrect: true,
            nextScreen: "perm_done"
          }
        ],
        spokenPrompt: {
          en: "Maps needs location to show roads. Tap Allow Only While Using the App.",
          ta: "வழி காட்ட மேப்ஸுக்கு லொகேஷன் தேவை. 'ஆப் பயன்படுத்தும்போது மட்டும்' என்பதைத் தொடுங்க.",
          hi: "रास्ता दिखाने के लिए मैप्स को लोकेशन चाहिए। 'केवल ऐप इस्तेमाल करते समय' चुनें।"
        }
      },
      perm_done: {
        isSuccessScreen: true,
        header: {
          icon: "shield-safe",
          title: { en: "Permissions Managed!", ta: "அனுமதி சரிபார்க்கப்பட்டது!", hi: "परमिशन सुरक्षित!" },
          theme: "light"
        },
        card: {
          icon: "check-success",
          title: {
            en: "Smart! Only Needed Permissions Given",
            ta: "சபாஷ்! தேவையான அனுமதி மட்டும் கொடுத்தீங்க",
            hi: "शाबाश! आपने केवल जरूरी अनुमति ही दी"
          },
          subtitle: {
            en: "You denied useless access to Calculator and picked 'Only While Using' for Maps.",
            ta: "கால்குலேட்டருக்கு தேவையற்ற அனுமதியை மறுத்து, மேப்ஸுக்கு சரியான அனுமதி கொடுத்தீங்க.",
            hi: "आपने कैलकुलेटर को फालतू परमिशन नहीं दी और मैप्स के लिए सही विकल्प चुना।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "perm_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! You checked app permissions safely.",
          ta: "சபாஷ்! ஆப் அனுமதிகளை பாதுகாப்பாக சரிபார்த்துட்டீங்க.",
          hi: "शाबाश! आपने ऐप की परमिशन सुरक्षित तरीके से जांच ली।"
        }
      }
    }
  },

  // 14. PUBLIC WI-FI VS MOBILE DATA FOR BANKING (l_safe_7)
  l_safe_7: {
    title: {
      en: "Practice: Choosing Safe Internet for Payments",
      ta: "பயிற்சி: பணம் அனுப்ப பாதுகாப்பான இணையம்",
      hi: "अभ्यास: पेमेंट के लिए सुरक्षित इंटरनेट चुनना"
    },
    subtitle: {
      en: "You are at a busy railway station and need to pay ₹500 via UPI. Which network should you use?",
      ta: "ரயில் நிலையத்துல ₹500 UPI கட்டணம் கட்டணும். எந்த நெட்வொர்க் பாதுகாப்பானது?",
      hi: "रेलवे स्टेशन पर ₹500 यूपीआई पेमेंट करना है। कौन-सा इंटरनेट सुरक्षित है?"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "wifi-signal",
          title: { en: "Network Selection", ta: "இணையத் தேர்வு", hi: "इंटरनेट चुनें" },
          subtitle: { en: "Before Opening UPI app", ta: "UPI செயலி திறக்கும் முன்", hi: "यूपीआई ऐप खोलने से पहले" },
          theme: "light"
        },
        card: {
          icon: "wifi-signal",
          title: {
            en: "Paying ₹500 (Practice) at Station",
            ta: "ரயில் நிலையத்தில் ₹500 கட்டணம் (பயிற்சி)",
            hi: "स्टेशन पर ₹500 का पेमेंट (अभ्यास)"
          },
          subtitle: {
            en: "Two connections are shown on your phone:",
            ta: "உங்க போனில் இரண்டு இணைப்பு காட்டுது:",
            hi: "आपके फोन में दो नेटवर्क दिख रहे हैं:"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "wifi_public_open",
            icon: "alert-danger",
            label: {
              en: "Free Open Station Wi-Fi (No Password)",
              ta: "இலவச பொது வைஃபை (பாஸ்வேர்ட் இல்லை)",
              hi: "फ्री ओपन स्टेशन वाई-फाई (बिना पासवर्ड)"
            },
            variant: "secondary",
            isCorrect: false,
            nextScreen: "wifi_trap",
            spokenHint: {
              en: "Wait! Open public Wi-Fi is not private. Let us see the risk.",
              ta: "நில்லுங்க! இலவச பொது வைஃபையில் என்ன ஆபத்துன்னு பார்ப்போம்.",
              hi: "रुकिए! देखते हैं फ्री पब्लिक वाई-फाई पर बैंक ऐप चलाने से क्या खतरा है।"
            }
          },
          {
            id: "wifi_sim_data",
            icon: "shield-safe",
            label: {
              en: "Switch to My Own 4G SIM Mobile Data",
              ta: "என் சொந்த சிம் மொபைல் டேட்டாவை (4G) பயன்படுத்து",
              hi: "अपने खुद के सिम का मोबाइल डेटा (4G) चलाएं"
            },
            variant: "success",
            isCorrect: true,
            nextScreen: "wifi_done"
          }
        ],
        spokenPrompt: {
          en: "You need to make a 500 rupee payment at a railway station. Choose between free open Wi-Fi and your own SIM mobile data.",
          ta: "ரயில் நிலையத்தில் ₹500 கட்டணம் கட்டணும். இலவச பொது வைஃபையா, உங்க சொந்த சிம் மொபைல் டேட்டாவான்னு தொடுங்க.",
          hi: "रेलवे स्टेशन पर ₹500 भेजने के लिए फ्री वाई-फाई और अपने मोबाइल डेटा में से सुरक्षित नेटवर्क चुनें।"
        }
      },
      wifi_trap: {
        isSafeFailureScreen: true,
        header: {
          icon: "alert-danger",
          title: { en: "Open Wi-Fi Risk!", ta: "பொது வைஃபை ஆபத்து!", hi: "ओपन वाई-फाई खतरा!" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "PRACTICE ONLY — SAFE", ta: "பயிற்சி மட்டுமே", hi: "केवल अभ्यास" },
          title: {
            en: "Strangers Share That Same Open Network!",
            ta: "அதே திறந்த வைஃபையில மோசடிக்காரங்களும் இருக்கலாம்!",
            hi: "उसी खुले वाई-फाई पर ठग भी जुड़े हो सकते हैं!"
          },
          subtitle: {
            en: "Open Wi-Fi without a lock is like talking loudly in a crowd. Always switch off Wi-Fi and use your own SIM Mobile Data for UPI or banking.",
            ta: "பூட்டு இல்லாத பொது வைஃபை பாதுகாப்பற்றது. பணம் அனுப்ப எப்பவும் வைஃபையை அணைச்சிட்டு உங்க சிம் டேட்டாவை பயன்படுத்துங்க.",
            hi: "बिना पासवर्ड वाला वाई-फाई सुरक्षित नहीं है। पैसे भेजते समय हमेशा वाई-फाई बंद करके अपने सिम का डेटा चलाएं।"
          },
          tone: "danger"
        },
        elements: [
          {
            id: "wifi_retry",
            icon: "retry-arrow",
            label: { en: "Try Again & Pick Mobile Data", ta: "மறுபடியும் முயற்சி பண்ணி மொபைல் டேட்டாவைத் தொடுங்க", hi: "फिर कोशिश करें और मोबाइल डेटा चुनें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "Never use open public Wi-Fi for banking. Tap Try Again and select your own SIM Mobile Data.",
          ta: "பணம் அனுப்ப பொது வைஃபையை பயன்படுத்தாதீங்க. மறுபடியும் முயற்சி பண்ணி உங்க சிம் மொபைல் டேட்டாவைத் தொடுங்க.",
          hi: "बैंकिंग के लिए खुला वाई-फाई न चलाएं। फिर कोशिश करें और अपना मोबाइल डेटा चुनें।"
        }
      },
      wifi_done: {
        isSuccessScreen: true,
        header: {
          icon: "shield-safe",
          title: { en: "Safe Network Used!", ta: "பாதுகாப்பான இணையம்!", hi: "सुरक्षित नेटवर्क चुना!" },
          theme: "light"
        },
        card: {
          icon: "check-success",
          title: {
            en: "Great! Your 4G SIM Data Is Much Safer",
            ta: "சபாஷ்! உங்க சிம் டேட்டா பாதுகாப்பானது",
            hi: "शाबाश! आपका मोबाइल डेटा ज्यादा सुरक्षित है"
          },
          subtitle: {
            en: "Save free public Wi-Fi only for watching videos—use your own SIM Mobile Data for all bank & UPI tasks.",
            ta: "பொது வைஃபையை வீடியோ பார்க்க மட்டுமே வச்சுக்குங்க—வங்கி மற்றும் UPI-க்கு எப்பவும் சிம் டேட்டாவை பயன்படுத்துங்க.",
            hi: "पब्लिक वाई-फाई पर सिर्फ वीडियो देखें—बैंक और यूपीआई काम हमेशा अपने सिम डेटा से करें।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "wifi_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! Always switch to your own SIM mobile data before making payments.",
          ta: "சபாஷ்! பணம் அனுப்பும் முன் எப்பவும் உங்க சிம் மொபைல் டேட்டாவை பயன்படுத்துங்க.",
          hi: "शाबाश! पेमेंट से पहले हमेशा अपना मोबाइल डेटा चालू रखें।"
        }
      }
    }
  },

  // 15. WHAT TO DO IF SCAMMED — 1930 HELPLINE (l_safe_8)
  // TODO: Verify helpline 1930 and portal cybercrime.gov.in against official MHA/I4C source
  l_safe_8: {
    title: {
      en: "Practice: Emergency Steps If Scammed",
      ta: "பயிற்சி: பணம் ஏமாற்றப்பட்டால் உடனே என்ன செய்யணும்",
      hi: "अभ्यास: फ्रॉड हो जाने पर तुरंत क्या करें"
    },
    subtitle: {
      en: "Practice acting fast in the golden 2 hours without falling for a second scam.",
      ta: "பணம் போயிடுச்சுனா பயப்படாம முதல் 2 மணி நேரத்துல செய்ய வேண்டியதைப் பழகுங்க.",
      hi: "पैसे कट जाने पर घबराए बिना पहले 2 घंटों में सही कदम उठाने का अभ्यास करें।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "alert-danger",
          title: { en: "Emergency Response (Practice)", ta: "அவசர உதவி (பயிற்சி)", hi: "आपात मदद (अभ्यास)" },
          subtitle: { en: "Helpline ref unverified — confirm locally", ta: "உதவி எண்: உள்ளூரில் உறுதி செய்யவும்", hi: "हेल्पलाइन नंबर: स्थानीय पुष्टि करें" }, // REVIEW-TA
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "FICTIONAL SCENARIO", ta: "மாதிரி சூழல்", hi: "काल्पनिक स्थिति" },
          title: {
            en: "₹2,000 Was Wrongly Deducted 10 Mins Ago!",
            ta: "10 நிமிஷம் முன்னாடி ₹2,000 தவறா போயிடுச்சு!",
            hi: "10 मिनट पहले ₹2,000 धोखे से कट गए!"
          },
          subtitle: {
            en: "What should you do FIRST?",
            ta: "முதல்ல என்ன செய்யணும்?",
            hi: "सबसे पहले क्या करना चाहिए?"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "em_pay_agent",
            icon: "alert-danger",
            label: {
              en: "Pay ₹500 to an Online 'Money Recovery Agent'",
              ta: "ஆன்லைன் 'பணம் மீட்பு ஏஜென்ட்'-க்கு ₹500 கொடு",
              hi: "ऑनलाइन 'पैसा वापस दिलाने वाले एजेंट' को ₹500 दें"
            },
            variant: "secondary",
            isCorrect: false,
            nextScreen: "recovery_trap",
            spokenHint: {
              en: "Wait! Never pay a stranger who promises to recover scammed money—that is a second scam!",
              ta: "நில்லுங்க! பணத்தை மீட்டுத் தரேன்னு பணம் கேக்குறவங்களும் மோசடிக்காரங்க தான்!",
              hi: "रुकिए! पैसे वापस दिलाने के नाम पर फीस मांगने वाले भी ठग होते हैं!"
            }
          },
          {
            id: "em_stay_silent",
            icon: "settings",
            label: {
              en: "Keep Quiet & Tell Nobody",
              ta: "வெட்கப்பட்டு யாரிடமும் சொல்லாம இரு",
              hi: "चुप रहें और किसी को न बताएं"
            },
            variant: "secondary",
            isCorrect: false,
            feedback: {
              en: "Do not feel ashamed! Reporting fast within 2 hours helps freeze stolen money before it is withdrawn.",
              ta: "பயப்படவோ வெட்கப்படவோ வேணாம்! முதல் 2 மணி நேரத்தில் புகார் செஞ்சா பணத்தை முடக்க வாய்ப்பு இருக்கு.",
              hi: "डरें या शर्माएं नहीं! पहले 2 घंटों में सूचना देने से कटा पैसा फ्रीज हो सकता है।"
            },
            spokenHint: {
              en: "Do not stay silent. Call the cyber helpline 1930 and your bank right away!",
              ta: "அமைதியா இருக்காதீங்க! உடனே 1930 உதவி எண்ணையும் வங்கியையும் அழைக்கணும்.",
              hi: "चुप न रहें! तुरंत हेल्पलाइन 1930 और बैंक को सूचना दें!"
            }
          },
          {
            id: "em_call_1930",
            icon: "phone-dialer",
            // TODO: Verify helpline 1930 and cybercrime.gov.in against official MHA/I4C source
            label: {
              en: "Call 1930 (Verify locally) & Save Bank SMS UTR",
              ta: "1930 அழைத்து (சரிபார்க்கவும்) வங்கி SMS UTR சேமி", // REVIEW-TA
              hi: "1930 पर कॉल करें (पुष्टि कर लें) और SMS का UTR रखें" // REVIEW-HI
            },
            variant: "success",
            isCorrect: true,
            nextScreen: "bank_step"
          }
        ],
        spokenPrompt: {
          en: "Money was wrongly taken 10 minutes ago. Choose the right first step.",
          ta: "10 நிமிஷம் முன்னாடி தவறா பணம் போயிடுச்சு. முதல்ல என்ன செய்யணும்னு தொடுங்க.",
          hi: "10 मिनट पहले धोखे से पैसे कट गए। सबसे पहला सही कदम चुनें।"
        }
      },
      recovery_trap: {
        isSafeFailureScreen: true,
        header: {
          icon: "alert-danger",
          title: { en: "Second Scam Trap!", ta: "இரண்டாவது மோசடி பொறி!", hi: "दूसरी ठगी का जाल!" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "PRACTICE ONLY — ₹0 LOST", ta: "பயிற்சி மட்டுமே", hi: "केवल अभ्यास" },
          title: {
            en: "Fake 'Recovery Agents' Steal Again!",
            ta: "போலி 'மீட்பு ஏஜென்ட்' மறுபடியும் ஏமாற்றுவாங்க!",
            hi: "नकली 'रिकवरी एजेंट' दोबारा पैसे लूट लेते हैं!"
          },
          subtitle: {
            en: "Only official cyber police (helpline 1930 / cybercrime.gov.in — verify locally) and your bank handle fraud reports for free.",
            ta: "அரசு சைபர் உதவி எண்ணும் (1930 — உள்ளூரில் உறுதி செய்யவும்) உங்க வங்கியும் இலவசமா தான் உதவுவாங்க.",
            hi: "केवल सरकारी हेल्पलाइन (1930 — स्थानीय पुष्टि करें) और आपका बैंक ही मुफ्त मदद करते हैं।"
          },
          tone: "danger"
        },
        elements: [
          {
            id: "em_retry",
            icon: "retry-arrow",
            label: { en: "Try Again & Report Officially", ta: "மறுபடியும் முயற்சி பண்ணி சரியான வழியைத் தொடுங்க", hi: "फिर कोशिश करें और सही कदम चुनें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "Never pay any online recovery agent. Tap Try Again and report quickly with your bank SMS.",
          ta: "ஆன்லைன் ஏஜென்ட்டுக்கு பணம் கொடுக்காதீங்க. மறுபடியும் முயற்சி பண்ணி உடனே புகார் செய்யுங்க.",
          hi: "किसी एजेंट को पैसे न दें। फिर कोशिश करें और सही जगह शिकायत करें।"
        }
      },
      bank_step: {
        header: {
          icon: "phone-dialer",
          title: { en: "Step 2: Call Your Bank", ta: "படி 2: வங்கிக்கு போன் செய்யுங்க", hi: "कदम 2: बैंक को कॉल करें" },
          theme: "light"
        },
        card: {
          icon: "lock-pin",
          title: {
            en: "Where Do You Find Your Real Bank Helpline Number?",
            ta: "உங்க வங்கியின் உண்மையான நம்பரை எங்கே பார்ப்பீங்க?",
            hi: "अपने बैंक का असली हेल्पलाइन नंबर कहाँ से लें?"
          },
          subtitle: {
            en: "You need to block your card/account fast.",
            ta: "கார்டு/கணக்கை உடனே நிறுத்த நம்பர் தேவை.",
            hi: "कार्ड या खाता तुरंत ब्लॉक करवाने के लिए नंबर चाहिए।"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "em_google_num",
            icon: "alert-danger",
            label: {
              en: "Search 'Bank Customer Care' on Internet",
              ta: "கூகுள்ல 'வங்கி கஸ்டமர் கேர்'னு தேடு",
              hi: "इंटरनेट पर 'बैंक कस्टमर केयर नंबर' खोजें"
            },
            variant: "secondary",
            isCorrect: false,
            feedback: {
              en: "Scammers put fake helpline numbers on search and maps! Never call unverified search numbers.",
              ta: "தேடுதலில் மோசடிக்காரங்க போலி நம்பர் வச்சிருப்பாங்க! அதை எப்பவும் அழைக்காதீங்க.",
              hi: "इंटरनेट सर्च में ठगों के नकली कस्टमर केयर नंबर आते हैं! उन पर कॉल न करें।"
            },
            spokenHint: {
              en: "Do not search online for bank numbers! Use the official number printed on the back of your ATM card or passbook.",
              ta: "கூகுள்ல நம்பர் தேடாதீங்க! உங்க ஏடிஎம் கார்டு பின்னால அல்லது பாஸ்புக்கில் உள்ள நம்பரை மட்டுமே அழைங்க.",
              hi: "इंटरनेट पर नंबर न खोजें! अपने एटीएम कार्ड के पीछे या पासबुक पर लिखा नंबर ही मिलाएं।"
            }
          },
          {
            id: "em_atm_passbook",
            icon: "shield-safe",
            label: {
              en: "Use Number Printed on My ATM Card / Passbook",
              ta: "என் ஏடிஎம் கார்டு / பாஸ்புக்கில் அச்சிட்ட நம்பரை அழை",
              hi: "अपने एटीएम कार्ड / पासबुक पर छपा नंबर मिलाएं"
            },
            variant: "success",
            isCorrect: true,
            nextScreen: "helpline_done"
          }
        ],
        spokenPrompt: {
          en: "Where should you get your bank's phone number to block your account?",
          ta: "உங்க வங்கி கணக்கை முடக்க எந்த நம்பருக்கு போன் பண்ணணும்?",
          hi: "बैंक खाता ब्लॉक कराने के लिए असली नंबर कहाँ से देखेंगे?"
        }
      },
      helpline_done: {
        isSuccessScreen: true,
        header: {
          icon: "shield-safe",
          title: { en: "Crisis Steps Ready!", ta: "அவசர வழி தயார்!", hi: "जरूरी कदम सीख लिए!" },
          theme: "light"
        },
        card: {
          icon: "check-success",
          title: {
            en: "Well Done! Act Fast & Use Official Numbers",
            ta: "சபாஷ்! வேகமா, சரியான நம்பரில் புகார் செய்யக் கற்றுக்கிட்டீங்க",
            hi: "शाबाश! आपने जल्दी और सही जगह मदद लेना सीखा"
          },
          subtitle: {
            en: "Save your bank SMS with the 12-digit UTR, call your ATM/passbook bank number, and verify 1930 / cybercrime.gov.in locally.",
            ta: "12 இலக்க UTR உள்ள வங்கி SMS-ஐ சேமிச்சு, பாஸ்புக் நம்பர் & 1930 (உள்ளூரில் சரிபார்க்கவும்) வழியாக உடனே புகார் செய்யுங்க.",
            hi: "12 अंकों के UTR वाला SMS संभालें, पासबुक नंबर पर कॉल करें और 1930 / cybercrime.gov.in की स्थानीय पुष्टि कर लें।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "em_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! Remember to save the transaction SMS and act fast using official numbers.",
          ta: "சபாஷ்! வங்கி SMS-ஐ சேமிச்சு, அதிகாரப்பூர்வ நம்பர்ல உடனே புகார் செய்யுங்க.",
          hi: "शाबाश! हमेशा SMS संभालकर रखें और असली नंबर पर तुरंत शिकायत करें।"
        }
      }
    }
  },

  // 16. VOICE CLONE / DEEPFAKE EMERGENCY CALL (l_ai_5)
  l_ai_5: {
    title: {
      en: "Practice: Fake Relative Voice Clone Call",
      ta: "பயிற்சி: போலி குரல் (Voice Clone) அவசர அழைப்பு",
      hi: "अभ्यास: नकली आवाज (वॉइस क्लोन) इमरजेंसी कॉल"
    },
    subtitle: {
      en: "An unknown number calls with a voice sounding just like your grandson crying for ₹15,000.",
      ta: "தெரியாத நம்பர்ல இருந்து உங்க பேரன் குரல் மாதிரியே அழுது ₹15,000 கேக்குறாங்க. என்ன பண்ணுவீங்க?",
      hi: "अनजान नंबर से बिल्कुल आपके पोते जैसी आवाज में रोकर ₹15,000 मांगे जा रहे हैं। क्या करेंगे?"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "phone-dialer",
          title: { en: "Incoming Call (Practice)", ta: "அவசர அழைப்பு (பயிற்சி)", hi: "आ रहा कॉल (अभ्यास)" },
          subtitle: { en: "+91 90000 00009 (Unknown)", ta: "+91 90000 00009 (தெரியாத நம்பர்)", hi: "+91 90000 00009 (अनजान)" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "PANIC VOICE TRAP", ta: "அவசர குரல் பொறி", hi: "नकली आवाज का जाल" },
          title: {
            en: "'Grandma, Police Caught Me! Send ₹15,000 Fast!'",
            ta: "'பாட்டி, எனக்கு விபத்து! போலீஸ் பிடிச்சிட்டாங்க, உடனே ₹15,000 அனுப்புங்க!'", // REVIEW-TA
            hi: "'दादी, पुलिस ने पकड़ लिया! अभी ₹15,000 भेजो, पापा को मत बताना!'"
          },
          subtitle: {
            en: "The voice sounds real, but the number is unknown and they urge secrecy.",
            ta: "குரல் நிஜம் மாதிரியே இருக்கு, ஆனா நம்பர் புதுசு; யாரிடமும் சொல்லாதனு சொல்றாங்க.",
            hi: "आवाज बिल्कुल वैसी ही है, पर नंबर अनजान है और घर में किसी को बताने से मना कर रहे हैं।"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "df_send_now",
            icon: "upi-app",
            label: {
              en: "Send ₹15,000 Immediately on UPI",
              ta: "பயந்து உடனே ₹15,000 UPI-ல அனுப்பிடு",
              hi: "डरकर तुरंत ₹15,000 यूपीआई से भेज दें"
            },
            variant: "secondary",
            isCorrect: false,
            nextScreen: "deepfake_trap",
            spokenHint: {
              en: "Wait! AI can copy a person's voice from social videos. Let us see what happens if you send without checking.",
              ta: "நில்லுங்க! AI மூலம் குரலைப் போலியாவும் பேச வைக்கலாம். விசாரிக்காம அனுப்பினா என்ன ஆகும்னு பார்ப்போம்.",
              hi: "रुकिए! AI से किसी की आवाज की नकल बन सकती है। बिना जांचे पैसे भेजने का खतरा देखें।"
            }
          },
          {
            id: "df_call_saved",
            icon: "call-end",
            label: {
              en: "Hang Up & Call Grandson's Saved Number Directly",
              ta: "போனை கட் பண்ணி பேரனின் பழைய நம்பருக்கு நேரடியா கூப்பிடு",
              hi: "कॉल काटें और पोते के पुराने सेव नंबर पर खुद कॉल करें"
            },
            variant: "success",
            isCorrect: true,
            nextScreen: "verify_call"
          }
        ],
        spokenPrompt: {
          en: "An unknown number calls using a voice that sounds like your grandson crying for 15,000 rupees. Decide what to do.",
          ta: "புது நம்பர்ல இருந்து உங்க பேரன் குரல்ல அழுது ₹15,000 கேக்குறாங்க. என்ன செய்யணும்னு தொடுங்க.",
          hi: "अनजान नंबर से पोते जैसी आवाज में ₹15,000 मांगे जा रहे हैं। सही कदम चुनें।"
        }
      },
      deepfake_trap: {
        isSafeFailureScreen: true,
        header: {
          icon: "alert-danger",
          title: { en: "Voice-Clone Trap!", ta: "போலி குரல் மோசடி!", hi: "नकली आवाज की ठगी!" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "PRACTICE ONLY — ₹0 LOST", ta: "பயிற்சி மட்டுமே — பணம் போகல", hi: "अभ्यास — कोई पैसा नहीं कटा" },
          title: {
            en: "That Was an AI Voice Clone, Not Your Grandson!",
            ta: "அது AI போலி குரல் — உங்க பேரன் இல்ல!",
            hi: "वह AI से बनाई नकली आवाज थी, आपका पोता नहीं!"
          },
          subtitle: {
            en: "Scammers clone voices from 5-second video clips and create fake panic. Always hang up and call your family member's saved number—or ask your family secret safety word.",
            ta: "5 வினாடி வீடியோவிலிருந்தே குரலை நகல் எடுக்க முடியும். எப்பவும் போனை கட் பண்ணி பழைய நம்பர்ல பேசி உறுதி செய்யுங்க.",
            hi: "ठग छोटे वीडियो से आवाज की नकल बना लेते हैं। हमेशा कॉल काटकर पुराने नंबर पर बात करें या घर का गुप्त कोड वर्ड पूछें।"
          },
          tone: "danger"
        },
        elements: [
          {
            id: "df_retry",
            icon: "retry-arrow",
            label: { en: "Try Again & Call Saved Number", ta: "மறுபடியும் முயற்சி பண்ணி பழைய நம்பருக்கு கூப்பிடுங்க", hi: "फिर कोशिश करें और सेव नंबर पर कॉल करें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "That was an AI voice clone scam. Tap Try Again, hang up, and call your family member's real saved number.",
          ta: "அது AI போலி குரல் மோசடி. மறுபடியும் முயற்சி பண்ணி பேரனின் பழைய நம்பருக்கு போன் பண்ணுங்க.",
          hi: "यह AI से बनाई नकली आवाज की ठगी थी। फिर कोशिश करें और असली सेव नंबर पर कॉल करें।"
        }
      },
      verify_call: {
        isSuccessScreen: true,
        header: {
          icon: "phone-dialer",
          title: { en: "Verified Directly!", ta: "நேரடியா உறுதி ஆச்சு!", hi: "सीधे बात पक्की हुई!" },
          theme: "light"
        },
        card: {
          icon: "shield-safe",
          title: {
            en: "Your Grandson Answered — He Is Completely Safe!",
            ta: "உங்க பேரன் போன் எடுத்தாரு — அவர் நலமா இருக்காரு!",
            hi: "पोते ने फोन उठाया — वह बिल्कुल सुरक्षित है!"
          },
          subtitle: {
            en: "Because you hung up and dialed his real saved number, you saved ₹15,000 from a voice-clone scammer.",
            ta: "நீங்க நேரடியா பழைய நம்பருக்கு கூப்பிட்டதால ₹15,000 போலி குரல் மோசடியிலிருந்து தப்பிச்சது.",
            hi: "सीधे पुराने नंबर पर कॉल करने से आपके ₹15,000 नकली आवाज वाले ठग से बच गए।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "df_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! Always call your family member back on their saved number before trusting urgent money calls.",
          ta: "சபாஷ்! அவசர பண அழைப்பு வந்தா எப்பவும் அவங்க பழைய நம்பருக்கு திருப்பி கூப்பிட்டு உறுதி செய்யுங்க.",
          hi: "शाबाश! पैसे वाले किसी भी इमरजेंसी कॉल पर हमेशा पुराने नंबर पर कॉल करके पक्का करें।"
        }
      }
    }
  },

  // 17. SAFE APP INSTALL FROM PLAY STORE (l_net_5)
  l_net_5: {
    title: {
      en: "Practice: Installing Safe Apps",
      ta: "பயிற்சி: பாதுகாப்பான ஆப் டவுன்லோட் செய்தல்",
      hi: "अभ्यास: सुरक्षित ऐप इंस्टॉल करना"
    },
    subtitle: {
      en: "Choose the safe store and check downloads and star ratings before tapping Install.",
      ta: "எங்கே இருந்து ஆப் எடுக்கணும், எத்தனை பேர் டவுன்லோட் பண்ணிருக்காங்கன்னு சரிபாருங்க.",
      hi: "सही ऐप स्टोर चुनें और डाउनलोड व रेटिंग देखकर ही इंस्टॉल करें।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "playstore-lookalike",
          title: { en: "Installing a Payment App", ta: "கட்டண ஆப் நிறுவுதல்", hi: "पेमेंट ऐप इंस्टॉल करना" },
          theme: "light"
        },
        card: {
          icon: "playstore-lookalike",
          title: {
            en: "Where Should You Install a Banking / UPI App From?",
            ta: "வங்கி அல்லது UPI ஆப்பை எங்கிருந்து போடணும்?",
            hi: "बैंक या यूपीआई ऐप कहाँ से डाउनलोड करना चाहिए?"
          },
          subtitle: {
            en: "Someone also forwarded a file in WhatsApp chat.",
            ta: "வாட்ஸ்அப்லயும் ஒரு ஃபைல் வந்திருக்கு.",
            hi: "वॉट्सऐप पर भी किसी ने एक फाइल भेजी है।"
          },
          tone: "neutral"
        },
        elements: [
          {
            id: "store_apk_wa",
            icon: "alert-danger",
            label: {
              en: "Install BankBonus_v2.apk from WhatsApp",
              ta: "வாட்ஸ்அப்பில் வந்த BankBonus_v2.apk ஃபைலை போடு",
              hi: "वॉट्सऐप पर आई BankBonus_v2.apk फाइल डालें"
            },
            variant: "secondary",
            isCorrect: false,
            nextScreen: "apk_trap",
            spokenHint: {
              en: "Watch out! Let us see why installing dot A P K files from WhatsApp is dangerous.",
              ta: "கவனம்! வாட்ஸ்அப்பில் வர்ற .apk ஃபைல் ஏன் ஆபத்துன்னு பார்ப்போம்.",
              hi: "संभलें! देखते हैं वॉट्सऐप से .apk फाइल डालने का क्या खतरा है।"
            }
          },
          {
            id: "store_open_play",
            icon: "playstore-lookalike",
            label: {
              en: "Open Play Store & Search Official App",
              ta: "ப்ளே ஸ்டோரைத் திறந்து அதிகாரப்பூர்வ ஆப்பைத் தேடு",
              hi: "प्ले स्टोर खोलकर असली ऐप खोजें"
            },
            variant: "primary",
            isCorrect: true,
            nextScreen: "store_list"
          }
        ],
        spokenPrompt: {
          en: "Where should you get a new banking or UPI app? Pick Play Store or the WhatsApp file.",
          ta: "புது வங்கி அல்லது UPI ஆப் எங்கிருந்து போடணும்? ப்ளே ஸ்டோரா வாட்ஸ்அப் ஃபைலானு தொடுங்க.",
          hi: "नया बैंक या यूपीआई ऐप कहाँ से लेना चाहिए? सही विकल्प चुनें।"
        }
      },
      apk_trap: {
        isSafeFailureScreen: true,
        header: {
          icon: "alert-danger",
          title: { en: "Fake APK Danger!", ta: "போலி APK ஆபத்து!", hi: "नकली APK खतरा!" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "PRACTICE ONLY — NOT INSTALLED", ta: "பயிற்சி மட்டுமே", hi: "केवल अभ्यास" },
          title: {
            en: "WhatsApp .apk Files Bypass Security Checks!",
            ta: "வாட்ஸ்அப் .apk ஃபைல் உங்க OTP-ஐ திருடிடும்!",
            hi: "वॉट्सऐप की .apk फाइल आपका ओटीपी चुरा सकती है!"
          },
          subtitle: {
            en: "Scammers name fake spyware files after banks or schemes. Always delete .apk files and use Google Play Store.",
            ta: "அரசு திட்டம், வங்கி பெயர்ல போலி .apk ஃபைல் அனுப்புவாங்க. எப்பவும் Play Store-ல இருந்து மட்டுமே ஆப் எடுங்க.",
            hi: "ठग बैंक या सरकारी योजना के नाम से नकली .apk फाइल भेजते हैं। हमेशा प्ले स्टोर से ही ऐप लें।"
          },
          tone: "danger"
        },
        elements: [
          {
            id: "store_retry",
            icon: "retry-arrow",
            label: { en: "Try Again & Open Play Store", ta: "மறுபடியும் முயற்சி பண்ணி ப்ளே ஸ்டோரைத் திறங்க", hi: "फिर कोशिश करें और प्ले स्टोर खोलें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "Never install dot A P K files from messages. Tap Try Again and open Play Store.",
          ta: "மெசேஜ்ல வர்ற .apk ஃபைலை எப்பவும் போடாதீங்க. மறுபடியும் முயற்சி பண்ணி ப்ளே ஸ்டோரைத் திறங்க.",
          hi: "मैसेज में आई .apk फाइल कभी न डालें। फिर कोशिश करें और प्ले स्टोर खोलें।"
        }
      },
      store_list: {
        header: {
          icon: "playstore-lookalike",
          title: { en: "Play Store Search (Practice)", ta: "ப்ளே ஸ்டோர் தேடல் (பயிற்சி)", hi: "प्ले स्टोर खोज (अभ्यास)" },
          theme: "light"
        },
        card: {
          icon: "upi-app",
          title: {
            en: "Compare Two Apps Before Tapping Install",
            ta: "இன்ஸ்டால் தொடும் முன் இரண்டையும் ஒப்பிட்டு பாருங்க",
            hi: "इंस्टॉल दबाने से पहले दोनों ऐप की जांच करें"
          },
          subtitle: {
            en: "Check downloads count and user star rating!",
            ta: "எத்தனை பேர் டவுன்லோட் பண்ணிருக்காங்க, எத்தனை ஸ்டார் இருக்குனு பாருங்க!",
            hi: "डाउनलोड की संख्या और स्टार रेटिंग जरूर देखें!"
          },
          tone: "neutral"
        },
        elements: [
          {
            id: "store_pick_fake",
            icon: "alert-danger",
            label: {
              en: "UPI Cash Fast — 100 downloads • 1.8 stars",
              ta: "UPI Cash Fast — 100 டவுன்லோட் • 1.8 ஸ்டார்",
              hi: "UPI Cash Fast — 100 डाउनलोड • 1.8 स्टार"
            },
            variant: "secondary",
            isCorrect: false,
            feedback: {
              en: "Too few downloads and very low 1.8 stars! This looks like a risky copycat app.",
              ta: "மிகக் குறைவான டவுன்லோட் மற்றும் 1.8 ஸ்டார் மட்டும் இருக்கு! இது போலி ஆப்பாக இருக்கலாம்.",
              hi: "बहुत कम डाउनलोड और सिर्फ 1.8 स्टार हैं! यह नकली ऐप हो सकता है।"
            },
            spokenHint: {
              en: "Check downloads and ratings! Choose the official app with millions of downloads and high stars.",
              ta: "டவுன்லோட் எண்ணிக்கையும் ஸ்டாரும் பாருங்க! நிறைய பேர் பயன்படுத்துற ஆப்பைத் தேர்ந்தெடுங்க.",
              hi: "डाउनलोड और रेटिंग देखें! करोड़ों डाउनलोड और अच्छी रेटिंग वाला ऐप चुनें।"
            }
          },
          {
            id: "store_pick_real",
            icon: "check-success",
            label: {
              en: "Official UPI app (Practice) — 50M+ • 4.3 stars",
              ta: "அதிகாரப்பூர்வ UPI செயலி (பயிற்சி) — 50M+ • 4.3 ஸ்டார்",
              hi: "असली यूपीआई ऐप (अभ्यास) — 50M+ • 4.3 स्टार"
            },
            variant: "success",
            isCorrect: true,
            nextScreen: "store_done"
          }
        ],
        spokenPrompt: {
          en: "Look at both search results. Pick the genuine app with millions of downloads and good star ratings.",
          ta: "இரண்டு முடிவுகளையும் பாருங்க. அதிக டவுன்லோடும் நல்ல ஸ்டாரும் உள்ள ஆப்பைத் தொடுங்க.",
          hi: "दोनों विकल्प देखें। ज्यादा डाउनलोड और अच्छी रेटिंग वाला असली ऐप चुनें।"
        }
      },
      store_done: {
        isSuccessScreen: true,
        header: {
          icon: "playstore-lookalike",
          title: { en: "Safe App Chosen!", ta: "பாதுகாப்பான ஆப் தேர்வு!", hi: "सुरक्षित ऐप चुना!" },
          theme: "light"
        },
        card: {
          icon: "check-success",
          title: {
            en: "Well Done! Safe Play Store Install",
            ta: "சபாஷ்! பாதுகாப்பான ஆப்பை சரியா தேர்ந்தெடுத்தீங்க",
            hi: "शाबाश! आपने सुरक्षित ऐप चुनना सीख लिया"
          },
          subtitle: {
            en: "Always avoid WhatsApp .apk files and check download counts & ratings in Play Store.",
            ta: "வாட்ஸ்அப் .apk ஃபைல்களைத் தவிர்த்து, ப்ளே ஸ்டோரில் டவுன்லோட் & ஸ்டாரை எப்பவும் சரிபாருங்க.",
            hi: "वॉट्सऐप की .apk फाइल से बचें और प्ले स्टोर में हमेशा डाउनलोड व रेटिंग चेक करें।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "store_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! You know how to pick safe apps from the Play Store.",
          ta: "சபாஷ்! ப்ளே ஸ்டோரிலிருந்து பாதுகாப்பான ஆப்பை எடுக்கக் கற்றுக்கிட்டீங்க.",
          hi: "शाबाश! आपने प्ले स्टोर से सुरक्षित ऐप चुनना सीख लिया।"
        }
      }
    }
  }
};

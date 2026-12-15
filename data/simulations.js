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
  },

  // 18. SCAN SHOP QR SAFELY (l_pay_2)
  l_pay_2: {
    title: {
      en: "Scan Shop QR Safely",
      ta: "கடை QR கோடை பாதுகாப்பாக ஸ்கேன் செய்",
      hi: "दुकान का क्यूआर (QR) सुरक्षित स्कैन करें"
    },
    subtitle: {
      en: "At Lakshmi Grocery Store (Sample, ₹120 bill). Check the name carefully before paying!",
      ta: "லட்சுமி மளிகை கடை (மாதிரி, ₹120). பணம் அனுப்பும் முன் பெயரைச் சரியாகப் பாருங்கள்!",
      hi: "लक्ष्मी किराना दुकान (अभ्यास, ₹120 बिल)। पैसे भेजने से पहले नाम ध्यान से जांचें!"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "upi-app",
          title: { en: "UPI App (Practice)", ta: "UPI செயலி (பயிற்சி)", hi: "यूपीआई ऐप (अभ्यास)" },
          subtitle: { en: "Lakshmi Grocery: ₹120", ta: "லட்சுமி மளிகை: ₹120", hi: "लक्ष्मी किराना: ₹120" },
          theme: "upi"
        },
        card: {
          icon: "qr-code",
          badge: { en: "STEP 1: SCAN QR", ta: "படி 1: QR ஸ்கேன்", hi: "कदम 1: QR स्कैन" },
          title: {
            en: "How will you pay ₹120 at the counter?",
            ta: "கடையில் ₹120 கொடுக்க எதை அழுத்துவீர்கள்?",
            hi: "दुकान पर ₹120 देने के लिए क्या दबाएंगे?"
          },
          subtitle: {
            en: "Shop board says: 'Lakshmi Grocery Store'.",
            ta: "கடை பலகையில் 'லட்சுமி மளிகை கடை' என்று உள்ளது.",
            hi: "दुकान के बोर्ड पर 'लक्ष्मी किराना स्टोर' लिखा है।"
          },
          tone: "neutral"
        },
        elements: [
          {
            id: "qr_open_scanner",
            icon: "qr-code",
            label: { en: "Scan Shop QR Code", ta: "கடை QR கோடை ஸ்கேன் செய்", hi: "दुकान का QR कोड स्कैन करें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "qr_check_sticker"
          },
          {
            id: "qr_pay_unknown",
            icon: "alert-danger",
            label: { en: "Send to Unchecked Forwarded Number", ta: "பார்க்காமல் தெரியாத எண்ணுக்கு அனுப்பு", hi: "बिना जांचे अनजान नंबर पर भेजें" },
            variant: "secondary",
            isCorrect: false,
            spokenHint: {
              en: "Wait! Always scan the shop's own QR standee and check the name with the shopkeeper first.",
              ta: "பொறுங்க! எப்போதும் கடை QR-ஐ ஸ்கேன் செய்து கடைக்காரரிடம் பெயரைக் கேட்டு உறுதிப்படுத்துங்கள்.", // REVIEW-TA
              hi: "रुकिए! हमेशा दुकान का असली QR स्कैन करके दुकानदार से नाम जरूर पूछें।" // REVIEW-HI
            }
          }
        ],
        spokenPrompt: {
          en: "Tap Scan Shop QR Code to pay 120 rupees at Lakshmi Grocery.",
          ta: "லட்சுமி மளிகை கடையில் ₹120 கொடுக்க 'கடை QR கோடை ஸ்கேன் செய்' என்பதைத் தொடவும்.",
          hi: "लक्ष्मी किराना पर ₹120 देने के लिए 'दुकान का QR कोड स्कैन करें' दबाएं।"
        }
      },
      qr_check_sticker: {
        header: {
          icon: "qr-code",
          title: { en: "Check Name Shown!", ta: "காட்டும் பெயரைப் பாருங்க!", hi: "स्क्रीन का नाम देखें!" },
          subtitle: { en: "Compare with shopkeeper", ta: "கடைக்காரரிடம் கேளுங்கள்", hi: "दुकानदार से पूछकर मिलाएं" },
          theme: "upi"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "NAME MISMATCH WARNING", ta: "பெயர் மாறுபாடு எச்சரிக்கை", hi: "नाम अलग दिख रहा है!" },
          title: {
            en: "Scanned QR shows: 'unknown99@upi'",
            ta: "ஸ்கேன் செய்த பெயர்: 'unknown99@upi'",
            hi: "स्कैन करने पर नाम आया: 'unknown99@upi'"
          },
          subtitle: {
            en: "Someone pasted a sticker over the shop's QR board! Shopkeeper's name is Lakshmi.",
            ta: "யாரோ கடை QR மீது வேறு ஸ்டிக்கர் ஒட்டியிருக்கிறார்கள்! கடை பெயர் லட்சுமி.",
            hi: "किसी ने दुकान के बोर्ड पर नकली स्टिकर चिपका दिया है! दुकान का नाम लक्ष्मी है।"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "qr_pay_mismatch",
            icon: "upi-app",
            label: { en: "Ignore Name & Pay 'unknown99@upi'", ta: "பெயரைப் பார்க்காமல் 'unknown99'-க்கு அனுப்பு", hi: "नाम छोड़ो, 'unknown99' को पैसे भेजें" },
            variant: "danger",
            isCorrect: false,
            nextScreen: "qr_swap_trap"
          },
          {
            id: "qr_ask_shopkeeper",
            icon: "shop-store",
            label: { en: "Ask Shopkeeper & Scan Real Counter Standee", ta: "கடைக்காரரிடம் கேட்டு நிஜ QR-ஐ ஸ்கேன் செய்", hi: "दुकानदार से पूछें और असली स्टैंड वाला QR स्कैन करें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "verify_amount"
          }
        ],
        spokenPrompt: {
          en: "Look! The scanned name says unknown99 instead of Lakshmi Grocery. Never pay without asking the shopkeeper.",
          ta: "பாருங்க! லட்சுமி கடைக்குப் பதில் unknown99 எனக் காட்டுகிறது. கடைக்காரரிடம் கேட்காமல் அனுப்பாதீர்கள்.",
          hi: "देखिए! लक्ष्मी किराना की जगह unknown99 दिख रहा है। दुकानदार से पूछे बिना पैसे न भेजें।"
        }
      },
      qr_swap_trap: {
        header: {
          icon: "alert-danger",
          title: { en: "Practice Only — QR Sticker Scam!", ta: "பயிற்சி மட்டுமே — போலி QR மோசடி!", hi: "अभ्यास — नकली QR स्टिकर धोखा!" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "SAFE FAILURE DEMO", ta: "பாதுகாப்பு பாடம்", hi: "सुरक्षा सीख" },
          title: {
            en: "Money went to the fraudster's account!",
            ta: "பணம் ஏமாற்றுக்காரர் கணக்குக்குப் போய்விட்டது!",
            hi: "रुपये दुकानदार की जगह ठग के खाते में चले गए!"
          },
          subtitle: {
            en: "In real life, scammers paste their QR sticker on shop boards. Always read the name aloud to the shopkeeper before entering your PIN!",
            ta: "நிஜத்தில் கடை QR மீது கள்ள ஸ்டிக்கர் ஒட்டி ஏமாற்றுவார்கள். பின் போடும் முன் கடைக்காரரிடம் பெயரைச் சொல்லிக் கேளுங்கள்!", // REVIEW-TA
            hi: "असली जीवन में ठग दुकान के बोर्ड पर अपना QR चिपका देते हैं। पिन डालने से पहले हमेशा नाम बोलकर दुकानदार से पक्का करें!" // REVIEW-HI
          },
          tone: "danger"
        },
        elements: [
          {
            id: "qr_retry_btn",
            icon: "retry-arrow",
            label: { en: "Try Again Safely", ta: "மீண்டும் பாதுகாப்பாக முயற்சி செய்", hi: "फिर से सुरक्षित कोशिश करें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "qr_check_sticker"
          }
        ],
        spokenPrompt: {
          en: "Safe failure practice! Always verify the shop name aloud before typing your PIN.",
          ta: "இது பயிற்சி மட்டுமே! எப்போதும் கடை பெயரைச் சொல்லி உறுதிப்படுத்திய பிறகே பின் போடுங்கள்.",
          hi: "यह अभ्यास है! पिन डालने से पहले हमेशा दुकानदार से नाम बोलकर पक्का करें।"
        }
      },
      verify_amount: {
        header: {
          icon: "check-success",
          title: { en: "Verified: Lakshmi Grocery", ta: "சரிபார்க்கப்பட்டது: லட்சுமி மளிகை", hi: "नाम पक्का: लक्ष्मी किराना" },
          theme: "upi"
        },
        card: {
          icon: "shop-store",
          badge: { en: "NAME MATCHES SHOP!", ta: "பெயர் சரியாக உள்ளது!", hi: "नाम बिल्कुल सही है!" },
          title: {
            en: "Lakshmi Grocery Store (lakshmi@upi)",
            ta: "லட்சுமி மளிகை கடை (lakshmi@upi)",
            hi: "लक्ष्मी किराना स्टोर (lakshmi@upi)"
          },
          highlightText: { en: "Bill: ₹120", ta: "பில்: ₹120", hi: "बिल: ₹120" },
          subtitle: {
            en: "Check the rupee amount carefully before tapping Pay.",
            ta: "பணம் செலுத்தும் முன் தொகையைச் சரியாகப் பாருங்கள்.",
            hi: "पे करने से पहले रुपये की रकम ध्यान से देख लें।"
          },
          tone: "safe"
        },
        elements: [
          {
            id: "qr_wrong_amt",
            icon: "alert-danger",
            label: { en: "Pay ₹1,200 (Extra Zero Typed)", ta: "₹1,200 அனுப்பு (ஒரு பூஜ்ஜியம் அதிகம்)", hi: "₹1,200 भेजें (एक जीरो ज्यादा)" },
            variant: "secondary",
            isCorrect: false,
            spokenHint: {
              en: "Careful! That has an extra zero — ₹1,200 instead of ₹120. Always double check the digits!",
              ta: "கவனம்! அதில் ₹120-க்கு பதில் ₹1,200 என்று ஒரு பூஜ்ஜியம் அதிகம் உள்ளது. தொகையைச் சரியாகப் பாருங்கள்!",
              hi: "सावधान! इसमें ₹120 की जगह ₹1,200 लिखा है। हमेशा शून्य (0) गिनकर जांचें!"
            }
          },
          {
            id: "qr_amt_120",
            icon: "upi-app",
            label: { en: "Enter ₹120 & Go to Practice PIN", ta: "₹120 போட்டு பயிற்சி பின் திரைக்குச் செல்", hi: "₹120 डालकर अभ्यास पिन पर जाएं" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "pin_step"
          }
        ],
        spokenPrompt: {
          en: "Lakshmi Grocery matches! Now tap Enter 120 rupees.",
          ta: "லட்சுமி மளிகை பெயர் சரியாக உள்ளது! இப்போது ₹120 என்பதைத் தொடவும்.",
          hi: "लक्ष्मी किराना नाम सही है! अब ₹120 चुनकर आगे बढ़ें।"
        }
      },
      pin_step: {
        header: {
          icon: "lock-pin",
          title: { en: "Practice PIN (Fictional)", ta: "பயிற்சி பின் (மாதிரி)", hi: "अभ्यास पिन (काल्पनिक)" },
          subtitle: { en: "Paying ₹120 — Sample Only", ta: "₹120 செலுத்த — பயிற்சி மட்டும்", hi: "₹120 भुगतान — केवल अभ्यास" },
          theme: "upi"
        },
        widget: {
          type: "pin_pad",
          expectedLength: 4,
          prompt: {
            en: "Enter any 4 sample digits (NEVER your real PIN)",
            ta: "மாதிரி 4 எண்கள் அழுத்தவும் (நிஜ பின் வேண்டாம்)",
            hi: "कोई 4 नकली अंक दबाएं (अपना असली पिन न डालें)"
          },
          warning: {
            en: "Practice screen only — ₹0 real money moves.",
            ta: "பயிற்சி மட்டுமே — நிஜப் பணம் போகாது.",
            hi: "केवल अभ्यास — कोई असली पैसा नहीं कटेगा।"
          },
          incompleteHint: {
            en: "Tap any 4 digits first, then tap Confirm.",
            ta: "முதலில் 4 எண்கள் அழுத்திவிட்டு 'உறுதி செய்' தொடவும்.",
            hi: "पहले 4 अंक दबाएं, फिर 'पक्का करें' दबाएं।"
          },
          confirmLabel: {
            en: "Confirm Practice Pay",
            ta: "பயிற்சி கட்டணம் உறுதி செய்",
            hi: "अभ्यास भुगतान पक्का करें"
          },
          nextScreen: "success"
        },
        spokenPrompt: {
          en: "Tap any 4 practice digits, never your real PIN, then confirm.",
          ta: "பயிற்சிக்காக ஏதேனும் 4 எண்களை அழுத்துங்கள், நிஜ பின் வேண்டாம்.",
          hi: "अभ्यास के लिए कोई 4 नकली अंक दबाएं, असली पिन कभी न डालें।"
        }
      },
      success: {
        isSuccessScreen: true,
        header: {
          icon: "check-success",
          title: { en: "QR Payment Complete (Practice)", ta: "QR கட்டணம் வெற்றி (பயிற்சி)", hi: "QR भुगतान सफल (अभ्यास)" },
          theme: "upi"
        },
        card: {
          icon: "check-success",
          title: { en: "₹120 Paid to Lakshmi Grocery!", ta: "லட்சுமி மளிகைக்கு ₹120 செலுத்தப்பட்டது!", hi: "लक्ष्मी किराना को ₹120 का भुगतान सफल!" },
          subtitle: {
            en: "Well done! You checked the shopkeeper's real standee, confirmed the name and ₹120 amount before paying.",
            ta: "சபாஷ்! கடை பெயர் மற்றும் ₹120 தொகையை உறுதி செய்த பிறகே பணம் அனுப்பினீர்கள்.",
            hi: "बहुत बढ़िया! आपने दुकानदार का असली नाम और ₹120 रकम जांचकर ही पेमेंट किया।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "qr_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! Always verify the shop name and rupee amount on every QR payment.",
          ta: "சபாஷ்! ஒவ்வொரு QR கட்டணத்திலும் கடை பெயரையும் தொகையையும் சரிபாருங்கள்.",
          hi: "शाबाश! हर QR भुगतान में दुकानदार का नाम और रकम जरूर जांचें।"
        }
      }
    }
  },

  // 19. CHECK BANK BALANCE SAFELY (l_pay_5)
  l_pay_5: {
    title: {
      en: "Checking Bank Balance Safely",
      ta: "வங்கி இருப்பை பாதுகாப்பாகப் பார்த்தல்",
      hi: "बैंक बैलेंस सुरक्षित चेक करना"
    },
    subtitle: {
      en: "Check your account balance at home without asking strangers.",
      ta: "யாரிடமும் கேட்காமல் வீட்டிலிருந்தே உங்கள் வங்கி இருப்பைப் பாருங்கள்.",
      hi: "किसी अनजान की मदद लिए बिना घर बैठे अपना बैंक बैलेंस देखें।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "upi-app",
          title: { en: "UPI Home (Practice)", ta: "UPI முகப்பு (பயிற்சி)", hi: "यूपीआई होम (अभ्यास)" },
          subtitle: { en: "Check Balance Safely", ta: "பாதுகாப்பாக இருப்பு சரிபார்", hi: "सुरक्षित बैलेंस जांच" },
          theme: "upi"
        },
        card: {
          icon: "bank-passbook",
          badge: { en: "AT TEA STALL SCENARIO", ta: "வெளியிட சூழல்", hi: "बाहर का अभ्यास" },
          title: {
            en: "You want to know how much money is in your bank.",
            ta: "உங்கள் வங்கியில் எவ்வளவு பணம் இருக்கிறது என்று பார்க்க வேண்டும்.",
            hi: "आपको देखना है कि आपके बैंक खाते में कितने रुपये हैं।"
          },
          subtitle: {
            en: "What should you do?",
            ta: "நீங்கள் என்ன செய்வீர்கள்?",
            hi: "आप क्या करेंगे?"
          },
          tone: "neutral"
        },
        elements: [
          {
            id: "bal_stranger_trap",
            icon: "alert-danger",
            label: { en: "Ask a Stranger at Tea Shop & Tell PIN", ta: "டீக்கடை நபரிடம் போனைக் கொடுத்து பின் சொல்", hi: "चाय की दुकान पर अनजान को फोन और पिन दें" },
            variant: "danger",
            isCorrect: false,
            nextScreen: "stranger_trap"
          },
          {
            id: "bal_check_self",
            icon: "bank-passbook",
            label: { en: "Tap 'Check Balance' Myself", ta: "நானே 'Check Balance' அழுத்திப் பார்", hi: "खुद 'चेक बैलेंस' दबाकर देखें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "pick_bank"
          }
        ],
        spokenPrompt: {
          en: "Never hand your unlocked phone or tell your PIN to a stranger. Tap Check Balance yourself.",
          ta: "தெரியாத நபரிடம் போனையோ பின்னையோ கொடுக்காதீர்கள். நீங்களே Check Balance தொடவும்.",
          hi: "किसी अनजान को अपना फोन या पिन न बताएं। खुद 'चेक बैलेंस' दबाएं।"
        }
      },
      stranger_trap: {
        header: {
          icon: "alert-danger",
          title: { en: "Practice Only — PIN Shared Risk!", ta: "பயிற்சி மட்டுமே — பின் பகிர்ந்த ஆபத்து!", hi: "अभ्यास — पिन बताने का खतरा!" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "SAFE FAILURE DEMO", ta: "பாதுகாப்பு பாடம்", hi: "सुरक्षा सीख" },
          title: {
            en: "A stranger who knows your PIN can transfer your money!",
            ta: "பின் தெரிந்தால் அந்நியர் உங்கள் பணத்தை எடுத்துவிடலாம்!",
            hi: "पिन जानने वाला अनजान व्यक्ति आपके खाते से पैसे निकाल सकता है!"
          },
          subtitle: {
            en: "Checking balance uses the exact same UPI PIN that sends money! Only ask trusted family at home if you need help.",
            ta: "இருப்பு பார்க்கும் அதே பின் தான் பணம் அனுப்பவும் பயன்படும்! உதவி தேவைப்பட்டால் வீட்டில் உள்ளவர்களிடம் மட்டும் கேளுங்கள்.", // REVIEW-TA
            hi: "बैलेंस देखने और पैसे भेजने का पिन एक ही होता है! मदद चाहिए तो सिर्फ घर के भरोसेमंद व्यक्ति से लें।" // REVIEW-HI
          },
          tone: "danger"
        },
        elements: [
          {
            id: "bal_retry",
            icon: "retry-arrow",
            label: { en: "Go Back & Check Balance Myself", ta: "திரும்பிச் சென்று நானே பார்க்கிறேன்", hi: "वापस जाकर खुद बैलेंस देखें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "Checking balance uses the same PIN that sends money. Never share it with a stranger.",
          ta: "பணம் அனுப்பும் அதே பின் தான் இதுவும். அந்நியரிடம் சொல்லவே கூடாது.",
          hi: "बैलेंस और पेमेंट का पिन एक ही होता है। इसे किसी अनजान को कभी न बताएं।"
        }
      },
      pick_bank: {
        header: {
          icon: "bank-passbook",
          title: { en: "Select Your Bank", ta: "வங்கியைத் தேர்ந்தெடு", hi: "अपना बैंक चुनें" },
          theme: "upi"
        },
        card: {
          icon: "bank-passbook",
          badge: { en: "STEP 2: CHOOSE ACCOUNT", ta: "படி 2: வங்கிக் கணக்கு", hi: "कदम 2: खाता चुनें" },
          title: {
            en: "Which option shows your real bank balance?",
            ta: "உங்கள் நிஜ வங்கி இருப்பைப் பார்க்க எதைத் தொடுவீர்கள்?",
            hi: "अपना असली बैंक बैलेंस देखने के लिए क्या चुनेंगे?"
          },
          subtitle: {
            en: "Sample Account: Grama Model Bank (**4321)",
            ta: "மாதிரி கணக்கு: கிராம மாதிரி வங்கி (**4321)",
            hi: "अभ्यास खाता: ग्राम मॉडल बैंक (**4321)"
          },
          tone: "neutral"
        },
        elements: [
          {
            id: "bal_fake_link",
            icon: "lottery-gift",
            label: { en: "Banner: 'Click to Double Your Balance Free'", ta: "விளம்பரம்: 'இருப்பை இரட்டிப்பாக்க கிளிக் செய்'", hi: "बैनर: 'बैलेंस दोगुना करने के लिए क्लिक करें'" },
            variant: "secondary",
            isCorrect: false,
            spokenHint: {
              en: "That ad banner is a trap! Always tap your own linked bank account, never promotional banners.",
              ta: "அது ஏமாற்று விளம்பரம்! உங்கள் சொந்த வங்கிக் கணக்கை மட்டும் தொடவும்.",
              hi: "यह लालच वाला झूठा बैनर है! हमेशा अपने बैंक के नाम पर ही दबाएं।"
            }
          },
          {
            id: "bal_pick_real_bank",
            icon: "bank-passbook",
            label: { en: "Grama Model Bank (**4321)", ta: "கிராம மாதிரி வங்கி (**4321)", hi: "ग्राम मॉडल बैंक (**4321)" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "pin_step"
          }
        ],
        spokenPrompt: {
          en: "Tap your Grama Model Bank account to check balance.",
          ta: "உங்கள் கிராம மாதிரி வங்கிக் கணக்கைத் தொடவும்.",
          hi: "अपना ग्राम मॉडल बैंक खाता चुनें।"
        }
      },
      pin_step: {
        header: {
          icon: "lock-pin",
          title: { en: "Practice PIN (Fictional)", ta: "பயிற்சி பின் (மாதிரி)", hi: "अभ्यास पिन (काल्पनिक)" },
          theme: "upi"
        },
        widget: {
          type: "pin_pad",
          expectedLength: 4,
          prompt: {
            en: "Tap any 4 sample digits (DO NOT enter your real PIN)",
            ta: "மாதிரி 4 எண்கள் அழுத்தவும் (நிஜ பின் போடாதீங்க)",
            hi: "कोई 4 नकली अंक दबाएं (अपना असली पिन न डालें)"
          },
          warning: {
            en: "Only your bank checks your real PIN on a real phone.",
            ta: "பயிற்சி மட்டுமே — நிஜ போனில் பின்னை மறைத்துப் போடுங்கள்.",
            hi: "केवल अभ्यास — असली फोन पर पिन छिपाकर डालें।"
          },
          incompleteHint: {
            en: "Tap 4 sample numbers, then tap Check Balance.",
            ta: "4 எண்கள் அழுத்திவிட்டு 'இருப்பு பார்' தொடவும்.",
            hi: "पहले 4 अंक दबाएं, फिर 'बैलेंस देखें' दबाएं।"
          },
          confirmLabel: {
            en: "View Practice Balance",
            ta: "மாதிரி இருப்பைப் பார்",
            hi: "अभ्यास बैलेंस देखें"
          },
          nextScreen: "balance_shown"
        },
        spokenPrompt: {
          en: "Enter any 4 sample digits, never your real PIN, to see the practice balance.",
          ta: "பயிற்சிக்காக ஏதேனும் 4 எண்கள் போடுங்கள், நிஜ பின் வேண்டாம்.",
          hi: "अभ्यास के लिए कोई 4 नकली अंक डालें, असली पिन न डालें।"
        }
      },
      balance_shown: {
        isSuccessScreen: true,
        header: {
          icon: "bank-passbook",
          title: { en: "Bank Balance (Practice)", ta: "வங்கி இருப்பு (பயிற்சி)", hi: "बैंक बैलेंस (अभ्यास)" },
          theme: "upi"
        },
        card: {
          icon: "check-success",
          badge: { en: "GRAMA MODEL BANK **4321", ta: "கிராம மாதிரி வங்கி **4321", hi: "ग्राम मॉडल बैंक **4321" },
          title: { en: "Available Practice Balance", ta: "உங்கள் கணக்கு இருப்பு (மாதிரி)", hi: "खाते में शेष राशि (अभ्यास)" },
          highlightText: { en: "₹14,850.00", ta: "₹14,850.00", hi: "₹14,850.00" },
          subtitle: {
            en: "Checking balance is free and takes 5 seconds. Close the screen when done!",
            ta: "இருப்பு பார்ப்பது இலவசம். பார்த்ததும் திரையை மூடிவிடுங்கள்!",
            hi: "बैलेंस देखना बिल्कुल मुफ्त है। देखने के बाद स्क्रीन बंद कर दें!"
          },
          tone: "success"
        },
        elements: [
          {
            id: "bal_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Great job! You checked your sample bank balance safely without asking any stranger.",
          ta: "சபாஷ்! யாரிடமும் கேட்காமல் பாதுகாப்பாக வங்கி இருப்பைப் பார்க்கக் கற்றுக்கிட்டீங்க.",
          hi: "शाबाश! आपने बिना किसी अनजान की मदद के सुरक्षित तरीके से बैलेंस देखना सीख लिया।"
        }
      }
    }
  },

  // 20. DIGITAL KHATA LEDGER (l_biz_2)
  l_biz_2: {
    title: {
      en: "Digital Daily Khata Ledger",
      ta: "டிஜிட்டல் கடை கடன் கணக்கு (காதா)",
      hi: "डिजिटल खाता बही (उधार-जमा हिसाब)"
    },
    subtitle: {
      en: "Practice recording shop credit safely using fictional names and amounts.",
      ta: "மாதிரி வாடிக்கையாளர் பெயரில் கடைக் கடன் கணக்கை எழுதிப் பழகுங்கள்.",
      hi: "काल्पनिक ग्राहक के नाम पर दुकान का उधार-जमा लिखने का अभ्यास करें।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "khata-lookalike",
          title: { en: "Digital Khata (Practice)", ta: "டிஜிட்டல் கணக்கு (பயிற்சி)", hi: "डिजिटल खाता (अभ्यास)" },
          subtitle: { en: "Fictional Shop Ledger", ta: "மாதிரி கடை நோட்டு", hi: "काल्पनिक दुकान बही" },
          theme: "dark"
        },
        card: {
          icon: "shop-store",
          badge: { en: "FICTIONAL SAMPLE CUSTOMER", ta: "மாதிரி வாடிக்கையாளர்", hi: "काल्पनिक ग्राहक" },
          title: {
            en: "Ramesh Babu (Sample) buys ₹350 rice on credit today",
            ta: "ரமேஷ் பாபு (மாதிரி) ₹350 அரிசி கடனுக்கு வாங்குகிறார்",
            hi: "रमेश बाबू (अभ्यास नाम) आज ₹350 का राशन उधार लेते हैं"
          },
          subtitle: {
            en: "Sample Phone: +91 90000 00001. How do you start?",
            ta: "மாதிரி எண்: +91 90000 00001. முதலில் என்ன செய்வீர்கள்?",
            hi: "नकली नंबर: +91 90000 00001। आप शुरुआत कैसे करेंगे?"
          },
          tone: "neutral"
        },
        elements: [
          {
            id: "khata_add_cust",
            icon: "contacts",
            label: { en: "1. Add Customer: Ramesh Babu (+91 90000 00001)", ta: "1. பெயர் சேர்: ரமேஷ் பாபு (மாதிரி எண்)", hi: "1. ग्राहक जोड़ें: रमेश बाबू (नकली नंबर)" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "entry_type"
          },
          {
            id: "khata_skip_write",
            icon: "alert-danger",
            label: { en: "Don't Write Anywhere — Just Remember", ta: "எங்கும் எழுதாமல் மனதில் வைத்துக் கொள்", hi: "कहीं न लिखें — बस याद रखें" },
            variant: "secondary",
            isCorrect: false,
            spokenHint: {
              en: "In a busy shop, it is easy to forget amounts. Adding the customer keeps both shopkeeper and buyer clear.",
              ta: "கடையில் வேலை நிறைய இருக்கும்போது மறந்துபோகலாம். கணக்கில் எழுதினால் தகராறு வராது.", // REVIEW-TA
              hi: "दुकान के काम में हिसाब भूल सकता है। नाम और नंबर से हिसाब लिखना सुरक्षित रहता है।" // REVIEW-HI
            }
          }
        ],
        spokenPrompt: {
          en: "First, tap Add Customer Ramesh Babu to open a sample credit entry.",
          ta: "முதலில் மாதிரி வாடிக்கையாளர் ரமேஷ் பாபு பெயரைச் சேர்க்கவும்.",
          hi: "सबसे पहले काल्पनिक ग्राहक रमेश बाबू का नाम जोड़ें।"
        }
      },
      entry_type: {
        header: {
          icon: "khata-lookalike",
          title: { en: "Record ₹350 Credit", ta: "₹350 கடன் பதிவு", hi: "₹350 उधार दर्ज करें" },
          theme: "dark"
        },
        card: {
          icon: "calculator-app",
          badge: { en: "RAMESH BABU (SAMPLE)", ta: "ரமேஷ் பாபு (மாதிரி)", hi: "रमेश बाबू (अभ्यास)" },
          title: {
            en: "You gave ₹350 rice on credit (cash NOT paid yet).",
            ta: "நீங்கள் ₹350 அரிசி கடனாகக் கொடுத்தீர்கள் (பணம் இன்னும் வரவில்லை).",
            hi: "आपने ₹350 का सामान उधार दिया (अभी पैसे नहीं मिले हैं)।"
          },
          highlightText: { en: "₹350", ta: "₹350", hi: "₹350" },
          subtitle: {
            en: "Which button records credit owed to you?",
            ta: "கடன் தர வேண்டியதை எந்தப் பட்டனில் எழுதுவீர்கள்?",
            hi: "उधार चढ़ाने के लिए कौन-सा बटन दबाएंगे?"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "khata_got_green",
            icon: "check-success",
            label: { en: "You Got ₹350 (Green — Cash Received)", ta: "பெற்றீர்கள் ₹350 (பச்சை — பணம் வந்தது)", hi: "आपको मिले ₹350 (हरा — नकद मिला)" },
            variant: "success",
            isCorrect: false,
            spokenHint: {
              en: "Not green yet! Green is only when the customer pays cash back. You gave goods on credit, so tap Red 'You Gave'.",
              ta: "பச்சை இல்லை! பணம் திருப்பி வந்தால் தான் பச்சை. இப்போது பொருள் கடனாகத் தந்ததால் சிவப்பு 'கொடுத்தீர்கள்' அழுத்துங்க.",
              hi: "अभी हरा नहीं! हरा तब दबाते हैं जब ग्राहक पैसे चुकाए। अभी उधार दिया है, इसलिए लाल 'दिया' दबाएं।"
            }
          },
          {
            id: "khata_gave_red",
            icon: "khata-lookalike",
            label: { en: "You Gave ₹350 (Red — Credit Owed)", ta: "கொடுத்தீர்கள் ₹350 (சிவப்பு — கடன் பாக்கி)", hi: "आपने दिए ₹350 (लाल — उधार बाकी)" },
            variant: "danger",
            isCorrect: true,
            nextScreen: "settle_payment"
          }
        ],
        spokenPrompt: {
          en: "Since you gave 350 rupees goods on credit, tap Red You Gave.",
          ta: "பொருள் கடனாகக் கொடுத்ததால் சிவப்பு 'கொடுத்தீர்கள் ₹350' என்பதைத் தொடவும்.",
          hi: "सामान उधार दिया है, इसलिए लाल 'आपने दिए ₹350' दबाएं।"
        }
      },
      settle_payment: {
        header: {
          icon: "khata-lookalike",
          title: { en: "Credit Balance: ₹350 Due", ta: "பாக்கி: ₹350 வர வேண்டியது", hi: "बाकी उधार: ₹350" },
          theme: "dark"
        },
        card: {
          icon: "messages-sms",
          badge: { en: "NEXT DAY — CUSTOMER RETURNS", ta: "மறுநாள் — பணம் தருகிறார்", hi: "अगले दिन — हिसाब चुकता" },
          title: {
            en: "Ramesh Babu brings ₹350 cash to clear his due!",
            ta: "ரமேஷ் பாபு ₹350 கடன் பாக்கியைத் திருப்பித் தருகிறார்!",
            hi: "रमेश बाबू ₹350 उधार चुकाने आए हैं!"
          },
          subtitle: {
            en: "Tap Green 'You Got ₹350' so the khata updates to ₹0 and keeps a clear receipt.",
            ta: "பச்சை 'பெற்றீர்கள் ₹350' அழுத்தினால் பாக்கி ₹0 ஆகி ரசீதும் போகும்.",
            hi: "हरा 'आपको मिले ₹350' दबाएं ताकि बाकी ₹0 हो जाए।"
          },
          tone: "safe"
        },
        elements: [
          {
            id: "khata_receive_green",
            icon: "check-success",
            label: { en: "Tap 'You Got ₹350' (Green — Settled!)", ta: "'பெற்றீர்கள் ₹350' (பச்சை — கடன் முடிந்தது)", hi: "'आपको मिले ₹350' दबाएं (हरा — हिसाब साफ)" },
            variant: "success",
            isCorrect: true,
            nextScreen: "khata_done"
          }
        ],
        spokenPrompt: {
          en: "When the customer pays back 350 rupees, tap Green You Got.",
          ta: "வாடிக்கையாளர் பணம் திருப்பித் தந்ததும் பச்சை 'பெற்றீர்கள்' அழுத்துங்கள்.",
          hi: "जब ग्राहक पैसे वापस दे दे, तो हरा 'आपको मिले' दबाएं।"
        }
      },
      khata_done: {
        isSuccessScreen: true,
        header: {
          icon: "check-success",
          title: { en: "Balance Settled: ₹0", ta: "கணக்கு நேர்: ₹0", hi: "हिसाब पूरा: ₹0 बाकी" },
          theme: "dark"
        },
        card: {
          icon: "check-success",
          title: { en: "Digital Khata Updated!", ta: "டிஜிட்டல் கணக்குப் புத்தகம் பதிவு வெற்றி!", hi: "डिजिटल खाता बही अपडेट हो गई!" },
          subtitle: {
            en: "Red = Credit Given, Green = Payment Received. Your daily ledger stays clear and automatic!",
            ta: "சிவப்பு = கடன் கொடுத்தது, பச்சை = பணம் பெற்றது. இனி கணக்கு தப்பாது!",
            hi: "लाल = उधार दिया, हरा = पैसा मिला। अब दुकान का हिसाब हमेशा साफ रहेगा!"
          },
          tone: "success"
        },
        elements: [
          {
            id: "khata_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! You practiced recording credit given and payment received in a digital khata.",
          ta: "சபாஷ்! டிஜிட்டல் காதா புத்தகத்தில் கடன் எழுதி வரவு வைக்கக் கற்றுக்கிட்டீங்க.",
          hi: "शाबाश! आपने डिजिटल खाता बही में उधार और जमा लिखना सीख लिया।"
        }
      }
    }
  },

  // 21. SPOT FAKE PAYMENT SCREENSHOT (l_biz_5)
  l_biz_5: {
    title: {
      en: "Spotting Fake Payment Screenshots",
      ta: "போலி கட்டண ஸ்கிரீன்ஷாட் மோசடியை தடு",
      hi: "नकली पेमेंट स्क्रीनशॉट पहचानें"
    },
    subtitle: {
      en: "Always check your OWN bank/UPI app or soundbox — never trust the buyer's phone screen!",
      ta: "வாங்குபவரின் போனை நம்பாதீர்கள் — உங்கள் சொந்த வங்கி ஆப் அல்லது சவுண்ட்பாக்ஸை பாருங்கள்!",
      hi: "ग्राहक के फोन पर नहीं, अपने खुद के बैंक/यूपीआई ऐप या साउंडबॉक्स पर भरोसा करें!"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "shop-store",
          title: { en: "Shop Counter (Practice)", ta: "கடை கவுண்டர் (பயிற்சி)", hi: "दुकान काउंटर (अभ्यास)" },
          subtitle: { en: "Bill: ₹850 Groceries", ta: "பில்: ₹850 மளிகை", hi: "बिल: ₹850 का सामान" },
          theme: "upi"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "BUYER SHOWS SCREENSHOT", ta: "வாங்குபவர் ஸ்கிரீன்ஷாட் காட்டுகிறார்", hi: "ग्राहक स्क्रीनशॉट दिखाता है" },
          title: {
            en: "Buyer's phone shows green tick '₹850 Paid' & says: 'Net slow, money comes in 2 hours!'",
            ta: "வாங்குபவர் '₹850 Paid' படம் காட்டி: 'நெட் ஸ்லோ, 2 மணி நேரத்தில் வரும், பொருளைக் கொடுங்க!' என்கிறார்.",
            hi: "ग्राहक अपने फोन पर '₹850 Paid' की फोटो दिखाकर कहता है: 'नेट धीमा है, 2 घंटे में आएगा, सामान दे दो!'"
          },
          subtitle: {
            en: "Your Soundbox is silent and no Bank SMS arrived. What will you do?",
            ta: "உங்கள் சவுண்ட்பாக்ஸ் பேசவில்லை, வங்கி SMS-ம் வரவில்லை. என்ன செய்வீர்கள்?",
            hi: "आपका साउंडबॉक्स नहीं बोला और बैंक SMS भी नहीं आया। आप क्या करेंगे?"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "biz_trust_screen",
            icon: "alert-danger",
            label: { en: "Trust Buyer's Screenshot & Give ₹850 Goods", ta: "படத்தை நம்பி ₹850 பொருளைக் கொடு", hi: "ग्राहक की फोटो मानकर ₹850 का सामान दे दें" },
            variant: "danger",
            isCorrect: false,
            nextScreen: "screenshot_trap"
          },
          {
            id: "biz_wait_2hrs",
            icon: "shop-store",
            label: { en: "Let Buyer Go Now & Wait 2 Hours", ta: "அவரை அனுப்பிவிட்டு 2 மணி நேரம் காத்திரு", hi: "ग्राहक को जाने दें और 2 घंटे इंतजार करें" },
            variant: "secondary",
            isCorrect: false,
            spokenHint: {
              en: "Hold on! Fake prank apps show a green tick, and money never arrives later. Always check YOUR own UPI/bank app before handing over goods!",
              ta: "நில்லுங்க! போலி ஆப்பில் பச்சை டிக் காட்டுவாங்க, 2 மணி நேரம் கழித்தும் பணம் வராது. உங்கள் சொந்த வங்கி ஆப்பை உடனே பாருங்க!", // REVIEW-TA
              hi: "रुकिए! नकली ऐप पर हरा निशान दिख जाता है और पैसा कभी नहीं आता। सामान देने से पहले खुद अपना बैंक/यूपीआई ऐप देखें!" // REVIEW-HI
            }
          },
          {
            id: "biz_check_own",
            icon: "bank-passbook",
            label: { en: "Open MY Own Bank / UPI App & Check Soundbox", ta: "என் சொந்த வங்கி / UPI ஆப் & சவுண்ட்பாக்ஸ் பார்", hi: "खुद अपना बैंक / UPI ऐप और साउंडबॉक्स देखें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "verify_own_phone"
          }
        ],
        spokenPrompt: {
          en: "Never trust the buyer's screenshot or 'wait 2 hours' excuse. Check your own bank or UPI app and soundbox.",
          ta: "வாங்குபவரின் ஸ்கிரீன்ஷாட்டை நம்பாதீர்கள். உங்கள் சொந்த வங்கி ஆப் மற்றும் சவுண்ட்பாக்ஸைச் சரிபாருங்கள்.",
          hi: "ग्राहक के स्क्रीनशॉट या '2 घंटे' वाले बहाने पर भरोसा न करें। खुद अपना बैंक ऐप और साउंडबॉक्स जांचें।"
        }
      },
      screenshot_trap: {
        header: {
          icon: "alert-danger",
          title: { en: "Practice Only — ₹850 Shop Loss!", ta: "பயிற்சி மட்டுமே — ₹850 நஷ்டம்!", hi: "अभ्यास — ₹850 का नुकसान!" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "SAFE FAILURE DEMO", ta: "பாதுகாப்பு பாடம்", hi: "सुरक्षा सीख" },
          title: {
            en: "That green tick was a spoofed fake screenshot!",
            ta: "அந்த பச்சை டிக் ஒரு போலி ஸ்கிரீன்ஷாட்!",
            hi: "वह हरा निशान एक नकली (फर्जी) स्क्रीनशॉट था!"
          },
          subtitle: {
            en: "Fraudsters use prank payment apps or edited screenshots. Until YOUR own bank SMS, YOUR UPI app history, or YOUR shop Soundbox confirms it, do NOT hand over goods!",
            ta: "ஏமாற்றுக்காரர்கள் போலி ஆப் மூலம் பழைய அல்லது திருத்திய படத்தைக் காட்டுவார்கள். உங்கள் சொந்த வங்கி SMS, ஆப் அல்லது சவுண்ட்பாக்ஸ் சொன்ன பிறகே பொருள் கொடுங்கள்!", // REVIEW-TA
            hi: "ठग नकली ऐप या एडिट फोटो दिखाते हैं। जब तक आपके खुद के फोन का बैंक SMS, आपका UPI ऐप या साउंडबॉक्स पैसे न दिखाए, सामान न दें!" // REVIEW-HI
          },
          tone: "danger"
        },
        elements: [
          {
            id: "biz_retry_btn",
            icon: "retry-arrow",
            label: { en: "Try Again — Check My Own App", ta: "மீண்டும் முயற்சி — என் ஆப்பில் பார்", hi: "फिर कोशिश करें — अपना ऐप जांचें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "That screenshot was fake! Always verify payment on your own phone or soundbox before giving goods.",
          ta: "அந்த ஸ்கிரீன்ஷாட் போலி! உங்கள் போனில் பணம் வந்ததை உறுதி செய்த பிறகே பொருள் கொடுங்கள்.",
          hi: "वह स्क्रीनशॉट नकली था! सामान देने से पहले हमेशा अपने खुद के फोन या साउंडबॉक्स में जांचें।"
        }
      },
      verify_own_phone: {
        header: {
          icon: "bank-passbook",
          title: { en: "My Own UPI / Bank History", ta: "என் சொந்த வங்கி / UPI கணக்கு", hi: "मेरा खुद का बैंक / UPI ऐप" },
          theme: "upi"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "YOUR PHONE SHOWS ₹0 RECEIVED", ta: "உங்கள் போனில் ₹0 தான் வந்துள்ளது", hi: "आपके फोन में ₹0 दिखा रहा है" },
          title: {
            en: "Latest Received: Yesterday ₹100 (NO ₹850 today!)",
            ta: "கடைசி வரவு: நேற்று ₹100 (இன்று ₹850 வரவே இல்லை!)",
            hi: "आखिरी पैसा: कल ₹100 आया था (आज ₹850 नहीं आए!)"
          },
          subtitle: {
            en: "Soundbox also silent. Your own account proves ₹850 did NOT arrive.",
            ta: "சவுண்ட்பாக்ஸும் சத்தம் போடவில்லை. பணம் வரவில்லை என்பது உறுதியாகிவிட்டது.",
            hi: "साउंडबॉक्स भी चुप है। पक्का हो गया कि पैसे खाते में नहीं आए।"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "biz_give_anyway",
            icon: "alert-danger",
            label: { en: "Give Goods Anyway Because Buyer Hurries", ta: "அவசரப்படுகிறார் என்று பொருளைக் கொடு", hi: "ग्राहक जल्दी में है, सामान दे दें" },
            variant: "secondary",
            isCorrect: false,
            spokenHint: {
              en: "Scammers act hurried so you won't check! Stay calm and polite: no credit on your phone means no goods yet.",
              ta: "நீங்கள் சரிபார்க்கக் கூடாது என்பதற்காகத்தான் அவசரப்படுத்துவார்கள்! அமைதியாக 'பணம் வந்ததும் பொருள்' எனச் சொல்லுங்கள்.",
              hi: "ठग जानबूझकर जल्दी दिखाते हैं! शांत और पक्के रहें: जब तक खुद के खाते में पैसे न दिखें, सामान न दें।"
            }
          },
          {
            id: "biz_ask_repay",
            icon: "check-success",
            label: { en: "Say Politely: 'Pay Again & Wait for Soundbox'", ta: "மரியாதையாக: 'பணம் வந்ததும் எடுத்துக் கொள்ளுங்கள்'", hi: "विनम्रता से कहें: 'साउंडबॉक्स बोलने पर सामान लें'" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "payment_confirmed"
          }
        ],
        spokenPrompt: {
          en: "Your own UPI app shows zero rupees today! Politely ask the buyer to complete the real payment and wait for your soundbox.",
          ta: "உங்கள் போனில் ₹850 வரவில்லை! பணம் வந்து சவுண்ட்பாக்ஸ் பேசும் வரை காத்திருங்கள்.",
          hi: "आपके अपने ऐप में आज ₹850 नहीं आए हैं! आराम से कहें कि साउंडबॉक्स या बैंक SMS आने पर सामान लें।"
        }
      },
      payment_confirmed: {
        isSuccessScreen: true,
        header: {
          icon: "check-success",
          title: { en: "Verified in Shopkeeper's Own App", ta: "சொந்த ஆப்பில் உறுதி ஆனது", hi: "अपने ऐप में पुष्टि सफल" },
          theme: "upi"
        },
        card: {
          icon: "check-success",
          badge: { en: "SOUNDBOX + BANK SMS", ta: "சவுண்ட்பாக்ஸ் + வங்கி SMS", hi: "साउंडबॉक्स + बैंक SMS" },
          title: { en: "Soundbox: '₹850 Received!' + Own Bank Credit SMS", ta: "சவுண்ட்பாக்ஸ்: '₹850 பெறப்பட்டது!' + வங்கி SMS", hi: "साउंडबॉक्स: '₹850 प्राप्त हुए!' + बैंक SMS" },
          subtitle: {
            en: "Now you can safely hand over the groceries! Always verify on YOUR phone or soundbox, never the buyer's screenshot.",
            ta: "இப்போது பாதுகாப்பாகப் பொருளைக் கொடுக்கலாம்! எப்போதும் உங்கள் சொந்த ஆப்/சவுண்ட்பாக்ஸை மட்டுமே நம்புங்கள்.",
            hi: "अब आप सुरक्षित सामान दे सकते हैं! हमेशा अपने खुद के बैंक ऐप या साउंडबॉक्स से ही पक्का करें।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "biz_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Smart shopkeeping! Always verify payments in your own bank app or soundbox, never from a buyer's screenshot.",
          ta: "புத்திசாலி கடைக்காரர்! வாங்குபவர் படத்தை அல்ல, உங்கள் சொந்த போன் அல்லது சவுண்ட்பாக்ஸை மட்டுமே நம்புங்கள்.",
          hi: "समझदार दुकानदारी! ग्राहक का स्क्रीनशॉट नहीं, हमेशा अपना खुद का बैंक ऐप या साउंडबॉक्स जांचें।"
        }
      }
    }
  },

  // 22. LOCK YOUR PHONE WITH PIN OR PATTERN (l_phone_5)
  l_phone_5: {
    title: {
      en: "Lock Your Phone Safely (Practice PIN)",
      ta: "போனை பின் மூலம் பாதுகாப்பாக பூட்டு (பயிற்சி)",
      hi: "पिन से फोन लॉक करना सीखें (अभ्यास)"
    },
    subtitle: {
      en: "Practice setting a screen lock using a FICTIONAL sample code ONLY — never your real PIN!",
      ta: "பயிற்சிக்கு ஒரு மாதிரி எண்ணை மட்டும் பயன்படுத்துங்கள் — உங்கள் நிஜ பின்னைப் போடாதீர்கள்!",
      hi: "अभ्यास के लिए केवल नकली नंबर (जैसे 2580) डालें — अपना असली फोन पिन कभी न डालें!"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "settings",
          title: { en: "Phone Settings (Practice)", ta: "போன் அமைப்புகள் (பயிற்சி)", hi: "फोन सेटिंग्स (अभ्यास)" },
          subtitle: { en: "Screen Security", ta: "திரை பாதுகாப்பு", hi: "स्क्रीन सुरक्षा" },
          theme: "dark"
        },
        card: {
          icon: "lock-pin",
          badge: { en: "FICTIONAL PRACTICE ONLY", ta: "மாதிரி பயிற்சி மட்டும்", hi: "केवल काल्पनिक अभ्यास" },
          title: {
            en: "Your phone currently has NO lock screen!",
            ta: "உங்கள் போனில் இப்போது எந்த பூட்டும் இல்லை!",
            hi: "आपके फोन में अभी कोई स्क्रीन लॉक नहीं लगा है!"
          },
          subtitle: {
            en: "Anyone who picks up your phone can open UPI and contacts. Choose Security -> Screen Lock.",
            ta: "யார் வேண்டுமானாலும் உங்கள் போனைத் திறந்து UPI, எண்களைப் பார்க்க முடியும். பாதுகாப்பு பூட்டைத் தேர்ந்தெடுக்கவும்.",
            hi: "कोई भी आपका फोन उठाकर बैंक ऐप और नंबर देख सकता है। सुरक्षा लॉक चुनें।"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "lock_none_trap",
            icon: "alert-danger",
            label: { en: "Keep 'None / Swipe' (No Lock)", ta: "பூட்டு வேண்டாம் ('None') என வை", hi: "'कोई लॉक नहीं' रहने दें" },
            variant: "danger",
            isCorrect: false,
            nextScreen: "no_lock_trap"
          },
          {
            id: "lock_open_sec",
            icon: "settings",
            label: { en: "Open Security -> Screen Lock", ta: "பாதுகாப்பு (Security) -> திரை பூட்டு திற", hi: "सिक्योरिटी -> स्क्रीन लॉक खोलें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "choose_lock"
          }
        ],
        spokenPrompt: {
          en: "Open Security and Screen Lock to protect your phone.",
          ta: "உங்கள் போனைப் பாதுகாக்க 'பாதுகாப்பு -> திரை பூட்டு' என்பதைத் திறக்கவும்.",
          hi: "अपने फोन को सुरक्षित रखने के लिए सिक्योरिटी और स्क्रीन लॉक खोलें।"
        }
      },
      no_lock_trap: {
        header: {
          icon: "alert-danger",
          title: { en: "Practice Only — Unlocked Phone Risk", ta: "பயிற்சி — பூட்டாத போன் ஆபத்து", hi: "अभ्यास — बिना लॉक का खतरा" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "SAFE FAILURE DEMO", ta: "பாதுகாப்பு பாடம்", hi: "सुरक्षा सीख" },
          title: {
            en: "Without a lock, anyone can read your bank OTP SMS!",
            ta: "பூட்டு இல்லாவிட்டால் யார் வேண்டுமானாலும் உங்கள் OTP SMS-ஐப் படிப்பார்கள்!",
            hi: "बिना लॉक के कोई भी आपका बैंक ओटीपी SMS पढ़ सकता है!"
          },
          subtitle: {
            en: "If your phone slips out at the market or bus stand, a 4-digit screen lock keeps strangers out of your photos and apps.",
            ta: "சந்தை அல்லது பேருந்தில் போன் தவறினால், திரை பூட்டு உங்கள் செயலிகளைப் பாதுகாக்கும்.",
            hi: "बाजार या बस में फोन छूटने पर स्क्रीन लॉक आपकी फोटो और ऐप्स को बचाता है।"
          },
          tone: "danger"
        },
        elements: [
          {
            id: "lock_retry",
            icon: "retry-arrow",
            label: { en: "Go Back & Set Screen Lock", ta: "திரும்பிச் சென்று பூட்டு அமை", hi: "वापस जाकर लॉक लगाएं" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "An unlocked phone leaves your OTP messages open to anyone. Go back and set a practice screen lock.",
          ta: "பூட்டாத போன் ஆபத்தானது. திரும்பிச் சென்று திரை பூட்டு அமைக்கலாம்.",
          hi: "बिना लॉक का फोन खतरनाक है। वापस जाकर स्क्रीन लॉक लगाना सीखें।"
        }
      },
      choose_lock: {
        header: {
          icon: "lock-pin",
          title: { en: "Choose Safe Habit", ta: "சரியான பழக்கத்தைத் தேர்ந்தெடு", hi: "सही आदत चुनें" },
          theme: "dark"
        },
        card: {
          icon: "lock-pin",
          badge: { en: "DO NOT USE REAL PIN HERE", ta: "நிஜ பின் இங்கே வேண்டாம்", hi: "यहां असली पिन न डालें" },
          title: {
            en: "Next we will try sample PIN '2580' (Fictional Only).",
            ta: "அடுத்து '2580' என்ற மாதிரி பின்னை மட்டும் போட்டுப் பழகுவோம்.",
            hi: "आगे हम केवल नकली पिन '2580' से अभ्यास करेंगे।"
          },
          subtitle: {
            en: "Before setting it, where should you NEVER keep your lock PIN?",
            ta: "பின் வைக்கும் முன் எங்கே அதை எழுதி வைக்கக் கூடாது?",
            hi: "पिन रखने से पहले इसे कहां कभी नहीं लिखना चाहिए?"
          },
          tone: "neutral"
        },
        elements: [
          {
            id: "lock_sticker_note",
            icon: "alert-danger",
            label: { en: "Write PIN on Paper Sticker Behind Phone", ta: "போன் பின்னால் காகிதத்தில் ஒட்டி வை", hi: "फोन के पीछे कागज पर लिखकर चिपकाएं" },
            variant: "secondary",
            isCorrect: false,
            spokenHint: {
              en: "Never stick your PIN on the back of your phone! Keep a secret number you remember in your head.",
              ta: "போனுக்குப் பின்னால் பின்னை எழுதி ஒட்டவே கூடாது! உங்கள் நினைவில் இருக்கும் எளிதான எண்ணை வையுங்கள்.", // REVIEW-TA
              hi: "फोन के पीछे कागज पर पिन कभी न चिपकाएं! कोई याद रहने वाला गुप्त नंबर मन में रखें।" // REVIEW-HI
            }
          },
          {
            id: "lock_go_practice_pin",
            icon: "lock-pin",
            label: { en: "Practice Sample Lock Code (e.g. 2580 — Practice Only)", ta: "மாதிரி பூட்டு எண் (2580) போட்டுப் பழகு", hi: "नकली लॉक पिन (जैसे 2580) का अभ्यास करें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "practice_pin"
          }
        ],
        spokenPrompt: {
          en: "Never stick your PIN on the back of your phone. Tap Practice Sample Lock Code using fictional digits like 2 5 8 0.",
          ta: "போனின் பின்னால் பின் எழுதாதீர்கள். மாதிரி எண் 2580 போட்டுப் பழகத் தொடவும்.",
          hi: "फोन के पीछे पिन कभी न लिखें। नकली अभ्यास पिन 2580 डालने के लिए आगे बढ़ें।"
        }
      },
      practice_pin: {
        header: {
          icon: "lock-pin",
          title: { en: "FICTIONAL PRACTICE LOCK ONLY", ta: "மாதிரி பயிற்சி பூட்டு மட்டுமே", hi: "केवल नकली अभ्यास लॉक" },
          subtitle: { en: "Try '2580' — NEVER real PIN!", ta: "'2580' போடவும் — நிஜ பின் வேண்டாம்!", hi: "'2580' डालें — असली पिन नहीं!" },
          theme: "dark"
        },
        widget: {
          type: "pin_pad",
          expectedLength: 4,
          prompt: {
            en: "PRACTICE ONLY: Enter fictional code 2-5-8-0 (DO NOT type your real phone or bank PIN!)",
            ta: "பயிற்சி மட்டும்: மாதிரி எண் 2-5-8-0 போடவும் (உங்கள் நிஜ போன்/வங்கி பின் போடவேண்டாம்!)",
            hi: "केवल अभ्यास: नकली कोड 2-5-8-0 डालें (अपना असली फोन या बैंक पिन कभी न डालें!)"
          },
          warning: {
            en: "This stays practice-only and is NOT saved as a real lock.",
            ta: "இது பயிற்சி மட்டுமே — போனில் சேமிக்கப்படாது.",
            hi: "यह केवल अभ्यास है — यह कहीं सेव नहीं होता।"
          },
          incompleteHint: {
            en: "Tap 4 sample numbers (for example 2-5-8-0), then tap Confirm.",
            ta: "மாதிரி 4 எண்கள் (எ.கா. 2-5-8-0) அழுத்தி 'உறுதி செய்' தொடவும்.",
            hi: "कोई 4 नकली अंक (जैसे 2-5-8-0) दबाकर 'पक्का करें' दबाएं।"
          },
          confirmLabel: {
            en: "Set Practice Sample Lock",
            ta: "மாதிரி பூட்டை உறுதி செய்",
            hi: "अभ्यास लॉक पक्का करें"
          },
          nextScreen: "lock_done"
        },
        spokenPrompt: {
          en: "Remember: enter a fictional code like 2 5 8 0 for practice. Never type your real PIN here.",
          ta: "நினைவில் வையுங்கள்: பயிற்சிக்காக 2 5 8 0 போன்ற மாதிரி எண் மட்டும் போடுங்கள், நிஜ பின் வேண்டாம்.",
          hi: "ध्यान रखें: अभ्यास के लिए 2 5 8 0 जैसा नकली नंबर ही डालें, असली पिन कभी न डालें।"
        }
      },
      lock_done: {
        isSuccessScreen: true,
        header: {
          icon: "check-success",
          title: { en: "Practice Lock Complete!", ta: "பயிற்சி பூட்டு முடிந்தது!", hi: "अभ्यास लॉक पूरा हुआ!" },
          theme: "dark"
        },
        card: {
          icon: "shield-safe",
          title: { en: "Now you know how to lock your real phone safely!", ta: "இப்போது உங்கள் நிஜ போனைப் பாதுகாப்பாகப் பூட்டத் தெரியும்!", hi: "अब आप अपना असली फोन सुरक्षित लॉक करना सीख गए!" },
          subtitle: {
            en: "Tip: Avoid 0000 or 1234 on your real phone, and never paste your PIN on the back cover.",
            ta: "குறிப்பு: நிஜ போனில் 0000, 1234 தவிர்த்து, உங்களுக்கு நினைவிருக்கும் பின் வையுங்கள். காகிதத்தில் ஒட்டாதீர்கள்.",
            hi: "टिप: असली फोन पर 0000 या 1234 न रखें, और पीछे कागज पर कभी न लिखें।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "lock_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! You practiced setting a screen lock without exposing any real PIN.",
          ta: "சபாஷ்! பாதுகாப்பாக திரை பூட்டு அமைக்கும் முறையைக் கற்றுக்கிட்டீங்க.",
          hi: "शाबाश! आपने बिना असली पिन डाले सुरक्षित स्क्रीन लॉक लगाना सीख लिया।"
        }
      }
    }
  },

  // 23. WHATSAPP VOICE & VIDEO CALLS (l_comm_1)
  l_comm_1: {
    title: {
      en: "WhatsApp Voice & Video Calls Safely",
      ta: "வாட்ஸ்அப் குரல் மற்றும் வீடியோ அழைப்பு",
      hi: "वॉट्सऐप पर सुरक्षित वॉयस और वीडियो कॉल"
    },
    subtitle: {
      en: "Talk with saved family members and ignore unknown video calls.",
      ta: "சேமித்த குடும்பத்தினரிடம் பேசுங்கள்; தெரியாத வீடியோ அழைப்பை எடுக்காதீர்கள்.",
      hi: "घर के सेव नंबर पर बात करें और अनजान वीडियो कॉल न उठाएं।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "whatsapp-lookalike",
          title: { en: "Chat App (Practice)", ta: "அரட்டை செயலி (பயிற்சி)", hi: "चैट ऐप (अभ्यास)" },
          subtitle: { en: "Choose who to talk with", ta: "யாருடன் பேச வேண்டும்?", hi: "किससे बात करनी है?" },
          theme: "upi"
        },
        card: {
          icon: "video-call",
          badge: { en: "INCOMING VIDEO RING + FAMILY CHAT", ta: "தெரியாத அழைப்பு & குடும்பம்", hi: "अनजान कॉल व परिवार चैट" },
          title: {
            en: "Unknown Number (+99 0000 00001) is video calling right now!",
            ta: "தெரியாத எண் (+99 0000 00001) வீடியோ கால் செய்கிறது!",
            hi: "एक अनजान नंबर (+99 0000 00001) से वीडियो कॉल आ रही है!"
          },
          subtitle: {
            en: "Your Daughter Priya (Sample Contact) is also in your saved list.",
            ta: "மகள் பிரியா (மாதிரி எண்) உங்கள் சேமித்த பட்டியலில் உள்ளார்.",
            hi: "आपकी बेटी प्रिया (अभ्यास नाम) आपकी सेव लिस्ट में हैं।"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "wa_unknown_video",
            icon: "alert-danger",
            label: { en: "Answer Unknown +99 0000 00001 Video Call", ta: "தெரியாத +99 எண்ணின் வீடியோ அழைப்பை எடு", hi: "अनजान +99 नंबर की वीडियो कॉल उठाएं" },
            variant: "danger",
            isCorrect: false,
            nextScreen: "video_blackmail_trap"
          },
          {
            id: "wa_open_priya",
            icon: "contacts",
            label: { en: "Decline Unknown & Open Daughter Priya Chat", ta: "தெரியாததைத் தவிர் -> மகள் பிரியா அரட்டை திற", hi: "अनजान काटें -> बेटी प्रिया का चैट खोलें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "choose_call_type"
          }
        ],
        spokenPrompt: {
          en: "Never answer video calls from unknown numbers. Open Daughter Priya's saved chat instead.",
          ta: "தெரியாத எண்ணில் வரும் வீடியோ காலை எடுக்காதீர்கள். சேமித்த மகள் பிரியா அரட்டையைத் திறக்கவும்.",
          hi: "अनजान नंबर से आने वाली वीडियो कॉल कभी न उठाएं। अपनी बेटी प्रिया का सेव चैट खोलें।"
        }
      },
      video_blackmail_trap: {
        header: {
          icon: "alert-danger",
          title: { en: "Practice Only — Video Blackmail Risk!", ta: "பயிற்சி — வீடியோ மிரட்டல் ஆபத்து!", hi: "अभ्यास — वीडियो ब्लैकमेल का खतरा!" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "SAFE FAILURE DEMO", ta: "பாதுகாப்பு பாடம்", hi: "सुरक्षा सीख" },
          title: {
            en: "Strangers record your face to edit fake videos and demand money!",
            ta: "தெரியாதவர்கள் உங்கள் முகத்தைப் பதிவு செய்து மிரட்டி பணம் கேட்பார்கள்!",
            hi: "अनजान ठग आपका चेहरा रिकॉर्ड कर नकली वीडियो बनाकर पैसे मांगते हैं!"
          },
          subtitle: {
            en: "If an unknown number video calls you, tap the red Hang Up button immediately and block the number.",
            ta: "தெரியாத எண்ணில் வீடியோ கால் வந்தால் உடனே சிவப்பு பொத்தானை அழுத்தி கட் செய்து பிளாக் செய்யுங்கள்.", // REVIEW-TA
            hi: "अगर अनजान नंबर से वीडियो कॉल आए तो तुरंत लाल बटन से काट दें और नंबर ब्लॉक कर दें।" // REVIEW-HI
          },
          tone: "danger"
        },
        elements: [
          {
            id: "wa_retry_btn",
            icon: "retry-arrow",
            label: { en: "Go Back & Call Family Safely", ta: "திரும்பிச் சென்று குடும்பத்தை அழை", hi: "वापस जाकर परिवार को कॉल करें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "Never pick up unknown video calls, because scammers record faces for blackmail. Always decline and block.",
          ta: "தெரியாத வீடியோ காலை எடுக்கக் கூடாது, ஏமாற்றுக்காரர்கள் முகத்தைப் பதிவு செய்வார்கள்.",
          hi: "अनजान वीडियो कॉल न उठाएं, ठग चेहरा रिकॉर्ड करके ब्लैकमेल कर सकते हैं।"
        }
      },
      choose_call_type: {
        header: {
          icon: "whatsapp-lookalike",
          title: { en: "Daughter Priya (Sample)", ta: "மகள் பிரியா (மாதிரி)", hi: "बेटी प्रिया (अभ्यास)" },
          theme: "upi"
        },
        card: {
          icon: "video-call",
          badge: { en: "TOP-RIGHT CALL ICONS", ta: "மேல் வலது அழைப்பு ஐகான்கள்", hi: "ऊपर दाईं तरफ कॉल निशान" },
          title: {
            en: "How do you start a Video Call to see Priya?",
            ta: "பிரியாவைப் பார்த்துப் பேச எந்த ஐகானைத் தொடுவீர்கள்?",
            hi: "प्रिया को देखकर बात करने के लिए कौन-सा बटन दबाएंगे?"
          },
          subtitle: {
            en: "Phone handset = Voice only. Camera icon = Live Video call.",
            ta: "போன் ஐகான் = குரல் மட்டும். கேமரா ஐகான் = வீடியோ அழைப்பு.",
            hi: "फोन निशान = सिर्फ आवाज। कैमरा निशान = वीडियो कॉल।"
          },
          tone: "neutral"
        },
        elements: [
          {
            id: "wa_say_otp_hint",
            icon: "alert-danger",
            label: { en: "Tell Bank PIN or Card Number on Chat", ta: "அரட்டையில் வங்கி பின் / கார்டு எண் அனுப்பு", hi: "चैट में बैंक पिन या कार्ड नंबर भेजें" },
            variant: "secondary",
            isCorrect: false,
            spokenHint: {
              en: "Wait! Never type or speak bank PINs or card details on chat apps — even with family, keep PINs private.",
              ta: "கவனம்! வாட்ஸ்அப் அரட்டையில் வங்கி பின் அல்லது கார்டு எண்ணை அனுப்பாதீர்கள்!", // REVIEW-TA
              hi: "रुकिए! चैट ऐप में बैंक पिन या कार्ड नंबर कभी न लिखें और न बोलें।" // REVIEW-HI
            }
          },
          {
            id: "wa_start_video",
            icon: "video-call",
            label: { en: "Tap Camera Icon (Start Video Call)", ta: "கேமரா ஐகான் தொடவும் (வீடியோ கால்)", hi: "कैमरा आइकन दबाएं (वीडियो कॉल)" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "active_call"
          }
        ],
        spokenPrompt: {
          en: "Tap the Camera icon to start a video call with Daughter Priya.",
          ta: "மகள் பிரியாவுடன் வீடியோ அழைப்பைத் தொடங்க கேமரா ஐகானைத் தொடவும்.",
          hi: "बेटी प्रिया के साथ वीडियो कॉल शुरू करने के लिए कैमरा आइकन दबाएं।"
        }
      },
      active_call: {
        header: {
          icon: "video-call",
          title: { en: "Video Call Connected (Practice)", ta: "வீடியோ அழைப்பு இணைந்தது (பயிற்சி)", hi: "वीडियो कॉल जुड़ी (अभ्यास)" },
          theme: "dark"
        },
        card: {
          icon: "camera",
          badge: { en: "SEE & TALK FREE OVER DATA", ta: "முகம்பார்த்து இலவசப் பேச்சு", hi: "इंटरनेट से मुफ्त वीडियो बात" },
          title: {
            en: "You can see Daughter Priya smiling on screen!",
            ta: "மகள் பிரியா திரையில் சிரித்துப் பேசுவது தெரிகிறது!",
            hi: "स्क्रीन पर बेटी प्रिया मुस्कुराती दिख रही हैं!"
          },
          subtitle: {
            en: "Done talking? Tap the red handset to end the call.",
            ta: "பேசி முடித்ததும் சிவப்பு போன் ஐகானைத் தொட்டு அழைப்பை முடியுங்கள்.",
            hi: "बात पूरी होने पर लाल बटन दबाकर कॉल काटें।"
          },
          tone: "safe"
        },
        elements: [
          {
            id: "wa_end_call_btn",
            icon: "call-end",
            label: { en: "Tap Red Handset (End Video Call)", ta: "சிவப்பு ஐகான் தொடவும் (அழைப்பை முடி)", hi: "लाल फोन दबाएं (कॉल समाप्त करें)" },
            variant: "danger",
            isCorrect: true,
            nextScreen: "call_ended"
          }
        ],
        spokenPrompt: {
          en: "Great! You connected the video call. Now tap the red handset to finish the call safely.",
          ta: "சபாஷ்! வீடியோ கால் இணைந்துவிட்டது. இப்போது சிவப்பு பொத்தானை அழுத்தி அழைப்பை முடியுங்கள்.",
          hi: "बहुत बढ़िया! वीडियो कॉल जुड़ गई। अब लाल बटन दबाकर कॉल खत्म करें।"
        }
      },
      call_ended: {
        isSuccessScreen: true,
        header: {
          icon: "check-success",
          title: { en: "Family Call Practice Complete!", ta: "அழைப்புப் பயிற்சி முடிந்தது!", hi: "कॉल अभ्यास पूरा हुआ!" },
          theme: "upi"
        },
        card: {
          icon: "check-success",
          title: { en: "You stayed safe and talked with family!", ta: "பாதுகாப்பாகக் குடும்பத்துடன் பேசக் கற்றுக்கிட்டீங்க!", hi: "आपने सुरक्षित तरीके से परिवार से कॉल करना सीख लिया!" },
          subtitle: {
            en: "Only answer video calls from people you know and saved in contacts.",
            ta: "தெரிந்த குடும்பத்தினர் அழைப்பை மட்டும் எடுங்கள்; அறியாத எண்களைத் தவிருங்கள்.",
            hi: "सिर्फ जाने-पहचाने सेव नंबर से ही वीडियो कॉल उठाएं।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "wa_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! Always verify who is calling before accepting any video call.",
          ta: "சபாஷ்! எப்போதும் தெரிந்த நபரிடமிருந்து வரும் வீடியோ அழைப்பை மட்டுமே எடுங்கள்.",
          hi: "शाबाश! वीडियो कॉल उठाने से पहले हमेशा पक्का करें कि कॉल किसकी है।"
        }
      }
    }
  },

  // 24. WHATSAPP VOICE NOTES INSTEAD OF TYPING (l_comm_2)
  l_comm_2: {
    title: {
      en: "Sending Voice Notes Safely",
      ta: "குரல் செய்தி (Voice Note) அனுப்புதல்",
      hi: "लिखे बिना सुरक्षित वॉयस नोट भेजना"
    },
    subtitle: {
      en: "Speak messages easily with the green mic, and spot fake panic voice notes from strangers.",
      ta: "தட்டச்சு செய்யாமல் பச்சை மைக்கில் பேசுங்கள்; அந்நியரின் அவசர குரல் மோசடியில் சிக்காதீர்கள்.",
      hi: "बिना टाइप किए हरे माइक से बोलें, और अनजान घबराहट वाले वॉयस मैसेज से सावधान रहें।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "whatsapp-lookalike",
          title: { en: "Chat List (Practice)", ta: "அரட்டைப் பட்டியல் (பயிற்சி)", hi: "चैट लिस्ट (अभ्यास)" },
          subtitle: { en: "1 unknown alert + family group", ta: "1 தெரியாத குரல் & குடும்ப குழு", hi: "1 अनजान संदेश व परिवार ग्रुप" },
          theme: "upi"
        },
        card: {
          icon: "mic-voice",
          badge: { en: "SUSPICIOUS VOICE NOTE RECEIVED", ta: "சந்தேகக் குரல் செய்தி", hi: "संदिग्ध वॉयस नोट आया" },
          title: {
            en: "Unknown Number sends voice note: 'Friend met with accident, send ₹5,000 urgent!'",
            ta: "தெரியாத எண் குரல் செய்தி: 'நண்பருக்கு விபத்து, உடனே ₹5,000 அனுப்புங்க!'",
            hi: "अनजान नंबर से वॉयस नोट: 'दोस्त का एक्सीडेंट हो गया, तुरंत ₹5,000 भेजो!'"
          },
          subtitle: {
            en: "Also your 'Village Family Group (Sample)' is waiting to hear you reached home.",
            ta: "'ஊர் குடும்பக் குழு (மாதிரி)' நீங்கள் வீடு சேர்ந்தீர்களா எனக் காத்திருக்கிறது.",
            hi: "उधर 'परिवार ग्रुप (अभ्यास)' में आपके घर पहुंचने की खबर का इंतजार है।"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "vn_panic_trap",
            icon: "alert-danger",
            label: { en: "Trust Unknown Voice Note & Send ₹5,000", ta: "தெரியாத குரலை நம்பி ₹5,000 அனுப்பு", hi: "अनजान वॉयस सुनकर तुरंत ₹5,000 भेज दें" },
            variant: "danger",
            isCorrect: false,
            nextScreen: "voicenote_scam_trap"
          },
          {
            id: "vn_open_family",
            icon: "contacts",
            label: { en: "Ignore & Open 'Village Family Group' Chat", ta: "தவிர் -> குடும்பக் குழு அரட்டையைத் திற", hi: "ध्यान न दें -> परिवार ग्रुप खोलें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "record_voice"
          }
        ],
        spokenPrompt: {
          en: "Never send money after hearing a scary voice note from an unknown number. Open your Family Group instead.",
          ta: "தெரியாத எண்ணில் வரும் பயமுறுத்தும் குரல் செய்தியை நம்பிப் பணம் அனுப்பாதீர்கள். குடும்பக் குழுவைத் திறக்கவும்.",
          hi: "अनजान नंबर के डरावने वॉयस नोट पर पैसे न भेजें। अपने परिवार ग्रुप का चैट खोलें।"
        }
      },
      voicenote_scam_trap: {
        header: {
          icon: "alert-danger",
          title: { en: "Practice Only — Voice Panic Scam!", ta: "பயிற்சி — அவசரக் குரல் மோசடி!", hi: "अभ्यास — घबराहट वॉयस ठगी!" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "SAFE FAILURE DEMO", ta: "பாதுகாப்பு பாடம்", hi: "सुरक्षा सीख" },
          title: {
            en: "Scammers use crying or panicked voice notes so you don't stop to verify!",
            ta: "நீங்கள் யோசிக்கக் கூடாது என்பதற்காக அழுவது போல் குரல் அனுப்பி ஏமாற்றுவார்கள்!",
            hi: "ठग रोने या घबराने की आवाज वाला वॉयस नोट भेजते हैं ताकि आप जांच न कर पाएं!"
          },
          subtitle: {
            en: "Always call your relative or friend directly on their saved phone number before trusting any emergency message.",
            ta: "எந்த அவசரச் செய்தியையும் நம்பும் முன், உங்கள் பழைய சேமித்த எண்ணுக்கு நேரடியா போன் செய்து உறுதி செய்யுங்கள்.", // REVIEW-TA
            hi: "किसी भी मुसीबत वाले मैसेज पर पैसे भेजने से पहले अपने रिश्तेदार के पुराने सेव नंबर पर सीधे कॉल करके पक्का करें।" // REVIEW-HI
          },
          tone: "danger"
        },
        elements: [
          {
            id: "vn_retry",
            icon: "retry-arrow",
            label: { en: "Go Back & Message Family Safely", ta: "திரும்பிச் சென்று குடும்பக் குழுவுக்குப் பேசு", hi: "वापस जाकर परिवार ग्रुप में बोलें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "Always verify panic voice notes by calling the person directly on their saved number.",
          ta: "அவசரக் குரல் செய்தி வந்தால், சேமித்த எண்ணுக்கு நேரடியா போன் செய்து உறுதி செய்யுங்கள்.",
          hi: "घबराहट वाले वॉयस नोट आने पर हमेशा पुराने सेव नंबर पर कॉल करके पक्का करें।"
        }
      },
      record_voice: {
        header: {
          icon: "whatsapp-lookalike",
          title: { en: "Village Family Group (Sample)", ta: "ஊர் குடும்பக் குழு (மாதிரி)", hi: "परिवार ग्रुप (अभ्यास)" },
          theme: "upi"
        },
        card: {
          icon: "mic-voice",
          badge: { en: "HOLD GREEN MIC TO SPEAK", ta: "பேச பச்சை மைக்கை அழுத்து", hi: "बोलने के लिए हरा माइक दबाएं" },
          title: {
            en: "Tell your family you reached home safely without typing small letters!",
            ta: "எழுத்து தட்டச்சு செய்யாமல் வீடு சேர்ந்ததைப் பேசி அனுப்புங்கள்!",
            hi: "छोटे अक्षर लिखे बिना, बोलकर घर पहुंचने का संदेश भेजें!"
          },
          subtitle: {
            en: "Press & hold the green microphone button at the bottom right.",
            ta: "கீழ் வலது பச்சை மைக் பட்டனை அழுத்திப் பிடித்துப் பேசுங்கள்.",
            hi: "नीचे दाएं हरे माइक बटन को दबाकर अपनी आवाज में बोलें।"
          },
          tone: "neutral"
        },
        elements: [
          {
            id: "vn_bank_pin_hint",
            icon: "alert-danger",
            label: { en: "Speak My ATM PIN & Bank Account Number Aloud", ta: "என் வங்கி கணக்கு & ATM பின்னைச் சத்தமாகப் பேசு", hi: "अपना एटीएम पिन व खाता नंबर बोलकर भेजें" },
            variant: "secondary",
            isCorrect: false,
            spokenHint: {
              en: "Stop! Anyone in a group or someone forwarding your clip can hear voice notes. NEVER speak bank PINs, OTPs, or card numbers!",
              ta: "நில்லுங்க! குரல் செய்தியை யார் வேண்டுமானாலும் ஃபார்வர்டு செய்யலாம். வங்கி எண், OTP, பின் ஒருபோதும் பேசாதீங்க!", // REVIEW-TA
              hi: "रुकिए! वॉयस नोट कोई भी आगे भेज सकता है। कभी भी बैंक खाता नंबर, पिन या ओटीपी बोलकर न भेजें!" // REVIEW-HI
            }
          },
          {
            id: "vn_hold_mic",
            icon: "mic-voice",
            label: { en: "Tap & Hold Green Mic: 'Reached Home Safely!'", ta: "பச்சை மைக் அழுத்திப் பேசு: 'வீடு சேர்ந்துட்டேன்!'", hi: "हरा माइक दबाकर बोलें: 'मैं सुरक्षित घर पहुंच गया'" },
            variant: "success",
            isCorrect: true,
            nextScreen: "confirm_or_cancel"
          }
        ],
        spokenPrompt: {
          en: "Tap the green mic button to record 'Reached home safely' for your family group.",
          ta: "குடும்பக் குழுவுக்கு 'வீடு சேர்ந்துட்டேன்' எனப் பேச பச்சை மைக் பட்டனைத் தொடவும்.",
          hi: "परिवार ग्रुप में 'घर पहुंच गया' रिकॉर्ड करने के लिए हरा माइक बटन दबाएं।"
        }
      },
      confirm_or_cancel: {
        header: {
          icon: "mic-voice",
          title: { en: "Recorded: 0:06 Voice Clip", ta: "பதிவானது: 0:06 குரல் குறிப்பு", hi: "रिकॉर्ड हुआ: 0:06 वॉयस नोट" },
          theme: "upi"
        },
        card: {
          icon: "mic-voice",
          badge: { en: "READY TO SEND", ta: "அனுப்பத் தயார்", hi: "भेजने के लिए तैयार" },
          title: {
            en: "Clip preview: 'Reached home safely from the market!'",
            ta: "பதிவு: 'சந்தையிலிருந்து பத்திரமா வீடு வந்து சேர்ந்தேன்!'",
            hi: "रिकॉर्ड संदेश: 'बाजार से सुरक्षित घर पहुंच गया हूं!'"
          },
          subtitle: {
            en: "Note: On a real phone, sliding left to the trash icon cancels if you made a mistake. Letting go sends it!",
            ta: "குறிப்பு: நிஜ போனில் தப்பாகப் பேசினால் விரலை இடதுபக்கம் குப்பைத் தொட்டிக்கு நகர்த்தி ரத்து செய்யலாம்.",
            hi: "टिप: असली फोन पर गलती हो तो उंगली बाईं ओर सरकाकर डिलीट कर सकते हैं।"
          },
          tone: "safe"
        },
        elements: [
          {
            id: "vn_send_btn",
            icon: "forward-arrow",
            label: { en: "Release & Send Voice Note to Group", ta: "குடும்பக் குழுவுக்கு குரல் செய்தி அனுப்பு", hi: "वॉयस नोट ग्रुप में भेजें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "voice_sent"
          }
        ],
        spokenPrompt: {
          en: "Recording ready! Tap Send Voice Note to share it with your family group.",
          ta: "குரல் பதிவு தயார்! குடும்பக் குழுவுக்கு அனுப்பப் பொத்தானைத் தொடவும்.",
          hi: "रिकॉर्डिंग तैयार है! परिवार ग्रुप में भेजने के लिए बटन दबाएं।"
        }
      },
      voice_sent: {
        isSuccessScreen: true,
        header: {
          icon: "check-success",
          title: { en: "Voice Note Sent!", ta: "குரல் செய்தி அனுப்பப்பட்டது!", hi: "वॉयस नोट भेजा गया!" },
          theme: "upi"
        },
        card: {
          icon: "check-success",
          title: { en: "Delivered to Village Family Group (Sample)", ta: "குடும்பக் குழுவுக்குப் போய்விட்டது!", hi: "परिवार ग्रुप में संदेश पहुंच गया!" },
          subtitle: {
            en: "Voice notes let you speak naturally without small keyboards — just keep bank PINs out of audio!",
            ta: "சின்ன எழுத்துத் தட்டச்சு இல்லாமல் சுலபமா பேசலாம் — வங்கி ரகசியங்களை மட்டும் பேசாதீர்கள்!",
            hi: "छोटे कीबोर्ड के बिना बोलकर बात करें — बस बैंक पिन जैसी गोपनीय बातें न बोलें!"
          },
          tone: "success"
        },
        elements: [
          {
            id: "vn_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! Sending voice notes is fast and easy in your own language.",
          ta: "சபாஷ்! உங்கள் சொந்த மொழியில் குரல் செய்தி அனுப்பக் கற்றுக்கிட்டீங்க.",
          hi: "शाबाश! आपने अपनी भाषा में आसानी से वॉयस नोट भेजना सीख लिया।"
        }
      }
    }
  },

  // 25. ROUTE TO HOSPITAL OR MARKET WITH VOICE TOGGLE (l_maps_1)
  l_maps_1: {
    title: {
      en: "Maps Route & Voice Directions",
      ta: "வரைபட வழி & குரல் வழிகாட்டி",
      hi: "नक्शे से रास्ता और बोलने वाली दिशाएं"
    },
    subtitle: {
      en: "Illustrative schematic route with fictional places (NOT real map data or address).",
      ta: "இது கற்பனை ஊர் வரைபடப் பயிற்சி மட்டுமே (உண்மையான முகவரி அல்லது நேரடி வரைபடம் அல்ல).",
      hi: "यह केवल काल्पनिक रास्ता दिखाने का चित्र है (असली नक्शा या असली पता नहीं है)।"
    },
    initialScreen: "start",
    screens: {
      start: {
        header: {
          icon: "maps-lookalike",
          title: { en: "Maps Practice (Fictional)", ta: "மேப்ஸ் பயிற்சி (மாதிரி)", hi: "मैप्स अभ्यास (काल्पनिक)" },
          subtitle: { en: "Find Sample Clinic safely", ta: "மாதிரி மருத்துவமனை வழி", hi: "अभ्यास अस्पताल का रास्ता" },
          theme: "upi"
        },
        card: {
          icon: "maps-lookalike",
          badge: { en: "SCHEMATIC DEMO — NOT REAL GPS", ta: "மாதிரி வரைபடம் — நிஜ GPS அல்ல", hi: "काल्पनिक चित्र — असली नक्शा नहीं" },
          title: {
            en: "You need directions to 'Sample Rural Clinic' (3.2 km, fictional).",
            ta: "'மாதிரி கிராம கிளினிக்' (3.2 கி.மீ, கற்பனை) செல்ல வழி பார்க்க வேண்டும்.",
            hi: "आपको 'अभ्यास ग्राम क्लीनिक' (3.2 किमी, काल्पनिक) का रास्ता देखना है।"
          },
          subtitle: {
            en: "At the same time, an unknown person in a group asks everyone to share Live Location!",
            ta: "அதே நேரத்தில், ஒரு பொதுக் குழுவில் தெரியாத நபர் உங்கள் 'Live Location' பகிரச் சொல்கிறார்!",
            hi: "उसी समय एक अनजान ग्रुप में कोई आपकी 'लाइव लोकेशन' शेयर करने को कह रहा है!"
          },
          tone: "warning"
        },
        elements: [
          {
            id: "maps_live_loc_trap",
            icon: "alert-danger",
            label: { en: "Share My Live Home Location with Stranger Group", ta: "தெரியாத குழுவில் என் நேரடி இருப்பிடத்தைப் பகிர்", hi: "अनजान ग्रुप में अपनी लाइव लोकेशन भेजें" },
            variant: "danger",
            isCorrect: false,
            nextScreen: "live_loc_trap"
          },
          {
            id: "maps_search_clinic",
            icon: "maps-lookalike",
            label: { en: "Keep Private & Search 'Sample Rural Clinic'", ta: "தனியாகத் தேடு: 'மாதிரி கிராம கிளினிக்'", hi: "खुद मैप में खोजें: 'अभ्यास ग्राम क्लीनिक'" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "route_preview"
          }
        ],
        spokenPrompt: {
          en: "Never share your live location with strangers. Search the fictional Sample Clinic privately in Maps.",
          ta: "தெரியாதவர்களிடம் நேரடி இருப்பிடத்தைப் பகிராதீர்கள். மேப்ஸில் தனியாக மருத்துவமனையைத் தேடுங்கள்.",
          hi: "अनजान लोगों से अपनी लाइव लोकेशन न बांटें। नक्शे में खुद अस्पताल का रास्ता खोजें।"
        }
      },
      live_loc_trap: {
        header: {
          icon: "alert-danger",
          title: { en: "Practice Only — Live Location Risk!", ta: "பயிற்சி — நேரடி இருப்பிட ஆபத்து!", hi: "अभ्यास — लाइव लोकेशन का खतरा!" },
          theme: "danger"
        },
        card: {
          icon: "alert-danger",
          badge: { en: "SAFE FAILURE DEMO", ta: "பாதுகாப்பு பாடம்", hi: "सुरक्षा सीख" },
          title: {
            en: "Strangers can track where you are going and when your home is empty!",
            ta: "நீங்கள் எங்கே போகிறீர்கள், வீடு எப்போது பூட்டியிருக்கிறது எனத் தெரியாதவர்கள் பார்த்துவிடலாம்!",
            hi: "अनजान लोग जान सकते हैं कि आप कहां जा रहे हैं और आपका घर कब खाली है!"
          },
          subtitle: {
            en: "Share live location ONLY with trusted family members when traveling, never in unknown public groups.",
            ta: "பயணத்தின்போது நம்பிக்கையான குடும்பத்தினருடன் மட்டும் இருப்பிடத்தைப் பகிருங்கள் — பொதுக் குழுவில் வேண்டாம்.", // REVIEW-TA
            hi: "लाइव लोकेशन केवल घर के भरोसेमंद लोगों को भेजें, किसी अनजान या पब्लिक ग्रुप में कभी नहीं।" // REVIEW-HI
          },
          tone: "danger"
        },
        elements: [
          {
            id: "maps_retry",
            icon: "retry-arrow",
            label: { en: "Go Back & Search Route Safely", ta: "திரும்பிச் சென்று பாதுகாப்பாக வழி பார்", hi: "वापस जाकर सुरक्षित रास्ता देखें" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "start"
          }
        ],
        spokenPrompt: {
          en: "Only share live location with trusted family. Go back and view the route privately.",
          ta: "நம்பிக்கையான குடும்பத்தினரிடம் மட்டுமே இருப்பிடத்தைப் பகிரவும். திரும்பிச் சென்று வழி பாருங்கள்.",
          hi: "लाइव लोकेशन सिर्फ भरोसेमंद परिवार को दें। वापस जाकर सुरक्षित रास्ता देखें।"
        }
      },
      route_preview: {
        header: {
          icon: "maps-lookalike",
          title: { en: "Blue Route Preview", ta: "நீல வழித்தடக் கோடு", hi: "नीला रास्ता देखें" },
          subtitle: { en: "Try Voice Directions Toggle", ta: "குரல் வழிகாட்டியை இயக்கவும்", hi: "बोलने वाली दिशाएं चालू करें" },
          theme: "upi"
        },
        widget: {
          type: "map_route",
          routeMeta: {
            en: "Home ● ━━━▶ Sample Clinic 📍 (Fictional: 3.2 km · ~10 mins)",
            ta: "வீடு ● ━━━▶ மாதிரி கிளினிக் 📍 (கற்பனை: 3.2 கி.மீ · ~10 நிமிடம்)",
            hi: "घर ● ━━━▶ अभ्यास क्लीनिक 📍 (काल्पनिक: 3.2 किमी · ~10 मिनट)"
          },
          disclaimer: {
            en: "Note: Simple schematic illustration with a fictional route — NOT real map data or a real address.",
            ta: "குறிப்பு: இது கற்பனை வழியைக் காட்டும் எளிய படம் மட்டுமே — உண்மையான வரைபடமோ முகவரியோ அல்ல.", // REVIEW-TA
            hi: "नोट: यह केवल एक काल्पनिक रास्ता दिखाने का नमूना चित्र है — असली नक्शा या पता नहीं है।" // REVIEW-HI
          },
          voiceOffLabel: {
            en: "🔇 Voice Directions: OFF (Tap to Turn ON)",
            ta: "🔇 குரல் வழிகாட்டி: நிறுத்தம் (இயக்கத் தொடவும்)",
            hi: "🔇 आवाज दिशाएं: बंद (चालू करने के लिए दबाएं)"
          },
          voiceOnLabel: {
            en: "🔊 Voice Directions: ON (Speaks Each Turn!)",
            ta: "🔊 குரல் வழிகாட்டி: இயக்கம் (வழி சொல்லும்!)",
            hi: "🔊 आवाज दिशाएं: चालू (हर मोड़ बोलकर बताएगा!)"
          },
          voiceOnFeedback: {
            en: "Voice directions turned ON! Now the app will say 'Turn left ahead' aloud so you don't stare down while riding or walking.",
            ta: "குரல் வழிகாட்டி ஆன் ஆனது! வண்டி ஓட்டும்போது திரையைப் பார்க்காமலேயே வழி கேட்கலாம்.", // REVIEW-TA
            hi: "आवाज दिशाएं चालू हो गईं! अब चलने या गाड़ी चलाते समय बिना स्क्रीन देखे बोलकर रास्ता सुन सकते हैं।" // REVIEW-HI
          },
          voiceOffFeedback: {
            en: "Voice directions muted. Turning Voice ON helps keep your eyes safely on the road!",
            ta: "குரல் நிறுத்தப்பட்டது. சாலையைப் பார்த்து நடக்க குரல் வழிகாட்டி ஆன் செய்வது நல்லது.",
            hi: "आवाज बंद हो गई। सड़क पर ध्यान रखने के लिए आवाज चालू रखना बेहतर है।"
          }
        },
        elements: [
          {
            id: "maps_ad_hint",
            icon: "lottery-gift",
            label: { en: "Tap Pop-up Ad: 'Free Petrol Voucher Nearby!'", ta: "விளம்பரம்: 'இலவச பெட்ரோல் கூப்பன் பெறத் தொடவும்!'", hi: "विज्ञापन दबाएं: 'पास में मुफ्त पेट्रोल पाएं!'" },
            variant: "secondary",
            isCorrect: false,
            spokenHint: {
              en: "Ignore flashy ad pop-ups inside map screens! Follow the main blue route line safely.",
              ta: "மேப்ஸில் வரும் விளம்பரங்களைத் தொடாதீங்க! நீல வழித்தடக் கோட்டை மட்டும் பின்பற்றுங்கள்.",
              hi: "मैप पर दिखने वाले लालची विज्ञापनों को न दबाएं! केवल नीली लाइन वाला मुख्य रास्ता चुनें।"
            }
          },
          {
            id: "maps_start_nav",
            icon: "maps-lookalike",
            label: { en: "Follow Blue Line to Sample Clinic ➔", ta: "நீல வழியில் மாதிரி கிளினிக் செல் ➔", hi: "नीली लाइन पर अभ्यास क्लीनिक चलें ➔" },
            variant: "primary",
            isCorrect: true,
            nextScreen: "route_done"
          }
        ],
        spokenPrompt: {
          en: "First tap the Voice Directions toggle to turn spoken guidance ON, then tap Follow Blue Line.",
          ta: "முதலில் குரல் வழிகாட்டியை இயக்கத் தொட்டு, பிறகு நீல வழியில் செல்லத் தொடவும்.",
          hi: "पहले बोलने वाली दिशाएं चालू करें, फिर नीली लाइन पर चलना चुनें।"
        }
      },
      route_done: {
        isSuccessScreen: true,
        header: {
          icon: "check-success",
          title: { en: "Arrived Safely (Practice)", ta: "பாதுகாப்பாக வந்தாச்சு! (பயிற்சி)", hi: "सुरक्षित पहुंच गए! (अभ्यास)" },
          theme: "upi"
        },
        card: {
          icon: "check-success",
          title: { en: "Sample Clinic Reached via Blue Route!", ta: "நீல வழியில் மாதிரி கிளினிக்குக்கு வந்தாகிவிட்டது!", hi: "नीले रास्ते से अभ्यास क्लीनिक पहुंच गए!" },
          subtitle: {
            en: "Tip: Turn Voice Directions ON before moving, and download offline district maps on home Wi-Fi when traveling in low-signal villages.",
            ta: "குறிப்பு: கிளம்பும் முன்பே குரல் வழிகாட்டியை ஆன் செய்யுங்கள்; வீட்டு Wi-Fi-ல் ஆஃப்லைன் மேப் சேமித்து வையுங்கள்.",
            hi: "टिप: चलने से पहले बोलने वाली दिशाएं चालू कर लें, और कम नेटवर्क वाले इलाकों के लिए घर पर ऑफलाइन मैप डाउनलोड करें।"
          },
          tone: "success"
        },
        elements: [
          {
            id: "maps_done_btn",
            icon: "check-success",
            label: { en: "4. Complete Lesson ➔", ta: "4. பாடத்தை முடி ➔", hi: "4. पाठ पूरा करें ➔" },
            variant: "primary",
            action: "complete",
            isCorrect: true
          }
        ],
        spokenPrompt: {
          en: "Well done! You practiced following the blue route and using voice directions safely.",
          ta: "சபாஷ்! நீல வழித்தடமும் குரல் வழிகாட்டியும் பயன்படுத்தக் கற்றுக்கிட்டீங்க.",
          hi: "शाबाश! आपने नीले रास्ते और आवाज दिशाओं का सुरक्षित इस्तेमाल सीख लिया।"
        }
      }
    }
  }
};

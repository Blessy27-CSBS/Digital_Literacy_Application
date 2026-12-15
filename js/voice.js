// GramaGuide — Voice-First Interaction Controller
// Offline multilingual intent matching, TTS voice availability detection with on-screen text fallback,
// and microphone unavailable/offline text-input fallback.

window.GramaVoice = (function () {
  const synth = typeof window !== "undefined" ? window.speechSynthesis : null;
  let currentUtterance = null;
  let recognition = null;
  let isListening = false;
  let hasUserInteracted = false;
  let pendingAutoplayText = null;
  let voicesChecked = false;
  let ttsNoticeDismissedForLang = {};

  function getLang() {
    return window.currentLang || localStorage.getItem("grama_lang") || "en";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function locText(obj, langOverride) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    const lang = langOverride || getLang();
    return obj[lang] || obj.en || "";
  }

  // Spoken narrative guides for each screen in English, தமிழ் (Tamil), and हिन्दी (Hindi)
  const SCREEN_NARRATIVES = {
    home: {
      ta: "வணக்கம்! கிராம கைடு டிஜிட்டல் வழிகாட்டிக்கு நல்வரவு. ஸ்மார்ட்போன் அடிப்படைகள், யுபிஐ கட்டணங்கள், மற்றும் ஆன்லைன் பாதுகாப்பு ஆகியவற்றை எளிய படங்களுடன் இங்குக் கற்கலாம்.",
      hi: "नमस्ते! ग्रामगाइड डिजिटल साथी में आपका स्वागत है। स्मार्टफोन, सुरक्षित यूपीआई भुगतान और साइबर सुरक्षा आसानी से सीखें।",
      en: "Welcome to GramaGuide, your rural digital literacy companion. Learn smartphone basics, safe UPI payments, and cyber safety step-by-step."
    },
    learn: {
      ta: "திறன்கள் கற்றல் பகுதி. போன், கட்டணம், பாதுகாப்பு, அன்றாடப் பயன்பாடு மற்றும் கடை வணிகப் பாடங்களைத் தேர்வு செய்து கற்கலாம்.",
      hi: "कौशल सीखें। फोन, भुगतान, सुरक्षा, रोजमर्रा के काम और दुकान से जुड़े पाठ चुनकर सीखें।",
      en: "Learn practical digital skills step by step. Choose any category to practice phone basics, safe payments, scam protection, daily life, or shop tools."
    },
    practice: {
      ta: "நேரடி மாதிரி பயிற்சி மையம். உண்மையான பண இழப்பின்றி மாதிரி முறையில் பயிற்சி செய்யுங்கள்.",
      hi: "प्रैक्टिस हब। बिना किसी जोखिम के सुरक्षित अभ्यास और क्विज करें।",
      en: "Hands-on practice hub. Practice key digital skills and quizzes safely."
    },
    scam: {
      ta: "மோசடி கண்டறியும் கருவி. சந்தேகத்திற்குரிய எஸ்எம்எஸ் அல்லது வாட்ஸ்அப் செய்தியை இங்கு ஒட்டி சரிபார்க்கலாம்.",
      hi: "संदिग्ध संदेश जांचें। किसी भी संदिग्ध SMS या वॉट्सऐप संदेश को यहाँ पेस्ट करके जांचें।",
      en: "Scam detector. Paste any suspicious SMS or WhatsApp message here to analyze warning signs."
    },
    doctor: {
      ta: "போன் டாக்டர் வழிகாட்டி. பேட்டரி, இணையம், அல்லது போன் மெதுவாக இயங்கும் சிக்கல்களுக்கு எளிய தீர்வுகளைப் பெறுங்கள்.",
      hi: "फ़ोन डॉक्टर। बैटरी, इंटरनेट या फ़ोन हैंग होने जैसी समस्याओं के आसान समाधान पाएं।",
      en: "Phone doctor troubleshooter. Answer simple yes or no questions for step-by-step solutions."
    },
    family: {
      ta: "குடும்பத்திற்கு கற்பிக்கும் பகுதி. தாத்தா பாட்டி, பெற்றோர், அல்லது குழந்தைகளுக்கு போன் கற்றுக்கொடுக்க எளிய பட்டியல் உள்ளது.",
      hi: "परिवार को सिखाएं। माता-पिता, दादा-दादी या बच्चों को सिखाने के लिए आसान चेकलिस्ट अपनाएं।",
      en: "Teach your family. Follow simple checklists to help parents, grandparents, or children learn safely."
    },
    progress: {
      ta: "உங்கள் முன்னேற்றம் மற்றும் பதக்கங்கள். முடித்த பாடங்கள் மற்றும் மதிப்பெண்ணை இங்கு காணலாம்.",
      hi: "आपकी प्रगति और पदक। अपने पूर्ण किए गए पाठ और क्विज स्कोर यहाँ देखें।",
      en: "Learning progress and badges. Check your completed lessons, quiz scores, and digital confidence level."
    },
    settings: {
      ta: "அமைப்புகள் மற்றும் அணுகல்தன்மை. மொழி, பெரிய எழுத்து, மற்றும் குரல் வழிகாட்டியை மாற்றலாம்.",
      hi: "सेटिंग्स और सुगमता। भाषा, बड़े अक्षर और वॉइस गाइडेंस यहाँ बदलें।",
      en: "Settings and accessibility. Adjust language, large text mode, high contrast, and voice narration."
    },
    more: {
      ta: "போன் டாக்டர், குடும்பத்திற்கு கற்பி, முன்னேற்றம் மற்றும் அமைப்புகள் ஆகியவற்றை இங்கிருந்து திறக்கலாம்.",
      hi: "यहाँ से फोन डॉक्टर, परिवार को सिखाएं, प्रगति और सेटिंग्स खोल सकते हैं।",
      en: "Open Phone Doctor, Teach Family, Progress and Badges, or Settings from here."
    }
  };

  // 1. Initialize Voice System & Assistant UI
  function initVoiceSystem() {
    if (localStorage.getItem("grama_voice_guidance") === null) {
      localStorage.setItem("grama_voice_guidance", "true");
    }

    initSpeechRecognition();
    initTtsVoiceWatcher();
    injectFloatingWidget();
    setupAutoplayUnlock();
    setupUniversalElementNarration();

    setTimeout(() => {
      voicesChecked = true;
      refreshTtsNotice();
      autoNarrateRoute(window.location.hash || "#home");
    }, 650);
  }

  function initTtsVoiceWatcher() {
    if (!synth) {
      voicesChecked = true;
      return;
    }
    try {
      synth.getVoices();
      if (typeof synth.addEventListener === "function") {
        synth.addEventListener("voiceschanged", () => {
          voicesChecked = true;
          refreshTtsNotice();
        });
      } else if ("onvoiceschanged" in synth) {
        synth.onvoiceschanged = () => {
          voicesChecked = true;
          refreshTtsNotice();
        };
      }
    } catch (e) {
      console.warn("[GramaVoice] TTS watcher init note:", e);
    }
  }

  function getTtsStatus(langOverride) {
    const lang = langOverride || getLang();
    if (!synth) {
      return { supported: false, voicesLoaded: true, hasLangVoice: false, lang, voiceCount: 0 };
    }
    let voices = [];
    try {
      voices = synth.getVoices() || [];
    } catch (_) {
      voices = [];
    }
    const prefix = String(lang).toLowerCase().slice(0, 2);
    const hasLangVoice = voices.some((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
    return {
      supported: true,
      voicesLoaded: voicesChecked || voices.length > 0,
      hasLangVoice,
      lang,
      voiceCount: voices.length
    };
  }

  function refreshTtsNotice() {
    const status = getTtsStatus();
    const shouldWarn = status.voicesLoaded && !status.hasLangVoice && (status.lang === "ta" || status.lang === "hi" || !status.supported);

    const existing = document.getElementById("voice-tts-missing-banner");
    if (!shouldWarn || ttsNoticeDismissedForLang[status.lang]) {
      if (existing) existing.remove();
    } else {
      const viewport = document.getElementById("main-router-viewport");
      if (viewport) {
        const html = `
          <div id="voice-tts-missing-banner" class="voice-tts-banner" role="status" aria-live="polite">
            <div class="voice-tts-banner-main">
              <div class="voice-tts-banner-title">🔇 ${escapeHtml(window.t("voiceTtsMissingTitle"))}</div>
              <p class="voice-tts-banner-body">${escapeHtml(window.t("voiceTtsMissingBody"))}</p>
              <p class="voice-tts-banner-hint">⚙️ ${escapeHtml(window.t("voiceTtsAndroidHint"))}</p>
            </div>
            <button type="button" class="btn-secondary voice-banner-close-btn" aria-label="${escapeAttr(window.t("voiceCloseBtn"))}" onclick="GramaVoice.dismissTtsNotice()">
              ✕ ${escapeHtml(window.t("voiceCloseBtn"))}
            </button>
          </div>
        `;
        if (existing) {
          existing.outerHTML = html;
        } else {
          viewport.insertAdjacentHTML("afterbegin", html);
        }
      }
    }

    // Update Settings voice status box if currently rendered on #settings
    const settingsStatusEl = document.getElementById("settings-tts-status-card");
    if (settingsStatusEl) {
      if (status.hasLangVoice) {
        settingsStatusEl.className = "voice-tts-settings-card voice-tts-ok";
        settingsStatusEl.innerHTML = `✅ ${escapeHtml(window.t("voiceTtsAvailableMsg"))}`;
      } else {
        settingsStatusEl.className = "voice-tts-settings-card voice-tts-warn";
        settingsStatusEl.innerHTML = `
          <div style="font-weight:800; margin-bottom:4px;">🔇 ${escapeHtml(window.t("voiceTtsMissingTitle"))}</div>
          <div style="font-size:0.95rem; margin-bottom:6px;">${escapeHtml(window.t("voiceTtsMissingBody"))}</div>
          <div style="font-size:0.9rem; font-weight:700;">⚙️ ${escapeHtml(window.t("voiceTtsAndroidHint"))}</div>
        `;
      }
    }
  }

  function dismissTtsNotice() {
    ttsNoticeDismissedForLang[getLang()] = true;
    const el = document.getElementById("voice-tts-missing-banner");
    if (el) el.remove();
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  function showOnScreenCaption(text) {
    if (!text) return;
    let box = document.getElementById("voice-caption-banner");
    if (!box) {
      box = document.createElement("div");
      box.id = "voice-caption-banner";
      box.className = "voice-caption-box";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      document.body.appendChild(box);
    }
    box.innerHTML = `
      <div class="voice-caption-inner">
        <div class="voice-caption-text">
          <span class="voice-caption-label">${escapeHtml(window.t("voiceCaptionLabel"))}</span>
          <strong>${escapeHtml(text)}</strong>
        </div>
        <button type="button" class="btn-secondary voice-caption-close" aria-label="${escapeAttr(window.t("voiceCloseBtn"))}" onclick="GramaVoice.hideOnScreenCaption()">✕</button>
      </div>
    `;
    box.style.display = "block";
  }

  function hideOnScreenCaption() {
    const box = document.getElementById("voice-caption-banner");
    if (box) box.style.display = "none";
  }

  function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    try {
      recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        isListening = true;
        updateMicButtonUI(true);
        updateWidgetStatus(window.t("voiceListening"));
      };

      recognition.onend = () => {
        isListening = false;
        updateMicButtonUI(false);
        setWidgetSpeakingState(false);
      };

      recognition.onerror = (event) => {
        console.warn("[GramaVoice] Speech recognition error:", event && event.error);
        isListening = false;
        updateMicButtonUI(false);
        const errCode = event && event.error;
        const reasonKey = (errCode === "network" || !navigator.onLine)
          ? "voiceMicOfflineReason"
          : "voiceMicDeniedReason";
        openVoiceSearchPanel(reasonKey);
      };

      recognition.onresult = (event) => {
        const transcript = event.results && event.results[0] && event.results[0][0]
          ? event.results[0][0].transcript
          : "";
        if (transcript) {
          handleVoiceCommand(transcript);
        } else {
          openVoiceSearchPanel("voiceMicDeniedReason");
        }
      };
    } catch (e) {
      console.warn("[GramaVoice] Speech recognition init error", e);
      recognition = null;
    }
  }

  // 2. Inject Floating Voice Assistant Companion Bar
  function injectFloatingWidget() {
    if (document.getElementById("floating-voice-widget")) return;

    const widget = document.createElement("div");
    widget.id = "floating-voice-widget";
    widget.className = "floating-voice-bar";
    const isMuted = localStorage.getItem("grama_voice_guidance") === "false";
    if (isMuted) widget.classList.add("muted");
    if (localStorage.getItem("grama_voice_minimized") === "true") {
      widget.classList.add("minimized");
    }

    widget.innerHTML = `
      <div class="voice-assistant-avatar" onclick="GramaVoice.handleAvatarClick()" title="${escapeAttr(window.t("voiceWidgetTitle"))}">
        <span class="voice-avatar-icon">🗣️</span>
        <span class="voice-wave-dot"></span>
      </div>
      <div class="voice-status-info" onclick="GramaVoice.replayCurrentPage()">
        <div class="voice-status-title" id="voice-widget-title">${escapeHtml(window.t("voiceWidgetTitle"))}</div>
        <div class="voice-status-text" id="voice-widget-status">${escapeHtml(window.t("voiceReadyStatus"))}</div>
      </div>
      <div class="voice-actions-group">
        <button type="button" class="voice-ctrl-btn" id="voice-replay-btn" aria-label="${escapeAttr(window.t("listenVoice"))}" onclick="GramaVoice.replayCurrentPage()" title="${escapeAttr(window.t("listenVoice"))}">
          🔁
        </button>
        <button type="button" class="voice-ctrl-btn" id="voice-stop-btn" aria-label="${escapeAttr(window.t("voiceStop"))}" onclick="GramaVoice.stopSpeaking()" title="${escapeAttr(window.t("voiceStop"))}">
          ⏹️
        </button>
        <button type="button" class="voice-ctrl-btn" id="voice-mic-btn" aria-label="${escapeAttr(window.t("voiceMicSearchTitle"))}" onclick="GramaVoice.toggleVoiceListening()" title="${escapeAttr(window.t("voiceMicSearchTitle"))}">
          🎤
        </button>
        <button type="button" class="voice-ctrl-btn" id="voice-mute-btn" aria-label="${escapeAttr(window.t("voiceGuidanceToggle"))}" onclick="GramaVoice.toggleMute()" title="${escapeAttr(window.t("voiceGuidanceToggle"))}">
          ${isMuted ? "🔕" : "🔔"}
        </button>
        <button type="button" class="voice-ctrl-btn voice-minimize-btn" id="voice-minimize-btn" aria-label="${escapeAttr(window.t("voiceCloseBtn"))}" onclick="GramaVoice.toggleWidgetMinimize()" title="${escapeAttr(window.t("voiceCloseBtn"))}">
          ➖
        </button>
      </div>
    `;

    document.body.appendChild(widget);
  }

  function handleAvatarClick() {
    const widget = document.getElementById("floating-voice-widget");
    if (widget && widget.classList.contains("minimized")) {
      toggleWidgetMinimize(false);
    } else {
      replayCurrentPage();
    }
  }

  function toggleWidgetMinimize(forcedState) {
    const widget = document.getElementById("floating-voice-widget");
    if (!widget) return;
    const shouldMin = typeof forcedState === "boolean" ? forcedState : !widget.classList.contains("minimized");
    if (shouldMin) {
      widget.classList.add("minimized");
      localStorage.setItem("grama_voice_minimized", "true");
    } else {
      widget.classList.remove("minimized");
      localStorage.setItem("grama_voice_minimized", "false");
    }
  }

  // Handle browser audio autoplay unlock
  function setupAutoplayUnlock() {
    const unlockHandler = () => {
      hasUserInteracted = true;
      if (pendingAutoplayText) {
        const textToSpeak = pendingAutoplayText;
        pendingAutoplayText = null;
        speakText(textToSpeak);
      }
      window.removeEventListener("click", unlockHandler);
      window.removeEventListener("touchstart", unlockHandler);
      window.removeEventListener("keydown", unlockHandler);
    };

    window.addEventListener("click", unlockHandler, { once: true });
    window.addEventListener("touchstart", unlockHandler, { once: true });
    window.addEventListener("keydown", unlockHandler, { once: true });
  }

  // 3. Universal Speech Synthesis (Text-to-Speech) with on-screen fallback when TTS voice is absent
  function speakText(text, langOverride, onEndCallback) {
    if (!isVoiceGuidanceEnabled()) return;
    if (!text || typeof text !== "string") return;

    const lang = langOverride || getLang();
    const ttsStatus = getTtsStatus(lang);

    // Always surface readable caption text when the device lacks a Tamil/Hindi/browser TTS voice
    if (!ttsStatus.supported || (ttsStatus.voicesLoaded && !ttsStatus.hasLangVoice)) {
      updateWidgetStatus(text.slice(0, 42) + (text.length > 42 ? "..." : ""));
      if (lang === "ta" || lang === "hi" || !ttsStatus.supported) {
        showOnScreenCaption(text);
        refreshTtsNotice();
      }
      if (!ttsStatus.supported) return;
    }

    if (!hasUserInteracted) {
      pendingAutoplayText = text;
      updateWidgetStatus(`${window.t("voiceTapHint")}: ${text.slice(0, 26)}...`);
    }

    stopSpeaking();

    let bcp47Lang = "en-IN";
    if (lang === "ta") bcp47Lang = "ta-IN";
    if (lang === "hi") bcp47Lang = "hi-IN";

    currentUtterance = new SpeechSynthesisUtterance(text);
    currentUtterance.lang = bcp47Lang;
    currentUtterance.rate = 0.88;
    currentUtterance.pitch = 1.0;

    let voices = [];
    try {
      voices = synth.getVoices() || [];
    } catch (_) {
      voices = [];
    }
    const matchingVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(bcp47Lang.toLowerCase().slice(0, 2)));
    if (matchingVoice) {
      currentUtterance.voice = matchingVoice;
    }

    currentUtterance.onstart = () => {
      setWidgetSpeakingState(true, text);
    };

    currentUtterance.onend = () => {
      setWidgetSpeakingState(false);
      if (onEndCallback) onEndCallback();
    };

    currentUtterance.onerror = () => {
      setWidgetSpeakingState(false);
      showOnScreenCaption(text);
    };

    try {
      synth.speak(currentUtterance);
    } catch (err) {
      console.warn("[GramaVoice] Synthesis call error:", err);
      showOnScreenCaption(text);
    }
  }

  function stopSpeaking() {
    if (synth && synth.speaking) {
      synth.cancel();
    }
    setWidgetSpeakingState(false);
  }

  function setWidgetSpeakingState(isSpeaking, text) {
    const widget = document.getElementById("floating-voice-widget");
    const statusEl = document.getElementById("voice-widget-status");
    const titleEl = document.getElementById("voice-widget-title");

    if (widget) {
      if (isSpeaking) widget.classList.add("speaking");
      else widget.classList.remove("speaking");
    }

    if (titleEl) {
      titleEl.textContent = window.t("voiceWidgetTitle");
    }

    if (statusEl) {
      if (isSpeaking && text) {
        statusEl.textContent = text.slice(0, 36) + (text.length > 36 ? "..." : "");
      } else {
        statusEl.textContent = window.t("voiceReadyStatus");
      }
    }
  }

  function updateWidgetStatus(msg) {
    const statusEl = document.getElementById("voice-widget-status");
    if (statusEl) statusEl.textContent = msg;
  }

  function isVoiceGuidanceEnabled() {
    return localStorage.getItem("grama_voice_guidance") !== "false";
  }

  // 4. Screen-Level Automatic Narration
  function autoNarrateRoute(hash) {
    refreshTtsNotice();
    if (!isVoiceGuidanceEnabled()) return;

    const lang = getLang();

    if (hash && hash.startsWith("#lesson/")) {
      const lessonId = hash.replace("#lesson/", "");
      const lesson = (window.LESSONS_DATA || []).find((l) => l.id === lessonId);
      if (lesson) {
        narrateLessonStep(lesson, 1, 0);
      }
      return;
    }

    let routeKey = "home";
    if (hash.startsWith("#learn")) routeKey = "learn";
    else if (hash === "#practice") routeKey = "practice";
    else if (hash.startsWith("#scam")) routeKey = "scam";
    else if (hash.startsWith("#doctor") || hash.startsWith("#phone-doctor")) routeKey = "doctor";
    else if (hash.startsWith("#family")) routeKey = "family";
    else if (hash.startsWith("#progress")) routeKey = "progress";
    else if (hash.startsWith("#settings")) routeKey = "settings";
    else if (hash.startsWith("#more")) routeKey = "more";

    const narrativeObj = SCREEN_NARRATIVES[routeKey] || SCREEN_NARRATIVES.home;
    const textToSpeak = narrativeObj[lang] || narrativeObj.en;
    speakText(textToSpeak, lang);
  }

  // 5. Lesson Stage & Step Automatic Narration (100% localized)
  function narrateLessonStep(lesson, stage, stepIndex) {
    if (!isVoiceGuidanceEnabled() || !lesson) return;

    const lang = getLang();
    let textToSpeak = "";

    if (stage === 1) {
      const step = (lesson.steps && (lesson.steps[stepIndex] || lesson.steps[0])) || null;
      if (step) {
        const stepTitle = locText(step.title, lang);
        const stepDesc = locText(step.desc, lang);
        const stepLabel = (lang === "ta") ? `படி ${step.num}:` : ((lang === "hi") ? `चरण ${step.num}:` : `Step ${step.num}:`);
        textToSpeak = `${stepLabel} ${stepTitle}. ${stepDesc}`;
      }
    } else if (stage === 2) {
      textToSpeak = locText(lesson.voiceText, lang);
    } else if (stage === 3) {
      const simData = window.SIMULATIONS_DATA && window.SIMULATIONS_DATA[lesson.id];
      if (simData) {
        const initScreen = simData.screens && simData.screens[simData.initialScreen || "start"];
        const promptObj = (initScreen && initScreen.spokenPrompt) || simData.subtitle;
        textToSpeak = locText(promptObj, lang);
      } else {
        textToSpeak = window.t("simComingSoonDesc");
      }
    } else if (stage === 4) {
      if (lang === "ta") {
        textToSpeak = "வாழ்த்துக்கள்! இந்த டிஜிட்டல் திறனை நீங்கள் வெற்றிகரமாகக் கற்றுக்கொண்டீர்கள்!";
      } else if (lang === "hi") {
        textToSpeak = "बधाई हो! आपने यह डिजिटल कौशल सफलतापूर्वक सीख लिया है!";
      } else {
        textToSpeak = "Congratulations! You have mastered this digital skill.";
      }
    }

    speakText(textToSpeak, lang);
  }

  // 6. Universal Tap-to-Speak for Cards and Elements
  function setupUniversalElementNarration() {
    document.addEventListener("click", (event) => {
      if (event.target.closest("#floating-voice-widget, #voice-fallback-modal, #voice-tts-missing-banner, #voice-caption-banner, input, textarea, .lang-btn, .switch-toggle")) {
        return;
      }

      const speakEl = event.target.closest("[data-speak]");
      if (speakEl) {
        const customText = speakEl.getAttribute("data-speak");
        if (customText) {
          speakText(customText);
          return;
        }
      }

      const tipBanner = event.target.closest(".tip-banner");
      if (tipBanner) {
        const textEl = tipBanner.querySelector(".tip-text");
        if (textEl) {
          speakText(textEl.textContent.replace(/"/g, ""));
          return;
        }
      }

      const catCard = event.target.closest(".cat-card");
      if (catCard && !event.target.closest("a, button")) {
        const h3 = catCard.querySelector("h3");
        const desc = catCard.querySelector(".cat-desc");
        if (h3 && desc) {
          speakText(`${h3.textContent}. ${desc.textContent}`);
        }
      }
    });
  }

  // 7. Replay the Current Page Aloud
  function replayCurrentPage() {
    hasUserInteracted = true;
    autoNarrateRoute(window.location.hash || "#home");
  }

  // 8. Toggle Voice Guidance Mute/Unmute
  function toggleMute() {
    hasUserInteracted = true;
    const currentState = isVoiceGuidanceEnabled();
    const newState = !currentState;
    localStorage.setItem("grama_voice_guidance", newState ? "true" : "false");

    const widget = document.getElementById("floating-voice-widget");
    const muteBtn = document.getElementById("voice-mute-btn");
    const lang = getLang();

    if (widget) {
      if (newState) widget.classList.remove("muted");
      else widget.classList.add("muted");
    }

    if (muteBtn) {
      muteBtn.textContent = newState ? "🔔" : "🔕";
    }

    if (newState) {
      const msg = (lang === "ta") ? "குரல் வழிகாட்டி இயக்கப்பட்டது." : ((lang === "hi") ? "वॉइस गाइडेंस चालू किया गया।" : "Voice guidance enabled.");
      speakText(msg, lang);
    } else {
      stopSpeaking();
      hideOnScreenCaption();
    }
  }

  // 9. Handle Language Changes with Spoken Feedback
  function onLanguageChanged(newLang) {
    hasUserInteracted = true;
    refreshTtsNotice();
    const titleEl = document.getElementById("voice-widget-title");
    if (titleEl) titleEl.textContent = window.t("voiceWidgetTitle");
    setWidgetSpeakingState(false);

    const langMsg = {
      ta: "மொழி தமிழுக்கு மாற்றப்பட்டது. கிராம கைடு குரல் வழிகாட்டி தயாராக உள்ளது.",
      hi: "भाषा हिंदी में बदल दी गई है। ग्रामगाइड वॉइस गाइड तैयार है।",
      en: "Language set to English. GramaGuide voice assistant is ready."
    };

    const text = langMsg[newLang] || langMsg.en;
    speakText(text, newLang, () => {
      setTimeout(() => {
        autoNarrateRoute(window.location.hash || "#home");
      }, 250);
    });
  }

  // 10. Voice Assistant Mic + Unavailable / Offline Fallback Panel
  function toggleVoiceListening() {
    hasUserInteracted = true;

    if (!recognition) {
      openVoiceSearchPanel("voiceMicUnsupportedReason");
      return;
    }

    if (navigator && navigator.onLine === false) {
      openVoiceSearchPanel("voiceMicOfflineReason");
      return;
    }

    if (isListening) {
      recognition.stop();
      return;
    }

    const lang = getLang();
    recognition.lang = lang === "ta" ? "ta-IN" : (lang === "hi" ? "hi-IN" : "en-IN");
    try {
      recognition.start();
    } catch (err) {
      console.warn("[GramaVoice] Recognition start error:", err);
      openVoiceSearchPanel("voiceMicDeniedReason");
    }
  }

  function updateMicButtonUI(listening) {
    const btn = document.getElementById("header-voice-btn");
    const widgetMicBtn = document.getElementById("voice-mic-btn");
    if (btn) {
      if (listening) btn.classList.add("listening");
      else btn.classList.remove("listening");
    }
    if (widgetMicBtn) {
      widgetMicBtn.style.background = listening ? "var(--color-primary)" : "var(--color-bg)";
      widgetMicBtn.style.color = listening ? "#fff" : "inherit";
    }
  }

  function getStarterSuggestions() {
    const tools = (window.VOICE_KEYWORDS_DATA && window.VOICE_KEYWORDS_DATA.VOICE_TOOL_ROUTES) || [];
    const lessons = window.LESSONS_DATA || [];
    const picks = [];
    const scamTool = tools.find((t) => t.id === "tool_scam");
    if (scamTool) picks.push({ icon: scamTool.icon, route: scamTool.route, title: scamTool.title });
    const lPay = lessons.find((l) => l.id === "l_pay_3");
    if (lPay) picks.push({ icon: lPay.icon, route: `#lesson/${lPay.id}`, title: lPay.title });
    const lCall = lessons.find((l) => l.id === "l_phone_1");
    if (lCall) picks.push({ icon: lCall.icon, route: `#lesson/${lCall.id}`, title: lCall.title });
    return picks;
  }

  function openVoiceSearchPanel(reasonKey, queryText = "", matchResult = null) {
    closeVoiceSearchPanel();
    const lang = getLang();

    let heading = window.t("voiceMicSearchTitle");
    let subtext = reasonKey ? window.t(reasonKey) : "";
    let suggestionList = [];

    if (matchResult && matchResult.status === "clarify") {
      heading = window.t("voiceClarifyTitle");
      suggestionList = matchResult.suggestions || [];
    } else if (matchResult && matchResult.status === "none") {
      heading = window.t("voiceNotUnderstoodTitle");
      subtext = window.t("voiceNotUnderstoodSpoken");
      suggestionList = getStarterSuggestions();
    } else {
      suggestionList = getStarterSuggestions();
    }

    const modal = document.createElement("div");
    modal.id = "voice-fallback-modal";
    modal.className = "modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "voice-modal-heading");

    modal.innerHTML = `
      <div class="modal-card voice-fallback-card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:10px;">
          <h2 id="voice-modal-heading" style="font-size:1.3rem; font-weight:900; margin:0; color:var(--color-text-main);">
            🎙️ ${escapeHtml(heading)}
          </h2>
          <button type="button" class="btn-secondary voice-modal-close" aria-label="${escapeAttr(window.t("voiceCloseBtn"))}" onclick="GramaVoice.closeVoiceSearchPanel()">
            ✕
          </button>
        </div>

        ${queryText ? `<div class="voice-heard-chip">🗣️ "${escapeHtml(queryText)}"</div>` : ""}

        ${subtext ? `<p class="voice-fallback-reason">${escapeHtml(subtext)}</p>` : ""}

        <div class="voice-fallback-input-row">
          <input type="text" id="voice-text-query" class="voice-text-query-input" aria-label="${escapeAttr(window.t("voiceMicSearchTitle"))}" placeholder="${escapeAttr(window.t("voiceTypePlaceholder"))}" value="${escapeAttr(queryText)}">
          <button type="button" id="voice-text-submit-btn" class="btn-primary voice-fallback-go-btn" onclick="GramaVoice.submitFallbackQuery()">
            ${escapeHtml(window.t("voiceSearchActionBtn"))}
          </button>
        </div>

        <div style="margin-top:14px;">
          <div style="font-weight:800; font-size:0.95rem; margin-bottom:8px; color:var(--color-text-muted);">
            ${escapeHtml(matchResult ? window.t("voiceClarifyTitle") : window.t("voicePopularSuggestionsTitle"))}
          </div>
          <div class="voice-suggestions-list">
            ${suggestionList.map((s) => {
              const titleStr = locText(s.title, lang);
              return `
                <button type="button" class="btn-secondary voice-suggestion-btn" aria-label="${escapeAttr(titleStr)}" onclick="GramaVoice.pickVoiceSuggestion('${escapeAttr(s.route)}', '${escapeAttr(titleStr)}')">
                  <span style="font-size:1.5rem; flex-shrink:0;">${escapeHtml(s.icon || "📚")}</span>
                  <span style="font-weight:800; text-align:left;">${escapeHtml(titleStr)}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const inputEl = document.getElementById("voice-text-query");
    if (inputEl) {
      inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          submitFallbackQuery();
        }
      });
      setTimeout(() => {
        try { inputEl.focus(); } catch (_) {}
      }, 60);
    }
  }

  function closeVoiceSearchPanel() {
    const existing = document.getElementById("voice-fallback-modal");
    if (existing) existing.remove();
  }

  function submitFallbackQuery() {
    const inputEl = document.getElementById("voice-text-query");
    const q = inputEl ? inputEl.value.trim() : "";
    if (!q) return;
    handleVoiceCommand(q);
  }

  function pickVoiceSuggestion(route, labelText) {
    closeVoiceSearchPanel();
    const lang = getLang();
    if (labelText) {
      speakText(`${window.t("voiceOpeningPrefix")} ${labelText}`, lang);
    }
    window.location.hash = route;
  }

  // 11. Offline Intent Matcher Command Handler
  function handleVoiceCommand(query) {
    const lang = getLang();
    const matcher = window.GramaVoiceIntents && window.GramaVoiceIntents.matchVoiceIntent;
    if (!matcher) {
      openVoiceSearchPanel("voiceMicOfflineReason", query, { status: "none", suggestions: [] });
      return { status: "none" };
    }

    const res = matcher(query, { lessons: window.LESSONS_DATA || [] });

    if (res.status === "match" && res.best) {
      closeVoiceSearchPanel();
      const titleStr = locText(res.best.title, lang);
      speakText(`${window.t("voiceOpeningPrefix")} ${titleStr}`, lang);
      window.location.hash = res.best.route;
      return res;
    }

    if (res.status === "clarify") {
      speakText(window.t("voiceClarifySpoken"), lang);
      openVoiceSearchPanel(null, query, res);
      return res;
    }

    speakText(window.t("voiceNotUnderstoodSpoken"), lang);
    openVoiceSearchPanel(null, query, res);
    return res;
  }

  return {
    initVoiceSystem,
    speakText,
    stopSpeaking,
    autoNarrateRoute,
    narrateLessonStep,
    replayCurrentPage,
    toggleMute,
    onLanguageChanged,
    toggleVoiceListening,
    handleVoiceCommand,
    openVoiceSearchPanel,
    closeVoiceSearchPanel,
    submitFallbackQuery,
    pickVoiceSuggestion,
    getTtsStatus,
    refreshTtsNotice,
    dismissTtsNotice,
    hideOnScreenCaption,
    isVoiceGuidanceEnabled,
    handleAvatarClick,
    toggleWidgetMinimize
  };
})();

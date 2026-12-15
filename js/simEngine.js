// GramaGuide — Data-Driven Phone Simulation Engine
// Renders mock phone screens with large tappable elements (48px+), calm spoken hints,
// and safe-failure learning scenarios in English, Tamil, and Hindi.

window.GramaSim = (function () {
  let activeLesson = null;
  let activeSim = null;
  let activeScreenId = null;
  let activeViewport = null;

  // Ephemeral widget state
  let dialValue = "";
  let pinValue = "";

  function getLang() {
    return window.currentLang || localStorage.getItem("grama_lang") || "en";
  }

  function loc(obj, fallback = "") {
    if (!obj) return fallback;
    if (typeof obj === "string") return obj;
    const lang = getLang();
    return obj[lang] || obj.en || fallback;
  }

  function speakCalm(text) {
    if (!text) return;
    if (window.GramaVoice && window.GramaVoice.speakText) {
      window.GramaVoice.speakText(text, getLang());
    }
  }

  function hasSimulation(lessonId) {
    return !!(window.SIMULATIONS_DATA && window.SIMULATIONS_DATA[lessonId]);
  }

  function render(viewport, lesson) {
    activeViewport = viewport;
    activeLesson = lesson;
    const sim = window.SIMULATIONS_DATA && window.SIMULATIONS_DATA[lesson.id];

    if (!sim) {
      renderComingSoon(viewport, lesson);
      return;
    }

    activeSim = sim;
    dialValue = "";
    pinValue = "";
    goToScreen(sim.initialScreen || "start", false);
  }

  function renderComingSoon(viewport, lesson) {
    const lessonTitle = loc(lesson.title);
    viewport.innerHTML = `
      <div class="simulation-box">
        <div class="sim-coming-soon-card" role="region" aria-label="${window.t("simComingSoonTitle")}">
          <div class="sim-coming-soon-badge">🛠️ ${window.t("simComingSoonBadge")}</div>
          <div style="font-size:3rem; margin:10px 0;">${lesson.icon}</div>
          <h3 class="sim-coming-soon-title">${window.t("simComingSoonTitle")}</h3>
          <p class="sim-coming-soon-lesson">${lessonTitle}</p>
          <p class="sim-coming-soon-desc">${window.t("simComingSoonDesc")}</p>
          <div style="display:flex; flex-direction:column; gap:10px; margin-top:18px;">
            <button class="btn-primary sim-touch-btn" onclick="GramaLessons.goToStage(1)">
              👀 ${window.t("simReviewStepsBtn")}
            </button>
            <button class="btn-secondary sim-touch-btn" onclick="GramaLessons.goToStage(4)">
              ${window.t("simComingSoonContinue")} ➔
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function goToScreen(screenId, shouldSpeakPrompt = true) {
    if (!activeSim || !activeViewport) return;
    const screen = activeSim.screens[screenId];
    if (!screen) return;

    activeScreenId = screenId;
    pinValue = "";

    const theme = (screen.header && screen.header.theme) || "light";
    const headerTitle = screen.header ? loc(screen.header.title) : "";
    const headerSub = screen.header && screen.header.subtitle ? loc(screen.header.subtitle) : "";

    activeViewport.innerHTML = `
      <div class="simulation-box">
        <h3 class="sim-outer-title">${activeLesson.icon} ${loc(activeSim.title)}</h3>
        <p class="sim-outer-subtitle">${loc(activeSim.subtitle)}</p>

        <div class="simulated-phone sim-theme-${theme}">
          <div class="phone-top-speaker"></div>
          <div class="phone-screen-inner sim-screen-inner sim-screen-${theme}">
            ${headerTitle ? `
              <div class="sim-phone-header sim-header-${theme}">
                <div class="sim-phone-header-title">${headerTitle}</div>
                ${headerSub ? `<div class="sim-phone-header-sub">${headerSub}</div>` : ""}
              </div>
            ` : ""}

            ${renderCard(screen.card)}
            ${renderWidget(screen.widget)}
            ${renderElements(screen.elements)}

            <div id="sim-feedback-banner" class="sim-feedback-banner" role="status" aria-live="polite" style="display:none;"></div>
          </div>
        </div>
      </div>
    `;

    if (shouldSpeakPrompt && screen.spokenPrompt) {
      speakCalm(loc(screen.spokenPrompt));
    }
  }

  function renderCard(card) {
    if (!card) return "";
    const tone = card.tone || "neutral";
    return `
      <div class="sim-card sim-card-${tone}">
        ${card.badge ? `<div class="sim-card-badge">${loc(card.badge)}</div>` : ""}
        <div class="sim-card-icon">${card.icon || "📱"}</div>
        <div class="sim-card-title">${loc(card.title)}</div>
        ${card.highlightText ? `<div class="sim-card-amount">${loc(card.highlightText)}</div>` : ""}
        ${card.subtitle ? `<div class="sim-card-subtitle">${loc(card.subtitle)}</div>` : ""}
      </div>
    `;
  }

  function renderWidget(widget) {
    if (!widget) return "";

    if (widget.type === "dialer_display") {
      return `
        <div class="sim-dialer-wrap">
          <div class="sim-dial-display" id="sim-dial-value" aria-live="polite">${dialValue}</div>
          <button type="button" class="sim-quickfill-btn" onclick="GramaSim.dialPreset()">
            ✨ ${loc(widget.presetLabel)}
          </button>
          <div class="dialpad-grid sim-dialpad-grid">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9, "*", 0, "#"].map((k) => `
              <button type="button" class="dialpad-key sim-key-48" aria-label="${k}" onclick="GramaSim.dialKey('${k}')">${k}</button>
            `).join("")}
          </div>
          <div class="sim-dial-actions">
            <button type="button" class="btn-success sim-call-btn" aria-label="${loc(widget.callActionLabel)}" onclick="GramaSim.dialSubmit()">
              📞 <span>${loc(widget.callActionLabel)}</span>
            </button>
            <button type="button" class="btn-secondary sim-backspace-btn" aria-label="${loc(widget.backspaceLabel)}" onclick="GramaSim.dialBackspace()">
              ⌫
            </button>
          </div>
        </div>
      `;
    }

    if (widget.type === "pin_pad") {
      const len = widget.expectedLength || 4;
      const dots = Array.from({ length: len }, (_, i) => `<div class="pin-dot" id="sim-pdot-${i + 1}"></div>`).join("");
      return `
        <div class="sim-pin-wrap">
          <div class="sim-pin-prompt">${loc(widget.prompt)}</div>
          <div class="sim-pin-warning">${loc(widget.warning)}</div>
          <div class="pin-dots-display">${dots}</div>
          <div class="dialpad-grid sim-dialpad-grid">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map((k) => {
              if (k === "") return `<div></div>`;
              if (k === "⌫") {
                return `<button type="button" class="dialpad-key sim-key-48" aria-label="${window.t("simEraseDigit")}" onclick="GramaSim.pinBackspace()">⌫</button>`;
              }
              return `<button type="button" class="dialpad-key sim-key-48" onclick="GramaSim.pinKey('${k}')">${k}</button>`;
            }).join("")}
          </div>
          <button type="button" class="btn-success sim-touch-btn" style="width:100%; margin-top:8px;" onclick="GramaSim.pinConfirm()">
            ${loc(widget.confirmLabel)}
          </button>
        </div>
      `;
    }

    if (widget.type === "sms_thread") {
      return `
        <div class="sim-sms-wrap">
          <div class="sim-sms-thread" id="sim-sms-thread">
            <div class="sim-sms-bubble sim-sms-in">${loc(widget.incoming)}</div>
          </div>
          <div class="sim-sms-composer">
            <input type="text" id="sim-sms-input" class="sim-sms-input" aria-label="${window.t("smsMessage")}" value="${loc(widget.presetReply)}">
            <button type="button" class="btn-primary sim-touch-btn" style="width:100%; margin-top:8px;" onclick="GramaSim.smsSend()">
              ${loc(widget.sendLabel)}
            </button>
          </div>
        </div>
      `;
    }

    if (widget.type === "camera_viewfinder") {
      return `
        <div class="sim-cam-wrap">
          <div class="sim-cam-topbar">
            <button type="button" class="sim-cam-icon-btn" aria-label="${window.t("simCamFlashAria")}" onclick="GramaSim.camWrongTap()">⚡</button>
            <span class="sim-cam-mode-pill">HDR</span>
            <button type="button" class="sim-cam-icon-btn" aria-label="${window.t("simCamSettingsAria")}" onclick="GramaSim.camWrongTap()">⚙️</button>
          </div>
          <div class="sim-cam-subject" id="sim-cam-subject">
            <div class="sim-cam-subject-emoji">${widget.subjectIcon || "🌿"}</div>
            <div class="sim-cam-focus-tag">${loc(widget.focusLabel)}</div>
          </div>
          <div class="sim-cam-controls">
            <div class="sim-cam-thumb" id="sim-cam-thumb" aria-hidden="true"></div>
            <button type="button" class="sim-cam-shutter" aria-label="${loc(widget.shutterLabel)}" onclick="GramaSim.camSnap()"></button>
            <button type="button" class="sim-cam-icon-btn" aria-label="${window.t("simCamFlipAria")}" onclick="GramaSim.camWrongTap()">🔄</button>
          </div>
        </div>
      `;
    }

    return "";
  }

  function renderElements(elements) {
    if (!elements || elements.length === 0) return "";
    return `
      <div class="sim-elements-list">
        ${elements.map((el) => {
          const variant = el.variant || "secondary";
          const btnCls = variant === "primary" ? "btn-primary"
            : variant === "success" ? "btn-success"
            : variant === "danger" ? "btn-danger"
            : "btn-secondary";
          return `
            <button type="button" class="${btnCls} sim-element-btn" onclick="GramaSim.tapElement('${el.id}')">
              <span class="sim-el-icon">${el.icon || ""}</span>
              <span class="sim-el-text">
                <span class="sim-el-label">${loc(el.label)}</span>
                ${el.sublabel ? `<span class="sim-el-sublabel">${loc(el.sublabel)}</span>` : ""}
              </span>
            </button>
          `;
        }).join("")}
      </div>
    `;
  }

  function showFeedback(text, isWarning = true) {
    const banner = document.getElementById("sim-feedback-banner");
    if (banner) {
      banner.textContent = text;
      banner.className = `sim-feedback-banner ${isWarning ? "sim-fb-warn" : "sim-fb-ok"}`;
      banner.style.display = "block";
    }
    speakCalm(text);
  }

  function tapElement(elementId) {
    if (!activeSim || !activeScreenId) return;
    const screen = activeSim.screens[activeScreenId];
    if (!screen || !screen.elements) return;
    const el = screen.elements.find((x) => x.id === elementId);
    if (!el) return;

    if (el.action === "complete") {
      if (window.GramaLessons && window.GramaLessons.goToStage) {
        window.GramaLessons.goToStage(4);
      }
      return;
    }

    if (el.isCorrect === false) {
      const hintText = loc(el.spokenHint) || loc(el.feedback);
      if (el.nextScreen) {
        // Safe-failure flow: show calm hint, then transition to next screen
        if (hintText) speakCalm(hintText);
        goToScreen(el.nextScreen, !hintText);
      } else {
        showFeedback(loc(el.feedback) || hintText, true);
      }
      return;
    }

    if (el.nextScreen) {
      goToScreen(el.nextScreen, true);
    }
  }

  // Dialer widget handlers
  function dialKey(ch) {
    if (dialValue.length < 12) {
      dialValue += ch;
      const el = document.getElementById("sim-dial-value");
      if (el) el.textContent = dialValue;
    }
  }

  function dialBackspace() {
    if (dialValue.length > 0) {
      dialValue = dialValue.slice(0, -1);
      const el = document.getElementById("sim-dial-value");
      if (el) el.textContent = dialValue;
    }
  }

  function dialPreset() {
    const screen = activeSim && activeSim.screens[activeScreenId];
    const target = (screen && screen.widget && screen.widget.targetNumber) || "9876500001";
    dialValue = target;
    const el = document.getElementById("sim-dial-value");
    if (el) el.textContent = dialValue;
  }

  function dialSubmit() {
    const screen = activeSim && activeSim.screens[activeScreenId];
    const w = screen && screen.widget;
    if (!w) return;
    const minDigits = w.minDigits || 10;
    if (dialValue.length < minDigits) {
      showFeedback(loc(w.incompleteHint), true);
      return;
    }
    if (w.nextScreen) goToScreen(w.nextScreen, true);
  }

  // PIN widget handlers
  function pinKey(digit) {
    const screen = activeSim && activeSim.screens[activeScreenId];
    const maxLen = (screen && screen.widget && screen.widget.expectedLength) || 4;
    if (pinValue.length < maxLen) {
      pinValue += digit;
      updatePinDots(maxLen);
    }
  }

  function pinBackspace() {
    const screen = activeSim && activeSim.screens[activeScreenId];
    const maxLen = (screen && screen.widget && screen.widget.expectedLength) || 4;
    if (pinValue.length > 0) {
      pinValue = pinValue.slice(0, -1);
      updatePinDots(maxLen);
    }
  }

  function updatePinDots(maxLen) {
    for (let i = 1; i <= maxLen; i++) {
      const dot = document.getElementById(`sim-pdot-${i}`);
      if (dot) {
        dot.classList.toggle("filled", i <= pinValue.length);
      }
    }
  }

  function pinConfirm() {
    const screen = activeSim && activeSim.screens[activeScreenId];
    const w = screen && screen.widget;
    if (!w) return;
    const expected = w.expectedLength || 4;
    if (pinValue.length < expected) {
      showFeedback(loc(w.incompleteHint), true);
      return;
    }
    if (w.nextScreen) goToScreen(w.nextScreen, true);
  }

  // SMS widget handlers
  function smsSend() {
    const screen = activeSim && activeSim.screens[activeScreenId];
    const w = screen && screen.widget;
    if (!w) return;
    const input = document.getElementById("sim-sms-input");
    const val = input ? input.value.trim() : "";
    if (!val) {
      showFeedback(loc(w.emptyHint), true);
      return;
    }
    if (w.nextScreen) goToScreen(w.nextScreen, true);
  }

  // Camera widget handlers
  function camWrongTap() {
    const screen = activeSim && activeSim.screens[activeScreenId];
    const w = screen && screen.widget;
    if (w && w.wrongButtonHint) {
      showFeedback(loc(w.wrongButtonHint), true);
    }
  }

  function camSnap() {
    const screen = activeSim && activeSim.screens[activeScreenId];
    const w = screen && screen.widget;
    if (!w) return;
    const subject = document.getElementById("sim-cam-subject");
    if (subject) subject.style.opacity = "0.25";
    setTimeout(() => {
      if (w.nextScreen) goToScreen(w.nextScreen, true);
    }, 150);
  }

  return {
    hasSimulation,
    render,
    goToScreen,
    tapElement,
    dialKey,
    dialBackspace,
    dialPreset,
    dialSubmit,
    pinKey,
    pinBackspace,
    pinConfirm,
    smsSend,
    camWrongTap,
    camSnap
  };
})();

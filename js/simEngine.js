// GramaGuide — Data-Driven Phone Simulation Engine
// Renders mock phone screens with self-bundled SVG icons (48px+ tap targets),
// localized text labels, calm spoken hints, and safe-failure learning scenarios.

window.GramaSim = (function () {
  let activeLesson = null;
  let activeSim = null;
  let activeScreenId = null;
  let activeViewport = null;

  let dialValue = "";
  let pinValue = "";
  let mapVoiceEnabled = false;

  const ICON_FILES = {
    "phone-dialer": "assets/icons/sim/phone-dialer.svg",
    "call-end": "assets/icons/sim/call-end.svg",
    "messages-sms": "assets/icons/sim/messages-sms.svg",
    "camera": "assets/icons/sim/camera.svg",
    "settings": "assets/icons/sim/settings.svg",
    "contacts": "assets/icons/sim/contacts.svg",
    "lock-pin": "assets/icons/sim/lock-pin.svg",
    "wifi-signal": "assets/icons/sim/wifi-signal.svg",
    "shield-safe": "assets/icons/sim/shield-safe.svg",
    "alert-danger": "assets/icons/sim/alert-danger.svg",
    "link-web": "assets/icons/sim/link-web.svg",
    "check-success": "assets/icons/sim/check-success.svg",
    "retry-arrow": "assets/icons/sim/retry-arrow.svg",
    "crop-leaf": "assets/icons/sim/crop-leaf.svg",
    "upi-app": "assets/icons/sim/upi-app.svg",
    "whatsapp-lookalike": "assets/icons/sim/whatsapp-lookalike.svg",
    "maps-lookalike": "assets/icons/sim/maps-lookalike.svg",
    "map-route-schematic": "assets/icons/sim/map-route-schematic.svg",
    "video-call": "assets/icons/sim/video-call.svg",
    "mic-voice": "assets/icons/sim/mic-voice.svg",
    "playstore-lookalike": "assets/icons/sim/playstore-lookalike.svg",
    "khata-lookalike": "assets/icons/sim/khata-lookalike.svg",
    "calculator-app": "assets/icons/sim/calculator-app.svg",
    "social-profile": "assets/icons/sim/social-profile.svg",
    "qr-code": "assets/icons/sim/qr-code.svg",
    "bank-passbook": "assets/icons/sim/bank-passbook.svg",
    "shop-store": "assets/icons/sim/shop-store.svg",
    "lottery-gift": "assets/icons/sim/lottery-gift.svg",
    "power-bolt": "assets/icons/sim/power-bolt.svg",
    "forward-arrow": "assets/icons/sim/forward-arrow.svg",
    "news-verify": "assets/icons/sim/news-verify.svg"
  };

  function getLang() {
    return window.currentLang || localStorage.getItem("grama_lang") || "en";
  }

  function loc(obj, fallback = "") {
    if (!obj) return fallback;
    if (typeof obj === "string") return obj;
    const lang = getLang();
    return obj[lang] || obj.en || fallback;
  }

  function escapeAttr(str) {
    return String(str || "").replace(/"/g, "&quot;");
  }

  function renderSvgOrText(iconKey, className = "sim-svg-icon", altText = "") {
    if (!iconKey) return "";
    const src = ICON_FILES[iconKey];
    if (src) {
      return `<img src="${src}" class="${className}" alt="${escapeAttr(altText)}" loading="eager">`;
    }
    return `<span class="${className}-fallback" aria-hidden="true">${iconKey}</span>`;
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
    mapVoiceEnabled = false;
    goToScreen(sim.initialScreen || "start", false);
  }

  function renderComingSoon(viewport, lesson) {
    const lessonTitle = loc(lesson.title);
    viewport.innerHTML = `
      <div class="simulation-box">
        <div class="sim-coming-soon-card" role="region" aria-label="${window.t("simComingSoonTitle")}">
          <div class="sim-coming-soon-badge">${window.t("simComingSoonBadge")}</div>
          <div style="margin:12px 0;">${renderSvgOrText("settings", "sim-svg-card-icon", lessonTitle)}</div>
          <h3 class="sim-coming-soon-title">${window.t("simComingSoonTitle")}</h3>
          <p class="sim-coming-soon-lesson">${lessonTitle}</p>
          <p class="sim-coming-soon-desc">${window.t("simComingSoonDesc")}</p>
          <div style="display:flex; flex-direction:column; gap:10px; margin-top:18px;">
            <button type="button" class="btn-primary sim-touch-btn" aria-label="${escapeAttr(window.t("simReviewStepsBtn"))}" onclick="GramaLessons.goToStage(1)">
              ${window.t("simReviewStepsBtn")}
            </button>
            <button type="button" class="btn-secondary sim-touch-btn" aria-label="${escapeAttr(window.t("simComingSoonContinue"))}" onclick="GramaLessons.goToStage(4)">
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
    const headerIcon = screen.header && screen.header.icon ? screen.header.icon : "";

    activeViewport.innerHTML = `
      <div class="simulation-box">
        <h3 class="sim-outer-title">${loc(activeSim.title)}</h3>
        <p class="sim-outer-subtitle">${loc(activeSim.subtitle)}</p>

        <div class="simulated-phone sim-theme-${theme}">
          <div class="phone-top-speaker"></div>
          <div class="phone-screen-inner sim-screen-inner sim-screen-${theme}">
            ${headerTitle ? `
              <div class="sim-phone-header sim-header-${theme}">
                ${headerIcon ? `<div class="sim-header-icon-wrap">${renderSvgOrText(headerIcon, "sim-svg-header", headerTitle)}</div>` : ""}
                <div class="sim-header-text-wrap">
                  <div class="sim-phone-header-title">${headerTitle}</div>
                  ${headerSub ? `<div class="sim-phone-header-sub">${headerSub}</div>` : ""}
                </div>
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
    const titleStr = loc(card.title);
    return `
      <div class="sim-card sim-card-${tone}">
        ${card.badge ? `<div class="sim-card-badge">${loc(card.badge)}</div>` : ""}
        <div class="sim-card-icon">${renderSvgOrText(card.icon || "shield-safe", "sim-svg-card-icon", titleStr)}</div>
        <div class="sim-card-title">${titleStr}</div>
        ${card.highlightText ? `<div class="sim-card-amount">${loc(card.highlightText)}</div>` : ""}
        ${card.subtitle ? `<div class="sim-card-subtitle">${loc(card.subtitle)}</div>` : ""}
      </div>
    `;
  }

  function renderWidget(widget) {
    if (!widget) return "";

    if (widget.type === "dialer_display") {
      const callLbl = loc(widget.callActionLabel);
      const backLbl = loc(widget.backspaceLabel);
      const presetLbl = loc(widget.presetLabel);
      return `
        <div class="sim-dialer-wrap">
          <div class="sim-dial-display" id="sim-dial-value" aria-live="polite">${dialValue}</div>
          <button type="button" class="sim-quickfill-btn" aria-label="${escapeAttr(presetLbl)}" onclick="GramaSim.dialPreset()">
            ${presetLbl}
          </button>
          <div class="dialpad-grid sim-dialpad-grid">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9, "*", 0, "#"].map((k) => `
              <button type="button" class="dialpad-key sim-key-48" aria-label="${k}" onclick="GramaSim.dialKey('${k}')">${k}</button>
            `).join("")}
          </div>
          <div class="sim-dial-actions">
            <button type="button" class="btn-success sim-call-btn" aria-label="${escapeAttr(callLbl)}" onclick="GramaSim.dialSubmit()">
              ${renderSvgOrText("phone-dialer", "sim-svg-btn-icon", callLbl)}
              <span>${callLbl}</span>
            </button>
            <button type="button" class="btn-secondary sim-backspace-btn" aria-label="${escapeAttr(backLbl)}" onclick="GramaSim.dialBackspace()">
              ⌫
            </button>
          </div>
        </div>
      `;
    }

    if (widget.type === "pin_pad") {
      const len = widget.expectedLength || 4;
      const dots = Array.from({ length: len }, (_, i) => `<div class="pin-dot" id="sim-pdot-${i + 1}"></div>`).join("");
      const confirmLbl = loc(widget.confirmLabel);
      return `
        <div class="sim-pin-wrap">
          <div class="sim-pin-prompt">${loc(widget.prompt)}</div>
          <div class="sim-pin-warning">${loc(widget.warning)}</div>
          <div class="pin-dots-display">${dots}</div>
          <div class="dialpad-grid sim-dialpad-grid">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map((k) => {
              if (k === "") return `<div></div>`;
              if (k === "⌫") {
                return `<button type="button" class="dialpad-key sim-key-48" aria-label="${escapeAttr(window.t("simEraseDigit"))}" onclick="GramaSim.pinBackspace()">⌫</button>`;
              }
              return `<button type="button" class="dialpad-key sim-key-48" aria-label="${k}" onclick="GramaSim.pinKey('${k}')">${k}</button>`;
            }).join("")}
          </div>
          <button type="button" class="btn-success sim-element-btn" aria-label="${escapeAttr(confirmLbl)}" onclick="GramaSim.pinConfirm()">
            ${renderSvgOrText("check-success", "sim-svg-btn-icon", confirmLbl)}
            <span class="sim-el-label">${confirmLbl}</span>
          </button>
        </div>
      `;
    }

    if (widget.type === "sms_thread") {
      const sendLbl = loc(widget.sendLabel);
      return `
        <div class="sim-sms-wrap">
          <div class="sim-sms-thread" id="sim-sms-thread">
            <div class="sim-sms-bubble sim-sms-in">${loc(widget.incoming)}</div>
          </div>
          <div class="sim-sms-composer">
            <input type="text" id="sim-sms-input" class="sim-sms-input" aria-label="${escapeAttr(window.t("smsMessage"))}" value="${escapeAttr(loc(widget.presetReply))}">
            <button type="button" class="btn-primary sim-element-btn" style="margin-top:8px;" aria-label="${escapeAttr(sendLbl)}" onclick="GramaSim.smsSend()">
              ${renderSvgOrText("messages-sms", "sim-svg-btn-icon", sendLbl)}
              <span class="sim-el-label">${sendLbl}</span>
            </button>
          </div>
        </div>
      `;
    }

    if (widget.type === "camera_viewfinder") {
      const focusLbl = loc(widget.focusLabel);
      const shutterLbl = loc(widget.shutterLabel);
      const subjectIcon = widget.subjectIcon || "crop-leaf";
      return `
        <div class="sim-cam-wrap">
          <div class="sim-cam-topbar">
            <button type="button" class="sim-cam-icon-btn" aria-label="${escapeAttr(window.t("simCamFlashAria"))}" onclick="GramaSim.camWrongTap()">
              ${renderSvgOrText("power-bolt", "sim-svg-cam-ctrl", window.t("simCamFlashAria"))}
            </button>
            <span class="sim-cam-mode-pill">HDR</span>
            <button type="button" class="sim-cam-icon-btn" aria-label="${escapeAttr(window.t("simCamSettingsAria"))}" onclick="GramaSim.camWrongTap()">
              ${renderSvgOrText("settings", "sim-svg-cam-ctrl", window.t("simCamSettingsAria"))}
            </button>
          </div>
          <div class="sim-cam-subject" id="sim-cam-subject">
            <div class="sim-cam-subject-art">${renderSvgOrText(subjectIcon, "sim-svg-cam-subject", focusLbl)}</div>
            <div class="sim-cam-focus-tag">${focusLbl}</div>
          </div>
          <div class="sim-cam-controls">
            <div class="sim-cam-thumb" id="sim-cam-thumb" aria-hidden="true"></div>
            <button type="button" class="sim-cam-shutter" aria-label="${escapeAttr(shutterLbl)}" onclick="GramaSim.camSnap()"></button>
            <button type="button" class="sim-cam-icon-btn" aria-label="${escapeAttr(window.t("simCamFlipAria"))}" onclick="GramaSim.camWrongTap()">
              ${renderSvgOrText("retry-arrow", "sim-svg-cam-ctrl", window.t("simCamFlipAria"))}
            </button>
          </div>
          <div class="sim-cam-shutter-caption">${shutterLbl}</div>
        </div>
      `;
    }

    if (widget.type === "map_route") {
      const disclaimer = loc(widget.disclaimer);
      const routeMeta = loc(widget.routeMeta);
      const voiceLabel = mapVoiceEnabled ? loc(widget.voiceOnLabel) : loc(widget.voiceOffLabel);
      return `
        <div class="sim-map-widget">
          <div class="sim-map-frame">
            ${renderSvgOrText("map-route-schematic", "sim-map-schematic-img", disclaimer)}
            <div class="sim-map-meta">${routeMeta}</div>
          </div>
          <div class="sim-map-disclaimer" role="note">${disclaimer}</div>
          <button type="button" id="sim-map-voice-toggle" class="${mapVoiceEnabled ? "btn-success" : "btn-secondary"} sim-element-btn sim-map-voice-btn" aria-pressed="${mapVoiceEnabled ? "true" : "false"}" aria-label="${escapeAttr(voiceLabel)}" onclick="GramaSim.toggleMapVoice()">
            <span class="sim-el-label">${voiceLabel}</span>
          </button>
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
          const labelStr = loc(el.label);
          return `
            <button type="button" class="${btnCls} sim-element-btn" aria-label="${escapeAttr(labelStr)}" onclick="GramaSim.tapElement('${el.id}')">
              ${el.icon ? `<span class="sim-el-icon-wrap">${renderSvgOrText(el.icon, "sim-svg-btn-icon", labelStr)}</span>` : ""}
              <span class="sim-el-text">
                <span class="sim-el-label">${labelStr}</span>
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

  function toggleMapVoice() {
    const screen = activeSim && activeSim.screens[activeScreenId];
    const w = screen && screen.widget;
    if (!w || w.type !== "map_route") return;
    mapVoiceEnabled = !mapVoiceEnabled;
    const btn = document.getElementById("sim-map-voice-toggle");
    const newLabel = mapVoiceEnabled ? loc(w.voiceOnLabel) : loc(w.voiceOffLabel);
    if (btn) {
      btn.className = `${mapVoiceEnabled ? "btn-success" : "btn-secondary"} sim-element-btn sim-map-voice-btn`;
      btn.setAttribute("aria-pressed", mapVoiceEnabled ? "true" : "false");
      btn.setAttribute("aria-label", newLabel);
      const lblSpan = btn.querySelector(".sim-el-label");
      if (lblSpan) lblSpan.textContent = newLabel;
    }
    const msg = mapVoiceEnabled ? loc(w.voiceOnFeedback) : loc(w.voiceOffFeedback);
    showFeedback(msg, !mapVoiceEnabled);
  }

  return {
    ICON_FILES,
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
    camSnap,
    toggleMapVoice
  };
})();

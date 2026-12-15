// GramaGuide — Lesson Engine: SEE → HEAR → TRY → COMPLETE
// Delegates interactive Stage 3 (TRY) simulators to js/simEngine.js (GramaSim)

window.GramaLessons = (function() {
  let currentLesson = null;
  let currentStepIndex = 0;
  let currentStage = 1; // 1: SEE, 2: HEAR, 3: TRY, 4: COMPLETE
  let isShowMeMode = false;

  // Render a specific lesson
  function renderLesson(lessonId, container) {
    const lesson = (window.LESSONS_DATA || []).find(l => l.id === lessonId);
    if (!lesson) {
      container.innerHTML = `<p style="padding:20px;">${window.t("lessonNotFound")} <a href="#learn">${window.t("backToLessons")}</a></p>`;
      return;
    }

    currentLesson = lesson;
    currentStepIndex = 0;
    currentStage = 1;

    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";
    const title = lesson.title[lang] || lesson.title.en;
    const desc = lesson.description[lang] || lesson.description.en;

    container.innerHTML = `
      <div class="lesson-view-container" id="active-lesson-shell">
        <div class="lesson-top-bar">
          <button class="btn-back" onclick="window.location.hash='#learn'">
            ← ${window.t("backToLessons")}
          </button>
          <button class="mode-toggle-btn" id="show-me-toggle-btn" onclick="GramaLessons.toggleShowMeMode()">
            ${isShowMeMode ? window.t("normalMode") : window.t("showMeMode")}
          </button>
        </div>

        <div class="lesson-title-area">
          <div class="lesson-main-icon">${lesson.icon}</div>
          <div>
            <h2>${title}</h2>
            <p style="color:var(--color-text-muted); font-weight:600;">${desc}</p>
          </div>
        </div>

        <!-- 4 Stage Pills Indicator -->
        <div class="stages-stepper">
          <div class="stage-pill active" id="stage-pill-1" onclick="GramaLessons.goToStage(1)">${window.t("stageSee")}</div>
          <div class="stage-pill" id="stage-pill-2" onclick="GramaLessons.goToStage(2)">${window.t("stageHear")}</div>
          <div class="stage-pill" id="stage-pill-3" onclick="GramaLessons.goToStage(3)">${window.t("stageTry")}</div>
          <div class="stage-pill" id="stage-pill-4" onclick="GramaLessons.goToStage(4)">${window.t("stageComplete")}</div>
        </div>

        <!-- Stage Dynamic Content View -->
        <div id="stage-content-viewport">
          <!-- Rendered by updateStageView() -->
        </div>

        <!-- Safety Rule Warning Box -->
        <div class="safety-warning-box">
          <div class="warn-icon">🛡️</div>
          <div>
            <div style="font-weight:800; color:#E65100; font-size:0.95rem;">${window.t("safetyTipHeading")}</div>
            <div style="font-weight:700; color:#3E2723;">${lesson.safetyTip[lang] || lesson.safetyTip.en}</div>
          </div>
        </div>
      </div>
    `;

    updateStageView();
  }

  function goToStage(stageNum) {
    currentStage = stageNum;
    for (let i = 1; i <= 4; i++) {
      const pill = document.getElementById(`stage-pill-${i}`);
      if (pill) {
        pill.classList.remove("active", "completed");
        if (i < stageNum) pill.classList.add("completed");
        if (i === stageNum) pill.classList.add("active");
      }
    }
    updateStageView();
  }

  function toggleShowMeMode() {
    isShowMeMode = !isShowMeMode;
    const btn = document.getElementById("show-me-toggle-btn");
    if (btn) btn.textContent = isShowMeMode ? window.t("normalMode") : window.t("showMeMode");
    updateStageView();
  }

  // Update View based on Stage
  function updateStageView() {
    const viewport = document.getElementById("stage-content-viewport");
    if (!viewport || !currentLesson) return;

    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";

    // STAGE 1: SEE
    if (currentStage === 1) {
      if (isShowMeMode) {
        // Show Me Mode: Pure icon sequences and large numbers with zero reading barrier
        let iconFlowHtml = currentLesson.steps.map(s => `
          <div style="display:inline-flex; flex-direction:column; align-items:center; margin:12px;">
            <div style="font-size:2rem; font-weight:900; color:var(--color-primary);">${s.num}️⃣</div>
            <div style="font-size:4rem;">${getVisualIcon(s.visual)}</div>
          </div>
        `).join(`<div style="display:inline-block; font-size:2.5rem; color:var(--color-border); vertical-align:middle;">➔</div>`);

        viewport.innerHTML = `
          <div class="step-visual-card">
            <div style="font-size:1.4rem; font-weight:800; margin-bottom:16px;">👀 ${window.t("showMeMode")}</div>
            <div style="display:flex; flex-wrap:wrap; justify-content:center; align-items:center;">
              ${iconFlowHtml}
            </div>
            <div style="margin-top:24px;">
              <button class="btn-primary" onclick="GramaLessons.goToStage(2)">
                ${window.t("stageHear")} ➔
              </button>
            </div>
          </div>
        `;
      } else {
        const step = currentLesson.steps[currentStepIndex];
        const stepTitle = step.title[lang] || step.title.en;
        const stepDesc = step.desc[lang] || step.desc.en;

        viewport.innerHTML = `
          <div class="step-visual-card">
            <div class="step-visual-icon">${getVisualIcon(step.visual)}</div>
            <span class="step-num-badge">${window.t("step")} ${step.num} ${window.t("ofText")} ${currentLesson.steps.length}</span>
            <h3 class="step-heading">${stepTitle}</h3>
            <p class="step-explanation">${stepDesc}</p>
            <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
              ${currentStepIndex > 0 ? `<button class="btn-secondary" onclick="GramaLessons.prevStep()">← ${window.t("prevStep")}</button>` : ""}
              ${currentStepIndex < currentLesson.steps.length - 1 ? 
                `<button class="btn-primary" onclick="GramaLessons.nextStep()">${window.t("nextStep")} →</button>` : 
                `<button class="btn-success" onclick="GramaLessons.goToStage(2)">${window.t("stageHear")} ➔</button>`
              }
            </div>
          </div>
        `;
      }
    }

    // STAGE 2: HEAR
    else if (currentStage === 2) {
      const voiceNarrative = currentLesson.voiceText[lang] || currentLesson.voiceText.en;
      viewport.innerHTML = `
        <div class="step-visual-card">
          <div class="step-visual-icon">🔊</div>
          <h3 class="step-heading">${window.t("hearInstructionsAloud")}</h3>
          <p class="step-explanation" style="font-size:1.25rem; color:#2E7D32; font-weight:700;">"${voiceNarrative}"</p>
          <div class="audio-action-bar">
            <button class="audio-btn-large" onclick="GramaLessons.speakStageHearText()">
              🔊 <span class="voice-btn-indicator">${window.t("listenVoice")}</span>
            </button>
            <button class="btn-secondary" onclick="GramaVoice.stopSpeaking()">
              ⏹️ ${window.t("voiceStop")}
            </button>
          </div>
          <div style="margin-top:20px;">
            <button class="btn-primary" onclick="GramaLessons.goToStage(3)">
              ${window.t("stageTry")} (${window.t("trySimulationBtn")}) ➔
            </button>
          </div>
        </div>
      `;
    }

    // STAGE 3: TRY (Interactive Sandbox Simulators)
    else if (currentStage === 3) {
      renderSimulationSandbox(viewport, currentLesson);
    }

    // STAGE 4: COMPLETE
    else if (currentStage === 4) {
      // Mark completed in IndexedDB
      if (window.GramaProgress) {
        window.GramaProgress.markLessonCompleted(currentLesson.id);
      }

      viewport.innerHTML = `
        <div class="celebration-screen">
          <div class="celebration-icon">🎉</div>
          <h2 style="font-size:2.2rem; font-weight:900; color:var(--color-secondary); margin:12px 0;">
            ${window.t("lessonCompletedCongrats")}
          </h2>
          <p style="font-size:1.3rem; font-weight:700; color:var(--color-text-muted); margin-bottom:24px;">
            ${window.t("lessonCompletedSub")}
          </p>
          <div style="display:flex; justify-content:center; gap:16px; flex-wrap:wrap;">
            <button class="btn-primary" onclick="GramaLessons.goToNextLesson()">
              ${window.t("continueNextLesson")} ➔
            </button>
            <button class="btn-secondary" onclick="window.location.hash='#learn'">
              ${window.t("backToLessons")}
            </button>
          </div>
        </div>
      `;
    }

    // Automatic Voice Assistant: Narrate active stage & step aloud
    if (window.GramaVoice && window.GramaVoice.narrateLessonStep) {
      window.GramaVoice.narrateLessonStep(currentLesson, currentStage, currentStepIndex);
    }
  }

  function nextStep() {
    if (currentStepIndex < currentLesson.steps.length - 1) {
      currentStepIndex++;
      updateStageView();
    }
  }

  function prevStep() {
    if (currentStepIndex > 0) {
      currentStepIndex--;
      updateStageView();
    }
  }

  function goToNextLesson() {
    const all = window.LESSONS_DATA || [];
    const idx = all.findIndex(l => l.id === currentLesson.id);
    if (idx !== -1 && idx < all.length - 1) {
      window.location.hash = `#lesson/${all[idx + 1].id}`;
    } else {
      window.location.hash = "#learn";
    }
  }

  // Visual helper for icons
  function getVisualIcon(type) {
    const map = {
      phone_icon: "📞",
      keypad: "🔢",
      calling: "📲",
      end_call: "🔴",
      sms_icon: "💬",
      contact_select: "👤",
      type_box: "⌨️",
      send_arrow: "➡️",
      camera_icon: "📷",
      camera_aim: "🎯",
      shutter_tap: "⚪",
      gallery_view: "🖼️",
      vol_buttons: "🔊",
      swipe_down: "⬇️",
      brightness_bar: "☀️",
      settings_gear: "⚙️",
      lock_symbol: "🔒",
      pin_entry: "🔢",
      data_wifi_icons: "📶",
      data_toggle: "🔄",
      wifi_toggle: "📡",
      chrome_icon: "🌐",
      address_bar: "🔍",
      ssl_lock: "🔒",
      mic_icon: "🎤",
      listening_wave: "〰️",
      voice_query: "🗣️",
      file_types: "📄",
      download_arrow: "📥",
      files_folder: "📁",
      playstore_icon: "🛍️",
      app_ratings: "⭐",
      install_btn: "🟢",
      bank_to_bank: "🏦",
      clock_247: "⏰",
      zero_fee: "🆓",
      scan_icon: "📷",
      qr_frame: "🔲",
      verify_name: "✅",
      check_receiver: "👤",
      enter_amount: "💵",
      pin_pad: "🔢",
      success_tick: "🎉",
      send_money_pin: "📤",
      receive_no_pin: "📥",
      scam_exposed: "🚨",
      check_bal_btn: "🏦",
      bank_list: "🏛️",
      pin_pad_secure: "🔐",
      otp_sms: "📩",
      nobody_icon: "🚫",
      hangup_call: "📴",
      free_money_flag: "🚩",
      trap_fee: "⚠️",
      block_number: "⛔",
      link_sample: "🔗",
      gov_domain: "🏛️",
      check_detector: "🕵️",
      fear_tactic: "⏱️",
      screen_share_warn: "🛑",
      visit_office: "🏢",
      profile_lock: "🔐",
      duplicate_friend: "👥",
      permission_logic: "🛡️",
      permission_dialog: "✋",
      permission_toggle: "⚙️",
      open_wifi: "⚠️",
      switch_to_data: "📶",
      call_1930: "🆘",
      block_bank: "🏛️",
      save_utr: "📝",
      digilocker_icon: "🪪",
      aadhaar_auth: "🔐",
      issued_docs: "📜",
      ration_app: "🍚",
      entitlement_screen: "🌾",
      quota_table: "📊",
      pmkisan_web: "🌾",
      farmer_corner: "👨‍🌾",
      ekyc_check: "✅",
      ayushman_icon: "🏥",
      hospital_search: "🔎",
      mitra_desk: "🤝",
      bhulekh_web: "🗺️",
      village_select: "🏡",
      survey_num: "📐",
      weather_widget: "🌦️",
      rain_percent: "🌧️",
      wind_speed: "💨",
      enam_logo: "💰",
      crop_select: "🌾",
      price_compare: "⚖️",
      leaf_focus: "🌿",
      shadow_shot: "📷",
      send_agri: "📲",
      dial_1800: "☎️",
      language_press: "🌐",
      agri_expert: "👨‍🔬",
      seed_tag: "🏷️",
      tax_invoice: "🧾",
      bag_barcode: "🔲",
      qr_standee: "🏪",
      soundbox_speaker: "🔊",
      add_customer: "👤",
      khata_buttons: "📒",
      due_customer: "⏳",
      reminder_preview: "💬",
      wipe_lens: "✨",
      sun_light: "☀️",
      status_post: "📲",
      fake_screen: "🛑",
      real_soundbox: "🔊",
      bank_sms_verify: "📩",
      chat_open: "💬",
      video_cam_btn: "📹",
      flip_cam: "🔄",
      green_mic: "🎙️",
      holding_mic: "🔴",
      slide_cancel: "🗑️",
      paperclip_icon: "📎",
      location_pin: "📍",
      send_current_loc: "📤",
      storage_warn: "💾",
      mute_group: "🔕",
      forward_arrow: "⏩",
      newspaper_check: "📰",
      break_chain: "🛑",
      maps_icon: "🗺️",
      maps_mic: "🎤",
      directions_btn: "🧭",
      start_nav: "🟢",
      speaker_on: "🔊",
      pocket_guide: "👖",
      nav_start_trip: "🚗",
      swipe_up_menu: "⬆️",
      trip_shared: "👨‍👩‍👧",
      brain_chip: "🤖",
      phone_ai: "📱",
      verify_ai: "🧐",
      assistant_dots: "🌈",
      speak_command: "🗣️",
      auto_action: "⚡",
      lens_icon: "🔍",
      lens_translate: "🌐",
      translated_text: "✨",
      specific_prompt: "✍️",
      native_input: "🗣️",
      voice_clone_alert: "🎭",
      secret_word: "🔑",
      call_back_direct: "📞"
    };
    return map[type] || "📱";
  }

  // =========================================================================
  // SIMULATOR RENDERING (TRY Step Sandbox — Data-Driven via GramaSim)
  // =========================================================================
  function renderSimulationSandbox(viewport, lesson) {
    if (window.GramaSim && window.GramaSim.render) {
      window.GramaSim.render(viewport, lesson);
      return;
    }

    viewport.innerHTML = `
      <div class="simulation-box">
        <div class="sim-coming-soon-card">
          <h3 class="sim-coming-soon-title">${window.t("simComingSoonTitle")}</h3>
          <p class="sim-coming-soon-desc">${window.t("simComingSoonDesc")}</p>
          <button class="btn-secondary sim-touch-btn" onclick="GramaLessons.goToStage(4)">
            ${window.t("simComingSoonContinue")} ➔
          </button>
        </div>
      </div>
    `;
  }

  function speakStageHearText() {
    if (!currentLesson) return;
    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";
    const voiceNarrative = (currentLesson.voiceText && (currentLesson.voiceText[lang] || currentLesson.voiceText.en)) || "";
    if (window.GramaVoice && window.GramaVoice.speakText) {
      window.GramaVoice.speakText(voiceNarrative, lang);
    }
  }

  return {
    renderLesson,
    goToStage,
    toggleShowMeMode,
    nextStep,
    prevStep,
    goToNextLesson,
    speakStageHearText
  };
})();

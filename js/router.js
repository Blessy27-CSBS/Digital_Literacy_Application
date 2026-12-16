// GramaGuide — Hash-Based View Router
// Handles Home, Learn, Lesson Detail, Practice, Scam Detector, Phone Doctor, Family Mode, Progress, Settings

window.GramaRouter = (function() {
  let currentTipIndex = Math.floor(Math.random() * (window.DAILY_TIPS_DATA ? window.DAILY_TIPS_DATA.length : 32));
  let activeDoctorIssueId = null;
  let activeDoctorStepIndex = 0;
  let selectedLearnerAvatar = "🌾";
  let selfCheckTiming = "before";
  let selfCheckAnswers = [null, null, null];
  let selfCheckJustSaved = false;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initRouter() {
    window.addEventListener("hashchange", renderRoute);
    renderRoute();
  }

  function renderRoute() {
    const hash = window.location.hash || "#home";
    const viewport = document.getElementById("main-router-viewport");
    if (!viewport) return;

    // Update active nav links (both desktop sidebar and mobile bottom nav)
    updateNavSelection(hash);

    window.scrollTo(0, 0);

    // Route matching
    if (hash === "" || hash === "#" || hash === "#home") {
      renderHomeScreen(viewport);
    } else if (hash.startsWith("#lesson/")) {
      const lessonId = hash.replace("#lesson/", "");
      if (window.GramaLessons) {
        window.GramaLessons.renderLesson(lessonId, viewport);
      }
    } else if (hash.startsWith("#learn")) {
      const cat = hash.includes("/") ? hash.split("/")[1] : null;
      renderLearnScreen(viewport, cat);
    } else if (hash === "#practice") {
      renderPracticeScreen(viewport);
    } else if (hash === "#scam-detector" || hash === "#scam") {
      renderScamDetectorScreen(viewport);
    } else if (hash === "#phone-doctor" || hash === "#doctor") {
      renderPhoneDoctorScreen(viewport);
    } else if (hash === "#family") {
      renderFamilyScreen(viewport);
    } else if (hash === "#progress") {
      renderProgressScreen(viewport);
    } else if (hash === "#settings") {
      renderSettingsScreen(viewport);
    } else if (hash === "#more") {
      renderMoreScreen(viewport);
    } else {
      renderHomeScreen(viewport);
    }

    // Automatic Voice Assistant: Announce and guide the user on the active screen
    if (window.GramaVoice && window.GramaVoice.autoNarrateRoute) {
      window.GramaVoice.autoNarrateRoute(hash);
    }
  }

  function updateNavSelection(hash) {
    const routeKey = hash.split("/")[0].replace("#", "") || "home";
    const moreRoutes = ["more", "phone-doctor", "doctor", "family", "progress", "settings"];

    document.querySelectorAll(".nav-item").forEach(el => {
      const href = el.getAttribute("href");
      if (href && href.startsWith(`#${routeKey}`)) {
        el.classList.add("active");
      } else {
        el.classList.remove("active");
      }
    });

    document.querySelectorAll(".mobile-nav-link").forEach(el => {
      const href = el.getAttribute("href");
      const isMoreMatch = href === "#more" && moreRoutes.includes(routeKey);
      if ((href && href.startsWith(`#${routeKey}`)) || isMoreMatch) {
        el.classList.add("active");
      } else {
        el.classList.remove("active");
      }
    });
  }

  // =========================================================================
  // 1. HOME SCREEN
  // =========================================================================
  function renderHomeScreen(viewport) {
    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";
    const tips = window.DAILY_TIPS_DATA || [];
    const currentTip = tips[currentTipIndex % tips.length] || { tip: { en: "Always verify receiver name before sending UPI." }, icon: "🔐" };
    const tipText = currentTip.tip[lang] || currentTip.tip.en;

    // Merged 5 categories (no single-lesson categories) with mobile-app launcher SVG icons
    const categories = [
      { id: "phone_internet", iconSvg: "assets/icons/sim/phone-dialer.svg", title: window.t("cat_phone_internet"), desc: window.t("cat_phone_internet_desc") },
      { id: "payments", iconSvg: "assets/icons/sim/upi-app.svg", title: window.t("cat_payments"), desc: window.t("cat_payments_desc") },
      { id: "safety", iconSvg: "assets/icons/sim/shield-safe.svg", title: window.t("cat_safety"), desc: window.t("cat_safety_desc") },
      { id: "daily_life", iconSvg: "assets/icons/sim/whatsapp-lookalike.svg", title: window.t("cat_daily_life"), desc: window.t("cat_daily_life_desc") },
      { id: "business", iconSvg: "assets/icons/sim/khata-lookalike.svg", title: window.t("cat_business"), desc: window.t("cat_business_desc") }
    ];

    // Priority ordering based on user interests from onboarding
    const savedInterests = JSON.parse(localStorage.getItem("grama_user_interests") || "[]");
    if (savedInterests.length > 0) {
      categories.sort((a, b) => {
        const aHas = savedInterests.includes(a.id);
        const bHas = savedInterests.includes(b.id);
        if (aHas && !bHas) return -1;
        if (!aHas && bHas) return 1;
        return 0;
      });
    }

    // Calculate completed stats strictly against active curriculum (never > total active lessons)
    const completedList = window.GramaProgress
      ? (window.GramaProgress.getActiveCompletedList ? window.GramaProgress.getActiveCompletedList() : window.GramaProgress.getLocalProgressList())
      : [];
    const allLessons = window.LESSONS_DATA || [];
    const confScore = localStorage.getItem(getScopedKey("grama_confidence_score")) || "0";
    const levelKey = localStorage.getItem(getScopedKey("grama_user_level")) || "levelBeginner";

    const missionInfo = (window.GramaMissions && window.GramaMissions.getMissionForDate)
      ? window.GramaMissions.getMissionForDate()
      : null;
    const todayMission = missionInfo && missionInfo.mission;
    const missionDoneToday = window.GramaProgress && window.GramaProgress.isMissionDoneToday
      ? window.GramaProgress.isMissionDoneToday()
      : false;
    const missionDaysCount = window.GramaProgress && window.GramaProgress.getMissionDatesCompleted
      ? window.GramaProgress.getMissionDatesCompleted().length
      : 0;
    const profiles = window.GramaProgress && window.GramaProgress.getProfiles ? window.GramaProgress.getProfiles() : [];
    const activePid = window.GramaProgress && window.GramaProgress.getActiveProfileId ? window.GramaProgress.getActiveProfileId() : "default";
    const activeProf = profiles.find((p) => p.id === activePid) || profiles[0];

    const missionTitle = todayMission ? (todayMission.title[lang] || todayMission.title.en) : "";
    const missionTask = todayMission ? (todayMission.task[lang] || todayMission.task.en) : "";

    viewport.innerHTML = `
      <!-- Hero Section -->
      <div class="hero-card">
        <div class="hero-text">
          ${activeProf && profiles.length > 1 ? `<div class="active-profile-pill">${escapeHtml(activeProf.avatar || "🌾")} ${escapeHtml(activeProf.name)}</div>` : ""}
          <h2>${window.t("heroTitle")}</h2>
          <p>${window.t("heroSubtitle")}</p>
          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <a href="#learn" class="btn-primary">
              ${window.t("startLearningAction")}
            </a>
            <a href="#scam-detector" class="btn-secondary">
              ${window.t("checkMessageAction")}
            </a>
          </div>
        </div>
        <div class="hero-illustration">🌾📱</div>
      </div>

      <!-- Digital Confidence Bar -->
      <div class="confidence-card">
        <div class="confidence-header">
          <div class="confidence-title">
            💪 ${window.t("digitalConfidence")}
          </div>
          <span class="confidence-level-badge" id="confidence-level-badge">${window.t(levelKey)}</span>
        </div>
        <div class="progress-track">
          <div class="progress-bar-fill" id="confidence-progress-bar" style="width:${confScore}%;"></div>
        </div>
        <div class="confidence-stats">
          <span>${window.t("confidenceScoreLabel")} <strong id="confidence-number">${confScore} / 100</strong></span>
          <span>${window.t("completedLabel")} <strong id="stats-completed-count">${completedList.length}</strong> / ${allLessons.length}</span>
        </div>
      </div>

      <!-- Daily Real-World Mission (Replaces passive tip; reveals safety tip when done) -->
      <div class="tip-banner mission-banner ${missionDoneToday ? "mission-done" : ""}" id="daily-mission-card">
        <div class="tip-icon">${todayMission ? todayMission.icon : "🎯"}</div>
        <div class="tip-content">
          <div class="mission-header-row">
            <div class="tip-heading">🎯 ${window.t("dailyMissionTitle")}</div>
            <span class="mission-streak-pill" id="mission-days-done">🔥 ${missionDaysCount} ${window.t("missionDaysDoneLabel")}</span>
          </div>
          <div class="mission-task-title" id="daily-mission-title">${escapeHtml(missionTitle)}</div>
          <div class="tip-text mission-task-desc" id="daily-mission-text">${escapeHtml(missionTask)}</div>
          <div class="tip-actions">
            <button type="button" class="btn-small mission-action-btn" onclick="GramaVoice.speakText((document.getElementById('daily-mission-title')?.textContent || '') + '. ' + (document.getElementById('daily-mission-text')?.textContent || ''))">
              🔊 ${window.t("missionListenBtn")}
            </button>
            ${missionDoneToday ? `
              <span class="mission-completed-pill" id="mission-done-badge">${window.t("missionCompletedBadge")}</span>
            ` : `
              <button type="button" id="btn-daily-mission-done" class="btn-success mission-done-btn" onclick="GramaRouter.completeDailyMission('${todayMission ? todayMission.id : "daily"}')">
                ${window.t("missionDoneBtn")}
              </button>
            `}
          </div>

          ${missionDoneToday ? `
            <div class="mission-unlocked-tip" id="mission-unlocked-tip-box">
              <div class="tip-heading" style="margin-bottom:4px;">💡 ${window.t("missionTipUnlockedTitle")}</div>
              <div class="tip-text" id="daily-tip-text" style="font-size:1rem;">"${escapeHtml(tipText)}"</div>
              <div class="tip-actions" style="margin-top:8px;">
                <button type="button" class="btn-small" onclick="GramaVoice.speakText(document.getElementById('daily-tip-text').textContent)">
                  🔊 ${window.t("listenTip")}
                </button>
                <button type="button" class="btn-small" onclick="GramaRouter.rotateDailyTip()">
                  🔄 ${window.t("nextTip")}
                </button>
              </div>
            </div>
          ` : ""}
        </div>
      </div>

      <!-- Offline Search Bar -->
      <div class="search-container">
        <span class="search-icon-inside">🔍</span>
        <input type="text" id="search-input" class="search-input" aria-label="${window.t("searchPlaceholder")}" placeholder="${window.t("searchPlaceholder")}" oninput="GramaRouter.handleSearch(this.value)">
      </div>

      <div id="search-results-area" style="display:none; margin-bottom:30px;">
        <h3 class="section-title">${window.t("searchResultsTitle")}</h3>
        <div class="categories-grid" id="search-results-grid"></div>
      </div>

      <!-- Learning Categories Grid -->
      <h3 class="section-title">📚 ${window.t("categoriesTitle")}</h3>
      <div class="categories-grid">
        ${categories.map(cat => {
          const totalInCat = allLessons.filter(l => l.category === cat.id).length;
          const completedInCat = completedList.filter(id => {
            const l = allLessons.find(x => x.id === id);
            return l && l.category === cat.id;
          }).length;
          const pct = totalInCat > 0 ? Math.round((completedInCat / totalInCat) * 100) : 0;
          const isAllDone = totalInCat > 0 && completedInCat === totalInCat;

          return `
            <a href="#learn/${cat.id}" class="cat-card ${isAllDone ? "is-completed" : ""}" aria-label="${cat.title}">
              <div class="cat-card-top-meta">
                <span class="cat-badge ${isAllDone ? "badge-completed" : "badge-start"}">
                  ${isAllDone ? "✅ " + window.t("completedBadge") : `${completedInCat}/${totalInCat} ${window.t("finishedLabel")}`}
                </span>
                <span class="cat-difficulty-pill">
                  ${pct}% ${window.t("learnedLabel")}
                </span>
              </div>
              <div class="cat-card-header">
                <div class="cat-icon-box"><img src="${cat.iconSvg}" class="app-card-svg" alt="" aria-hidden="true"></div>
                <div class="cat-title-wrap">
                  <h3 class="cat-title">${cat.title}</h3>
                </div>
              </div>
              <p class="cat-desc">${cat.desc}</p>
              <div class="cat-card-footer">
                <span class="cat-action-text">${window.t("startLearningAction")}</span>
                <span class="cat-arrow-circle">➔</span>
              </div>
            </a>
          `;
        }).join("")}
      </div>
    `;
  }

  function rotateDailyTip() {
    currentTipIndex++;
    const tips = window.DAILY_TIPS_DATA || [];
    const tip = tips[currentTipIndex % tips.length];
    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";
    const el = document.getElementById("daily-tip-text");
    if (el) el.textContent = `"${tip.tip[lang] || tip.tip.en}"`;
  }

  async function completeDailyMission(missionId) {
    if (window.GramaProgress && window.GramaProgress.markMissionDoneToday) {
      await window.GramaProgress.markMissionDoneToday(missionId);
    }
    if (window.GramaVoice && window.GramaVoice.speakText) {
      window.GramaVoice.speakText(window.t("missionCompletedSpoken"));
    }
    const viewport = document.getElementById("main-router-viewport");
    if (viewport && (window.location.hash === "" || window.location.hash === "#home")) {
      renderHomeScreen(viewport);
    }
  }

  function handleSearch(query) {
    const q = query.trim().toLowerCase();
    const resultsArea = document.getElementById("search-results-area");
    const resultsGrid = document.getElementById("search-results-grid");
    if (!resultsArea || !resultsGrid) return;

    if (!q) {
      resultsArea.style.display = "none";
      return;
    }

    const allLessons = window.LESSONS_DATA || [];
    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";

    const matches = allLessons.filter(l => {
      const t = (l.title[lang] || l.title.en).toLowerCase();
      const d = (l.description[lang] || l.description.en).toLowerCase();
      const cat = l.category.toLowerCase();
      return t.includes(q) || d.includes(q) || cat.includes(q);
    });

    resultsArea.style.display = "block";
    if (matches.length === 0) {
      resultsGrid.innerHTML = `<p style="grid-column:1/-1; padding:16px; color:var(--color-text-muted);">${window.t("noResultsFound")}</p>`;
    } else {
      resultsGrid.innerHTML = matches.map(l => `
        <a href="#lesson/${l.id}" class="cat-card" aria-label="${l.title[lang] || l.title.en}">
          <div class="cat-card-top-meta">
            <span class="cat-badge badge-start">${l.category}</span>
            <span class="cat-difficulty-pill">${l.difficulty === "easy" ? "🌱 " + window.t("difficultyEasy") : "⭐ " + window.t("difficultyMedium")}</span>
          </div>
          <div class="cat-card-header">
            <div class="cat-icon-box">${l.icon}</div>
            <div class="cat-title-wrap">
              <h3 class="cat-title">${l.title[lang] || l.title.en}</h3>
            </div>
          </div>
          <p class="cat-desc">${l.description[lang] || l.description.en}</p>
          <div class="cat-card-footer">
            <span class="cat-action-text">${window.t("startSkill")}</span>
            <span class="cat-arrow-circle">➔</span>
          </div>
        </a>
      `).join("");
    }
  }

  // =========================================================================
  // 2. LEARN SCREEN (List of Lessons with Filters)
  // =========================================================================
  function getScopedKey(base) {
    const pid = window.GramaProgress && window.GramaProgress.getActiveProfileId ? window.GramaProgress.getActiveProfileId() : "default";
    return pid === "default" ? base : `${base}__${pid}`;
  }

  function renderLearnScreen(viewport, selectedCategory) {
    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";
    const allLessons = window.LESSONS_DATA || [];
    const completedList = window.GramaProgress
      ? (window.GramaProgress.getActiveCompletedList ? window.GramaProgress.getActiveCompletedList() : window.GramaProgress.getLocalProgressList())
      : [];

    const categories = [
      { id: "all", label: window.t("allSkills"), icon: "✨" },
      { id: "phone_internet", label: window.t("cat_phone_internet"), icon: "📱" },
      { id: "payments", label: window.t("cat_payments"), icon: "💳" },
      { id: "safety", label: window.t("cat_safety"), icon: "🛡️" },
      { id: "daily_life", label: window.t("cat_daily_life"), icon: "💬" },
      { id: "business", label: window.t("cat_business"), icon: "🏪" }
    ];

    const currentCat = selectedCategory || "all";
    const filteredLessons = (currentCat === "all") ? allLessons : allLessons.filter(l => l.category === currentCat);

    viewport.innerHTML = `
      <div class="learn-header-row">
        <div>
          <h2 class="section-title" style="margin:0;">📚 ${window.t("navLearn")} (${filteredLessons.length})</h2>
          <p style="color:var(--color-text-muted); font-size:1rem; margin-top:4px;">
            ${window.t("heroSubtitle")}
          </p>
        </div>
        <div class="learn-stats-badge">
          <span class="learn-stats-dot"></span>
          <span>${window.t("completedLabel")} <strong>${completedList.length} / ${allLessons.length}</strong></span>
        </div>
      </div>

      <!-- Category Filter Pills Bar with Scroll Controls & View Switcher -->
      <div class="category-nav-wrapper">
        <button class="cat-nav-arrow cat-nav-arrow-left" id="cat-scroll-left" onclick="GramaRouter.scrollCategoryNav(-1)" title="Scroll Left" aria-label="Scroll left">
          ‹
        </button>
        <div class="category-nav-scroll" id="cat-nav-scroll-container" role="tablist" aria-label="Skill Categories">
          ${categories.map(c => {
            const count = (c.id === "all") ? allLessons.length : allLessons.filter(l => l.category === c.id).length;
            const isActive = currentCat === c.id;
            return `
              <button role="tab" aria-selected="${isActive}" class="cat-pill-btn ${isActive ? "active" : ""}" id="cat-pill-${c.id}" onclick="window.location.hash='#learn/${c.id}'">
                <span class="cat-pill-icon">${c.icon}</span>
                <span class="cat-pill-label">${c.label}</span>
                <span class="cat-pill-count">${count}</span>
              </button>
            `;
          }).join("")}
        </div>
        <button class="cat-nav-arrow cat-nav-arrow-right" id="cat-scroll-right" onclick="GramaRouter.scrollCategoryNav(1)" title="Scroll Right" aria-label="Scroll right">
          ›
        </button>
        <button class="cat-nav-toggle-btn" id="cat-nav-toggle-btn" onclick="GramaRouter.toggleCategoryWrap()" title="Toggle View">
          ⊞ ${window.t("showAllMode") || "All"}
        </button>
      </div>

      <!-- Lessons Grid -->
      <div class="categories-grid">
        ${filteredLessons.map(l => {
          const isDone = completedList.includes(l.id);
          const title = l.title[lang] || l.title.en;
          const desc = l.description[lang] || l.description.en;
          const diffText = l.difficulty === "easy" ? window.t("difficultyEasy") : window.t("difficultyMedium");
          const diffIcon = l.difficulty === "easy" ? "🌱" : "⭐";
          return `
            <a href="#lesson/${l.id}" class="cat-card ${isDone ? "is-completed" : ""}" aria-label="${title}">
              <div class="cat-card-top-meta">
                <span class="cat-badge ${isDone ? "badge-completed" : "badge-start"}">
                  ${isDone ? "✅ " + window.t("completedBadge") : "⚡ " + window.t("startSkill")}
                </span>
                <span class="cat-difficulty-pill">
                  ${diffIcon} ${diffText}
                </span>
              </div>
              <div class="cat-card-header">
                <div class="cat-icon-box">${l.icon}</div>
                <div class="cat-title-wrap">
                  <h3 class="cat-title">${title}</h3>
                </div>
              </div>
              <p class="cat-desc">${desc}</p>
              <div class="cat-card-footer">
                <span class="cat-action-text">${isDone ? (window.t("reviewSkill") || "Review") : (window.t("startSkill") || "Start")}</span>
                <span class="cat-arrow-circle">➔</span>
              </div>
            </a>
          `;
        }).join("")}
      </div>
    `;

    // Auto-scroll active category into visible view and enable smooth mouse wheel scroll
    setTimeout(() => {
      const scrollContainer = document.getElementById("cat-nav-scroll-container");
      if (scrollContainer) {
        const activePill = scrollContainer.querySelector(".cat-pill-btn.active");
        if (activePill) {
          activePill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
        scrollContainer.addEventListener("wheel", (e) => {
          if (e.deltaY !== 0 && !e.shiftKey && !scrollContainer.classList.contains("wrap-mode")) {
            e.preventDefault();
            scrollContainer.scrollLeft += e.deltaY;
          }
        }, { passive: false });
      }
    }, 40);
  }

  // =========================================================================
  // 3. PRACTICE SCREEN (Simulators Hub & Quizzes)
  // =========================================================================
  function renderPracticeScreen(viewport) {
    viewport.innerHTML = `
      <h2 class="section-title">${window.t("practiceTitle")}</h2>
      <p style="color:var(--color-text-muted); font-size:1.1rem; margin-bottom:24px;">
        ${window.t("practiceSubtitle")}
      </p>

      <div class="categories-grid" style="margin-bottom:36px;">
        <a href="#lesson/l_phone_1" class="cat-card" aria-label="${window.t("practiceCallTitle")}">
          <div class="cat-card-top-meta">
            <span class="cat-badge badge-start">${window.t("practiceCallSub")}</span>
            <span class="cat-difficulty-pill">🌱 ${window.t("difficultyEasy")}</span>
          </div>
          <div class="cat-card-header">
            <div class="cat-icon-box"><img src="assets/icons/sim/phone-dialer.svg" class="app-card-svg" alt="" aria-hidden="true"></div>
            <div class="cat-title-wrap">
              <h3 class="cat-title">${window.t("practiceCallTitle")}</h3>
            </div>
          </div>
          <p class="cat-desc">${window.t("practiceCallDesc")}</p>
          <div class="cat-card-footer">
            <span class="cat-action-text">${window.t("practiceNow")}</span>
            <span class="cat-arrow-circle">➔</span>
          </div>
        </a>

        <a href="#lesson/l_pay_3" class="cat-card" aria-label="${window.t("practicePayTitle")}">
          <div class="cat-card-top-meta">
            <span class="cat-badge badge-start">${window.t("practicePaySub")}</span>
            <span class="cat-difficulty-pill">💳 UPI ₹250</span>
          </div>
          <div class="cat-card-header">
            <div class="cat-icon-box"><img src="assets/icons/sim/upi-app.svg" class="app-card-svg" alt="" aria-hidden="true"></div>
            <div class="cat-title-wrap">
              <h3 class="cat-title">${window.t("practicePayTitle")}</h3>
            </div>
          </div>
          <p class="cat-desc">${window.t("practicePayDesc")}</p>
          <div class="cat-card-footer">
            <span class="cat-action-text">${window.t("practiceNow")}</span>
            <span class="cat-arrow-circle">➔</span>
          </div>
        </a>

        <a href="#lesson/l_phone_3" class="cat-card" aria-label="${window.t("practiceCamTitle")}">
          <div class="cat-card-top-meta">
            <span class="cat-badge badge-start">${window.t("practiceCamSub")}</span>
            <span class="cat-difficulty-pill">🌱 ${window.t("difficultyEasy")}</span>
          </div>
          <div class="cat-card-header">
            <div class="cat-icon-box"><img src="assets/icons/sim/camera.svg" class="app-card-svg" alt="" aria-hidden="true"></div>
            <div class="cat-title-wrap">
              <h3 class="cat-title">${window.t("practiceCamTitle")}</h3>
            </div>
          </div>
          <p class="cat-desc">${window.t("practiceCamDesc")}</p>
          <div class="cat-card-footer">
            <span class="cat-action-text">${window.t("practiceNow")}</span>
            <span class="cat-arrow-circle">➔</span>
          </div>
        </a>

        <a href="#scam-detector" class="cat-card" aria-label="${window.t("practiceScamTitle")}">
          <div class="cat-card-top-meta">
            <span class="cat-badge badge-start">${window.t("practiceScamSub")}</span>
            <span class="cat-difficulty-pill">🛡️ Safety</span>
          </div>
          <div class="cat-card-header">
            <div class="cat-icon-box"><img src="assets/icons/sim/shield-safe.svg" class="app-card-svg" alt="" aria-hidden="true"></div>
            <div class="cat-title-wrap">
              <h3 class="cat-title">${window.t("practiceScamTitle")}</h3>
            </div>
          </div>
          <p class="cat-desc">${window.t("practiceScamDesc")}</p>
          <div class="cat-card-footer">
            <span class="cat-action-text">${window.t("practiceNow")}</span>
            <span class="cat-arrow-circle">➔</span>
          </div>
        </a>
      </div>

      <div style="margin-top:30px;">
        <h3 class="section-title">${window.t("practiceQuizSectionTitle")} (${(window.QUIZZES_DATA || []).length})</h3>
        <div id="quiz-mount-point"></div>
      </div>
    `;

    const quizMount = document.getElementById("quiz-mount-point");
    if (quizMount && window.GramaQuiz) {
      window.GramaQuiz.renderQuiz(quizMount);
    }
  }

  // =========================================================================
  // 4. SCAM DETECTOR SCREEN ("Is This Safe?" / Share-to-Check Scam Shield)
  // =========================================================================
  let lastScamSpokenText = "";

  function renderScamDetectorScreen(viewport) {
    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";
    const presets = window.GramaScam ? window.GramaScam.SAMPLE_PRESETS : [];
    const sharedText = window.__pendingSharedText || "";
    if (sharedText) {
      window.__pendingSharedText = "";
    }

    viewport.innerHTML = `
      <div class="scam-box">
        <h2 class="section-title" style="margin-bottom:6px;">${window.t("scamTitle")}</h2>
        <p style="color:var(--color-text-muted); font-size:1.08rem; margin-bottom:16px;">
          ${window.t("scamSubtitle")}
        </p>

        ${sharedText ? `
          <div class="scam-shared-banner" role="status">
            📲 ${window.t("scamSharedNotice")}
          </div>
        ` : ""}

        <textarea id="scam-text-input" class="scam-textarea" aria-label="${window.t("scamInputPlaceholder")}" placeholder="${window.t("scamInputPlaceholder")}">${sharedText ? sharedText.replace(/</g, "&lt;").replace(/>/g, "&gt;") : ""}</textarea>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <button class="btn-primary" style="min-height:48px;" onclick="GramaRouter.runScamAnalysis()">
            🔍 ${window.t("scamAnalyzeBtn")}
          </button>
          <button class="btn-secondary" style="min-height:48px;" onclick="document.getElementById('scam-text-input').value=''; document.getElementById('scam-result-box').style.display='none';">
            ${window.t("scamClearBtn")}
          </button>
        </div>

        <div style="margin-top:22px;">
          <div style="font-weight:800; font-size:0.95rem; color:var(--color-text-muted); margin-bottom:8px;">
            ${window.t("scamPresetTitle")}
          </div>
          <div class="scam-presets-grid">
            ${presets.map((p, idx) => {
              const chipLabel = typeof p.label === "object" ? (p.label[lang] || p.label.en) : p.label;
              return `
                <button class="preset-chip" style="min-height:48px;" onclick="GramaRouter.loadScamPreset(${idx})">
                  ${chipLabel}
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <!-- Result Box -->
        <div id="scam-result-box" class="scam-result-box" role="region" aria-live="polite">
          <div class="scam-verdict-row">
            <img id="scam-verdict-icon" src="assets/icons/sim/shield-safe.svg" class="scam-verdict-svg" alt="">
            <div id="scam-verdict-banner" class="scam-verdict-title"></div>
          </div>
          <p id="scam-verdict-summary" style="font-size:1.05rem; font-weight:700; margin-top:8px;"></p>

          <div style="margin-top:12px;">
            <button type="button" id="scam-speak-btn" class="btn-secondary" style="min-height:48px;" onclick="GramaRouter.speakScamResult()">
              🔊 ${window.t("scamSpeakBtn")}
            </button>
          </div>

          <div id="scam-flags-wrapper" style="margin-top:16px;">
            <div style="font-weight:800;">${window.t("scamWhy")}</div>
            <ul id="scam-flags-list" class="warning-flags-list"></ul>
          </div>

          <!-- What To Do Next Card -->
          <div id="scam-next-card" class="scam-next-card">
            <div style="font-weight:900; font-size:1.05rem; margin-bottom:6px;">🧭 ${window.t("scamNextStepHeading")}</div>
            <ul id="scam-next-list" class="warning-flags-list" style="margin-bottom:8px;"></ul>
            <div id="scam-helpline-box" class="scam-helpline-box" style="display:none;"></div>
          </div>

          <div class="scam-limitation-note">
            ⚠️ ${window.t("scamDisclaimer")}
          </div>
        </div>
      </div>
    `;

    if (sharedText) {
      setTimeout(() => runScamAnalysis(true), 60);
    }
  }

  function loadScamPreset(idx) {
    const presets = window.GramaScam ? window.GramaScam.SAMPLE_PRESETS : [];
    const p = presets[idx];
    if (!p) return;

    const input = document.getElementById("scam-text-input");
    if (input) {
      input.value = p.text;
      runScamAnalysis();
    }
  }

  function speakScamResult() {
    if (lastScamSpokenText && window.GramaVoice && window.GramaVoice.speakText) {
      const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";
      window.GramaVoice.speakText(lastScamSpokenText, lang);
    }
  }

  function runScamAnalysis(skipAlertIfEmpty = false) {
    const input = document.getElementById("scam-text-input");
    const resultBox = document.getElementById("scam-result-box");
    const iconEl = document.getElementById("scam-verdict-icon");
    const banner = document.getElementById("scam-verdict-banner");
    const summary = document.getElementById("scam-verdict-summary");
    const list = document.getElementById("scam-flags-list");
    const nextList = document.getElementById("scam-next-list");
    const helplineBox = document.getElementById("scam-helpline-box");
    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";

    if (!input || !resultBox) return;

    const text = input.value.trim();
    if (!text) {
      if (!skipAlertIfEmpty) {
        alert(lang === "ta" ? "செய்தியை உள்ளிடவும்!" : (lang === "hi" ? "कृपया पहले संदेश लिखें!" : "Please paste or type a message first!"));
      }
      return;
    }

    const res = window.GramaScam.analyzeText(text);
    resultBox.style.display = "block";
    resultBox.className = "scam-result-box";

    let verdictTitle = "";
    let summaryText = "";

    if (res.verdict === "dangerous") {
      resultBox.classList.add("scam-result-danger");
      if (iconEl) iconEl.src = "assets/icons/sim/alert-danger.svg";
      verdictTitle = window.t("scamDangerous");
      summaryText = window.t("scamDangerousSummary");
    } else if (res.verdict === "caution") {
      resultBox.classList.add("scam-result-caution");
      if (iconEl) iconEl.src = "assets/icons/sim/alert-danger.svg";
      verdictTitle = window.t("scamCaution");
      summaryText = window.t("scamCautionSummary");
    } else {
      resultBox.classList.add("scam-result-safe");
      if (iconEl) iconEl.src = "assets/icons/sim/shield-safe.svg";
      verdictTitle = window.t("scamSafe");
      summaryText = window.t("scamSafeSummary");
    }

    banner.textContent = verdictTitle;
    summary.textContent = summaryText;

    // List warning flags
    if (res.matchedRules.length > 0) {
      list.innerHTML = res.matchedRules.map(r => `
        <li class="scam-flag-row">
          <img src="${r.iconSvg || "assets/icons/sim/alert-danger.svg"}" class="scam-flag-svg" alt="" aria-hidden="true">
          <span>${r.warning[lang] || r.warning.en}</span>
        </li>
      `).join("");
      document.getElementById("scam-flags-wrapper").style.display = "block";
    } else {
      list.innerHTML = "";
      document.getElementById("scam-flags-wrapper").style.display = "none";
    }

    // What to do next card
    const stepsHtml = res.nextSteps.length > 0
      ? res.nextSteps.map(ns => `<li>${ns[lang] || ns.en}</li>`).join("")
      : `<li>${window.t("scamSafeNextDefault")}</li>`;
    if (nextList) nextList.innerHTML = stepsHtml;

    if (helplineBox) {
      if (res.verdict === "dangerous" && res.helpline) {
        helplineBox.style.display = "block";
        helplineBox.innerHTML = `📞 ${window.t("scamVerifyHelplineNote")} <strong>${res.helpline.number}</strong> / <strong>${res.helpline.portal}</strong>`;
      } else {
        helplineBox.style.display = "none";
      }
    }

    // Speak verdict + first next step aloud in active language
    const firstStep = res.nextSteps.length > 0 ? (res.nextSteps[0][lang] || res.nextSteps[0].en) : window.t("scamSafeNextDefault");
    lastScamSpokenText = `${verdictTitle}. ${summaryText} ${firstStep}`;
    if (window.GramaVoice && window.GramaVoice.speakText) {
      window.GramaVoice.speakText(lastScamSpokenText, lang);
    }
  }

  // =========================================================================
  // 5. PHONE DOCTOR SCREEN
  // =========================================================================
  function renderPhoneDoctorScreen(viewport) {
    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";
    const issues = window.GramaDoctor ? window.GramaDoctor.ISSUES : [];

    viewport.innerHTML = `
      <div class="scam-box">
        <h2 class="section-title">📱 ${window.t("doctorTitle")}</h2>
        <p style="color:var(--color-text-muted); font-size:1.15rem; margin-bottom:24px;">
          ${window.t("doctorSubtitle")}
        </p>

        <div class="doctor-issues-grid">
          ${issues.map(iss => `
            <div class="doctor-issue-card" onclick="GramaRouter.openDoctorIssue('${iss.id}')">
              <span style="font-size:2rem;">${iss.icon}</span>
              <span>${iss.title[lang] || iss.title.en}</span>
            </div>
          `).join("")}
        </div>

        <div id="doctor-flow-viewport" class="doctor-flow-container"></div>
      </div>
    `;
  }

  function openDoctorIssue(issueId, stepIdx = 0) {
    const issues = window.GramaDoctor ? window.GramaDoctor.ISSUES : [];
    const iss = issues.find(x => x.id === issueId);
    const flowContainer = document.getElementById("doctor-flow-viewport");
    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";

    if (!iss || !flowContainer) return;

    activeDoctorIssueId = issueId;
    activeDoctorStepIndex = stepIdx;
    flowContainer.style.display = "block";
    flowContainer.scrollIntoView({ behavior: "smooth" });

    const total = iss.steps.length;
    let bodyHtml = "";

    if (stepIdx < total) {
      const st = iss.steps[stepIdx];
      bodyHtml = `
        <div class="decision-box">
          <div style="font-size:0.9rem; font-weight:800; color:var(--color-primary); margin-bottom:6px;">
            ${window.t("step")} ${stepIdx + 1} ${window.t("ofText")} ${total}
          </div>
          <div style="font-size:3rem; margin-bottom:8px;">${st.visual}</div>
          <h3 style="font-size:1.3rem; font-weight:800; margin-bottom:8px;">${st.question[lang] || st.question.en}</h3>
          <p style="font-size:1.1rem; color:var(--color-text-muted); line-height:1.5; margin-bottom:16px;">
            ${st.instruction[lang] || st.instruction.en}
          </p>
          <div class="decision-actions" style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn-success" style="min-height:48px; flex:1;" onclick="GramaRouter.doctorYesSolved()">
              ✅ ${window.t("yesSolvedBtn")}
            </button>
            <button class="btn-primary" style="min-height:48px; flex:1;" onclick="GramaRouter.doctorNoNext()">
              ${window.t("noNextStepBtn")}
            </button>
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="decision-box" style="border-color:var(--color-warning);">
          <div style="font-size:3rem; margin-bottom:8px;">🤝</div>
          <h3 style="font-size:1.3rem; font-weight:800; margin-bottom:8px;">${window.t("doctorStillNeedHelpTitle")}</h3>
          <p style="font-size:1.05rem; color:var(--color-text-muted); line-height:1.5; margin-bottom:16px;">
            ${window.t("doctorStillNeedHelpDesc")}
          </p>
          <button class="btn-secondary" style="min-height:48px;" onclick="document.getElementById('doctor-flow-viewport').style.display='none';">
            ${window.t("closeBtn")}
          </button>
        </div>
      `;
    }

    flowContainer.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid var(--color-border); padding-bottom:12px; margin-bottom:16px;">
        <h3 style="font-size:1.35rem; font-weight:900;">${iss.icon} ${iss.title[lang] || iss.title.en}</h3>
        <button class="btn-secondary" style="min-height:48px; padding:6px 14px;" onclick="document.getElementById('doctor-flow-viewport').style.display='none';">${window.t("closeBtn")}</button>
      </div>
      ${bodyHtml}
    `;
  }

  function doctorYesSolved() {
    const flowContainer = document.getElementById("doctor-flow-viewport");
    if (!flowContainer) return;
    flowContainer.innerHTML = `
      <div class="decision-box" style="background:#E8F5E9; border-color:#81C784; text-align:center;">
        <div style="font-size:3.5rem;">🎉</div>
        <h3 style="font-size:1.4rem; font-weight:900; color:#1B5E20; margin:10px 0;">${window.t("yesSolvedBtn")}</h3>
        <button class="btn-primary" style="min-height:48px; margin-top:8px;" onclick="document.getElementById('doctor-flow-viewport').style.display='none';">
          ${window.t("closeBtn")}
        </button>
      </div>
    `;
  }

  function doctorNoNext() {
    if (!activeDoctorIssueId) return;
    openDoctorIssue(activeDoctorIssueId, activeDoctorStepIndex + 1);
  }

  // =========================================================================
  // 6. FACILITATOR & TEACH FAMILY SCREEN (Persisted Checklists)
  // =========================================================================
  function getFamilyChecksMap() {
    try {
      return JSON.parse(localStorage.getItem(getScopedKey("grama_family_checks")) || "{}");
    } catch (e) {
      return {};
    }
  }

  async function toggleFamilyCheck(role, idx, checked) {
    const map = getFamilyChecksMap();
    if (!map[role]) map[role] = {};
    map[role][idx] = !!checked;
    localStorage.setItem(getScopedKey("grama_family_checks"), JSON.stringify(map));

    if (window.GramaProgress && window.GramaProgress.initDB) {
      const db = await window.GramaProgress.initDB();
      if (db) {
        try {
          const pid = window.GramaProgress.getActiveProfileId ? window.GramaProgress.getActiveProfileId() : "default";
          const tx = db.transaction(["settings"], "readwrite");
          tx.objectStore("settings").put({ key: `familyChecks:${pid}`, value: map });
        } catch (e) {}
      }
    }
  }

  function renderFamilyScreen(viewport) {
    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";
    const checklists = {
      grandparent: {
        en: [
          "Turn phone ON and unlock screen with safe PIN",
          "Tap green phone icon and call son/daughter",
          "Send a voice note on WhatsApp without typing",
          "Spot fake lottery or prize messages and delete them"
        ],
        ta: [
          "போனை ஆன் செய்து பாதுகாப்பான பின் மூலம் திரை பூட்டைத் திறப்பது",
          "பச்சை போன் ஐகானைத் தொட்டு மகன்/மகளுக்கு அழைப்பது",
          "தட்டச்சு செய்யாமல் வாட்ஸ்அப்பில் குரல் செய்தி அனுப்புவது",
          "போலி லாட்டரி அல்லது பரிசு செய்திகளைக் கண்டறிந்து அழிப்பது"
        ],
        hi: [
          "फोन चालू करना और सुरक्षित पिन से लॉक खोलना",
          "हरे फोन आइकन को दबाकर बेटा/बेटी को कॉल करना",
          "बिना टाइप किए वॉट्सऐप पर बोलकर वॉइस नोट भेजना",
          "नकली लॉटरी या इनाम वाले मैसेज पहचानकर डिलीट करना"
        ]
      },
      parent: {
        en: [
          "Check bank balance safely with UPI PIN",
          "Never share 6-digit OTP on any phone call",
          "Check links for .gov.in before tapping",
          "Stop frightening rumors marked 'Forwarded Many Times'"
        ],
        ta: [
          "UPI PIN மூலம் வங்கி இருப்புத் தொகையை பாதுகாப்பாக சரிபார்ப்பது",
          "6-இலக்க OTP-ஐ யாரிடமும் போனில் சொல்லாமல் இருப்பது",
          "லிங்க் தொடும் முன் .gov.in உள்ளதா எனப் பார்ப்பது",
          "'பலமுறை பகிரப்பட்டது' என வரும் வதந்திகளைப் பகிராமல் நிறுத்துவது"
        ],
        hi: [
          "UPI PIN के साथ सुरक्षित बैंक बैलेंस चेक करना",
          "किसी भी फोन कॉल पर 6 अंकों का OTP न बताना",
          "लिंक खोलने से पहले .gov.in की जांच करना",
          "'कई बार फॉरवर्ड' वाली अफवाहों को आगे न बढ़ाना"
        ]
      },
      child: {
        en: [
          "Install apps only from official Play Store",
          "Never download unknown .apk files from messages",
          "Never share family photos or phone contacts with strangers",
          "Check app permissions before tapping Allow"
        ],
        ta: [
          "Play Store-லிருந்து மட்டுமே பாதுகாப்பான செயலிகளை நிறுவுவது",
          "செய்திகளில் வரும் தெரியாத .apk கோப்புகளைப் பதிவிறக்காமல் இருப்பது",
          "தெரியாதவர்களுடன் குடும்பப் புகைப்படங்களைப் பகிராமல் இருப்பது",
          "செயலி அனுமதிகளை (Permissions) சரிபார்த்து ஏற்பது"
        ],
        hi: [
          "सिर्फ ऑफिशियल प्ले स्टोर से ही सुरक्षित ऐप डालना",
          "मैसेज में आई अनजान .apk फाइल कभी न खोलना",
          "अजनबियों के साथ परिवार की फोटो या नंबर साझा न करना",
          "ऐप को अनुमति (Permissions) देने से पहले जांचना"
        ]
      },
      farmer: {
        en: [
          "Take sharp close-up photos of sick crop leaves in good light",
          "Avoid tapping fake 'Kisan bonus' .apk or .xyz links",
          "Use Maps voice directions to reach nearby town market",
          "Call back family directly if a stranger claims an emergency"
        ],
        ta: [
          "நல்ல வெளிச்சத்தில் பாதிக்கப்பட்ட பயிர் இலையைத் தெளிவாகப் படம் பிடிப்பது",
          "போலி 'விவசாயி போனஸ்' .apk அல்லது .xyz லிங்குகளைத் தொடாமல் இருப்பது",
          "அருகிலுள்ள சந்தைக்கு செல்ல Maps குரல் வழியைப் பயன்படுத்துவது",
          "அவசரம் என்று தெரியாதவர் அழைத்தால் குடும்ப எண்ணை நேரடியாக அழைத்து உறுதி செய்வது"
        ],
        hi: [
          "अच्छी रोशनी में बीमार पत्ती की पास से साफ फोटो खींचना",
          "नकली 'किसान बोनस' .apk या .xyz लिंक से बचना",
          "पास के बाजार जाने के लिए मैप्स की आवाज वाले रास्ते का उपयोग करना",
          "किसी अनजान के इमरजेंसी कॉल पर सीधे परिवार के नंबर पर बात करना"
        ]
      },
      shopkeeper: {
        en: [
          "Verify payment arrived in your own bank SMS or soundbox",
          "Never trust a customer's screenshot alone when rushed",
          "Record credit (udhar) entries in a digital khata",
          "Decline fake UPI collect requests asking for PIN to receive"
        ],
        ta: [
          "உங்கள் வங்கி SMS அல்லது சவுண்ட்பாக்ஸில் பணம் வந்ததை உறுதி செய்வது",
          "வாடிக்கையாளர் காட்டும் ஸ்கிரீன்ஷாட்டை மட்டும் நம்பாமல் இருப்பது",
          "டிஜிட்டல் கணக்கு புத்தகத்தில் கடன் வரவு-செலவு பதிவிடுவது",
          "பணம் பெற பின் கேட்கும் போலி UPI கோரிக்கையை மறுப்பது"
        ],
        hi: [
          "अपने बैंक SMS या साउंडबॉक्स से पैसे आने की पुष्टि करना",
          "जल्दबाजी दिखाने वाले ग्राहक के स्क्रीनशॉट पर आंख मूंदकर भरोसा न करना",
          "डिजिटल खाता में दैनिक उधार व जमा दर्ज करना",
          "पैसे लेने के लिए पिन मांगने वाली नकली यूपीआई रिक्वेस्ट मना करना"
        ]
      }
    };

    window.activeFamilyRole = window.activeFamilyRole || "grandparent";
    const role = window.activeFamilyRole;
    const currentList = (checklists[role] && (checklists[role][lang] || checklists[role].en)) || [];
    const savedMap = getFamilyChecksMap();
    const roleChecks = savedMap[role] || {};

    const avatars = (window.GramaFacilitator && window.GramaFacilitator.ALLOWED_AVATARS) || ["🌾", "👩", "👨", "👵", "👴", "👧", "🏪", "👨‍🌾"];
    const summaryList = (window.GramaProgress && window.GramaProgress.getProfileSummaryList)
      ? window.GramaProgress.getProfileSummaryList()
      : [];
    const activeSummary = summaryList.find((p) => p.isActive) || summaryList[0];

    viewport.innerHTML = `
      <!-- 1. Facilitator Multi-Learner Profiles & Volunteer Class View -->
      <div class="facilitator-card" id="facilitator-mode-section">
        <h2 class="section-title" style="margin-bottom:8px;">👩‍🏫 ${window.t("facilitatorTitle")}</h2>
        <div class="facilitator-privacy-note" role="note">
          🔒 ${window.t("facilitatorPrivacyLine")}
        </div>

        ${activeSummary ? `
          <div class="facilitator-active-banner" id="facilitator-active-learner">
            <span>${window.t("activeLearnerLabel")}</span>
            <strong>${escapeHtml(activeSummary.avatar)} ${escapeHtml(activeSummary.name)}</strong>
          </div>
        ` : ""}

        <!-- Learner Switcher Cards -->
        <div class="facilitator-profiles-list" id="facilitator-profiles-list">
          ${summaryList.map((p) => `
            <div class="facilitator-profile-row ${p.isActive ? "is-active" : ""}">
              <div class="facilitator-profile-info">
                <span class="facilitator-avatar">${escapeHtml(p.avatar)}</span>
                <div>
                  <div class="facilitator-prof-name">${escapeHtml(p.name)}</div>
                  <div class="facilitator-prof-meta">${p.lessonsDone}/${p.totalLessons} ${window.t("colLessons")} · 🔥 ${p.missionDays}</div>
                </div>
              </div>
              <div class="facilitator-profile-actions">
                ${p.isActive ? `
                  <span class="facilitator-active-pill">${window.t("activeBadgeLabel")} ✅</span>
                ` : `
                  <button type="button" class="btn-primary facilitator-touch-btn" onclick="GramaRouter.switchLearnerProfile('${escapeHtml(p.id)}')">
                    ${window.t("switchLearnerBtn")}
                  </button>
                `}
                ${p.id !== "default" ? `
                  <button type="button" class="btn-secondary facilitator-touch-btn" aria-label="${escapeHtml(window.t("removeLearnerBtn"))} ${escapeHtml(p.name)}" onclick="GramaRouter.removeLearnerProfile('${escapeHtml(p.id)}')">
                    🗑️
                  </button>
                ` : ""}
              </div>
            </div>
          `).join("")}
        </div>

        <!-- Add Learner Form -->
        <div class="facilitator-add-box">
          <div style="font-weight:800; font-size:1rem; margin-bottom:8px;">${window.t("addLearnerHeading")}</div>
          <div class="facilitator-add-controls">
            <input type="text" id="new-learner-name" class="facilitator-name-input" maxlength="30" aria-label="${escapeHtml(window.t("learnerNamePlaceholder"))}" placeholder="${escapeHtml(window.t("learnerNamePlaceholder"))}">
            <div style="font-size:0.88rem; font-weight:700; margin-top:8px;">${window.t("chooseAvatarLabel")}</div>
            <div class="facilitator-avatar-grid" id="facilitator-avatar-picker">
              ${avatars.slice(0, 8).map((av) => `
                <button type="button" class="facilitator-avatar-btn ${selectedLearnerAvatar === av ? "selected" : ""}" aria-label="${av}" onclick="GramaRouter.selectAvatarChoice('${av}')">
                  ${av}
                </button>
              `).join("")}
            </div>
            <button type="button" id="btn-add-learner" class="btn-success facilitator-full-btn" onclick="GramaRouter.addLearnerProfile()">
              ${window.t("addLearnerBtn")}
            </button>
          </div>
        </div>

        <!-- Volunteer Class Summary -->
        <div class="facilitator-summary-box" id="volunteer-class-summary">
          <h3 style="font-size:1.15rem; font-weight:900; margin:0 0 10px 0;">📋 ${window.t("classSummaryHeading")}</h3>
          <div class="class-summary-cards">
            ${summaryList.map((p) => `
              <div class="class-summary-row ${p.isActive ? "is-active" : ""}">
                <div class="class-summary-name">
                  <span>${escapeHtml(p.avatar)}</span>
                  <strong>${escapeHtml(p.name)}</strong>
                </div>
                <div class="class-summary-stats">
                  <span>📚 ${window.t("colLessons")}: <b>${p.lessonsDone}/${p.totalLessons}</b></span>
                  <span>🎯 ${window.t("colQuizzes")}: <b>${p.quizCorrect}/${p.quizTotal}</b></span>
                  <span>🔥 ${window.t("colMissions")}: <b>${p.missionDays}</b></span>
                  <span>💪 ${window.t("colConfidence")}: <b>${p.confidenceScore}/100</b></span>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Offline Export / Import JSON & Copy/Paste Code -->
        <div class="facilitator-backup-box" id="facilitator-backup-section">
          <h3 style="font-size:1.15rem; font-weight:900; margin:0 0 10px 0;">💾 ${window.t("backupHeading")}</h3>
          <div class="facilitator-backup-actions">
            <button type="button" id="btn-export-json" class="btn-primary facilitator-full-btn" onclick="GramaRouter.downloadExportJson()">
              ${window.t("exportJsonBtn")}
            </button>
            <button type="button" id="btn-toggle-export-code" class="btn-secondary facilitator-full-btn" onclick="GramaRouter.toggleExportCodeBox()">
              ${window.t("showCodeBtn")}
            </button>
          </div>

          <div id="export-code-panel" style="display:none; margin-top:10px;">
            <textarea id="export-code-textarea" class="facilitator-code-area" readonly rows="3" aria-label="${escapeHtml(window.t("showCodeBtn"))}"></textarea>
            <button type="button" id="btn-copy-export-code" class="btn-secondary facilitator-full-btn" style="margin-top:6px;" onclick="GramaRouter.copyExportCode()">
              📋 ${window.t("copyCodeBtn")}
            </button>
          </div>

          <div class="facilitator-import-block">
            <label for="import-json-file" class="btn-secondary facilitator-file-label">${window.t("importJsonLabel")}</label>
            <input type="file" id="import-json-file" accept=".json,application/json" class="facilitator-file-input" onchange="GramaRouter.handleImportFile(this)">

            <textarea id="import-code-textarea" class="facilitator-code-area" rows="3" aria-label="${escapeHtml(window.t("importCodePlaceholder"))}" placeholder="${escapeHtml(window.t("importCodePlaceholder"))}"></textarea>
            <button type="button" id="btn-import-code" class="btn-primary facilitator-full-btn" onclick="GramaRouter.importPastedCode()">
              ${window.t("importCodeBtn")}
            </button>
          </div>

          <div id="facilitator-transfer-status" class="facilitator-status-banner" role="status" aria-live="polite" style="display:none;"></div>
          <p class="facilitator-qr-note">${window.t("qrSkippedNote")}</p>
        </div>
      </div>

      <!-- 2. Family Teaching Checklists (Persisted per active learner profile) -->
      <div class="checklist-container">
        <h2 class="section-title">${window.t("familyTitle")}</h2>
        <p style="color:var(--color-text-muted); font-size:1.1rem; margin-bottom:8px;">
          ${window.t("familySubtitle")}
        </p>
        <div style="font-size:0.85rem; font-weight:700; color:var(--color-secondary); margin-bottom:18px;">
          💾 ${window.t("familySavedBadge")}
        </div>

        <div class="family-roles-grid">
          <button class="family-role-btn ${role === 'grandparent' ? 'active' : ''}" onclick="GramaRouter.selectFamilyRole('grandparent')">
            <span class="family-role-icon">👵</span>
            <span>${window.t("familyGrandparent")}</span>
          </button>
          <button class="family-role-btn ${role === 'parent' ? 'active' : ''}" onclick="GramaRouter.selectFamilyRole('parent')">
            <span class="family-role-icon">👨</span>
            <span>${window.t("familyParent")}</span>
          </button>
          <button class="family-role-btn ${role === 'child' ? 'active' : ''}" onclick="GramaRouter.selectFamilyRole('child')">
            <span class="family-role-icon">👧</span>
            <span>${window.t("familyChild")}</span>
          </button>
          <button class="family-role-btn ${role === 'farmer' ? 'active' : ''}" onclick="GramaRouter.selectFamilyRole('farmer')">
            <span class="family-role-icon">👨‍🌾</span>
            <span>${window.t("familyFarmer")}</span>
          </button>
          <button class="family-role-btn ${role === 'shopkeeper' ? 'active' : ''}" onclick="GramaRouter.selectFamilyRole('shopkeeper')">
            <span class="family-role-icon">🏪</span>
            <span>${window.t("familyShopkeeper")}</span>
          </button>
        </div>

        <div style="margin-top:20px;">
          <h3 style="font-size:1.3rem; font-weight:800; margin-bottom:16px;">
            ${window.t("teachingChecklist")}
          </h3>
          <div id="family-checklist-items">
            ${currentList.map((item, i) => `
              <label class="checklist-item">
                <input type="checkbox" class="checklist-checkbox" id="chk-${role}-${i}" ${roleChecks[i] ? "checked" : ""} onchange="GramaRouter.toggleFamilyCheck('${role}', ${i}, this.checked)">
                <span>${item}</span>
              </label>
            `).join("")}
          </div>
          <div style="margin-top:24px;">
            <button class="btn-success" onclick="alert(window.currentLang === 'ta' ? 'அற்புதம்! உங்கள் குடும்பத்துடன் பகிரப்படும் அறிவு உங்கள் முழு கிராமத்தையும் மேம்படுத்துகிறது. 🌟' : (window.currentLang === 'hi' ? 'अद्भुत! परिवार के साथ साझा किया गया ज्ञान पूरे गाँव को सशक्त बनाता है। 🌟' : 'Wonderful! Knowledge shared within your family empowers your entire village. 🌟'));">
              ${window.t("markAllDone")}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function selectFamilyRole(role) {
    window.activeFamilyRole = role;
    const viewport = document.getElementById("main-router-viewport");
    if (viewport) renderFamilyScreen(viewport);
  }

  function selectAvatarChoice(av) {
    selectedLearnerAvatar = av;
    document.querySelectorAll("#facilitator-avatar-picker .facilitator-avatar-btn").forEach((btn) => {
      if (btn.textContent.trim() === av) btn.classList.add("selected");
      else btn.classList.remove("selected");
    });
  }

  async function addLearnerProfile() {
    const input = document.getElementById("new-learner-name");
    const rawName = input ? input.value : "";
    if (!window.GramaProgress || !window.GramaProgress.createProfile) return;
    await window.GramaProgress.createProfile(rawName, selectedLearnerAvatar);
  }

  async function switchLearnerProfile(profileId) {
    if (!window.GramaProgress || !window.GramaProgress.switchProfile) return;
    await window.GramaProgress.switchProfile(profileId);
  }

  async function removeLearnerProfile(profileId) {
    if (!window.GramaProgress || !window.GramaProgress.deleteProfile) return;
    await window.GramaProgress.deleteProfile(profileId);
  }

  function setTransferStatus(msg, isError = false) {
    const el = document.getElementById("facilitator-transfer-status");
    if (!el) return;
    el.textContent = msg;
    el.className = `facilitator-status-banner ${isError ? "is-error" : "is-ok"}`;
    el.style.display = "block";
  }

  async function downloadExportJson() {
    if (!window.GramaProgress || !window.GramaProgress.exportProgressPayload) return;
    const payload = await window.GramaProgress.exportProgressPayload();
    const jsonStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateTag = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `gramaguide-class-progress-${dateTag}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function toggleExportCodeBox() {
    const panel = document.getElementById("export-code-panel");
    const area = document.getElementById("export-code-textarea");
    if (!panel || !area || !window.GramaProgress || !window.GramaProgress.exportProgressPayload) return;
    if (panel.style.display === "none") {
      const payload = await window.GramaProgress.exportProgressPayload();
      area.value = JSON.stringify(payload);
      panel.style.display = "block";
    } else {
      panel.style.display = "none";
    }
  }

  async function copyExportCode() {
    const area = document.getElementById("export-code-textarea");
    if (!area) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(area.value);
      } else {
        area.select();
        document.execCommand("copy");
      }
      setTransferStatus(window.t("copiedSuccessMsg"), false);
    } catch (_) {
      area.select();
      setTransferStatus(window.t("copiedSuccessMsg"), false);
    }
  }

  async function processImportRawText(rawText) {
    if (!window.GramaFacilitator || !window.GramaProgress) return;
    const check = window.GramaFacilitator.validateAndSanitizeImport(rawText);
    if (!check.ok) {
      setTransferStatus(window.t("importErrorMsg"), true);
      return;
    }
    const count = await window.GramaProgress.importProgressPayload(check.payload);
    setTransferStatus(`${window.t("importSuccessMsg")} ${count}`, false);
  }

  function handleImportFile(inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;
    const maxBytes = (window.GramaFacilitator && window.GramaFacilitator.MAX_IMPORT_BYTES) || (512 * 1024);
    if (file.size > maxBytes) {
      setTransferStatus(window.t("importErrorMsg"), true);
      inputEl.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      await processImportRawText(String(reader.result || ""));
      inputEl.value = "";
    };
    reader.onerror = () => {
      setTransferStatus(window.t("importErrorMsg"), true);
      inputEl.value = "";
    };
    reader.readAsText(file);
  }

  async function importPastedCode() {
    const area = document.getElementById("import-code-textarea");
    const raw = area ? area.value : "";
    await processImportRawText(raw);
  }

  // =========================================================================
  // 7. PROGRESS & BADGES SCREEN
  // =========================================================================
  function renderProgressScreen(viewport) {
    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";
    const completedList = window.GramaProgress
      ? (window.GramaProgress.getActiveCompletedList ? window.GramaProgress.getActiveCompletedList() : window.GramaProgress.getLocalProgressList())
      : [];
    const allLessons = window.LESSONS_DATA || [];
    const confScore = localStorage.getItem(getScopedKey("grama_confidence_score")) || "0";
    const levelKey = localStorage.getItem(getScopedKey("grama_user_level")) || "levelBeginner";
    const badges = window.GramaProgress ? window.GramaProgress.BADGES : [];
    const unlockedBadges = window.GramaProgress ? window.GramaProgress.getUnlockedBadges() : [];
    const checks = (window.GramaProgress && window.GramaProgress.getConfidenceChecks)
      ? window.GramaProgress.getConfidenceChecks()
      : [];
    const beforeChecks = checks.filter((c) => c.timing === "before");
    const afterChecks = checks.filter((c) => c.timing === "after");
    const latestBefore = beforeChecks.length > 0 ? beforeChecks[beforeChecks.length - 1] : null;
    const latestAfter = afterChecks.length > 0 ? afterChecks[afterChecks.length - 1] : null;
    const scaleOptions = [
      { val: 1, icon: "😟" },
      { val: 2, icon: "😕" },
      { val: 3, icon: "😐" },
      { val: 4, icon: "🙂" },
      { val: 5, icon: "🤩" }
    ];
    const selfCheckQuestions = [
      window.t("selfCheckQ1"),
      window.t("selfCheckQ2"),
      window.t("selfCheckQ3")
    ];
    const showSavedBanner = selfCheckJustSaved;
    selfCheckJustSaved = false;

    viewport.innerHTML = `
      <div class="confidence-card">
        <h2 class="section-title" style="margin-bottom:16px;">📊 ${window.t("navProgress")}</h2>

        <div class="confidence-header">
          <div class="confidence-title">💪 ${window.t("digitalConfidence")}</div>
          <span class="confidence-level-badge">${window.t(levelKey)}</span>
        </div>
        <div class="progress-track" style="height:26px;">
          <div class="progress-bar-fill" style="width:${confScore}%;"></div>
        </div>
        <div class="confidence-stats" style="font-size:1.1rem; margin-top:8px;">
          <span>${window.t("confidenceScoreLabel")} <strong>${confScore} / 100</strong></span>
          <span>${window.t("lessonsMasteredLabel")} <strong>${completedList.length} / ${allLessons.length}</strong></span>
        </div>
      </div>

      <!-- Stage 6: 3-Question Confidence Self-Check -->
      <div class="selfcheck-card" id="confidence-selfcheck-card">
        <div class="selfcheck-header">
          <h3 class="selfcheck-title">🎯 ${window.t("selfCheckTitle")}</h3>
          <button type="button" id="sc-listen-btn" class="btn-secondary selfcheck-listen-btn" onclick="GramaRouter.speakSelfCheckPrompt()" aria-label="${window.t("selfCheckListenBtn")}">
            ${window.t("selfCheckListenBtn")}
          </button>
        </div>
        <p class="selfcheck-subtitle">${window.t("selfCheckSubtitle")}</p>

        <div class="selfcheck-timing-row" role="group" aria-label="${window.t("selfCheckTitle")}">
          <button type="button" id="sc-timing-before" class="selfcheck-timing-btn ${selfCheckTiming === "before" ? "active" : ""}" aria-pressed="${selfCheckTiming === "before"}" onclick="GramaRouter.setSelfCheckTiming('before')">
            ${window.t("selfCheckBeforeBtn")}
          </button>
          <button type="button" id="sc-timing-after" class="selfcheck-timing-btn ${selfCheckTiming === "after" ? "active" : ""}" aria-pressed="${selfCheckTiming === "after"}" onclick="GramaRouter.setSelfCheckTiming('after')">
            ${window.t("selfCheckAfterBtn")}
          </button>
        </div>

        <div class="selfcheck-questions">
          ${selfCheckQuestions.map((qText, qIdx) => `
            <div class="selfcheck-q-block">
              <div class="selfcheck-q-label">${escapeHtml(qText)}</div>
              <div class="selfcheck-scale-row" role="group" aria-label="${escapeHtml(qText)}">
                ${scaleOptions.map((opt) => {
                  const isSel = selfCheckAnswers[qIdx] === opt.val;
                  return `
                    <button type="button"
                      id="sc-q${qIdx}-r${opt.val}"
                      class="selfcheck-rate-btn ${isSel ? "selected" : ""}"
                      aria-pressed="${isSel}"
                      aria-label="${escapeHtml(qText)} — ${opt.val}/5"
                      onclick="GramaRouter.selectSelfCheckRating(${qIdx}, ${opt.val})">
                      <span class="selfcheck-rate-icon" aria-hidden="true">${opt.icon}</span>
                      <span class="selfcheck-rate-num">${opt.val}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          `).join("")}
        </div>

        <button type="button" id="sc-save-btn" class="btn-primary selfcheck-save-btn" onclick="GramaRouter.submitSelfCheck()">
          ${window.t("selfCheckSaveBtn")}
        </button>

        <div id="sc-feedback-banner" class="facilitator-status-banner ${showSavedBanner ? "is-success" : ""}" style="${showSavedBanner ? "display:block;" : "display:none;"}" aria-live="polite">
          ${showSavedBanner ? escapeHtml(window.t("selfCheckSavedMsg")) : ""}
        </div>

        <div class="selfcheck-summary-box" id="sc-comparison-box">
          ${(latestBefore || latestAfter) ? `
            <div class="selfcheck-summary-grid">
              <div class="selfcheck-summary-pill">
                <span>${window.t("selfCheckBeforeSummary")}</span>
                <strong>${latestBefore ? `${latestBefore.avgScore} / 5` : "—"}</strong>
              </div>
              <div class="selfcheck-summary-pill">
                <span>${window.t("selfCheckAfterSummary")}</span>
                <strong>${latestAfter ? `${latestAfter.avgScore} / 5` : "—"}</strong>
              </div>
            </div>
          ` : `<div class="selfcheck-no-history">${window.t("selfCheckNoHistory")}</div>`}
        </div>
      </div>

      <!-- Badges Section -->
      <h3 class="section-title">🏅 ${window.t("badgesEarned")} (${unlockedBadges.length})</h3>
      <div class="badges-grid">
        ${badges.map(b => {
          const isUnlocked = unlockedBadges.includes(b.id);
          const bName = typeof b.name === "object" ? (b.name[lang] || b.name.en) : b.name;
          const bDesc = typeof b.desc === "object" ? (b.desc[lang] || b.desc.en) : b.desc;
          return `
            <div class="badge-item ${isUnlocked ? "" : "locked"}">
              <div class="badge-medal-icon">${b.icon}</div>
              <div class="badge-name">${bName}</div>
              <div style="font-size:0.75rem; color:var(--color-text-muted); margin-top:4px;">${bDesc}</div>
              <div style="font-size:0.75rem; font-weight:800; margin-top:6px; color:${isUnlocked ? "var(--color-secondary)" : "#999"};">
                ${isUnlocked ? window.t("unlockedLabel") : window.t("lockedLabel")}
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- Demo Mode & Reset Controls -->
      <div style="background:var(--color-surface); border:2px solid var(--color-border); border-radius:var(--radius-lg); padding:20px; margin-top:30px; display:flex; gap:16px; flex-wrap:wrap; justify-content:space-between; align-items:center;">
        <div>
          <div style="font-weight:800; font-size:1.1rem;">${window.t("demoBoxTitle")}</div>
          <div style="font-size:0.9rem; color:var(--color-text-muted);">${window.t("demoBoxDesc")}</div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <button class="btn-primary" onclick="GramaProgress.activateDemoMode()">${window.t("tryDemoBtn")}</button>
          <button class="btn-danger" onclick="GramaProgress.resetAllProgress()">${window.t("resetProgressBtn")}</button>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 8. SETTINGS & ACCESSIBILITY SCREEN
  // =========================================================================
  function renderSettingsScreen(viewport) {
    const isLargeText = document.body.classList.contains("large-text");
    const isHighContrast = document.body.classList.contains("high-contrast");
    const isReduceMotion = document.body.classList.contains("reduce-motion");
    const isVoiceAuto = localStorage.getItem("grama_voice_guidance") === "true";

    viewport.innerHTML = `
      <div class="settings-card">
        <h2 class="section-title">⚙️ ${window.t("settingsTitle")}</h2>

        <!-- Language Selector -->
        <div class="settings-row">
          <div>
            <div class="settings-label">🌐 ${window.t("languageSetting")}</div>
            <div style="font-size:0.9rem; color:var(--color-text-muted);">${window.t("languageSettingSub")}</div>
          </div>
          <div class="lang-selector">
            <button class="lang-btn ${(window.currentLang === 'en') ? 'active' : ''}" onclick="setLanguage('en')">English</button>
            <button class="lang-btn ${(window.currentLang === 'ta') ? 'active' : ''}" onclick="setLanguage('ta')">தமிழ்</button>
            <button class="lang-btn ${(window.currentLang === 'hi') ? 'active' : ''}" onclick="setLanguage('hi')">हिन्दी</button>
          </div>
        </div>

        <!-- Large Text Mode -->
        <div class="settings-row">
          <div>
            <div class="settings-label">${window.t("largeTextToggle")}</div>
            <div style="font-size:0.9rem; color:var(--color-text-muted);">${window.t("largeTextSub")}</div>
          </div>
          <label class="switch-toggle">
            <input type="checkbox" aria-label="${window.t("largeTextToggle")}" ${isLargeText ? "checked" : ""} onchange="GramaRouter.toggleAccessibility('large-text', this.checked)">
            <span class="slider-round"></span>
          </label>
        </div>

        <!-- High Contrast Mode -->
        <div class="settings-row">
          <div>
            <div class="settings-label">${window.t("highContrastToggle")}</div>
            <div style="font-size:0.9rem; color:var(--color-text-muted);">${window.t("highContrastSub")}</div>
          </div>
          <label class="switch-toggle">
            <input type="checkbox" aria-label="${window.t("highContrastToggle")}" ${isHighContrast ? "checked" : ""} onchange="GramaRouter.toggleAccessibility('high-contrast', this.checked)">
            <span class="slider-round"></span>
          </label>
        </div>

        <!-- Reduce Motion -->
        <div class="settings-row">
          <div>
            <div class="settings-label">${window.t("reduceMotionToggle")}</div>
            <div style="font-size:0.9rem; color:var(--color-text-muted);">${window.t("reduceMotionSub")}</div>
          </div>
          <label class="switch-toggle">
            <input type="checkbox" aria-label="${window.t("reduceMotionToggle")}" ${isReduceMotion ? "checked" : ""} onchange="GramaRouter.toggleAccessibility('reduce-motion', this.checked)">
            <span class="slider-round"></span>
          </label>
        </div>

        <!-- Auto Voice Guidance -->
        <div class="settings-row">
          <div>
            <div class="settings-label">${window.t("voiceGuidanceToggle")}</div>
            <div style="font-size:0.9rem; color:var(--color-text-muted);">${window.t("voiceGuidanceSub")}</div>
          </div>
          <label class="switch-toggle">
            <input type="checkbox" aria-label="${window.t("voiceGuidanceToggle")}" ${isVoiceAuto ? "checked" : ""} onchange="GramaRouter.toggleVoiceGuidance(this.checked)">
            <span class="slider-round"></span>
          </label>
        </div>

        <!-- Phone Voice Availability Status -->
        <div id="settings-tts-status-card" class="voice-tts-settings-card" role="status" aria-live="polite"></div>

        <!-- About / Icon Attribution -->
        <div style="margin-top:24px; padding:14px 16px; border-radius:var(--radius-md); background:var(--color-bg); border:1px solid var(--color-border);">
          <div style="font-weight:800; font-size:0.95rem; margin-bottom:4px;">ℹ️ ${window.t("iconDisclaimerTitle")}</div>
          <div style="font-size:0.9rem; color:var(--color-text-muted);">${window.t("iconDisclaimerText")}</div>
        </div>

        <!-- Install PWA Button -->
        <div style="margin-top:30px; padding-top:20px; border-top:1px solid var(--color-border); text-align:center;">
          <button id="pwa-install-btn" class="btn-primary" style="font-size:1.2rem; padding:16px 32px;" onclick="triggerPWAInstall()">
            ${window.t("installAppBtn")}
          </button>
          <p style="font-size:0.95rem; color:var(--color-text-muted); margin-top:8px;">
            ${window.t("installInstructions")}
          </p>
        </div>
      </div>
    `;
    if (window.GramaVoice && window.GramaVoice.refreshTtsNotice) {
      window.GramaVoice.refreshTtsNotice();
    }
  }

  // =========================================================================
  // 9. MOBILE MORE HUB SCREEN (Phone Doctor, Family, Progress, Settings)
  // =========================================================================
  function renderMoreScreen(viewport) {
    const items = [
      { href: "#phone-doctor", icon: "📱", title: window.t("navDoctor"), desc: window.t("doctorSubtitle") },
      { href: "#family", icon: "👨‍👩‍👧", title: window.t("navFamily"), desc: window.t("familySubtitle") },
      { href: "#progress", icon: "📊", title: window.t("navProgress"), desc: window.t("digitalConfidence") },
      { href: "#settings", icon: "⚙️", title: window.t("navSettings"), desc: window.t("languageSettingSub") }
    ];

    viewport.innerHTML = `
      <h2 class="section-title">☰ ${window.t("moreTitle")}</h2>
      <p style="color:var(--color-text-muted); font-size:1.05rem; margin-bottom:20px;">
        ${window.t("moreSubtitle")}
      </p>
      <div class="categories-grid">
        ${items.map(it => `
          <a href="${it.href}" class="cat-card" aria-label="${it.title}">
            <div class="cat-card-header">
              <div class="cat-icon-box">${it.icon}</div>
              <div class="cat-title-wrap">
                <h3 class="cat-title">${it.title}</h3>
              </div>
            </div>
            <p class="cat-desc">${it.desc}</p>
            <div class="cat-card-footer">
              <span class="cat-action-text">${it.title}</span>
              <span class="cat-arrow-circle">➔</span>
            </div>
          </a>
        `).join("")}
      </div>
    `;
  }

  function setSelfCheckTiming(timing) {
    selfCheckTiming = timing === "after" ? "after" : "before";
    const beforeBtn = document.getElementById("sc-timing-before");
    const afterBtn = document.getElementById("sc-timing-after");
    if (beforeBtn) {
      beforeBtn.classList.toggle("active", selfCheckTiming === "before");
      beforeBtn.setAttribute("aria-pressed", String(selfCheckTiming === "before"));
    }
    if (afterBtn) {
      afterBtn.classList.toggle("active", selfCheckTiming === "after");
      afterBtn.setAttribute("aria-pressed", String(selfCheckTiming === "after"));
    }
  }

  function selectSelfCheckRating(qIndex, val) {
    if (qIndex < 0 || qIndex > 2) return;
    selfCheckAnswers[qIndex] = Number(val);
    for (let r = 1; r <= 5; r++) {
      const btn = document.getElementById(`sc-q${qIndex}-r${r}`);
      if (btn) {
        const sel = r === Number(val);
        btn.classList.toggle("selected", sel);
        btn.setAttribute("aria-pressed", String(sel));
      }
    }
    const banner = document.getElementById("sc-feedback-banner");
    if (banner && banner.classList.contains("is-error")) {
      banner.style.display = "none";
      banner.classList.remove("is-error");
    }
  }

  function speakSelfCheckPrompt() {
    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";
    const text = [
      window.t("selfCheckSubtitle"),
      window.t("selfCheckQ1"),
      window.t("selfCheckQ2"),
      window.t("selfCheckQ3")
    ].join(". ");
    if (window.GramaVoice && window.GramaVoice.speakText) {
      window.GramaVoice.speakText(text, lang, true);
    }
  }

  async function submitSelfCheck() {
    const lang = window.currentLang || localStorage.getItem("grama_lang") || "en";
    const valid = selfCheckAnswers.every((v) => typeof v === "number" && v >= 1 && v <= 5);
    if (!valid) {
      const banner = document.getElementById("sc-feedback-banner");
      if (banner) {
        banner.style.display = "block";
        banner.className = "facilitator-status-banner is-error";
        banner.textContent = window.t("selfCheckSelectAllWarn");
      }
      if (window.GramaVoice && window.GramaVoice.speakText) {
        window.GramaVoice.speakText(window.t("selfCheckSelectAllWarn"), lang, true);
      }
      return;
    }

    if (window.GramaProgress && window.GramaProgress.saveConfidenceCheck) {
      await window.GramaProgress.saveConfidenceCheck(selfCheckTiming, selfCheckAnswers.slice());
    }
    selfCheckAnswers = [null, null, null];
    selfCheckJustSaved = true;
    if (window.GramaVoice && window.GramaVoice.speakText) {
      window.GramaVoice.speakText(window.t("selfCheckSavedMsg"), lang, true);
    }
    const viewport = document.getElementById("main-router-viewport");
    if (viewport) renderProgressScreen(viewport);
  }

  function toggleAccessibility(className, enabled) {
    if (enabled) {
      document.body.classList.add(className);
      localStorage.setItem(`grama_${className}`, "true");
    } else {
      document.body.classList.remove(className);
      localStorage.removeItem(`grama_${className}`);
    }
  }

  function toggleVoiceGuidance(enabled) {
    localStorage.setItem("grama_voice_guidance", enabled ? "true" : "false");
  }

  function scrollCategoryNav(direction) {
    const el = document.getElementById("cat-nav-scroll-container");
    if (el) {
      el.scrollBy({ left: direction * 260, behavior: "smooth" });
    }
  }

  function toggleCategoryWrap() {
    const wrapper = document.getElementById("cat-nav-scroll-container");
    const btn = document.getElementById("cat-nav-toggle-btn");
    if (wrapper) {
      wrapper.classList.toggle("wrap-mode");
      const isWrapped = wrapper.classList.contains("wrap-mode");
      if (btn) {
        btn.innerHTML = isWrapped 
          ? `◀▶ ${window.t("sliderMode") || "Slider"}` 
          : `⊞ ${window.t("showAllMode") || "All"}`;
      }
    }
  }

  return {
    initRouter,
    renderRoute,
    rotateDailyTip,
    completeDailyMission,
    handleSearch,
    runScamAnalysis,
    speakScamResult,
    loadScamPreset,
    openDoctorIssue,
    doctorYesSolved,
    doctorNoNext,
    selectFamilyRole,
    toggleFamilyCheck,
    selectAvatarChoice,
    addLearnerProfile,
    switchLearnerProfile,
    removeLearnerProfile,
    downloadExportJson,
    toggleExportCodeBox,
    copyExportCode,
    handleImportFile,
    importPastedCode,
    setSelfCheckTiming,
    selectSelfCheckRating,
    speakSelfCheckPrompt,
    submitSelfCheck,
    toggleAccessibility,
    toggleVoiceGuidance,
    scrollCategoryNav,
    toggleCategoryWrap
  };
})();

window.renderCurrentRoute = function() {
  if (window.GramaRouter) window.GramaRouter.renderRoute();
};

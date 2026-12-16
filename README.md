# GramaGuide — Offline-First Digital Literacy Companion
## கிராம கைடு | ग्रामगाइड

**GramaGuide** is an offline-first **"learn by doing, stay safe"** digital literacy PWA built strictly with vanilla web technologies (**HTML5, CSS3, Vanilla JavaScript, Service Worker `gramaguide-v2.5`, IndexedDB `GramaGuideDB` v2, and Web Speech API** — no framework or build step).

Designed for first-time smartphone users, elderly learners, farmers, homemakers, and small shopkeepers on low-end Android phones (`360×640` mobile-first layout, Tamil primary + English + Hindi, plus Tanglish in scam and intent matching).

---

## Core Learning Flow: "SEE → HEAR → TRY → COMPLETE"

1. **SEE**: Large SVG & emoji visual step cards (`Show Me` icon-first mode available).
2. **HEAR**: Web Speech synthesis (`js/voice.js`) reads instructions aloud in **தமிழ், English, or हिन्दी**, with automatic missing-TTS detection and large on-screen text fallback if the phone lacks a language voice pack.
3. **TRY**: Data-driven mock phone simulator (`js/simEngine.js` + `data/simulations.js`) across **25 / 25 lessons** (`0` coming-soon placeholders) using self-bundled SVG app icons (`assets/icons/sim/`), `48px+` touch targets, calm spoken hints on wrong taps, and safe-failure trap screens (for example, fake UPI collect requests, `.apk` links, fake payment screenshots, and AI voice-clone emergency scams).
4. **COMPLETE**: Local progress tracking, **7** badges, a **0–100** Digital Confidence bar, and a **3-Question Confidence Self-Check** (Before/After learning, 1–5 icon scale).

---

## What Actually Works (Verified Features)

* **25 Interactive Simulator Lessons** across **5 categories** (`data/lessons.js` + `data/simulations.js`):
  * 📱 **Phone & Internet (`phone_internet`)**: 5 lessons (`l_phone_1`, `l_phone_2`, `l_phone_3`, `l_phone_5`, `l_net_5`)
  * 💳 **Payments (`payments`)**: 4 lessons (`l_pay_2`, `l_pay_3`, `l_pay_4`, `l_pay_5`)
  * 🛡️ **Safety (`safety`)**: 9 lessons (`l_safe_1`–`l_safe_8`, `l_ai_5`)
  * 💬 **Daily Life (`daily_life`)**: 5 lessons (`l_comm_1`, `l_comm_2`, `l_comm_5`, `l_farm_3`, `l_maps_1`)
  * 🏪 **Shop & Business (`business`)**: 2 lessons (`l_biz_2`, `l_biz_5`)
* **Share-to-Check Scam Shield (`#scam-detector`)**: Data-driven offline rule engine (`data/scamRules.js` + `js/scamDetector.js`) + `manifest.json` `share_target` (`GET` `title`, `text`, `url`). Covers OTP/PIN collect traps, electricity cutoff, KYC freeze, courier/customs, fake `.apk` links, lottery/prize, job deposit scams, Digital Arrest/authority coercion, reverse-collect "sent by mistake" scams, double-money investment groups, and family-emergency lures across Tamil, Tanglish, English, and Hindi. Outputs a colour + icon verdict (*Safe / Caution / Dangerous*), reads it aloud, and shows "What to do next".
* **Offline Voice Intents & Text Fallback (`js/voiceIntents.js` + `data/voiceKeywords.js`)**: Matches spoken queries or offline typed search across all 25 lessons and 6 tool routes (`#scam-detector`, `#phone-doctor`, `#family`, `#progress`, `#practice`, `#settings`) in English, Tamil, Tanglish, and Hindi. Offers 2–3 large clarification buttons when ambiguous instead of opening a wrong lesson.
* **Daily Real-World Mission (`data/missions.js`)**: Date-seeded **14** safe daily micro-tasks on `#home`, localized in `en`/`ta`/`hi` with voice read-aloud, per-profile daily completion tracking, days-done counter, and a **Safety Tip** (`32` tips in `data/tips.js`) revealed after tapping "Done Today".
* **Facilitator & Teach Family Mode (`#family`, `js/facilitator.js`)**:
  * Multiple local learner profiles (`name` + avatar icon) on a shared phone, switching cleanly with isolated lessons/quizzes/missions/badges/self-checks.
  * Volunteer Class Summary view (lessons done, quizzes, mission days, Digital Confidence score).
  * Strict-validated offline **JSON file export/import** and **copy/paste progress code** (`<= 512 KB`, schema-sanitized). *(QR code transfer was intentionally skipped to keep zero external library dependencies.)*
  * Role-based **Teach Family** checklists persisted locally (`settings` store).
* **3-Question Confidence Self-Check (`#progress`)**: Rates calling/voice notes, safe UPI/QR payment, and spotting scams on a **1–5 icon scale** (`😟😕😐🙂🤩`) before and after learning, spoken aloud on demand, stored per profile with timestamps, and included in JSON export/import.
* **Visual Quiz (`#practice`, `data/quizzes.js`)**: **18** localized multiple-choice questions tied to the 25 active lessons.
* **Phone Doctor (`#phone-doctor`, `js/phoneDoctor.js`)**: **7** troubleshooting guides with real **Yes / No** step branching.
* **Offline Fonts, Accessibility & Non-Aggressive PWA Updates**:
  * Self-hosted **Noto Sans Tamil** and **Noto Sans Devanagari** `.woff2` fonts in `assets/fonts/` (no Google Fonts network calls).
  * Large Text Mode, High Contrast Mode, Reduced Motion support, Auto Voice Guidance toggle.
  * Versioned Service Worker (`gramaguide-v2.5`) precaching **66** core assets with `{ ignoreSearch: true }` app-shell routing and an **"Update Ready — Tap to Refresh"** banner that avoids resetting a learner mid-simulator.

---

## Project Structure

```text
├── index.html                        # App shell, navigation, onboarding modal, voice/update banners
├── manifest.json                     # PWA metadata, PNG 192/512/maskable + SVG icons, share_target
├── service-worker.js                 # Cache-first SW (gramaguide-v2.5), 66 precached offline assets
├── README.md
│
├── assets/
│   ├── fonts/                        # Self-hosted SIL OFL Noto Sans Tamil & Devanagari WOFF2 fonts (4 files)
│   └── icons/
│       ├── icon-192.png, icon-512.png, icon-maskable-512.png
│       ├── icon-192.svg, icon-512.svg
│       └── sim/                      # 31 self-bundled SVG icons (system + illustrative app look-alikes)
│
├── css/
│   ├── style.css                     # Design tokens, layouts, simulators, scam shield, facilitator, self-check
│   ├── responsive.css                # <768px bottom nav + #more menu & 360px portrait layout rules
│   └── accessibility.css             # Large Text, High Contrast, and Reduced Motion overrides
│
├── data/
│   ├── lessons.js                    # 25 focused lessons across 5 categories
│   ├── simulations.js                # Data-driven mock phone screens (25 / 25 lessons, en/ta/hi)
│   ├── quizzes.js                    # 18 multiple-choice visual quiz questions
│   ├── tips.js                       # 32 daily digital safety tips
│   ├── missions.js                   # 14 date-seeded daily real-world micro-missions
│   ├── scamRules.js                  # Weighted Scam Shield rules (en/ta/Tanglish/hi) + lastVerified metadata
│   └── voiceKeywords.js              # Offline multilingual keyword/phrase map for lessons & tool routes
│
├── js/
│   ├── app.js                        # App boot, font-safe init, onboarding, query share params, SW banner
│   ├── router.js                     # Hash router (#home, #learn, #lesson/:id, #practice, #scam-detector, #phone-doctor, #family, #progress, #settings, #more)
│   ├── translations.js               # 258 UI translation keys across en, ta, hi
│   ├── progress.js                   # IndexedDB GramaGuideDB v2 + scoped localStorage mirror + JSON export/import
│   ├── facilitator.js                # Strict JSON import/export schema validator & sanitizer
│   ├── simEngine.js                  # Data-driven multi-screen mock phone simulator renderer
│   ├── scamDetector.js               # Obfuscation normalizer + rule scorer + Share-to-Check UI helper
│   ├── voice.js                      # Web Speech synthesis, TTS voice-missing notice, mic/offline fallback
│   ├── voiceIntents.js               # Offline fuzzy/token matcher over 25 lessons & 6 routes
│   ├── phoneDoctor.js                # 7 troubleshooting workflows with Yes/No step branching
│   ├── lessons.js                    # 4-stage lesson view controller
│   ├── quiz.js                       # Quiz runner
│   └── offline.js                    # Offline/online status banner & indicator
│
├── docs/
│   └── translation-review.md         # 132 flagged spoken Tamil/Hindi review items (not precached)
│
└── tests/                            # Offline Node verification sets (not precached)
    ├── scamTestSet.js                # 60-message dev test set (30 scam, 30 genuine)
    ├── scamHeldOutSet.js             # 20-message unseen held-out test set (10 scam, 10 genuine)
    └── voiceIntents.js               # 53-phrase intent routing test suite
```

---

## IndexedDB Schema (`GramaGuideDB`, Version 2)

All learner data stays strictly on the device (`js/progress.js`) unless a volunteer explicitly downloads or copies a JSON export:

| Object Store | Key / Index | Purpose |
| :--- | :--- | :--- |
| `profiles` | `id` | Learner profiles (`default` seeded on upgrade from v1) with `name`, `avatar`, `createdAt`. |
| `learnerProgress` | `id` (`${profileId}:${lessonId}`), index `byProfile` | Lesson completions. Legacy IDs from pre-cut versions stay stored safely without inflating active totals (`<= 25/25`). |
| `learnerQuizzes` | `id` (`${profileId}:${quizId}`), index `byProfile` | Latest correctness per quiz question (`18` active questions). |
| `missions` | `id` (`${profileId}:${dateStr}`), index `byProfile` | Daily Mission completion date log (`YYYY-MM-DD`). |
| `confidenceChecks` | `id` (`${profileId}:${timing}_${ts}`), index `byProfile` | Pre/post 3-question Confidence Self-Check records (`timing: "before" \| "after"`, `answers`, `avgScore`, `createdAt`). |
| `settings` | `key` | Language, accessibility flags, voice guidance flag, and persisted Teach Family checklist state. |

---

## How to Run Locally

Static HTTP(S) is required (classic scripts, IndexedDB scope, and Service Worker will not run over `file://`):

```bash
# Option 1 (Node)
npx serve .

# Option 2 (Python)
python -m http.server 8080
```

Open the served URL (for example `http://localhost:8080`) in Chrome or Edge. Switch DevTools to `360×640` mobile view and toggle **Network → Offline** after initial load to test offline mode.

To run the offline Node verification suites:

```bash
node tests/scamTestSet.js
node tests/scamHeldOutSet.js
node tests/voiceIntents.js
```

---

## How to Deploy & Test PWA `share_target` on Android

Because Android Chrome WebAPK installation (`share_target`) requires **HTTPS with a valid certificate and public/reachable origin** (plain `http://localhost` or LAN HTTP does not register system Share intents on a physical phone):

1. **Deploy statically to any free HTTPS host** (no server code needed):
   * **GitHub Pages**: Push repository to GitHub → *Settings → Pages → Deploy from branch (`main` / root)*. Note: relative `./` paths in `manifest.json` and `service-worker.js` work on subpath deployments such as `https://<user>.github.io/<repo>/`.
   * **Cloudflare Pages / Netlify / Vercel**: Connect the repo or upload the static folder directly (`Build command`: none, `Output directory`: `.`).
2. **Install GramaGuide on an Android phone**:
   * Open the deployed HTTPS URL in **Android Chrome**.
   * Tap the browser menu (`⋮`) → **Add to Home screen / Install app** (wait for Chrome to mint the WebAPK so OS share intents register).
3. **Test `share_target` end-to-end**:
   * Open **Messages** or **WhatsApp**, long-press a test SMS/message, tap **Share**, and choose **GramaGuide**.
   * Android launches `./index.html?title=...&text=...&url=...`. The Service Worker serves the cached shell offline (`ignoreSearch: true`), `js/app.js` detects shared query parameters, strips them cleanly from history, routes to `#scam-detector`, prefills the message box, and triggers `GramaRouter.runScamAnalysis()` automatically.
4. **Quick desktop/local check without installing**:
   * Visit `http://localhost:8080/index.html?text=URGENT%20electricity%20disconnect%20tonight%20share%20OTP#home` — it auto-routes to `#scam-detector`, loads the text, and shows the verdict.

---

## Maintainer's Fact-Verification Checklist (`lastVerified: null`)

GramaGuide never presents unverified government schemes, prices, or helpline numbers as authoritative. Before community rollout, review:

| Item | Location | Current Status | Action Required |
| :--- | :--- | :--- | :--- |
| National Cyber Fraud Helpline `1930` & `cybercrime.gov.in` | `data/scamRules.js` (`SCAM_HELPLINES.cyberFraud`, lines 7–12) | `lastVerified: null` + `TODO` | Verify `1930` & `cybercrime.gov.in` against official MHA / I4C notifications and set `lastVerified` date. |
| Cybercrime helpline & portal steps inside Fraud Recovery lesson (`l_safe_8`) | `data/simulations.js` (`meta.lastVerified`, line 2256 & screens lines 2319–2320) | `lastVerified: null` + `TODO` | Confirm wording (`"Call 1930 / Verify locally"`) matches current official Tamil Nadu / national cybercrime reporting guidance. |
| Spoken Tamil (`ta`) & Hindi (`hi`) community phrasing | `docs/translation-review.md` (**132** `// REVIEW-TA` and `// REVIEW-HI` rows) | Pending human review | Have native rural Tamil and Hindi speakers review conversational phrasing in the **Corrected Text** column. |

---

## How Reliable Is This Checker? & Known Limitations

### 1. Rule-Based Scam Shield (`data/scamRules.js`)
* Uses weighted regex/keyword rules, obfuscation normalization (`O-T-P`, `p.i.n`, spaced letters), and structural co-occurrence rules rather than an AI/cloud model.
* **Measured on small author-curated sets:**
  * Development set (`tests/scamTestSet.js`, `60` messages: `30` scam, `30` genuine): **100% precision (`30/30`), 100% recall (`30/30`), `0` genuine messages flagged Dangerous**.
  * Unseen held-out set (`tests/scamHeldOutSet.js`, `20` messages: `10` scam, `10` genuine, zero rule tuning after writing): **100% precision (`10/10`), 100% recall (`10/10`), `0` genuine messages flagged Dangerous**.
* **Limitations:** These are small synthetic sets, not live telecom traffic. Novel scam wording, regional dialects, voice calls, or scam text inside screenshots/images can be missed, and unusual benign messages can trigger Caution. The UI explicitly states *"looks like a scam"* / *"looks safe, but verify"* in English, Tamil, and Hindi.

### 2. Offline Voice Intents & Phone Speech (`js/voice.js`, `js/voiceIntents.js`)
* **Matcher accuracy on synthetic phrases (`tests/voiceIntents.js`, `53` phrases):** `45/45` single-intent phrases (`en`/`ta`/Tanglish/`hi`) routed to the exact target, `2/2` ambiguous single-word queries (`"video"`, `"bank"`) returned clarification cards instead of guessing, and `6/6` unrelated off-topic phrases were rejected (`0` false auto-opens).
* **Hardware/Browser dependency:** `SpeechSynthesis` (spoken Tamil/Hindi) depends on OS TTS packs installed on the user's phone (headless desktop Chrome has no local Tamil/Hindi voice). GramaGuide detects missing voices, displays instructions for Android TTS settings, and works fully with large text. Live `SpeechRecognition` (microphone) frequently requires internet or vendor services on Android Chrome; when offline/blocked, GramaGuide surfaces an offline text search fallback box.

### 3. Icons, Content & Tooling Scope
* **Icons are illustrative, not affiliated with any brand.** Simulator icons in `assets/icons/sim/` are custom self-bundled SVGs with generic/neutral styling (such as neutral `"UPI app"` and stylized chat/store/map icons) and zero third-party logos.
* **Maps (`l_maps_1`)**: The map screen is a simple schematic route illustration with fictional place names, not real GPS or map tiles (explicitly stated on screen).
* **PWA verification**: Manifest parsing and installability were verified cleanly (`0` manifest/installability errors) via headless Chrome DevTools Protocol; full CLI Lighthouse audits were not run because Lighthouse CLI is not installed in the offline test environment.
* **Privacy**: No analytics, accounts, or servers. Learner first name, avatar, badges, and self-checks remain local on device until manually exported.

---

## 3-Minute Demo Script (Presentation Walkthrough)

1. **0:00 – 0:45 | Share-to-Check Scam Shield (`#scam-detector`):**
   * Open `#scam-detector` (or launch `?text=URGENT%20EB%20electricity%20bill%20unpaid%20power%20cut%20tonight%20share%20OTP`), tap **Check Safety**, highlight the red **Dangerous** verdict, plainspoken explanation, *"looks like a scam — verify"* disclaimer, and *"What to do next"* card.
   * Paste a genuine bank OTP notice preset to show it stays **Safe**.
2. **0:45 – 1:35 | Safe-Failure UPI Simulator (`#lesson/l_pay_4`):**
   * Turn Chrome DevTools **Offline** (`360×640`). Open *Payments → Fake Collect Request Trap (`l_pay_4`)*.
   * Walk through SEE → HEAR → TRY: tap the bait *"Receive ₹2,000"* banner and enter the fictional PIN (`1234`) to trigger the calm **Safe Failure (`PRACTICE ONLY — ₹0 LOST`)** explanation showing how collect traps steal money instead of crediting it, then retry safely by pressing **Decline / Reject**.
3. **1:35 – 2:15 | Offline Voice Intent (`🎤` / `#more`):**
   * Tap the mic / search bar and speak (or type offline in the fallback input): `"upi panam anuppu"` (Tanglish) or `"बिजली कटौती"` (Hindi) to jump straight to the matching simulator, or `"bank"` to show large clarification buttons rather than guessing blindly.
4. **2:15 – 3:00 | Facilitator Mode & 3-Question Confidence Self-Check (`#family` + `#progress`):**
   * Open `#progress`, complete the **3-Question Confidence Self-Check** (`😟`–`🤩`, *Before* vs *After*), tap Save.
   * Open `#family`, switch between two learner profiles, view the **Volunteer Class Summary**, and tap **Download JSON File** to show offline backup including learner lessons, quizzes, missions, and self-checks.

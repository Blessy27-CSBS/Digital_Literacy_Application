# GramaGuide — Offline-First Digital Literacy Companion
## கிராம கைடு | ग्रामगाइड

**GramaGuide** is an offline-first digital literacy companion built with vanilla web technologies: **HTML5, CSS3, Vanilla JavaScript, Service Worker, IndexedDB, and Web Speech API** (no build step).

Designed for first-time smartphone users, rural communities, elderly learners, farmers, homemakers, and small shopkeepers on low-end Android phones.

---

## Core Flow: "SEE → HEAR → TRY → COMPLETE"

1. **SEE**: Large visual icons and numbered step cards (`Show Me` icon-first mode available).
2. **HEAR**: Web Speech synthesis reads instructions aloud in **English, தமிழ், or हिन्दी** (subject to device TTS voice availability).
3. **TRY**: Data-driven mock phone simulator (`js/simEngine.js`) with self-bundled SVG icons (`assets/icons/sim/`), `48px+` tap targets, calm spoken hints on wrong taps, and safe-failure scenarios (`11` converted lessons; `14` remaining lessons show an honest `"coming soon"` card until converted).
4. **COMPLETE**: Local progress tracking, badge unlocks, and Digital Confidence score updates.

---

## Current Features

* **25 Focused Lessons** across 5 merged categories:
  * 📱 **Phone & Internet** (5 lessons)
  * 💳 **Payments** (4 lessons)
  * 🛡️ **Safety** (9 lessons)
  * 💬 **Daily Life** (5 lessons)
  * 🏪 **Shop & Business** (2 lessons)
* **"Is This Safe?" Scam Detector**: Rule-based offline analyzer for suspicious SMS/WhatsApp text with 10 sample presets.
* **"Phone Doctor"**: Step-by-step troubleshooting with Yes/No branching across 7 common smartphone problems.
* **"Facilitator & Teach Family"**: Role-based teaching checklists with locally persisted progress per profile.
* **Digital Confidence Score (0–100)** & 7 local badges (legacy progress from earlier removed lesson IDs is preserved safely).
* **32 Digital Safety Tips** (`data/tips.js`) & **18 Visual Quizzes** (`data/quizzes.js`).
* **Accessibility Controls**: Large Text Mode, High Contrast Mode, Reduced Motion, and Automatic Voice Narration toggle.

---

## Project Structure

```text
├── index.html                 # Main single-page application shell
├── manifest.json              # PWA manifest
├── service-worker.js          # Cache-first service worker (gramaguide-v1.5)
│
├── css/
│   ├── style.css              # Core design system & simulator styling
│   ├── responsive.css         # Mobile bottom nav (< 768px) & 360px layout rules
│   └── accessibility.css      # Large text, high contrast, reduced motion
│
├── data/
│   ├── lessons.js             # 25 focused lessons across 5 categories
│   ├── simulations.js         # Data-driven simulator screens (en, ta, hi)
│   ├── quizzes.js             # 18 multiple-choice questions
│   └── tips.js                # 32 digital safety and literacy tips
│
├── js/
│   ├── app.js                 # App initializer, onboarding modal, SW registration
│   ├── router.js              # Hash router (#home, #learn, #lesson/:id, #practice, #scam-detector, #phone-doctor, #family, #progress, #settings, #more)
│   ├── translations.js        # i18n dictionary (en, ta, hi)
│   ├── progress.js            # IndexedDB (GramaGuideDB v2) + legacy ID preservation
│   ├── offline.js             # Online/offline banner & badge listener
│   ├── voice.js               # Web Speech API synthesis & recognition controller
│   ├── scamDetector.js        # Offline rule-based scam detector
│   ├── phoneDoctor.js         # Troubleshooting step definitions
│   ├── simEngine.js           # Data-driven phone simulator engine
│   ├── lessons.js             # 4-stage lesson renderer
│   └── quiz.js                # Quiz runner
│
├── assets/
│   └── icons/
│       ├── icon-192.svg
│       ├── icon-512.svg
│       └── sim/               # Self-bundled simulator SVG icons (system + illustrative look-alikes)
│
└── README.md
```

---

## How to Run Locally

Serve the repository folder with any static HTTP server (classic `<script>` tags + Service Worker require HTTP/HTTPS, not `file://`):

```bash
npx serve .
```

or

```bash
python -m http.server 8080
```

Then open the served URL in your browser.

---

## IndexedDB Schema (`GramaGuideDB`, Version 2)

All progress is stored 100% locally on the device (no backend server):

* `profiles`: Learner profiles (`default` seeded on upgrade)
* `learnerProgress`: Completed lessons keyed by `${profileId}:${lessonId}`
* `learnerQuizzes`: Quiz attempts keyed by `${profileId}:${quizId}`
* `missions`: Daily mission completion records
* `confidenceChecks`: Pre/post confidence check records
* `settings`: App settings & persisted family checklist state

*(Note: Remaining helpline references such as `1930` carry `lastVerified: null` and `TODO` comments pending verification against official sources.)*

---

## How Reliable Is This Checker?

* The offline Scam Shield (`data/scamRules.js` + `js/scamDetector.js`) uses weighted keyword/pattern rules and structural co-occurrence checks across English, Tamil, Tanglish, and Hindi.
* **Measured on small synthetic/curated test sets:**
  * Development set (`tests/scamTestSet.js`, `60` messages: `30` scams, `30` genuine): **100% precision**, **100% recall**, `0` genuine messages flagged Dangerous.
  * Unseen held-out set (`tests/scamHeldOutSet.js`, `20` messages: `10` scams, `10` genuine, no tuning afterward): **100% precision**, **100% recall**, `0` genuine messages flagged Dangerous.
* **Limitations:** These are small author-curated sets, not a large real-world corpus. Rule-based checks can miss brand-new scam phrasing, regional dialect variations, voice calls, or images/screenshots, and may occasionally flag safe messages. The UI always states *"looks like a scam"* or *"looks safe, but verify"* rather than claiming certainty.

---

## Icon Notice & Cyber Safety Guarantee

* **Icons are illustrative, not affiliated with any brand.** Simulator app icons in `assets/icons/sim/` are original self-bundled SVGs with neutral/generic styling (e.g., neutral `"UPI app"` icon) and no official trademarked logos.
* GramaGuide **never** asks for, collects, or transmits real bank account numbers, ATM/UPI PINs, OTPs, Aadhaar numbers, or passwords.
* All payment, dialer, and message screens are 100% local educational simulations.

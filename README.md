# GramaGuide — Offline-First Digital Literacy Companion
## கிராம கைடு | ग्रामगाइड

**GramaGuide** is an offline-first digital literacy companion built with vanilla web technologies: **HTML5, CSS3, Vanilla JavaScript, Service Worker, IndexedDB, and Web Speech API** (no build step).

Designed for first-time smartphone users, rural communities, elderly learners, farmers, homemakers, and small shopkeepers on low-end Android phones.

---

## Core Flow: "SEE → HEAR → TRY → COMPLETE"

1. **SEE**: Large visual icons and numbered step cards (`Show Me` icon-first mode available).
2. **HEAR**: Web Speech synthesis reads instructions aloud in **English, தமிழ், or हिन्दी** (subject to device TTS voice availability).
3. **TRY**: Interactive sandboxes for Dialer, SMS, Camera, and UPI Payment (remaining lessons currently use a fallback card until Phase 1 converts them to the data-driven simulator engine).
4. **COMPLETE**: Local progress tracking, badge unlocks, and Digital Confidence score updates.

---

## Current Features

* **51 Lessons** across 10 categories (Smartphone Basics, Internet Basics, Digital Payments & UPI, Online Safety & Scams, Government Services, Smart Farmer Tools, Smart Shop & Business, Communication, Maps & Navigation, AI Made Simple).
* **"Is This Safe?" Scam Detector**: Rule-based offline analyzer for suspicious SMS/WhatsApp text with 10 sample presets.
* **"Phone Doctor"**: Visual step cards for 7 common smartphone problems.
* **"Teach My Family" Mode**: Role-based teaching checklists (Grandparent, Parent, Child, Farmer, Shopkeeper).
* **Digital Confidence Score (0–100)** & 7 local badges.
* **50 Digital Safety Tips** (`data/tips.js`) & **30 Visual Quizzes** (`data/quizzes.js`).
* **Accessibility Controls**: Large Text Mode, High Contrast Mode, Reduced Motion, and Automatic Voice Narration toggle.

---

## Project Structure

```text
├── index.html                 # Main single-page application shell
├── manifest.json              # PWA manifest
├── service-worker.js          # Cache-first service worker (gramaguide-v1.1)
│
├── css/
│   ├── style.css              # Core design system & layout
│   ├── responsive.css         # Mobile bottom nav (< 768px) & responsive rules
│   └── accessibility.css      # Large text, high contrast, reduced motion
│
├── data/
│   ├── lessons.js             # 51 lessons (steps, voiceText, simulation config)
│   ├── quizzes.js             # 30 multiple-choice questions
│   └── tips.js                # 50 digital safety and literacy tips
│
├── js/
│   ├── app.js                 # App initializer, onboarding modal, SW registration
│   ├── router.js              # Hash router (#home, #learn, #lesson/:id, #practice, #scam-detector, #phone-doctor, #family, #progress, #settings, #more)
│   ├── translations.js        # i18n dictionary (en, ta, hi)
│   ├── progress.js            # IndexedDB (GramaGuideDB v2) + localStorage mirror
│   ├── offline.js             # Online/offline banner & badge listener
│   ├── voice.js               # Web Speech API synthesis & recognition controller
│   ├── scamDetector.js        # Offline rule-based scam detector
│   ├── phoneDoctor.js         # Phone troubleshooting issue cards
│   ├── lessons.js             # 4-stage lesson renderer & simulators
│   └── quiz.js                # Quiz runner
│
├── assets/
│   └── icons/
│       ├── icon-192.svg
│       └── icon-512.svg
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
* `missions`: Daily mission completion records (for upcoming Daily Mission)
* `confidenceChecks`: Pre/post confidence check records
* `settings`: App settings store

*(Note: Government scheme details, fees, URLs, and helpline numbers in `data/` carry `lastVerified: null` and `TODO` comments pending verification against official sources.)*

---

## Cyber Safety Guarantee

* GramaGuide **never** asks for, collects, or transmits real bank account numbers, ATM/UPI PINs, OTPs, Aadhaar numbers, or passwords.
* All payment, dialer, and portal screens are 100% local educational simulations.

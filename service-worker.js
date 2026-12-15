// GramaGuide — Progressive Web App Service Worker
// Offline-first caching strategy for all lessons, datasets, styles, scripts, and SVG icons

const CACHE_NAME = "gramaguide-v2.4";

const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./css/responsive.css",
  "./css/accessibility.css",
  "./data/lessons.js",
  "./data/simulations.js",
  "./data/scamRules.js",
  "./data/quizzes.js",
  "./data/tips.js",
  "./data/missions.js",
  "./data/voiceKeywords.js",
  "./js/translations.js",
  "./js/facilitator.js",
  "./js/progress.js",
  "./js/offline.js",
  "./js/voiceIntents.js",
  "./js/voice.js",
  "./js/scamDetector.js",
  "./js/phoneDoctor.js",
  "./js/simEngine.js",
  "./js/lessons.js",
  "./js/quiz.js",
  "./js/router.js",
  "./js/app.js",
  "./assets/fonts/noto-sans-tamil-regular.woff2",
  "./assets/fonts/noto-sans-tamil-bold.woff2",
  "./assets/fonts/noto-sans-devanagari-regular.woff2",
  "./assets/fonts/noto-sans-devanagari-bold.woff2",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/icons/icon-192.svg",
  "./assets/icons/icon-512.svg",
  "./assets/icons/sim/alert-danger.svg",
  "./assets/icons/sim/bank-passbook.svg",
  "./assets/icons/sim/calculator-app.svg",
  "./assets/icons/sim/call-end.svg",
  "./assets/icons/sim/camera.svg",
  "./assets/icons/sim/check-success.svg",
  "./assets/icons/sim/contacts.svg",
  "./assets/icons/sim/crop-leaf.svg",
  "./assets/icons/sim/forward-arrow.svg",
  "./assets/icons/sim/khata-lookalike.svg",
  "./assets/icons/sim/link-web.svg",
  "./assets/icons/sim/lock-pin.svg",
  "./assets/icons/sim/lottery-gift.svg",
  "./assets/icons/sim/map-route-schematic.svg",
  "./assets/icons/sim/maps-lookalike.svg",
  "./assets/icons/sim/messages-sms.svg",
  "./assets/icons/sim/mic-voice.svg",
  "./assets/icons/sim/news-verify.svg",
  "./assets/icons/sim/phone-dialer.svg",
  "./assets/icons/sim/playstore-lookalike.svg",
  "./assets/icons/sim/power-bolt.svg",
  "./assets/icons/sim/qr-code.svg",
  "./assets/icons/sim/retry-arrow.svg",
  "./assets/icons/sim/settings.svg",
  "./assets/icons/sim/shield-safe.svg",
  "./assets/icons/sim/shop-store.svg",
  "./assets/icons/sim/social-profile.svg",
  "./assets/icons/sim/upi-app.svg",
  "./assets/icons/sim/video-call.svg",
  "./assets/icons/sim/whatsapp-lookalike.svg",
  "./assets/icons/sim/wifi-signal.svg"
];

// Install: Pre-cache core shell, fonts, and data; wait cleanly for user-triggered update
self.addEventListener("install", (event) => {
  console.log("[ServiceWorker] Installing GramaGuide offline cache...");
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
});

// Allow active client to trigger update only when user taps "Tap to Refresh"
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

// Activate: Clean up old versions
self.addEventListener("activate", (event) => {
  console.log("[ServiceWorker] Activating new Service Worker...");
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) {
            console.log("[ServiceWorker] Removing old cache:", key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => {
      return self.clients.claim();
    })
  );
});

// Fetch: Cache-first with ignoreSearch for app shell / share_target URLs
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== "basic") {
          return networkResponse;
        }

        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return networkResponse;
      }).catch(() => {
        if (event.request.mode === "navigate" || (event.request.headers.get("accept") && event.request.headers.get("accept").includes("text/html"))) {
          return caches.match("./index.html", { ignoreSearch: true });
        }
      });
    })
  );
});

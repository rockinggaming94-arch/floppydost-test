const CACHE_NAME = 'floppy-dost-v3';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './game.js',
  './manifest.json',
  './og-image.png',
  './assets/bgmusic.mpeg',
  './assets/default_face.png',
  './assets/logo.png',
  './assets/out.mp4'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});

// ---------- DAILY NOTIFICATION SYSTEM ----------
const DAILY_MESSAGES = [
  { title: '\ud83c\udfae Floppy Dost Misses You!', body: 'Your daily reward is waiting! Come collect your coins \ud83d\udcb0' },
  { title: '\ud83d\udd25 Streak Alert!', body: "Don't lose your daily streak! Log in to claim your reward \ud83c\udfc6" },
  { title: '\ud83d\udce6 Mystery Box Ready!', body: 'Play today \u2014 score high and earn a Mystery Box! \ud83c\udf81' },
  { title: '\ud83d\udcaa Beat Your Best!', body: 'Think you can top your high score? Come try! \ud83d\ude80' },
  { title: '\ud83e\ude99 Free Coins Inside!', body: 'Your daily coins are piling up. Come grab them! \ud83d\udc8e' },
  { title: '\ud83d\ude02 Prank Time!', body: "Your friend's face is waiting to fly! Open Floppy Dost \ud83d\udc35" },
  { title: '\ud83c\udfaf New Challenge!', body: 'Can you pass 50 pipes today? Only legends can! \ud83d\udc51' }
];

const DAY_MS = 24 * 60 * 60 * 1000;
let notifTimer = null;

// Listen for schedule messages from main thread
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SCHEDULE_DAILY_NOTIFICATION') {
    const delayMs = event.data.delayMs || DAY_MS;
    scheduleNotification(delayMs);
  }
});

function scheduleNotification(delayMs) {
  // Clear any existing timer
  if (notifTimer) clearTimeout(notifTimer);

  notifTimer = setTimeout(async () => {
    // Send the notification
    const msg = DAILY_MESSAGES[Math.floor(Math.random() * DAILY_MESSAGES.length)];
    try {
      await self.registration.showNotification(msg.title, {
        body: msg.body,
        icon: './assets/logo.png',
        badge: './assets/logo.png',
        tag: 'floppy-dost-daily',
        renotify: true,
        vibrate: [200, 100, 200],
        data: { url: './' },
        actions: [
          { action: 'play', title: '\ud83c\udfae Play Now' },
          { action: 'dismiss', title: 'Later' }
        ]
      });
    } catch(e) {}

    // Re-schedule for next day (exactly 24 hours)
    scheduleNotification(DAY_MS);
  }, delayMs);
}

// Handle notification click — open/focus the game
self.addEventListener('notificationclick', event => {
  event.notification.close();
  if (event.action === 'dismiss') return;

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow('./');
    })
  );
});

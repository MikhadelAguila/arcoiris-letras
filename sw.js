/*
 * Service worker: permite usar la app sin conexión tras la primera visita.
 * Estrategia «network-first»: si hay red se sirve siempre la versión más nueva
 * (así una actualización en GitHub Pages llega sin tener que vaciar cachés);
 * sin red se usa la copia guardada.
 * Si añades un archivo, inclúyelo en ASSETS y sube VERSION.
 */
const VERSION = 'arcoiris-v7';

// Audios pregrabados (letras, sílabas, palabras): se leen del propio manifest.
try { importScripts('audio/manifest.js'); } catch (e) { /* sin audios */ }
const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'assets/icon.svg',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/star.svg',
  'css/base.css',
  'css/components.css',
  'css/screens.css',
  'css/animations.css',
  'audio/manifest.js',
  'js/core/util.js',
  'js/core/storage.js',
  'js/core/audio.js',
  'js/core/router.js',
  'js/data/phrases.js',
  'js/data/letters.js',
  'js/data/syllables.js',
  'js/data/words.js',
  'js/data/audio-keys.js',
  'js/ui/icons.js',
  'js/ui/illustrations.js',
  'js/ui/illustrations-more.js',
  'js/ui/illustrations-animals-home.js',
  'js/ui/illustrations-food-toys.js',
  'js/ui/illustrations-world.js',
  'js/ui/elly.js',
  'js/ui/feedback.js',
  'js/ui/components.js',
  'js/ui/letter-panel.js',
  'js/screens/start.js',
  'js/screens/home.js',
  'js/screens/m1-vowels.js',
  'js/screens/m2-alphabet.js',
  'js/screens/m3-syllables.js',
  'js/screens/m4-words.js',
  'js/screens/m5-games.js',
  'js/screens/rewards.js',
  'js/screens/parents.js',
  'js/main.js',
];

const AUDIO = Object.values((self.App && self.App.audioManifest) || {});

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS.concat(AUDIO))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match('index.html'))));
});

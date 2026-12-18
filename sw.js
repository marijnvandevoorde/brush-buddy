/* Brush Buddy service worker — offline-first caching. */
const CACHE = "brush-buddy-v46";
const HEROES = ["fairy", "girl-dentist", "boy-dentist", "girl-super", "boy-super", "unicorn", "astronaut", "pirate", "puppy", "ninja", "princess", "panda", "dinosaur", "dolphin", "robot", "wizard", "knight", "dragon", "kitten", "lion", "mermaid", "soccer", "skateboarder", "penguin", "planet", "monkey", "capybara", "firefighter", "police", "cowboy", "builder", "chef", "explorer", "axolotl", "ghost", "ballerina", "racer", "nurse", "doctor", "zookeeper", "bunny", "fox", "koala", "sloth", "owl", "bear", "elephant", "giraffe", "yeti", "phoenix", "rainbow", "star", "genie", "santa", "reindeer", "firework", "threekings", "goat", "liondancer", "fanous", "eid", "irishdancer", "goldfish", "easterbell", "easterbunny", "dreidel", "carnival", "holi", "frog", "koinobori", "mooncake", "bee", "diwali", "pumpkin", "muertos", "turkey", "sinterklaas", "piet", "earthmonkey"];
const ASSETS = [
  ".",
  "index.html",
  "styles.css",
  "streak-logic.js",
  "seasons.js",
  "app.js",
  "streaks.js",
  "manifest.webmanifest",
  // Self-hosted so the app renders identically offline and makes no third-party
  // request. These are required, not optional: without them the first paint
  // falls back to a system font.
  "fonts.css",
  "fonts/baloo2-latin.woff2",
  "fonts/baloo2-latin-ext.woff2",
  "fonts/nunito-latin.woff2",
  "fonts/nunito-latin-ext.woff2",
  ...HEROES.map((h) => `manifests/${h}.webmanifest`),
];
// Optional hero art, clips + per-buddy icons — cached if present; missing must NOT fail install.
const OPTIONAL = [
  ...HEROES.map((h) => `heroes/${h}.webm`),
  // WebKit cannot decode the WebM's alpha plane and takes these instead.
  ...HEROES.map((h) => `heroes/${h}.mp4`),
  ...HEROES.map((h) => `heroes/${h}.png`),
  ...HEROES.flatMap((h) => [
    `icons/hero-${h}-64.png`, `icons/hero-${h}-192.png`, `icons/hero-${h}-512.png`,
    `icons/hero-${h}-maskable-512.png`, `icons/hero-${h}-apple-180.png`,
  ]),
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS).then(() => Promise.allSettled(OPTIONAL.map((u) => c.add(u)))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const network = fetch(e.request)
        .then((res) => {
          if (res && res.ok && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});

# 🪥 Brush Buddy

A friendly, installable **Progressive Web App** that guides you (or your kids)
through brushing all four quadrants of your teeth for a full two minutes.

Get it on the [App Store](https://apps.apple.com/app/id6807365051) or
[Google Play](https://play.google.com/store/apps/details?id=co.smallvictories.brushbuddy).

## How it works

- The upper and lower teeth are split into **four quadrants**.
- Every **30 seconds** the highlighted quadrant advances, so you spend equal
  time on each: **top-right → top-left → bottom-left → bottom-right**.
- A **smiley face** in the middle gets happier as you go. It breaks into a big
  **smile at 2:00** (the recommended brushing time)…
- …and then **⭐ star eyes + confetti at 2:30** as a little reward for finishing
  with a rinse.
- A progress ring frames the face, with gentle beeps each time it's time to
  switch quadrants. Never a vibration: the phone stands by the sink.

## Features

- 📱 **Installable PWA** — add to your home screen and run full-screen, offline.
- 🔊 Sound cues (toggleable) using the Web Audio API — no audio files needed.
- 📳 Haptic feedback on supported devices.
- 💡 Keeps the screen awake while brushing (Screen Wake Lock API where available).
- 🎨 Pure HTML/CSS/SVG/JS — **no build step, no dependencies**.

## Run it locally

Because service workers require a server (not `file://`), serve the folder:

```bash
# Python
python3 -m http.server 8000
# then open http://localhost:8000
```

Or any static server (`npx serve`, etc.).

## Deploy

Served at `brush-buddy.small-victories.co` on **Cloudflare Pages**,
deployed straight from `main` — there is no build step, so pushing to `main`
publishes the repo root as-is. Project settings (custom domain, production
branch) live in the Cloudflare dashboard, not in this repo.

`_headers` is the one piece of deploy config that *is* committed: security
headers, plus Cache-Control rules meant to stop the app shell from being
installed into the service-worker cache from a stale HTTP copy. Note that the
Cache-Control half is currently overridden for `.js`/`.css` by the zone's
4-hour Browser Cache TTL — see the comments in that file for what to flip.

The web version is **unlisted**: people should install the app from the
stores instead. `index.html` carries a `noindex, nofollow` robots meta tag,
`_headers` adds `X-Robots-Tag` to every response, and `robots.txt` disallows
everything. `privacy.html` only redirects to the policy on
small-victories.co, which both stores link to. Don't add a
sitemap, canonical or `og:url`, or links to the web URL.

Nothing is Cloudflare-specific beyond `_headers`, so the site can be hosted
anywhere static (Netlify reads `_headers` too; GitHub Pages ignores it).

## Project structure

```
index.html                 # markup + SVG scene (teeth, ring, smiley)
styles.css                 # styling & animations
app.js                     # timer, quadrant logic, face states, sound, confetti, buddy picker
streak-logic.js, streaks.js # brushing streaks (tested by streak-logic.test.js)
manifest.webmanifest       # PWA metadata (defaults to the fairy buddy)
sw.js                      # offline caching service worker
heroes/<buddy>.webm|.mp4|.png # buddy clips (VP9 with alpha, HEVC with alpha for WebKit) + thumbnail
manifests/<buddy>.webmanifest # one per buddy, referencing that buddy's icons
icons/hero-<buddy>-*.png   # web app icons, one set per buddy
icons/app-<buddy>-180.png  # previews of the iOS app icons, for the app-icon picker
fonts/                     # self-hosted fonts
scripts/                   # buddy art pipeline, web-asset sync for the native apps
ios/, android/             # native wrappers around the same web app
store/                     # store listings, screenshots and their capture scripts
art/                       # (git-ignored) raw Gemini stills, Flow clips, full-res frames
```

### Adding a buddy

`scripts/video_prompt.md` has the prompts and the steps: key the green-screen
clip (`scripts/key-hero-clip.sh`), make the HEVC copy
(`scripts/make-hero-clips.sh`), the thumbnail (`scripts/hero-thumb.sh`) and the
icons (`scripts/genheroes.py`; iOS app-icon sets only for the 13 in `APP_ICONS`), then add
the buddy to the HEROES lists in `app.js`, `sw.js` and
`scripts/sync-web-assets.sh`.

### Home-screen icon

On the web, the installed icon follows the buddy chosen in **Settings**: `app.js`
swaps `<link rel="manifest">` (Android reads this at install) and
`<link rel="apple-touch-icon">` (iOS reads this at "Add to Home Screen"). Pick
your buddy *before* adding to the home screen; an installed icon can't change.

The iOS app has its own **App icon** picker in Settings: every buddy has an
`AppIcon-<buddy>` set in `ios/BrushBuddy/Assets.xcassets`, switched with
`setAlternateIconName` (iOS then shows its own "icon changed" alert).

## Open work

Only open items; delete a line when it's done.

- Play: 1.4.0 (versionCode 16) sent for production review on 2026-12-23, full rollout, notes in 8
  languages. Managed publishing is off, so it goes live on approval. Delete this line then.
- Picker search: with 79 buddies the picker needs one.
- St Martin's lantern kid (`lantern`): redo the video before 2027-10-28 (prompt and reason in
  `scripts/seasonal_buddies.md`, "Still to do").
- Store listings (`store/appstore`, `store/play`, every language) still lead with "Brushing Timer" and
  "two minutes". The site page now leads with every tooth getting clean.

## License

MIT

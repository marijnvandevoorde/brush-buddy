#!/usr/bin/env node
// Capture Google Play screenshots by running the web app in headless Chrome.
//
//   python3 -m http.server 8765 &          # from the repo root
//   node store/screenshots/capture-web.mjs [scene ...]
//
// The Android app is this same web app in a WebView, which is Chrome's engine,
// so headless Chrome at the device's CSS size and pixel ratio renders exactly
// what the phone or tablet shows. Every scene runs in a fresh browser context
// (empty localStorage: no streak, default buddy, English) and is driven by
// scenes.js, like the iOS capture. Output: ./android/<profile>/<scene>.png.
//
// Play wants each side 320-3840 px and the long side at most twice the short.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const URL_ = process.env.URL || "http://localhost:8765/index.html";
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9333;

// profile: CSS width x height at a pixel ratio -> output pixels
const PROFILES = [
  { name: "phone-portrait",     width: 360, height: 640,  dpr: 3 },  // 1080x1920
  { name: "tablet-7-portrait",  width: 600, height: 960,  dpr: 2 },  // 1200x1920
  { name: "tablet-10-portrait", width: 800, height: 1280, dpr: 2 },  // 1600x2560
];
// PROFILES_ONLY=name,name picks profiles; EXTRA_PROFILES='[{"name":..,"width":..,"height":..,"dpr":..}]' adds some.
if (process.env.EXTRA_PROFILES) PROFILES.push(...JSON.parse(process.env.EXTRA_PROFILES));
if (process.env.PROFILES_ONLY) {
  const keep = process.env.PROFILES_ONLY.split(",");
  PROFILES.splice(0, PROFILES.length, ...PROFILES.filter((p) => keep.includes(p.name)));
}
const SCENES = process.argv.length > 2 ? process.argv.slice(2) : [
  "ready", "brushing", "brushing_late", "finale", "streak", "picker", "theme_ocean",
  "finale_dragon", "finale_mermaid", "finale_planet", "finale_soccer", "finale_unicorn",
];
const sceneLib = readFileSync(join(HERE, "scenes.js"), "utf8");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const profileDir = mkdtempSync(join(tmpdir(), "bb-chrome-"));
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profileDir}`, "--hide-scrollbars", "--mute-audio", "--autoplay-policy=no-user-gesture-required",
  "--no-first-run", "about:blank"], { stdio: "ignore" });

let ws;
for (let i = 0; i < 50 && !ws; i++) {
  try { ws = (await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json()).webSocketDebuggerUrl; }
  catch { await sleep(200); }
}
if (!ws) throw new Error("Chrome did not start");

const sock = new WebSocket(ws);
await new Promise((r) => sock.addEventListener("open", r, { once: true }));
let nextId = 1;
const pending = new Map();
const waiters = [];
sock.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id); pending.delete(msg.id);
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
  } else if (msg.method) {
    for (const w of waiters) if (w.method === msg.method && w.sessionId === msg.sessionId) { w.resolve(msg.params); }
  }
});
const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
  const id = nextId++; pending.set(id, { resolve, reject });
  sock.send(JSON.stringify({ id, method, params, sessionId }));
});
const once = (method, sessionId) => new Promise((resolve) => {
  const w = { method, sessionId, resolve: (p) => { waiters.splice(waiters.indexOf(w), 1); resolve(p); } };
  waiters.push(w);
});

const failed = [];
for (const p of PROFILES) {
  const out = join(HERE, "android", p.name);
  mkdirSync(out, { recursive: true });
  console.log(`==> ${p.name} (${p.width * p.dpr}x${p.height * p.dpr})`);
  for (const scene of SCENES) {
    const { browserContextId } = await send("Target.createBrowserContext");
    const { targetId } = await send("Target.createTarget", { url: "about:blank", browserContextId });
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    try {
      await send("Page.enable", {}, sessionId);
      await send("Emulation.setDeviceMetricsOverride",
        { width: p.width, height: p.height, deviceScaleFactor: p.dpr, mobile: true }, sessionId);
      await send("Emulation.setTouchEmulationEnabled", { enabled: true }, sessionId);
      const loaded = once("Page.loadEventFired", sessionId);
      await send("Page.navigate", { url: URL_ }, sessionId);
      await loaded;
      await send("Runtime.evaluate", { expression: "document.fonts.ready.then(() => true)", awaitPromise: true }, sessionId);
      await send("Runtime.evaluate", { expression: sceneLib }, sessionId);
      const res = await send("Runtime.evaluate",
        { expression: `__scene(${JSON.stringify(scene)})`, awaitPromise: true, returnByValue: true }, sessionId);
      if (res.result.value !== "ok") throw new Error(res.result.value);
      await sleep(300);
      const shot = await send("Page.captureScreenshot", { format: "png" }, sessionId);
      writeFileSync(join(out, `${scene}.png`), Buffer.from(shot.data, "base64"));
      console.log(`    ${scene}`);
    } catch (e) {
      console.error(`    !! ${scene}: ${e.message}`); failed.push(`${p.name}/${scene}`);
    } finally {
      await send("Target.closeTarget", { targetId });
      await send("Target.disposeBrowserContext", { browserContextId });
    }
  }
}
sock.close();
const exited = new Promise((r) => chrome.once("exit", r));
chrome.kill();
await exited;
rmSync(profileDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
if (failed.length) { console.error(`==> ${failed.length} failed: ${failed.join(", ")}`); process.exit(1); }
console.log("==> Done");

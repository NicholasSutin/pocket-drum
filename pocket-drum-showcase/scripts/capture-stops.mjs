// Screenshots of the home page from headless Chrome: the first screen, each
// stop of the "part by part" x-ray and the final renders.
// Start the dev server first (npm run dev), then:
//   node scripts/capture-stops.mjs [out-dir] [url]
// Writes opening.png, stop-00.png … stop-12.png, renders.png and five shots
// of the circuit section (circuit-flow.png, c-*.png) at 1440 × 900 (2× pixels).

import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const OUT = path.resolve(process.argv[2] ?? "stops");
const URL = process.argv[3] ?? "http://localhost:5173/";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9333;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

fs.mkdirSync(OUT, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "xray-chrome-"));
const chrome = spawn(CHROME, ["--headless=new", "--use-angle=metal", "--enable-gpu", "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });

try {
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === "page"); } catch {}
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); pending.get(m.id)?.(m); pending.delete(m.id); });
  const send = (method, params = {}) => new Promise((r) => { const n = ++id; pending.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;

  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
  await send("Page.navigate", { url: URL });
  await sleep(3000);
  const shoot = async (name) => {
    const shot = await send("Page.captureScreenshot", { format: "png" });
    const file = path.join(OUT, `${name}.png`);
    fs.writeFileSync(file, Buffer.from(shot.result.data, "base64"));
    console.log(file);
  };
  await evaluate(`document.documentElement.style.scrollBehavior = "auto"; window.scrollTo(0, 0)`);
  await sleep(1200);                                   // the sketches fade in
  await shoot("opening");
  const stops = await evaluate(`(async () => {
    const sec = document.querySelector('.xray-story');
    window.scrollTo(0, sec.offsetTop + 1);
    for (let i = 0; i < 100 && !document.querySelector('.xray-viewer canvas'); i++) await new Promise(r => setTimeout(r, 100));
    return document.querySelectorAll('.xray-copy article').length;
  })()`);
  await sleep(6000);                                   // model download and first frames
  for (let k = 0; k < stops; k++) {
    await evaluate(`(() => { const sec = document.querySelector('.xray-story');
      window.scrollTo(0, sec.offsetTop + (sec.offsetHeight - innerHeight) * ${k} / ${stops - 1}); })()`);
    await sleep(3200);                                 // the view eases into place
    await shoot(`stop-${String(k).padStart(2, "0")}`);
  }
  await evaluate(`(async () => {
    const grid = document.querySelector('.renders');
    window.scrollTo(0, grid.offsetTop - 24);
    await Promise.all([...grid.querySelectorAll('img')].map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); }));
  })()`);
  await sleep(800);
  await shoot("renders");
  // The circuit section: the flowchart, then a few of its panels.
  for (const id of ["circuit-flow", "c-parts", "c-wiring", "c-budget", "c-revise", "timeline"]) {
    await evaluate(`(async () => {
      const el = ${JSON.stringify(id)} === "circuit-flow" ? document.querySelector('.circuit') : document.getElementById(${JSON.stringify(id)});
      window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 24);
      await Promise.all([...el.querySelectorAll('img')].map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); }));
    })()`);
    await sleep(800);
    await shoot(id);
  }
  ws.close();
} finally {
  const exited = new Promise((r) => chrome.once("exit", r));
  chrome.kill();
  await exited;
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}

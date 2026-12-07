// Renders tools/tyla-seasons/*.svg into transparent PNGs at EDIT_HERE/media/tyla-<season>.png.
// Usage: node tools/render-tyla-seasons.mjs [winter spring summer fall]
// Needs Microsoft Edge or Google Chrome installed (set BROWSER=path to override).
import { spawn } from "node:child_process";
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const seasons = process.argv.slice(2).length ? process.argv.slice(2) : ["winter", "spring", "summer", "fall"];
// Each SVG sets its own width/height (fall is taller to fit the umbrella).
const svgSize = (season) => {
  const head = fs.readFileSync(path.join(root, "tools", "tyla-seasons", `${season}.svg`), "utf8").slice(0, 400);
  const width = Number(/width="(\d+)"/.exec(head)?.[1] || 796);
  const height = Number(/height="(\d+)"/.exec(head)?.[1] || 796);
  return { width, height };
};

const browserPath = [
  process.env.BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome"
].find((candidate) => candidate && fs.existsSync(candidate));
if (!browserPath) throw new Error("No Edge/Chrome found. Set BROWSER=/path/to/browser.");

const types = { ".svg": "image/svg+xml", ".png": "image/png", ".html": "text/html" };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname === "/__render") {
    const season = (url.searchParams.get("s") || "").replace(/[^a-z]/g, "");
    res.writeHead(200, { "Content-Type": "text/html" });
    const { width, height } = svgSize(season);
    res.end(`<!doctype html><html><head><style>html,body{margin:0;background:transparent}img{display:block;width:${width}px;height:${height}px}</style></head><body><img src="/tools/tyla-seasons/${season}.svg"></body></html>`);
    return;
  }
  const file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404).end(); return; }
  if (file.endsWith(".svg")) {
    // SVGs loaded as images can't fetch external files, so inline the base Tyla art.
    const tyla = fs.readFileSync(path.join(root, "EDIT_HERE", "media", "tyla.png")).toString("base64");
    const svg = fs.readFileSync(file, "utf8").replaceAll("../../EDIT_HERE/media/tyla.png", `data:image/png;base64,${tyla}`);
    res.writeHead(200, { "Content-Type": "image/svg+xml" });
    res.end(svg);
    return;
  }
  res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "tyla-render-"));
const port = 9400 + Math.floor(Math.random() * 400);
const browser = spawn(browserPath, ["--headless=new", "--disable-gpu", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "about:blank"]);

let targets;
for (let i = 0; i < 40 && !targets; i += 1) {
  await new Promise((r) => setTimeout(r, 250));
  try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch {}
}
const ws = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0; const pending = {};
ws.onmessage = (event) => { const msg = JSON.parse(event.data); pending[msg.id]?.(msg.result); delete pending[msg.id]; };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });

await send("Page.enable");
await send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });

for (const season of seasons) {
  const { width, height } = svgSize(season);
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: `${base}/__render?s=${season}` });
  for (let i = 0; i < 60; i += 1) {
    const ready = await send("Runtime.evaluate", { expression: "(() => { const img = document.querySelector('img'); return !!img && img.complete && img.naturalWidth > 0; })()", returnByValue: true });
    if (ready?.result?.value) break;
    await new Promise((r) => setTimeout(r, 200));
  }
  await new Promise((r) => setTimeout(r, 600));
  const shot = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width, height, scale: 1 } });
  const out = path.join(root, "EDIT_HERE", "media", `tyla-${season}.png`);
  fs.writeFileSync(out, Buffer.from(shot.data, "base64"));
  console.log("wrote", path.relative(root, out));
}

ws.close();
browser.kill();
server.close();

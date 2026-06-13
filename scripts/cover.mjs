import { chromium } from "playwright";
import { writeFileSync } from "fs";

// Builds a "vertical slices" cover: the SAME home screen sliced across the 5
// themes, so it reads as one screen whose skin morphs left→right. Uses the
// per-theme home screenshots in scripts/shots/. The HTML is written next to the
// images and opened via file:// so same-origin image loading works.
const W = 1440, H = 900, N = 5, COL = W / N;

// Order left→right for a light→dark tonal flow.
const themes = [
  { id: "atelier", name: "Atelier", accent: "#4a5a43" },
  { id: "larissa", name: "Larissa", accent: "#8a3a1f" },
  { id: "devfolio", name: "Devfolio", accent: "#4ee1a0" },
  { id: "fogo", name: "Fogo", accent: "#d9542b" },
  { id: "pulse", name: "Pulse", accent: "#ff2d6f" },
];

const bands = themes
  .map((t, i) => `
    <div class="band">
      <img src="${t.id}-home.png" style="left:${-i * COL}px" />
      <div class="label"><span class="dot" style="background:${t.accent}"></span>${t.name}</div>
    </div>`)
  .join("");

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  * { margin:0; box-sizing:border-box; }
  body { width:${W + 160}px; height:${H + 220}px; display:flex; align-items:center; justify-content:center;
         background:radial-gradient(120% 120% at 50% 0%, #1b1d22 0%, #0c0d10 70%); font-family:ui-sans-serif,system-ui,sans-serif; }
  .wrap { position:relative; }
  .badge { position:absolute; top:-54px; right:0; color:#fff; font-size:13px; font-weight:700;
           letter-spacing:.22em; text-transform:uppercase; opacity:.85; }
  .badge b { color:#fff; }
  .frame { width:${W}px; border-radius:16px; overflow:hidden; box-shadow:0 40px 120px rgba(0,0,0,.55), 0 0 0 1px rgba(255,255,255,.06); }
  .bar { height:42px; background:#17181c; display:flex; align-items:center; gap:8px; padding:0 16px; }
  .bar i { width:11px; height:11px; border-radius:50%; display:inline-block; }
  .strip { position:relative; height:${H}px; display:flex; }
  .band { position:relative; width:${COL}px; height:${H}px; overflow:hidden; border-right:2px solid rgba(255,255,255,.10); }
  .band:last-child { border-right:0; }
  .band img { position:absolute; top:0; width:${W}px; height:${H}px; max-width:none; }
  .label { position:absolute; left:50%; bottom:18px; transform:translateX(-50%); white-space:nowrap;
           background:rgba(0,0,0,.55); color:#fff; font-size:13px; font-weight:600; letter-spacing:.04em;
           padding:6px 12px; border-radius:999px; backdrop-filter:blur(6px); display:flex; align-items:center; gap:7px; }
  .dot { width:9px; height:9px; border-radius:50%; display:inline-block; }
  .caption { position:absolute; bottom:-58px; left:0; color:#fff; font-size:15px; opacity:.8; letter-spacing:.02em; }
</style></head><body>
  <div class="wrap">
    <div class="badge"><b>5 temas</b> · 1 template</div>
    <div class="frame">
      <div class="bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i></div>
      <div class="strip">${bands}</div>
    </div>
    <div class="caption">Mesma base, mesma estrutura — cinco identidades. Cor, tipografia e conteúdo trocam em um clique.</div>
  </div>
</body></html>`;

writeFileSync("scripts/shots/_cover.html", html);
const fileUrl =
  "file:///" + process.cwd().replace(/\\/g, "/") + "/scripts/shots/_cover.html";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W + 160, height: H + 220 }, deviceScaleFactor: 2 });
await page.goto(fileUrl, { waitUntil: "load" });
// Ensure every slice image has actually decoded before snapping.
await page.waitForFunction(() => {
  const imgs = Array.from(document.images);
  return imgs.length === 5 && imgs.every((im) => im.complete && im.naturalWidth > 0);
}, { timeout: 15000 });
await page.waitForTimeout(300);
await page.screenshot({ path: "scripts/shots/_cover-slices.png" });
await browser.close();
console.log("cover -> scripts/shots/_cover-slices.png");

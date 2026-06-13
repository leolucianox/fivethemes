import { chromium } from "playwright";

const presets = [
  ["larissa", "LARISSA WAND"],
  ["atelier", "ATELIER"],
  ["pulse", "PULSE"],
  ["fogo", "FOGO"],
  ["devfolio", "LEO LUCIANO"],
];

const browser = await chromium.launch();

for (const [id, mark] of presets) {
  // Fresh, isolated context per preset; seed the choice before any script runs.
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript((p) => localStorage.setItem("lw-preset", p), id);
  const page = await ctx.newPage();
  page.setDefaultTimeout(90000);
  await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
  let ok = false;
  try {
    await page.waitForFunction((m) => document.body.innerText.includes(m), mark, { timeout: 30000 });
    ok = true;
  } catch {}
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `scripts/shots/${id}-home.png` });
  console.log(`shot ${id} (matched=${ok})`);
  await ctx.close();
}

await browser.close();
console.log("done");

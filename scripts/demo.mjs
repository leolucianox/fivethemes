import { chromium } from "playwright";
import { readdirSync, renameSync, mkdirSync } from "fs";

// Records a short clip of the live theme switcher cycling all 5 presets.
const OUT = "scripts/shots/video";
mkdirSync(OUT, { recursive: true });

const order = ["Atelier", "Pulse", "Fogo", "Devfolio", "Larissa"];

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  recordVideo: { dir: OUT, size: { width: 1440, height: 900 } },
});
const page = await ctx.newPage();
page.setDefaultTimeout(60000);
await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2500); // let fonts/hero settle

// The switcher lives in this fixed container; scope clicks to it so we never
// match the wordmark/footer text.
const sw = page.locator("div.fixed.bottom-4.left-4");

// Open the "Temas" switcher panel (its accessible name is the aria-label).
await sw.getByRole("button", { name: /Trocar tema/i }).click();
await sw.locator("button", { hasText: "Atelier" }).waitFor({ state: "visible" });
await page.waitForTimeout(700);

// Two passes so the loop reads clearly.
for (let pass = 0; pass < 2; pass++) {
  for (const name of order) {
    await sw.locator("button", { hasText: name }).first().click();
    await page.waitForTimeout(1300);
  }
}

await page.waitForTimeout(500);
await ctx.close(); // flushes the video file
await browser.close();

// Rename the generated webm to a friendly name.
const files = readdirSync(OUT).filter((f) => f.endsWith(".webm"));
if (files.length) {
  renameSync(`${OUT}/${files[0]}`, `${OUT}/switcher-demo.webm`);
  console.log(`video -> ${OUT}/switcher-demo.webm`);
} else {
  console.log("no video produced");
}

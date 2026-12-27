// Drives the real site and writes screenshots.
// Usage: node scripts/screenshots.mjs <outdir>   (needs: npm i playwright@1 && npx playwright install chromium)
// BASE_URL defaults to http://localhost:3105. With OG=1 it also redraws src/app/opengraph-image.jpg.
import { writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const out = process.argv[2] ?? "docs/screenshots";
const base = process.env.BASE_URL ?? "http://localhost:3105";
const browser = await chromium.launch({ args: process.platform === "darwin" ? ["--use-angle=metal", "--ignore-gpu-blocklist"] : [] });
const shot = (page, name) => page.screenshot({ path: `${out}/${name}.jpg`, type: "jpeg", quality: 82 });

/** Centres one scene (see src/data/scenes.ts) and lets the cord settle. */
const show = async (page, id, settle = 1500) => {
  await page.evaluate((part) => {
    const box = document.querySelector(`[data-part="${part}"]`).getBoundingClientRect();
    const middle = innerWidth > 899 && box.height < innerHeight * 2.5 ? Math.max(0, (box.height - innerHeight) * 0.45) : 0;
    window.scrollTo({ top: box.top + scrollY + middle, behavior: "instant" });
  }, id);
  await page.waitForTimeout(settle);
};

// 1-6. Desktop.
const desk = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
await desk.goto(base, { waitUntil: "load" });
await desk.waitForTimeout(2000);
await shot(desk, "01-hero");
for (const [name, id] of [["02-story", "waraq"], ["03-in-use", "maarifa-in-use"], ["04-client-work", "case-records"], ["05-process", "process"]]) {
  await show(desk, id);
  await shot(desk, name);
}
await show(desk, "contact");
await shot(desk, "06-contact");

// 7-8. Scoping tool: a real request through /api/scope.
const calm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const form = await calm.newPage();
await form.goto(base, { waitUntil: "load" });
await show(form, "scope", 300);
await form.getByRole("button", { name: "Invoice processing" }).click();
await shot(form, "07-scope");
await form.getByTestId("scope-submit").click();
await form.getByTestId("proposal").waitFor();
await form.waitForTimeout(600);
await form.getByTestId("proposal").screenshot({ path: `${out}/08-plan.jpg`, type: "jpeg", quality: 82 });

// 9. Phone.
const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await phone.goto(base, { waitUntil: "load" });
await phone.waitForTimeout(2000);
await shot(phone, "09-mobile");

// Link preview: the first screen, without the small print.
if (process.env.OG) {
  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await og.goto(base, { waitUntil: "load" });
  await og.addStyleTag({ content: "#services > div:first-child, .needs-cord, nextjs-portal { display: none !important }" });
  await og.waitForTimeout(2000);
  await writeFile("src/app/opengraph-image.jpg", await og.screenshot({ type: "jpeg", quality: 88 }));
}

await browser.close();
console.log(`screenshots written to ${out}`);

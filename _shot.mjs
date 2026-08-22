import { chromium } from "playwright-core";
const PORT = process.env.PORT || "3122";
const OUT = "/private/tmp/claude-501/-Users-davis-handler-clients-liv/ea7d1c2c-190f-4a88-8c30-f69f12dab1bc/scratchpad";
const base = `http://localhost:${PORT}`;
const browser = await chromium.launch({ channel: "chrome", headless: true });

async function auth(page) {
  await page.goto(`${base}/login`, { waitUntil: "domcontentloaded" });
  await page.evaluate(async () => { await fetch("/api/login", { method: "POST", body: new URLSearchParams({ password: "preview", next: "/" }), redirect: "manual" }); });
}

// Desktop
const d = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
const dp = await d.newPage();
await auth(dp);
await dp.goto(`${base}/`, { waitUntil: "networkidle" });
await dp.waitForSelector("#thesis", { timeout: 15000 });
await dp.waitForTimeout(1200);
await dp.screenshot({ path: `${OUT}/f1-hero-desktop.png` });
const ap = await dp.$("#approach");
await ap.scrollIntoViewIfNeeded(); await dp.waitForTimeout(400);
await ap.screenshot({ path: `${OUT}/f2-close-desktop.png` });

// Mobile home (should show desktop-only card)
const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const mp = await m.newPage();
await auth(mp);
await mp.goto(`${base}/`, { waitUntil: "networkidle" });
await mp.waitForTimeout(800);
await mp.screenshot({ path: `${OUT}/f3-home-mobile.png` });

// Mobile login (should still show the form)
const mp2 = await m.newPage();
await mp2.goto(`${base}/login`, { waitUntil: "networkidle" });
await mp2.waitForTimeout(500);
const hasInput = await mp2.$('input[name="password"]');
console.log("MOBILE LOGIN input present:", !!hasInput);
await mp2.screenshot({ path: `${OUT}/f4-login-mobile.png` });

console.log("done");
await browser.close();

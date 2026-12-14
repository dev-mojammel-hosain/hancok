import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { chromium } from 'playwright-core';

const [, , name = 'page', width = '1440', height = '900'] = process.argv;
const candidates = [
  process.env.BROWSER_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].filter(Boolean);
const executablePath = candidates.find((candidate) => fs.existsSync(candidate));

if (!executablePath) {
  throw new Error('No Edge/Chrome browser found.');
}

const fullPage = process.argv.includes('--full');
const jpeg = process.argv.includes('--jpeg');
const scrollY = Number(process.argv[5] ?? 0);
const browser = await chromium.launch({ executablePath, headless: true });
const context = await browser.newContext({
  viewport: { width: Number(width), height: Number(height) },
});
const page = await context.newPage();
await page.goto('http://127.0.0.1:3000', { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.__HANCOK_READY__ === true);
await page.waitForTimeout(2200);

if (scrollY) {
  await page.evaluate((y) => {
    window.__HANCOK_MOTION__?.lenis?.scrollTo(y, { immediate: true });
  }, scrollY);
  await page.waitForTimeout(3200);
}

const out = path.join(os.tmpdir(), `hancok-${name}.${jpeg ? 'jpg' : 'png'}`);
await page.screenshot({
  path: out,
  fullPage,
  type: jpeg ? 'jpeg' : 'png',
  quality: jpeg ? 58 : undefined,
});
await context.close();
await browser.close();
console.log(out);

import fs from 'node:fs';
import { chromium } from 'playwright-core';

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

const baseUrl = process.env.BASE_URL ?? 'http://127.0.0.1:3000';
const issues = [];
const httpErrors = [];
const browser = await chromium.launch({ executablePath, headless: true });
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
  reducedMotion: 'no-preference',
});
const page = await context.newPage();

page.on('console', (message) => {
  if (message.type() === 'error') issues.push(`console: ${message.text()}`);
});
page.on('pageerror', (error) => issues.push(`pageerror: ${error.message}`));
page.on('response', (response) => {
  if (response.status() >= 400 && !response.url().includes('favicon')) {
    httpErrors.push(`${response.status()} ${response.url()}`);
  }
});

await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.__HANCOK_READY__ === true, {
  timeout: 15_000,
});
await page.waitForTimeout(1200);

await page.evaluate(async () => {
  const maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;
  for (let y = 0; y <= maxScroll; y += 500) {
    window.__HANCOK_MOTION__?.lenis?.scrollTo(y, { immediate: true });
    await new Promise((resolve) => window.setTimeout(resolve, 45));
  }
});

await page.waitForTimeout(600);

const details = await page.evaluate(() => {
  const viewportWidth = window.innerWidth;
  const scrollWidth = document.documentElement.scrollWidth;
  const offenders = [...document.querySelectorAll('body *')]
    .filter((element) => {
      const rect = element.getBoundingClientRect();
      return rect.right > viewportWidth + 1 || rect.left < -1;
    })
    .slice(0, 8)
    .map((element) => ({
      tag: element.tagName.toLowerCase(),
      className:
        typeof element.className === 'string' ? element.className : '',
      right: Math.round(element.getBoundingClientRect().right),
      left: Math.round(element.getBoundingClientRect().left),
    }));

  const broken = [...document.images].filter(
    (image) => !image.complete || image.naturalWidth === 0,
  );
  const isVisible = (image) => {
    const rect = image.getBoundingClientRect();
    return (
      rect.bottom > 0 &&
      rect.top < window.innerHeight &&
      rect.right > 0 &&
      rect.left < window.innerWidth
    );
  };

  return {
    sections: document.querySelectorAll('[data-section]').length,
    preloaderHidden: getComputedStyle(
      document.querySelector('[data-preloader]'),
    ).visibility === 'hidden',
    viewportWidth,
    scrollWidth,
    overflow: scrollWidth - viewportWidth,
    offenders,
    brokenImages: broken
      .filter((image) => image.loading !== 'lazy' || isVisible(image))
      .map((image) => image.currentSrc || image.src),
    lazyPending: broken
      .filter((image) => image.loading === 'lazy' && !isVisible(image))
      .map((image) => image.currentSrc || image.src),
  };
});

if (httpErrors.length > 0) {
  issues.push(`http failures: ${httpErrors.join(', ')}`);
}

if (details.sections !== 13) {
  issues.push(`section count: ${details.sections}`);
}
if (!details.preloaderHidden) {
  issues.push('preloader stayed visible');
}
if (details.overflow > 1) {
  issues.push(`horizontal overflow: ${details.overflow}px`);
}
if (details.brokenImages.length > 0) {
  issues.push(`broken images: ${details.brokenImages.join(', ')}`);
}

console.log(JSON.stringify({ details, issues }, null, 2));
await context.close();
await browser.close();

if (issues.length > 0) {
  process.exitCode = 1;
}

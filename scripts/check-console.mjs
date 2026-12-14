import fs from 'node:fs';
import { chromium } from 'playwright-core';

const baseUrl = process.env.BASE_URL ?? 'http://127.0.0.1:3000';

const browserCandidates = [
  process.env.BROWSER_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const executablePath = browserCandidates.find((candidate) =>
  fs.existsSync(candidate),
);

if (!executablePath) {
  console.error(
    'No Chromium browser found. Set BROWSER_PATH to Edge or Chrome and retry.',
  );
  process.exit(2);
}

const issues = [];
let browser;
let pageDetails = null;

try {
  browser = await chromium.launch({ executablePath, headless: true });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'no-preference',
  });

  const page = await context.newPage();

  page.on('console', (message) => {
    if (message.type() === 'error') {
      issues.push(`console: ${message.text()}`);
    }
  });

  page.on('pageerror', (error) => {
    issues.push(`pageerror: ${error.message}`);
  });

  page.on('requestfailed', (request) => {
    const failure = request.failure()?.errorText ?? '';
    if (!failure.includes('ERR_ABORTED')) {
      issues.push(`requestfailed: ${request.url()} (${failure})`);
    }
  });

  page.on('response', (response) => {
    if (response.status() >= 400 && !response.url().includes('favicon')) {
      issues.push(`http ${response.status()}: ${response.url()}`);
    }
  });

  const response = await page.goto(baseUrl, {
    waitUntil: 'domcontentloaded',
    timeout: 30_000,
  });

  if (!response || !response.ok()) {
    issues.push(`document: HTTP ${response?.status() ?? 'no response'}`);
  }

  await page.waitForFunction(() => window.__HANCOK_READY__ === true, {
    timeout: 15_000,
  });

  await page.evaluate(async () => {
    await Promise.all([
      document.fonts.load('400 16px Oswald'),
      document.fonts.load('600 60px Oswald'),
      document.fonts.load('500 16px "Barlow Condensed"'),
    ]);
    await document.fonts.ready;
  });

  await page.waitForTimeout(900);

  pageDetails = await page.evaluate(() => {
    const bodyStyle = getComputedStyle(document.body);
    const titleStyle = getComputedStyle(
      document.querySelector('.s-hero__title'),
    );
    const container = document.querySelector('.container');

    return {
      title: document.title,
      motion: document.documentElement.dataset.motion,
      sections: document.querySelectorAll('[data-section]').length,
      preloaderHidden: (() => {
        const preloader = document.querySelector('[data-preloader]');
        return preloader
          ? getComputedStyle(preloader).visibility === 'hidden'
          : false;
      })(),
      lenis: Boolean(window.__HANCOK_MOTION__?.lenis),
      lenisRootClass: document.documentElement.classList.contains('lenis'),
      bodyFont: bodyStyle.fontFamily,
      bodySize: bodyStyle.fontSize,
      bodyWeight: bodyStyle.fontWeight,
      titleFont: titleStyle.fontFamily,
      titleWeight: titleStyle.fontWeight,
      accent: getComputedStyle(document.documentElement)
        .getPropertyValue('--color-accent')
        .trim(),
      containerWidth: container
        ? Math.round(container.getBoundingClientRect().width)
        : 0,
      fontsReady: {
        oswald: document.fonts.check('400 16px Oswald'),
        barlow: document.fonts.check('500 16px "Barlow Condensed"'),
      },
    };
  });

  if (pageDetails.motion !== 'ready') {
    issues.push(`motion state: ${pageDetails.motion}`);
  }

  if (pageDetails.sections !== 13) {
    issues.push(`section count: ${pageDetails.sections} (expected 13)`);
  }

  if (!pageDetails.preloaderHidden) {
    issues.push('preloader did not hand off to the hero.');
  }

  if (!pageDetails.lenis || !pageDetails.lenisRootClass) {
    issues.push('Lenis did not initialise in window mode.');
  }

  if (!pageDetails.bodyFont.includes('Oswald')) {
    issues.push(`body font resolved to ${pageDetails.bodyFont}`);
  }

  if (!pageDetails.titleFont.includes('Oswald')) {
    issues.push(`title font resolved to ${pageDetails.titleFont}`);
  }

  if (pageDetails.bodyWeight !== '400') {
    issues.push(`body weight resolved to ${pageDetails.bodyWeight}`);
  }

  if (pageDetails.titleWeight !== '600') {
    issues.push(`title weight resolved to ${pageDetails.titleWeight}`);
  }

  if (pageDetails.accent.toLowerCase() !== '#ff4655') {
    issues.push(`accent token resolved to ${pageDetails.accent}`);
  }

  if (pageDetails.containerWidth !== 1320) {
    issues.push(`container width resolved to ${pageDetails.containerWidth}px`);
  }

  if (!pageDetails.fontsReady.oswald || !pageDetails.fontsReady.barlow) {
    issues.push(
      `Google Fonts missing (Oswald: ${pageDetails.fontsReady.oswald}, Barlow Condensed: ${pageDetails.fontsReady.barlow})`,
    );
  }

  await page.evaluate(() => {
    window.__HANCOK_MOTION__?.lenis?.scrollTo(document.body.scrollHeight, {
      duration: 0.4,
      immediate: false,
    });
  });

  await page.waitForTimeout(900);

  const scrollResult = await page.evaluate(() => ({
    scrollY: window.scrollY,
    maxScroll:
      document.documentElement.scrollHeight - window.innerHeight,
  }));

  if (scrollResult.maxScroll > 0 && scrollResult.scrollY <= 0) {
    issues.push('Smooth scroll did not move the page.');
  }

  await page.evaluate(async () => {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    for (let y = 0; y <= maxScroll; y += 700) {
      window.__HANCOK_MOTION__?.lenis?.scrollTo(y, { immediate: true });
      await new Promise((resolve) => window.setTimeout(resolve, 60));
    }
  });

  await page.waitForTimeout(700);

  const brokenImages = await page.evaluate(() =>
    [...document.images]
      .filter((image) => !image.complete || image.naturalWidth === 0)
      .map((image) => image.currentSrc || image.src),
  );

  if (brokenImages.length > 0) {
    issues.push(`broken images: ${brokenImages.join(', ')}`);
  }

  await page.evaluate(() => {
    window.__HANCOK_MOTION__?.lenis?.scrollTo(0, {
      duration: 0.4,
      immediate: false,
    });
  });

  await page.waitForTimeout(700);

  await context.close();
} catch (error) {
  issues.push(`check failed: ${error.message}`);
} finally {
  await browser?.close();
}

console.log('Page:', pageDetails ?? 'not inspected');

if (issues.length > 0) {
  console.error(`\nConsole check failed with ${issues.length} issue(s):`);
  for (const issue of issues) {
    console.error(` - ${issue}`);
  }
  process.exitCode = 1;
} else {
  console.log('\nConsole check passed: 0 errors.');
}

import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';

const baseUrl = new URL(process.env.VISUAL_BASE_URL ?? 'http://127.0.0.1:4321/awesome-banking/');
const candidateUrl = new URL(process.env.VISUAL_CANDIDATE_URL ?? 'http://127.0.0.1:4322/awesome-banking/');
const fullMatrix = process.env.VISUAL_FULL_MATRIX === 'true';
const maxDiffRatio = Number(process.env.VISUAL_MAX_DIFF_RATIO ?? '0.003');
const outputDir = path.resolve('reports/visual-regression');
const locales = ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr'];
const browserLocales = { en: 'en-US', fa: 'fa-IR', ar: 'ar', 'zh-cn': 'zh-CN', es: 'es-ES', hi: 'hi-IN', fr: 'fr-FR' };
const featureSegments = [
  'architecture-explorer/',
  'standards-interoperability/',
  'developer-lab/',
  'advanced-language-ecosystem/',
  'knowledge/books/',
  'search/',
];

if (!Number.isFinite(maxDiffRatio) || maxDiffRatio < 0 || maxDiffRatio > 1) {
  throw new Error('VISUAL_MAX_DIFF_RATIO must be a number between 0 and 1.');
}

await mkdir(outputDir, { recursive: true });

async function sitemapRoutes() {
  const response = await fetch(new URL('sitemap.xml', candidateUrl), { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error('Candidate sitemap returned HTTP ' + response.status);
  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)]
    .map(match => match[1].trim().replaceAll('&amp;', '&'));
  if (urls.length < 100) throw new Error('Candidate sitemap is unexpectedly small: ' + urls.length);
  return [...new Set(urls)];
}

function selectRoutes(urls) {
  const paths = urls.map(value => new URL(value).pathname);
  const selected = new Set();
  for (const locale of locales) selected.add('/awesome-banking/' + locale + '/');

  for (const locale of locales) {
    for (const segment of featureSegments) {
      const expected = '/awesome-banking/' + locale + '/' + segment;
      if (paths.includes(expected)) selected.add(expected);
    }
  }

  const topicRoutes = paths
    .filter(value => {
      const segments = value.split('/').filter(Boolean);
      return segments.length === 4
        && segments[0] === 'awesome-banking'
        && locales.includes(segments[1])
        && segments[2] === 'knowledge'
        && !['books', 'courses', 'glossaries', 'resources'].includes(segments[3]);
    })
    .sort();

  if (fullMatrix) {
    for (const value of topicRoutes) selected.add(value);
  } else {
    for (const locale of locales) {
      const localized = topicRoutes.filter(value => value.startsWith('/awesome-banking/' + locale + '/'));
      const sampleCount = Math.min(2, localized.length);
      for (let index = 0; index < sampleCount; index += 1) {
        selected.add(localized[Math.floor(index * localized.length / sampleCount)]);
      }
    }
  }

  return [...selected].filter(value => paths.includes(value)).sort();
}

async function waitForStablePage(page, url) {
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  if (!response || response.status() !== 200) {
    throw new Error('Expected HTTP 200 for ' + url + ', received ' + (response?.status() ?? 'no response'));
  }
  await page.evaluate(async () => {
    if (document.fonts?.ready) await document.fonts.ready;
    const pageHeight = document.documentElement.scrollHeight;
    for (let offset = 0; offset < pageHeight; offset += Math.max(500, window.innerHeight * 0.8)) {
      window.scrollTo(0, offset);
      await new Promise(resolve => requestAnimationFrame(resolve));
    }
    window.scrollTo(0, 0);
    const images = [...document.images];
    await Promise.race([
      Promise.all(images.map(image => {
        if (image.complete) return Promise.resolve();
        return new Promise(resolve => {
          image.addEventListener('load', resolve, { once: true });
          image.addEventListener('error', resolve, { once: true });
        });
      })),
      new Promise(resolve => setTimeout(resolve, 5000)),
    ]);
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  await page.waitForTimeout(150);
}

async function comparePngs(page, baseline, candidate) {
  return page.evaluate(async ({ baselineData, candidateData }) => {
    async function pixels(data) {
      const image = new Image();
      image.src = 'data:image/png;base64,' + data;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      context.drawImage(image, 0, 0);
      return { width: canvas.width, height: canvas.height, data: context.getImageData(0, 0, canvas.width, canvas.height).data };
    }
    const a = await pixels(baselineData);
    const b = await pixels(candidateData);
    if (a.width !== b.width || a.height !== b.height) {
      return { dimensionsMatch: false, baseline: [a.width, a.height], candidate: [b.width, b.height], changedPixels: null, totalPixels: null, diffRatio: 1 };
    }
    let changedPixels = 0;
    const totalPixels = a.width * a.height;
    for (let index = 0; index < a.data.length; index += 4) {
      const delta = Math.max(
        Math.abs(a.data[index] - b.data[index]),
        Math.abs(a.data[index + 1] - b.data[index + 1]),
        Math.abs(a.data[index + 2] - b.data[index + 2]),
        Math.abs(a.data[index + 3] - b.data[index + 3]),
      );
      if (delta > 24) changedPixels += 1;
    }
    return { dimensionsMatch: true, baseline: [a.width, a.height], candidate: [b.width, b.height], changedPixels, totalPixels, diffRatio: changedPixels / totalPixels };
  }, {
    baselineData: baseline.toString('base64'),
    candidateData: candidate.toString('base64'),
  });
}

const allUrls = await sitemapRoutes();
const routePaths = selectRoutes(allUrls);
if (!routePaths.length) throw new Error('No routes selected for visual regression.');

const viewports = fullMatrix
  ? [{ width: 320, height: 844 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1024, height: 900 }, { width: 1440, height: 1000 }]
  : [{ width: 390, height: 844 }, { width: 1440, height: 1000 }];

const browser = await chromium.launch({ headless: true });
const results = [];
const failures = [];
let screenshots = 0;

try {
  for (const routePath of routePaths) {
    const baseRoute = new URL(routePath.slice('/awesome-banking/'.length), baseUrl).toString();
    const candidateRoute = new URL(routePath.slice('/awesome-banking/'.length), candidateUrl).toString();
    const context = await browser.newContext({
      colorScheme: 'light',
      reducedMotion: 'reduce',
      viewport: viewports[0],
      deviceScaleFactor: 1,
      locale: browserLocales[routePath.split('/')[2]] ?? 'en-US',
    });
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    try {
      const baselineResponse = await page.goto(baseRoute, { waitUntil: 'domcontentloaded', timeout: 30000 });
      if (!baselineResponse) throw new Error('Baseline navigation returned no HTTP response: ' + baseRoute);
      if (baselineResponse.status() === 404) {
        await waitForStablePage(page, candidateRoute);
        results.push({ route: routePath, skipped: true, reason: 'Route does not exist in the base revision; candidate route was verified separately.' });
        continue;
      }
      if (baselineResponse.status() !== 200) {
        throw new Error('Baseline route returned HTTP ' + baselineResponse.status() + ': ' + baseRoute);
      }
      for (const viewport of viewports) {
        await waitForStablePage(page, baseRoute);
        await page.setViewportSize(viewport);
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        const baseline = await page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' });
        await waitForStablePage(page, candidateRoute);
        await page.setViewportSize(viewport);
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        const candidate = await page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' });
        const comparison = await comparePngs(page, baseline, candidate);
        screenshots += 2;
        const item = { route: routePath, viewport, ...comparison, passed: comparison.dimensionsMatch && comparison.diffRatio <= maxDiffRatio };
        results.push(item);
        if (!item.passed) {
          failures.push(item);
          const safeName = routePath.replaceAll('/', '-').replace(/^-|-$/g, '') || 'home';
          const suffix = viewport.width + 'x' + viewport.height;
          await writeFile(path.join(outputDir, safeName + '-' + suffix + '-baseline.png'), baseline);
          await writeFile(path.join(outputDir, safeName + '-' + suffix + '-candidate.png'), candidate);
        }
      }
    } catch (error) {
      failures.push({ route: routePath, error: error.message, passed: false });
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}

const report = {
  generatedAt: new Date().toISOString(),
  baseUrl: baseUrl.toString(),
  candidateUrl: candidateUrl.toString(),
  mode: fullMatrix ? 'full' : 'pull-request-smoke',
  maxDiffRatio,
  sitemapUrlCount: allUrls.length,
  routeCount: routePaths.length,
  viewportCount: viewports.length,
  screenshotCount: screenshots,
  passed: failures.length === 0,
  failures,
  results,
};
await writeFile(path.join(outputDir, 'visual-regression.json'), JSON.stringify(report, null, 2) + '\n');
const summary = [
  '# Visual Regression Report',
  '',
  '- Mode: ' + report.mode,
  '- Routes: ' + report.routeCount,
  '- Viewports per route: ' + report.viewportCount,
  '- Screenshot captures: ' + report.screenshotCount,
  '- Maximum changed-pixel ratio: ' + maxDiffRatio,
  '- Failed comparisons/routes: ' + failures.length,
  '',
  failures.length ? '## Failures\n\n' + failures.map(item => '- ' + item.route + (item.viewport ? ' at ' + item.viewport.width + 'x' + item.viewport.height : '') + ': ' + (item.error ?? ((item.diffRatio * 100).toFixed(3) + '% changed pixels'))).join('\n') : 'All visual comparisons passed.',
  '',
].join('\n');
await writeFile(path.join(outputDir, 'visual-regression.md'), summary);
console.log(summary);
if (failures.length) process.exitCode = 1;
).test(value))
    .filter(value => !/\/(books|courses|glossaries|resources)\/$/.test(value))
    .sort();

  if (fullMatrix) {
    for (const value of topicRoutes) selected.add(value);
  } else {
    for (const locale of locales) {
      const localized = topicRoutes.filter(value => value.startsWith('/awesome-banking/' + locale + '/'));
      const sampleCount = Math.min(2, localized.length);
      for (let index = 0; index < sampleCount; index += 1) {
        selected.add(localized[Math.floor(index * localized.length / sampleCount)]);
      }
    }
  }

  return [...selected].filter(value => paths.includes(value)).sort();
}

async function waitForStablePage(page, url) {
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  if (!response || response.status() !== 200) {
    throw new Error('Expected HTTP 200 for ' + url + ', received ' + (response?.status() ?? 'no response'));
  }
  await page.evaluate(async () => {
    if (document.fonts?.ready) await document.fonts.ready;
    const pageHeight = document.documentElement.scrollHeight;
    for (let offset = 0; offset < pageHeight; offset += Math.max(500, window.innerHeight * 0.8)) {
      window.scrollTo(0, offset);
      await new Promise(resolve => requestAnimationFrame(resolve));
    }
    window.scrollTo(0, 0);
    const images = [...document.images];
    await Promise.race([
      Promise.all(images.map(image => {
        if (image.complete) return Promise.resolve();
        return new Promise(resolve => {
          image.addEventListener('load', resolve, { once: true });
          image.addEventListener('error', resolve, { once: true });
        });
      })),
      new Promise(resolve => setTimeout(resolve, 5000)),
    ]);
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  await page.waitForTimeout(150);
}

async function comparePngs(page, baseline, candidate) {
  return page.evaluate(async ({ baselineData, candidateData }) => {
    async function pixels(data) {
      const image = new Image();
      image.src = 'data:image/png;base64,' + data;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      context.drawImage(image, 0, 0);
      return { width: canvas.width, height: canvas.height, data: context.getImageData(0, 0, canvas.width, canvas.height).data };
    }
    const a = await pixels(baselineData);
    const b = await pixels(candidateData);
    if (a.width !== b.width || a.height !== b.height) {
      return { dimensionsMatch: false, baseline: [a.width, a.height], candidate: [b.width, b.height], changedPixels: null, totalPixels: null, diffRatio: 1 };
    }
    let changedPixels = 0;
    const totalPixels = a.width * a.height;
    for (let index = 0; index < a.data.length; index += 4) {
      const delta = Math.max(
        Math.abs(a.data[index] - b.data[index]),
        Math.abs(a.data[index + 1] - b.data[index + 1]),
        Math.abs(a.data[index + 2] - b.data[index + 2]),
        Math.abs(a.data[index + 3] - b.data[index + 3]),
      );
      if (delta > 24) changedPixels += 1;
    }
    return { dimensionsMatch: true, baseline: [a.width, a.height], candidate: [b.width, b.height], changedPixels, totalPixels, diffRatio: changedPixels / totalPixels };
  }, {
    baselineData: baseline.toString('base64'),
    candidateData: candidate.toString('base64'),
  });
}

const allUrls = await sitemapRoutes();
const routePaths = selectRoutes(allUrls);
if (!routePaths.length) throw new Error('No routes selected for visual regression.');

const viewports = fullMatrix
  ? [{ width: 320, height: 844 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1024, height: 900 }, { width: 1440, height: 1000 }]
  : [{ width: 390, height: 844 }, { width: 1440, height: 1000 }];

const browser = await chromium.launch({ headless: true });
const results = [];
const failures = [];
let screenshots = 0;

try {
  for (const routePath of routePaths) {
    const baseRoute = new URL(routePath.slice('/awesome-banking/'.length), baseUrl).toString();
    const candidateRoute = new URL(routePath.slice('/awesome-banking/'.length), candidateUrl).toString();
    const context = await browser.newContext({
      colorScheme: 'light',
      reducedMotion: 'reduce',
      viewport: viewports[0],
      deviceScaleFactor: 1,
      locale: browserLocales[routePath.split('/')[2]] ?? 'en-US',
    });
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    try {
      const baselineResponse = await page.goto(baseRoute, { waitUntil: 'domcontentloaded', timeout: 30000 });
      if (!baselineResponse) throw new Error('Baseline navigation returned no HTTP response: ' + baseRoute);
      if (baselineResponse.status() === 404) {
        await waitForStablePage(page, candidateRoute);
        results.push({ route: routePath, skipped: true, reason: 'Route does not exist in the base revision; candidate route was verified separately.' });
        continue;
      }
      if (baselineResponse.status() !== 200) {
        throw new Error('Baseline route returned HTTP ' + baselineResponse.status() + ': ' + baseRoute);
      }
      for (const viewport of viewports) {
        await waitForStablePage(page, baseRoute);
        await page.setViewportSize(viewport);
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        const baseline = await page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' });
        await waitForStablePage(page, candidateRoute);
        await page.setViewportSize(viewport);
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        const candidate = await page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' });
        const comparison = await comparePngs(page, baseline, candidate);
        screenshots += 2;
        const item = { route: routePath, viewport, ...comparison, passed: comparison.dimensionsMatch && comparison.diffRatio <= maxDiffRatio };
        results.push(item);
        if (!item.passed) {
          failures.push(item);
          const safeName = routePath.replaceAll('/', '-').replace(/^-|-$/g, '') || 'home';
          const suffix = viewport.width + 'x' + viewport.height;
          await writeFile(path.join(outputDir, safeName + '-' + suffix + '-baseline.png'), baseline);
          await writeFile(path.join(outputDir, safeName + '-' + suffix + '-candidate.png'), candidate);
        }
      }
    } catch (error) {
      failures.push({ route: routePath, error: error.message, passed: false });
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}

const report = {
  generatedAt: new Date().toISOString(),
  baseUrl: baseUrl.toString(),
  candidateUrl: candidateUrl.toString(),
  mode: fullMatrix ? 'full' : 'pull-request-smoke',
  maxDiffRatio,
  sitemapUrlCount: allUrls.length,
  routeCount: routePaths.length,
  viewportCount: viewports.length,
  screenshotCount: screenshots,
  passed: failures.length === 0,
  failures,
  results,
};
await writeFile(path.join(outputDir, 'visual-regression.json'), JSON.stringify(report, null, 2) + '\n');
const summary = [
  '# Visual Regression Report',
  '',
  '- Mode: ' + report.mode,
  '- Routes: ' + report.routeCount,
  '- Viewports per route: ' + report.viewportCount,
  '- Screenshot captures: ' + report.screenshotCount,
  '- Maximum changed-pixel ratio: ' + maxDiffRatio,
  '- Failed comparisons/routes: ' + failures.length,
  '',
  failures.length ? '## Failures\n\n' + failures.map(item => '- ' + item.route + (item.viewport ? ' at ' + item.viewport.width + 'x' + item.viewport.height : '') + ': ' + (item.error ?? ((item.diffRatio * 100).toFixed(3) + '% changed pixels'))).join('\n') : 'All visual comparisons passed.',
  '',
].join('\n');
await writeFile(path.join(outputDir, 'visual-regression.md'), summary);
console.log(summary);
if (failures.length) process.exitCode = 1;

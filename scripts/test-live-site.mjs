import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright-core';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const baseUrl = process.env.BASE_URL ?? 'https://saeedvarvaee.github.io/awesome-banking/';
const base = new URL(baseUrl);
const origin = base.origin;
const basePath = base.pathname.endsWith('/') ? base.pathname : base.pathname + '/';
const expectedLocales = new Map((await loadLocaleRegistry()).map((locale) => [
  locale.code,
  { lang: locale.htmlLang, dir: locale.direction },
]));
const sampleSuffixes = new Set([
  '',
  'knowledge/',
  'resources/',
  'knowledge/books/',
  'knowledge/courses/',
  'books/',
  'comparisons/',
  'institution-registers/',
  'research/publications/',
  'knowledge/aml-kyc/field-guide/',
  'architecture-explorer/',
  '__root__',
]);
const screenshotDir = path.resolve('reports/browser-qa/screenshots');
await mkdir(screenshotDir, { recursive: true });

const sitemapResponse = await fetch(new URL('sitemap.xml', base), { signal: AbortSignal.timeout(20000) });
if (!sitemapResponse.ok) throw new Error('Published sitemap returned HTTP ' + sitemapResponse.status);
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)]
  .map(match => match[1].trim().replaceAll('&amp;', '&'))
  .map(value => {
    const canonical = new URL(value);
    return canonical.pathname.startsWith(basePath)
      ? new URL(canonical.pathname + canonical.search, base).toString()
      : null;
  })
  .filter(Boolean);
if (urls.length < 300) throw new Error('Unexpectedly small published sitemap: ' + urls.length + ' URLs');
const uniqueUrls = [...new Set(urls)];
if (uniqueUrls.length !== urls.length) throw new Error('Published sitemap contains duplicate <loc> URLs');
const debugPaths = ['/en/', '/en/architecture-explorer/', '/fa/architecture-explorer/', '/en/knowledge/', '/en/knowledge/banking-fundamentals/', '/en/knowledge/books/', '/en/knowledge/courses/', '/fa/knowledge/courses/', '/en/datasets/', '/en/institution-registers/', '/fa/knowledge/books/', '/fa/knowledge/banking-fundamentals/'];
const testUrls = process.env.QA_SAMPLE_ONLY === 'true' ? uniqueUrls.filter(url => debugPaths.some(suffix => new URL(url).pathname.endsWith(suffix))) : uniqueUrls;
if (!testUrls.length) throw new Error('No URLs selected for browser QA');

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
context.setDefaultTimeout(10000);

const failures = [];
const warnings = [];
const axeCounts = new Map();
const totals = {
  sitemapUrls: uniqueUrls.length,
  selectedUrls: testUrls.length,
  pagesChecked: 0,
  mobileLayoutChecks: 0,
  desktopLayoutChecks: 0,
  axeScans: 0,
  labelNameScans: 0,
  keyboardSkipLinkChecks: 0,
  languageSwitchChecks: 0,
  screenshots: 0,
  searchBehaviorChecks: 0,
  courseFilterChecks: 0,
  courseLocaleChecks: 0,
  pageErrors: 0,
  axeCritical: 0,
  axeSerious: 0,
  axeModerate: 0,
  axeMinor: 0,
};

function fail(url, message) {
  failures.push({ url, message });
}
function warn(url, message) {
  warnings.push({ url, message });
}
function relativeRoute(urlString) {
  const url = new URL(urlString);
  if (!url.pathname.startsWith(basePath)) return null;
  return url.pathname.slice(basePath.length);
}
async function gotoWithTransientRetry(page, url, options = { waitUntil: 'domcontentloaded', timeout: 25000 }) {
  let response;
  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      response = await page.goto(url, options);
      if (!response || ![429, 500, 502, 503, 504].includes(response.status()) || attempt === 2) return response;
    } catch (error) {
      lastError = error;
      if (attempt === 2) throw error;
    }
    await page.waitForTimeout(750 * (attempt + 1));
  }
  if (lastError) throw lastError;
  return response;
}

function screenshotName(route, width) {
  const clean = route.replaceAll('/', '-').replace(/^-|-$/g, '') || 'home';
  return path.join(screenshotDir, clean + '-' + width + '.png');
}
async function inspectLayout(page, url, width, height) {
  await page.setViewportSize({ width, height });
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const result = await page.evaluate((viewportWidth) => ({
    width: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    bodyWidth: document.body.scrollWidth,
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
    viewport: document.querySelector('meta[name="viewport"]')?.content ?? '',
    h1: document.querySelectorAll('h1').length,
    main: document.querySelectorAll('main').length,
    languageLinks: [...document.querySelectorAll('.language-menu a, .gateway-language')].map(link => link.getAttribute('hreflang')).filter(Boolean),
    imagesWithoutDimensions: [...document.images]
      .filter(image => !(image.hasAttribute('width') && image.hasAttribute('height'))
        && getComputedStyle(image).aspectRatio === 'auto')
      .map(image => image.currentSrc || image.src)
      .slice(0, 20),
    overflowCandidates: [...document.querySelectorAll('body *')]
      .map(element => {
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return {
          tag: element.tagName.toLowerCase(),
          className: typeof element.className === 'string' ? element.className : '',
          id: element.id || '',
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width),
          scrollWidth: element.scrollWidth,
          clientWidth: element.clientWidth,
          minWidth: style.minWidth,
          whiteSpace: style.whiteSpace,
        };
      })
      .filter(item => item.right > viewportWidth + 2 || item.left < -2 || item.scrollWidth > item.clientWidth + 2)
      .slice(0, 12),
  }), width);
  if (result.documentWidth > width + 2 || result.bodyWidth > width + 2) {
    fail(url, width + 'px viewport has horizontal overflow (document=' + result.documentWidth + ', body=' + result.bodyWidth + '); candidates=' + JSON.stringify(result.overflowCandidates));
  }
  if (!result.viewport.includes('width=device-width')) fail(url, width + 'px viewport is missing responsive viewport metadata');
  if (result.h1 !== 1) fail(url, width + 'px viewport has ' + result.h1 + ' h1 elements');
  if (result.main !== 1) fail(url, width + 'px viewport has ' + result.main + ' main landmarks');
  const relative = relativeRoute(url);
  const locale = relative === '' ? 'en' : relative?.split('/')[0];
  const expected = expectedLocales.get(locale);
  if (!expected) fail(url, 'URL does not begin with a supported locale');
  else {
    if (result.lang !== expected.lang) fail(url, 'html lang expected ' + expected.lang + ', found ' + result.lang);
    if (result.dir !== expected.dir) fail(url, 'html dir expected ' + expected.dir + ', found ' + result.dir);
  }
  if (result.languageLinks.length !== 7 || new Set(result.languageLinks).size !== 7) {
    fail(url, 'language switcher does not expose seven unique hreflang links');
  }
  if (result.imagesWithoutDimensions.length) {
    fail(url, 'images are missing intrinsic width/height or an explicit CSS aspect ratio: ' + result.imagesWithoutDimensions.join(', '));
  }
  return result;
}

async function checkPage(url) {
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  await page.route('**/*', route => {
    const request = route.request();
    if (request.resourceType() === 'image' && new URL(request.url()).origin !== origin) return route.abort();
    return route.continue();
  });

  try {
    await page.setViewportSize({ width: 390, height: 844 });
    const response = await gotoWithTransientRetry(page, url, { waitUntil: 'domcontentloaded', timeout: 25000 });
    if (!response) {
      fail(url, 'navigation returned no HTTP response after transient-error retries');
      return;
    }
    if (response.status() !== 200) {
      fail(url, 'published page returned HTTP ' + response.status() + ' after transient-error retries');
      return;
    }

    await inspectLayout(page, url, 390, 844);
    totals.mobileLayoutChecks += 1;

    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    totals.axeScans += 1;
    for (const violation of axe.violations) {
      const current = axeCounts.get(violation.id) ?? { id: violation.id, impact: violation.impact, count: 0, pages: [], nodes: [] };
      current.count += 1;
      if (current.pages.length < 12) current.pages.push(url);
      for (const node of violation.nodes.slice(0, 5)) {
        if (current.nodes.length >= 100) break;
        current.nodes.push({ url, target: node.target, html: node.html, failureSummary: node.failureSummary });
      }
      axeCounts.set(violation.id, current);
      if (violation.impact === 'critical') totals.axeCritical += 1;
      else if (violation.impact === 'serious') totals.axeSerious += 1;
      else if (violation.impact === 'moderate') totals.axeModerate += 1;
      else totals.axeMinor += 1;
      if (['critical', 'serious'].includes(violation.impact)) {
        fail(url, 'axe ' + violation.impact + ' violation: ' + violation.id + ' — ' + violation.help);
      } else {
        warn(url, 'axe ' + violation.impact + ' violation: ' + violation.id + ' — ' + violation.help);
      }
    }

    const labelNameAudit = await new AxeBuilder({ page })
      .withRules(['label-content-name-mismatch'])
      .analyze();
    totals.labelNameScans += 1;
    for (const violation of labelNameAudit.violations) {
      fail(url, 'axe label-content-name-mismatch: ' + violation.help);
    }

    const route = relativeRoute(url);
    const locale = route === '' ? 'en' : route?.split('/')[0];
    const suffix = route === '' ? '__root__' : route?.slice(locale.length + 1) ?? '';
    if (sampleSuffixes.has(suffix)) {
      const isHome = suffix === '' || suffix === '__root__';
      const widths = isHome ? [320, 360, 375, 390, 414, 430, 768, 1440, 1920] : [320, 360, 375, 390, 414, 430, 768, 1024, 1440, 1920];
      for (const width of widths) {
        const height = width < 600 ? 844 : 1000;
        await inspectLayout(page, url, width, height);
        if (width === 1440) totals.desktopLayoutChecks += 1;
        else if (width !== 390) totals.mobileLayoutChecks += 1;
        if (isHome || width === 390 || width === 1440) {
          const file = screenshotName(locale + '-' + suffix, width);
          await page.screenshot({ path: file, fullPage: false, animations: 'disabled' });
          totals.screenshots += 1;
        }
      }
    } else {
      await inspectLayout(page, url, 1440, 1000);
      totals.desktopLayoutChecks += 1;
    }

    if (suffix === '') {
      const originalHomeUrl = url;
      for (const width of [320, 360, 375, 390, 414, 430]) {
        await page.setViewportSize({ width, height: 844 });
        const menu = page.locator('.mobile-navigation');
        const trigger = menu.locator(':scope > summary');
        await trigger.click();
        const panel = menu.locator('.mobile-nav-links');
        const links = panel.locator('a');
        const linkCount = await links.count();
        const riskLabLinkCount = await panel.locator('a[href$="/risk-lab/"]').count();
        const expectedLinkCount = 16 + (riskLabLinkCount === 1 ? 1 : 0);
        if (riskLabLinkCount > 1) fail(url, width + 'px mobile menu exposes duplicate Risk Lab links');
        if (linkCount !== expectedLinkCount) {
          fail(url, width + 'px mobile menu exposes ' + linkCount + ' links, expected ' + expectedLinkCount);
        }
        const uniqueMenuLinks = await links.evaluateAll(nodes => new Set(nodes.map(node => node.getAttribute('href'))).size);
        if (uniqueMenuLinks !== linkCount) fail(url, width + 'px mobile menu contains duplicate destinations');
        const panelBox = await panel.boundingBox();
        if (!panelBox || panelBox.x < -1 || panelBox.x + panelBox.width > width + 1) {
          fail(url, width + 'px mobile menu panel extends beyond the viewport');
        }
        if (await panel.evaluate(node => node.scrollWidth > node.clientWidth + 1)) {
          fail(url, width + 'px mobile menu has horizontal overflow');
        }
        for (let index = 0; index < linkCount; index += 1) {
          const link = links.nth(index);
          await link.scrollIntoViewIfNeeded();
          const hit = await link.evaluate(node => {
            const rect = node.getBoundingClientRect();
            const x = Math.min(window.innerWidth - 1, Math.max(0, rect.left + rect.width / 2));
            const y = Math.min(window.innerHeight - 1, Math.max(0, rect.top + rect.height / 2));
            const top = document.elementFromPoint(x, y);
            return {
              inPanel: rect.left >= node.closest('.mobile-nav-links').getBoundingClientRect().left - 1
                && rect.right <= node.closest('.mobile-nav-links').getBoundingClientRect().right + 1,
              inViewport: rect.left >= -1 && rect.right <= window.innerWidth + 1
                && rect.top >= -1 && rect.bottom <= window.innerHeight + 1,
              hitTarget: Boolean(top && (top === node || node.contains(top))),
              height: rect.height,
            };
          });
          if (!hit.inPanel || !hit.inViewport || !hit.hitTarget || hit.height < 44) {
            fail(url, width + 'px mobile menu link #' + (index + 1) + ' is clipped, obscured or too small to tap: ' + JSON.stringify(hit));
          }
        }
        const apiLink = panel.locator('a[href$="/api-guides/"]');
        if (await apiLink.count() !== 1) fail(url, width + 'px mobile menu does not expose exactly one API Guides link');
        await apiLink.scrollIntoViewIfNeeded();
        const apiBox = await apiLink.boundingBox();
        if (!apiBox || apiBox.x < -1 || apiBox.x + apiBox.width > width + 1 || apiBox.y < -1 || apiBox.y + apiBox.height > 844 + 1) {
          fail(url, width + 'px API Guides link is outside the tappable viewport');
        }
        if (width === 320) {
          await apiLink.click();
          if (!new URL(page.url()).pathname.endsWith('/api-guides/')) {
            fail(url, 'tapping API Guides did not navigate to the API Guides route at 320px');
          }
          await gotoWithTransientRetry(page, originalHomeUrl, { waitUntil: 'domcontentloaded', timeout: 25000 });
        } else {
          await trigger.click();
        }
      }
    }

    if (locale === 'en' && suffix === 'risk-lab/') {
      const editable = {
        cet1: '150',
        additionalTier1: '30',
        tier2: '25',
        rwa: '1400',
        conservationBuffer: '0.03',
        eligibleHqla: '210',
        cashOutflows: '260',
        cashInflows: '80',
        availableStableFunding: '800',
        requiredStableFunding: '720',
        pd: '0.04',
        lgd: '0.5',
        ead: '600',
        adversePdMultiplier: '2',
        adverseRwaIncrease: '0.1',
        adverseDepositRunoff: '0.2',
        severePdMultiplier: '3',
        severeRwaIncrease: '0.2',
        severeDepositRunoff: '0.35',
      };
      for (const [field, value] of Object.entries(editable)) {
        await page.locator('[data-field="' + field + '"]').fill(value);
      }
      await page.locator('[data-reset]').click();
      const expected = {
        cet1: '125', additionalTier1: '18', tier2: '22', rwa: '1200',
        conservationBuffer: '0.025', eligibleHqla: '180', cashOutflows: '240',
        cashInflows: '70', availableStableFunding: '760', requiredStableFunding: '700',
        pd: '0.025', lgd: '0.42', ead: '500', adversePdMultiplier: '1.5',
        adverseRwaIncrease: '0.08', adverseDepositRunoff: '0.12',
        severePdMultiplier: '2.2', severeRwaIncrease: '0.16', severeDepositRunoff: '0.25',
      };
      for (const [field, value] of Object.entries(expected)) {
        const actual = await page.locator('[data-field="' + field + '"]').inputValue();
        if (actual !== value) fail(url, 'Risk Lab reset did not restore ' + field + ': expected ' + value + ', received ' + actual);
      }
      const cet1Ratio = await page.locator('[data-result="cet1Ratio"]').textContent();
      if (!cet1Ratio?.includes('10.42')) fail(url, 'Risk Lab reset did not restore the baseline CET1 ratio: ' + cet1Ratio);
    }

    if (suffix === '' || suffix === '__root__') {
      // Use a clean document and explicitly place focus at the document start.
      await gotoWithTransientRetry(page, url, { waitUntil: 'load', timeout: 25000 });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.bringToFront();
      await page.locator('a.skip-link[href="#main-content"]').waitFor({ state: 'visible' });
      await page.locator('body').evaluate(node => {
        node.setAttribute('tabindex', '-1');
        node.focus();
        window.scrollTo(0, 0);
      });
      await page.keyboard.press('Tab');
      // Wait until the focused skip link has completed its visual move into the viewport.
      await page.waitForFunction(() => {
        const element = document.activeElement;
        if (!element?.classList?.contains('skip-link')) return false;
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return rect.width > 0 && rect.height > 0
          && rect.top >= 0 && rect.bottom <= window.innerHeight
          && style.visibility !== 'hidden' && style.display !== 'none';
      }, null, { timeout: 5000 });
      const focus = await page.evaluate(() => {
        const element = document.activeElement;
        const rect = element?.getBoundingClientRect();
        const style = element ? getComputedStyle(element) : null;
        return {
          isSkipLink: element?.classList?.contains('skip-link') ?? false,
          href: element?.getAttribute?.('href') ?? '',
          visible: Boolean(rect && rect.width > 0 && rect.height > 0
            && rect.top >= 0 && rect.bottom <= window.innerHeight
            && style?.visibility !== 'hidden' && style?.display !== 'none'),
          tagName: element?.tagName ?? '',
          className: typeof element?.className === 'string' ? element.className : '',
          top: rect ? Math.round(rect.top) : null,
          transform: style?.transform ?? '',
        };
      });
      totals.keyboardSkipLinkChecks += 1;
      if (!focus.isSkipLink || focus.href !== '#main-content' || !focus.visible) {
        fail(url, 'first keyboard Tab does not reveal a visible skip-to-main-content link: ' + JSON.stringify(focus));
      }
            let languageCount = 0;
      if (suffix === '__root__') {
        languageCount = await page.locator('.gateway-language').count();
      } else {
        const summary = page.locator('.language-menu summary');
        await summary.click();
        languageCount = await page.locator('.language-menu ul a').count();
      }
      totals.languageSwitchChecks += 1;
      if (languageCount !== 7) fail(url, 'language selector contains ' + languageCount + ' links, expected 7');
    }

    if (pageErrors.length) {
      totals.pageErrors += pageErrors.length;
      for (const error of pageErrors) fail(url, 'uncaught browser error: ' + error);
    }
    totals.pagesChecked += 1;
  } catch (error) {
    fail(url, 'browser test exception: ' + String(error?.message ?? error));
  } finally {
    await page.close();
  }
}

const concurrency = 4;
let cursor = 0;
async function worker() {
  while (cursor < testUrls.length) {
    const index = cursor++;
    await checkPage(testUrls[index]);
  }
}
await Promise.all(Array.from({ length: Math.min(concurrency, testUrls.length) }, worker));

async function checkSearchBehavior(locale, queries) {
  const page = await context.newPage();
  const url = new URL(locale + '/search/', base).toString();
  try {
    const response = await gotoWithTransientRetry(page, url, { waitUntil: 'domcontentloaded', timeout: 25000 });
    if (!response || response.status() !== 200) {
      fail(url, 'search route did not return HTTP 200');
      return;
    }
    const input = page.locator('#global-search-input');
    const visibleCount = async () => page.locator('.search-result:not([hidden])').count();
    for (const query of queries) {
      await input.fill(query.value);
      const visible = await visibleCount();
      if (query.expected === 'some' && visible < 1) fail(url, 'search query "' + query.value + '" returned no results');
      if (query.expected === 'none' && visible !== 0) fail(url, 'search query "' + query.value + '" should return no results, found ' + visible);
      const announced = await page.locator('#search-result-count').innerText();
      if (!announced.includes(String(visible))) fail(url, 'live result count does not match visible search results for "' + query.value + '"');
      totals.searchBehaviorChecks += 1;
    }
    await gotoWithTransientRetry(page, url + '?q=' + encodeURIComponent(queries[0].value), { waitUntil: 'domcontentloaded', timeout: 25000 });
    const prefilled = await page.locator('#global-search-input').inputValue();
    if (prefilled !== queries[0].value) fail(url, 'search query parameter was not restored into the search field');
    const visibleAfterReload = await visibleCount();
    if (visibleAfterReload < 1) fail(url, 'search query parameter did not filter results after reload');
    totals.searchBehaviorChecks += 1;
  } catch (error) {
    fail(url, 'search behavior test exception: ' + String(error?.message ?? error));
  } finally {
    await page.close();
  }
}
await checkSearchBehavior('en', [
  { value: 'liquidity', expected: 'some' },
  { value: 'Basel', expected: 'some' },
  { value: 'no-such-banking-term-xyz-9482', expected: 'none' },
]);
await checkSearchBehavior('fa', [
  { value: 'نقدینگی', expected: 'some' },
  { value: 'بازل', expected: 'some' },
  { value: 'عبارت-ناموجود-۹۸۴۲', expected: 'none' },
]);
async function checkCourseCatalogue(locale) {
  const url = new URL(locale + '/knowledge/courses/', base).toString();
  const page = await context.newPage();
  try {
    const hubUrl = new URL(locale + '/knowledge/', base).toString();
    const hubResponse = await gotoWithTransientRetry(page, hubUrl, { waitUntil: 'domcontentloaded', timeout: 25000 });
    if (!hubResponse || hubResponse.status() !== 200) fail(hubUrl, 'knowledge hub route did not return HTTP 200');
    if (await page.locator('a[href$="' + locale + '/knowledge/courses/"]').count() < 1) fail(hubUrl, 'knowledge hub does not expose a learning-centre link for this locale');
    const response = await gotoWithTransientRetry(page, url, { waitUntil: 'domcontentloaded', timeout: 25000 });
    if (!response || response.status() !== 200) {
      fail(url, 'course catalogue route did not return HTTP 200');
      return;
    }
    const expectedTerm = ({ en: 'Structured course', fa: 'دوره ساختاریافته', ar: 'دورة منظمة', 'zh-cn': '结构化课程', es: 'Curso estructurado', hi: 'संरचित पाठ्यक्रम', fr: 'Cours structuré' })[locale];
    const localizedTerm = await page.locator('.terminology-table tbody tr:first-child').innerText();
    if (!expectedTerm || !localizedTerm.includes(expectedTerm)) fail(url, 'terminology table is not localized for ' + locale);
    totals.courseLocaleChecks += 1;
    const cards = page.locator('[data-card]');
    const initialTotal = await cards.count();
    if (initialTotal < 200) fail(url, 'course catalogue has fewer than 20 individually listed learning records: ' + initialTotal);
    const controls = {
      format: page.locator('select[data-format]'),
      topic: page.locator('select[data-topic]'),
      provider: page.locator('select[data-provider]'),
      certificate: page.locator('select[data-certificate]'),
      access: page.locator('select[data-access]'),
    };
    const search = page.locator('[data-search]');
    const countLabel = page.locator('[data-count]');
    const visibleCount = async () => page.locator('[data-card]:visible').count();
    const verifyFilter = async (control, value, attribute, label, requireResults = false) => {
      // Reset every other control before measuring the expected result set.
      await Promise.all(
        Object.values(controls)
          .filter(candidate => candidate !== control)
          .map(candidate => candidate.selectOption('all')),
      );
      const expected = await cards.evaluateAll((nodes, args) =>
        nodes.filter(node => node.getAttribute(args.attribute) === args.value).length,
        { attribute, value },
      );
      await control.selectOption(value);
      const visible = await visibleCount();
      if (visible !== expected) {
        fail(url, label + ' filter returned ' + visible + ' records for "' + value + '", expected ' + expected);
      }
      if (requireResults && expected < 1) fail(url, label + ' option "' + value + '" has no matching source records');
      const matches = await page.locator('[data-card]:visible').evaluateAll((nodes, args) =>
        nodes.every(node => node.getAttribute(args.attribute) === args.value),
        { attribute, value },
      );
      if (!matches) fail(url, label + ' filter returned a record outside selected value "' + value + '"');
      const announced = await countLabel.innerText();
      if (!announced.includes(String(visible))) fail(url, label + ' filter live count does not match visible records');
      totals.courseFilterChecks += 1;
    };
        const options = async control => control.locator('option').evaluateAll(nodes =>
      nodes.map(node => node.value).filter(value => value && value !== 'all'),
    );
    const formatOptions = await options(controls.format);
    const formatSummary = await page.locator('.format-stat strong').allTextContents();
    for (const [index, value] of formatOptions.entries()) {
      await verifyFilter(controls.format, value, 'data-format', 'learning format', value === 'simulation' || value === 'course');
      if (Number(formatSummary[index]) !== await visibleCount()) fail(url, 'format summary count does not match records for "' + value + '"');
    }
    for (const value of await options(controls.topic)) {
      await verifyFilter(controls.topic, value, 'data-topic', 'subject');
    }
    for (const value of await options(controls.provider)) {
      await verifyFilter(controls.provider, value, 'data-provider', 'provider', true);
    }
    for (const value of await options(controls.certificate)) {
      await verifyFilter(controls.certificate, value, 'data-certificate', 'certificate status');
    }
    for (const value of await options(controls.access)) {
      await verifyFilter(controls.access, value, 'data-access', 'course access');
    }
    await Promise.all(Object.values(controls).map(control => control.selectOption('all')));
    await search.fill('Citi');
    if ((await visibleCount()) < 1) fail(url, 'course search could not find the individually listed Citi simulation');
    totals.courseFilterChecks += 1;
    await search.fill('no-such-course-term-xyz-94721');
    if ((await visibleCount()) !== 0) fail(url, 'course search did not return an empty result for a unique absent term');
    totals.courseFilterChecks += 1;
    await controls.topic.selectOption('banking');
    await controls.provider.selectOption((await options(controls.provider))[0]);
    await controls.certificate.selectOption('free');
    await controls.access.selectOption('free');
    await controls.format.selectOption('simulation');
    await search.fill('Citi');
    await page.locator('[data-reset]').click();
    const resetValues = await Promise.all(Object.values(controls).map(control => control.inputValue()));
    if (resetValues.some(value => value !== 'all')) fail(url, 'reset button did not restore every filter to Any');
    if (await search.inputValue() !== '') fail(url, 'reset button did not clear the search field');
    const restored = await visibleCount();
    if (restored !== initialTotal) fail(url, 'reset button restored ' + restored + ' of ' + initialTotal + ' catalogue records');
    if (!(await countLabel.innerText()).includes(String(initialTotal))) fail(url, 'live catalogue result count does not match the restored record count');
    totals.courseFilterChecks += 1;
    const bookLeak = await cards.evaluateAll(nodes => nodes.some(node => /statistical learning|textbook|book companion/i.test(node.getAttribute('data-title') ?? '')));
    if (bookLeak) fail(url, 'book/reference record leaked into the course catalogue');
    const invalidImages = await page.locator('[data-card] img').evaluateAll(images =>
      images.filter(image => !image.getAttribute('src') || !image.hasAttribute('width') || !image.hasAttribute('height')).map(image => image.outerHTML),
    );
    if (invalidImages.length) fail(url, 'course artwork is missing a source or intrinsic dimensions: ' + invalidImages.slice(0, 3).join(' | '));
    if (initialTotal < 1) fail(url, 'course catalogue unexpectedly empty');
  } catch (error) {
    fail(url, 'course catalogue behavior test exception: ' + String(error?.message ?? error));
  } finally {
    await page.close();
  }
}
for (const locale of expectedLocales.keys()) await checkCourseCatalogue(locale);
await browser.close();

const report = {
  checkedAt: new Date().toISOString(),
  baseUrl,
  totals,
  axeViolationsByRule: [...axeCounts.values()].sort((a, b) => b.count - a.count),
  warnings: warnings.slice(0, 500),
  failures,
};
await mkdir(path.resolve('reports/browser-qa'), { recursive: true });
await writeFile(path.resolve('reports/browser-qa/summary.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ totals, axeViolationsByRule: report.axeViolationsByRule, warningCount: warnings.length, failureCount: failures.length }, null, 2));
if (failures.length) {
  for (const item of failures.slice(0, 200)) console.error('FAIL ' + item.url + ': ' + item.message);
  if (failures.length > 200) console.error('... ' + (failures.length - 200) + ' additional failures omitted');
  process.exit(1);
}
console.log('Live browser QA passed. Automated axe checks are not a complete WCAG conformance audit; manual assistive-technology and visual review remain necessary.');

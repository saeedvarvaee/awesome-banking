import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';

const root = path.resolve('.');
const repo = path.join(root, 'src/data/knowledge.ts');
const knowledge = await readFile(repo, 'utf8');
const categoryBlock = knowledge.match(/export const categories: BankingCategory\[\] = \[([\s\S]*?)\n\];/)?.[1] ?? '';
const domainIds = [...categoryBlock.matchAll(/\{\s*id:\s*'([^']+)'/g)].map((match) => match[1]);
const locales = await loadLocaleRegistry();
if (domainIds.length !== 35 || new Set(domainIds).size !== 35) throw new Error('Runtime audit requires exactly 35 unique domains.');

const baseUrl = new URL(process.env.BASE_URL ?? 'http://127.0.0.1:4321/awesome-banking/');
if (!baseUrl.pathname.endsWith('/')) baseUrl.pathname += '/';
const budget = JSON.parse(await readFile(path.join(root, 'engineering/quality/performance-budgets.json'), 'utf8'));
const targets = budget.coreWebVitals;
const outputDir = path.join(root, 'reports');
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const routeResults = [];
const failures = [];
const localeNames = { en: 'en-US', fa: 'fa-IR', ar: 'ar', 'zh-cn': 'zh-CN', es: 'es-ES', hi: 'hi-IN', fr: 'fr-FR' };

try {
  for (const locale of locales) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, locale: localeNames[locale.code] ?? locale.htmlLang, colorScheme: 'light', reducedMotion: 'reduce' });
    await context.addInitScript(() => {
      window.__abRuntimeVitals = { lcp: null, cls: 0 };
      try {
        new PerformanceObserver((list) => {
          const entries = list.getEntries();
          if (entries.length) window.__abRuntimeVitals.lcp = entries[entries.length - 1].startTime;
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__abRuntimeVitals.cls += entry.value;
        }).observe({ type: 'layout-shift', buffered: true });
      } catch {}
    });
    const page = await context.newPage();
    page.setDefaultNavigationTimeout(45000);
    for (const id of domainIds) {
      const route = locale.code + '/knowledge/' + id + '/';
      const url = new URL(route, baseUrl).toString();
      try {
        const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
        if (!response || response.status() !== 200) throw new Error('HTTP ' + (response?.status() ?? 'no response'));
        await page.evaluate(async () => {
          if (document.fonts?.ready) await document.fonts.ready;
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        });
        await page.waitForTimeout(350);
        const metrics = await page.evaluate(() => {
          const navigation = performance.getEntriesByType('navigation')[0];
          const paints = performance.getEntriesByType('paint');
          const fcp = paints.find((entry) => entry.name === 'first-contentful-paint')?.startTime ?? null;
          return {
            ttfb: navigation?.responseStart ?? null,
            fcp,
            lcp: window.__abRuntimeVitals?.lcp ?? null,
            cls: window.__abRuntimeVitals?.cls ?? 0,
            domContentLoaded: navigation?.domContentLoadedEventEnd ?? null,
            transferSize: navigation?.transferSize ?? null,
          };
        });
        const axe = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
        const contrastViolations = axe.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          nodes: violation.nodes.slice(0, 12).map((node) => ({ target: node.target, summary: node.failureSummary })),
          totalNodes: violation.nodes.length,
        }));
        if (contrastViolations.length) failures.push({ route, type: 'contrast', violations: contrastViolations });
        routeResults.push({ route, status: response.status(), metrics, contrastViolationCount: contrastViolations.reduce((sum, item) => sum + item.totalNodes, 0) });
      } catch (error) {
        failures.push({ route, type: 'route', error: error instanceof Error ? error.message : String(error) });
      }
    }
    await context.close();
  }
} finally {
  await browser.close();
}

const percentile = (key, values) => {
  const sorted = values.filter((value) => Number.isFinite(value)).sort((a, b) => a - b);
  return sorted.length ? sorted[Math.max(0, Math.ceil(sorted.length * 0.75) - 1)] : null;
};
const byLocale = Object.fromEntries(locales.map((locale) => {
  const rows = routeResults.filter((item) => item.route.startsWith(locale.code + '/'));
  return [locale.code, {
    routesAudited: rows.length,
    contrastViolationNodes: rows.reduce((sum, item) => sum + item.contrastViolationCount, 0),
    lcpMsP75: percentile('lcp', rows.map((item) => item.metrics.lcp)),
    clsP75: percentile('cls', rows.map((item) => item.metrics.cls)),
    fcpMsP75: percentile('fcp', rows.map((item) => item.metrics.fcp)),
  }];
}));
const summary = {
  routesExpected: domainIds.length * locales.length,
  routesAudited: routeResults.length,
  contrastViolations: failures.filter((item) => item.type === 'contrast').length,
  routeFailures: failures.filter((item) => item.type === 'route').length,
  lcpMeasuredRoutes: routeResults.filter((item) => Number.isFinite(item.metrics.lcp)).length,
  fcpMeasuredRoutes: routeResults.filter((item) => Number.isFinite(item.metrics.fcp)).length,
  labP75: {
    lcpMs: percentile('lcp', routeResults.map((item) => item.metrics.lcp)),
    cls: percentile('cls', routeResults.map((item) => item.metrics.cls)),
    fcpMs: percentile('fcp', routeResults.map((item) => item.metrics.fcp)),
    ttfbMs: percentile('ttfb', routeResults.map((item) => item.metrics.ttfb)),
  },
  byLocale,
  targets: { lcpMsP75: targets.lcpMsP75, clsP75: targets.clsP75 },
  inp: 'Not measured by this static lab run; field INP requires real-user interaction data.',
  interpretation: 'LCP and CLS are local laboratory proxies across every localized domain route, not field Core Web Vitals. Lighthouse release audits provide an additional lab signal.',
};
if (summary.routesAudited !== summary.routesExpected) failures.push({ type: 'coverage', error: 'Expected ' + summary.routesExpected + ' routes; audited ' + summary.routesAudited + '.' });
if (summary.lcpMeasuredRoutes < Math.ceil(summary.routesExpected * 0.9)) failures.push({ type: 'metric-coverage', metric: 'LCP', measured: summary.lcpMeasuredRoutes, expected: summary.routesExpected });
if (summary.fcpMeasuredRoutes < Math.ceil(summary.routesExpected * 0.9)) failures.push({ type: 'metric-coverage', metric: 'FCP', measured: summary.fcpMeasuredRoutes, expected: summary.routesExpected });
for (const [locale, metrics] of Object.entries(byLocale)) {
  if (metrics.routesAudited !== domainIds.length) failures.push({ type: 'locale-coverage', locale, expected: domainIds.length, actual: metrics.routesAudited });
  if (metrics.lcpMsP75 !== null && metrics.lcpMsP75 > targets.lcpMsP75) failures.push({ type: 'performance-budget', locale, metric: 'LCP p75', actual: metrics.lcpMsP75, target: targets.lcpMsP75 });
  if (metrics.clsP75 !== null && metrics.clsP75 > targets.clsP75) failures.push({ type: 'performance-budget', locale, metric: 'CLS p75', actual: metrics.clsP75, target: targets.clsP75 });
}
const report = { generatedAt: new Date().toISOString(), summary, failures, routes: routeResults };
await writeFile(path.join(outputDir, 'domain-runtime-audit.json'), JSON.stringify(report, null, 2) + '\n');
const markdown = [
  '# Domain runtime audit',
  '',
  '- Routes audited: ' + summary.routesAudited + ' / ' + summary.routesExpected,
  '- Color-contrast violation groups: ' + summary.contrastViolations,
  '- Route failures: ' + summary.routeFailures,
  '- Laboratory LCP p75: ' + (summary.labP75.lcpMs === null ? 'not available' : Math.round(summary.labP75.lcpMs) + ' ms'),
  '- Laboratory CLS p75: ' + (summary.labP75.cls === null ? 'not available' : summary.labP75.cls.toFixed(3)),
  '- Laboratory FCP p75: ' + (summary.labP75.fcpMs === null ? 'not available' : Math.round(summary.labP75.fcpMs) + ' ms'),
  '- Laboratory TTFB p75: ' + (summary.labP75.ttfbMs === null ? 'not available' : Math.round(summary.labP75.ttfbMs) + ' ms'),
  '- INP: ' + summary.inp,
  '',
  summary.interpretation,
  '',
  failures.length ? '## Failures\n\n' + failures.slice(0, 100).map((item) => '- ' + JSON.stringify(item)).join('\n') : 'All domain runtime checks passed.',
].join('\n');
await writeFile(path.join(outputDir, 'domain-runtime-audit.md'), markdown + '\n');
console.log(markdown);
if (failures.length) process.exitCode = 1;

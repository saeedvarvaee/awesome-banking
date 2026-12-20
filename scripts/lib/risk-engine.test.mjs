import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateCapital, calculateLcr, calculateNsfr, calculateExpectedLoss, calculateRiskLab, serializeRiskLabCsv } from '../../src/lib/risk-engine.mjs';

const input = {
  capital: { cet1: 125, additionalTier1: 18, tier2: 22, rwa: 1200, conservationBuffer: 0.025 },
  liquidity: { eligibleHqla: 180, cashOutflows: 240, cashInflows: 70 },
  funding: { availableStableFunding: 760, requiredStableFunding: 700 },
  credit: { pd: 0.025, lgd: 0.42, ead: 500 },
};

test('capital ratios and headroom use Basel minimums plus the configured conservation buffer', () => {
  const result = calculateCapital({ cet1: 70, additionalTier1: 15, tier2: 20, rwa: 1000, conservationBuffer: 0.025 });
  assert.equal(result.cet1Ratio, 0.07);
  assert.equal(result.tier1Ratio, 0.085);
  assert.equal(result.totalCapitalRatio, 0.105);
  assert.equal(result.cet1Surplus, 0);
  assert.equal(result.reverseStressLossThreshold, 0);
});

test('capital rejects zero RWA, negative amounts, missing values and excessive buffers', () => {
  assert.throws(() => calculateCapital({ cet1: 1, additionalTier1: 0, tier2: 0, rwa: 0 }));
  assert.throws(() => calculateCapital({ cet1: -1, additionalTier1: 0, tier2: 0, rwa: 10 }));
  assert.throws(() => calculateCapital({ cet1: 1, additionalTier1: 0, tier2: 0 }));
  assert.throws(() => calculateCapital({ cet1: 1, additionalTier1: 0, tier2: 0, rwa: 10, conservationBuffer: 0.11 }));
});

test('LCR applies the 75 percent inflow cap and handles a zero denominator', () => {
  const result = calculateLcr({ eligibleHqla: 100, cashOutflows: 100, cashInflows: 90 });
  assert.equal(result.cappedInflows, 75);
  assert.equal(result.netOutflows, 25);
  assert.equal(result.eligibleHqla, 100);
  assert.equal(result.lcr, 4);
  assert.equal(calculateLcr({ eligibleHqla: 1, cashOutflows: 0, cashInflows: 0 }).lcr, null);
});

test('NSFR returns null for a zero denominator and calculates funding surplus', () => {
  assert.equal(calculateNsfr({ availableStableFunding: 100, requiredStableFunding: 0 }).nsfr, null);
  assert.equal(calculateNsfr({ availableStableFunding: 120, requiredStableFunding: 100 }).surplus, 20);
});

test('expected loss validates probabilities and computes PD times LGD times EAD', () => {
  assert.equal(calculateExpectedLoss({ pd: 0.02, lgd: 0.4, ead: 1000 }).expectedLoss, 8);
  assert.throws(() => calculateExpectedLoss({ pd: 1.1, lgd: 0.4, ead: 1000 }));
  assert.throws(() => calculateExpectedLoss({ pd: 0.02, lgd: -0.1, ead: 1000 }));
  assert.throws(() => calculateExpectedLoss({ pd: 0.02, lgd: 0.4 }));
});

test('default stress scenarios are deterministic and ordered', () => {
  const first = calculateRiskLab(input);
  const second = calculateRiskLab(input);
  assert.deepEqual(first, second);
  assert.deepEqual(first.scenarios.map((scenario) => scenario.name), ['Baseline', 'Adverse', 'Severe']);
  assert.ok(first.scenarios[2].stressedCapitalRatio <= first.scenarios[0].stressedCapitalRatio);
});

test('user-defined scenario multipliers change stress outcomes', () => {
  const scenarios = [{ name: 'Custom', pdMultiplier: 3, lgdMultiplier: 1, eadMultiplier: 1, rwaIncrease: 0.2, depositRunoff: 0.3, liquidityLossShare: 0.2, inflowRetention: 0.7 }];
  const result = calculateRiskLab(input, scenarios);
  assert.equal(result.scenarios.length, 1);
  assert.equal(result.scenarios[0].name, 'Custom');
  assert.ok(result.scenarios[0].stressedLoss > result.credit.expectedLoss);
  assert.ok(result.scenarios[0].stressedCapitalRatio < result.capital.cet1Ratio);
});

test('custom stress scenarios reject missing, negative, out-of-range and non-finite assumptions', () => {
  const valid = { name: 'Custom', pdMultiplier: 2, lgdMultiplier: 1, eadMultiplier: 1, rwaIncrease: 0.1, depositRunoff: 0.2, liquidityLossShare: 0.2, inflowRetention: 0.8 };
  for (const override of [{ pdMultiplier: -1 }, { rwaIncrease: 6 }, { depositRunoff: Infinity }, { liquidityLossShare: 1.1 }, { inflowRetention: -0.1 }, { lgdMultiplier: undefined }]) {
    assert.throws(() => calculateRiskLab(input, [{ ...valid, ...override }]));
  }
  assert.throws(() => calculateRiskLab(input, []));
  assert.throws(() => calculateRiskLab(input, [{ ...valid, name: '' }]));
});

test('extreme finite inputs remain finite and arithmetic overflow is rejected', () => {
  const maximumFiniteLoss = calculateExpectedLoss({ pd: 1, lgd: 1, ead: Number.MAX_VALUE });
  assert.equal(maximumFiniteLoss.expectedLoss, Number.MAX_VALUE);
  assert.throws(() => calculateCapital({
    cet1: Number.MAX_VALUE,
    additionalTier1: Number.MAX_VALUE,
    tier2: 0,
    rwa: 1,
  }));
});

test('seven localized routes and sitemap entry are declared', async () => {
  const { readFile } = await import('node:fs/promises');
  const page = await readFile(new URL('../../src/pages/[locale]/risk-lab/index.astro', import.meta.url), 'utf8');
  const component = await readFile(new URL('../../src/components/RiskLab.astro', import.meta.url), 'utf8');
  const sitemap = await readFile(new URL('../../src/pages/sitemap.xml.ts', import.meta.url), 'utf8');
  for (const locale of ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr']) assert.ok(page.includes(locale + ':{') || page.includes("'" + locale + "':{"));
  assert.match(page, /getStaticPaths/);
  assert.match(component, /data-field="cet1"/);
  assert.match(component, /data-export/);
  assert.ok(sitemap.includes("'risk-lab/'"));
});

test('CSV export contains every displayed scenario metric and preserves quoted labels', () => {
  const result = calculateRiskLab(input, [{ name: 'Custom, "stress"', pdMultiplier: 2, lgdMultiplier: 1, eadMultiplier: 1, rwaIncrease: 0.1, depositRunoff: 0.2, liquidityLossShare: 0.2, inflowRetention: 0.8 }]);
  const csv = serializeRiskLabCsv(result);
  assert.match(csv, /"CET1 ratio"/);
  assert.match(csv, /"LCR"/);
  assert.match(csv, /"Stressed credit loss"/);
  assert.match(csv, /"Stressed LCR"/);
  assert.match(csv, /"CET1 surplus or shortfall"/);
  assert.match(csv, /"Custom, ""stress"""/);
  assert.equal(csv.split('\r\n').length, 23);
  assert.throws(() => serializeRiskLabCsv({}));
});

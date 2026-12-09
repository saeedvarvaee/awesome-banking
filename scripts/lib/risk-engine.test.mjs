import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateCapital,calculateLcr,calculateNsfr,calculateExpectedLoss,calculateRiskLab} from '../../src/lib/risk-engine.mjs';
test('capital ratios include the configured conservation buffer in comparison targets',()=>{
 const r=calculateCapital({cet1:70,additionalTier1:15,tier2:20,rwa:1000,conservationBuffer:0.025});
 assert.equal(r.cet1Ratio,0.07);assert.equal(r.tier1Ratio,0.085);assert.equal(r.totalCapitalRatio,0.105);assert.equal(r.cet1Surplus,0);
});
test('capital rejects zero RWA and negative amounts',()=>{
 assert.throws(()=>calculateCapital({cet1:1,additionalTier1:0,tier2:0,rwa:0}));
 assert.throws(()=>calculateCapital({cet1:-1,additionalTier1:0,tier2:0,rwa:10}));
});
test('LCR applies the 75 percent inflow cap and handles zero denominator',()=>{
 const r=calculateLcr({eligibleHqla:100,cashOutflows:100,cashInflows:90});
 assert.equal(r.cappedInflows,75);assert.equal(r.netOutflows,25);assert.equal(r.lcr,4);
 assert.equal(calculateLcr({eligibleHqla:1,cashOutflows:0,cashInflows:0}).lcr,null);
});
test('NSFR zero denominator is null, not Infinity',()=>{
 assert.equal(calculateNsfr({availableStableFunding:100,requiredStableFunding:0}).nsfr,null);
 assert.equal(calculateNsfr({availableStableFunding:120,requiredStableFunding:100}).surplus,20);
});
test('expected loss validates probabilities and computes PD times LGD times EAD',()=>{
 assert.equal(calculateExpectedLoss({pd:0.02,lgd:0.4,ead:1000}).expectedLoss,8);
 assert.throws(()=>calculateExpectedLoss({pd:1.1,lgd:0.4,ead:1000}));
 assert.throws(()=>calculateExpectedLoss({pd:0.02,lgd:-0.1,ead:1000}));
});
test('risk lab scenarios are deterministic and ordered',()=>{
 const input={capital:{cet1:125,additionalTier1:18,tier2:22,rwa:1200,conservationBuffer:0.025},liquidity:{eligibleHqla:180,cashOutflows:240,cashInflows:70},funding:{availableStableFunding:760,requiredStableFunding:700},credit:{pd:0.025,lgd:0.42,ead:500}};
 const a=calculateRiskLab(input),b=calculateRiskLab(input);
 assert.deepEqual(a,b);assert.deepEqual(a.scenarios.map(x=>x.name),['Baseline','Adverse','Severe']);
 assert.ok(a.scenarios[2].stressedCapitalRatio<=a.scenarios[0].stressedCapitalRatio);
});

test('seven localized routes and sitemap entry are declared', async () => {
 const { readFile } = await import('node:fs/promises');
 const page = await readFile(new URL('../../src/pages/[locale]/risk-lab/index.astro', import.meta.url), 'utf8');
 const component = await readFile(new URL('../../src/components/RiskLab.astro', import.meta.url), 'utf8');
 const sitemap = await readFile(new URL('../../src/pages/sitemap.xml.ts', import.meta.url), 'utf8');
 for (const locale of ['en','fa','ar','zh-cn','es','hi','fr']) assert.ok(page.includes(locale + ':{') || page.includes("'" + locale + "':{"));
 assert.match(page, /getStaticPaths/);
 assert.match(component, /data-field="cet1"/);
 assert.match(component, /data-export/);
 assert.ok(sitemap.includes("'risk-lab/'"));
});

test('user-defined scenario multipliers change stress outcomes', () => {
 const input={capital:{cet1:125,additionalTier1:18,tier2:22,rwa:1200,conservationBuffer:0.025},liquidity:{eligibleHqla:180,cashOutflows:240,cashInflows:70},funding:{availableStableFunding:760,requiredStableFunding:700},credit:{pd:0.025,lgd:0.42,ead:500}};
 const scenarios=[{name:'Custom',pdMultiplier:3,lgdMultiplier:1,eadMultiplier:1,rwaIncrease:0.2,depositRunoff:0.3,liquidityLossShare:0.2,inflowRetention:0.7}];
 const result=calculateRiskLab(input,scenarios);
 assert.equal(result.scenarios.length,1);
 assert.equal(result.scenarios[0].name,'Custom');
 assert.ok(result.scenarios[0].stressedLoss>result.credit.expectedLoss);
 assert.ok(result.scenarios[0].stressedCapitalRatio<result.capital.cet1Ratio);
});

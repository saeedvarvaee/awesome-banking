const finite = (n) => typeof n === 'number' && Number.isFinite(n);
const nonNegative = (name, n) => {
  if (!finite(n) || n < 0) throw new RangeError(name + ' must be finite and non-negative.');
};
const bounded = (name, n, min, max) => {
  if (!finite(n) || n < min || n > max) throw new RangeError(name + ' must be between ' + min + ' and ' + max + '.');
};
const rounded = (n) => {
  if (n === null) return null;
  if (!finite(n)) throw new RangeError('Calculation produced a non-finite result.');
  return Number(n.toFixed(6));
};
const divide = (a, b) => b === 0 ? null : a / b;

export function calculateCapital({ cet1, additionalTier1, tier2, rwa, conservationBuffer = 0.025 }) {
  for (const [key, value] of Object.entries({ cet1, additionalTier1, tier2, rwa, conservationBuffer })) nonNegative(key, value);
  if (rwa === 0) throw new RangeError('RWA must be greater than zero.');
  bounded('conservationBuffer', conservationBuffer, 0, 0.1);
  const tier1 = cet1 + additionalTier1;
  const total = tier1 + tier2;
  const targets = { cet1: 0.045 + conservationBuffer, tier1: 0.06 + conservationBuffer, total: 0.08 + conservationBuffer };
  const cet1Surplus = cet1 - rwa * targets.cet1;
  const tier1Surplus = tier1 - rwa * targets.tier1;
  const totalCapitalSurplus = total - rwa * targets.total;
  return {
    cet1Ratio: rounded(divide(cet1, rwa)),
    tier1Ratio: rounded(divide(tier1, rwa)),
    totalCapitalRatio: rounded(divide(total, rwa)),
    targets,
    cet1Surplus: rounded(cet1Surplus),
    tier1Surplus: rounded(tier1Surplus),
    totalCapitalSurplus: rounded(totalCapitalSurplus),
    reverseStressLossThreshold: rounded(Math.max(0, cet1Surplus)),
  };
}

export function calculateLcr({ eligibleHqla, cashOutflows, cashInflows }) {
  for (const [key, value] of Object.entries({ eligibleHqla, cashOutflows, cashInflows })) nonNegative(key, value);
  const cappedInflows = Math.min(cashInflows, cashOutflows * 0.75);
  const netOutflows = Math.max(0, cashOutflows - cappedInflows);
  return { eligibleHqla: rounded(eligibleHqla), cappedInflows: rounded(cappedInflows), netOutflows: rounded(netOutflows), lcr: rounded(divide(eligibleHqla, netOutflows)) };
}

export function calculateNsfr({ availableStableFunding, requiredStableFunding }) {
  for (const [key, value] of Object.entries({ availableStableFunding, requiredStableFunding })) nonNegative(key, value);
  return { nsfr: rounded(divide(availableStableFunding, requiredStableFunding)), surplus: rounded(availableStableFunding - requiredStableFunding) };
}

export function calculateExpectedLoss({ pd, lgd, ead }) {
  nonNegative('pd', pd);
  nonNegative('lgd', lgd);
  nonNegative('ead', ead);
  bounded('pd', pd, 0, 1);
  bounded('lgd', lgd, 0, 1);
  return { expectedLoss: rounded(pd * lgd * ead), pd, lgd, ead };
}

export const educationalScenarios = [
  { name: 'Baseline', pdMultiplier: 1, lgdMultiplier: 1, eadMultiplier: 1, rwaIncrease: 0, depositRunoff: 0, liquidityLossShare: 0, inflowRetention: 1 },
  { name: 'Adverse', pdMultiplier: 1.5, lgdMultiplier: 1.15, eadMultiplier: 1.02, rwaIncrease: 0.08, depositRunoff: 0.12, liquidityLossShare: 0.2, inflowRetention: 0.8 },
  { name: 'Severe', pdMultiplier: 2.2, lgdMultiplier: 1.35, eadMultiplier: 1.05, rwaIncrease: 0.16, depositRunoff: 0.25, liquidityLossShare: 0.35, inflowRetention: 0.55 },
];

function validateScenario(scenario, index) {
  if (!scenario || typeof scenario !== 'object' || typeof scenario.name !== 'string' || !scenario.name.trim()) {
    throw new TypeError('Scenario ' + index + ' must have a non-empty name.');
  }
  for (const key of ['pdMultiplier', 'lgdMultiplier', 'eadMultiplier']) bounded('scenario.' + key, scenario[key], 0, 10);
  bounded('scenario.rwaIncrease', scenario.rwaIncrease, 0, 5);
  bounded('scenario.depositRunoff', scenario.depositRunoff, 0, 5);
  bounded('scenario.liquidityLossShare', scenario.liquidityLossShare, 0, 1);
  bounded('scenario.inflowRetention', scenario.inflowRetention, 0, 1);
}

export function calculateRiskLab(input, scenarios = educationalScenarios) {
  if (!input || typeof input !== 'object') throw new TypeError('Risk lab input is required.');
  if (!Array.isArray(scenarios) || scenarios.length === 0) throw new TypeError('At least one stress scenario is required.');
  scenarios.forEach(validateScenario);
  const capital = calculateCapital(input.capital);
  const liquidity = calculateLcr(input.liquidity);
  const funding = calculateNsfr(input.funding);
  const credit = calculateExpectedLoss(input.credit);
  const calculatedScenarios = scenarios.map((scenario) => {
    const stressedLoss = calculateExpectedLoss({
      pd: Math.min(1, input.credit.pd * scenario.pdMultiplier),
      lgd: Math.min(1, input.credit.lgd * scenario.lgdMultiplier),
      ead: input.credit.ead * scenario.eadMultiplier,
    }).expectedLoss;
    const additionalLoss = Math.max(0, stressedLoss - credit.expectedLoss);
    const stressedRwa = input.capital.rwa * (1 + scenario.rwaIncrease);
    const stressedCet1 = Math.max(0, input.capital.cet1 - additionalLoss);
    const stressedLcr = calculateLcr({
      eligibleHqla: Math.max(0, input.liquidity.eligibleHqla - additionalLoss * scenario.liquidityLossShare),
      cashOutflows: input.liquidity.cashOutflows * (1 + scenario.depositRunoff),
      cashInflows: input.liquidity.cashInflows * scenario.inflowRetention,
    }).lcr;
    return {
      name: scenario.name,
      stressedLoss,
      additionalLoss: rounded(additionalLoss),
      stressedCapitalRatio: rounded(divide(stressedCet1, stressedRwa)),
      stressedLcr,
      capitalHeadroom: rounded(stressedCet1 - stressedRwa * capital.targets.cet1),
    };
  });
  return { capital, liquidity, funding, credit, scenarios: calculatedScenarios };
}

export function serializeRiskLabCsv(result) {
  if (!result || typeof result !== 'object' || !result.capital || !result.liquidity || !result.funding || !result.credit || !Array.isArray(result.scenarios)) {
    throw new TypeError('A complete risk-lab result is required for CSV export.');
  }
  const rows = [
    ['section', 'scenario', 'metric', 'value', 'unit'],
    ['capital', '', 'CET1 ratio', result.capital.cet1Ratio, 'ratio'],
    ['capital', '', 'Tier 1 ratio', result.capital.tier1Ratio, 'ratio'],
    ['capital', '', 'Total capital ratio', result.capital.totalCapitalRatio, 'ratio'],
    ['capital', '', 'CET1 surplus or shortfall', result.capital.cet1Surplus, 'input currency units'],
    ['capital', '', 'Tier 1 surplus or shortfall', result.capital.tier1Surplus, 'input currency units'],
    ['capital', '', 'Total capital surplus or shortfall', result.capital.totalCapitalSurplus, 'input currency units'],
    ['capital', '', 'Reverse-stress loss threshold proxy', result.capital.reverseStressLossThreshold, 'input currency units'],
    ['liquidity', '', 'Eligible HQLA', result.liquidity.eligibleHqla, 'input currency units'],
    ['liquidity', '', 'Capped eligible inflows', result.liquidity.cappedInflows, 'input currency units'],
    ['liquidity', '', 'Net cash outflows', result.liquidity.netOutflows, 'input currency units'],
    ['liquidity', '', 'LCR', result.liquidity.lcr, 'ratio'],
    ['funding', '', 'NSFR', result.funding.nsfr, 'ratio'],
    ['funding', '', 'ASF less RSF', result.funding.surplus, 'input currency units'],
    ['credit', '', 'Simplified expected loss', result.credit.expectedLoss, 'input currency units'],
    ['credit', '', 'Probability of default', result.credit.pd, 'probability'],
    ['credit', '', 'Loss given default', result.credit.lgd, 'probability'],
    ['credit', '', 'Exposure at default', result.credit.ead, 'input currency units'],
    ...result.scenarios.flatMap((scenario) => [
      ['stress', scenario.name, 'Stressed credit loss', scenario.stressedLoss, 'input currency units'],
      ['stress', scenario.name, 'Additional credit loss', scenario.additionalLoss, 'input currency units'],
      ['stress', scenario.name, 'Stressed CET1 ratio', scenario.stressedCapitalRatio, 'ratio'],
      ['stress', scenario.name, 'Stressed LCR', scenario.stressedLcr, 'ratio'],
      ['stress', scenario.name, 'CET1 surplus or shortfall', scenario.capitalHeadroom, 'input currency units'],
    ]),
  ];
  return rows.map((row) => row.map((value) => {
    const text = value === null || value === undefined ? '' : String(value);
    return '"' + text.replaceAll('"', '""') + '"';
  }).join(',')).join('\\r\\n');
}

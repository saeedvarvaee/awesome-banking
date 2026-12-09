const finite = (n) => typeof n === 'number' && Number.isFinite(n);
const nonNegative = (name, n) => { if (!finite(n) || n < 0) throw new RangeError(name + ' must be finite and non-negative.'); };
const divide = (a,b) => b === 0 ? null : a/b;
const rounded = (n) => n === null ? null : Number(n.toFixed(6));
export function calculateCapital({cet1,additionalTier1,tier2,rwa,conservationBuffer=0.025}) {
  for (const [k,v] of Object.entries({cet1,additionalTier1,tier2,rwa,conservationBuffer})) nonNegative(k,v);
  if (rwa===0) throw new RangeError('RWA must be greater than zero.');
  if (conservationBuffer>0.1) throw new RangeError('Buffer cannot exceed 10%.');
  const tier1=cet1+additionalTier1, total=tier1+tier2;
  const targets={cet1:0.045+conservationBuffer,tier1:0.06+conservationBuffer,total:0.08+conservationBuffer};
  return {cet1Ratio:rounded(divide(cet1,rwa)),tier1Ratio:rounded(divide(tier1,rwa)),totalCapitalRatio:rounded(divide(total,rwa)),targets,cet1Surplus:rounded(cet1-rwa*targets.cet1),tier1Surplus:rounded(tier1-rwa*targets.tier1),totalCapitalSurplus:rounded(total-rwa*targets.total),reverseStressLossThreshold:rounded(Math.max(0,cet1-rwa*targets.cet1))};
}
export function calculateLcr({eligibleHqla,cashOutflows,cashInflows}) {
  for (const [k,v] of Object.entries({eligibleHqla,cashOutflows,cashInflows})) nonNegative(k,v);
  const cappedInflows=Math.min(cashInflows,cashOutflows*0.75), netOutflows=Math.max(0,cashOutflows-cappedInflows);
  return {cappedInflows,netOutflows,lcr:rounded(divide(eligibleHqla,netOutflows))};
}
export function calculateNsfr({availableStableFunding,requiredStableFunding}) {
  for (const [k,v] of Object.entries({availableStableFunding,requiredStableFunding})) nonNegative(k,v);
  return {nsfr:rounded(divide(availableStableFunding,requiredStableFunding)),surplus:rounded(availableStableFunding-requiredStableFunding)};
}
export function calculateExpectedLoss({pd,lgd,ead}) {
  for (const [k,v] of Object.entries({pd,lgd,ead})) nonNegative(k,v);
  if(pd>1||lgd>1) throw new RangeError('PD and LGD must be between 0 and 1.');
  return {expectedLoss:rounded(pd*lgd*ead),pd,lgd,ead};
}
export const educationalScenarios=[
 {name:'Baseline',pdMultiplier:1,lgdMultiplier:1,eadMultiplier:1,rwaIncrease:0,depositRunoff:0,liquidityLossShare:0,inflowRetention:1},
 {name:'Adverse',pdMultiplier:1.5,lgdMultiplier:1.15,eadMultiplier:1.02,rwaIncrease:0.08,depositRunoff:0.12,liquidityLossShare:0.2,inflowRetention:0.8},
 {name:'Severe',pdMultiplier:2.2,lgdMultiplier:1.35,eadMultiplier:1.05,rwaIncrease:0.16,depositRunoff:0.25,liquidityLossShare:0.35,inflowRetention:0.55}
];
export function calculateRiskLab(input, scenarios = educationalScenarios) {
 const capital=calculateCapital(input.capital),liquidity=calculateLcr(input.liquidity),funding=calculateNsfr(input.funding),credit=calculateExpectedLoss(input.credit);
 const calculatedScenarios=scenarios.map(s=>{
  const stressedLoss=calculateExpectedLoss({pd:Math.min(1,input.credit.pd*s.pdMultiplier),lgd:Math.min(1,input.credit.lgd*s.lgdMultiplier),ead:input.credit.ead*s.eadMultiplier}).expectedLoss;
  const additionalLoss=Math.max(0,stressedLoss-credit.expectedLoss),stressedRwa=input.capital.rwa*(1+s.rwaIncrease),stressedCet1=Math.max(0,input.capital.cet1-additionalLoss);
  const stressedLcr=calculateLcr({eligibleHqla:Math.max(0,input.liquidity.eligibleHqla-additionalLoss*s.liquidityLossShare),cashOutflows:input.liquidity.cashOutflows*(1+s.depositRunoff),cashInflows:input.liquidity.cashInflows*s.inflowRetention}).lcr;
  return {name:s.name,stressedLoss,additionalLoss,stressedCapitalRatio:rounded(divide(stressedCet1,stressedRwa)),stressedLcr,capitalHeadroom:rounded(stressedCet1-stressedRwa*capital.targets.cet1)};
 });
 return {capital,liquidity,funding,credit,scenarios:calculatedScenarios};
}

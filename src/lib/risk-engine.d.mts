export interface CapitalInput { cet1:number; additionalTier1:number; tier2:number; rwa:number; conservationBuffer?:number; }
export interface LiquidityInput { eligibleHqla:number; cashOutflows:number; cashInflows:number; }
export interface FundingInput { availableStableFunding:number; requiredStableFunding:number; }
export interface CreditInput { pd:number; lgd:number; ead:number; }
export interface RiskLabInput { capital:CapitalInput; liquidity:LiquidityInput; funding:FundingInput; credit:CreditInput; }
export interface CapitalResult { cet1Ratio:number|null; tier1Ratio:number|null; totalCapitalRatio:number|null; targets:{cet1:number;tier1:number;total:number}; cet1Surplus:number; tier1Surplus:number; totalCapitalSurplus:number; reverseStressLossThreshold:number; }
export interface LiquidityResult { eligibleHqla:number; cappedInflows:number; netOutflows:number; lcr:number|null; }
export interface FundingResult { nsfr:number|null; surplus:number; }
export interface CreditResult { expectedLoss:number; pd:number; lgd:number; ead:number; }
export interface StressScenario { name:string; pdMultiplier:number; lgdMultiplier:number; eadMultiplier:number; rwaIncrease:number; depositRunoff:number; liquidityLossShare:number; inflowRetention:number; }
export interface StressResult { name:string; stressedLoss:number; additionalLoss:number; stressedCapitalRatio:number|null; stressedLcr:number|null; capitalHeadroom:number; }
export function calculateCapital(input:CapitalInput):CapitalResult;
export function calculateLcr(input:LiquidityInput):LiquidityResult;
export function calculateNsfr(input:FundingInput):FundingResult;
export function calculateExpectedLoss(input:CreditInput):CreditResult;
export function calculateRiskLab(input:RiskLabInput,scenarios?:ReadonlyArray<StressScenario>):{capital:CapitalResult;liquidity:LiquidityResult;funding:FundingResult;credit:CreditResult;scenarios:StressResult[]};
export const educationalScenarios:ReadonlyArray<StressScenario>;

export function serializeRiskLabCsv(result:{capital:CapitalResult;liquidity:LiquidityResult;funding:FundingResult;credit:CreditResult;scenarios:StressResult[]}):string;

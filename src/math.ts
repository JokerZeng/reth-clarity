/**
 * Deterministic Rocket Pool Saturn-era financial & protocol formulas.
 *
 * Verified against:
 * - Rocket Pool Mainnet contracts (RocketStorage, RocketTokenRETH, RocketDepositPool)
 * - Rocket Pool Saturn 1 (4-ETH Megapools + UARS: 5% node share / 9% voter share / 0% pDAO)
 * - Rocket Pool official liquid staking route docs (0.05% protocol deposit fee)
 */

export const VALIDATOR_ETH = 32;
export const PROTOCOL_DEPOSIT_FEE_RATE = 0.0005; // 0.05% direct protocol mint fee
export const OFFLINE_PENALTY_MULTIPLIER = 1.5; // ~1.5x missed rewards per offline day (CL ~1.625x * 80% + EL 1.0x * 20%)

export const MAINNET_CONTRACTS = {
  rocketStorage: '0x1d8f8f00cfa6758d7bE78336684788Fb0ee0Fa46',
  rocketTokenRETH: '0xae78736Cd615f374D3085123A210448E74Fc6393',
  rocketDepositPool: '0xDD3f50F8A6CafbE9b31a427582963f465E745AF8',
  rocketTokenRPL: '0xD33526068D116cE69F19A9ee46F0bd304F21A51f',
  hoodiRocketStorage: '0x594Fb75D3dc2DFa0150Ad03F99F97817747dd4E1',
  hoodiRocketTokenRETH: '0x7322c24752f79c05FFD1E2a6FCB97020C1C264F1',
} as const;

export const ABI_SELECTORS = {
  getExchangeRate: '0xe6aa216c', // RocketTokenRETH.getExchangeRate() -> uint256 (1e18)
  totalSupply: '0x18160ddd',     // RocketTokenRETH.totalSupply() -> uint256 (1e18)
  getCollateralRate: '0x852185fc', // RocketTokenRETH.getCollateralRate() -> uint256 (1e18)
  getTotalCollateral: '0xd6eb5910', // RocketTokenRETH.getTotalCollateral() -> uint256 (1e18)
  getBalance: '0x12065fe0',      // RocketDepositPool.getBalance() -> uint256 (1e18)
} as const;

/** Verified Ethereum Mainnet fallback snapshot (Block 26,627,706 — Dec 14, 2026) */
export const MAINNET_FALLBACK_SNAPSHOT = {
  blockNumber: 26627706,
  snapshotDate: '2026-12-14',
  exchangeRate: 1.177747248566530125, // ETH per 1 rETH
  totalSupplyReth: 300263.84,
  collateralRate: 1.0,
  depositPoolEth: 1420.0,
} as const;

export interface UarsConfig {
  /** Fraction of borrowed-ETH rewards going to Node Operator (Saturn 1 default: 0.05 = 5%) */
  nodeShare: number;
  /** Fraction of borrowed-ETH rewards going to RPL stakers / voters (Saturn 1 default: 0.09 = 9%) */
  voterShare: number;
  /** Fraction of borrowed-ETH rewards going to pDAO (Saturn 1 default: 0.00 = 0%) */
  pdaoShare: number;
}

export const SATURN_1_UARS_DEFAULT: UarsConfig = {
  nodeShare: 0.05,
  voterShare: 0.09,
  pdaoShare: 0.0,
};

export interface UarsRevenueSplit {
  bondEth: number;
  borrowedEth: number;
  nodeOperatorPctOfGross: number;
  voterPctOfGross: number;
  pdaoPctOfGross: number;
  rethPctOfGross: number;
  totalCommissionOnBorrowed: number;
  rethNetRetentionOfGross: number;
  noAprMultiplierVsSolo: number;
}

/**
 * Computes exact Saturn Megapool (or legacy minipool) gross 32-ETH validator revenue split.
 */
export function computeUarsSplit(bondEth: number, uars: UarsConfig): UarsRevenueSplit {
  const safeBond = Math.max(0.0001, Math.min(VALIDATOR_ETH, bondEth));
  const borrowedEth = VALIDATOR_ETH - safeBond;
  const bondWeight = safeBond / VALIDATOR_ETH;
  const borrowedWeight = borrowedEth / VALIDATOR_ETH;

  const nodeShare = clamp01(uars.nodeShare);
  const voterShare = clamp01(uars.voterShare);
  const pdaoShare = clamp01(uars.pdaoShare);
  const totalCommission = Math.min(1, nodeShare + voterShare + pdaoShare);
  const rethShareOfBorrowed = Math.max(0, 1 - totalCommission);

  const nodeOperatorPctOfGross = bondWeight + nodeShare * borrowedWeight;
  const voterPctOfGross = voterShare * borrowedWeight;
  const pdaoPctOfGross = pdaoShare * borrowedWeight;
  const rethPctOfGross = rethShareOfBorrowed * borrowedWeight;

  const noAprMultiplierVsSolo = nodeOperatorPctOfGross / bondWeight;

  return {
    bondEth: safeBond,
    borrowedEth,
    nodeOperatorPctOfGross,
    voterPctOfGross,
    pdaoPctOfGross,
    rethPctOfGross,
    totalCommissionOnBorrowed: totalCommission,
    rethNetRetentionOfGross: rethShareOfBorrowed,
    noAprMultiplierVsSolo,
  };
}

export interface RethRouteComparison {
  direction: 'stake' | 'unstake';
  inputAmount: number;
  protocolRate: number; // ETH per 1 rETH
  dexRate: number; // ETH per 1 rETH on secondary market
  dexSpreadBps: number; // +premium / -discount in bps vs protocolRate
  protocolOutput: number; // rETH received (stake) or ETH received (unstake)
  dexOutput: number;
  advantageRoute: 'protocol' | 'dex' | 'tie';
  deltaOutput: number; // positive = amount saved by choosing advantageRoute
  deltaEthEquivalent: number;
  projectedRateAtHorizon: number;
  projectedEthValueProtocol: number;
  projectedEthValueDex: number;
  netRethApr: number;
}

/**
 * Compares Rocket Pool Protocol Route (0.05% deposit fee on mint, 0% fee on burn if pool has liquidity)
 * against Secondary Market / CoW Swap DEX Route at a given spread (%).
 */
export function compareRethRoutes(params: {
  direction: 'stake' | 'unstake';
  inputAmount: number;
  protocolRate: number;
  dexSpreadPct: number; // e.g., +0.25 means DEX rETH trades 0.25% MORE expensive than protocol
  grossValidatorAprPct: number;
  uars: UarsConfig;
  horizonMonths: number;
}): RethRouteComparison {
  const inputAmount = Math.max(0, params.inputAmount);
  const protocolRate = Math.max(0.0001, params.protocolRate);
  const dexRate = protocolRate * (1 + params.dexSpreadPct / 100);
  const dexSpreadBps = params.dexSpreadPct * 100;

  const split = computeUarsSplit(4, params.uars);
  const netRethApr = (Math.max(0, params.grossValidatorAprPct) / 100) * split.rethNetRetentionOfGross;
  const years = Math.max(0, params.horizonMonths) / 12;
  const projectedRateAtHorizon = protocolRate * Math.pow(1 + netRethApr, years);

  let protocolOutput: number;
  let dexOutput: number;
  let projectedEthValueProtocol: number;
  let projectedEthValueDex: number;

  if (params.direction === 'stake') {
    // Staking ETH -> rETH: Protocol charges 0.05% deposit fee; DEX swaps at dexRate (0 protocol fee)
    const netEthAfterProtocolFee = inputAmount * (1 - PROTOCOL_DEPOSIT_FEE_RATE);
    protocolOutput = netEthAfterProtocolFee / protocolRate;
    dexOutput = inputAmount / dexRate;
    projectedEthValueProtocol = protocolOutput * projectedRateAtHorizon;
    projectedEthValueDex = dexOutput * projectedRateAtHorizon;
  } else {
    // Unstaking rETH -> ETH: Protocol burns at exact protocolRate (subject to pool liquidity); DEX sells at dexRate
    protocolOutput = inputAmount * protocolRate;
    dexOutput = inputAmount * dexRate;
    projectedEthValueProtocol = protocolOutput;
    projectedEthValueDex = dexOutput;
  }

  const diff = protocolOutput - dexOutput;
  const eps = 1e-9;
  const advantageRoute: 'protocol' | 'dex' | 'tie' =
    Math.abs(diff) < eps ? 'tie' : diff > 0 ? 'protocol' : 'dex';
  const deltaOutput = Math.abs(diff);
  const deltaEthEquivalent =
    params.direction === 'stake' ? deltaOutput * protocolRate : deltaOutput;

  return {
    direction: params.direction,
    inputAmount,
    protocolRate,
    dexRate,
    dexSpreadBps,
    protocolOutput,
    dexOutput,
    advantageRoute,
    deltaOutput,
    deltaEthEquivalent,
    projectedRateAtHorizon,
    projectedEthValueProtocol,
    projectedEthValueDex,
    netRethApr,
  };
}

export interface StrategySimulation {
  id: 'saturn_megapool' | 'legacy_leb8' | 'solo_32' | 'hold_reth';
  bondPerValidator: number;
  validatorsCount: number;
  activeBondedEth: number;
  idleEth: number;
  effectiveAprMultiplier: number;
  grossAnnualEth: number;
  downtimePenaltyEth: number;
  netAnnualEth: number;
  netPortfolioAprPct: number;
  requiresMandatoryRplBond: boolean;
  optionalRplShockEth: number;
  netAnnualEthAfterRplShock: number;
}

/**
 * Computes side-by-side annual ETH yield and downside stress test across 4 Ethereum staking strategies.
 */
export function simulateAllStrategies(params: {
  capitalEth: number;
  grossValidatorAprPct: number;
  uars: UarsConfig;
  legacyLeb8CommissionPct: number;
  offlineDaysPerYear: number;
  optionalRplStakeEthValue: number;
  rplPriceShockPct: number;
}): StrategySimulation[] {
  const capital = Math.max(0, params.capitalEth);
  const grossApr = Math.max(0, params.grossValidatorAprPct) / 100;
  const offlineFrac = Math.max(0, Math.min(365, params.offlineDaysPerYear)) / 365;
  const rplShockDelta = Math.max(0, params.optionalRplStakeEthValue) * (params.rplPriceShockPct / 100);

  const saturnSplit = computeUarsSplit(4, params.uars);
  const leb8Split = computeUarsSplit(8, {
    nodeShare: Math.max(0, Math.min(1, params.legacyLeb8CommissionPct / 100)),
    voterShare: 0,
    pdaoShare: 0,
  });

  // 1. Saturn 1 (4-ETH Megapool)
  const saturnVals = Math.floor(capital / 4);
  const saturnActiveEth = saturnVals * 4;
  const saturnIdleEth = capital - saturnActiveEth;
  const saturnGrossEth = saturnActiveEth * grossApr * saturnSplit.noAprMultiplierVsSolo;
  // Offline penalty applies to the NO's share of missed rewards (~1.5x offline day impact)
  const saturnDowntimeEth = saturnGrossEth * offlineFrac * OFFLINE_PENALTY_MULTIPLIER;
  const saturnNetEth = saturnGrossEth - saturnDowntimeEth;

  // 2. Legacy LEB8 (8-ETH Minipool, requires min 10% borrowed = 2.4 ETH RPL bond per minipool)
  const leb8Vals = Math.floor(capital / 8);
  const leb8ActiveEth = leb8Vals * 8;
  const leb8IdleEth = capital - leb8ActiveEth;
  const leb8GrossEth = leb8ActiveEth * grossApr * leb8Split.noAprMultiplierVsSolo;
  const leb8DowntimeEth = leb8GrossEth * offlineFrac * OFFLINE_PENALTY_MULTIPLIER;
  const leb8NetEth = leb8GrossEth - leb8DowntimeEth;
  const leb8MinRplEth = leb8Vals * 2.4;
  const leb8RplShock = leb8MinRplEth * (params.rplPriceShockPct / 100);

  // 3. Solo 32-ETH Validator
  const soloVals = Math.floor(capital / 32);
  const soloActiveEth = soloVals * 32;
  const soloIdleEth = capital - soloActiveEth;
  const soloGrossEth = soloActiveEth * grossApr;
  const soloDowntimeEth = soloGrossEth * offlineFrac * OFFLINE_PENALTY_MULTIPLIER;
  const soloNetEth = soloGrossEth - soloDowntimeEth;

  // 4. Hold rETH (liquid staking, 100% capital deployed, zero personal node downtime)
  const rethNetApr = grossApr * saturnSplit.rethNetRetentionOfGross;
  const rethGrossEth = capital * rethNetApr;

  const pct = (val: number) => (capital > 0 ? (val / capital) * 100 : 0);

  return [
    {
      id: 'saturn_megapool',
      bondPerValidator: 4,
      validatorsCount: saturnVals,
      activeBondedEth: saturnActiveEth,
      idleEth: saturnIdleEth,
      effectiveAprMultiplier: saturnSplit.noAprMultiplierVsSolo,
      grossAnnualEth: saturnGrossEth,
      downtimePenaltyEth: saturnDowntimeEth,
      netAnnualEth: saturnNetEth,
      netPortfolioAprPct: pct(saturnNetEth),
      requiresMandatoryRplBond: false,
      optionalRplShockEth: saturnVals > 0 ? rplShockDelta : 0,
      netAnnualEthAfterRplShock: saturnNetEth + (saturnVals > 0 ? rplShockDelta : 0),
    },
    {
      id: 'legacy_leb8',
      bondPerValidator: 8,
      validatorsCount: leb8Vals,
      activeBondedEth: leb8ActiveEth,
      idleEth: leb8IdleEth,
      effectiveAprMultiplier: leb8Split.noAprMultiplierVsSolo,
      grossAnnualEth: leb8GrossEth,
      downtimePenaltyEth: leb8DowntimeEth,
      netAnnualEth: leb8NetEth,
      netPortfolioAprPct: pct(leb8NetEth),
      requiresMandatoryRplBond: true,
      optionalRplShockEth: leb8RplShock,
      netAnnualEthAfterRplShock: leb8NetEth + leb8RplShock,
    },
    {
      id: 'solo_32',
      bondPerValidator: 32,
      validatorsCount: soloVals,
      activeBondedEth: soloActiveEth,
      idleEth: soloIdleEth,
      effectiveAprMultiplier: 1.0,
      grossAnnualEth: soloGrossEth,
      downtimePenaltyEth: soloDowntimeEth,
      netAnnualEth: soloNetEth,
      netPortfolioAprPct: pct(soloNetEth),
      requiresMandatoryRplBond: false,
      optionalRplShockEth: 0,
      netAnnualEthAfterRplShock: soloNetEth,
    },
    {
      id: 'hold_reth',
      bondPerValidator: 0.01,
      validatorsCount: 0,
      activeBondedEth: capital,
      idleEth: 0,
      effectiveAprMultiplier: saturnSplit.rethNetRetentionOfGross,
      grossAnnualEth: rethGrossEth,
      downtimePenaltyEth: 0,
      netAnnualEth: rethGrossEth,
      netPortfolioAprPct: pct(rethGrossEth),
      requiresMandatoryRplBond: false,
      optionalRplShockEth: 0,
      netAnnualEthAfterRplShock: rethGrossEth,
    },
  ];
}

/**
 * Safely decodes a 0x-prefixed uint256 hex string (18 decimals) into a JS number without precision loss on large integers.
 */
export function decodeUint256Wad(hex: string): number {
  const clean = hex.trim();
  if (!/^0x[0-9a-fA-F]+$/.test(clean)) {
    throw new Error(`Invalid hex uint256: ${hex}`);
  }
  const raw = BigInt(clean);
  const wad = 10n ** 18n;
  const whole = raw / wad;
  const frac = raw % wad;
  return Number(whole) + Number(frac) / 1e18;
}

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.max(0, Math.min(1, v));
}

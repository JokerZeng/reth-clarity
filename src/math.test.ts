import { describe, expect, it } from 'vitest';
import {
  MAINNET_FALLBACK_SNAPSHOT,
  SATURN_1_UARS_DEFAULT,
  compareRethRoutes,
  computeUarsSplit,
  decodeUint256Wad,
  simulateAllStrategies,
} from './math';
import { COPY } from './i18n';

describe('Rocket Pool Saturn 1 UARS & Minipool math', () => {
  it('matches live Saturn 1 4-ETH Megapool split (5% NO / 9% voter / 0% pDAO)', () => {
    const split = computeUarsSplit(4, SATURN_1_UARS_DEFAULT);
    expect(split.bondEth).toBe(4);
    expect(split.borrowedEth).toBe(28);
    expect(split.nodeOperatorPctOfGross).toBeCloseTo(0.16875, 6); // 16.875%
    expect(split.voterPctOfGross).toBeCloseTo(0.07875, 6);        // 7.875%
    expect(split.pdaoPctOfGross).toBeCloseTo(0, 6);               // 0%
    expect(split.rethPctOfGross).toBeCloseTo(0.7525, 6);          // 75.25%
    expect(
      split.nodeOperatorPctOfGross +
        split.voterPctOfGross +
        split.pdaoPctOfGross +
        split.rethPctOfGross,
    ).toBeCloseTo(1.0, 10);
    expect(split.noAprMultiplierVsSolo).toBeCloseTo(1.35, 6);
  });

  it('matches legacy LEB8 (8-ETH bond, 14% commission) and 16-ETH (15% commission)', () => {
    const leb8 = computeUarsSplit(8, { nodeShare: 0.14, voterShare: 0, pdaoShare: 0 });
    expect(leb8.nodeOperatorPctOfGross).toBeCloseTo(0.355, 6);
    expect(leb8.noAprMultiplierVsSolo).toBeCloseTo(1.42, 6);

    const legacy16 = computeUarsSplit(16, { nodeShare: 0.15, voterShare: 0, pdaoShare: 0 });
    expect(legacy16.nodeOperatorPctOfGross).toBeCloseTo(0.575, 6);
    expect(legacy16.noAprMultiplierVsSolo).toBeCloseTo(1.15, 6);
  });
});

describe('rETH Protocol Route vs CoW Swap / DEX Route', () => {
  it('favors DEX when staking ETH while DEX trades at a discount vs 0.05% protocol fee', () => {
    const res = compareRethRoutes({
      direction: 'stake',
      inputAmount: 10,
      protocolRate: MAINNET_FALLBACK_SNAPSHOT.exchangeRate,
      dexSpreadPct: -0.2,
      grossValidatorAprPct: 3.5,
      uars: SATURN_1_UARS_DEFAULT,
      horizonMonths: 12,
    });
    expect(res.advantageRoute).toBe('dex');
    expect(res.dexOutput).toBeGreaterThan(res.protocolOutput);
    expect(res.projectedRateAtHorizon).toBeGreaterThan(MAINNET_FALLBACK_SNAPSHOT.exchangeRate);
  });

  it('favors Protocol Route when staking ETH while DEX trades at a +0.25% premium', () => {
    const res = compareRethRoutes({
      direction: 'stake',
      inputAmount: 10,
      protocolRate: MAINNET_FALLBACK_SNAPSHOT.exchangeRate,
      dexSpreadPct: 0.25,
      grossValidatorAprPct: 3.5,
      uars: SATURN_1_UARS_DEFAULT,
      horizonMonths: 12,
    });
    expect(res.advantageRoute).toBe('protocol');
    expect(res.protocolOutput).toBeGreaterThan(res.dexOutput);
  });

  it('favors Protocol burn over discounted DEX when unstaking rETH -> ETH', () => {
    const res = compareRethRoutes({
      direction: 'unstake',
      inputAmount: 10,
      protocolRate: MAINNET_FALLBACK_SNAPSHOT.exchangeRate,
      dexSpreadPct: -0.35,
      grossValidatorAprPct: 3.5,
      uars: SATURN_1_UARS_DEFAULT,
      horizonMonths: 12,
    });
    expect(res.advantageRoute).toBe('protocol');
    expect(res.protocolOutput).toBeCloseTo(10 * MAINNET_FALLBACK_SNAPSHOT.exchangeRate, 6);
  });
});

describe('Strategy simulation & downside stress testing', () => {
  it('allocates 16 ETH into 4 Saturn Megapools, 2 LEB8s, 0 Solo validators, and full rETH', () => {
    const rows = simulateAllStrategies({
      capitalEth: 16,
      grossValidatorAprPct: 3.5,
      uars: SATURN_1_UARS_DEFAULT,
      legacyLeb8CommissionPct: 14,
      offlineDaysPerYear: 0,
      optionalRplStakeEthValue: 0,
      rplPriceShockPct: 0,
    });
    const byId = Object.fromEntries(rows.map((r) => [r.id, r]));
    expect(byId.saturn_megapool.validatorsCount).toBe(4);
    expect(byId.saturn_megapool.idleEth).toBe(0);
    expect(byId.saturn_megapool.netAnnualEth).toBeCloseTo(16 * 0.035 * 1.35, 6);

    expect(byId.legacy_leb8.validatorsCount).toBe(2);
    expect(byId.solo_32.validatorsCount).toBe(0);
    expect(byId.solo_32.idleEth).toBe(16);
    expect(byId.hold_reth.netPortfolioAprPct).toBeCloseTo(3.5 * 0.86, 4);
  });

  it('reduces node yield monotonically under offline days and applies RPL shock transparently', () => {
    const base = simulateAllStrategies({
      capitalEth: 16,
      grossValidatorAprPct: 3.5,
      uars: SATURN_1_UARS_DEFAULT,
      legacyLeb8CommissionPct: 14,
      offlineDaysPerYear: 0,
      optionalRplStakeEthValue: 2,
      rplPriceShockPct: 0,
    })[0];

    const stressed = simulateAllStrategies({
      capitalEth: 16,
      grossValidatorAprPct: 3.5,
      uars: SATURN_1_UARS_DEFAULT,
      legacyLeb8CommissionPct: 14,
      offlineDaysPerYear: 10,
      optionalRplStakeEthValue: 2,
      rplPriceShockPct: -50,
    })[0];

    expect(stressed.netAnnualEth).toBeLessThan(base.netAnnualEth);
    expect(stressed.optionalRplShockEth).toBeCloseTo(-1.0, 6);
    expect(stressed.netAnnualEthAfterRplShock).toBeCloseTo(stressed.netAnnualEth - 1.0, 6);
  });
});

describe('Ethereum uint256 decoding & i18n integrity', () => {
  it('decodes exact 18-decimal RocketTokenRETH.getExchangeRate() hex payload', () => {
    // 1.177747248566530125 * 1e18 = 1177747248566530125n = 0x105832e1f200704d
    const decoded = decodeUint256Wad('0x000000000000000000000000000000000000000000000000105832e1f200704d');
    expect(decoded).toBeCloseTo(1.177747248566530125, 12);
  });

  it('rejects malformed hex inputs', () => {
    expect(() => decodeUint256Wad('not-hex')).toThrow();
  });

  it('has identical non-empty localization keys across EN, JA, and ZH', () => {
    const enKeys = Object.keys(COPY.en).sort();
    expect(Object.keys(COPY.ja).sort()).toEqual(enKeys);
    expect(Object.keys(COPY.zh).sort()).toEqual(enKeys);
    for (const lang of ['en', 'ja', 'zh'] as const) {
      for (const [, val] of Object.entries(COPY[lang])) {
        expect(val.trim().length).toBeGreaterThan(0);
      }
    }
  });
});

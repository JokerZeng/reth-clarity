import {
  ABI_SELECTORS,
  MAINNET_CONTRACTS,
  MAINNET_FALLBACK_SNAPSHOT,
  decodeUint256Wad,
} from './math';

export interface MainnetTelemetry {
  source: 'live-rpc' | 'snapshot';
  rpcUrl?: string;
  blockNumber: number;
  timestampIso: string;
  exchangeRate: number;
  totalSupplyReth: number;
  collateralRate: number;
  depositPoolEth: number;
}

export const DEFAULT_PUBLIC_RPCS = [
  'https://ethereum-rpc.publicnode.com',
  'https://eth.llamarpc.com',
  'https://1rpc.io/eth',
];

async function rpcCall(rpcUrl: string, method: string, params: unknown[], timeoutMs = 4500): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(rpcUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { result?: string; error?: { message: string } };
    if (data.error || typeof data.result !== 'string') {
      throw new Error(data.error?.message ?? 'Missing RPC result');
    }
    return data.result;
  } finally {
    clearTimeout(timer);
  }
}

export function getFallbackTelemetry(): MainnetTelemetry {
  return {
    source: 'snapshot',
    blockNumber: MAINNET_FALLBACK_SNAPSHOT.blockNumber,
    timestampIso: `${MAINNET_FALLBACK_SNAPSHOT.snapshotDate}T00:00:00Z`,
    exchangeRate: MAINNET_FALLBACK_SNAPSHOT.exchangeRate,
    totalSupplyReth: MAINNET_FALLBACK_SNAPSHOT.totalSupplyReth,
    collateralRate: MAINNET_FALLBACK_SNAPSHOT.collateralRate,
    depositPoolEth: MAINNET_FALLBACK_SNAPSHOT.depositPoolEth,
  };
}

/**
 * Fetches live read-only Rocket Pool mainnet state directly from public Ethereum JSON-RPC endpoints.
 * Zero wallet keys, zero signing, zero backend proxy. Gracefully falls back to verified mainnet snapshot.
 */
export async function fetchMainnetTelemetry(customRpc?: string): Promise<MainnetTelemetry> {
  const endpoints = customRpc?.trim()
    ? [customRpc.trim(), ...DEFAULT_PUBLIC_RPCS]
    : DEFAULT_PUBLIC_RPCS;

  for (const rpcUrl of endpoints) {
    try {
      const [blockHex, rateHex, supplyHex, collatHex, poolHex] = await Promise.all([
        rpcCall(rpcUrl, 'eth_blockNumber', []),
        rpcCall(rpcUrl, 'eth_call', [{ to: MAINNET_CONTRACTS.rocketTokenRETH, data: ABI_SELECTORS.getExchangeRate }, 'latest']),
        rpcCall(rpcUrl, 'eth_call', [{ to: MAINNET_CONTRACTS.rocketTokenRETH, data: ABI_SELECTORS.totalSupply }, 'latest']),
        rpcCall(rpcUrl, 'eth_call', [{ to: MAINNET_CONTRACTS.rocketTokenRETH, data: ABI_SELECTORS.getCollateralRate }, 'latest']),
        rpcCall(rpcUrl, 'eth_call', [{ to: MAINNET_CONTRACTS.rocketDepositPool, data: ABI_SELECTORS.getBalance }, 'latest']),
      ]);

      const exchangeRate = decodeUint256Wad(rateHex);
      if (exchangeRate < 1.0 || exchangeRate > 5.0) {
        throw new Error(`Unexpected rETH exchange rate: ${exchangeRate}`);
      }

      return {
        source: 'live-rpc',
        rpcUrl,
        blockNumber: parseInt(blockHex, 16),
        timestampIso: new Date().toISOString(),
        exchangeRate,
        totalSupplyReth: decodeUint256Wad(supplyHex),
        collateralRate: decodeUint256Wad(collatHex),
        depositPoolEth: decodeUint256Wad(poolHex),
      };
    } catch {
      // Try next public RPC endpoint
    }
  }

  return getFallbackTelemetry();
}

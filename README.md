# rETH Clarity

**Open-Source Trilingual (`EN` / `日本語` / `简体中文`) Rocket Pool rETH & Saturn 4-ETH Megapool Risk/Yield Simulator**

[![License: MIT](https://img.shields.io/badge/License-MIT-ff6e30.svg)](LICENSE)

- **Live Demo (GitHub Pages):** https://jokerzeng.github.io/reth-clarity/
- **License:** Code under **MIT** · Educational copy under **CC BY 4.0**
- **Architecture:** Static TypeScript + Vite + Vitest (`$0/year` hosting, zero backend, zero wallet signing, read-only public Ethereum JSON-RPC)

---

## Features

1. **Live Read-Only Ethereum Mainnet RPC (`src/rpc.ts`)**
   - Queries `RocketTokenRETH` (`0xae78736Cd615f374D3085123A210448E74Fc6393`) for `getExchangeRate()` (`0xe6aa216c`), `totalSupply()` (`0x18160ddd`), and `getCollateralRate()` (`0x852185fc`), plus `RocketDepositPool` (`0xDD3f50F8A6CafbE9b31a427582963f465E745AF8`) `getBalance()` (`0x12065fe0`).
   - Supports user-provided custom RPC URLs and falls back cleanly to a verified mainnet snapshot (Block `#26,627,706`, `1.177747 ETH/rETH`) if public RPCs are offline.
2. **Module A — Protocol Route vs. CoW Swap / DEX Explorer**
   - Compares direct Rocket Pool protocol minting (`0.05%` deposit fee, zero slippage) and burning against secondary-market DEX spreads (`-1.0%` to `+1.5%`) and projects non-rebasing rETH accrual over 6/12/36 months.
3. **Module B — Saturn 1 (4-ETH Megapool UARS) vs. LEB8 vs. Solo 32-ETH vs. rETH**
   - Models live Saturn 1 UARS revenue splits (`5%` node share / `9%` voter share / `0%` pDAO share → `16.875%` NO / `7.875%` RPL voter / `75.25%` rETH, `1.35×` solo ETH APR on the 4-ETH bond) alongside downside stress tests (validator offline days at `~1.5×` penalty heuristic + optional RPL/ETH price shock).
4. **Module C — Trilingual Risk Matrix & Official Links (`EN / JA / ZH`)**
   - Transparent, non-promotional risk disclosures linking directly to `docs.rocketpool.net`, `stake.rocketpool.net`, Hoodi testnet, and Etherscan contracts.

## Local Development & Testing

```bash
npm install
npm test        # Runs Vitest unit tests (Saturn UARS, route math, uint256 decoding, i18n integrity)
npm run build   # Strict TypeScript check + static production build into dist/
```

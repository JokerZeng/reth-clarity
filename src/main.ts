import './style.css';
import {
  MAINNET_CONTRACTS,
  SATURN_1_UARS_DEFAULT,
  compareRethRoutes,
  computeUarsSplit,
  simulateAllStrategies,
} from './math';
import { COPY, Lang } from './i18n';
import { MainnetTelemetry, fetchMainnetTelemetry, getFallbackTelemetry } from './rpc';

interface AppState {
  lang: Lang;
  telemetry: MainnetTelemetry;
  loadingRpc: boolean;
  customRpc: string;
  direction: 'stake' | 'unstake';
  inputAmount: number;
  horizonMonths: number;
  grossValidatorAprPct: number;
  dexSpreadPct: number;
  capitalEth: number;
  uarsNodePct: number;
  uarsVoterPct: number;
  uarsPdaoPct: number;
  offlineDaysPerYear: number;
  optionalRplStakeEth: number;
  rplPriceShockPct: number;
}

const state: AppState = {
  lang: 'en',
  telemetry: getFallbackTelemetry(),
  loadingRpc: true,
  customRpc: '',
  direction: 'stake',
  inputAmount: 10,
  horizonMonths: 12,
  grossValidatorAprPct: 3.5,
  dexSpreadPct: -0.15,
  capitalEth: 16,
  uarsNodePct: SATURN_1_UARS_DEFAULT.nodeShare * 100,
  uarsVoterPct: SATURN_1_UARS_DEFAULT.voterShare * 100,
  uarsPdaoPct: SATURN_1_UARS_DEFAULT.pdaoShare * 100,
  offlineDaysPerYear: 0,
  optionalRplStakeEth: 1.6,
  rplPriceShockPct: 0,
};

function fmt(n: number, digits = 4): string {
  return n.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function fmtSigned(n: number, digits = 4): string {
  const prefix = n > 0 ? '+' : '';
  return `${prefix}${fmt(n, digits)}`;
}

async function refreshRpc() {
  state.loadingRpc = true;
  render();
  state.telemetry = await fetchMainnetTelemetry(state.customRpc);
  state.loadingRpc = false;
  render();
}

function render() {
  const t = COPY[state.lang];
  const uars = {
    nodeShare: state.uarsNodePct / 100,
    voterShare: state.uarsVoterPct / 100,
    pdaoShare: state.uarsPdaoPct / 100,
  };

  const route = compareRethRoutes({
    direction: state.direction,
    inputAmount: state.inputAmount,
    protocolRate: state.telemetry.exchangeRate,
    dexSpreadPct: state.dexSpreadPct,
    grossValidatorAprPct: state.grossValidatorAprPct,
    uars,
    horizonMonths: state.horizonMonths,
  });

  const split = computeUarsSplit(4, uars);
  const strategies = simulateAllStrategies({
    capitalEth: state.capitalEth,
    grossValidatorAprPct: state.grossValidatorAprPct,
    uars,
    legacyLeb8CommissionPct: 14,
    offlineDaysPerYear: state.offlineDaysPerYear,
    optionalRplStakeEthValue: state.optionalRplStakeEth,
    rplPriceShockPct: state.rplPriceShockPct,
  });

  const outUnit = state.direction === 'stake' ? 'rETH' : 'ETH';
  const stratLabels: Record<string, { name: string; note: string }> = {
    saturn_megapool: { name: t.stratSaturn, note: t.stratSaturnNote },
    legacy_leb8: { name: t.stratLeb8, note: t.stratLeb8Note },
    solo_32: { name: t.stratSolo, note: t.stratSoloNote },
    hold_reth: { name: t.stratReth, note: t.stratRethNote },
  };

  const app = document.getElementById('app')!;
  app.innerHTML = `
    <div class="wrap">
      <header class="hero">
        <div class="hero-top">
          <span class="badge">🚀 ${t.badge}</span>
          <div class="lang-switch" role="group" aria-label="Language">
            <button class="lang-btn ${state.lang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
            <button class="lang-btn ${state.lang === 'ja' ? 'active' : ''}" data-lang="ja">日本語</button>
            <button class="lang-btn ${state.lang === 'zh' ? 'active' : ''}" data-lang="zh">简体中文</button>
          </div>
        </div>
        <h1>${t.title}</h1>
        <p class="subtitle">${t.subtitle}</p>
        <div class="rpc-bar">
          <div class="status-pill">
            <span class="dot ${state.telemetry.source === 'live-rpc' ? 'live' : 'snap'}"></span>
            <span>${
              state.loadingRpc
                ? 'Connecting Ethereum Mainnet RPC...'
                : state.telemetry.source === 'live-rpc'
                  ? `${t.statusLive} · Block #${state.telemetry.blockNumber.toLocaleString('en-US')}`
                  : t.statusSnapshot
            }</span>
          </div>
          <div class="rpc-controls">
            <input type="text" id="customRpc" value="${state.customRpc.replace(/"/g, '&quot;')}" placeholder="${t.customRpcPlaceholder}" style="width:240px;" />
            <button class="btn" id="refreshBtn">${t.refreshRpc}</button>
          </div>
        </div>
      </header>

      <section class="kpi-grid">
        <div class="kpi">
          <div class="kpi-k">${t.kpiRate}</div>
          <div class="kpi-v">${fmt(state.telemetry.exchangeRate, 6)}</div>
          <div class="kpi-s">1 rETH = ${fmt(state.telemetry.exchangeRate, 6)} ETH</div>
        </div>
        <div class="kpi">
          <div class="kpi-k">${t.kpiSupply}</div>
          <div class="kpi-v">${fmt(state.telemetry.totalSupplyReth, 0)}</div>
          <div class="kpi-s">rETH · RocketTokenRETH</div>
        </div>
        <div class="kpi">
          <div class="kpi-k">${t.kpiCollateral}</div>
          <div class="kpi-v">${fmt(state.telemetry.collateralRate * 100, 2)}%</div>
          <div class="kpi-s">getCollateralRate()</div>
        </div>
        <div class="kpi">
          <div class="kpi-k">${t.kpiPool}</div>
          <div class="kpi-v">${fmt(state.telemetry.depositPoolEth, 1)} ETH</div>
          <div class="kpi-s">RocketDepositPool</div>
        </div>
      </section>

      <!-- MODULE A -->
      <section class="section">
        <h2>${t.modATitle}</h2>
        <p class="section-sub">${t.modASub}</p>

        <div class="controls-grid">
          <div class="field">
            <label><span>Mode</span><strong>${state.direction === 'stake' ? 'ETH → rETH' : 'rETH → ETH'}</strong></label>
            <div class="seg">
              <button class="${state.direction === 'stake' ? 'active' : ''}" data-dir="stake">${t.dirStake}</button>
              <button class="${state.direction === 'unstake' ? 'active' : ''}" data-dir="unstake">${t.dirUnstake}</button>
            </div>
          </div>

          <div class="field">
            <label><span>${state.direction === 'stake' ? t.inputEth : t.inputReth}</span><strong>${fmt(state.inputAmount, 2)}</strong></label>
            <input type="range" id="inputAmount" min="0.1" max="100" step="0.1" value="${state.inputAmount}" />
          </div>

          <div class="field">
            <label><span>${t.horizonLabel}</span><strong>${state.horizonMonths} ${t.monthsUnit}</strong></label>
            <div class="seg">
              <button class="${state.horizonMonths === 6 ? 'active' : ''}" data-hor="6">6${t.monthsUnit}</button>
              <button class="${state.horizonMonths === 12 ? 'active' : ''}" data-hor="12">12${t.monthsUnit}</button>
              <button class="${state.horizonMonths === 36 ? 'active' : ''}" data-hor="36">36${t.monthsUnit}</button>
            </div>
          </div>

          <div class="field">
            <label><span>${t.dexSpreadLabel}</span><strong>${fmtSigned(state.dexSpreadPct, 2)}% (${fmtSigned(route.dexSpreadBps, 0)} bps)</strong></label>
            <input type="range" id="dexSpreadPct" min="-1.0" max="1.5" step="0.05" value="${state.dexSpreadPct}" />
            <div class="field-hint">${t.dexSpreadHint}</div>
          </div>
        </div>

        <div class="grid-2">
          <div class="route-card ${route.advantageRoute === 'protocol' ? 'winner' : ''}">
            <h3>${t.protocolRouteTitle} ${route.advantageRoute === 'protocol' ? `<span class="win-pill">${t.betterTag}</span>` : ''}</h3>
            <p class="route-note">${state.direction === 'stake' ? t.protocolRouteNoteStake : t.protocolRouteNoteUnstake}</p>
            <div class="kpi-k">${t.estOutput}</div>
            <div class="big-num">${fmt(route.protocolOutput, 5)} ${outUnit}</div>
            <div class="sub-num">${t.projectedValue}: ${fmt(route.projectedEthValueProtocol, 4)} ETH (rate → ${fmt(route.projectedRateAtHorizon, 5)})</div>
          </div>

          <div class="route-card ${route.advantageRoute === 'dex' ? 'winner' : ''}">
            <h3>${t.dexRouteTitle} ${route.advantageRoute === 'dex' ? `<span class="win-pill">${t.betterTag}</span>` : ''}</h3>
            <p class="route-note">${t.dexRouteNote}</p>
            <div class="kpi-k">${t.estOutput}</div>
            <div class="big-num">${fmt(route.dexOutput, 5)} ${outUnit}</div>
            <div class="sub-num">${t.projectedValue}: ${fmt(route.projectedEthValueDex, 4)} ETH (DEX rate: ${fmt(route.dexRate, 5)})</div>
          </div>
        </div>

        <div class="callout">
          <strong>ℹ️</strong> ${t.nonRebasingNote}
          <span style="font-family:var(--mono); margin-left:6px;">[Net rETH APR ≈ ${fmt(route.netRethApr * 100, 2)}% · Route Delta: ${fmt(route.deltaEthEquivalent, 5)} ETH]</span>
        </div>
      </section>

      <!-- MODULE B -->
      <section class="section">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;">
          <div>
            <h2>${t.modBTitle}</h2>
            <p class="section-sub">${t.modBSub}</p>
          </div>
          <button class="btn btn-ghost" id="resetSaturnBtn">${t.resetSaturnBtn}</button>
        </div>

        <div class="controls-grid">
          <div class="field">
            <label><span>${t.capitalLabel}</span><strong>${fmt(state.capitalEth, 0)} ETH</strong></label>
            <input type="range" id="capitalEth" min="4" max="128" step="4" value="${state.capitalEth}" />
          </div>
          <div class="field">
            <label><span>${t.grossAprLabel}</span><strong>${fmt(state.grossValidatorAprPct, 2)}%</strong></label>
            <input type="range" id="grossApr" min="1.5" max="8.0" step="0.1" value="${state.grossValidatorAprPct}" />
          </div>
          <div class="field">
            <label><span>${t.uarsNodeLabel}</span><strong>${fmt(state.uarsNodePct, 1)}%</strong></label>
            <input type="range" id="uarsNode" min="0" max="14" step="0.5" value="${state.uarsNodePct}" />
          </div>
          <div class="field">
            <label><span>${t.uarsVoterLabel}</span><strong>${fmt(state.uarsVoterPct, 1)}%</strong></label>
            <input type="range" id="uarsVoter" min="0" max="14" step="0.5" value="${state.uarsVoterPct}" />
          </div>
          <div class="field">
            <label><span>${t.offlineDaysLabel}</span><strong>${state.offlineDaysPerYear} d/yr</strong></label>
            <input type="range" id="offlineDays" min="0" max="30" step="1" value="${state.offlineDaysPerYear}" />
          </div>
          <div class="field">
            <label><span>${t.rplStakeLabel}</span><strong>${fmt(state.optionalRplStakeEth, 1)} ETH</strong></label>
            <input type="range" id="rplStake" min="0" max="16" step="0.4" value="${state.optionalRplStakeEth}" />
          </div>
          <div class="field">
            <label><span>${t.rplShockLabel}</span><strong>${fmtSigned(state.rplPriceShockPct, 0)}%</strong></label>
            <input type="range" id="rplShock" min="-60" max="100" step="5" value="${state.rplPriceShockPct}" />
          </div>
        </div>

        <div class="uars-box">
          <div class="uars-head">
            <span>${t.splitTitle}</span>
            <span style="font-family:var(--mono); color:var(--rp-amber);">NO Bond Multiplier: ${fmt(split.noAprMultiplierVsSolo, 2)}× Solo ETH APR</span>
          </div>
          <div class="stack-bar" aria-label="Saturn UARS Revenue Split">
            <div class="seg-no" style="width:${(split.nodeOperatorPctOfGross * 100).toFixed(2)}%"></div>
            <div class="seg-voter" style="width:${(split.voterPctOfGross * 100).toFixed(2)}%"></div>
            <div class="seg-pdao" style="width:${(split.pdaoPctOfGross * 100).toFixed(2)}%"></div>
            <div class="seg-reth" style="width:${(split.rethPctOfGross * 100).toFixed(2)}%"></div>
          </div>
          <div class="legend">
            <span class="leg-item"><i class="sw seg-no"></i>${t.splitNo}: <strong>${fmt(split.nodeOperatorPctOfGross * 100, 3)}%</strong></span>
            <span class="leg-item"><i class="sw seg-voter"></i>${t.splitVoter}: <strong>${fmt(split.voterPctOfGross * 100, 3)}%</strong></span>
            <span class="leg-item"><i class="sw seg-pdao"></i>${t.splitPdao}: <strong>${fmt(split.pdaoPctOfGross * 100, 3)}%</strong></span>
            <span class="leg-item"><i class="sw seg-reth"></i>${t.splitReth}: <strong>${fmt(split.rethPctOfGross * 100, 2)}%</strong></span>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${t.colStrategy}</th>
                <th>${t.colValidators}</th>
                <th>${t.colMultiplier}</th>
                <th>${t.colNetYield}</th>
                <th>${t.colPortfolioApr}</th>
                <th>${t.colAfterRplShock}</th>
              </tr>
            </thead>
            <tbody>
              ${strategies
                .map((s) => {
                  const info = stratLabels[s.id];
                  const activeDesc =
                    s.id === 'hold_reth'
                      ? `${fmt(s.activeBondedEth, 1)} ETH / 0`
                      : `${s.validatorsCount} val (${s.activeBondedEth} ETH) · idle ${s.idleEth} ETH`;
                  return `
                    <tr class="${s.id === 'saturn_megapool' ? 'hi-row' : ''}">
                      <td><strong>${info.name}</strong><span class="strat-note">${info.note}</span></td>
                      <td class="mono">${activeDesc}</td>
                      <td class="mono">${fmt(s.effectiveAprMultiplier, 2)}×</td>
                      <td class="mono ${s.netAnnualEth >= 0 ? 'pos' : 'neg'}">${fmtSigned(s.netAnnualEth, 4)} ETH</td>
                      <td class="mono">${fmt(s.netPortfolioAprPct, 2)}%</td>
                      <td class="mono ${s.netAnnualEthAfterRplShock >= 0 ? 'pos' : 'neg'}">${fmtSigned(s.netAnnualEthAfterRplShock, 4)} ETH</td>
                    </tr>
                  `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- MODULE C -->
      <section class="section">
        <h2>${t.modCTitle}</h2>
        <p class="section-sub">${t.modCSub}</p>
        <div class="grid-2">
          <div class="risk-card"><h3>${t.risk1Title}</h3><p>${t.risk1Body}</p></div>
          <div class="risk-card"><h3>${t.risk2Title}</h3><p>${t.risk2Body}</p></div>
          <div class="risk-card"><h3>${t.risk3Title}</h3><p>${t.risk3Body}</p></div>
          <div class="risk-card"><h3>${t.risk4Title}</h3><p>${t.risk4Body}</p></div>
        </div>

        <h3 style="margin:20px 0 6px; font-size:14px; color:var(--muted);">${t.linksTitle}</h3>
        <div class="links-grid">
          <a class="link-chip" href="https://docs.rocketpool.net/" target="_blank" rel="noopener">docs.rocketpool.net ↗</a>
          <a class="link-chip" href="https://stake.rocketpool.net/" target="_blank" rel="noopener">stake.rocketpool.net ↗</a>
          <a class="link-chip" href="https://testnet.rocketpool.net/" target="_blank" rel="noopener">Hoodi Testnet ↗</a>
          <a class="link-chip" href="https://etherscan.io/address/${MAINNET_CONTRACTS.rocketTokenRETH}" target="_blank" rel="noopener">RocketTokenRETH (${MAINNET_CONTRACTS.rocketTokenRETH.slice(0, 8)}…) ↗</a>
          <a class="link-chip" href="https://etherscan.io/address/${MAINNET_CONTRACTS.rocketStorage}" target="_blank" rel="noopener">RocketStorage (${MAINNET_CONTRACTS.rocketStorage.slice(0, 8)}…) ↗</a>
          <a class="link-chip" href="https://etherscan.io/address/${MAINNET_CONTRACTS.rocketDepositPool}" target="_blank" rel="noopener">RocketDepositPool (${MAINNET_CONTRACTS.rocketDepositPool.slice(0, 8)}…) ↗</a>
          <a class="link-chip" href="https://github.com/JokerZeng/reth-clarity" target="_blank" rel="noopener">Source on GitHub (MIT) ↗</a>
        </div>
      </section>

      <footer>${t.disclaimer}</footer>
    </div>
  `;

  // Wire controls cleanly
  app.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((b) => {
    b.onclick = () => {
      state.lang = b.dataset.lang as Lang;
      render();
    };
  });
  app.querySelectorAll<HTMLButtonElement>('[data-dir]').forEach((b) => {
    b.onclick = () => {
      state.direction = b.dataset.dir as 'stake' | 'unstake';
      render();
    };
  });
  app.querySelectorAll<HTMLButtonElement>('[data-hor]').forEach((b) => {
    b.onclick = () => {
      state.horizonMonths = Number(b.dataset.hor);
      render();
    };
  });

  const bindRange = (id: string, cb: (val: number) => void) => {
    const el = document.getElementById(id) as HTMLInputElement | null;
    if (el) el.oninput = () => { cb(Number(el.value)); render(); };
  };
  bindRange('inputAmount', (v) => (state.inputAmount = v));
  bindRange('dexSpreadPct', (v) => (state.dexSpreadPct = v));
  bindRange('capitalEth', (v) => (state.capitalEth = v));
  bindRange('grossApr', (v) => (state.grossValidatorAprPct = v));
  bindRange('uarsNode', (v) => (state.uarsNodePct = v));
  bindRange('uarsVoter', (v) => (state.uarsVoterPct = v));
  bindRange('offlineDays', (v) => (state.offlineDaysPerYear = v));
  bindRange('rplStake', (v) => (state.optionalRplStakeEth = v));
  bindRange('rplShock', (v) => (state.rplPriceShockPct = v));

  const customRpcEl = document.getElementById('customRpc') as HTMLInputElement | null;
  if (customRpcEl) customRpcEl.onchange = () => { state.customRpc = customRpcEl.value; };

  const refreshBtn = document.getElementById('refreshBtn');
  if (refreshBtn) refreshBtn.onclick = () => { void refreshRpc(); };

  const resetBtn = document.getElementById('resetSaturnBtn');
  if (resetBtn) {
    resetBtn.onclick = () => {
      state.uarsNodePct = SATURN_1_UARS_DEFAULT.nodeShare * 100;
      state.uarsVoterPct = SATURN_1_UARS_DEFAULT.voterShare * 100;
      state.uarsPdaoPct = SATURN_1_UARS_DEFAULT.pdaoShare * 100;
      state.offlineDaysPerYear = 0;
      state.rplPriceShockPct = 0;
      render();
    };
  }
}

render();
void refreshRpc();

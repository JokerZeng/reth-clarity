export type Lang = 'en' | 'ja' | 'zh';

export interface CopyBundle {
  badge: string;
  title: string;
  subtitle: string;
  statusLive: string;
  statusSnapshot: string;
  refreshRpc: string;
  customRpcPlaceholder: string;
  kpiRate: string;
  kpiSupply: string;
  kpiCollateral: string;
  kpiPool: string;
  modATitle: string;
  modASub: string;
  dirStake: string;
  dirUnstake: string;
  inputEth: string;
  inputReth: string;
  horizonLabel: string;
  monthsUnit: string;
  grossAprLabel: string;
  dexSpreadLabel: string;
  dexSpreadHint: string;
  protocolRouteTitle: string;
  protocolRouteNoteStake: string;
  protocolRouteNoteUnstake: string;
  dexRouteTitle: string;
  dexRouteNote: string;
  betterTag: string;
  estOutput: string;
  projectedValue: string;
  nonRebasingNote: string;
  modBTitle: string;
  modBSub: string;
  capitalLabel: string;
  uarsNodeLabel: string;
  uarsVoterLabel: string;
  uarsPdaoLabel: string;
  offlineDaysLabel: string;
  rplStakeLabel: string;
  rplShockLabel: string;
  resetSaturnBtn: string;
  splitTitle: string;
  splitNo: string;
  splitVoter: string;
  splitReth: string;
  splitPdao: string;
  colStrategy: string;
  colValidators: string;
  colMultiplier: string;
  colNetYield: string;
  colPortfolioApr: string;
  colAfterRplShock: string;
  stratSaturn: string;
  stratSaturnNote: string;
  stratLeb8: string;
  stratLeb8Note: string;
  stratSolo: string;
  stratSoloNote: string;
  stratReth: string;
  stratRethNote: string;
  modCTitle: string;
  modCSub: string;
  risk1Title: string;
  risk1Body: string;
  risk2Title: string;
  risk2Body: string;
  risk3Title: string;
  risk3Body: string;
  risk4Title: string;
  risk4Body: string;
  linksTitle: string;
  disclaimer: string;
}

export const COPY: Record<Lang, CopyBundle> = {
  en: {
    badge: 'OPEN SOURCE · SATURN 1 READY · READ-ONLY RPC',
    title: 'rETH Clarity',
    subtitle:
      'Trilingual (EN / JA / ZH) Rocket Pool rETH & Saturn 4-ETH Megapool Risk/Yield Simulator. Zero backend, zero wallet connection, verified against mainnet contracts.',
    statusLive: 'Live Ethereum Mainnet RPC',
    statusSnapshot: 'Verified Mainnet Snapshot (Block #26,627,706)',
    refreshRpc: 'Refresh Live RPC',
    customRpcPlaceholder: 'Optional custom Ethereum RPC URL...',
    kpiRate: 'Protocol rETH / ETH Rate',
    kpiSupply: 'Total rETH Supply',
    kpiCollateral: 'rETH Collateral Rate',
    kpiPool: 'Deposit Pool Balance',
    modATitle: 'Module A — rETH Protocol Route vs. CoW Swap / DEX Explorer',
    modASub:
      'Understand why rETH appreciates instead of rebasing, and compare direct protocol minting/burning against secondary-market DEX spreads.',
    dirStake: 'Stake (ETH → rETH)',
    dirUnstake: 'Unstake (rETH → ETH)',
    inputEth: 'ETH Amount',
    inputReth: 'rETH Amount',
    horizonLabel: 'Holding Horizon',
    monthsUnit: 'mo',
    grossAprLabel: 'Gross Validator APR (%)',
    dexSpreadLabel: 'Secondary DEX Spread vs. Protocol (%)',
    dexSpreadHint: 'Negative = DEX discount (cheaper to buy rETH on DEX); Positive = DEX premium.',
    protocolRouteTitle: 'Protocol Route (stake.rocketpool.net)',
    protocolRouteNoteStake: 'Direct contract mint at protocol rate minus 0.05% deposit fee · 0 slippage · requires deposit pool space.',
    protocolRouteNoteUnstake: 'Direct contract burn at exact protocol rate · 0% fee · requires ETH liquidity in deposit pool.',
    dexRouteTitle: 'CoW Swap / DEX Route (Mainnet)',
    dexRouteNote: 'Batch-auction DEX aggregator · MEV protected · always available regardless of deposit pool cap, subject to spread.',
    betterTag: 'BETTER OUTPUT',
    estOutput: 'Estimated Immediate Output',
    projectedValue: 'Projected ETH Value at Horizon',
    nonRebasingNote:
      'Non-rebasing mechanic: Your rETH token count stays constant while the protocol rETH/ETH rate climbs as staking rewards accrue.',
    modBTitle: 'Module B — Saturn 4-ETH Megapool (UARS) vs. LEB8 vs. Solo vs. rETH',
    modBSub:
      'Interactive Saturn 1 calculator with live UARS revenue split (5% node / 9% voter / 0% pDAO) and downside stress testing.',
    capitalLabel: 'Total ETH Capital',
    uarsNodeLabel: 'Saturn Node Share (%)',
    uarsVoterLabel: 'Saturn RPL Voter Share (%)',
    uarsPdaoLabel: 'Saturn pDAO Share (%)',
    offlineDaysLabel: 'Stress Test: Offline Days / Year',
    rplStakeLabel: 'Optional RPL Stake (ETH equiv.)',
    rplShockLabel: 'Stress Test: RPL/ETH Price Shock (%)',
    resetSaturnBtn: 'Reset Saturn 1 Defaults',
    splitTitle: '32-ETH Saturn Megapool Gross Validator Reward Split (4 ETH Bond + 28 ETH Borrowed)',
    splitNo: 'Node Operator',
    splitVoter: 'RPL Voters',
    splitReth: 'rETH Holders',
    splitPdao: 'pDAO',
    colStrategy: 'Strategy',
    colValidators: 'Active / Idle',
    colMultiplier: 'APR Factor',
    colNetYield: 'Net Annual ETH (After Downtime)',
    colPortfolioApr: 'Portfolio ETH APR',
    colAfterRplShock: 'Net ETH incl. RPL Price Shock',
    stratSaturn: 'Saturn 4-ETH Megapool',
    stratSaturnNote: 'No mandatory RPL bond required; optional RPL unlocks 9% voter share.',
    stratLeb8: 'Legacy LEB8 (8-ETH)',
    stratLeb8Note: 'Legacy pre-Saturn minipool; requires min 2.4 ETH RPL bond/minipool.',
    stratSolo: 'Solo 32-ETH Validator',
    stratSoloNote: 'Full 32 ETH required; 100% gross rewards, full hardware responsibility.',
    stratReth: 'Hold rETH (Liquid)',
    stratRethNote: 'From 0.01 ETH; zero hardware/downtime risk; net of UARS protocol fee.',
    modCTitle: 'Module C — Transparent Risk Matrix & Official Rocket Pool Resources',
    modCSub:
      'Educational, non-promotional breakdown of real risks before staking ETH or running a Rocket Pool node.',
    risk1Title: '1. Smart Contract & Upgrade Risk',
    risk1Body:
      'Protocol funds live in audited Ethereum smart contracts resolved via RocketStorage. Contract bugs or governance upgrades remain non-zero risks.',
    risk2Title: '2. oDAO & Exchange-Rate Integrity',
    risk2Body:
      'The rETH/ETH rate is reported by the Oracle DAO from Beacon Chain balances. Anyone can independently cross-check getExchangeRate() against network backing.',
    risk3Title: '3. DEX Spread & Unstake Liquidity',
    risk3Body:
      'Protocol unstaking requires ETH in the deposit pool. When empty, users exit via CoW Swap/DEX where secondary prices can temporarily trade at a discount.',
    risk4Title: '4. Node Downtime, Slashing & RPL Volatility',
    risk4Body:
      'Offline validators lose ~1.5x daily rewards (missed attestations + inactivity penalties). Misconfigured double-signing causes slashing. Staked RPL carries ETH-pair price risk.',
    linksTitle: 'Verified Official Links & Mainnet Contracts',
    disclaimer:
      'Independent open-source educational tool (MIT / CC BY 4.0). Not financial advice. Always verify parameters on docs.rocketpool.net and stake.rocketpool.net.',
  },
  ja: {
    badge: 'オープンソース · SATURN 1 対応 · 読み取り専用 RPC',
    title: 'rETH Clarity',
    subtitle:
      '英語・日本語・中国語対応の Rocket Pool rETH & Saturn 4-ETH Megapool リスク・利回りシミュレーター。バックエンド不要・ウォレット接続不要・メインネット契約検証済み。',
    statusLive: 'Ethereum メインネット RPC リアルタイム取得',
    statusSnapshot: '検証済みメインネット・スナップショット (Block #26,627,706)',
    refreshRpc: '最新 RPC を再取得',
    customRpcPlaceholder: '任意の Ethereum RPC URL（省略可）...',
    kpiRate: 'プロトコル rETH / ETH レート',
    kpiSupply: 'rETH 総供給量',
    kpiCollateral: 'rETH 担保率',
    kpiPool: 'デポジットプール残高',
    modATitle: 'モジュール A — プロトコル経由 vs. CoW Swap / DEX 比較',
    modASub:
      'rETH がリベースではなく交換レート上昇で報酬を蓄積する仕組みと、直接ミント/バーンと DEX スプレッドの違いを比較します。',
    dirStake: 'ステーク (ETH → rETH)',
    dirUnstake: 'アンステーク (rETH → ETH)',
    inputEth: 'ETH 数量',
    inputReth: 'rETH 数量',
    horizonLabel: '保有期間',
    monthsUnit: 'ヶ月',
    grossAprLabel: 'バリデータ総 APR (%)',
    dexSpreadLabel: 'DEX スプレッド（プロトコル比 %）',
    dexSpreadHint: 'マイナス＝DEX 割安（購入有利）／プラス＝DEX プレミアム。',
    protocolRouteTitle: 'プロトコル経由 (stake.rocketpool.net)',
    protocolRouteNoteStake: 'プロトコルレートで直接ミント（預入手数料 0.05%・スリッページ 0・プール枠が必要）。',
    protocolRouteNoteUnstake: 'プロトコルレートで直接バーン（手数料 0%・プールに ETH 流動性が必要）。',
    dexRouteTitle: 'CoW Swap / DEX 経由（メインネット）',
    dexRouteNote: 'バッチオークション型 DEX 集約・MEV 保護あり・プール上限に関係なく常時利用可能（市場スプレッドあり）。',
    betterTag: '受取額が有利',
    estOutput: '想定即時受取額',
    projectedValue: '保有期間後の想定 ETH 価値',
    nonRebasingNote:
      '非リベース設計：保有 rETH 枚数は変わらず、ステーキング報酬の蓄積に応じて rETH/ETH 交換レート自体が上昇します。',
    modBTitle: 'モジュール B — Saturn 4-ETH Megapool (UARS) vs. LEB8 vs. Solo vs. rETH',
    modBSub:
      'Saturn 1 の UARS 配分（ノード 5% / RPL 投票者 9% / pDAO 0%）とオフライン・価格変動ストレステストを比較。',
    capitalLabel: '運用 ETH 資金',
    uarsNodeLabel: 'Saturn ノード配分 (%)',
    uarsVoterLabel: 'Saturn RPL 投票者配分 (%)',
    uarsPdaoLabel: 'Saturn pDAO 配分 (%)',
    offlineDaysLabel: 'ストレステスト：年間オフライン日数',
    rplStakeLabel: '任意 RPL ステーク額（ETH 換算）',
    rplShockLabel: 'ストレステスト：RPL/ETH 価格変動 (%)',
    resetSaturnBtn: 'Saturn 1 既定値に戻す',
    splitTitle: '32-ETH Saturn Megapool 総報酬配分（自己ボンド 4 ETH + 借入 28 ETH）',
    splitNo: 'ノード運営者',
    splitVoter: 'RPL 投票者',
    splitReth: 'rETH 保有者',
    splitPdao: 'pDAO',
    colStrategy: '運用方式',
    colValidators: '稼働 / 遊休 ETH',
    colMultiplier: 'APR 倍率',
    colNetYield: '年間純 ETH（停止控除後）',
    colPortfolioApr: '全体 ETH APR',
    colAfterRplShock: 'RPL 価格変動込み純損益',
    stratSaturn: 'Saturn 4-ETH Megapool',
    stratSaturnNote: 'RPL 最低ボンド不要。任意 RPL ステークで 9% 投票者配分を獲得可能。',
    stratLeb8: '旧 LEB8 (8-ETH)',
    stratLeb8Note: 'Saturn 以前のミニプール。1 基あたり最低 2.4 ETH 相当の RPL 必須。',
    stratSolo: 'Solo 32-ETH バリデータ',
    stratSoloNote: '32 ETH 必須。総報酬 100% 獲得だがノード運用責任を全額負担。',
    stratReth: 'rETH 保有（リキッド）',
    stratRethNote: '0.01 ETH から可能。運用・停止リスクなし（UARS 手数料控除後）。',
    modCTitle: 'モジュール C — リスク整理と Rocket Pool 公式リンク',
    modCSub:
      '宣伝目的ではなく、ETH ステーキングやノード運用前に確認すべき主要リスクを透明に整理しています。',
    risk1Title: '1. スマートコントラクト・アップグレードリスク',
    risk1Body:
      '資金は監査済みコントラクト（RocketStorage 経由）で管理されますが、バグやガバナンス更新リスクはゼロではありません。',
    risk2Title: '2. oDAO と交換レート整合性',
    risk2Body:
      'rETH/ETH レートは Oracle DAO がビーコンチェーン残高から報告します。誰でも getExchangeRate() をオンチェーン検証可能です。',
    risk3Title: '3. DEX スプレッドと出金流動性',
    risk3Body:
      'プロトコル直接バーンにはデポジットプール残高が必要です。残高不足時は CoW Swap 等の市場価格（一時的ディスカウントの可能性）で売却します。',
    risk4Title: '4. オフライン罰則・スラッシング・RPL 変動',
    risk4Body:
      'ノード停止は日次報酬の約 1.5 倍相当の損失（機会損失＋罰則）を生みます。二重署名によるスラッシングや任意 RPL の価格下落にも注意が必要です。',
    linksTitle: '検証済み公式リンク・メインネットコントラクト',
    disclaimer:
      '独立系オープンソース教育ツール（MIT / CC BY 4.0）。投資助言ではありません。最新仕様は docs.rocketpool.net と stake.rocketpool.net で必ずご確認ください。',
  },
  zh: {
    badge: '开源透明 · 支持 SATURN 1 · 只读链上 RPC',
    title: 'rETH Clarity',
    subtitle:
      '英 / 日 / 中三语 Rocket Pool rETH 与 Saturn 4-ETH Megapool 风险收益模拟器。零后端、无需连钱包、对照以太坊主网合约校验。',
    statusLive: '以太坊主网 RPC 实时读取',
    statusSnapshot: '已验证主网快照 (Block #26,627,706)',
    refreshRpc: '刷新链上 RPC',
    customRpcPlaceholder: '可选自定义以太坊 RPC 地址...',
    kpiRate: '协议 rETH / ETH 汇率',
    kpiSupply: 'rETH 总供应量',
    kpiCollateral: 'rETH 抵押率',
    kpiPool: '存款池 ETH 余额',
    modATitle: '模块 A — 协议直铸/直赎 vs. CoW Swap / DEX 对比',
    modASub:
      '直观理解 rETH 为何通过汇率上涨（非 Rebase）累积收益，并对比协议官方路由与二级市场 DEX 价差。',
    dirStake: '质押 (ETH → rETH)',
    dirUnstake: '赎回 (rETH → ETH)',
    inputEth: '投入 ETH 数量',
    inputReth: '赎回 rETH 数量',
    horizonLabel: '持有周期',
    monthsUnit: '个月',
    grossAprLabel: '验证者毛年化 APR (%)',
    dexSpreadLabel: '二级市场 DEX 溢价 / 折价 (%)',
    dexSpreadHint: '负值＝DEX 折价（买 rETH 更便宜）；正值＝DEX 溢价。',
    protocolRouteTitle: '协议官方路由 (stake.rocketpool.net)',
    protocolRouteNoteStake: '按协议汇率直接铸造（扣除 0.05% 存款费 · 零滑点 · 需存款池有剩余额度）。',
    protocolRouteNoteUnstake: '按协议精确汇率直接销毁赎回（0% 手续费 · 需存款池有 ETH 流动性）。',
    dexRouteTitle: 'CoW Swap / DEX 聚合路由（主网）',
    dexRouteNote: '批量拍卖防 MEV 夹子攻击 · 不受存款池上限限制随时可用 · 受二级市场价差影响。',
    betterTag: '到手更优',
    estOutput: '预计即时到手数量',
    projectedValue: '周期结束预计 ETH 价值',
    nonRebasingNote:
      '非 Rebase 机制：你钱包里的 rETH 数量不会增加，随着质押收益累积，1 rETH 可兑换的协议 ETH 汇率会持续上升。',
    modBTitle: '模块 B — Saturn 4-ETH Megapool (UARS) vs. LEB8 vs. Solo vs. rETH',
    modBSub:
      '基于最新 Saturn 1 协议分成（节点 5% / RPL 投票者 9% / pDAO 0%），叠加宕机与价格压力测试。',
    capitalLabel: '总投入 ETH 资金',
    uarsNodeLabel: 'Saturn 节点分成 (%)',
    uarsVoterLabel: 'Saturn RPL 投票者分成 (%)',
    uarsPdaoLabel: 'Saturn pDAO 分成 (%)',
    offlineDaysLabel: '压力测试：全年离线天数',
    rplStakeLabel: '可选质押 RPL（折合 ETH）',
    rplShockLabel: '压力测试：RPL/ETH 价格冲击 (%)',
    resetSaturnBtn: '恢复 Saturn 1 默认值',
    splitTitle: '32-ETH Saturn Megapool 毛收益拆分（4 ETH 自有保证金 + 28 ETH 借入）',
    splitNo: '节点运营者 (NO)',
    splitVoter: 'RPL 投票者',
    splitReth: 'rETH 持有者',
    splitPdao: 'pDAO',
    colStrategy: '质押方案',
    colValidators: '启用 / 闲置 ETH',
    colMultiplier: 'APR 倍率',
    colNetYield: '扣宕机后年净 ETH',
    colPortfolioApr: '综合 ETH 年化',
    colAfterRplShock: '含 RPL 波动净结果',
    stratSaturn: 'Saturn 4-ETH Megapool',
    stratSaturnNote: '无需强制质押 RPL；可选质押 RPL 获取 9% 投票者分成。',
    stratLeb8: '旧版 LEB8 (8-ETH)',
    stratLeb8Note: 'Saturn 之前的旧迷你池，每节点需强制质押至少 2.4 ETH 等值 RPL。',
    stratSolo: 'Solo 32-ETH 独立节点',
    stratSoloNote: '需整 32 ETH 起步，独享 100% 收益但全额承担运维风险。',
    stratReth: '直接持有 rETH（流动质押）',
    stratRethNote: '0.01 ETH 起投，零硬件与个人宕机风险（已扣 UARS 协议抽成）。',
    modCTitle: '模块 C — 透明风险清单与 Rocket Pool 官方入口',
    modCSub:
      '非推广性质的中立风险拆解，帮助新用户在铸造 rETH 或搭建节点前看清真实边界。',
    risk1Title: '1. 智能合约与升级风险',
    risk1Body:
      '协议资产托管于经审计的以太坊合约（经 RocketStorage 注册解析），但仍存在潜在合约漏洞或治理升级风险。',
    risk2Title: '2. oDAO 与汇率一致性',
    risk2Body:
      'rETH/ETH 汇率由 Oracle DAO 根据信标链余额上报，任何人都可以直接调用 getExchangeRate() 独立核验。',
    risk3Title: '3. 二级市场价差与赎回流动性',
    risk3Body:
      '协议直赎依赖存款池中的 ETH 余额；当池内流动性不足时，需经 CoW Swap/DEX 卖出，可能面临短暂折价或滑点。',
    risk4Title: '4. 节点离线罚金、罚没与 RPL 波动',
    risk4Body:
      '验证者离线每天损失约 1.5 倍日收益（漏签奖励＋惩罚）；错误双签会触发 Slashing；可选质押的 RPL 存在对 ETH 的汇率波动风险。',
    linksTitle: '已核验官方入口与主网合约地址',
    disclaimer:
      '独立开源教育工具（MIT / CC BY 4.0），不构成任何投资建议。操作前请务必以 docs.rocketpool.net 与 stake.rocketpool.net 为准。',
  },
};

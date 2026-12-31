(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const p of l.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&n(p)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();const L=32,j=5e-4,O=1.5,S={rocketStorage:"0x1d8f8f00cfa6758d7bE78336684788Fb0ee0Fa46",rocketTokenRETH:"0xae78736Cd615f374D3085123A210448E74Fc6393",rocketDepositPool:"0xDD3f50F8A6CafbE9b31a427582963f465E745AF8",rocketTokenRPL:"0xD33526068D116cE69F19A9ee46F0bd304F21A51f",hoodiRocketStorage:"0x594Fb75D3dc2DFa0150Ad03F99F97817747dd4E1",hoodiRocketTokenRETH:"0x7322c24752f79c05FFD1E2a6FCB97020C1C264F1"},x={getExchangeRate:"0xe6aa216c",totalSupply:"0x18160ddd",getCollateralRate:"0x852185fc",getTotalCollateral:"0xd6eb5910",getBalance:"0x12065fe0"},v={blockNumber:26627706,snapshotDate:"2026-12-14",exchangeRate:1.1777472485665301,totalSupplyReth:300263.84,collateralRate:1,depositPoolEth:1420},m={nodeShare:.05,voterShare:.09,pdaoShare:0};function D(t,r){const a=Math.max(1e-4,Math.min(L,t)),n=L-a,s=a/L,l=n/L,p=w(r.nodeShare),d=w(r.voterShare),i=w(r.pdaoShare),h=Math.min(1,p+d+i),u=Math.max(0,1-h),k=s+p*l,o=d*l,E=i*l,g=u*l,b=k/s;return{bondEth:a,borrowedEth:n,nodeOperatorPctOfGross:k,voterPctOfGross:o,pdaoPctOfGross:E,rethPctOfGross:g,totalCommissionOnBorrowed:h,rethNetRetentionOfGross:u,noAprMultiplierVsSolo:b}}function q(t){const r=Math.max(0,t.inputAmount),a=Math.max(1e-4,t.protocolRate),n=a*(1+t.dexSpreadPct/100),s=t.dexSpreadPct*100,l=D(4,t.uars),p=Math.max(0,t.grossValidatorAprPct)/100*l.rethNetRetentionOfGross,d=Math.max(0,t.horizonMonths)/12,i=a*Math.pow(1+p,d);let h,u,k,o;t.direction==="stake"?(h=r*(1-j)/a,u=r/n,k=h*i,o=u*i):(h=r*a,u=r*n,k=h,o=u);const E=h-u,b=Math.abs(E)<1e-9?"tie":E>0?"protocol":"dex",R=Math.abs(E),H=t.direction==="stake"?R*a:R;return{direction:t.direction,inputAmount:r,protocolRate:a,dexRate:n,dexSpreadBps:s,protocolOutput:h,dexOutput:u,advantageRoute:b,deltaOutput:R,deltaEthEquivalent:H,projectedRateAtHorizon:i,projectedEthValueProtocol:k,projectedEthValueDex:o,netRethApr:p}}function W(t){const r=Math.max(0,t.capitalEth),a=Math.max(0,t.grossValidatorAprPct)/100,n=Math.max(0,Math.min(365,t.offlineDaysPerYear))/365,s=Math.max(0,t.optionalRplStakeEthValue)*(t.rplPriceShockPct/100),l=D(4,t.uars),p=D(8,{nodeShare:Math.max(0,Math.min(1,t.legacyLeb8CommissionPct/100)),voterShare:0,pdaoShare:0}),d=Math.floor(r/4),i=d*4,h=r-i,u=i*a*l.noAprMultiplierVsSolo,k=u*n*O,o=u-k,E=Math.floor(r/8),g=E*8,b=r-g,R=g*a*p.noAprMultiplierVsSolo,H=R*n*O,A=R-H,V=E*2.4*(t.rplPriceShockPct/100),U=Math.floor(r/32),M=U*32,z=r-M,B=M*a,F=B*n*O,C=B-F,G=a*l.rethNetRetentionOfGross,y=r*G,$=Y=>r>0?Y/r*100:0;return[{id:"saturn_megapool",bondPerValidator:4,validatorsCount:d,activeBondedEth:i,idleEth:h,effectiveAprMultiplier:l.noAprMultiplierVsSolo,grossAnnualEth:u,downtimePenaltyEth:k,netAnnualEth:o,netPortfolioAprPct:$(o),requiresMandatoryRplBond:!1,optionalRplShockEth:d>0?s:0,netAnnualEthAfterRplShock:o+(d>0?s:0)},{id:"legacy_leb8",bondPerValidator:8,validatorsCount:E,activeBondedEth:g,idleEth:b,effectiveAprMultiplier:p.noAprMultiplierVsSolo,grossAnnualEth:R,downtimePenaltyEth:H,netAnnualEth:A,netPortfolioAprPct:$(A),requiresMandatoryRplBond:!0,optionalRplShockEth:V,netAnnualEthAfterRplShock:A+V},{id:"solo_32",bondPerValidator:32,validatorsCount:U,activeBondedEth:M,idleEth:z,effectiveAprMultiplier:1,grossAnnualEth:B,downtimePenaltyEth:F,netAnnualEth:C,netPortfolioAprPct:$(C),requiresMandatoryRplBond:!1,optionalRplShockEth:0,netAnnualEthAfterRplShock:C},{id:"hold_reth",bondPerValidator:.01,validatorsCount:0,activeBondedEth:r,idleEth:0,effectiveAprMultiplier:l.rethNetRetentionOfGross,grossAnnualEth:y,downtimePenaltyEth:0,netAnnualEth:y,netPortfolioAprPct:$(y),requiresMandatoryRplBond:!1,optionalRplShockEth:0,netAnnualEthAfterRplShock:y}]}function N(t){const r=t.trim();if(!/^0x[0-9a-fA-F]+$/.test(r))throw new Error(`Invalid hex uint256: ${t}`);const a=BigInt(r),n=10n**18n,s=a/n,l=a%n;return Number(s)+Number(l)/1e18}function w(t){return Number.isFinite(t)?Math.max(0,Math.min(1,t)):0}const Z={en:{badge:"OPEN SOURCE · SATURN 1 READY · READ-ONLY RPC",title:"rETH Clarity",subtitle:"Trilingual (EN / JA / ZH) Rocket Pool rETH & Saturn 4-ETH Megapool Risk/Yield Simulator. Zero backend, zero wallet connection, verified against mainnet contracts.",statusLive:"Live Ethereum Mainnet RPC",statusSnapshot:"Verified Mainnet Snapshot (Block #26,627,706)",refreshRpc:"Refresh Live RPC",customRpcPlaceholder:"Optional custom Ethereum RPC URL...",kpiRate:"Protocol rETH / ETH Rate",kpiSupply:"Total rETH Supply",kpiCollateral:"rETH Collateral Rate",kpiPool:"Deposit Pool Balance",modATitle:"Module A — rETH Protocol Route vs. CoW Swap / DEX Explorer",modASub:"Understand why rETH appreciates instead of rebasing, and compare direct protocol minting/burning against secondary-market DEX spreads.",dirStake:"Stake (ETH → rETH)",dirUnstake:"Unstake (rETH → ETH)",inputEth:"ETH Amount",inputReth:"rETH Amount",horizonLabel:"Holding Horizon",monthsUnit:"mo",grossAprLabel:"Gross Validator APR (%)",dexSpreadLabel:"Secondary DEX Spread vs. Protocol (%)",dexSpreadHint:"Negative = DEX discount (cheaper to buy rETH on DEX); Positive = DEX premium.",protocolRouteTitle:"Protocol Route (stake.rocketpool.net)",protocolRouteNoteStake:"Direct contract mint at protocol rate minus 0.05% deposit fee · 0 slippage · requires deposit pool space.",protocolRouteNoteUnstake:"Direct contract burn at exact protocol rate · 0% fee · requires ETH liquidity in deposit pool.",dexRouteTitle:"CoW Swap / DEX Route (Mainnet)",dexRouteNote:"Batch-auction DEX aggregator · MEV protected · always available regardless of deposit pool cap, subject to spread.",betterTag:"BETTER OUTPUT",estOutput:"Estimated Immediate Output",projectedValue:"Projected ETH Value at Horizon",nonRebasingNote:"Non-rebasing mechanic: Your rETH token count stays constant while the protocol rETH/ETH rate climbs as staking rewards accrue.",modBTitle:"Module B — Saturn 4-ETH Megapool (UARS) vs. LEB8 vs. Solo vs. rETH",modBSub:"Interactive Saturn 1 calculator with live UARS revenue split (5% node / 9% voter / 0% pDAO) and downside stress testing.",capitalLabel:"Total ETH Capital",uarsNodeLabel:"Saturn Node Share (%)",uarsVoterLabel:"Saturn RPL Voter Share (%)",uarsPdaoLabel:"Saturn pDAO Share (%)",offlineDaysLabel:"Stress Test: Offline Days / Year",rplStakeLabel:"Optional RPL Stake (ETH equiv.)",rplShockLabel:"Stress Test: RPL/ETH Price Shock (%)",resetSaturnBtn:"Reset Saturn 1 Defaults",splitTitle:"32-ETH Saturn Megapool Gross Validator Reward Split (4 ETH Bond + 28 ETH Borrowed)",splitNo:"Node Operator",splitVoter:"RPL Voters",splitReth:"rETH Holders",splitPdao:"pDAO",colStrategy:"Strategy",colValidators:"Active / Idle",colMultiplier:"APR Factor",colNetYield:"Net Annual ETH (After Downtime)",colPortfolioApr:"Portfolio ETH APR",colAfterRplShock:"Net ETH incl. RPL Price Shock",stratSaturn:"Saturn 4-ETH Megapool",stratSaturnNote:"No mandatory RPL bond required; optional RPL unlocks 9% voter share.",stratLeb8:"Legacy LEB8 (8-ETH)",stratLeb8Note:"Legacy pre-Saturn minipool; requires min 2.4 ETH RPL bond/minipool.",stratSolo:"Solo 32-ETH Validator",stratSoloNote:"Full 32 ETH required; 100% gross rewards, full hardware responsibility.",stratReth:"Hold rETH (Liquid)",stratRethNote:"From 0.01 ETH; zero hardware/downtime risk; net of UARS protocol fee.",modCTitle:"Module C — Transparent Risk Matrix & Official Rocket Pool Resources",modCSub:"Educational, non-promotional breakdown of real risks before staking ETH or running a Rocket Pool node.",risk1Title:"1. Smart Contract & Upgrade Risk",risk1Body:"Protocol funds live in audited Ethereum smart contracts resolved via RocketStorage. Contract bugs or governance upgrades remain non-zero risks.",risk2Title:"2. oDAO & Exchange-Rate Integrity",risk2Body:"The rETH/ETH rate is reported by the Oracle DAO from Beacon Chain balances. Anyone can independently cross-check getExchangeRate() against network backing.",risk3Title:"3. DEX Spread & Unstake Liquidity",risk3Body:"Protocol unstaking requires ETH in the deposit pool. When empty, users exit via CoW Swap/DEX where secondary prices can temporarily trade at a discount.",risk4Title:"4. Node Downtime, Slashing & RPL Volatility",risk4Body:"Offline validators lose ~1.5x daily rewards (missed attestations + inactivity penalties). Misconfigured double-signing causes slashing. Staked RPL carries ETH-pair price risk.",linksTitle:"Verified Official Links & Mainnet Contracts",disclaimer:"Independent open-source educational tool (MIT / CC BY 4.0). Not financial advice. Always verify parameters on docs.rocketpool.net and stake.rocketpool.net."},ja:{badge:"オープンソース · SATURN 1 対応 · 読み取り専用 RPC",title:"rETH Clarity",subtitle:"英語・日本語・中国語対応の Rocket Pool rETH & Saturn 4-ETH Megapool リスク・利回りシミュレーター。バックエンド不要・ウォレット接続不要・メインネット契約検証済み。",statusLive:"Ethereum メインネット RPC リアルタイム取得",statusSnapshot:"検証済みメインネット・スナップショット (Block #26,627,706)",refreshRpc:"最新 RPC を再取得",customRpcPlaceholder:"任意の Ethereum RPC URL（省略可）...",kpiRate:"プロトコル rETH / ETH レート",kpiSupply:"rETH 総供給量",kpiCollateral:"rETH 担保率",kpiPool:"デポジットプール残高",modATitle:"モジュール A — プロトコル経由 vs. CoW Swap / DEX 比較",modASub:"rETH がリベースではなく交換レート上昇で報酬を蓄積する仕組みと、直接ミント/バーンと DEX スプレッドの違いを比較します。",dirStake:"ステーク (ETH → rETH)",dirUnstake:"アンステーク (rETH → ETH)",inputEth:"ETH 数量",inputReth:"rETH 数量",horizonLabel:"保有期間",monthsUnit:"ヶ月",grossAprLabel:"バリデータ総 APR (%)",dexSpreadLabel:"DEX スプレッド（プロトコル比 %）",dexSpreadHint:"マイナス＝DEX 割安（購入有利）／プラス＝DEX プレミアム。",protocolRouteTitle:"プロトコル経由 (stake.rocketpool.net)",protocolRouteNoteStake:"プロトコルレートで直接ミント（預入手数料 0.05%・スリッページ 0・プール枠が必要）。",protocolRouteNoteUnstake:"プロトコルレートで直接バーン（手数料 0%・プールに ETH 流動性が必要）。",dexRouteTitle:"CoW Swap / DEX 経由（メインネット）",dexRouteNote:"バッチオークション型 DEX 集約・MEV 保護あり・プール上限に関係なく常時利用可能（市場スプレッドあり）。",betterTag:"受取額が有利",estOutput:"想定即時受取額",projectedValue:"保有期間後の想定 ETH 価値",nonRebasingNote:"非リベース設計：保有 rETH 枚数は変わらず、ステーキング報酬の蓄積に応じて rETH/ETH 交換レート自体が上昇します。",modBTitle:"モジュール B — Saturn 4-ETH Megapool (UARS) vs. LEB8 vs. Solo vs. rETH",modBSub:"Saturn 1 の UARS 配分（ノード 5% / RPL 投票者 9% / pDAO 0%）とオフライン・価格変動ストレステストを比較。",capitalLabel:"運用 ETH 資金",uarsNodeLabel:"Saturn ノード配分 (%)",uarsVoterLabel:"Saturn RPL 投票者配分 (%)",uarsPdaoLabel:"Saturn pDAO 配分 (%)",offlineDaysLabel:"ストレステスト：年間オフライン日数",rplStakeLabel:"任意 RPL ステーク額（ETH 換算）",rplShockLabel:"ストレステスト：RPL/ETH 価格変動 (%)",resetSaturnBtn:"Saturn 1 既定値に戻す",splitTitle:"32-ETH Saturn Megapool 総報酬配分（自己ボンド 4 ETH + 借入 28 ETH）",splitNo:"ノード運営者",splitVoter:"RPL 投票者",splitReth:"rETH 保有者",splitPdao:"pDAO",colStrategy:"運用方式",colValidators:"稼働 / 遊休 ETH",colMultiplier:"APR 倍率",colNetYield:"年間純 ETH（停止控除後）",colPortfolioApr:"全体 ETH APR",colAfterRplShock:"RPL 価格変動込み純損益",stratSaturn:"Saturn 4-ETH Megapool",stratSaturnNote:"RPL 最低ボンド不要。任意 RPL ステークで 9% 投票者配分を獲得可能。",stratLeb8:"旧 LEB8 (8-ETH)",stratLeb8Note:"Saturn 以前のミニプール。1 基あたり最低 2.4 ETH 相当の RPL 必須。",stratSolo:"Solo 32-ETH バリデータ",stratSoloNote:"32 ETH 必須。総報酬 100% 獲得だがノード運用責任を全額負担。",stratReth:"rETH 保有（リキッド）",stratRethNote:"0.01 ETH から可能。運用・停止リスクなし（UARS 手数料控除後）。",modCTitle:"モジュール C — リスク整理と Rocket Pool 公式リンク",modCSub:"宣伝目的ではなく、ETH ステーキングやノード運用前に確認すべき主要リスクを透明に整理しています。",risk1Title:"1. スマートコントラクト・アップグレードリスク",risk1Body:"資金は監査済みコントラクト（RocketStorage 経由）で管理されますが、バグやガバナンス更新リスクはゼロではありません。",risk2Title:"2. oDAO と交換レート整合性",risk2Body:"rETH/ETH レートは Oracle DAO がビーコンチェーン残高から報告します。誰でも getExchangeRate() をオンチェーン検証可能です。",risk3Title:"3. DEX スプレッドと出金流動性",risk3Body:"プロトコル直接バーンにはデポジットプール残高が必要です。残高不足時は CoW Swap 等の市場価格（一時的ディスカウントの可能性）で売却します。",risk4Title:"4. オフライン罰則・スラッシング・RPL 変動",risk4Body:"ノード停止は日次報酬の約 1.5 倍相当の損失（機会損失＋罰則）を生みます。二重署名によるスラッシングや任意 RPL の価格下落にも注意が必要です。",linksTitle:"検証済み公式リンク・メインネットコントラクト",disclaimer:"独立系オープンソース教育ツール（MIT / CC BY 4.0）。投資助言ではありません。最新仕様は docs.rocketpool.net と stake.rocketpool.net で必ずご確認ください。"},zh:{badge:"开源透明 · 支持 SATURN 1 · 只读链上 RPC",title:"rETH Clarity",subtitle:"英 / 日 / 中三语 Rocket Pool rETH 与 Saturn 4-ETH Megapool 风险收益模拟器。零后端、无需连钱包、对照以太坊主网合约校验。",statusLive:"以太坊主网 RPC 实时读取",statusSnapshot:"已验证主网快照 (Block #26,627,706)",refreshRpc:"刷新链上 RPC",customRpcPlaceholder:"可选自定义以太坊 RPC 地址...",kpiRate:"协议 rETH / ETH 汇率",kpiSupply:"rETH 总供应量",kpiCollateral:"rETH 抵押率",kpiPool:"存款池 ETH 余额",modATitle:"模块 A — 协议直铸/直赎 vs. CoW Swap / DEX 对比",modASub:"直观理解 rETH 为何通过汇率上涨（非 Rebase）累积收益，并对比协议官方路由与二级市场 DEX 价差。",dirStake:"质押 (ETH → rETH)",dirUnstake:"赎回 (rETH → ETH)",inputEth:"投入 ETH 数量",inputReth:"赎回 rETH 数量",horizonLabel:"持有周期",monthsUnit:"个月",grossAprLabel:"验证者毛年化 APR (%)",dexSpreadLabel:"二级市场 DEX 溢价 / 折价 (%)",dexSpreadHint:"负值＝DEX 折价（买 rETH 更便宜）；正值＝DEX 溢价。",protocolRouteTitle:"协议官方路由 (stake.rocketpool.net)",protocolRouteNoteStake:"按协议汇率直接铸造（扣除 0.05% 存款费 · 零滑点 · 需存款池有剩余额度）。",protocolRouteNoteUnstake:"按协议精确汇率直接销毁赎回（0% 手续费 · 需存款池有 ETH 流动性）。",dexRouteTitle:"CoW Swap / DEX 聚合路由（主网）",dexRouteNote:"批量拍卖防 MEV 夹子攻击 · 不受存款池上限限制随时可用 · 受二级市场价差影响。",betterTag:"到手更优",estOutput:"预计即时到手数量",projectedValue:"周期结束预计 ETH 价值",nonRebasingNote:"非 Rebase 机制：你钱包里的 rETH 数量不会增加，随着质押收益累积，1 rETH 可兑换的协议 ETH 汇率会持续上升。",modBTitle:"模块 B — Saturn 4-ETH Megapool (UARS) vs. LEB8 vs. Solo vs. rETH",modBSub:"基于最新 Saturn 1 协议分成（节点 5% / RPL 投票者 9% / pDAO 0%），叠加宕机与价格压力测试。",capitalLabel:"总投入 ETH 资金",uarsNodeLabel:"Saturn 节点分成 (%)",uarsVoterLabel:"Saturn RPL 投票者分成 (%)",uarsPdaoLabel:"Saturn pDAO 分成 (%)",offlineDaysLabel:"压力测试：全年离线天数",rplStakeLabel:"可选质押 RPL（折合 ETH）",rplShockLabel:"压力测试：RPL/ETH 价格冲击 (%)",resetSaturnBtn:"恢复 Saturn 1 默认值",splitTitle:"32-ETH Saturn Megapool 毛收益拆分（4 ETH 自有保证金 + 28 ETH 借入）",splitNo:"节点运营者 (NO)",splitVoter:"RPL 投票者",splitReth:"rETH 持有者",splitPdao:"pDAO",colStrategy:"质押方案",colValidators:"启用 / 闲置 ETH",colMultiplier:"APR 倍率",colNetYield:"扣宕机后年净 ETH",colPortfolioApr:"综合 ETH 年化",colAfterRplShock:"含 RPL 波动净结果",stratSaturn:"Saturn 4-ETH Megapool",stratSaturnNote:"无需强制质押 RPL；可选质押 RPL 获取 9% 投票者分成。",stratLeb8:"旧版 LEB8 (8-ETH)",stratLeb8Note:"Saturn 之前的旧迷你池，每节点需强制质押至少 2.4 ETH 等值 RPL。",stratSolo:"Solo 32-ETH 独立节点",stratSoloNote:"需整 32 ETH 起步，独享 100% 收益但全额承担运维风险。",stratReth:"直接持有 rETH（流动质押）",stratRethNote:"0.01 ETH 起投，零硬件与个人宕机风险（已扣 UARS 协议抽成）。",modCTitle:"模块 C — 透明风险清单与 Rocket Pool 官方入口",modCSub:"非推广性质的中立风险拆解，帮助新用户在铸造 rETH 或搭建节点前看清真实边界。",risk1Title:"1. 智能合约与升级风险",risk1Body:"协议资产托管于经审计的以太坊合约（经 RocketStorage 注册解析），但仍存在潜在合约漏洞或治理升级风险。",risk2Title:"2. oDAO 与汇率一致性",risk2Body:"rETH/ETH 汇率由 Oracle DAO 根据信标链余额上报，任何人都可以直接调用 getExchangeRate() 独立核验。",risk3Title:"3. 二级市场价差与赎回流动性",risk3Body:"协议直赎依赖存款池中的 ETH 余额；当池内流动性不足时，需经 CoW Swap/DEX 卖出，可能面临短暂折价或滑点。",risk4Title:"4. 节点离线罚金、罚没与 RPL 波动",risk4Body:"验证者离线每天损失约 1.5 倍日收益（漏签奖励＋惩罚）；错误双签会触发 Slashing；可选质押的 RPL 存在对 ETH 的汇率波动风险。",linksTitle:"已核验官方入口与主网合约地址",disclaimer:"独立开源教育工具（MIT / CC BY 4.0），不构成任何投资建议。操作前请务必以 docs.rocketpool.net 与 stake.rocketpool.net 为准。"}},_=["https://ethereum-rpc.publicnode.com","https://eth.llamarpc.com","https://1rpc.io/eth"];async function f(t,r,a,n=4500){var p;const s=new AbortController,l=setTimeout(()=>s.abort(),n);try{const d=await fetch(t,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:r,params:a}),signal:s.signal});if(!d.ok)throw new Error(`HTTP ${d.status}`);const i=await d.json();if(i.error||typeof i.result!="string")throw new Error(((p=i.error)==null?void 0:p.message)??"Missing RPC result");return i.result}finally{clearTimeout(l)}}function I(){return{source:"snapshot",blockNumber:v.blockNumber,timestampIso:`${v.snapshotDate}T00:00:00Z`,exchangeRate:v.exchangeRate,totalSupplyReth:v.totalSupplyReth,collateralRate:v.collateralRate,depositPoolEth:v.depositPoolEth}}async function J(t){const r=t!=null&&t.trim()?[t.trim(),..._]:_;for(const a of r)try{const[n,s,l,p,d]=await Promise.all([f(a,"eth_blockNumber",[]),f(a,"eth_call",[{to:S.rocketTokenRETH,data:x.getExchangeRate},"latest"]),f(a,"eth_call",[{to:S.rocketTokenRETH,data:x.totalSupply},"latest"]),f(a,"eth_call",[{to:S.rocketTokenRETH,data:x.getCollateralRate},"latest"]),f(a,"eth_call",[{to:S.rocketDepositPool,data:x.getBalance},"latest"])]),i=N(s);if(i<1||i>5)throw new Error(`Unexpected rETH exchange rate: ${i}`);return{source:"live-rpc",rpcUrl:a,blockNumber:parseInt(n,16),timestampIso:new Date().toISOString(),exchangeRate:i,totalSupplyReth:N(l),collateralRate:N(p),depositPoolEth:N(d)}}catch{}return I()}const e={lang:"en",telemetry:I(),loadingRpc:!0,customRpc:"",direction:"stake",inputAmount:10,horizonMonths:12,grossValidatorAprPct:3.5,dexSpreadPct:-.15,capitalEth:16,uarsNodePct:m.nodeShare*100,uarsVoterPct:m.voterShare*100,uarsPdaoPct:m.pdaoShare*100,offlineDaysPerYear:0,optionalRplStakeEth:1.6,rplPriceShockPct:0};function c(t,r=4){return t.toLocaleString("en-US",{minimumFractionDigits:r,maximumFractionDigits:r})}function P(t,r=4){return`${t>0?"+":""}${c(t,r)}`}async function X(){e.loadingRpc=!0,T(),e.telemetry=await J(e.customRpc),e.loadingRpc=!1,T()}function T(){const t=Z[e.lang],r={nodeShare:e.uarsNodePct/100,voterShare:e.uarsVoterPct/100,pdaoShare:e.uarsPdaoPct/100},a=q({direction:e.direction,inputAmount:e.inputAmount,protocolRate:e.telemetry.exchangeRate,dexSpreadPct:e.dexSpreadPct,grossValidatorAprPct:e.grossValidatorAprPct,uars:r,horizonMonths:e.horizonMonths}),n=D(4,r),s=W({capitalEth:e.capitalEth,grossValidatorAprPct:e.grossValidatorAprPct,uars:r,legacyLeb8CommissionPct:14,offlineDaysPerYear:e.offlineDaysPerYear,optionalRplStakeEthValue:e.optionalRplStakeEth,rplPriceShockPct:e.rplPriceShockPct}),l=e.direction==="stake"?"rETH":"ETH",p={saturn_megapool:{name:t.stratSaturn,note:t.stratSaturnNote},legacy_leb8:{name:t.stratLeb8,note:t.stratLeb8Note},solo_32:{name:t.stratSolo,note:t.stratSoloNote},hold_reth:{name:t.stratReth,note:t.stratRethNote}},d=document.getElementById("app");d.innerHTML=`
    <div class="wrap">
      <header class="hero">
        <div class="hero-top">
          <span class="badge">🚀 ${t.badge}</span>
          <div class="lang-switch" role="group" aria-label="Language">
            <button class="lang-btn ${e.lang==="en"?"active":""}" data-lang="en">EN</button>
            <button class="lang-btn ${e.lang==="ja"?"active":""}" data-lang="ja">日本語</button>
            <button class="lang-btn ${e.lang==="zh"?"active":""}" data-lang="zh">简体中文</button>
          </div>
        </div>
        <h1>${t.title}</h1>
        <p class="subtitle">${t.subtitle}</p>
        <div class="rpc-bar">
          <div class="status-pill">
            <span class="dot ${e.telemetry.source==="live-rpc"?"live":"snap"}"></span>
            <span>${e.loadingRpc?"Connecting Ethereum Mainnet RPC...":e.telemetry.source==="live-rpc"?`${t.statusLive} · Block #${e.telemetry.blockNumber.toLocaleString("en-US")}`:t.statusSnapshot}</span>
          </div>
          <div class="rpc-controls">
            <input type="text" id="customRpc" value="${e.customRpc.replace(/"/g,"&quot;")}" placeholder="${t.customRpcPlaceholder}" style="width:240px;" />
            <button class="btn" id="refreshBtn">${t.refreshRpc}</button>
          </div>
        </div>
      </header>

      <section class="kpi-grid">
        <div class="kpi">
          <div class="kpi-k">${t.kpiRate}</div>
          <div class="kpi-v">${c(e.telemetry.exchangeRate,6)}</div>
          <div class="kpi-s">1 rETH = ${c(e.telemetry.exchangeRate,6)} ETH</div>
        </div>
        <div class="kpi">
          <div class="kpi-k">${t.kpiSupply}</div>
          <div class="kpi-v">${c(e.telemetry.totalSupplyReth,0)}</div>
          <div class="kpi-s">rETH · RocketTokenRETH</div>
        </div>
        <div class="kpi">
          <div class="kpi-k">${t.kpiCollateral}</div>
          <div class="kpi-v">${c(e.telemetry.collateralRate*100,2)}%</div>
          <div class="kpi-s">getCollateralRate()</div>
        </div>
        <div class="kpi">
          <div class="kpi-k">${t.kpiPool}</div>
          <div class="kpi-v">${c(e.telemetry.depositPoolEth,1)} ETH</div>
          <div class="kpi-s">RocketDepositPool</div>
        </div>
      </section>

      <!-- MODULE A -->
      <section class="section">
        <h2>${t.modATitle}</h2>
        <p class="section-sub">${t.modASub}</p>

        <div class="controls-grid">
          <div class="field">
            <label><span>Mode</span><strong>${e.direction==="stake"?"ETH → rETH":"rETH → ETH"}</strong></label>
            <div class="seg">
              <button class="${e.direction==="stake"?"active":""}" data-dir="stake">${t.dirStake}</button>
              <button class="${e.direction==="unstake"?"active":""}" data-dir="unstake">${t.dirUnstake}</button>
            </div>
          </div>

          <div class="field">
            <label><span>${e.direction==="stake"?t.inputEth:t.inputReth}</span><strong>${c(e.inputAmount,2)}</strong></label>
            <input type="range" id="inputAmount" min="0.1" max="100" step="0.1" value="${e.inputAmount}" />
          </div>

          <div class="field">
            <label><span>${t.horizonLabel}</span><strong>${e.horizonMonths} ${t.monthsUnit}</strong></label>
            <div class="seg">
              <button class="${e.horizonMonths===6?"active":""}" data-hor="6">6${t.monthsUnit}</button>
              <button class="${e.horizonMonths===12?"active":""}" data-hor="12">12${t.monthsUnit}</button>
              <button class="${e.horizonMonths===36?"active":""}" data-hor="36">36${t.monthsUnit}</button>
            </div>
          </div>

          <div class="field">
            <label><span>${t.dexSpreadLabel}</span><strong>${P(e.dexSpreadPct,2)}% (${P(a.dexSpreadBps,0)} bps)</strong></label>
            <input type="range" id="dexSpreadPct" min="-1.0" max="1.5" step="0.05" value="${e.dexSpreadPct}" />
            <div class="field-hint">${t.dexSpreadHint}</div>
          </div>
        </div>

        <div class="grid-2">
          <div class="route-card ${a.advantageRoute==="protocol"?"winner":""}">
            <h3>${t.protocolRouteTitle} ${a.advantageRoute==="protocol"?`<span class="win-pill">${t.betterTag}</span>`:""}</h3>
            <p class="route-note">${e.direction==="stake"?t.protocolRouteNoteStake:t.protocolRouteNoteUnstake}</p>
            <div class="kpi-k">${t.estOutput}</div>
            <div class="big-num">${c(a.protocolOutput,5)} ${l}</div>
            <div class="sub-num">${t.projectedValue}: ${c(a.projectedEthValueProtocol,4)} ETH (rate → ${c(a.projectedRateAtHorizon,5)})</div>
          </div>

          <div class="route-card ${a.advantageRoute==="dex"?"winner":""}">
            <h3>${t.dexRouteTitle} ${a.advantageRoute==="dex"?`<span class="win-pill">${t.betterTag}</span>`:""}</h3>
            <p class="route-note">${t.dexRouteNote}</p>
            <div class="kpi-k">${t.estOutput}</div>
            <div class="big-num">${c(a.dexOutput,5)} ${l}</div>
            <div class="sub-num">${t.projectedValue}: ${c(a.projectedEthValueDex,4)} ETH (DEX rate: ${c(a.dexRate,5)})</div>
          </div>
        </div>

        <div class="callout">
          <strong>ℹ️</strong> ${t.nonRebasingNote}
          <span style="font-family:var(--mono); margin-left:6px;">[Net rETH APR ≈ ${c(a.netRethApr*100,2)}% · Route Delta: ${c(a.deltaEthEquivalent,5)} ETH]</span>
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
            <label><span>${t.capitalLabel}</span><strong>${c(e.capitalEth,0)} ETH</strong></label>
            <input type="range" id="capitalEth" min="4" max="128" step="4" value="${e.capitalEth}" />
          </div>
          <div class="field">
            <label><span>${t.grossAprLabel}</span><strong>${c(e.grossValidatorAprPct,2)}%</strong></label>
            <input type="range" id="grossApr" min="1.5" max="8.0" step="0.1" value="${e.grossValidatorAprPct}" />
          </div>
          <div class="field">
            <label><span>${t.uarsNodeLabel}</span><strong>${c(e.uarsNodePct,1)}%</strong></label>
            <input type="range" id="uarsNode" min="0" max="14" step="0.5" value="${e.uarsNodePct}" />
          </div>
          <div class="field">
            <label><span>${t.uarsVoterLabel}</span><strong>${c(e.uarsVoterPct,1)}%</strong></label>
            <input type="range" id="uarsVoter" min="0" max="14" step="0.5" value="${e.uarsVoterPct}" />
          </div>
          <div class="field">
            <label><span>${t.offlineDaysLabel}</span><strong>${e.offlineDaysPerYear} d/yr</strong></label>
            <input type="range" id="offlineDays" min="0" max="30" step="1" value="${e.offlineDaysPerYear}" />
          </div>
          <div class="field">
            <label><span>${t.rplStakeLabel}</span><strong>${c(e.optionalRplStakeEth,1)} ETH</strong></label>
            <input type="range" id="rplStake" min="0" max="16" step="0.4" value="${e.optionalRplStakeEth}" />
          </div>
          <div class="field">
            <label><span>${t.rplShockLabel}</span><strong>${P(e.rplPriceShockPct,0)}%</strong></label>
            <input type="range" id="rplShock" min="-60" max="100" step="5" value="${e.rplPriceShockPct}" />
          </div>
        </div>

        <div class="uars-box">
          <div class="uars-head">
            <span>${t.splitTitle}</span>
            <span style="font-family:var(--mono); color:var(--rp-amber);">NO Bond Multiplier: ${c(n.noAprMultiplierVsSolo,2)}× Solo ETH APR</span>
          </div>
          <div class="stack-bar" aria-label="Saturn UARS Revenue Split">
            <div class="seg-no" style="width:${(n.nodeOperatorPctOfGross*100).toFixed(2)}%"></div>
            <div class="seg-voter" style="width:${(n.voterPctOfGross*100).toFixed(2)}%"></div>
            <div class="seg-pdao" style="width:${(n.pdaoPctOfGross*100).toFixed(2)}%"></div>
            <div class="seg-reth" style="width:${(n.rethPctOfGross*100).toFixed(2)}%"></div>
          </div>
          <div class="legend">
            <span class="leg-item"><i class="sw seg-no"></i>${t.splitNo}: <strong>${c(n.nodeOperatorPctOfGross*100,3)}%</strong></span>
            <span class="leg-item"><i class="sw seg-voter"></i>${t.splitVoter}: <strong>${c(n.voterPctOfGross*100,3)}%</strong></span>
            <span class="leg-item"><i class="sw seg-pdao"></i>${t.splitPdao}: <strong>${c(n.pdaoPctOfGross*100,3)}%</strong></span>
            <span class="leg-item"><i class="sw seg-reth"></i>${t.splitReth}: <strong>${c(n.rethPctOfGross*100,2)}%</strong></span>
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
              ${s.map(o=>{const E=p[o.id],g=o.id==="hold_reth"?`${c(o.activeBondedEth,1)} ETH / 0`:`${o.validatorsCount} val (${o.activeBondedEth} ETH) · idle ${o.idleEth} ETH`;return`
                    <tr class="${o.id==="saturn_megapool"?"hi-row":""}">
                      <td><strong>${E.name}</strong><span class="strat-note">${E.note}</span></td>
                      <td class="mono">${g}</td>
                      <td class="mono">${c(o.effectiveAprMultiplier,2)}×</td>
                      <td class="mono ${o.netAnnualEth>=0?"pos":"neg"}">${P(o.netAnnualEth,4)} ETH</td>
                      <td class="mono">${c(o.netPortfolioAprPct,2)}%</td>
                      <td class="mono ${o.netAnnualEthAfterRplShock>=0?"pos":"neg"}">${P(o.netAnnualEthAfterRplShock,4)} ETH</td>
                    </tr>
                  `}).join("")}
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
          <a class="link-chip" href="https://etherscan.io/address/${S.rocketTokenRETH}" target="_blank" rel="noopener">RocketTokenRETH (${S.rocketTokenRETH.slice(0,8)}…) ↗</a>
          <a class="link-chip" href="https://etherscan.io/address/${S.rocketStorage}" target="_blank" rel="noopener">RocketStorage (${S.rocketStorage.slice(0,8)}…) ↗</a>
          <a class="link-chip" href="https://etherscan.io/address/${S.rocketDepositPool}" target="_blank" rel="noopener">RocketDepositPool (${S.rocketDepositPool.slice(0,8)}…) ↗</a>
          <a class="link-chip" href="https://github.com/JokerZeng/reth-clarity" target="_blank" rel="noopener">Source on GitHub (MIT) ↗</a>
        </div>
      </section>

      <footer>${t.disclaimer}</footer>
    </div>
  `,d.querySelectorAll("[data-lang]").forEach(o=>{o.onclick=()=>{e.lang=o.dataset.lang,T()}}),d.querySelectorAll("[data-dir]").forEach(o=>{o.onclick=()=>{e.direction=o.dataset.dir,T()}}),d.querySelectorAll("[data-hor]").forEach(o=>{o.onclick=()=>{e.horizonMonths=Number(o.dataset.hor),T()}});const i=(o,E)=>{const g=document.getElementById(o);g&&(g.oninput=()=>{E(Number(g.value)),T()})};i("inputAmount",o=>e.inputAmount=o),i("dexSpreadPct",o=>e.dexSpreadPct=o),i("capitalEth",o=>e.capitalEth=o),i("grossApr",o=>e.grossValidatorAprPct=o),i("uarsNode",o=>e.uarsNodePct=o),i("uarsVoter",o=>e.uarsVoterPct=o),i("offlineDays",o=>e.offlineDaysPerYear=o),i("rplStake",o=>e.optionalRplStakeEth=o),i("rplShock",o=>e.rplPriceShockPct=o);const h=document.getElementById("customRpc");h&&(h.onchange=()=>{e.customRpc=h.value});const u=document.getElementById("refreshBtn");u&&(u.onclick=()=>{X()});const k=document.getElementById("resetSaturnBtn");k&&(k.onclick=()=>{e.uarsNodePct=m.nodeShare*100,e.uarsVoterPct=m.voterShare*100,e.uarsPdaoPct=m.pdaoShare*100,e.offlineDaysPerYear=0,e.rplPriceShockPct=0,T()})}T();X();

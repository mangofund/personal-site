// 机构指标：53 个指标（核实于 2026-12-01）
// 数据来源：~/workspace/research_notes/institutional-indicators-buy-sell-20261201-0954/report.md
// 逐项照搬报告；报告未给当前读数的项 reading 为 null，不编数。
// 读数随每日 08:30 机构指标简报更新，最新刷新 2026-12-02，非实时。
// 本文件只作静态数据，不联网。

export type IndicatorGroupCode =
  | 'sentiment'
  | 'breadth'
  | 'volatility'
  | 'credit'
  | 'liquidity'
  | 'positioning'
  | 'macro'
  | 'valuation'
  | 'conditions'
  | 'gold'

export interface InstitutionalIndicatorEntry {
  code: string
  groupCode: IndicatorGroupCode
  name: string
  signal: string
  trigger: string
  reading: string | null
  readingDate: string | null
  source: string
  sourceUrl: string | null
  sourceNote: string | null
  updateFreq: string
  noFreeSource: boolean
  detail: string | null
}

export const INSTITUTIONAL_INDICATOR_GROUPS: { code: IndicatorGroupCode; label: string }[] = [
  { code: 'sentiment', label: '情绪' },
  { code: 'breadth', label: '广度' },
  { code: 'volatility', label: '波动' },
  { code: 'credit', label: '信用' },
  { code: 'liquidity', label: '流动性' },
  { code: 'positioning', label: '仓位' },
  { code: 'macro', label: '宏观' },
  { code: 'valuation', label: '估值' },
  { code: 'conditions', label: '金融条件' },
  { code: 'gold', label: '黄金' }
]

export const REGIME_SUMMARY = '风险偏好但脆弱'
export const REGIME_NOTE =
  'VIX 19.26 回落但未到 15 以下、高收益利差约 3.6% 正常、2s10s 正斜率，风险偏好未破；但恐贪指数 35（恐惧）、美银调查现金仅 3.6%（逆向卖出信号亮着）、10 年实际利率 2.78% 处于 2003 年以来约 99 百分位、仅 35% 成分股高于 200 日线，基本面偏脆弱。'

export interface SnapshotReading {
  label: string
  value: string
  note: string
}

export const SNAPSHOT_READINGS: SnapshotReading[] = [
  { label: 'VIX', value: '19.26', note: '12月1日收盘' },
  { label: '高收益利差', value: '约 3.6%', note: '11月30日' },
  { label: '2s10s', value: '+19bp', note: '11月30日，正斜率' },
  { label: '10 年实际利率', value: '2.78%', note: '11月30日' },
  { label: '净流动性', value: '5.83 万亿美元', note: '11月25日' },
  { label: '美银调查现金', value: '3.6%', note: '11月，逆向卖出信号' },
  { label: '前瞻市盈率', value: '17.1 倍', note: '11月20日，FactSet' },
  { label: '前瞻 EPS', value: '约 420 美元', note: '11月20日，FactSet' },
  { label: 'CAPE', value: '约 39.4', note: '11月' },
  { label: 'NFCI', value: '−0.444', note: '截至11月20日当周' },
  { label: '初请 4 周均值', value: '196,000', note: '截至11月21日当周' },
  { label: '美元指数', value: '约 104.73', note: '12月1日' }
]

// 今日简报（2026-12-02 快照值，与机构指标空间一致）
export const BRIEFING_DATE = '2026-12-02'
export const BRIEFING_SIGNALS: string[] = [
  'VIX 19.26（12月1日收盘，−12.30%），回落至 15–25 正常区间下沿。',
  '高收益利差 3.60%（11月30日），收窄 8bp，仍在 350–600bp 谨慎区间。',
  '恐贪指数 35（恐惧），AAII 看跌 45.4% 高于看涨 37.1%，情绪偏弱。',
  '净流动性 5.83 万亿美元（11月25日），背景偏顺；美元指数 104.73。',
  '前瞻市盈率 17.1 倍（11月20日，FactSet），低于 10 年均值；CAPE 约 39.4。'
]
export const BRIEFING_TRIGGER =
  '下个触发：VIX 从下方穿过 25、HY 利差 20 天内走阔 100bp 以上、或标普跌破 200 日线，状态转风险规避。'
export const BRIEFING_COPY = `机构指标简报 · 2026年12月2日
状态：风险偏好但脆弱
- VIX 19.26（12月1日收盘，−12.30%），回落至 15–25 正常区间下沿。
- 高收益利差 3.60%（11月30日），收窄 8bp，仍在 350–600bp 谨慎区间。
- 恐贪指数 35（恐惧），AAII 看跌 45.4% 高于看涨 37.1%，情绪偏弱。
- 净流动性 5.83 万亿美元（11月25日），背景偏顺；美元指数 104.73。
- 前瞻市盈率 17.1 倍（11月20日，FactSet），低于 10 年均值；CAPE 约 39.4。
下个触发：VIX 从下方穿过 25、HY 利差 20 天内走阔 100bp 以上、或标普跌破 200 日线，状态转风险规避。`

// 四张图表（2026-12-01 快照值，与机构指标空间同一批数）
export interface ChartBar {
  label: string
  value: number
  display: string
}
export const VIX_VALUE = 19.26
export const VIX_BANDS: { label: string; min: number; max: number }[] = [
  { label: '<15 风险偏好', min: 0, max: 15 },
  { label: '15–25 正常', min: 15, max: 25 },
  { label: '25–35 压力', min: 25, max: 35 },
  { label: '≥35 危机', min: 35, max: 40 }
]
export const VALUATION_BARS: ChartBar[] = [
  { label: '前瞻市盈率（11月5日）', value: 17.7, display: '17.7 倍' },
  { label: '前瞻市盈率（11月13日）', value: 18.3, display: '18.3 倍' },
  { label: '10 年均值', value: 18.9, display: '约 18.9 倍' },
  { label: '5 年均值', value: 20.0, display: '约 20.0 倍' },
  { label: 'CAPE（11月）', value: 39.4, display: '约 39.4' }
]
export const BREADTH_SENTIMENT_BARS: ChartBar[] = [
  { label: '高于 200 日线', value: 35, display: '35%' },
  { label: '高于 50 日线', value: 38, display: '38%' },
  { label: 'AAII 看涨', value: 37.1, display: '37.1%' },
  { label: 'AAII 看跌', value: 45.4, display: '45.4%' },
  { label: '恐贪指数', value: 35, display: '35（恐惧）' }
]
export const LIQUIDITY_WATERFALL: { label: string; value: number; display: string; total: boolean }[] = [
  { label: '美联储资产 WALCL', value: 6.73, display: '6.73 万亿美元', total: false },
  { label: '财政部一般账户 TGA', value: -0.9, display: '−0.90 万亿美元', total: false },
  { label: '隔夜逆回购 RRP', value: -0.0, display: '约 −0.00 万亿美元（约 3 亿美元）', total: false },
  { label: '净流动性', value: 5.83, display: '5.83 万亿美元', total: true }
]

export const INSTITUTIONAL_INDICATOR_ENTRIES_CORE: InstitutionalIndicatorEntry[] = [
  {
    code: 'S1',
    groupCode: 'sentiment',
    name: 'CNN 恐贪指数',
    signal: '美股综合情绪 0–100，由 7 个市场输入合成（标普动量、新高新低、McClellan 成交量、5 日看跌看涨比、垃圾债利差、VIX、股债相对收益），量的是行为不是观点。',
    trigger: '0–25 极度恐惧 / 26–49 恐惧 / 50–74 贪婪 / 75–100 极度贪婪。逆向读法：低于 20–25 为分批买入区，高于 75 只减仓、不追涨，不做机械做空。',
    reading: '35（恐惧）',
    readingDate: '2026年12月1日',
    source: 'CNN Business 每日页面',
    sourceUrl: 'https://www.cnn.com/markets/fear-and-greed',
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: '极端恐惧曾与 2018、2020、2022、2025 年低点重合；贪婪可以持续数月，极端值出现后要等价格确认再动手。'
  },
  {
    code: 'S2',
    groupCode: 'sentiment',
    name: 'AAII 散户情绪调查',
    signal: '散户对未来 6 个月股市的看涨 / 中性 / 看跌占比，是纯表态情绪，不是真实仓位。',
    trigger: '历史均值 37.5% 看涨 / 31.0% 中性 / 31.5% 看跌。看跌高于 50% 或看涨低于 25% 为恐惧极端（逆向买入信号较强）；看涨高于 50% 或看跌低于 20% 为贪婪；多空差超过 ±30 为极端。',
    reading: '看涨 37.1% / 看跌 45.4%',
    readingDate: '截至2026年11月25日当周',
    source: 'AAII 官网每周结果（1987 年以来历史可查），FRED 也有看涨序列',
    sourceUrl: 'https://www.aaii.com/sentimentsurvey',
    sourceNote: null,
    updateFreq: '每周四 9:30 ET',
    noFreeSource: false,
    detail: '看跌极端（高于 50% 的看跌者，如 2009 年 3 月、2010 年 8 月、2022 年 9 月、2025 年 4 月）之后 6–12 个月回报通常高于平均；看涨极端的卖出信号较弱。'
  },
  {
    code: 'S3',
    groupCode: 'sentiment',
    name: 'NAAIM 风险暴露指数',
    signal: '主动管理人实际持有的股票仓位均值，−200（2 倍杠杆做空）至 +200（2 倍做多），100 为满仓，0 为空仓。',
    trigger: '高于 90–100 为基本满仓、没剩多少干火药（回调时逆向谨慎）；40–90 为正常区间、信号弱；低于 20–30 为高度防御 / 恐慌；低于 0 为净空。',
    reading: null,
    readingDate: null,
    source: 'NAAIM 官网',
    sourceUrl: null,
    sourceNote: '2026 年 8 月 1 日起当前值仅限订阅，公开页滞后 3 个月，无免费实时源',
    updateFreq: '每周（周三调查，多在周四发布）',
    noFreeSource: true,
    detail: '样本只有几十家公司，一家就能拉动指数。2026 年某周 −36 点暴跌后读数 29.03%，曾被解读为 V 形反弹概率上升。'
  },
  {
    code: 'S4',
    groupCode: 'sentiment',
    name: '美银全球基金经理调查：现金占比',
    signal: '机构仓位与“最拥挤交易”、增长与通胀预期，约 170–200 位管理人、约 4600–5250 亿美元资产。',
    trigger: '美银自己的现金规则：现金低于 4.0% 为逆向卖出信号（2011 年以来之后 4 周中位数 −1%，最差 −29%）；现金高于 5.0% 为逆向买入信号。股票净超配高于 +50% 也被视为极端。',
    reading: '3.6%',
    readingDate: '2026年11月',
    source: '完整报告仅限美银客户；现金占比等 headline 经新闻稿免费（路透、彭博、Axios 等）',
    sourceUrl: null,
    sourceNote: '无免费实时源看完整报告',
    updateFreq: '每月中旬（调查约每月 6–12 日）',
    noFreeSource: true,
    detail: '2026 年 11 月现金 3.6%（10 月 3.9%，8 月纪录低点 3.5%），卖出信号仍亮着；Hartnett 称“恐慌还不够”所以不买；Bull & Bear 指标 7.4，买入触发线在 2.0 以下。'
  },
  {
    code: 'S5',
    groupCode: 'sentiment',
    name: '看跌 / 看涨期权比',
    signal: '期权市场对保护的需求与对上涨的需求之比：看跌成交量 ÷ 看涨成交量。',
    trigger: '权益类：低于约 0.5 为大量买入看涨（贪婪）；高于约 1.0 为大量买入看跌（恐惧 / 投降）。看 10 日均值，不看单日。短期逆向信号（数日到数周）。',
    reading: '0.65（10日均）',
    readingDate: '截至2026年11月30日',
    source: 'Cboe 每日统计（免费）；StockCharts $CPC（全市场）、$CPCE（仅权益）',
    sourceUrl: null,
    sourceNote: 'Cboe 官网每日统计页',
    updateFreq: '每日',
    noFreeSource: false,
    detail: '2022 年以来受 0DTE 成交量与指数对冲流扭曲，优先看权益类与多日均值。'
  },
  {
    code: 'BR1',
    groupCode: 'breadth',
    name: '涨跌线（A/D 线）',
    signal: '每日（上涨家数 − 下跌家数）的累计值，参与度是否跟得上价格。',
    trigger: 'A/D 线与价格同创新高为健康上涨，继续持有；指数新高而 A/D 线背离走低或走平为广度背离，减仓 / 去风险。没有固定数字，看斜率与价格的对比。',
    reading: null,
    readingDate: null,
    source: '纽交所 / 纳斯达克数据，经 StockCharts、TradingView 等免费图表站',
    sourceUrl: null,
    sourceNote: null,
    updateFreq: '每日（盘中）',
    noFreeSource: false,
    detail: '小盘股的结构性漂移可能被误读为虚弱。'
  },
  {
    code: 'BR2',
    groupCode: 'breadth',
    name: '% 股票高于 200 日均线',
    signal: '指数成分股处于长期上升趋势的占比，0–100%，参与度水平。',
    trigger: '高于 60% 且上升为健康牛市；低于 40% 且下降为恶化；低于 20% 为洗盘到底部区域（逆向买入区）。指数上涨而该比例下降为背离。',
    reading: '35% 高于 200 日线 / 38% 高于 50 日线',
    readingDate: '2026年11月30日',
    source: 'StockCharts（$SPXA200R 等）、TradingView、免费广度看板',
    sourceUrl: null,
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: '2026 年 11 月 30 日某数据集读数 35% / 38%，被描述为“上涨变薄”。'
  },
  {
    code: 'BR3',
    groupCode: 'breadth',
    name: '新高 vs 新低（52 周）',
    signal: '领涨情况：创新高的股票 vs 创新低的股票。',
    trigger: '健康牛市：新高多、新低少。指数上涨而新低扩张为尖锐警告；新高 − 新低的 10 日均值转负为看空。',
    reading: null,
    readingDate: null,
    source: '纽交所 / 纳斯达克，经 StockCharts、华尔街日报、免费广度站',
    sourceUrl: null,
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: 'Hindenburg Omen 把“上升趋势中同时出现大量新高与新低”形式化为警告信号。'
  },
  {
    code: 'BR4',
    groupCode: 'breadth',
    name: 'McClellan 振荡器 / 加总指数',
    signal: '广度的动量：净上涨家数的 19 日 EMA 减 39 日 EMA（广度上的 MACD）；加总指数为其累计值。',
    trigger: '振荡器高于 0 为广度改善，低于 0 为恶化；极端值约 ±100 为超买超卖（短期反转区）；加总指数穿零为广度趋势大变。',
    reading: null,
    readingDate: null,
    source: 'StockCharts（$NYMO、$NYSI）、免费图表站',
    sourceUrl: null,
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: '洗盘后的推力信号（Zweig 广度推力、90% 上涨成交量日）是经典底部信号。'
  },
  {
    code: 'BR5',
    groupCode: 'breadth',
    name: '纽交所保证金债务',
    signal: '保证金账户借入证券的总金额（FINRA 4521 规则借方余额），强制卖出的燃料。',
    trigger: '没有水平触发线，看变化率与占比：债务增速远快于股市、占 GDP 4.45%（2026 年 10 月，99 百分位）；月度急剧收缩（如 2026 年 7 月 −850 亿美元，历史最大）为去杠杆 / 强制卖出进行中。',
    reading: '1.50 万亿美元（2026年6月，历史纪录）、1.45 万亿美元（2026年10月）',
    readingDate: '2026年10月',
    source: 'FINRA 保证金统计（免费），月末后约 3 周发布',
    sourceUrl: null,
    sourceNote: 'FINRA 官网保证金统计页',
    updateFreq: '每月',
    noFreeSource: false,
    detail: '债务美元水平会不断创纪录（2026 年 6 月 1.50 万亿美元，同比 +22–31%）；峰值与顶部重合，但不能用于择时入场。'
  },
  {
    code: 'V1',
    groupCode: 'volatility',
    name: 'VIX（恐慌指数）',
    signal: '标普 500 未来 30 天隐含波动率，由 SPX 期权算出，是前瞻性恐惧指标，本身不可直接投资。',
    trigger: '常用交易台分档：低于 15 低波动 / 风险偏好；15–20 正常；20–25 偏高（减半仓位 / 减动量）；高于 25–28 压力（停新动量、转防御）；高于 30–35 危机 / 去风险；高于 40 恐慌。低 VIX 本身不是卖出信号。',
    reading: '19.26',
    readingDate: '2026年12月1日收盘',
    source: 'Cboe 官网（免费 CSV）、FRED VIXCLS、Yahoo ^VIX',
    sourceUrl: 'https://fred.stlouisfed.org/series/VIXCLS',
    sourceNote: null,
    updateFreq: '实时 / 每日',
    noFreeSource: false,
    detail: 'VIX 飙升叠加信用利差走阔，才是风险规避的确认信号。'
  },
  {
    code: 'V2',
    groupCode: 'volatility',
    name: 'VIX 期限结构（升水 / 贴水）',
    signal: '各期限隐含波动率的形态：VIX9D（9 天）、VIX（30 天）、VIX3M、VIX6M 或 VIX 期货 M1–M8，反映市场预期压力何时到来。',
    trigger: '升水（VIX 小于 VIX3M，比率 VIX/VIX3M 小于 1.0，约 80–85% 的交易日）为平静、风险偏好；走平为脆弱。贴水（VIX/VIX3M 大于 1.00，或 VIX9D 大于 VIX）为近期急性恐慌，去风险 / 对冲。',
    reading: 'VIX/VIX3M 0.93（升水）',
    readingDate: '2026年12月1日',
    source: 'Cboe 免费（VIX9D / VIX / VIX3M / VIX6M）；CME VIX 期货结算价（免费延迟）',
    sourceUrl: null,
    sourceNote: 'Cboe 官网指数页',
    updateFreq: '每日 / 实时',
    noFreeSource: false,
    detail: '倒挂几乎总与催化剂同时出现（FOMC、地缘、财报）；贴水时交易商负 gamma / vanna 流会加速回撤。'
  },
  {
    code: 'V3',
    groupCode: 'volatility',
    name: 'MOVE 指数（债券波动率）',
    signal: '“债券的 VIX”：1 个月国债期权隐含波动率，按收益率曲线加权（2 年 20%、5 年 20%、10 年 40%、30 年 20%），单位为年化收益率波动的基点。',
    trigger: '低于 80 平静（套息 / 风险平价有效）；80–120 正常（2022 年后多数时间）；130 以上压力；150 以上危机。MOVE 与 HY 利差同时上升为利率驱动的危机，不只是股市恐慌。',
    reading: '约 90.55',
    readingDate: '2026年12月1日',
    source: 'ICE 授权，彭博终端',
    sourceUrl: null,
    sourceNote: '无免费实时源；部分可见 Yahoo ^MOVE（延迟 / 不完整），或用 FRED 国债收益率自建已实现波动代理',
    updateFreq: '每日（授权）',
    noFreeSource: true,
    detail: '2026 年 11 月 30 日约 94–101（正常，处于 20 年已实现波动代理的前约 23%）。MOVE/VIX 比率是早期融资压力预警。'
  },
  {
    code: 'V4',
    groupCode: 'volatility',
    name: 'VVIX（VIX 的 VIX）',
    signal: 'VIX 自身的隐含波动率，“恐惧的恐惧”，反映对 VIX 看涨期权 / 尾部对冲的需求。',
    trigger: '低于 85 平静；85–105 正常；高于 110 为机构对冲挤压（减风险约 50%）；高于 120 为脆弱、不新开动量仓位；高于 140 为压力。低 VIX + 高 VVIX 是关键警告（现货平静、跳升风险已被定价）。',
    reading: '89.93',
    readingDate: '2026年12月1日',
    source: 'Cboe（免费）、FRED 相关序列、Yahoo ^VVIX',
    sourceUrl: null,
    sourceNote: 'Cboe 官网指数页',
    updateFreq: '每日 / 实时',
    noFreeSource: false,
    detail: '回落到 110 以下常先于股市企稳。'
  }
]

export const INSTITUTIONAL_INDICATOR_ENTRIES_CREDIT: InstitutionalIndicatorEntry[] = [
  {
    code: 'C1',
    groupCode: 'credit',
    name: '高收益利差（HY OAS）',
    signal: '垃圾债相对国债的额外收益率（期权调整后），违约风险的定价；债券市场对股市的实时投票，通常领先股市。',
    trigger: '长期均值约 5.4%（1997 年以来）。低于 3% 为紧 / 自满（风险偏好但无缓冲）；3–5% 正常；5–8% 谨慎 / 压力，股票摇摆、去风险；高于 8% 为危机（2008 年约 20%，2020 年约 11%）。从周期低点走阔 150bp 而股市仍涨为经典警告；20 天内走阔 100bp 为压力升高。',
    reading: '约 3.60%',
    readingDate: '2026年11月30日',
    source: 'FRED BAMLH0A0HYM2（免费，每日）',
    sourceUrl: 'https://fred.stlouisfed.org/series/BAMLH0A0HYM2',
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: '2026 年 11 月下旬约 3.7%，此前单日跳升 24bp（99.5 百分位的大幅波动）。'
  },
  {
    code: 'C2',
    groupCode: 'credit',
    name: '投资级利差（IG OAS）',
    signal: 'BBB 及以上公司债的利差；BBB 级（约占投资级一半）是降级风险所在。',
    trigger: '均值约 1.3%。高于 2% 为压力；高于 3% 为危机。走势与高收益利差一致、幅度更小。关注 BBB–A 利差走阔带来的“堕落天使”风险。',
    reading: '0.96%',
    readingDate: '2026年11月30日',
    source: 'FRED BAMLC0A0CM；仅 BBB 级 BAMLC0A4CBBB（免费，每日）',
    sourceUrl: 'https://fred.stlouisfed.org/series/BAMLC0A0CM',
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: null
  },
  {
    code: 'C3',
    groupCode: 'credit',
    name: '2s10s 收益率曲线',
    signal: '10 年期减 2 年期国债收益率，反映增长与政策预期；倒挂意味着市场预期增长走弱、美联储将降息。',
    trigger: '低于 0（倒挂）为衰退风险，领先 6–24 个月，1955 年以来每次美国衰退前都倒挂过。真正的行动信号是倒挂后重新陡峭化——衰退通常在曲线解除倒挂、美联储降息后到来。2s10s 与 3m10y 同时倒挂为更强信号。',
    reading: '+19bp',
    readingDate: '2026年11月30日',
    source: 'FRED T10Y2Y（免费，每日）；财政部每日收益率曲线',
    sourceUrl: 'https://fred.stlouisfed.org/series/T10Y2Y',
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: '2026 年 11 月 30 日 +19–25bp，为正斜率。'
  },
  {
    code: 'C4',
    groupCode: 'credit',
    name: '3m10y 收益率曲线与纽约联储模型',
    signal: '美联储偏好的曲线；纽约联储把月均利差换算成未来 12 个月衰退概率。',
    trigger: '3m10y 倒挂则衰退概率急升。模型不是美联储的官方预测。',
    reading: '未来 12 个月衰退概率 12.4%',
    readingDate: '2027年10月（截至2026年10月数据）',
    source: 'FRED T10Y3M（免费，每日）；纽约联储“收益率曲线作为领先指标”每月文件（免费）',
    sourceUrl: 'https://fred.stlouisfed.org/series/T10Y3M',
    sourceNote: null,
    updateFreq: '利差每日；概率每月',
    noFreeSource: false,
    detail: '最新模型：2027 年 10 月衰退概率 12.4%（截至 2026 年 10 月数据），一年前对 2026 年 10 月的预测为 26.5%；2026 年 11 月下旬 10 年−3 个月利差 +0.55–0.67 个百分点，未倒挂。'
  },
  {
    code: 'C5',
    groupCode: 'credit',
    name: 'TED 利差（历史）',
    signal: '银行融资压力：3 个月 LIBOR 减 3 个月国库券利率。历史指标，现已停用。',
    trigger: '历史口径：高于 1% 为危机（2008 年 10 月 4.6%）；均值约 0.59%。现代替代：3 个月商业票据减国库券（高于 0.5% 为紧张）、SOFR 与联邦基金利率之差、FRA–OIS。',
    reading: '已停用',
    readingDate: 'FRED TEDRATE 2022年1月停更；LIBOR 2023年中结束',
    source: 'FRED TEDRATE（已停更）',
    sourceUrl: null,
    sourceNote: '无现行免费源',
    updateFreq: '—（历史）',
    noFreeSource: true,
    detail: '现代模板是 2019 年 9 月回购 spike：SOFR 高于 5%，联邦基金利率约 2.2%。'
  },
  {
    code: 'C6',
    groupCode: 'credit',
    name: 'CDX HY / CDX IG（5 年期 CDS 指数）',
    signal: '为高收益 / 投资级一篮子债券投保的合成信用违约互换成本，盘中比现券动得更快，是可交易的对冲工具。',
    trigger: 'CDX IG 约 50–65bp 为紧 / 正常；CDX HY 约 300–370bp 为紧 / 正常。快速走阔、HY 高于 500–600bp 为压力；IG 高于 100bp 为广泛压力。',
    reading: 'CDX IG 62–66bp、CDX HY 约 360–372bp',
    readingDate: '2026年11月',
    source: '标普全球 Markit / 彭博（仅授权）',
    sourceUrl: null,
    sourceNote: '无免费实时源；水平见高盛 / 摩根大通研究与新闻稿，带滞后',
    updateFreq: '每日（授权）',
    noFreeSource: true,
    detail: '2026 年 11 月 CDX IG 62–66bp（3 月以来最高）；现金 HY OAS 对大多数使用者来说“95% 够用且免费”。'
  },
  {
    code: 'C7',
    groupCode: 'credit',
    name: '实际收益率（10 年期 TIPS）',
    signal: '经通胀调整的无风险回报；股票的贴现率，也是黄金的机会成本（黄金不付息）。',
    trigger: '实际收益率上升为股票（尤其长久期成长股）去估值、黄金承压；下降则支撑两者。没有单一阈值，看方向与水平，相对 ERP（见估值组）一起读。',
    reading: '2.78%',
    readingDate: '2026年11月30日',
    source: 'FRED DFII10（免费，每日）；财政部每日实际收益率曲线',
    sourceUrl: 'https://fred.stlouisfed.org/series/DFII10',
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: '2026 年 11 月下旬 10 年实际收益率 2.73–2.79%，约 2003 年以来 99 百分位、比 1 年均值高约 1.5 个标准差，被引为对股票与黄金的双重逆风。'
  }
]

export const INSTITUTIONAL_INDICATOR_ENTRIES_LIQUIDITY: InstitutionalIndicatorEntry[] = [
  {
    code: 'L1',
    groupCode: 'liquidity',
    name: '美联储资产负债表（WALCL）',
    signal: '美联储总资产；QE 时扩张，QT 时缩表。',
    trigger: '没有水平触发线，看方向：扩张 / QE 为流动性顺风；QT 缩表为逆风。准备金低于 GDP 约 10% 为“稀缺”（2019 年回购危机时约 7–8%）。',
    reading: '6.73 万亿美元',
    readingDate: '2026年11月25日',
    source: 'FRED WALCL；美联储 H.4.1（免费）',
    sourceUrl: 'https://fred.stlouisfed.org/series/WALCL',
    sourceNote: null,
    updateFreq: '每周（周四 H.4.1）',
    noFreeSource: false,
    detail: null
  },
  {
    code: 'L2',
    groupCode: 'liquidity',
    name: '财政部一般账户（TGA）',
    signal: '财政部在美联储的支票账户；钱放在这里就流出了银行体系。',
    trigger: 'TGA 上升（缴税季、债务上限后重建）抽走流动性，为风险偏好逆风；TGA 下降则增加流动性，为顺风。',
    reading: '约 0.90 万亿美元',
    readingDate: '2026年11月25日',
    source: 'FRED WTREGEN（另有 WDTGAL）；美联储 H.4.1',
    sourceUrl: 'https://fred.stlouisfed.org/series/WTREGEN',
    sourceNote: null,
    updateFreq: '每周',
    noFreeSource: false,
    detail: '截至 2026 年 11 月 25 日的 30 天内 TGA 下降 980 亿美元，是当月净流动性扩张的主要驱动。'
  },
  {
    code: 'L3',
    groupCode: 'liquidity',
    name: '隔夜逆回购（ON RRP）使用量',
    signal: '货币基金隔夜存放在纽约联储的现金；超额流动性的缓冲垫。',
    trigger: '高位（如 2022 年 12 月峰值 2.55 万亿美元）为现金无处可去；下降为现金被国库券发行吸收。接近零则缓冲耗尽，进一步 QT 直接抽走银行准备金，系统对融资冲击更脆弱。',
    reading: '约 0.6 十亿美元',
    readingDate: '2026年12月1日',
    source: 'FRED RRPONTSYD（每日）；纽约联储操作页',
    sourceUrl: 'https://fred.stlouisfed.org/series/RRPONTSYD',
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: '2026 年 11 月约 0.3 十亿美元，基本耗尽。'
  },
  {
    code: 'L4',
    groupCode: 'liquidity',
    name: '净流动性（WALCL − TGA − RRP）',
    signal: '交易员的合成指标：美联储创造的、真正可供市场使用的货币。',
    trigger: '净流动性上升为风险资产的建设性背景；下降为逆风。只定背景，不择时下个月。',
    reading: '5.83 万亿美元',
    readingDate: '2026年11月25日',
    source: '由上述三项免费 FRED 序列计算；免费看板（如 Acid Capitalist、USDataBox）',
    sourceUrl: null,
    sourceNote: '计算值，非官方发布',
    updateFreq: '每周',
    noFreeSource: false,
    detail: '2026 年 11 月 25 日 5.83 万亿美元，30 天增加 840 亿美元。注意：与标普 500 的长期相关性约 0.83（2008 年以来），但周度变化与同周 / 下周回报的相关性约 0 至 −0.04。'
  },
  {
    code: 'L5',
    groupCode: 'liquidity',
    name: 'SOFR（有担保隔夜融资利率）',
    signal: 'LIBOR 之后的无风险隔夜利率；融资压力指标。',
    trigger: 'SOFR 冲破联邦基金目标区间上沿（尤其月末 / 季末），或 SOFR − IORB 利差走阔，为融资紧张，去风险 / 预期美联储出手疏通。',
    reading: '4.03%',
    readingDate: '2026年11月30日',
    source: 'FRED SOFR（另有 SOFR30DAYAVG）；纽约联储（免费）',
    sourceUrl: 'https://fred.stlouisfed.org/series/SOFR',
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: null
  },
  {
    code: 'L6',
    groupCode: 'liquidity',
    name: '美元指数（DXY）',
    signal: '美元对一篮子主要货币（欧元权重高）；美联储广义指数为贸易加权。',
    trigger: '美元上升为全球条件收紧、美国出口商盈利承压、大宗商品 / 黄金 / 新兴市场承压；与利差走阔叠加时为风险规避特征。美元下跌则相反。没有固定水平，看趋势与百分位。',
    reading: '约 104.73',
    readingDate: '2026年12月1日',
    source: 'ICE / 各行情站（DXY，免费延迟）；FRED DTWEXBGS（广义，免费每日，H.10 每周）',
    sourceUrl: null,
    sourceNote: '各行情站免费延迟报价',
    updateFreq: '每日',
    noFreeSource: false,
    detail: '2026 年 9 月约 99，11 月中 103.30 为 19 个月高点，11 月下旬约 104；广义指数 124，处于 2006 年以来 96 百分位。'
  }
]

export const INSTITUTIONAL_INDICATOR_ENTRIES_POSITIONING: InstitutionalIndicatorEntry[] = [
  {
    code: 'P1',
    groupCode: 'positioning',
    name: 'CFTC 持仓报告（COT）：标普 500、黄金、原油、国债',
    signal: '各类交易者的净仓位（多头 − 空头）：杠杆基金（约等于对冲基金 / CTA）、资产管理人（养老金 / 共同基金）、商业套保者、商品的管理资金。',
    trigger: '按百分位 / COT 指数（0–100，相对自身 52 周 / 3 年区间）读，不看绝对水平：0 为一年内最看空，100 为最看多。极端为逆向 / 拥挤信号；周度快速变化（如标普单周 +16.8 万张）比水平更重要。',
    reading: '标普杠杆基金净空 −232,437 张（COT 指数 100）；10 年期杠杆基金净空 −2,566,916 张（指数 0）；黄金管理资金净多 +101,411 张（指数 21–36）；WTI 管理资金 +11,914 张',
    readingDate: '2026年11月24日持仓',
    source: 'CFTC COT（cftc.gov，免费；Legacy + 金融期货交易者 + 分项）',
    sourceUrl: 'https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm',
    sourceNote: null,
    updateFreq: '每周（周二持仓，周五 15:30 ET 发布）',
    noFreeSource: false,
    detail: '有 3 天滞后；国债杠杆空头多为基差交易对冲，不是单纯看空，别直接照字面读。'
  },
  {
    code: 'P2',
    groupCode: 'positioning',
    name: 'ETF 资金流（SPY、QQQ、HYG、GLD）',
    signal: '钱实际去了哪里：申购 / 赎回即需求。HYG 流出为信用风险规避；GLD 流向为黄金需求。',
    trigger: 'SPY / QQQ 持续流入为风险偏好确认；抛售中 SPY / QQQ 大额赎回为投降或去杠杆；HYG 单日 / 单周赎回超过约 2% 资产规模且 OAS 走阔为信用压力；GLD 赎回而金价下跌为动量清盘。看 4 周趋势相对资产规模占比，单日是噪音。',
    reading: 'SPY +69 亿、QQQ +54 亿、HYG +4.3 亿、GLD −7.6 亿美元',
    readingDate: '截至2026年11月27日当周',
    source: 'ETF.com 每周资金流（免费）；ETFIQ 每日（免费）；发行人每日份额数据（免费）；详细 EPFR / Lipper 数据付费',
    sourceUrl: null,
    sourceNote: 'ETF.com 每周资金流',
    updateFreq: '每日（发行人）/ 每周（ETF.com）',
    noFreeSource: false,
    detail: '截至 2026 年 11 月 20 日当周：美国 ETF 总计 +570 亿美元，但 QQQ、SPY、GLD、HYG 均净流出，是轮动而非一致的风险偏好。'
  },
  {
    code: 'P3',
    groupCode: 'positioning',
    name: '股票基金资金流（共同基金 + ETF）',
    signal: '散户 / 机构的基金需求；共同基金流出与 ETF 流入的分化。',
    trigger: '美国股票连续 3 周以上流出 + 债券流入为防御轮动；创纪录单周流出（如 2026 年 9 月 −212 亿美元，6 个月最大）为自由裁量去风险。',
    reading: '美国股票基金 −54.6 亿美元（连续第 3 周），共同基金 −236.6 亿美元，ETF +182.0 亿美元',
    readingDate: '截至2026年9月2日当周',
    source: 'ICI（免费，每周）；Lipper / EPFR headline 见新闻（详细付费）；美银资金流笔记见新闻',
    sourceUrl: null,
    sourceNote: 'ICI 每周资金流',
    updateFreq: '每周',
    noFreeSource: false,
    detail: null
  },
  {
    code: 'P4',
    groupCode: 'positioning',
    name: '股票回购',
    signal: '美股最大的单一买家；静默期会撤掉这个买盘。',
    trigger: '回购授权 / 执行上升为支撑；静默期关闭（如 2026 年 9 月仅 13.4% 的标普 500 成分股按数量、19.7% 按权重处于开放窗口，一周前为 95.6%）为边际买家缺失，波动加大、盘面走弱。',
    reading: '新回购计划 80.6 亿美元',
    readingDate: '2026年9月当周',
    source: '标普道琼斯指数回购报告（免费摘要）；公司公告；详细窗口日历（Birinyi 等）付费',
    sourceUrl: null,
    sourceNote: '标普道琼斯指数官网',
    updateFreq: '季度公告；窗口数据每周',
    noFreeSource: false,
    detail: '新回购计划 80.6 亿美元（2026 年 9 月当周）是对冲窗口关闭的远期抵消。'
  },
  {
    code: 'P5',
    groupCode: 'positioning',
    name: '内幕买卖',
    signal: '高管 / 董事买卖自家股票；买入的信号强于卖出（卖出原因很多）。',
    trigger: '买入 / 卖出比：长期均值约 0.39–0.46；低于 0.32 为大量卖出；卖出 : 买入高于 11–12 倍历史上预示未来 6 个月平均 −5.9%。抛售后集中内幕买入（比率升至约 0.54–0.56，2026 年 11 月，2025 年 5 月以来最高）为逆向买入信号。',
    reading: '买入 / 卖出比约 0.54–0.56',
    readingDate: '2026年11月',
    source: 'SEC EDGAR Form 4（免费，实时申报）；汇总比率（Vickers / Washington Service）付费',
    sourceUrl: null,
    sourceNote: 'SEC EDGAR Form 4',
    updateFreq: '每日申报；汇总每周 / 每月',
    noFreeSource: false,
    detail: '2026 年 1 月约 5 股卖出对 1 股买入；单只公司的内幕买入信号远强于指数层面的卖出。注意各家比率口径不一（买入÷卖出 vs 卖出÷买入），0.32 / 0.39 / 0.46 这组数字不能跨供应商直接比较。'
  }
]

export const INSTITUTIONAL_INDICATOR_ENTRIES_MACRO: InstitutionalIndicatorEntry[] = [
  {
    code: 'M1',
    groupCode: 'macro',
    name: 'CPI（消费者价格指数）',
    signal: '消费通胀，决定美联储路径；过去 5 年对市场影响最大的单一数据。核心 / 超级核心（剔除住房的服务业）看底层压力。',
    trigger: '市场对“超预期 vs 共识”反应，不是水平本身：高于预期则收益率上行、股票（尤其成长股）下跌；低于预期则相反。核心同比与美联储 2% 目标比较（目标按 PCE 计，CPI 通常高 0.3–0.5 个百分点）。',
    reading: 'CPI 同比 +3.7%，核心 +2.6–3.0%',
    readingDate: '2026年10月',
    source: 'BLS CPI（免费）；FRED CPIAUCSL、CPILFESL',
    sourceUrl: 'https://fred.stlouisfed.org/series/CPIAUCSL',
    sourceNote: null,
    updateFreq: '每月（约 10–15 日，8:30 ET）',
    noFreeSource: false,
    detail: '住房占指数约三分之一，滞后租金约 12 个月。'
  },
  {
    code: 'M2',
    groupCode: 'macro',
    name: 'PPI（生产者价格指数）',
    signal: '生产者 / 批发通胀，传入 PCE。',
    trigger: '高于预期为利润率 / 美联储加息压力；低于预期为缓解。主要是 CPI / PCE 的前瞻，对市场的影响小于 CPI。',
    reading: null,
    readingDate: null,
    source: 'BLS PPI（免费）；FRED PPIFIS 等',
    sourceUrl: null,
    sourceNote: 'BLS 官网',
    updateFreq: '每月（约月中）',
    noFreeSource: false,
    detail: null
  },
  {
    code: 'M3',
    groupCode: 'macro',
    name: '非农就业 + 失业率',
    signal: '新增就业人数；家庭失业率。',
    trigger: '盈亏平衡就业增长约 5–10 万 / 月。就业强劲 + 工资火热为“好消息是坏消息”（推迟降息 / 促使加息）；就业疲软 + 失业率上升为衰退恐惧。看修正值（±10 万以上）与失业率的变化速度——萨姆规则：3 个月失业率均值较 12 个月低点上升 0.50 个百分点为衰退信号。',
    reading: '新增 +16.5 万，失业率 4.1%',
    readingDate: '2026年10月',
    source: 'BLS 就业形势报告（免费）；FRED PAYEMS、UNRATE',
    sourceUrl: 'https://fred.stlouisfed.org/series/PAYEMS',
    sourceNote: null,
    updateFreq: '每月（首个周五 8:30 ET）',
    noFreeSource: false,
    detail: '萨姆规则 2026 年 10 月为 0.00，触发线 0.50。'
  },
  {
    code: 'M4',
    groupCode: 'macro',
    name: '初请失业金人数',
    signal: '新增失业保险申请，最快的劳动力信号，领先失业率。',
    trigger: '4 周均值：低于 20 万非常强劲；20–25 万健康；25–30 万警告（尤其呈上升趋势）；持续高于 30 万为衰退恐惧（战后 11 次衰退中有 11 次提前出现，领先 3–4 个月）。4 周均值从低点上升 10%，或持续上升 5 万，为早期警告。',
    reading: '4 周均值 196,000',
    readingDate: '截至2026年11月21日当周',
    source: '劳工部 ETA（免费）；FRED ICSA、IC4WSA（4 周均值）、CCSA（续请）',
    sourceUrl: 'https://fred.stlouisfed.org/series/IC4WSA',
    sourceNote: null,
    updateFreq: '每周四 8:30 ET',
    noFreeSource: false,
    detail: '周度数据噪音大（节假日 / 天气 / 罢工）。'
  },
  {
    code: 'M5',
    groupCode: 'macro',
    name: 'ISM 制造业 / 服务业 PMI',
    signal: '采购经理调查：新订单、生产、就业、价格。',
    trigger: '50 为扩张 / 收缩分界；制造业低于 48 持续 3 个月，二战后每次衰退前都出现过（2015–16 年有假阳性）；PMI 持续高于 47.5 一般意味着整体经济扩张。最受关注的是新订单与支付价格（高于 70 为通胀压力）。',
    reading: '制造业 55.4',
    readingDate: '2026年11月',
    source: 'ISM（ismworld.org）headline 经新闻稿免费；完整分项 / 历史部分授权',
    sourceUrl: null,
    sourceNote: 'ISM 官网新闻稿',
    updateFreq: '每月（制造业首个工作日，服务业第 3 日，10:00 ET）',
    noFreeSource: false,
    detail: '制造业仅占 GDP 约 10%，可以连续多年低于 50 而无衰退（2022–24 年）。'
  },
  {
    code: 'M6',
    groupCode: 'macro',
    name: '零售销售（控制组）',
    signal: '消费支出（约占 GDP 68%）；控制组直接计入 GDP。',
    trigger: '名义销售强劲 + 控制组强劲为消费有韧性，支撑股票但可能推迟降息；大幅不及预期 / 控制组为负为需求破裂，减持周期股。',
    reading: null,
    readingDate: null,
    source: '人口普查局（免费）；FRED RSAFS、RSXFS',
    sourceUrl: null,
    sourceNote: '人口普查局官网',
    updateFreq: '每月（约月中，8:30 ET）',
    noFreeSource: false,
    detail: '名义值，未剔除通胀；修正幅度大。'
  },
  {
    code: 'M7',
    groupCode: 'macro',
    name: '亚特兰大联储 GDPNow',
    signal: '当季实际 GDP 增速的实时预测，每次重要数据发布后更新。',
    trigger: '没有固定触发线，与趋势增速（约 1.8–2.0%）和共识比较：远高于趋势 + 通胀火热为鹰派美联储风险；向 0 / 负值下滑为衰退风险，转防御。',
    reading: '约 3.1%',
    readingDate: '2026年12月1日',
    source: '亚特兰大联储 GDPNow（免费）',
    sourceUrl: 'https://www.atlantafed.org/cqer/research/gdpnow',
    sourceNote: null,
    updateFreq: '每次重要数据发布后（季度内每周多次）',
    noFreeSource: false,
    detail: '2026 年三季度实际 +4.3% 年化（修正后）。'
  },
  {
    code: 'M8',
    groupCode: 'macro',
    name: '盈利修正广度',
    signal: '上调 vs 下调前瞻 EPS 的分析师占比：（上调数 − 下调数）÷ 总修正数；前瞻性盈利动量。',
    trigger: '正向广度上升为盈利顺风，支撑持有 / 逢低买入；广度转负且扩散到各行业为下调周期，去估值。',
    reading: 'Q3 2026：84% 超 EPS 预期（5 年均值 78%），混合增速 31.4%',
    readingDate: '2026年第三季度',
    source: 'FactSet Earnings Insight（免费每周 PDF 摘要）；高盛 US Weekly Kickstart（客户 / 新闻）；完整共识数据付费',
    sourceUrl: null,
    sourceNote: 'FactSet 每周 Earnings Insight 摘要',
    updateFreq: '每周（FactSet）',
    noFreeSource: false,
    detail: '高盛 FY2 EPS 修正广度 2025 年 7 月跳升至 2022 年以来最高（标普 +15%，信息技术 +38%）；Q4 2026 正面 vs 负面指引 43 vs 32。'
  }
]

export const INSTITUTIONAL_INDICATOR_ENTRIES_VALUATION: InstitutionalIndicatorEntry[] = [
  {
    code: 'E1',
    groupCode: 'valuation',
    name: '标普 500 前瞻 12 个月市盈率 + 前瞻 EPS',
    signal: '价格 ÷ 未来 12 个月共识 EPS，市场为明年盈利付的价格。',
    trigger: '与自身历史比，不看绝对值：5 年均值约 20.0 倍，10 年均值约 18.7–19.1 倍。高于 22 倍为拉伸（2025 年峰值）；低于 17–18 倍为低于 10 年均值、相对便宜。前瞻 EPS 上升而市盈率下降为去估值（风险溢价上升），本身不是买入机会。',
    reading: '前瞻市盈率 17.1 倍（11月20日）；前瞻 EPS 约 420 美元',
    readingDate: '2026年11月20日',
    source: 'FactSet Earnings Insight（免费每周 PDF：headline 市盈率、前瞻 EPS、增速）；标普道琼斯指数（免费摘要）；完整共识数据付费',
    sourceUrl: null,
    sourceNote: 'FactSet 每周 Earnings Insight 摘要',
    updateFreq: '每周（FactSet 周五）',
    noFreeSource: false,
    detail: '2026 年 2 月 21.5 倍；2026 年 11 月 5 日 17.7 倍为 3 年多最低。'
  },
  {
    code: 'E2',
    groupCode: 'valuation',
    name: '席勒 CAPE',
    signal: '实际价格 ÷ 10 年平均实际盈利，平滑周期；最好的长期（10 年）回报预测指标。',
    trigger: '长期均值约 17.4，中位数 16.6。高于 30 为非常昂贵（96 百分位）；高于 35–40 为互联网泡沫 / 2021 年水平，预期未来 10 年实际回报低 / 为负，要求更高的安全边际。择时工具很弱：可以在 30 以上停留数年。',
    reading: '约 39.4',
    readingDate: '2026年11月',
    source: '耶鲁大学席勒数据集 / multpl.com（免费，每月）',
    sourceUrl: null,
    sourceNote: 'multpl.com 免费月度数据',
    updateFreq: '每月',
    noFreeSource: false,
    detail: '2026 年 10 月 40.66；11 月约 33–37（取决于价格）。估值是弱短期择时工具、较好的长期回报估计器，别把 10 年信号当 6 个月卖出信号。'
  },
  {
    code: 'E3',
    groupCode: 'valuation',
    name: '股权风险溢价（ERP）',
    signal: '前瞻盈利收益率（1 ÷ 前瞻市盈率）减 10 年期国债收益率，持有股票相对国债的额外回报。Damodaran 隐含 ERP 为更完整的版本。',
    trigger: 'ERP 小于等于 0% 为股票定价收益低于国债，历史上是重估警告（2025 年 10 月：前瞻市盈率 22.8 倍、10 年期 5.0% 时为 −0.6%）。ERP 上升（市盈率下降 / 收益率下降）为补偿改善，更值得买。',
    reading: '约 0.9 个百分点',
    readingDate: '2026年11月',
    source: '由 FactSet 市盈率 + FRED DGS10 计算；Damodaran（NYU Stern，免费每月）',
    sourceUrl: null,
    sourceNote: '计算值；Damodaran 每月免费发布',
    updateFreq: '每日（计算）/ 每月（Damodaran）',
    noFreeSource: false,
    detail: '2026 年 11 月 ERP 约 0.4–1.0 个百分点（盈利收益率 5.5–5.9% 减 10 年期约 4.9–5.05%）；历史均值简单收益率口径约 3–4%，总回报口径约 5–6%。别把简单盈利收益率 ERP 与 Damodaran 的增长调整隐含 ERP 混淆。'
  },
  {
    code: 'E4',
    groupCode: 'valuation',
    name: '巴菲特指标（总市值 / GDP）',
    signal: '市场规模与经济规模之比。',
    trigger: '约 100% 为市场值一年的产出；高于 150–200% 为历史上拉伸；约 200% 以上为前十位区间。单看水平不是卖出规则。',
    reading: '约 220%',
    readingDate: '2026年2月',
    source: '计算值：Wilshire 5000 市值（FRED WILL5000INDFC / 美联储 Z.1）÷ GDP（FRED GDP）；免费图表（longtermtrends、GuruFocus）',
    sourceUrl: null,
    sourceNote: '计算值',
    updateFreq: '季度（GDP）/ 每日（市值）',
    noFreeSource: false,
    detail: '2025 年 10 月 216%。注意：美国公司在海外赚钱，利润占 GDP 的份额会变，单看水平不构成卖出规则。'
  },
  {
    code: 'E5',
    groupCode: 'valuation',
    name: '市销率（标普 500）',
    signal: '价格 ÷ trailing / 前瞻销售额；不受盈利口径游戏影响，但忽略利润率。',
    trigger: '历史区间多在 0.8–1.9 倍（2020 年前 25 年）；互联网泡沫峰值约 2.4–3.41 倍（1999 年 12 月）。高于 3 倍为纪录区域；高市销率 + 高利润率可以成立，高市销率 + 利润率下滑才是警告。',
    reading: '约 3.3–3.4 倍',
    readingDate: '2026年11月30日',
    source: 'DQYDJ（免费，1946 年以来月度历史）；Morningstar / FactSet 行业表见新闻',
    sourceUrl: null,
    sourceNote: 'DQYDJ 免费历史数据',
    updateFreq: '每月 / 每日（计算）',
    noFreeSource: false,
    detail: '2026 年 6 月峰值 3.35–3.59 倍；2011 年以来中位数 2.1；前瞻市销率约 3.26–3.3 倍，为 10 年均值的 133%（2026 年 8 月）。'
  }
]

export const INSTITUTIONAL_INDICATOR_ENTRIES_CONDITIONS: InstitutionalIndicatorEntry[] = [
  {
    code: 'F1',
    groupCode: 'conditions',
    name: '芝加哥联储 NFCI',
    signal: '105 个风险 / 信用 / 杠杆指标在货币、债务、股票、银行四个维度的加权平均；最全面的免费金融条件指标。',
    trigger: '0 为 1971 年以来均值；负为比均值宽松，正为比均值紧。高于 +1 为危机（2008、2020 年）。NFCI 向 0 上方收紧，历史上数季度内盈利 / 就业下滑。',
    reading: '−0.444',
    readingDate: '截至2026年11月20日当周',
    source: '芝加哥联储（免费）；FRED NFCI、ANFCI（周期调整版）',
    sourceUrl: 'https://fred.stlouisfed.org/series/NFCI',
    sourceNote: null,
    updateFreq: '每周三 8:30 ET',
    noFreeSource: false,
    detail: '2026 年 10 月每周收紧（−0.498 → −0.459）。2023–26 年政策利率高企而 NFCI 仍宽松，是加息“咬得不深”的原因。'
  },
  {
    code: 'F2',
    groupCode: 'conditions',
    name: '高盛金融条件指数（GS FCI）',
    signal: '政策利率、长期收益率、公司信用利差、股价（基于 CAPE）、贸易加权汇率的加权平均，权重按对 GDP 的估计影响定；美联储官员会引用。',
    trigger: '越高越紧。按基点读收紧幅度：+100bp 约等于 4 次美联储加息的拖累。没有绝对水平触发线，看变化与构成（股票驱动的收紧即使美联储暂停也会持续）。',
    reading: '年初至今收紧 +104.1bp',
    readingDate: '截至2026年11月',
    source: '高盛研究（客户）+ 新闻摘要；彭博 BFCIUS 仅限终端',
    sourceUrl: null,
    sourceNote: '无免费实时源；美联储自己的 FCI-G 是免费的价格类替代',
    updateFreq: '每日（授权）',
    noFreeSource: true,
    detail: '2026 年初至今收紧 +104.1bp（股票 +50.1、10 年期 +33.4、汇率 +19.1、联邦基金仅 +1.1、信用 +0.3）；高盛估计若持续，对 2026 年四季度 GDP 拖累 −0.5 个百分点、2027 年四季度同比 −0.5 个百分点。'
  },
  {
    code: 'F3',
    groupCode: 'conditions',
    name: '银行放贷标准（美联储 SLOOS 调查）',
    signal: '净 % 银行收紧 vs 放松工商业 / 商业地产 / 消费贷款标准 + 贷款需求；信贷可得性的直接读数。',
    trigger: '净收紧高于 +20% 自 1990 年以来每次衰退前 / 伴随出现；高于 +50% 出现在 2001、2008、2020 年。收紧意味着增长放缓、小盘 / 周期股盈利走弱，转防御 / 低配小盘股（依赖银行）。',
    reading: '大中型企业 C&I 基本不变；非银行借款人净 +22% 收紧',
    readingDate: '2026年10/11月调查',
    source: '美联储 SLOOS（免费发布 + 表格）；FRED DRTSCILM（大中型企业 C&I 净收紧 %）',
    sourceUrl: 'https://fred.stlouisfed.org/series/DRTSCILM',
    sourceNote: null,
    updateFreq: '每季度（2 月初、5 月、8 月、11 月初）',
    noFreeSource: false,
    detail: '注意假警报：2023 年净收紧约 50% 但没有衰退。2026 年 10/11 月调查：小企业 + 商业地产适度收紧。'
  }
]

export const INSTITUTIONAL_INDICATOR_ENTRIES_GOLD: InstitutionalIndicatorEntry[] = [
  {
    code: 'G1',
    groupCode: 'gold',
    name: '实际收益率（10 年期 TIPS）',
    signal: '持有不付息黄金的机会成本；近几十年与金价相关性最强的单一宏观变量。',
    trigger: '实际收益率上升为卖出 / 回避黄金；下降为买入。芝加哥联储（1971–2021）：长期实际利率上升 1 个百分点会显著压低实际金价。',
    reading: '2.78%',
    readingDate: '2026年11月30日',
    source: 'FRED DFII10；财政部每日实际收益率曲线（免费）',
    sourceUrl: 'https://fred.stlouisfed.org/series/DFII10',
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: '2026 年 11 月 27 日 10 年实际收益率 2.79%（2003 年以来 99 百分位），被引为金价自 2026 年 1 月纪录（5,318 美元 / 盎司）下跌 −27% 的主因——“是利率故事，不是需求故事”。盈亏平衡通胀（名义 − 实际，FRED T10YIE）可区分通胀与实际利率的变动。'
  },
  {
    code: 'G2',
    groupCode: 'gold',
    name: '美元指数（DXY）',
    signal: '美元走强会机械性地重定价黄金（以美元计价），并改变非美元买家的购买力。',
    trigger: '美元走强为黄金逆风；走弱为顺风。',
    reading: '104.73',
    readingDate: '2026年12月1日',
    source: 'ICE / 各行情站（免费延迟）；FRED DTWEXBGS（广义）',
    sourceUrl: null,
    sourceNote: '各行情站免费延迟报价',
    updateFreq: '每日',
    noFreeSource: false,
    detail: '金价日变动与 DXY 的 3 个月相关性约 −0.42（2026 年 11 月）；DXY 11 月中旬 19 个月高点 103.30 与金价疲软同时出现。'
  },
  {
    code: 'G3',
    groupCode: 'gold',
    name: '央行购金',
    signal: '官方部门的结构性需求，抽走实物、托住价格底。',
    trigger: '持续净买入高于 1,000 吨 / 年（2022–26 年 regime）为结构性底部，逢低买入 / 持有核心配置；最大买家停止 / 逆转为底部移除。变化慢，不是择时工具。',
    reading: 'Q3 2026 净买入 321 吨（同比 +42%），年初至今 675 吨',
    readingDate: '2026年第三季度',
    source: '世界黄金协会《黄金需求趋势》（免费，季度）；IMF IFS（免费，月度，滞后）',
    sourceUrl: 'https://www.gold.org/goldhub/research/gold-demand-trends',
    sourceNote: null,
    updateFreq: '季度（WGC）；月度（IMF）',
    noFreeSource: false,
    detail: '波兰年初至今 +122.7 吨为最大买家，中国 +103.3 吨，连续 23 个月买入至 2026 年 9 月。'
  },
  {
    code: 'G4',
    groupCode: 'gold',
    name: 'GLD ETF 持仓 / 资金流',
    signal: '实物支持 ETF 的需求（约占投资需求三分之一）；每日持仓是最快的资金流读数。',
    trigger: 'GLD 持仓上升 + 流入为投资需求支撑价格；持仓下降 + 流出为清盘压力。',
    reading: 'GLD 持仓 1,032.44 吨',
    readingDate: '2026年12月1日',
    source: 'SPDR Gold Shares（ssga.com，免费每日持仓）；ETF.com / ETFIQ 资金流（免费）',
    sourceUrl: null,
    sourceNote: 'SPDR 官网每日持仓',
    updateFreq: '每日持仓；每日 / 每周资金流',
    noFreeSource: false,
    detail: '实物支持 ETF 持仓纪录 4,256–4,275 吨（2026 年三季度至 10 月），但 GLD 本身 1,040.5 吨（11 月 5 日），截至 11 月 20 日当周资金流 −12 亿美元——ETF 在卖，央行在买。'
  },
  {
    code: 'G5',
    groupCode: 'gold',
    name: 'COMEX 黄金持仓（COT）',
    signal: '黄金期货投机（管理资金）净多头，拥挤程度 / 挤压风险。',
    trigger: '极端净多（COT 指数高 / 占未平仓量比高）为拥挤多头，实际收益率 / 美元冲击下易洗盘；从极端急剧平仓为投降 / 最终买入区。',
    reading: '管理资金净多 +101,411 张（中性，指数 21–36）',
    readingDate: '2026年11月24日',
    source: 'CFTC COT，Legacy / 分项（免费），见仓位组 P1',
    sourceUrl: 'https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm',
    sourceNote: null,
    updateFreq: '每周（周二持仓，周五发布）',
    noFreeSource: false,
    detail: '连续 8 周下降后处于中性。注意不同 COT 口径（管理资金 vs 非商业）给出的张数不同（约 15.7 万–18 万张），要固定用同一口径比较。'
  }
]

export const INSTITUTIONAL_INDICATOR_ENTRIES: InstitutionalIndicatorEntry[] = [
  ...INSTITUTIONAL_INDICATOR_ENTRIES_CORE,
  ...INSTITUTIONAL_INDICATOR_ENTRIES_CREDIT,
  ...INSTITUTIONAL_INDICATOR_ENTRIES_LIQUIDITY,
  ...INSTITUTIONAL_INDICATOR_ENTRIES_POSITIONING,
  ...INSTITUTIONAL_INDICATOR_ENTRIES_MACRO,
  ...INSTITUTIONAL_INDICATOR_ENTRIES_VALUATION,
  ...INSTITUTIONAL_INDICATOR_ENTRIES_CONDITIONS,
  ...INSTITUTIONAL_INDICATOR_ENTRIES_GOLD
]

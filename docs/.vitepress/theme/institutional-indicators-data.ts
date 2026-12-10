// 机构指标：35 个指标（S 级 21、A 级 14；核实于 2026-12-01，按机构指标空间 2026-12-02 精简结果同步；2026-12-03 新增聪明钱 4 项，与空间一致）
// 数据来源：~/workspace/research_notes/institutional-indicators-buy-sell-20261201-0954/report.md
// 逐项照搬报告；报告未给当前读数的项 reading 为 null，不编数。
// 读数随每日 08:30 机构指标简报更新，最新刷新 2026-12-10，非实时。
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
  tier: 'S' | 'A'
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

export const REGIME_SUMMARY = '中性'
export const REGIME_NOTE =
  'VIX 20.73 回落（−5.04%）但仍处 20–25 偏高区间、高收益利差 3.63% 走阔 8bp、2s10s +18bp 正斜率；恐贪指数 29（恐惧）、AAII 看涨 42.7% 仍超看跌 34.7%，情绪仍偏冷；10 年实际利率 2.88%、标普继续低于 200 日均线，GDPNow 下调至 1.5%。'

export interface SnapshotReading {
  label: string
  value: string
  note: string
}

export const SNAPSHOT_READINGS: SnapshotReading[] = [
  { label: 'VIX', value: '20.73', note: '12月9日收盘' },
  { label: '高收益利差', value: '约 3.63%', note: '12月7日' },
  { label: '2s10s', value: '+18bp', note: '12月8日，正斜率' },
  { label: '10 年实际利率', value: '2.88%', note: '12月8日' },
  { label: '净流动性', value: '5.77 万亿美元', note: '12月2日' },
  { label: '美银调查现金', value: '3.6%', note: '11月，逆向卖出信号' },
  { label: '前瞻市盈率', value: '17.5 倍', note: '12月4日，FactSet' },
  { label: '前瞻 EPS', value: '约 423 美元', note: '12月4日，FactSet' },
  { label: 'CAPE', value: '约 39.4', note: '11月' },
  { label: 'NFCI', value: '−0.422', note: '截至12月4日当周' },
  { label: '初请 4 周均值', value: '19.4 万', note: '截至11月28日当周' },
  { label: '美元指数', value: '约 104.66', note: '12月9日' }
]

// 今日简报（2026-12-10 快照值，与机构指标空间一致）
export const BRIEFING_DATE = '2026-12-10'
export const BRIEFING_SIGNALS: string[] = [
  'VIX 20.73（12月9日收盘，−5.04%），回落至 20–25 偏高区间。',
  '高收益利差 3.63%（12月7日），走阔 8bp，仍在 3–5% 正常区间。',
  '恐贪指数 29（恐惧），AAII 看涨 42.7% 仍超看跌 34.7%，情绪仍偏冷。',
  '净流动性 5.77 万亿美元（12月2日），背景偏顺；美元指数 104.66。',
  '前瞻市盈率 17.5 倍（12月4日，FactSet），低于 10 年均值；CAPE 约 39.4。'
]
export const BRIEFING_TRIGGER =
  '标普继续低于 200 日线（12月9日收 7,258.07，200 日均线约 7,371）；若 VIX 从下方穿过 25 且 HY 利差走阔，状态转风险规避。'
export const BRIEFING_COPY = `机构指标简报 · 2026年12月10日
状态：中性
- VIX 20.73（12月9日收盘，−5.04%），回落至 20–25 偏高区间。
- 高收益利差 3.63%（12月7日），走阔 8bp，仍在 3–5% 正常区间。
- 恐贪指数 29（恐惧），AAII 看涨 42.7% 仍超看跌 34.7%，情绪仍偏冷。
- 净流动性 5.77 万亿美元（12月2日），背景偏顺；美元指数 104.66。
- 前瞻市盈率 17.5 倍（12月4日，FactSet），低于 10 年均值；CAPE 约 39.4。
标普继续低于 200 日线（12月9日收 7,258.07，200 日均线约 7,371）；若 VIX 从下方穿过 25 且 HY 利差走阔，状态转风险规避。`

// 六张图表（柱条当前值随每日 08:30 简报更新，与快照读数同一批数）
// 图内不显示单项日期；填充宽度一律用空间卡片 pos 值（pos 字段），不是原始数值直接换算。
export interface ChartBar {
  label: string
  value: number
  display: string
  /** 填充宽度（%），即空间卡片 pos 值 */
  pos: number
  /** 填充色 */
  fill: string
  /** 警戒线位置（%），无则不画 */
  tick?: number
}
export const VIX_VALUE = 20.73
export const VIX_BANDS: { label: string; min: number; max: number; color: string }[] = [
  { label: '<15 平静', min: 0, max: 15, color: '#2e9e6b' },
  { label: '15–20 正常', min: 15, max: 20, color: '#7bc47a' },
  { label: '20–25 偏高', min: 20, max: 25, color: '#e6b93d' },
  { label: '>25 压力', min: 25, max: 40, color: '#c94a3a' }
]
// 高收益利差：图卡均取空间值 ≈3.55%（12月4日 FRED 读数）
export const CREDIT_SPREAD_VALUE = 3.63
export const CREDIT_SPREAD_BANDS: { label: string; min: number; max: number; color: string }[] = [
  { label: '<3% 过紧', min: 0, max: 3, color: '#7bc47a' },
  { label: '3–5% 正常', min: 3, max: 5, color: '#2e9e6b' },
  { label: '5–8% 压力', min: 5, max: 8, color: '#e6b93d' },
  { label: '>8% 危机', min: 8, max: 10, color: '#c94a3a' }
]
export const VALUATION_BARS: ChartBar[] = [
  { label: 'CAPE 约 39.4', value: 39.4, display: '均值 17.4', pos: 84, fill: '#b3372c' },
  { label: '远期 PE 17.5×', value: 17.5, display: '5年均值 20.0', pos: 50, fill: '#0d7a4d' },
  { label: 'ERP ≈0.8pp', value: 0.8, display: '历史 3–4pp', pos: 18, fill: '#b3372c' }
]
export const BREADTH_SENTIMENT_BARS: ChartBar[] = [
  { label: '站上200日线', value: 35, display: '35%', pos: 35, fill: '#d9a83e', tick: 40 },
  { label: 'AAII 看跌', value: 34.7, display: '34.7%', pos: 35, fill: '#5b646c', tick: 50 },
  { label: '美银现金（逆向）', value: 3.6, display: '3.6%', pos: 36, fill: '#b3372c', tick: 40 }
]
// 宏观温度：数值与空间图一致（ISM 55.4、初请 19.4 万、GDPNow 约 3.1%）；卡片与快照已同步到同一批空间值
export const MACRO_TEMPERATURE_BARS: ChartBar[] = [
  { label: 'ISM 制造 55.4', value: 55.4, display: '线 50', pos: 55, fill: '#0d7a4d', tick: 50 },
  { label: '初请 4 周均值', value: 19.4, display: '19.4 万', pos: 39, fill: '#0d7a4d', tick: 60 },
  { label: 'CPI 同比 +3.7%', value: 3.7, display: '目标 2%*', pos: 74, fill: '#b3372c', tick: 40 },
  { label: 'GDPNow 约 1.5%', value: 1.5, display: '趋势 ~1.9%', pos: 30, fill: '#0d7a4d', tick: 38 }
]
export const LIQUIDITY_WATERFALL: { label: string; value: number; display: string; total: boolean }[] = [
  { label: '美联储资产 WALCL', value: 6.73, display: '6.73 万亿美元', total: false },
  { label: '财政部一般账户 TGA', value: -0.9, display: '−0.90 万亿美元', total: false },
  { label: '隔夜逆回购 RRP', value: -0.0, display: '约 −0.00 万亿美元（约 3 亿美元）', total: false },
  { label: '净流动性', value: 5.83, display: '5.83 万亿美元', total: true }
]

// 六张图「当前程度」输入：每图参与卡片 + 当前状态（与机构指标空间同规则）
// 状态：good 乐观 / normal 正常 / warn 警告 / null 未知（不计）。
// 程度由 Board.vue 按参与卡片实时推导：乐观 +1、正常 0、警告 −1，等权均值；
// m≥+0.5 乐观、+0.2≤m<+0.5 偏乐观、−0.2<m<+0.2 正常、−0.5<m≤−0.2 悲观、m≤−0.5 危险。
// 每日 08:30 简报更新读数时同步更新这里的状态输入，只改状态，不手写程度值。
// 图表柱条当前值随每日 08:30 简报更新，与快照读数同一批数；刻度与触发线（定义）不动。
export type ChartDegreeStatus = 'good' | 'normal' | 'warn' | null
export type ChartDegreeKey = 'vix' | 'credit' | 'breadth' | 'valuation' | 'macro' | 'liquidity'
export const CHART_DEGREE_INPUT: Record<
  ChartDegreeKey,
  { code: string; status: ChartDegreeStatus }[]
> = {
  vix: [
    { code: 'V1', status: 'warn' },
    { code: 'V2', status: 'normal' },
    { code: 'V4', status: 'normal' }
  ],
  credit: [
    { code: 'C1', status: 'normal' },
    { code: 'C2', status: 'good' },
    { code: 'C3', status: 'good' },
    { code: 'C4', status: 'good' },
    { code: 'C7', status: 'warn' }
  ],
  breadth: [
    { code: 'BR2', status: 'warn' },
    { code: 'BR5', status: 'warn' },
    { code: 'S2', status: 'normal' },
    { code: 'S4', status: 'warn' }
  ],
  valuation: [
    { code: 'E1', status: 'normal' },
    { code: 'E2', status: 'warn' },
    { code: 'E3', status: 'warn' }
  ],
  macro: [
    { code: 'M1', status: 'warn' },
    { code: 'M3', status: 'warn' },
    { code: 'M4', status: 'good' },
    { code: 'M5', status: 'good' },
    { code: 'M7', status: 'normal' },
    { code: 'M8', status: 'good' }
  ],
  liquidity: [
    { code: 'L4', status: 'good' },
    { code: 'L5', status: 'normal' },
    { code: 'L6', status: 'warn' }
  ]
}

export const INSTITUTIONAL_INDICATOR_ENTRIES_CORE: InstitutionalIndicatorEntry[] = [

  {
    code: 'S2',
    tier: 'S',
    groupCode: 'sentiment',
    name: 'AAII 散户情绪调查',
    signal: '散户对未来 6 个月股市的看涨 / 中性 / 看跌占比，是纯表态情绪，不是真实仓位。',
    trigger: '历史均值 37.5% 看涨 / 31.0% 中性 / 31.5% 看跌。看跌高于 50% 或看涨低于 25% 为恐惧极端（逆向买入信号较强）；看涨高于 50% 或看跌低于 20% 为贪婪；多空差超过 ±30 为极端。',
    reading: '看涨 42.7% / 看跌 34.7%',
    readingDate: '截至2026年12月2日当周',
    source: 'AAII 官网每周结果（1987 年以来历史可查），FRED 也有看涨序列',
    sourceUrl: 'https://www.aaii.com/sentimentsurvey',
    sourceNote: null,
    updateFreq: '每周四 9:30 ET',
    noFreeSource: false,
    detail: '看跌极端（高于 50% 的看跌者，如 2009 年 3 月、2010 年 8 月、2022 年 9 月、2025 年 4 月）之后 6–12 个月回报通常高于平均；看涨极端的卖出信号较弱。'
  },

  {
    code: 'S4',
    tier: 'A',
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
    code: 'BR2',
    tier: 'S',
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
    code: 'BR5',
    tier: 'A',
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
    tier: 'S',
    groupCode: 'volatility',
    name: 'VIX（恐慌指数）',
    signal: '标普 500 未来 30 天隐含波动率，由 SPX 期权算出，是前瞻性恐惧指标，本身不可直接投资。',
    trigger: '常用交易台分档：低于 15 低波动 / 风险偏好；15–20 正常；20–25 偏高（减半仓位 / 减动量）；高于 25–28 压力（停新动量、转防御）；高于 30–35 危机 / 去风险；高于 40 恐慌。低 VIX 本身不是卖出信号。',
    reading: '20.73',
    readingDate: '2026年12月9日收盘',
    source: 'Cboe 官网（免费 CSV）、FRED VIXCLS、Yahoo ^VIX',
    sourceUrl: 'https://fred.stlouisfed.org/series/VIXCLS',
    sourceNote: null,
    updateFreq: '实时 / 每日',
    noFreeSource: false,
    detail: 'VIX 飙升叠加信用利差走阔，才是风险规避的确认信号。'
  },
  {
    code: 'V2',
    tier: 'S',
    groupCode: 'volatility',
    name: 'VIX 期限结构（升水 / 贴水）',
    signal: '各期限隐含波动率的形态：VIX9D（9 天）、VIX（30 天）、VIX3M、VIX6M 或 VIX 期货 M1–M8，反映市场预期压力何时到来。',
    trigger: '升水（VIX 小于 VIX3M，比率 VIX/VIX3M 小于 1.0，约 80–85% 的交易日）为平静、风险偏好；走平为脆弱。贴水（VIX/VIX3M 大于 1.00，或 VIX9D 大于 VIX）为近期急性恐慌，去风险 / 对冲。',
    reading: 'VIX/VIX3M 0.94（升水）',
    readingDate: '2026年12月9日',
    source: 'Cboe 免费（VIX9D / VIX / VIX3M / VIX6M）；CME VIX 期货结算价（免费延迟）',
    sourceUrl: null,
    sourceNote: 'Cboe 官网指数页',
    updateFreq: '每日 / 实时',
    noFreeSource: false,
    detail: '倒挂几乎总与催化剂同时出现（FOMC、地缘、财报）；贴水时交易商负 gamma / vanna 流会加速回撤。'
  },

  {
    code: 'V4',
    tier: 'A',
    groupCode: 'volatility',
    name: 'VVIX（VIX 的 VIX）',
    signal: 'VIX 自身的隐含波动率，“恐惧的恐惧”，反映对 VIX 看涨期权 / 尾部对冲的需求。',
    trigger: '低于 85 平静；85–105 正常；高于 110 为机构对冲挤压（减风险约 50%）；高于 120 为脆弱、不新开动量仓位；高于 140 为压力。低 VIX + 高 VVIX 是关键警告（现货平静、跳升风险已被定价）。',
    reading: '99.33',
    readingDate: '2026年12月9日',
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
    tier: 'S',
    groupCode: 'credit',
    name: '高收益利差（HY OAS）',
    signal: '垃圾债相对国债的额外收益率（期权调整后），违约风险的定价；债券市场对股市的实时投票，通常领先股市。',
    trigger: '长期均值约 5.4%（1997 年以来）。低于 3% 为紧 / 自满（风险偏好但无缓冲）；3–5% 正常；5–8% 谨慎 / 压力，股票摇摆、去风险；高于 8% 为危机（2008 年约 20%，2020 年约 11%）。从周期低点走阔 150bp 而股市仍涨为经典警告；20 天内走阔 100bp 为压力升高。',
    reading: '约 3.63%',
    readingDate: '2026年12月7日',
    source: 'FRED BAMLH0A0HYM2（免费，每日）',
    sourceUrl: 'https://fred.stlouisfed.org/series/BAMLH0A0HYM2',
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: '2026 年 11 月下旬约 3.7%，此前单日跳升 24bp（99.5 百分位的大幅波动）。'
  },
  {
    code: 'C2',
    tier: 'S',
    groupCode: 'credit',
    name: '投资级利差（IG OAS）',
    signal: 'BBB 及以上公司债的利差；BBB 级（约占投资级一半）是降级风险所在。',
    trigger: '均值约 1.3%。高于 2% 为压力；高于 3% 为危机。走势与高收益利差一致、幅度更小。关注 BBB–A 利差走阔带来的“堕落天使”风险。',
    reading: '0.96%',
    readingDate: '2026年12月7日',
    source: 'FRED BAMLC0A0CM；仅 BBB 级 BAMLC0A4CBBB（免费，每日）',
    sourceUrl: 'https://fred.stlouisfed.org/series/BAMLC0A0CM',
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: null
  },
  {
    code: 'C3',
    tier: 'S',
    groupCode: 'credit',
    name: '2s10s 收益率曲线',
    signal: '10 年期减 2 年期国债收益率，反映增长与政策预期；倒挂意味着市场预期增长走弱、美联储将降息。',
    trigger: '低于 0（倒挂）为衰退风险，领先 6–24 个月，1955 年以来每次美国衰退前都倒挂过。真正的行动信号是倒挂后重新陡峭化——衰退通常在曲线解除倒挂、美联储降息后到来。2s10s 与 3m10y 同时倒挂为更强信号。',
    reading: '+18bp',
    readingDate: '2026年12月8日',
    source: 'FRED T10Y2Y（免费，每日）；财政部每日收益率曲线',
    sourceUrl: 'https://fred.stlouisfed.org/series/T10Y2Y',
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: '2026 年 11 月 30 日 +19–25bp，为正斜率。'
  },
  {
    code: 'C4',
    tier: 'S',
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
    code: 'C7',
    tier: 'S',
    groupCode: 'credit',
    name: '实际收益率（10 年期 TIPS）',
    signal: '经通胀调整的无风险回报；股票的贴现率，也是黄金的机会成本（黄金不付息）。',
    trigger: '实际收益率上升为股票（尤其长久期成长股）去估值、黄金承压；下降则支撑两者。没有单一阈值，看方向与水平，相对 ERP（见估值组）一起读。',
    reading: '2.88%',
    readingDate: '2026年12月8日',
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
    code: 'L4',
    tier: 'S',
    groupCode: 'liquidity',
    name: '净流动性（WALCL − TGA − RRP）',
    signal: '交易员的合成指标：美联储创造的、真正可供市场使用的货币。',
    trigger: '净流动性上升为风险资产的建设性背景；下降为逆风。只定背景，不择时下个月。',
    reading: '5.77 万亿美元',
    readingDate: '2026年12月2日',
    source: '由上述三项免费 FRED 序列计算；免费看板（如 Acid Capitalist、USDataBox）',
    sourceUrl: null,
    sourceNote: '计算值，非官方发布',
    updateFreq: '每周',
    noFreeSource: false,
    detail: '2026 年 11 月 25 日 5.83 万亿美元，30 天增加 840 亿美元。注意：与标普 500 的长期相关性约 0.83（2008 年以来），但周度变化与同周 / 下周回报的相关性约 0 至 −0.04。'
  },
  {
    code: 'L5',
    tier: 'S',
    groupCode: 'liquidity',
    name: 'SOFR（有担保隔夜融资利率）',
    signal: 'LIBOR 之后的无风险隔夜利率；融资压力指标。',
    trigger: 'SOFR 冲破联邦基金目标区间上沿（尤其月末 / 季末），或 SOFR − IORB 利差走阔，为融资紧张，去风险 / 预期美联储出手疏通。',
    reading: '3.91%',
    readingDate: '2026年12月8日',
    source: 'FRED SOFR（另有 SOFR30DAYAVG）；纽约联储（免费）',
    sourceUrl: 'https://fred.stlouisfed.org/series/SOFR',
    sourceNote: null,
    updateFreq: '每日',
    noFreeSource: false,
    detail: null
  },
  {
    code: 'L6',
    tier: 'A',
    groupCode: 'liquidity',
    name: '美元指数（DXY）',
    signal: '美元对一篮子主要货币（欧元权重高）；美联储广义指数为贸易加权。',
    trigger: '美元上升为全球条件收紧、美国出口商盈利承压、大宗商品 / 黄金 / 新兴市场承压；与利差走阔叠加时为风险规避特征。美元下跌则相反。没有固定水平，看趋势与百分位。',
    reading: '约 104.66',
    readingDate: '2026年12月9日',
    source: 'ICE / 各行情站（DXY，免费延迟）；FRED DTWEXBGS（广义，免费每日，H.10 每周）',
    sourceUrl: null,
    sourceNote: '各行情站免费延迟报价',
    updateFreq: '每日',
    noFreeSource: false,
    detail: '2026 年 9 月约 99，12 月 4 日盘中 105.16 为 21 个月高点；广义指数 124，处于 2006 年以来 96 百分位。'
  }
]

export const INSTITUTIONAL_INDICATOR_ENTRIES_POSITIONING: InstitutionalIndicatorEntry[] = [
  {
    code: 'P1',
    tier: 'S',
    groupCode: 'positioning',
    name: 'CFTC 持仓报告（COT）：标普 500、黄金、原油、国债',
    signal: '各类交易者的净仓位（多头 − 空头）：杠杆基金（约等于对冲基金 / CTA）、资产管理人（养老金 / 共同基金）、商业套保者、商品的管理资金。',
    trigger: '按百分位 / COT 指数（0–100，相对自身 52 周 / 3 年区间）读，不看绝对水平：0 为一年内最看空，100 为最看多。极端为逆向 / 拥挤信号；周度快速变化（如标普单周 +16.8 万张）比水平更重要。',
    reading: '标普杠杆基金净空 −248,360 张（3 年 COT 指数 82）；10 年期杠杆基金净空 −2,566,916 张（指数 0）；黄金管理资金净多 +92,294 张（3 年 COT 指数 11）；WTI 管理资金 +11,914 张',
    readingDate: '2026年12月1日持仓',
    source: 'CFTC COT（cftc.gov，免费；Legacy + 金融期货交易者 + 分项）',
    sourceUrl: 'https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm',
    sourceNote: null,
    updateFreq: '每周（周二持仓，周五 15:30 ET 发布）',
    noFreeSource: false,
    detail: '有 3 天滞后；国债杠杆空头多为基差交易对冲，不是单纯看空，别直接照字面读。'
  },
  {
    code: 'P2',
    tier: 'A',
    groupCode: 'positioning',
    name: 'ETF 资金流（SPY、QQQ、HYG、GLD）',
    signal: '钱实际去了哪里：申购 / 赎回即需求。HYG 流出为信用风险规避；GLD 流向为黄金需求。',
    trigger: 'SPY / QQQ 持续流入为风险偏好确认；抛售中 SPY / QQQ 大额赎回为投降或去杠杆；HYG 单日 / 单周赎回超过约 2% 资产规模且 OAS 走阔为信用压力；GLD 赎回而金价下跌为动量清盘。看 4 周趋势相对资产规模占比，单日是噪音。',
    reading: 'SPY −29 亿、QQQ −39 亿、HYG 未查到、GLD +7.8 亿美元',
    readingDate: '截至2026年12月4日当周',
    source: 'ETF.com 每周资金流（免费）；ETFIQ 每日（免费）；发行人每日份额数据（免费）；详细 EPFR / Lipper 数据付费',
    sourceUrl: null,
    sourceNote: 'ETF.com 每周资金流',
    updateFreq: '每日（发行人）/ 每周（ETF.com）',
    noFreeSource: false,
    detail: '截至 2026 年 11 月 20 日当周：美国 ETF 总计 +570 亿美元，但 QQQ、SPY、GLD、HYG 均净流出，是轮动而非一致的风险偏好。'
  },
  {
    code: 'P3',
    tier: 'S',
    groupCode: 'positioning',
    name: '13F 机构持仓合计',
    signal: '规模 1 亿美元以上机构投资管理人每季向 SEC 申报的 13(f) 证券多头持仓合计，聪明钱持仓面的全量快照。只含多头，不含空头、现金与债券。',
    trigger: '以相对增减仓读：相对变化 >+2pp = 机构主动加仓；−2pp 至 +2pp = 跟随市场；<−2pp = 机构主动减仓。只看方向与持续性：单季减仓不作信号，连续两季主动减仓才确认。13F 是历史快照，不是实时持仓，不作择时触发。',
    reading: '合计 71.37 万亿美元（Q3 2026 季末，环比 −1.2%）',
    readingDate: 'Q3 2026 季末持仓，截至 2026-12-02 汇总',
    source: 'SEC EDGAR 13F-HR（免费）+ SEC 13F 季度数据集',
    sourceUrl: 'https://www.sec.gov/data-research/sec-markets-data/form-13f-data-sets?output=1',
    sourceNote: null,
    updateFreq: '每季 · 季后 45 天内披露',
    noFreeSource: false,
    detail: '机构合计市值 71.37 万亿美元，相对标普 500 主动减仓 −3.23pp（合计环比 −1.2%，标普三季度 +2.03%）；申报 8,748 家。单季主动减仓，需连续两季确认。只含 13(f) 证券多头：美股、封闭式基金与 ETF；不含空头、现金、大部分债券与非 13(f) 证券。持仓是季末快照，披露时已滞后至少 45 天，管理人可能已调仓。修正申报（13F-HR/A）以最新版为准。合计值为申报汇总，SEC 不发布官方加总数；同一股票多家持有会重复计算。'
  },
  {
    code: 'P4',
    tier: 'A',
    groupCode: 'positioning',
    name: '内部人买卖比',
    signal: '董事、高管与 10% 以上股东在公开市场买卖自家股票的对比，内部人用真金白银投票的方向。只计公开市场买卖，不计授予、行权、赠与与代扣税。',
    trigger: '以笔数买/卖比读（Breakaway，2025-10 月以来分布；12 个月均值约 0.29）：≥0.60 = 内部人集中买入、逆向乐观；0.20–0.60 = 正常；<0.20 = 买入极度稀少、警告。卖出多是常态（薪酬变现），低比值本身不是卖出信号；高比值（≥0.60）才是强逆向信号。不同供应商口径不可比：本卡只用笔数口径（Breakaway），不用公司数口径与美元口径。',
    reading: '买/卖比 0.42（2026 年 11 月，买入 1,174 笔 · 卖出 2,824 笔）',
    readingDate: '2026 年 11 月（12 月 1 日发布）',
    source: 'Breakaway 内部人交易统计（免费，Form 4）',
    sourceUrl: 'https://getbreakaway.com/insiders/statistics/2026-11',
    sourceNote: null,
    updateFreq: '每月 · 次月初取上月终值',
    noFreeSource: false,
    detail: '买/卖比 0.42，高于过去 12 个月均值 0.29，处于正常区上沿；买入 10 亿美元、卖出 110 亿美元。买入 358 家公司、卖出 710 家公司。比值计 Form 4 公开市场买卖笔数（P/S 代码），不计授予、行权、赠与、代扣税；按申报日期计入月份。10b5-1 计划卖出已剔除（预设流动性，不代表最新判断），10b5-1 计划买入计入并标注。同一笔交易多方重复申报只计一次。Breakaway 记录始于 2025 年 10 月 7 日，历史序列仅 14 个月，触发线按该窗口分布设定、随序列延长复核。不同供应商口径不可比：本卡只用笔数口径（Breakaway），不用公司数口径（Quotelinks）与美元口径。'
  },
  {
    code: 'P5',
    tier: 'S',
    groupCode: 'positioning',
    name: '做空占比（标普 500）',
    signal: '已卖空未回补的股数占市值的比重，空头押注的拥挤程度。做空占比高 = 空头拥挤（轧空燃料）；占比低 = 空头稀少、缺少对冲缓冲。',
    trigger: '以标普 500 做空市值占比的历史分位读（2017-12 月以来分布；2026-11-13 结算：1.96%，约 97th 百分位）：≥2.00% = 空头极度拥挤；1.50–2.00% = 正常偏高；<1.50% = 空头稀少。读法是逆向的：占比高不是看空确认，而是潜在买盘燃料；占比低不单独构成卖出信号，只作背景。',
    reading: '标普 500 做空 1.96%（环比 +0.04pp）',
    readingDate: '2026-11-13 结算',
    source: 'FINRA Equity Short Interest（免费，Rule 4560）',
    sourceUrl: 'https://www.finra.org/finra-data/browse-catalog/equity-short-interest/data',
    sourceNote: null,
    updateFreq: '双周 · 结算日后第 7 个工作日公布',
    noFreeSource: false,
    detail: '标普 500 做空 1.96%，约历史 97th 百分位；正常偏高。中位个股做空 3.03%，做空超 10% 个股占 4.2%。卖空市值 1,325 亿美元（501 只成分股），同比 +0.36pp；全市场做空 2.24%（2.04 万亿美元，4,623 只）。FINRA 每券公布卖空股数与回补天数（days to cover）；本卡市值占比为逐券加总后自算，非 FINRA 直接公布。2026 年 5 月 FINRA 曾提议改周报，截至 2026-12-03 仍为双周。做空占比低本身不是卖出信号。'
  },
  {
    code: 'P6',
    tier: 'S',
    groupCode: 'positioning',
    name: 'ICI 每周基金流',
    signal: '美国长期共同基金与 ETF 的每周净流入 / 流出，散户与配置资金实际流向的官方估计。股票类流入 = 风险偏好确认，持续流出 = 资金撤退。',
    trigger: '以 4 周累计股票类净流读：>+$200 亿 = 资金加速入场；−$200 亿 至 +$200 亿 = 正常波动；<−$200 亿 = 资金持续流出。周度估计值会被修正，以最新修订版为准；集合投资信托（CIT）等口径事件致单周异常时在备注中注明、不单独作信号。',
    reading: '股票类 4 周累计 +$940 亿（当周 +$96.0 亿）',
    readingDate: '截至 2026-12-02 一周',
    source: 'ICI 每周基金流（免费，覆盖 98% 以上行业资产）',
    sourceUrl: 'https://www.ici.org/research/stats/combined_flows',
    sourceNote: null,
    updateFreq: '每周 · 周三公布',
    noFreeSource: false,
    detail: '股票类 4 周累计 +$940 亿美元，资金加速入场；当周 +$96.0 亿，债券类 −$102 亿。12/02 当周为八日感恩节区间。4 周明细（百万美元）：12/02 +9,604；11/24 −8,498；11/18 +55,869；11/11 +37,022，合计 +93,997。合并口径 = 长期共同基金净新现金流 + ETF 净发行；单看长期基金会漏掉向 ETF 的迁移。周度为估计值（覆盖 98% 以上资产），月度实际值见 ICI《Trends in Mutual Fund Investing》，两者有差异。2026-10-14 当周国内股票基金大额流出主因是集合投资信托（CIT）活动，非散户赎回——读数须看 ICI 当期注释。'
  },



]

export const INSTITUTIONAL_INDICATOR_ENTRIES_MACRO: InstitutionalIndicatorEntry[] = [
  {
    code: 'M1',
    tier: 'S',
    groupCode: 'macro',
    name: 'CPI（消费者价格指数）',
    signal: '消费通胀，决定美联储路径；过去 5 年对市场影响最大的单一数据。核心 / 超级核心（剔除住房的服务业）看底层压力。',
    trigger: '市场对“超预期 vs 共识”反应，不是水平本身：高于预期则收益率上行、股票（尤其成长股）下跌；低于预期则相反。核心同比与美联储 2% 目标比较（目标按 PCE 计，CPI 通常高 0.3–0.5 个百分点）。',
    reading: 'CPI 同比 +3.7%，核心 +2.6–3.0%',
    readingDate: '2026年9月',
    source: 'BLS CPI（免费）；FRED CPIAUCSL、CPILFESL',
    sourceUrl: 'https://fred.stlouisfed.org/series/CPIAUCSL',
    sourceNote: null,
    updateFreq: '每月（约 10–15 日，8:30 ET）',
    noFreeSource: false,
    detail: '住房占指数约三分之一，滞后租金约 12 个月。'
  },

  {
    code: 'M3',
    tier: 'S',
    groupCode: 'macro',
    name: '非农就业 + 失业率',
    signal: '新增就业人数；家庭失业率。',
    trigger: '盈亏平衡就业增长约 5–10 万 / 月。就业强劲 + 工资火热为“好消息是坏消息”（推迟降息 / 促使加息）；就业疲软 + 失业率上升为衰退恐惧。看修正值（±10 万以上）与失业率的变化速度——萨姆规则：3 个月失业率均值较 12 个月低点上升 0.50 个百分点为衰退信号。',
    reading: '新增 −0.6 万，失业率 4.0%',
    readingDate: '2026年11月',
    source: 'BLS 就业形势报告（免费）；FRED PAYEMS、UNRATE',
    sourceUrl: 'https://fred.stlouisfed.org/series/PAYEMS',
    sourceNote: null,
    updateFreq: '每月（首个周五 8:30 ET）',
    noFreeSource: false,
    detail: '萨姆规则 2026 年 11 月为 0.00，触发线 0.50。'
  },
  {
    code: 'M4',
    tier: 'S',
    groupCode: 'macro',
    name: '初请失业金人数',
    signal: '新增失业保险申请，最快的劳动力信号，领先失业率。',
    trigger: '4 周均值：低于 20 万非常强劲；20–25 万健康；25–30 万警告（尤其呈上升趋势）；持续高于 30 万为衰退恐惧（战后 11 次衰退中有 11 次提前出现，领先 3–4 个月）。4 周均值从低点上升 10%，或持续上升 5 万，为早期警告。',
    reading: '4 周均值 19.4 万',
    readingDate: '截至2026年11月28日当周',
    source: '劳工部 ETA（免费）；FRED ICSA、IC4WSA（4 周均值）、CCSA（续请）',
    sourceUrl: 'https://fred.stlouisfed.org/series/IC4WSA',
    sourceNote: null,
    updateFreq: '每周四 8:30 ET',
    noFreeSource: false,
    detail: '周度数据噪音大（节假日 / 天气 / 罢工）。'
  },
  {
    code: 'M5',
    tier: 'A',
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
    code: 'M7',
    tier: 'A',
    groupCode: 'macro',
    name: '亚特兰大联储 GDPNow',
    signal: '当季实际 GDP 增速的实时预测，每次重要数据发布后更新。',
    trigger: '没有固定触发线，与趋势增速（约 1.8–2.0%）和共识比较：远高于趋势 + 通胀火热为鹰派美联储风险；向 0 / 负值下滑为衰退风险，转防御。',
    reading: '约 1.5%',
    readingDate: '2026年12月9日',
    source: '亚特兰大联储 GDPNow（免费）',
    sourceUrl: 'https://www.atlantafed.org/cqer/research/gdpnow',
    sourceNote: null,
    updateFreq: '每次重要数据发布后（季度内每周多次）',
    noFreeSource: false,
    detail: '2026 年三季度实际 +4.3% 年化（修正后）。'
  },
  {
    code: 'M8',
    tier: 'A',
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
    tier: 'A',
    groupCode: 'valuation',
    name: '标普 500 前瞻 12 个月市盈率 + 前瞻 EPS',
    signal: '价格 ÷ 未来 12 个月共识 EPS，市场为明年盈利付的价格。',
    trigger: '与自身历史比，不看绝对值：5 年均值约 20.0 倍，10 年均值约 18.7–19.1 倍。高于 22 倍为拉伸（2025 年峰值）；低于 17–18 倍为低于 10 年均值、相对便宜。前瞻 EPS 上升而市盈率下降为去估值（风险溢价上升），本身不是买入机会。',
    reading: '前瞻市盈率 17.5 倍（12月4日）；前瞻 EPS 约 423 美元',
    readingDate: '2026年12月4日',
    source: 'FactSet Earnings Insight（免费每周 PDF：headline 市盈率、前瞻 EPS、增速）；标普道琼斯指数（免费摘要）；完整共识数据付费',
    sourceUrl: null,
    sourceNote: 'FactSet 每周 Earnings Insight 摘要',
    updateFreq: '每周（FactSet 周五）',
    noFreeSource: false,
    detail: '2026 年 2 月 21.5 倍；2026 年 12 月 4 日 17.5 倍为 3 年多最低。10 年均值约 18.9 倍（区间 18.7–19.1 倍）。'
  },
  {
    code: 'E2',
    tier: 'S',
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
    tier: 'A',
    groupCode: 'valuation',
    name: '股权风险溢价（ERP）',
    signal: '前瞻盈利收益率（1 ÷ 前瞻市盈率）减 10 年期国债收益率，持有股票相对国债的额外回报。Damodaran 隐含 ERP 为更完整的版本。',
    trigger: 'ERP 小于等于 0% 为股票定价收益低于国债，历史上是重估警告（2025 年 10 月：前瞻市盈率 22.8 倍、10 年期 5.0% 时为 −0.6%）。ERP 上升（市盈率下降 / 收益率下降）为补偿改善，更值得买。',
    reading: '约 0.8 个百分点',
    readingDate: '2026年12月4日',
    source: '由 FactSet 市盈率 + FRED DGS10 计算；Damodaran（NYU Stern，免费每月）',
    sourceUrl: null,
    sourceNote: '计算值；Damodaran 每月免费发布',
    updateFreq: '每日（计算）/ 每月（Damodaran）',
    noFreeSource: false,
    detail: '2026 年 11 月 ERP 约 0.4–1.0 个百分点（盈利收益率 5.5–5.9% 减 10 年期约 4.9–5.05%）；历史均值简单收益率口径约 3–4%，总回报口径约 5–6%。别把简单盈利收益率 ERP 与 Damodaran 的增长调整隐含 ERP 混淆。'
  },


]

export const INSTITUTIONAL_INDICATOR_ENTRIES_CONDITIONS: InstitutionalIndicatorEntry[] = [
  {
    code: 'F1',
    tier: 'S',
    groupCode: 'conditions',
    name: '芝加哥联储 NFCI',
    signal: '105 个风险 / 信用 / 杠杆指标在货币、债务、股票、银行四个维度的加权平均；最全面的免费金融条件指标。',
    trigger: '0 为 1971 年以来均值；负为比均值宽松，正为比均值紧。高于 +1 为危机（2008、2020 年）。NFCI 向 0 上方收紧，历史上数季度内盈利 / 就业下滑。',
    reading: '−0.422',
    readingDate: '截至2026年12月4日当周',
    source: '芝加哥联储（免费）；FRED NFCI、ANFCI（周期调整版）',
    sourceUrl: 'https://fred.stlouisfed.org/series/NFCI',
    sourceNote: null,
    updateFreq: '每周三 8:30 ET',
    noFreeSource: false,
    detail: '2026 年 10 月每周收紧（−0.498 → −0.459）。2023–26 年政策利率高企而 NFCI 仍宽松，是加息“咬得不深”的原因。'
  },

  {
    code: 'F3',
    tier: 'A',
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
    code: 'G3',
    tier: 'A',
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
    tier: 'A',
    groupCode: 'gold',
    name: 'GLD ETF 持仓 / 资金流',
    signal: '实物支持 ETF 的需求（约占投资需求三分之一）；每日持仓是最快的资金流读数。',
    trigger: 'GLD 持仓上升 + 流入为投资需求支撑价格；持仓下降 + 流出为清盘压力。',
    reading: 'GLD 持仓 1,033.01 吨',
    readingDate: '2026年12月9日',
    source: 'SPDR Gold Shares（ssga.com，免费每日持仓）；ETF.com / ETFIQ 资金流（免费）',
    sourceUrl: null,
    sourceNote: 'SPDR 官网每日持仓',
    updateFreq: '每日持仓；每日 / 每周资金流',
    noFreeSource: false,
    detail: '实物支持 ETF 持仓纪录 4,256–4,275 吨（2026 年三季度至 10 月），但 GLD 本身 1,040.5 吨（11 月 5 日），截至 11 月 20 日当周资金流 −12 亿美元——ETF 在卖，央行在买。'
  },
  {
    code: 'G5',
    tier: 'S',
    groupCode: 'gold',
    name: 'COMEX 黄金持仓（COT）',
    signal: '黄金期货投机（管理资金）净多头，拥挤程度 / 挤压风险。',
    trigger: '极端净多（COT 指数高 / 占未平仓量比高）为拥挤多头，实际收益率 / 美元冲击下易洗盘；从极端急剧平仓为投降 / 最终买入区。',
    reading: '管理资金净多 +92,294 张（中性，指数 11）',
    readingDate: '2026年12月1日',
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

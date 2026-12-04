<script setup lang="ts">
import { computed } from 'vue'
import { GOLD_LATEST, GOLD_SERIES, type GoldSeriesPoint } from '../gold-price-data'

// 视觉语言参照 InstitutionalIndicatorsBoard：ii-snapshot 卡片、ii-note 说明、
// 蓝 #2563eb / 绿 #16a34a / 红 #dc2626 三色、var(--vp-c-*) 主题变量。

const latest = GOLD_LATEST
const points = GOLD_SERIES

function fmtPrice(v: number): string {
  return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function fmtInt(v: number): string {
  return v.toLocaleString('en-US')
}

function fmtChg(v: number | undefined): string {
  if (v === undefined) return '—'
  return (v > 0 ? '+' : '') + String(v) + '%'
}

function fmtBp(bp: number): string {
  return (bp > 0 ? '+' : '') + bp + 'bp'
}

function fmtDay(iso: string): string {
  return iso.slice(5)
}

function fmtCnDate(iso: string): string {
  const [, m, d] = iso.split('-')
  return `${Number(m)}月${Number(d)}日`
}

function chgClass(v: number | undefined): string {
  if (v === undefined || v === 0) return ''
  return v > 0 ? 'gp-up' : 'gp-down'
}

// ---- 双线折线图：横轴按日历天（起止随数据末点滚动），11-11 无数据、折线直接连接前后两天 ----
const DAY_MS = 86400000
const START_MS = Date.parse('2026-11-07T00:00:00Z')
const TOTAL_DAYS = Math.round((Date.parse(points[points.length - 1].date + 'T00:00:00Z') - START_MS) / DAY_MS)
const W = 720
const H = 300
const PAD_L = 62
const PAD_R = 62
const PAD_T = 16
const PAD_B = 30
const PLOT_W = W - PAD_L - PAD_R
const PLOT_H = H - PAD_T - PAD_B

const xOf = (iso: string): number =>
  PAD_L + ((Date.parse(iso + 'T00:00:00Z') - START_MS) / DAY_MS / TOTAL_DAYS) * PLOT_W

function makeScale(values: number[]): { lo: number; hi: number } {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const pad = (max - min) * 0.06
  return { lo: min - pad, hi: max + pad }
}

const domScale = makeScale(points.map((p) => p.domestic.price))
const intlScale = makeScale(points.map((p) => p.intl.price))
const yDom = (v: number): number => PAD_T + (1 - (v - domScale.lo) / (domScale.hi - domScale.lo)) * PLOT_H
const yIntl = (v: number): number => PAD_T + (1 - (v - intlScale.lo) / (intlScale.hi - intlScale.lo)) * PLOT_H

const domPath = computed(() =>
  points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(p.date).toFixed(1)},${yDom(p.domestic.price).toFixed(1)}`).join(' ')
)
const intlPath = computed(() =>
  points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(p.date).toFixed(1)},${yIntl(p.intl.price).toFixed(1)}`).join(' ')
)

const domTicks = computed(() => [0, 1, 2, 3].map((i) => domScale.lo + ((domScale.hi - domScale.lo) * i) / 3))
const intlTicks = computed(() => [0, 1, 2, 3].map((i) => intlScale.lo + ((intlScale.hi - intlScale.lo) * i) / 3))
const xLabels = computed(() => {
  const ds: number[] = []
  for (let d = 0; d <= TOTAL_DAYS; d += 5) ds.push(d)
  if (ds[ds.length - 1] !== TOTAL_DAYS) ds.push(TOTAL_DAYS)
  return ds.map((d) => ({ x: PAD_L + (d / TOTAL_DAYS) * PLOT_W, label: fmtDay(new Date(START_MS + d * DAY_MS).toISOString().slice(0, 10)) }))
})

// ---- 数据表：按日历天展开，11-11 留空；最新在前 ----
const tableRows = computed(() => {
  const rows: { date: string; point: GoldSeriesPoint | null }[] = []
  for (let d = 0; d <= TOTAL_DAYS; d++) {
    const iso = new Date(START_MS + d * DAY_MS).toISOString().slice(0, 10)
    rows.push({ date: iso, point: points.find((p) => p.date === iso) ?? null })
  }
  return rows.reverse()
})

const YIELDS = computed(() => [
  { label: '3个月', pct: latest.yields.m3.pct, bp: latest.yields.m3.bp },
  { label: '2年期', pct: latest.yields.y2.pct, bp: latest.yields.y2.bp },
  { label: '5年期', pct: latest.yields.y5.pct, bp: latest.yields.y5.bp },
  { label: '10年期', pct: latest.yields.y10.pct, bp: latest.yields.y10.bp },
  { label: '30年期', pct: latest.yields.y30.pct, bp: latest.yields.y30.bp }
])
</script>

<template>
  <div class="gp-board">
    <section class="gp-snapshot" aria-label="最新收盘快照">
      <h2 class="gp-snapshot-title">最新收盘 · {{ fmtCnDate(latest.date) }}</h2>
      <dl class="gp-snapshot-grid">
        <div class="gp-snapshot-item">
          <dt>国内金价</dt>
          <dd>{{ fmtPrice(latest.domestic.price) }} 元/克</dd>
          <dd class="gp-snapshot-chg" :class="chgClass(latest.domestic.chgPct)">{{ fmtChg(latest.domestic.chgPct) }}</dd>
        </div>
        <div class="gp-snapshot-item">
          <dt>黄金9999</dt>
          <dd>{{ fmtPrice(latest.au9999.price) }} 元/克</dd>
          <dd class="gp-snapshot-chg" :class="chgClass(latest.au9999.chgPct)">{{ fmtChg(latest.au9999.chgPct) }}</dd>
        </div>
        <div class="gp-snapshot-item">
          <dt>国际金价</dt>
          <dd>{{ fmtPrice(latest.intl.price) }} 美元/盎司</dd>
          <dd class="gp-snapshot-chg" :class="chgClass(latest.intl.chgPct)">{{ fmtChg(latest.intl.chgPct) }}（盘中价）</dd>
        </div>
      </dl>
      <p class="gp-note">国内金价为当日收盘价；国际金价此时为盘中价（美盘未收）。</p>
    </section>

    <section class="gp-chart" aria-label="金价走势图">
      <h2 class="gp-section-title">金价走势</h2>
      <figure class="gp-figure">
        <figcaption>国内金价与国际金价（{{ points[0].date }} → {{ latest.date }}）</figcaption>
        <div class="gp-legend">
          <span><i class="gp-dot-line gp-dom"></i>国内金价（元/克，左轴）</span>
          <span><i class="gp-dot-line gp-intl"></i>国际金价（美元/盎司，右轴）</span>
        </div>
        <svg class="gp-svg" :viewBox="`0 0 ${W} ${H}`" role="img" :aria-label="`国内金价与国际金价双线折线图：2026年${fmtCnDate(points[0].date)}至${fmtCnDate(latest.date)}，11月11日无数据`">
          <g v-for="t in domTicks" :key="'g' + t">
            <line :x1="PAD_L" :y1="yDom(t)" :x2="W - PAD_R" :y2="yDom(t)" class="gp-grid" />
            <text :x="PAD_L - 8" :y="yDom(t) + 4" class="gp-axis-text" text-anchor="end">{{ fmtInt(Math.round(t)) }}</text>
          </g>
          <g v-for="t in intlTicks" :key="'r' + t">
            <text :x="W - PAD_R + 8" :y="yIntl(t) + 4" class="gp-axis-text" text-anchor="start">{{ fmtInt(Math.round(t)) }}</text>
          </g>
          <g v-for="x in xLabels" :key="x.label">
            <text :x="x.x" :y="H - 8" class="gp-axis-text" text-anchor="middle">{{ x.label }}</text>
          </g>
          <path :d="intlPath" class="gp-line gp-line-intl" />
          <path :d="domPath" class="gp-line gp-line-dom" />
          <circle v-for="p in points" :key="'d' + p.date" :cx="xOf(p.date)" :cy="yDom(p.domestic.price)" r="3" class="gp-point gp-point-dom" />
          <circle v-for="p in points" :key="'i' + p.date" :cx="xOf(p.date)" :cy="yIntl(p.intl.price)" r="3" class="gp-point gp-point-intl" />
        </svg>
        <p class="gp-note">11月11日无数据，折线直接连接前后两天；双轴刻度不同，比较两条线的高低没有意义，只看各自走势。</p>
      </figure>
    </section>

    <section class="gp-yields" aria-label="最新美债收益率">
      <h2 class="gp-section-title">美债收益率 · {{ fmtCnDate(latest.date) }}（上个交易日收盘）</h2>
      <table class="gp-table">
        <thead>
          <tr>
            <th>期限</th>
            <th>收益率</th>
            <th>单日变动</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="y in YIELDS" :key="y.label">
            <td>{{ y.label }}</td>
            <td>{{ y.pct.toFixed(2) }}%</td>
            <td :class="chgClass(y.bp)">{{ fmtBp(y.bp) }}</td>
          </tr>
          <tr>
            <td>2s10s 利差</td>
            <td>{{ latest.yields.spread2s10sBp }}bp</td>
            <td>—</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="gp-rows" aria-label="防御股与加密货币">
      <h2 class="gp-section-title">防御股与加密货币 · {{ fmtCnDate(latest.date) }}</h2>
      <div class="gp-rows-grid">
        <div class="gp-row-group">
          <h3>防御股（上个交易日收盘）</h3>
          <dl>
            <div>
              <dt>BRKB</dt>
              <dd>{{ fmtPrice(latest.stocks.brkb.price) }} 美元 <span :class="chgClass(latest.stocks.brkb.chgPct)">{{ fmtChg(latest.stocks.brkb.chgPct) }}</span></dd>
            </div>
            <div>
              <dt>COST</dt>
              <dd>{{ fmtPrice(latest.stocks.cost.price) }} 美元 <span :class="chgClass(latest.stocks.cost.chgPct)">{{ fmtChg(latest.stocks.cost.chgPct) }}</span></dd>
            </div>
          </dl>
        </div>
        <div class="gp-row-group">
          <h3>加密货币（24小时）</h3>
          <dl>
            <div>
              <dt>BTC</dt>
              <dd>{{ fmtInt(latest.crypto.btc.price) }} 美元 <span :class="chgClass(latest.crypto.btc.chg24Pct)">{{ fmtChg(latest.crypto.btc.chg24Pct) }}</span></dd>
            </div>
            <div>
              <dt>ETH</dt>
              <dd>{{ fmtInt(latest.crypto.eth.price) }} 美元 <span :class="chgClass(latest.crypto.eth.chg24Pct)">{{ fmtChg(latest.crypto.eth.chg24Pct) }}</span></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <section v-if="latest.sentiment" class="gp-sentiment" aria-label="市场情绪">
      <h2 class="gp-section-title">市场情绪 · {{ fmtCnDate(latest.date) }}</h2>
      <dl class="gp-snapshot-grid">
        <div class="gp-snapshot-item">
          <dt>恐贪指数</dt>
          <dd>{{ latest.sentiment.fearGreed.value }}（{{ latest.sentiment.fearGreed.label }}）</dd>
        </div>
        <div class="gp-snapshot-item">
          <dt>VIX</dt>
          <dd>{{ latest.sentiment.vix.value }} <span :class="chgClass(latest.sentiment.vix.chgPct)">{{ fmtChg(latest.sentiment.vix.chgPct) }}</span></dd>
        </div>
        <div class="gp-snapshot-item">
          <dt>标普500 前瞻市盈率</dt>
          <dd>{{ latest.sentiment.sp500.fwdPE }} 倍</dd>
        </div>
        <div class="gp-snapshot-item">
          <dt>标普500 前瞻 EPS</dt>
          <dd>{{ latest.sentiment.sp500.fwdEPS }} 美元</dd>
        </div>
      </dl>
    </section>

    <section class="gp-history" :aria-label="`近 ${TOTAL_DAYS} 天数据表`">
      <h2 class="gp-section-title">近 {{ TOTAL_DAYS }} 天数据</h2>
      <table class="gp-table">
        <thead>
          <tr>
            <th>日期</th>
            <th>国内金价（元/克）</th>
            <th>黄金9999（元/克）</th>
            <th>国际金价（美元/盎司）</th>
            <th>国内涨跌</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in tableRows" :key="row.date">
            <td>{{ fmtDay(row.date) }}</td>
            <template v-if="row.point">
              <td>{{ fmtPrice(row.point.domestic.price) }}</td>
              <td>{{ fmtPrice(row.point.au9999.price) }}</td>
              <td>{{ fmtPrice(row.point.intl.price) }}</td>
              <td :class="chgClass(row.point.domestic.chgPct)">{{ fmtChg(row.point.domestic.chgPct) }}</td>
            </template>
            <template v-else>
              <td>—</td>
              <td>—</td>
              <td>—</td>
              <td>无数据</td>
            </template>
          </tr>
        </tbody>
      </table>
      <p class="gp-note">11月9日、11月10日两点取自早报，其余取收盘值；11月11日无数据。</p>
    </section>
  </div>
</template>

<style scoped>
.gp-board {
  margin: 24px 0;
}

.gp-snapshot {
  margin-bottom: 24px;
  padding: 16px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.gp-snapshot-title {
  margin: 0 0 4px;
  border: none;
  padding: 0;
  font-size: 17px;
  line-height: 1.5;
}

.gp-section-title {
  margin: 0 0 12px;
  border: none;
  padding: 0;
  font-size: 17px;
  line-height: 1.5;
}

.gp-note {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.6;
}

.gp-snapshot-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin: 14px 0;
}

@media (max-width: 720px) {
  .gp-snapshot-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.gp-snapshot-item {
  padding: 10px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}

.gp-snapshot-item dt {
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
}

.gp-snapshot-item dd {
  margin: 2px 0 0;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.5;
}

.gp-snapshot-item dd.gp-snapshot-chg {
  font-size: 13px;
}

.gp-up {
  color: #16a34a;
}

.gp-down {
  color: #dc2626;
}

.gp-chart,
.gp-yields,
.gp-rows,
.gp-sentiment,
.gp-history {
  margin-bottom: 24px;
}

.gp-figure {
  margin: 0;
  padding: 16px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.gp-figure figcaption {
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
}

.gp-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 8px;
  color: var(--vp-c-text-2);
  font-size: 13px;
}

.gp-dot-line {
  display: inline-block;
  width: 18px;
  height: 3px;
  margin-right: 6px;
  vertical-align: middle;
  border-radius: 2px;
}

.gp-dot-line.gp-dom {
  background: #2563eb;
}

.gp-dot-line.gp-intl {
  background: #16a34a;
}

.gp-svg {
  display: block;
  width: 100%;
  height: auto;
}

.gp-grid {
  stroke: var(--vp-c-divider);
  stroke-width: 1;
}

.gp-axis-text {
  fill: var(--vp-c-text-2);
  font-size: 11px;
}

.gp-line {
  fill: none;
  stroke-width: 2;
}

.gp-line-dom {
  stroke: #2563eb;
}

.gp-line-intl {
  stroke: #16a34a;
}

.gp-point-dom {
  fill: #2563eb;
}

.gp-point-intl {
  fill: #16a34a;
}

.gp-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.gp-table th,
.gp-table td {
  padding: 8px 10px;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: right;
}

.gp-table th:first-child,
.gp-table td:first-child {
  text-align: left;
}

.gp-table th {
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 600;
}

.gp-rows-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 720px) {
  .gp-rows-grid {
    grid-template-columns: 1fr;
  }
}

.gp-row-group {
  padding: 16px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.gp-row-group h3 {
  margin: 0 0 8px;
  border: none;
  padding: 0;
  font-size: 14px;
}

.gp-row-group dl {
  margin: 0;
}

.gp-row-group dl > div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 0;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 14px;
}

.gp-row-group dl > div:last-child {
  border-bottom: none;
}

.gp-row-group dt {
  color: var(--vp-c-text-2);
  font-weight: 600;
}

.gp-row-group dd {
  margin: 0;
  font-weight: 700;
}
</style>

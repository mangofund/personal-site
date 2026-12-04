<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  BREADTH_SENTIMENT_BARS,
  CHART_DEGREE_INPUT,
  CREDIT_SPREAD_BANDS,
  CREDIT_SPREAD_VALUE,
  INSTITUTIONAL_INDICATOR_ENTRIES,
  INSTITUTIONAL_INDICATOR_GROUPS,
  MACRO_TEMPERATURE_BARS,
  REGIME_NOTE,
  REGIME_SUMMARY,
  SNAPSHOT_READINGS,
  VALUATION_BARS,
  VIX_BANDS,
  VIX_VALUE,
  type ChartDegreeStatus,
  type IndicatorGroupCode,
  type InstitutionalIndicatorEntry
} from '../institutional-indicators-data'

type GroupFilter = IndicatorGroupCode | 'all'

// 分档图当前值竖线位置（空间坐标）：VIX 刻度 8px/单位，18.46 → 148；
// 高收益利差刻度 32px/百分点，3.48 → 111。
const vixMarkerX = Math.round(VIX_VALUE * 8)
const creditMarkerX = Math.round(CREDIT_SPREAD_VALUE * 32)

// 图表「当前程度」：与机构指标空间同规则。参与卡片状态来自 CHART_DEGREE_INPUT，
// 乐观 +1、正常 0、警告 −1，等权均值；未知（null）不计。
// m≥+0.5 乐观、+0.2≤m<+0.5 偏乐观、−0.2<m<+0.2 正常、−0.5<m≤−0.2 悲观、m≤−0.5 危险。
interface ChartDegree {
  label: string
  className: string
  warn: number
  normal: number
  good: number
}

function chartDegree(cards: { code: string; status: ChartDegreeStatus }[]): ChartDegree {
  let warn = 0
  let normal = 0
  let good = 0
  for (const c of cards) {
    if (c.status === 'warn') warn++
    else if (c.status === 'normal') normal++
    else if (c.status === 'good') good++
  }
  const n = warn + normal + good
  if (n === 0) return { label: '未知', className: 'ii-deg-w', warn, normal, good }
  const m = (good - warn) / n
  if (m >= 0.5) return { label: '乐观', className: 'ii-deg-g', warn, normal, good }
  if (m >= 0.2) return { label: '偏乐观', className: 'ii-deg-lg', warn, normal, good }
  if (m > -0.2) return { label: '正常', className: 'ii-deg-w', warn, normal, good }
  if (m > -0.5) return { label: '悲观', className: 'ii-deg-a', warn, normal, good }
  return { label: '危险', className: 'ii-deg-r', warn, normal, good }
}

const vixDegree = computed(() => chartDegree(CHART_DEGREE_INPUT.vix))
const creditDegree = computed(() => chartDegree(CHART_DEGREE_INPUT.credit))
const breadthDegree = computed(() => chartDegree(CHART_DEGREE_INPUT.breadth))
const valuationDegree = computed(() => chartDegree(CHART_DEGREE_INPUT.valuation))
const macroDegree = computed(() => chartDegree(CHART_DEGREE_INPUT.macro))
const liquidityDegree = computed(() => chartDegree(CHART_DEGREE_INPUT.liquidity))

const search = ref('')
const group = ref<GroupFilter>('all')
const onlyNoFree = ref(false)

const groupCounts = computed(() => {
  const counts: Record<string, number> = { all: INSTITUTIONAL_INDICATOR_ENTRIES.length }
  for (const g of INSTITUTIONAL_INDICATOR_GROUPS) {
    counts[g.code] = INSTITUTIONAL_INDICATOR_ENTRIES.filter((e) => e.groupCode === g.code).length
  }
  counts.noFree = INSTITUTIONAL_INDICATOR_ENTRIES.filter((e) => e.noFreeSource).length
  return counts
})

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return INSTITUTIONAL_INDICATOR_ENTRIES.filter((entry) => {
    if (group.value !== 'all' && entry.groupCode !== group.value) return false
    if (onlyNoFree.value && !entry.noFreeSource) return false
    if (!q) return true
    return [entry.name, entry.signal, entry.trigger, entry.reading ?? '', entry.source, entry.detail ?? '']
      .join(' ')
      .toLowerCase()
      .includes(q)
  })
})

function groupLabel(code: IndicatorGroupCode): string {
  return INSTITUTIONAL_INDICATOR_GROUPS.find((g) => g.code === code)?.label ?? code
}

function hostOf(value: string): string {
  try {
    return new URL(value).hostname.replace(/^www\./, '')
  } catch {
    return value
  }
}
</script>

<template>
  <div class="ii-board">
    <section class="ii-snapshot" aria-label="关键读数快照">
      <h2 class="ii-snapshot-title">当前状态：{{ REGIME_SUMMARY }}</h2>
      <p class="ii-note">{{ REGIME_NOTE }}</p>
      <dl class="ii-snapshot-grid">
        <div v-for="item in SNAPSHOT_READINGS" :key="item.label" class="ii-snapshot-item">
          <dt>{{ item.label }}</dt>
          <dd>{{ item.value }}</dd>
          <dd class="ii-snapshot-date">{{ item.note }}</dd>
        </div>
      </dl>
      <p class="ii-note">以上为最新简报读数，非实时；日更指标每天变，周更 / 月更指标按公布节奏更新。</p>
    </section>

    <section class="ii-charts" aria-label="图表">
      <h2 class="ii-charts-title">图表 · 当前程度</h2>
      <div class="ii-chart-grid">
        <figure class="ii-chart">
          <div class="ii-chart-head">
            <h4>VIX {{ VIX_VALUE }}</h4>
            <span class="ii-deg" :class="vixDegree.className"
              >当前程度：{{ vixDegree.label }}（警告 {{ vixDegree.warn }} · 正常 {{ vixDegree.normal }} ·
              乐观 {{ vixDegree.good }}）</span
            >
          </div>
          <p class="ii-chart-sub">分档：&lt;15 平静 · 15–20 正常 · 20–25 偏高 · &gt;25 压力（刻度 0–40）</p>
          <svg
            class="ii-band-chart"
            viewBox="0 0 320 54"
            role="img"
            :aria-label="`VIX 分档图：当前 ${VIX_VALUE}，处于 15–20 正常档`"
          >
            <defs>
              <clipPath id="ii-vix-clip"><rect x="0" y="18" width="320" height="14" rx="4" /></clipPath>
            </defs>
            <g clip-path="url(#ii-vix-clip)">
              <rect
                v-for="b in VIX_BANDS"
                :key="b.label"
                :x="b.min * 8"
                y="18"
                :width="(b.max - b.min) * 8"
                height="14"
                :fill="b.color"
              />
            </g>
            <line :x1="vixMarkerX" y1="6" :x2="vixMarkerX" y2="42" class="ii-band-marker" />
            <text :x="vixMarkerX" y="52" class="ii-band-value" text-anchor="middle">{{ VIX_VALUE }}</text>
          </svg>
        </figure>
        <figure class="ii-chart">
          <div class="ii-chart-head">
            <h4>高收益利差 ≈{{ CREDIT_SPREAD_VALUE }}%</h4>
            <span class="ii-deg" :class="creditDegree.className"
              >当前程度：{{ creditDegree.label }}（警告 {{ creditDegree.warn }} · 正常
              {{ creditDegree.normal }} · 乐观 {{ creditDegree.good }}）</span
            >
          </div>
          <p class="ii-chart-sub">分档：&lt;3% 过紧 · 3–5% 正常 · 5–8% 压力 · &gt;8% 危机（刻度 0–10%）</p>
          <svg
            class="ii-band-chart"
            viewBox="0 0 320 54"
            role="img"
            :aria-label="`高收益利差分档图：当前约 ${CREDIT_SPREAD_VALUE}%，处于 3–5% 正常档`"
          >
            <defs>
              <clipPath id="ii-credit-clip"><rect x="0" y="18" width="320" height="14" rx="4" /></clipPath>
            </defs>
            <g clip-path="url(#ii-credit-clip)">
              <rect
                v-for="b in CREDIT_SPREAD_BANDS"
                :key="b.label"
                :x="b.min * 32"
                y="18"
                :width="(b.max - b.min) * 32"
                height="14"
                :fill="b.color"
              />
            </g>
            <line :x1="creditMarkerX" y1="6" :x2="creditMarkerX" y2="42" class="ii-band-marker" />
            <text :x="creditMarkerX" y="52" class="ii-band-value" text-anchor="middle"
              >≈{{ CREDIT_SPREAD_VALUE }}%</text
            >
          </svg>
        </figure>
        <figure class="ii-chart">
          <div class="ii-chart-head">
            <h4>广度与仓位</h4>
            <span class="ii-deg" :class="breadthDegree.className"
              >当前程度：{{ breadthDegree.label }}（警告 {{ breadthDegree.warn }} · 正常
              {{ breadthDegree.normal }} · 乐观 {{ breadthDegree.good }}）</span
            >
          </div>
          <p class="ii-chart-sub">0–100%，附各自警戒线（竖线）</p>
          <div v-for="b in BREADTH_SENTIMENT_BARS" :key="b.label" class="ii-bar-row">
            <span class="ii-bar-label">{{ b.label }}</span>
            <span class="ii-bar-track">
              <span class="ii-bar-fill" :style="{ width: b.pos + '%', background: b.fill }"></span>
              <span v-if="b.tick !== undefined" class="ii-bar-tick" :style="{ left: b.tick + '%' }"></span>
            </span>
            <span class="ii-bar-value">{{ b.display }}</span>
          </div>
        </figure>
        <figure class="ii-chart">
          <div class="ii-chart-head">
            <h4>估值</h4>
            <span class="ii-deg" :class="valuationDegree.className"
              >当前程度：{{ valuationDegree.label }}（警告 {{ valuationDegree.warn }} · 正常
              {{ valuationDegree.normal }} · 乐观 {{ valuationDegree.good }}）</span
            >
          </div>
          <p class="ii-chart-sub">相对自身均值的位置</p>
          <div v-for="b in VALUATION_BARS" :key="b.label" class="ii-bar-row">
            <span class="ii-bar-label">{{ b.label }}</span>
            <span class="ii-bar-track">
              <span class="ii-bar-fill" :style="{ width: b.pos + '%', background: b.fill }"></span>
            </span>
            <span class="ii-bar-value">{{ b.display }}</span>
          </div>
        </figure>
        <figure class="ii-chart">
          <div class="ii-chart-head">
            <h4>宏观温度</h4>
            <span class="ii-deg" :class="macroDegree.className"
              >当前程度：{{ macroDegree.label }}（警告 {{ macroDegree.warn }} · 正常
              {{ macroDegree.normal }} · 乐观 {{ macroDegree.good }}）</span
            >
          </div>
          <p class="ii-chart-sub">附各自警戒线（竖线）</p>
          <div v-for="b in MACRO_TEMPERATURE_BARS" :key="b.label" class="ii-bar-row">
            <span class="ii-bar-label">{{ b.label }}</span>
            <span class="ii-bar-track">
              <span class="ii-bar-fill" :style="{ width: b.pos + '%', background: b.fill }"></span>
              <span v-if="b.tick !== undefined" class="ii-bar-tick" :style="{ left: b.tick + '%' }"></span>
            </span>
            <span class="ii-bar-value">{{ b.display }}</span>
          </div>
        </figure>
        <figure class="ii-chart">
          <div class="ii-chart-head">
            <h4>净流动性 $5.77 万亿</h4>
            <span class="ii-deg" :class="liquidityDegree.className"
              >当前程度：{{ liquidityDegree.label }}（警告 {{ liquidityDegree.warn }} · 正常
              {{ liquidityDegree.normal }} · 乐观 {{ liquidityDegree.good }}）</span
            >
          </div>
          <p class="ii-chart-sub">美联储资产 − TGA − 逆回购（万亿美元）</p>
          <svg
            class="ii-waterfall"
            viewBox="0 0 320 92"
            role="img"
            aria-label="净流动性瀑布图：美联储资产 6.74 万亿美元减去财政部一般账户 0.96 万亿美元与隔夜逆回购约 0.00 万亿美元，等于净流动性 5.77 万亿美元"
          >
            <line x1="0" y1="70" x2="320" y2="70" class="ii-wf-axis" />
            <rect x="10" y="14" width="62" height="56" fill="#0d7a4d" />
            <rect x="92" y="58" width="62" height="12" fill="#c94a3a" />
            <rect x="174" y="68" width="62" height="2" fill="#888888" />
            <rect x="248" y="22" width="62" height="48" fill="#0d5c46" />
            <text x="41" y="10" class="ii-wf-value" text-anchor="middle">6.74</text>
            <text x="123" y="54" class="ii-wf-value" text-anchor="middle">−0.96</text>
            <text x="205" y="64" class="ii-wf-value" text-anchor="middle">−0.00</text>
            <text x="279" y="18" class="ii-wf-value" text-anchor="middle">5.77</text>
            <text x="41" y="84" class="ii-wf-label" text-anchor="middle">资产</text>
            <text x="123" y="84" class="ii-wf-label" text-anchor="middle">TGA</text>
            <text x="205" y="84" class="ii-wf-label" text-anchor="middle">逆回购</text>
            <text x="279" y="84" class="ii-wf-label" text-anchor="middle">净流动性</text>
          </svg>
        </figure>
      </div>
      <p class="ii-note">以上图表按最新简报读数绘制，非实时。</p>
    </section>

    <div class="ii-toolbar">
      <label class="ii-search">
        <span class="ii-search-label">搜索</span>
        <input v-model="search" type="search" placeholder="搜指标名、信号或触发线，例如：VIX、利差、仓位" />
      </label>

      <div class="skill-sort" role="group" aria-label="分组">
        <button
          type="button"
          class="skill-sort-option"
          :class="{ 'is-active': group === 'all' }"
          :aria-pressed="group === 'all'"
          @click="group = 'all'"
        >
          全部 {{ groupCounts.all }}
        </button>
        <button
          v-for="g in INSTITUTIONAL_INDICATOR_GROUPS"
          :key="g.code"
          type="button"
          class="skill-sort-option"
          :class="{ 'is-active': group === g.code }"
          :aria-pressed="group === g.code"
          @click="group = g.code"
        >
          {{ g.label }} {{ groupCounts[g.code] }}
        </button>
      </div>

      <div class="skill-sort" role="group" aria-label="免费来源">
        <button
          type="button"
          class="skill-sort-option"
          :class="{ 'is-active': !onlyNoFree }"
          :aria-pressed="!onlyNoFree"
          @click="onlyNoFree = false"
        >
          全部来源
        </button>
        <button
          type="button"
          class="skill-sort-option"
          :class="{ 'is-active': onlyNoFree }"
          :aria-pressed="onlyNoFree"
          @click="onlyNoFree = true"
        >
          无免费实时源 {{ groupCounts.noFree }}
        </button>
      </div>
    </div>

    <p class="ii-count">共 {{ filtered.length }} 个指标</p>

    <p v-if="filtered.length === 0" class="ii-note">没有符合条件的指标，换个关键词或分组试试。</p>

    <div v-else class="ii-grid">
      <article v-for="entry in filtered" :key="entry.code" class="ii-card">
        <header class="ii-card-head">
          <span class="ii-code">{{ entry.code }}</span>
          <span class="ii-group-tag">{{ groupLabel(entry.groupCode) }}</span>
          <span class="ii-tier-tag" :class="entry.tier === 'S' ? 'ii-tier-s' : 'ii-tier-a'">{{
            entry.tier === 'S' ? 'S 级 · 核心' : 'A 级 · 参考'
          }}</span>
          <span v-if="entry.noFreeSource" class="ii-nofree-tag">无免费实时源</span>
        </header>
        <h3 class="ii-name">{{ entry.name }}</h3>
        <p class="ii-signal">{{ entry.signal }}</p>
        <dl class="ii-fields">
          <div>
            <dt>买卖触发线</dt>
            <dd>{{ entry.trigger }}</dd>
          </div>
          <div>
            <dt>最新读数</dt>
            <dd>
              <template v-if="entry.reading">
                {{ entry.reading }}
                <span v-if="entry.readingDate" class="ii-reading-date">（{{ entry.readingDate }}）</span>
              </template>
              <span v-else class="ii-no-reading">报告未收录当前读数，见免费来源</span>
            </dd>
          </div>
          <div>
            <dt>免费来源</dt>
            <dd>
              {{ entry.source }}
              <a
                v-if="entry.sourceUrl"
                :href="entry.sourceUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ hostOf(entry.sourceUrl) }}
              </a>
              <span v-if="entry.sourceNote" class="ii-source-note">{{ entry.sourceNote }}</span>
            </dd>
          </div>
          <div>
            <dt>更新频率</dt>
            <dd>{{ entry.updateFreq }}</dd>
          </div>
        </dl>
        <details v-if="entry.detail" class="ii-detail">
          <summary>详细口径</summary>
          <p>{{ entry.detail }}</p>
        </details>
      </article>
    </div>
  </div>
</template>

<style scoped>
.ii-board {
  margin: 24px 0;
}

.ii-snapshot {
  margin-bottom: 24px;
  padding: 16px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.ii-snapshot-title {
  margin: 0 0 4px;
  border: none;
  padding: 0;
  font-size: 17px;
  line-height: 1.5;
}

.ii-note {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.6;
}

.ii-snapshot-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin: 14px 0;
}

@media (max-width: 720px) {
  .ii-snapshot-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.ii-snapshot-item {
  padding: 10px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}

.ii-snapshot-item dt {
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
}

.ii-snapshot-item dd {
  margin: 2px 0 0;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.5;
}

.ii-snapshot-item dd.ii-snapshot-date {
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 400;
}

.ii-toolbar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 8px;
}

.ii-toolbar .skill-sort {
  align-self: flex-start;
  flex-wrap: wrap;
}

.ii-search {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ii-search-label {
  flex: 0 0 auto;
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 600;
}

.ii-search input {
  flex: 1;
  min-width: 0;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-family: inherit;
  font-size: 14px;
}

.ii-search input:focus {
  border-color: var(--vp-c-brand-1);
  outline: none;
}

.ii-count {
  margin: 12px 0;
  color: var(--vp-c-text-2);
  font-size: 13px;
}

.ii-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 720px) {
  .ii-grid {
    grid-template-columns: 1fr;
  }
}

.ii-card {
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.ii-card-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.ii-code {
  color: var(--vp-c-text-3);
  font-size: 12px;
  font-weight: 700;
}

.ii-group-tag,
.ii-nofree-tag {
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.7;
}

.ii-group-tag {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
}

.ii-nofree-tag {
  background: #fef3c7;
  color: #92400e;
}

.dark .ii-nofree-tag {
  background: rgba(146, 64, 14, 0.3);
  color: #fcd34d;
}

.ii-tier-tag {
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.7;
}

.ii-tier-s {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.ii-tier-a {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}

.ii-name {
  margin: 10px 0 6px;
  border: none;
  padding: 0;
  font-size: 16px;
  line-height: 1.5;
}

.ii-signal {
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 1.7;
}

.ii-fields {
  margin: 0;
  display: grid;
  gap: 8px;
}

.ii-fields > div {
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  gap: 10px;
  font-size: 13px;
  line-height: 1.6;
}

.ii-fields dt {
  color: var(--vp-c-text-2);
  font-weight: 600;
}

.ii-fields dd {
  margin: 0;
  overflow-wrap: anywhere;
}

.ii-reading-date,
.ii-source-note {
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.ii-no-reading {
  color: var(--vp-c-text-2);
}

.ii-detail {
  margin-top: 12px;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  font-size: 13px;
  line-height: 1.6;
}

.ii-detail summary {
  color: var(--vp-c-text-2);
  font-weight: 600;
  cursor: pointer;
}

.ii-charts {
  margin-bottom: 24px;
}

.ii-charts-title {
  margin: 0 0 12px;
  border: none;
  padding: 0;
  font-size: 17px;
  line-height: 1.5;
}

.ii-chart-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
  gap: 10px;
}

@media (max-width: 720px) {
  .ii-chart-grid {
    grid-template-columns: 1fr;
  }
}

.ii-chart {
  margin: 0;
  padding: 14px 16px;
  border: 1px solid #deded8;
  border-radius: 12px;
  background: #ffffff;
  color: #181b1e;
  font-family: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB',
    'Microsoft YaHei', sans-serif;
}

.ii-chart-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ii-chart-head h4 {
  margin: 0;
  padding: 0;
  border: none;
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.5;
  letter-spacing: normal;
}

.ii-deg {
  flex: 0 0 auto;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1.5;
  white-space: nowrap;
}

.ii-deg-r {
  background: #b3372c;
  color: #ffffff;
}

.ii-deg-g {
  background: #0d7a4d;
  color: #ffffff;
}

.ii-deg-w {
  background: #e9e9e4;
  border: 1px solid #deded8;
  color: #181b1e;
}

.ii-deg-lg {
  background: #7bc47a;
  color: #181b1e;
}

.ii-deg-a {
  background: #e6b93d;
  color: #181b1e;
}

.ii-chart-sub {
  margin: 4px 0 10px;
  color: #5b646c;
  font-size: 12.5px;
  line-height: 1.5;
}

.ii-band-chart {
  display: block;
  width: 100%;
  height: auto;
}

.ii-band-marker {
  stroke: #111111;
  stroke-width: 3;
}

.ii-band-value {
  fill: #181b1e;
  font-family: 'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 700;
}

.ii-bar-row {
  display: grid;
  grid-template-columns: 128px minmax(0, 1fr) 88px;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 12.5px;
  line-height: 1.5;
}

.ii-bar-row:last-child {
  margin-bottom: 0;
}

.ii-bar-label {
  color: #181b1e;
}

.ii-bar-track {
  position: relative;
  display: block;
  height: 10px;
  border-radius: 999px;
  background: #e9e9e4;
  overflow: visible;
}

.ii-bar-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
}

.ii-bar-tick {
  position: absolute;
  top: -2px;
  bottom: -2px;
  width: 2px;
  transform: translateX(-50%);
  background: #181b1e;
  opacity: 0.55;
}

.ii-bar-value {
  font-family: 'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-weight: 700;
  text-align: right;
  white-space: nowrap;
}

.ii-waterfall {
  width: 100%;
  height: auto;
}

.ii-wf-axis {
  stroke: #deded8;
  stroke-width: 1;
}

.ii-wf-value {
  fill: #181b1e;
  font-family: 'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 700;
}

.ii-wf-label {
  fill: #5b646c;
  font-size: 10px;
}

.ii-detail p {
  margin: 8px 0 0;
  color: var(--vp-c-text-2);
}
</style>

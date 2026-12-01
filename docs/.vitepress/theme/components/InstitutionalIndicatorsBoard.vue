<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  BREADTH_SENTIMENT_BARS,
  BRIEFING_COPY,
  BRIEFING_DATE,
  BRIEFING_SIGNALS,
  BRIEFING_TRIGGER,
  INSTITUTIONAL_INDICATOR_ENTRIES,
  INSTITUTIONAL_INDICATOR_GROUPS,
  LIQUIDITY_WATERFALL,
  REGIME_NOTE,
  REGIME_SUMMARY,
  SNAPSHOT_READINGS,
  VALUATION_BARS,
  VIX_BANDS,
  VIX_VALUE,
  type IndicatorGroupCode,
  type InstitutionalIndicatorEntry
} from '../institutional-indicators-data'

type GroupFilter = IndicatorGroupCode | 'all'

const search = ref('')
const group = ref<GroupFilter>('all')
const onlyNoFree = ref(false)
const copied = ref(false)

// 简报日期按中文显示（12月1日）；数据文件里仍存 ISO 日期，方便每日更新。
const briefingDateZh = computed(() => {
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(BRIEFING_DATE)
  return m ? `${Number(m[2])}月${Number(m[3])}日` : BRIEFING_DATE
})

async function copyBriefing() {
  try {
    await navigator.clipboard.writeText(BRIEFING_COPY)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = BRIEFING_COPY
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
  }
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}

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
    <section class="ii-briefing" aria-label="今日简报">
      <h2 class="ii-briefing-title">今日简报 · {{ briefingDateZh }}：{{ REGIME_SUMMARY }}</h2>
      <ul class="ii-briefing-list">
        <li v-for="s in BRIEFING_SIGNALS" :key="s">{{ s }}</li>
      </ul>
      <p class="ii-briefing-trigger">{{ BRIEFING_TRIGGER }}</p>
      <button type="button" class="ii-copy-btn" @click="copyBriefing">
        {{ copied ? '已复制' : '复制简报文字' }}
      </button>
    </section>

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
      <p class="ii-note">以上为 2026-12-01 调研时点值，非实时；日更指标每天变，周更 / 月更指标按公布节奏更新。</p>
    </section>

    <section class="ii-charts" aria-label="图表">
      <h2 class="ii-charts-title">图表</h2>
      <div class="ii-chart-grid">
        <figure class="ii-chart">
          <figcaption>VIX 分档：当前 21.96（11月30日收盘）</figcaption>
          <div class="ii-vix-scale">
            <div
              v-for="b in VIX_BANDS"
              :key="b.label"
              class="ii-vix-band"
              :style="{ width: ((b.max - b.min) / 40) * 100 + '%' }"
            >
              {{ b.label }}
            </div>
            <span class="ii-vix-marker" :style="{ left: (VIX_VALUE / 40) * 100 + '%' }">▲ 21.96</span>
          </div>
        </figure>
        <figure class="ii-chart">
          <figcaption>估值对比（倍）</figcaption>
          <div v-for="b in VALUATION_BARS" :key="b.label" class="ii-bar-row">
            <span class="ii-bar-label">{{ b.label }}</span>
            <span class="ii-bar-track"
              ><span class="ii-bar-fill" :style="{ width: (b.value / 40) * 100 + '%' }"></span
            ></span>
            <span class="ii-bar-value">{{ b.display }}</span>
          </div>
        </figure>
        <figure class="ii-chart">
          <figcaption>广度与情绪（0–100）</figcaption>
          <div v-for="b in BREADTH_SENTIMENT_BARS" :key="b.label" class="ii-bar-row">
            <span class="ii-bar-label">{{ b.label }}</span>
            <span class="ii-bar-track"
              ><span class="ii-bar-fill" :style="{ width: b.value + '%' }"></span
            ></span>
            <span class="ii-bar-value">{{ b.display }}</span>
          </div>
          <p class="ii-chart-note">AAII 与恐贪指数为 2026-12-01 公开页读数。</p>
        </figure>
        <figure class="ii-chart">
          <figcaption>净流动性瀑布（万亿美元，11月25日）</figcaption>
          <svg
            class="ii-waterfall"
            viewBox="0 0 560 240"
            role="img"
            aria-label="净流动性瀑布图：美联储资产 6.73 万亿美元减去财政部一般账户 0.90 万亿美元与隔夜逆回购约 0.00 万亿美元，等于净流动性 5.83 万亿美元"
          >
            <line x1="20" y1="210" x2="540" y2="210" class="ii-wf-axis" />
            <line x1="120" y1="27.3" x2="160" y2="27.3" class="ii-wf-link" />
            <line x1="250" y1="51.8" x2="290" y2="51.8" class="ii-wf-link" />
            <line x1="380" y1="51.8" x2="420" y2="51.8" class="ii-wf-link" />
            <rect x="30" y="27.3" width="90" height="182.7" fill="#2563eb" rx="4" />
            <rect x="160" y="27.3" width="90" height="24.4" fill="#dc2626" rx="4" />
            <rect x="290" y="49.8" width="90" height="2" fill="#9ca3af" />
            <rect x="420" y="51.8" width="90" height="158.2" fill="#16a34a" rx="4" />
            <text x="75" y="20" class="ii-wf-value" text-anchor="middle">6.73</text>
            <text x="205" y="20" class="ii-wf-value" text-anchor="middle">−0.90</text>
            <text x="335" y="44" class="ii-wf-value" text-anchor="middle">约 0.00</text>
            <text x="465" y="44" class="ii-wf-value" text-anchor="middle">5.83</text>
            <text x="75" y="228" class="ii-wf-label" text-anchor="middle">WALCL</text>
            <text x="205" y="228" class="ii-wf-label" text-anchor="middle">TGA</text>
            <text x="335" y="228" class="ii-wf-label" text-anchor="middle">RRP</text>
            <text x="465" y="228" class="ii-wf-label" text-anchor="middle">净流动性</text>
          </svg>
          <p class="ii-chart-note">
            {{ LIQUIDITY_WATERFALL[0].display }} − 0.90 − 0.00 =
            {{ LIQUIDITY_WATERFALL[3].display }}；RRP 约 3 亿美元，图中几乎看不见。
          </p>
        </figure>
      </div>
      <p class="ii-note">以上图表均为 2026-12-01 调研时点值，非实时。</p>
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

.ii-briefing {
  margin-bottom: 24px;
  padding: 16px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.ii-briefing-title {
  margin: 0 0 8px;
  border: none;
  padding: 0;
  font-size: 17px;
  line-height: 1.5;
}

.ii-briefing-list {
  margin: 0 0 8px;
  padding-left: 20px;
  font-size: 14px;
  line-height: 1.7;
}

.ii-briefing-trigger {
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 1.7;
}

.ii-copy-btn {
  height: 34px;
  padding: 0 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.ii-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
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
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 720px) {
  .ii-chart-grid {
    grid-template-columns: 1fr;
  }
}

.ii-chart {
  margin: 0;
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.ii-chart figcaption {
  margin-bottom: 12px;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.ii-bar-row {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr) 88px;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
  font-size: 13px;
  line-height: 1.5;
}

.ii-bar-label {
  color: var(--vp-c-text-2);
}

.ii-bar-track {
  display: block;
  height: 10px;
  border-radius: 999px;
  background: var(--vp-c-bg);
  overflow: hidden;
}

.ii-bar-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--vp-c-brand-1);
}

.ii-bar-value {
  font-weight: 700;
  text-align: right;
}

.ii-chart-note {
  margin: 8px 0 0;
  color: var(--vp-c-text-2);
  font-size: 12px;
  line-height: 1.6;
}

.ii-vix-scale {
  position: relative;
  display: flex;
  height: 36px;
  margin-top: 28px;
  border-radius: 8px;
  overflow: visible;
}

.ii-vix-band {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  background: var(--vp-c-bg);
  border-right: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
  text-align: center;
  line-height: 1.3;
  overflow: hidden;
}

.ii-vix-band:first-child {
  border-radius: 8px 0 0 8px;
}

.ii-vix-band:last-child {
  border-right: none;
  border-radius: 0 8px 8px 0;
}

.ii-vix-marker {
  position: absolute;
  top: -24px;
  transform: translateX(-50%);
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
}

.ii-waterfall {
  width: 100%;
  height: auto;
}

.ii-wf-axis {
  stroke: var(--vp-c-divider);
  stroke-width: 1;
}

.ii-wf-link {
  stroke: var(--vp-c-text-3);
  stroke-width: 1;
  stroke-dasharray: 4 3;
}

.ii-wf-value {
  fill: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 700;
}

.ii-wf-label {
  fill: var(--vp-c-text-2);
  font-size: 12px;
}

.ii-detail p {
  margin: 8px 0 0;
  color: var(--vp-c-text-2);
}
</style>

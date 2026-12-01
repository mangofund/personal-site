<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import radarData from '../../../radar/data/index.json'

interface EvidenceItem {
  source: string
  quote: string
  url: string
}

interface RadarItem {
  id: string
  week: string
  date: string
  issueUrl: string
  platforms: string[]
  gapType: string
  title: string
  targetProduct: string
  missingFeature: string
  evidence: EvidenceItem[]
  whyIncumbentMissed: string
  mvpPitch: string
  effort: string
  signalScore: number
  tags: string[]
}

interface RadarIssueMeta {
  week: string
  date: string
  mode: string
  model: string
  rawCount: number
  sourcesUsed: string[]
  summary: string
  itemCount: number
  issueUrl: string
}

const data = radarData as {
  updatedAt: string
  totalIssues: number
  totalItems: number
  issues: RadarIssueMeta[]
  items: RadarItem[]
}

const PLATFORM_OPTIONS = [
  { id: 'all', label: '全部平台' },
  { id: 'ios', label: 'iOS' },
  { id: 'android', label: 'Android' },
  { id: 'web', label: 'Web' },
  { id: 'extension', label: '浏览器插件' },
  { id: 'desktop', label: '桌面端' }
]

const GAP_TYPE_OPTIONS = [
  { id: 'all', label: '全部缺口' },
  { id: 'missing_feature', label: '功能缺失' },
  { id: 'bloated', label: '体验臃肿' },
  { id: 'cross_platform', label: '跨端断点' },
  { id: 'abandoned', label: '老品停更' }
]

const EFFORT_OPTIONS = [
  { id: 'all', label: '不限周期' },
  { id: 'weekend', label: '周末 MVP' },
  { id: '1-2-weeks', label: '1–2 周' },
  { id: 'month', label: '1 个月+' }
]

const PLATFORM_LABEL: Record<string, string> = {
  ios: 'iOS',
  android: 'Android',
  web: 'Web',
  extension: '插件',
  desktop: '桌面端'
}

const GAP_LABEL: Record<string, string> = {
  missing_feature: '功能缺失',
  abandoned: '老品停更',
  bloated: '体验臃肿',
  cross_platform: '跨端断点'
}

const EFFORT_LABEL: Record<string, string> = {
  weekend: '周末 MVP',
  '1-2-weeks': '1–2 周',
  month: '1 个月+'
}

const selectedPlatform = ref('all')
const selectedGapType = ref('all')
const selectedEffort = ref('all')
const selectedWeek = ref('all')
const keyword = ref('')

const latestIssue = computed(() => data.issues[0] ?? null)

const filteredItems = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return data.items.filter((item) => {
    if (selectedWeek.value !== 'all' && item.week !== selectedWeek.value) return false
    if (selectedPlatform.value !== 'all' && !item.platforms.includes(selectedPlatform.value)) return false
    if (selectedGapType.value !== 'all' && item.gapType !== selectedGapType.value) return false
    if (selectedEffort.value !== 'all' && item.effort !== selectedEffort.value) return false
    if (q) {
      const hay = [
        item.title,
        item.targetProduct,
        item.missingFeature,
        item.mvpPitch,
        ...(item.tags ?? [])
      ]
        .join(' ')
        .toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

function resetFilters() {
  selectedPlatform.value = 'all'
  selectedGapType.value = 'all'
  selectedEffort.value = 'all'
  selectedWeek.value = 'all'
  keyword.value = ''
}

function submitWorkUrl(id: string) {
  return withBase(`/unnoticed/?from=radar&idea=${encodeURIComponent(id)}`)
}
</script>

<template>
  <section class="radar-board">
    <header class="radar-hero">
      <div class="radar-hero-top">
        <span class="radar-kicker">GAP RADAR · 每周产品缺口观察</span>
        <span v-if="latestIssue" class="radar-meta-pill">
          最新 {{ latestIssue.week }} · 更新于 {{ data.updatedAt }}
        </span>
      </div>
      <h1 class="radar-heading">需求雷达</h1>
      <p class="radar-lead">
        每周从 App Store 2–3 星长评、GitHub 高赞 Feature Request、Hacker News、Reddit 与 V2EX
        公开反馈中筛选真实功能缺口。剔除纯情绪发泄，只保留有原始证据链、独立开发者切得动的产品机会。
      </p>
      <div v-if="latestIssue" class="radar-week-brief">
        <div class="radar-week-brief-label">本期观察（{{ latestIssue.week }}）</div>
        <p class="radar-week-brief-text">{{ latestIssue.summary }}</p>
        <div class="radar-week-brief-links">
          <a :href="withBase(latestIssue.issueUrl)" class="radar-inline-link">
            阅读 {{ latestIssue.week }} 完整周报全文 →
          </a>
          <a :href="withBase('/unnoticed/')" class="radar-inline-link">
            做好了？去「工具」提交作品 →
          </a>
        </div>
      </div>
    </header>

    <div class="radar-controls" role="region" aria-label="筛选条件">
      <div class="radar-filter-row">
        <span class="radar-filter-label">平台</span>
        <div class="radar-pills">
          <button
            v-for="opt in PLATFORM_OPTIONS"
            :key="opt.id"
            type="button"
            class="radar-pill"
            :class="{ 'is-active': selectedPlatform === opt.id }"
            @click="selectedPlatform = opt.id"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>

      <div class="radar-filter-row">
        <span class="radar-filter-label">缺口</span>
        <div class="radar-pills">
          <button
            v-for="opt in GAP_TYPE_OPTIONS"
            :key="opt.id"
            type="button"
            class="radar-pill"
            :class="{ 'is-active': selectedGapType === opt.id }"
            @click="selectedGapType = opt.id"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>

      <div class="radar-filter-row radar-filter-row-compact">
        <div class="radar-filter-group">
          <span class="radar-filter-label">周期</span>
          <div class="radar-pills">
            <button
              v-for="opt in EFFORT_OPTIONS"
              :key="opt.id"
              type="button"
              class="radar-pill"
              :class="{ 'is-active': selectedEffort === opt.id }"
              @click="selectedEffort = opt.id"
            >
              {{ opt.label }}
            </button>
          </div>
        </div>

        <div class="radar-search-wrap">
          <select
            v-if="data.issues.length > 1"
            v-model="selectedWeek"
            class="radar-select"
            aria-label="按期数筛选"
          >
            <option value="all">全部期数（{{ data.totalIssues }} 期）</option>
            <option v-for="iss in data.issues" :key="iss.week" :value="iss.week">
              {{ iss.week }}（{{ iss.itemCount }} 条）
            </option>
          </select>
          <input
            v-model="keyword"
            type="search"
            class="radar-search"
            placeholder="搜索产品名、功能关键词…"
            aria-label="搜索产品缺口"
          />
        </div>
      </div>

      <div class="radar-status-bar">
        <span>
          当前展示 <strong>{{ filteredItems.length }}</strong> / {{ data.totalItems }} 条真实缺口
        </span>
        <button
          v-if="
            selectedPlatform !== 'all' ||
            selectedGapType !== 'all' ||
            selectedEffort !== 'all' ||
            selectedWeek !== 'all' ||
            keyword.trim()
          "
          type="button"
          class="radar-reset-btn"
          @click="resetFilters"
        >
          重置筛选
        </button>
      </div>
    </div>

    <div v-if="filteredItems.length === 0" class="radar-empty">
      <p>当前筛选条件下暂无匹配条目。</p>
      <button type="button" class="radar-pill is-active" @click="resetFilters">查看全部缺口</button>
    </div>

    <div v-else class="radar-grid">
      <article v-for="item in filteredItems" :key="item.id" class="radar-card">
        <div class="radar-card-top">
          <div class="radar-badges">
            <span v-for="p in item.platforms" :key="p" class="radar-badge radar-badge-platform">
              {{ PLATFORM_LABEL[p] || p }}
            </span>
            <span class="radar-badge radar-badge-gap">
              {{ GAP_LABEL[item.gapType] || item.gapType }}
            </span>
            <span class="radar-badge radar-badge-effort">
              {{ EFFORT_LABEL[item.effort] || item.effort }}
            </span>
          </div>
          <span class="radar-score" :title="`综合信号强度 ${item.signalScore}/100`">
            信号 {{ item.signalScore }}
          </span>
        </div>

        <h2 class="radar-card-title">{{ item.title }}</h2>

        <p class="radar-target">
          <span class="radar-field-k">标杆产品</span>
          <strong class="radar-target-name">{{ item.targetProduct }}</strong>
          <span class="radar-week-tag">{{ item.week }}</span>
        </p>

        <dl class="radar-details">
          <div class="radar-detail-block">
            <dt>具体缺失功能</dt>
            <dd>{{ item.missingFeature }}</dd>
          </div>
          <div class="radar-detail-block">
            <dt>原厂为何没做</dt>
            <dd>{{ item.whyIncumbentMissed }}</dd>
          </div>
          <div class="radar-detail-block radar-mvp-box">
            <dt>MVP 切入建议</dt>
            <dd>{{ item.mvpPitch }}</dd>
          </div>
        </dl>

        <div class="radar-evidence">
          <div class="radar-evidence-head">真实反馈证据（{{ item.evidence.length }}）</div>
          <ul class="radar-evidence-list">
            <li v-for="(ev, idx) in item.evidence" :key="idx">
              <a :href="ev.url" target="_blank" rel="noopener noreferrer" class="radar-ev-source">
                {{ ev.source }} ↗
              </a>
              <span class="radar-ev-quote">{{ ev.quote }}</span>
            </li>
          </ul>
        </div>

        <footer class="radar-card-footer">
          <div class="radar-tags">
            <span v-for="tag in item.tags" :key="tag" class="radar-tag">#{{ tag }}</span>
          </div>
          <div class="radar-actions">
            <a :href="withBase(item.issueUrl)" class="radar-action-link">周报详情</a>
            <a :href="submitWorkUrl(item.id)" class="radar-action-cta">我做好了，去提交 →</a>
          </div>
        </footer>
      </article>
    </div>

    <section v-if="data.issues.length > 0" class="radar-archive">
      <h2 class="radar-archive-title">往期周报归档</h2>
      <ul class="radar-archive-list">
        <li v-for="iss in data.issues" :key="iss.week" class="radar-archive-item">
          <a :href="withBase(iss.issueUrl)" class="radar-archive-link">
            <span class="radar-archive-week">{{ iss.week }}</span>
            <span class="radar-archive-date">{{ iss.date }}</span>
            <span class="radar-archive-summary">{{ iss.summary }}</span>
            <span class="radar-archive-count">{{ iss.itemCount }} 条 →</span>
          </a>
        </li>
      </ul>
    </section>

    <p class="radar-disclaimer">
      声明：本栏目基于公开社区反馈与开源 Issue 定期提炼，仅作为独立开发者的功能差异化参考，不构成对标杆产品的负面评价。
    </p>
  </section>
</template>

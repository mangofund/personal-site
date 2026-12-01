<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  INSTITUTIONAL_INDICATOR_ENTRIES,
  INSTITUTIONAL_INDICATOR_GROUPS,
  REGIME_NOTE,
  REGIME_SUMMARY,
  SNAPSHOT_READINGS,
  type IndicatorGroupCode,
  type InstitutionalIndicatorEntry
} from '../institutional-indicators-data'

type GroupFilter = IndicatorGroupCode | 'all'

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
      <p class="ii-note">以上为 2026-12-01 调研时点值，非实时；日更指标每天变，周更 / 月更指标按公布节奏更新。</p>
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

.ii-detail p {
  margin: 8px 0 0;
  color: var(--vp-c-text-2);
}
</style>

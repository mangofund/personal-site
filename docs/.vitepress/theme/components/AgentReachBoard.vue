<script setup lang="ts">
import agentReachData from '../../../radar/data/agent-reach.json'

interface HotItem {
  title: string
  url: string
}

interface PlatformHot {
  id: string
  label: string
  items: HotItem[]
}

const data = agentReachData as {
  updatedAt: string
  channels: {
    ok: number
    partial: number
    down: number
    notAdded: number
    notes: string[]
  }
  platforms: PlatformHot[]
}

const stats = [
  { label: '通畅', value: data.channels.ok, cls: 'ok' },
  { label: '部分可用', value: data.channels.partial, cls: 'partial' },
  { label: '不通', value: data.channels.down, cls: 'down' },
  { label: '未添加', value: data.channels.notAdded, cls: 'idle' }
]
</script>

<template>
  <div class="agent-reach-board">
    <p class="ar-updated">数据日期：{{ data.updatedAt }}（每日实测渠道状态与各平台热门，非实时）</p>

    <section class="ar-section">
      <h2>渠道状态</h2>
      <div class="ar-stats">
        <div v-for="s in stats" :key="s.label" class="ar-stat" :class="s.cls">
          <span class="ar-stat-value">{{ s.value }}</span>
          <span class="ar-stat-label">{{ s.label }}</span>
        </div>
      </div>
      <ul v-if="data.channels.notes.length" class="ar-notes">
        <li v-for="n in data.channels.notes" :key="n">{{ n }}</li>
      </ul>
    </section>

    <section v-for="p in data.platforms" :key="p.id" class="ar-section">
      <h2>{{ p.label }}</h2>
      <ol class="ar-hot">
        <li v-for="item in p.items" :key="item.url">
          <a :href="item.url" target="_blank" rel="noopener noreferrer">{{ item.title }}</a>
        </li>
      </ol>
    </section>
  </div>
</template>

<style scoped>
.agent-reach-board {
  margin: 1.5rem 0;
}
.ar-updated {
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
}
.ar-section {
  margin-top: 2rem;
}
.ar-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 0.75rem;
  margin: 1rem 0;
}
.ar-stat {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  background: var(--vp-c-bg-soft);
}
.ar-stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1.1;
}
.ar-stat.ok .ar-stat-value {
  color: var(--vp-c-green-1, #18794e);
}
.ar-stat.partial .ar-stat-value {
  color: var(--vp-c-yellow-1, #915930);
}
.ar-stat.down .ar-stat-value {
  color: var(--vp-c-red-1, #b8272c);
}
.ar-stat-label {
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
}
.ar-notes {
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
}
.ar-hot li {
  margin: 0.4rem 0;
}
</style>

<script setup lang="ts">
import { useRoute } from 'vitepress'

// 指标栏目的一级 Tab：点顶栏「指标」或首页「指标」直接落到第一个 Tab。
// 加新指标：在 TABS 里加一行 { label, link }，再建对应页面（页面顶部同样放 <IndicatorTabs />）。
const TABS = [
  { label: '机构指标', link: '/indicators/institutional-indicators' },
  { label: '金价', link: '/indicators/gold-price' }
]

const route = useRoute()

function isActive(link: string): boolean {
  const path = route.path.replace(/\/$/, '')
  return path === link.replace(/\/$/, '')
}
</script>

<template>
  <nav class="archive-tabs indicator-tabs" aria-label="指标栏目">
    <a
      v-for="tab in TABS"
      :key="tab.link"
      class="archive-tab"
      :href="tab.link"
      :aria-pressed="isActive(tab.link)"
      :aria-current="isActive(tab.link) ? 'page' : undefined"
    >
      {{ tab.label }}
    </a>
  </nav>
</template>

<style scoped>
.indicator-tabs {
  margin-bottom: 20px;
}

.indicator-tabs .archive-tab {
  text-decoration: none;
}
</style>

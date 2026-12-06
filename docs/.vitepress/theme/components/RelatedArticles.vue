<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import zhArticles from '../../../public/articles.json'
import enPosts from '../../en-latest-posts.json'

interface ZhArticle {
  key: string
  title: string
  date: string
  tags?: string[]
  image?: string
}

interface EnPost {
  title: string
  description?: string
  category?: string
  url: string
  date: string
  image?: string
  tags?: string[]
}

interface PickItem {
  title: string
  path: string
  img: string
  date: string
  score: number
  ts: number
}

const { frontmatter, page } = useData()

const toPath = (u: string): string => {
  if (!u) return ''
  try {
    return new URL(u).pathname
  } catch {
    return u
  }
}

const fmtDate = (d: string): string => {
  const norm = String(d || '').replace(/\./g, '-')
  const d0 = new Date(norm)
  if (Number.isNaN(d0.getTime())) return d
  const m = String(d0.getMonth() + 1).padStart(2, '0')
  const day = String(d0.getDate()).padStart(2, '0')
  return `${d0.getFullYear()}.${m}.${day}`
}

const isEn = computed(() => page.value.relativePath.startsWith('en/'))

const picks = computed<PickItem[]>(() => {
  const fm = frontmatter.value as { category?: string; date?: string; tags?: string[]; layout?: string }
  const rel = page.value.relativePath
  // 仅在文章页或工作流指南页展示，不在首页、栏目索引页、技能页或独立 page 布局展示
  if (fm.layout === 'page' || rel.endsWith('index.md') || rel.includes('skills/')) return []
  const isWorkflow = /^(?:en\/)?ai\/workflows\//.test(rel)
  if (!fm.category && !fm.date && !isWorkflow) return []

  const currentPath = '/' + rel.replace(/\.md$/, '')
  const curSegs = currentPath.replace(/^\/en\//, '/').split('/').filter(Boolean)
  const curTop = curSegs[0] || ''
  const curSub = curSegs.slice(0, 2).join('/')
  const curTags = new Set(
    (Array.isArray(fm.tags) ? fm.tags : [])
      .filter((t): t is string => typeof t === 'string')
      .map((t) => t.toLowerCase().trim())
  )

  if (isEn.value) {
    const candidates: PickItem[] = (enPosts as EnPost[])
      .map((p) => {
        const path = toPath(p.url)
        const segs = path.replace(/^\/en\//, '/').split('/').filter(Boolean)
        const top = segs[0] || ''
        const sub = segs.slice(0, 2).join('/')
        let score = 0
        for (const t of p.tags || []) {
          if (curTags.has(t.toLowerCase().trim())) score += 10
        }
        if (sub && sub === curSub) score += 4
        else if (top && top === curTop) score += 2
        if (fm.category && p.category && p.category.toLowerCase() === fm.category.toLowerCase()) score += 2
        const ts = Date.parse(p.date) || 0
        return { title: p.title, path, img: toPath(p.image || ''), date: p.date, score, ts }
      })
      .filter((p) => p.path && p.path !== currentPath)
      .sort((a, b) => (b.score !== a.score ? b.score - a.score : b.ts - a.ts))
    return candidates.slice(0, 4)
  }

  const candidates: PickItem[] = (zhArticles as ZhArticle[])
    .map((a) => {
      const path = '/' + a.key.replace(/\.md$/, '')
      const segs = path.split('/').filter(Boolean)
      const top = segs[0] || ''
      const sub = segs.slice(0, 2).join('/')
      let score = 0
      for (const t of a.tags || []) {
        if (curTags.has(t.toLowerCase().trim())) score += 10
      }
      if (sub && sub === curSub) score += 4
      else if (top && top === curTop) score += 2
      const ts = Date.parse(String(a.date || '').replace(/\./g, '-')) || 0
      return { title: a.title, path, img: a.image || '', date: a.date, score, ts }
    })
    .filter((p) => p.path && p.path !== currentPath)
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : b.ts - a.ts))
  return candidates.slice(0, 4)
})
</script>

<template>
  <section v-if="picks.length" class="related-articles" :aria-label="isEn ? 'Related reading' : '相关阅读'">
    <div class="related-title">{{ isEn ? 'Related reading' : '相关阅读' }}</div>
    <div class="related-list">
      <a v-for="p in picks" :key="p.path" class="related-card" :href="p.path">
        <img v-if="p.img" class="related-thumb" :src="p.img" :alt="p.title" loading="lazy" decoding="async" />
        <span class="related-body">
          <span class="related-card-title">{{ p.title }}</span>
          <span class="related-date">{{ fmtDate(p.date) }}</span>
        </span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.related-articles {
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--vp-c-divider);
}

.related-title {
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin-bottom: 16px;
}

.related-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.related-card {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 12px;
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  text-decoration: none;
  transition: border-color 0.2s ease;
}

.related-card:hover {
  border-color: var(--vp-c-brand-1);
}

.related-thumb {
  width: 96px;
  height: 64px;
  flex: none;
  object-fit: cover;
  border-radius: 8px;
}

.related-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.related-card-title {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--vp-c-text-1);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.related-date {
  font-size: 12px;
  color: var(--vp-c-text-2);
}

@media (max-width: 640px) {
  .related-list {
    grid-template-columns: 1fr;
  }
}
</style>

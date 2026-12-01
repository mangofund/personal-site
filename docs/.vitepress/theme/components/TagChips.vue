<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

// 渲染 frontmatter tags 为可点击的 chips，链到 /tags/<标签>/。
// 由 config.ts 的 markdown 规则在首个 H1 后自动注入；无 tags 时不渲染。
// 英文页暂不参与中文标签体系。
const { frontmatter, page } = useData()

const tags = computed(() => {
  const raw = (frontmatter.value as { tags?: unknown } | undefined)?.tags
  if (!Array.isArray(raw)) return []
  return raw.filter((t): t is string => typeof t === 'string' && t.trim() !== '')
})

const isEnglish = computed(() => (page.value.relativePath || '').startsWith('en/'))

const tagUrl = (tag: string) => withBase(`/tags/${tag}/`)
</script>

<template>
  <nav v-if="tags.length && !isEnglish" class="tag-chips" aria-label="标签">
    <a v-for="tag in tags" :key="tag" class="tag-chip" :href="tagUrl(tag)">{{ tag }}</a>
  </nav>
</template>

<style scoped>
.tag-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 12px 0 4px;
}
.tag-chip {
  display: inline-flex;
  align-items: center;
  padding: 3px 11px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.6;
  text-decoration: none;
  transition: border-color 0.18s ease, color 0.18s ease, background-color 0.18s ease;
}
.tag-chip:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
</style>

<script setup lang="ts">
import SkillLike from './SkillLike.vue'
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { findSkill } from '../homeSkills'
import { useSkillCopy } from '../useSkillCopy'
import { trackEvent } from '../analytics'

const props = defineProps<{ skillId: string }>()
const { isEnglish, feedbackBySkillId, buttonLabel, buttonAriaLabel, zipLabel, zipAriaLabel, copySkill, trackDownload } = useSkillCopy()

const skill = computed(() => findSkill(props.skillId))
const detail = computed(() => skill.value?.detail)

const heroVideo = ref<HTMLVideoElement | null>(null)
const heroPlaying = ref(false)
function playHero(): void {
  if (heroVideo.value) heroVideo.value.muted = false
  heroVideo.value?.play()
}

/** 进入详情页自动播放：浏览器只允许静音自动播，声音由用户点音量键开启；系统要求减少动态时不自动播 */
function tryAutoplay(): void {
  const v = heroVideo.value
  if (!v) return
  // autoplay 可能在水合前已起播、play 事件无人接：直接按播放器真实状态同步按钮显隐
  const sync = () => {
    heroPlaying.value = !v.paused && !v.ended
  }
  sync()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  v.muted = true
  v.play().then(sync).catch(sync)
}
onMounted(tryAutoplay)
watch(() => props.skillId, () => {
  heroPlaying.value = false
  void nextTick(tryAutoplay)
})
const listHref = computed(() => withBase(isEnglish.value ? '/en/skills/' : '/skills/'))

/** 来源徽章：与 SkillShowcase 卡片同一文案；没填 source 的技能不显示 */
function sourceLabel(): string | null {
  const source = skill.value?.source
  if (!source) return null
  if (source.kind === 'original') return isEnglish.value ? 'Original by PRO的茶里芒果' : 'PRO的茶里芒果原创'
  if (source.kind === 'official') return isEnglish.value ? 'Official by Anthropic' : 'Anthropic 官方'
  const name = isEnglish.value ? source.nameEn ?? source.nameZh ?? '' : source.nameZh ?? source.nameEn ?? ''
  if (source.rewritten === false) return isEnglish.value ? `Source: ${name}` : `来源 ${name}`
  return isEnglish.value ? `Concept from ${name}, rewritten from scratch` : `概念来源 ${name}，原创重写`
}

function pick(zh: string, en: string): string {
  return isEnglish.value ? en : zh
}

const VIEWED_SKILLS_KEY = 'pmf:viewed-skills'

/** 只在本机记录看过哪些技能，用于判断是否回访；不生成也不上报任何用户标识 */
function markViewed(skillId: string): boolean {
  try {
    const viewed: string[] = JSON.parse(localStorage.getItem(VIEWED_SKILLS_KEY) || '[]')
    if (viewed.includes(skillId)) return true
    localStorage.setItem(VIEWED_SKILLS_KEY, JSON.stringify([...viewed, skillId]))
  } catch {
    /* 存储不可用时按首次访问处理 */
  }
  return false
}

function trackView(): void {
  if (!skill.value) return
  trackEvent('skill_view', {
    skill_id: skill.value.id,
    language: isEnglish.value ? 'en' : 'zh',
    returning: markViewed(skill.value.id)
  })
}

onMounted(trackView)
watch(() => props.skillId, trackView)
</script>

<template>
  <div v-if="skill && detail" class="skill-detail">
    <div class="skill-hero">
      <div class="skill-thumb skill-hero-preview">
        <template v-if="skill.video">
          <video
            ref="heroVideo"
            :src="withBase(skill.video)"
            :poster="withBase(skill.image)"
            controls
            autoplay
            muted
            preload="metadata"
            playsinline
            style="display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#000"
            @play="heroPlaying = true"
            @pause="heroPlaying = false"
          />
          <button
            v-if="!heroPlaying"
            type="button"
            class="video-play-btn"
            :aria-label="pick('播放演示视频', 'Play demo video')"
            @click="playHero"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          </button>
        </template>
        <img
          v-else
          :src="withBase(skill.image)"
          :alt="pick(skill.imageAltZh, skill.imageAltEn)"
          :width="skill.imageWidth"
          :height="skill.imageHeight"
          decoding="async"
        />
      </div>
      <div class="skill-hero-copy">
        <p class="skill-kicker">
          <span class="skill-chip">{{ pick(skill.chipZh, skill.chipEn) }}</span>
          <span class="skill-chip">{{ pick('免费 · $0', 'Free · $0') }}</span>
          <span class="skill-meta">{{ pick(detail.metaZh, detail.metaEn) }}</span>
        </p>
        <p v-if="sourceLabel()" class="skill-source">{{ sourceLabel() }}</p>
        <h1>{{ pick(skill.nameZh, skill.nameEn) }}</h1>
        <p class="skill-lead">{{ pick(detail.leadZh, detail.leadEn) }}</p>
        <div class="skill-actions">
          <button
            type="button"
            class="skill-copy is-primary"
            :class="{ 'is-copied': feedbackBySkillId[skill.id] === 'copied' }"
            :aria-label="buttonAriaLabel(skill, pick(skill.nameZh, skill.nameEn))"
            @click="copySkill(skill, 'detail')"
          >
            <span aria-live="polite">{{ buttonLabel(skill.id) }}</span>
          </button>
          <a
            class="skill-zip is-detail"
            :href="withBase(skill.zipPath)"
            :download="skill.zipFile"
            :aria-label="zipAriaLabel(pick(skill.nameZh, skill.nameEn))"
            @click="trackDownload(skill, 'detail')"
          >{{ zipLabel() }}</a>
          <SkillLike :skill-id="skill.id" />
          <a class="skill-back" :href="listHref">{{ pick('返回技能列表', 'Back to skills') }}</a>
        </div>
        <p style="margin:12px 0 0;color:var(--vp-c-text-2);font-size:12.5px;line-height:1.5;">
          <template v-if="isEnglish">
            Free download ($0). Governed by our <a :href="withBase('/en/terms')">Terms of Service</a> &amp; <a :href="withBase('/en/privacy')">Privacy Policy</a> · Support: <a href="mailto:jeffreylsp@gmail.com">jeffreylsp@gmail.com</a>
          </template>
          <template v-else>
            免费下载（$0）。使用请遵守<a :href="withBase('/terms')">服务条款</a>与<a :href="withBase('/privacy')">隐私政策</a> · 支持联系：<a href="mailto:jeffreylsp@gmail.com">jeffreylsp@gmail.com</a>
          </template>
        </p>
      </div>
    </div>

    <dl v-if="detail.packageZh" class="skill-info">
      <div>
        <dt>{{ pick('包内容', 'What’s included') }}</dt>
        <dd>{{ pick(detail.packageZh, detail.packageEn || '') }}</dd>
      </div>
      <div>
        <dt>{{ pick('兼容 Agent', 'Works with') }}</dt>
        <dd>{{ pick(detail.agentsZh || '', detail.agentsEn || '') }}</dd>
      </div>
      <div>
        <dt>{{ pick('安装', 'Install') }}</dt>
        <dd>{{ pick(detail.installZh || '', detail.installEn || '') }}</dd>
      </div>
    </dl>

    <div class="skill-fit">
      <section>
        <h2>{{ pick('你将获得', 'What you get') }}</h2>
        <ul>
          <li v-for="item in (isEnglish ? detail.gainsEn : detail.gainsZh)" :key="item">{{ item }}</li>
        </ul>
      </section>
      <section>
        <h2>{{ pick('适合', 'Good for') }}</h2>
        <ul>
          <li v-for="item in (isEnglish ? detail.fitEn : detail.fitZh)" :key="item">{{ item }}</li>
        </ul>
      </section>
      <section>
        <h2>{{ pick('不适合', 'Not a fit') }}</h2>
        <ul>
          <li v-for="item in (isEnglish ? detail.unfitEn : detail.unfitZh)" :key="item">{{ item }}</li>
        </ul>
      </section>
    </div>

    <section v-if="detail.exampleTitleZh" class="skill-example">
      <h2>{{ pick('实操示例', 'Practical example') }}</h2>
      <h3>{{ pick(detail.exampleTitleZh || '', detail.exampleTitleEn || '') }}</h3>
      <div class="skill-example-grid">
        <div>
          <p class="skill-example-label">{{ pick('输入 / 任务', 'Input / task') }}</p>
          <pre>{{ pick(detail.exampleInputZh || '', detail.exampleInputEn || '') }}</pre>
        </div>
        <div>
          <p class="skill-example-label">{{ pick('可见的交付成果', 'Visible deliverable') }}</p>
          <pre>{{ pick(detail.exampleOutputZh || '', detail.exampleOutputEn || '') }}</pre>
        </div>
      </div>
      <div class="skill-example-bottom">
        <div>
          <h3>{{ pick('最终交付物', 'Deliverables') }}</h3>
          <ul>
            <li v-for="item in (isEnglish ? detail.artifactsEn || [] : detail.artifactsZh || [])" :key="item">{{ item }}</li>
          </ul>
        </div>
        <div>
          <h3>{{ pick('验收标准', 'Acceptance checks') }}</h3>
          <ul>
            <li v-for="item in (isEnglish ? detail.checksEn || [] : detail.checksZh || [])" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
      <p class="skill-example-note">{{ pick('说明：示例用于展示技能的输入、输出和验收方式；除非明确注明，示例内容不代表已执行的真实客户项目或生产环境测试。', 'Note: examples demonstrate inputs, outputs, and acceptance criteria. Unless explicitly stated, they are not claims of real client work or production testing.') }}</p>
    </section>

    <section v-if="detail.demo" class="skill-example skill-demo">
      <h2>{{ pick(detail.demo.real ? '真实运行案例' : '效果示意', detail.demo.real ? 'Real run' : 'Illustrative output') }}</h2>
      <p class="skill-demo-meta">{{ detail.demo.model }} · {{ detail.demo.capturedAt }}</p>
      <div class="skill-example-grid">
        <div>
          <p class="skill-example-label">{{ pick('提示语', 'Prompt') }}</p>
          <pre>{{ pick(detail.demo.promptZh, detail.demo.promptEn) }}</pre>
        </div>
        <div>
          <p class="skill-example-label">{{ pick('技能的实际产出', 'Actual output') }}</p>
          <pre>{{ pick(detail.demo.outputZh, detail.demo.outputEn) }}</pre>
        </div>
      </div>
      <p class="skill-example-note">{{ pick(detail.demo.noteZh, detail.demo.noteEn) }}</p>
    </section>

    <section v-if="detail.beforeAfter" class="skill-example skill-before-after">
      <h2>{{ pick(detail.beforeAfter.titleZh, detail.beforeAfter.titleEn) }}</h2>
      <p v-if="detail.beforeAfter.introZh" class="skill-ba-intro">{{ pick(detail.beforeAfter.introZh, detail.beforeAfter.introEn || '') }}</p>
      <div v-if="detail.beforeAfter.items" class="skill-ba-list">
        <div v-for="item in detail.beforeAfter.items" :key="item.labelZh" class="skill-ba-item">
          <h3>{{ pick(item.labelZh, item.labelEn) }}</h3>
          <div class="skill-example-grid">
            <div>
              <p class="skill-example-label">{{ pick('改前', 'Before') }}</p>
              <pre>{{ pick(item.beforeZh, item.beforeEn) }}</pre>
            </div>
            <div>
              <p class="skill-example-label">{{ pick('改后', 'After') }}</p>
              <pre>{{ pick(item.afterZh, item.afterEn) }}</pre>
            </div>
          </div>
        </div>
      </div>
      <figure v-if="detail.beforeAfter.image" class="skill-ba-figure">
        <img
          :src="withBase(detail.beforeAfter.image)"
          :alt="pick(detail.beforeAfter.imageAltZh || '', detail.beforeAfter.imageAltEn || '')"
          loading="lazy"
        />
        <figcaption v-if="detail.beforeAfter.imageCaptionZh">{{ pick(detail.beforeAfter.imageCaptionZh, detail.beforeAfter.imageCaptionEn || '') }}</figcaption>
      </figure>
      <p v-if="detail.beforeAfter.noteZh" class="skill-example-note">{{ pick(detail.beforeAfter.noteZh, detail.beforeAfter.noteEn || '') }}</p>
    </section>

    <section v-if="detail.faq && detail.faq.length" class="skill-example skill-faq">
      <h2>{{ pick('常见问题', 'FAQ') }}</h2>
      <div v-for="item in detail.faq" :key="item.qZh" class="skill-faq-item">
        <h3>{{ pick(item.qZh, item.qEn) }}</h3>
        <p>{{ pick(item.aZh, item.aEn) }}</p>
      </div>
    </section>

  </div>
</template>

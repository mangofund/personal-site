import test from 'node:test'
import assert from 'node:assert/strict'
import {
  isoWeekId,
  normalizeFingerprint,
  filterRawSignal,
  scoreRawSignal,
  validateRadarIssue,
  renderIssueMarkdown
} from './radar-schema.mjs'

test('isoWeekId formats ISO week reliably', () => {
  assert.equal(isoWeekId(new Date('2026-12-01T00:00:00Z')), '2026-W49')
  assert.equal(isoWeekId(new Date('2026-01-01T00:00:00Z')), '2026-W01')
})

test('normalizeFingerprint normalizes casing and punctuation', () => {
  const a = normalizeFingerprint('Notion Mobile', 'Offline Quick Capture & Markdown Export!')
  const b = normalizeFingerprint('notion mobile', 'offline quick capture markdown export')
  assert.equal(a, b)
})

test('filterRawSignal rejects crash rants, price rants, seen URLs, and 1-star App Store reviews', () => {
  const seen = new Set(['https://example.com/old'])
  assert.equal(filterRawSignal({ url: 'https://example.com/old', title: 'Long enough title here for testing', text: 'Detailed missing feature feedback.' }, seen).keep, false)
  assert.equal(filterRawSignal({ url: 'https://example.com/1', title: '闪退', text: '打不开' }).keep, false)
  assert.equal(filterRawSignal({ url: 'https://example.com/2', title: '太贵了', text: '割韭菜' }).keep, false)
  assert.equal(
    filterRawSignal({
      source: 'App Store',
      rating: 1,
      url: 'https://example.com/3',
      title: 'Terrible update',
      text: 'This app is missing offline export and sync support across devices.'
    }).keep,
    false
  )
  assert.equal(
    filterRawSignal({
      source: 'App Store',
      rating: 3,
      url: 'https://example.com/4',
      title: 'Great app but missing batch export',
      text: 'I use this daily for work notes, wish there was a Markdown batch export option.'
    }).keep,
    true
  )
})

test('scoreRawSignal prioritizes high-intent detailed signals', () => {
  const high = scoreRawSignal({
    source: 'App Store',
    rating: 3,
    engagement: 40,
    title: 'Wish there was offline Markdown export',
    text: 'I am willing to pay for an alternative that supports offline sync and batch export to Markdown.'
  })
  const low = scoreRawSignal({
    source: 'Reddit',
    engagement: 1,
    title: 'Random thought about apps',
    text: 'Just checking out some apps today on my phone.'
  })
  assert.ok(high > low)
})

const sampleItem = (idx, url = `https://github.com/example/repo/issues/${idx}`) => ({
  id: `2026-w49-sample-item-${idx}`,
  platforms: ['web', 'ios'],
  gapType: 'missing_feature',
  title: `面向独立开发者的离线同步工具切片 ${idx}`,
  targetProduct: `SampleApp ${idx}`,
  missingFeature: '缺少离线编辑后的冲突可视化合并与批量 Markdown 导出能力',
  evidence: [
    {
      source: 'GitHub',
      quote: '多位重度用户反馈在弱网环境下编辑后无法直观处理冲突并批量导出。',
      url
    }
  ],
  whyIncumbentMissed: '原厂架构强依赖云端实时协同，改造成本地优先成本极高。',
  mvpPitch: '做一个轻量离线剪藏与 Markdown 同步桥接客户端，先打通单向导出与本地缓存。',
  effort: '1-2-weeks',
  signalScore: 84,
  tags: ['离线优先', 'Markdown']
})

test('validateRadarIssue passes valid issue and rejects hallucinated URLs when allowedUrls provided', () => {
  const raw = {
    week: '2026-W49',
    date: '2026-12-01',
    mode: 'plan-b',
    model: 'gemini-2.5-flash',
    rawCount: 120,
    sourcesUsed: ['GitHub', 'App Store'],
    summary: '本周多平台反馈集中在本地离线能力、数据导出自由度与轻量化垂直替代三个方向。',
    items: [sampleItem(1), sampleItem(2), sampleItem(3)]
  }

  const allowed = new Set([
    'https://github.com/example/repo/issues/1',
    'https://github.com/example/repo/issues/2',
    'https://github.com/example/repo/issues/3'
  ])

  const okRes = validateRadarIssue(raw, { allowedUrls: allowed })
  assert.equal(okRes.ok, true, okRes.errors.join('; '))
  assert.equal(okRes.issue.items.length, 3)

  const badRaw = {
    ...raw,
    items: [sampleItem(1, 'https://fake.example.com/hallucinated'), sampleItem(2), sampleItem(3)]
  }
  const badRes = validateRadarIssue(badRaw, { allowedUrls: allowed })
  assert.equal(badRes.ok, false)
  assert.ok(badRes.errors.some((e) => e.includes('幻觉链接')))
})

test('renderIssueMarkdown generates valid frontmatter and structured sections', () => {
  const res = validateRadarIssue({
    week: '2026-W49',
    date: '2026-12-01',
    mode: 'plan-a',
    model: 'Antigravity',
    rawCount: 95,
    sourcesUsed: ['GitHub'],
    summary: '本周多平台反馈集中在本地离线能力、数据导出自由度与轻量化垂直替代三个方向。',
    items: [sampleItem(1), sampleItem(2), sampleItem(3)]
  })
  assert.equal(res.ok, true)
  const md = renderIssueMarkdown(res.issue)
  assert.ok(md.startsWith('---\ntitle: '))
  assert.ok(md.includes('## 1. 面向独立开发者的离线同步工具切片 1'))
  assert.ok(md.includes('/unnoticed/?from=radar&idea='))
})

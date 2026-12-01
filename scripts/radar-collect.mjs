#!/usr/bin/env node
/**
 * 需求雷达 Stage 1：多源免费公开信号采集器
 * 数据源：App Store 官方 RSS / GitHub Issues API / Hacker News Algolia / Reddit / V2EX
 * 产物：tmp/radar-raw-<week>.json（同时供方案 B Gemini API 与方案 A Antigravity 本机分析使用）
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { cleanText, filterRawSignal, isoDate, isoWeekId, scoreRawSignal } from '../lib/radar-schema.mjs'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SOURCES_PATH = join(ROOT, 'scripts', 'radar-sources.json')
const HISTORY_PATH = join(ROOT, 'docs', 'radar', 'data', 'history-index.json')
const USER_AGENT = 'MangoFundGapRadar/1.0 (+https://promangofund.com/radar/)'

function parseArgs(argv) {
  const args = { week: isoWeekId(), out: '' }
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--week' && argv[i + 1]) args.week = argv[++i]
    else if (argv[i] === '--out' && argv[i + 1]) args.out = argv[++i]
  }
  if (!args.out) args.out = join(ROOT, 'tmp', `radar-raw-${args.week}.json`)
  return args
}

async function fetchJson(url, headers = {}, timeoutMs = 8000) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/json', ...headers },
      signal: ctrl.signal
    })
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`)
    }
    return await res.json()
  } finally {
    clearTimeout(timer)
  }
}

async function mapLimit(items, limit, fn) {
  const results = []
  let idx = 0
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (idx < items.length) {
      const cur = idx++
      results[cur] = await fn(items[cur], cur)
    }
  })
  await Promise.all(workers)
  return results
}

function loadHistoryUrls() {
  if (!existsSync(HISTORY_PATH)) return new Set()
  try {
    const data = JSON.parse(readFileSync(HISTORY_PATH, 'utf8'))
    return new Set(Array.isArray(data.seenUrls) ? data.seenUrls : [])
  } catch {
    return new Set()
  }
}

async function collectAppStore(cfg, stats) {
  const apps = Array.isArray(cfg?.apps) ? cfg.apps : []
  const chunks = await mapLimit(apps, 5, async (app) => {
    const country = app.country || 'us'
    const url = `https://itunes.apple.com/${country}/rss/customerreviews/id=${app.id}/sortBy=mostRecent/json`
    const local = []
    try {
      const data = await fetchJson(url)
      const entries = Array.isArray(data?.feed?.entry) ? data.feed.entry : []
      for (const e of entries) {
        const rating = Number(e?.['im:rating']?.label ?? 0)
        if (!rating || rating < (cfg.minRating ?? 2) || rating > (cfg.maxRating ?? 3)) continue
        const title = cleanText(e?.title?.label, 140)
        const text = cleanText(e?.content?.label, 900)
        const reviewId = cleanText(e?.id?.label, 64)
        const baseLink =
          e?.link?.attributes?.href ||
          `https://apps.apple.com/${country}/app/id${app.id}?see-all=reviews`
        const link = reviewId && !baseLink.includes('#')
          ? `${baseLink}#review-${encodeURIComponent(reviewId)}`
          : baseLink
        local.push({
          source: 'App Store',
          product: app.name,
          platforms: ['ios'],
          rating,
          engagement: 0,
          publishedAt: cleanText(e?.updated?.label, 32),
          title,
          text,
          url: link
        })
      }
    } catch (err) {
      stats.warnings.push(`App Store [${app.name}/${country}]: ${err.message}`)
    }
    return local
  })
  const out = chunks.flat()
  console.log(`[radar-collect] App Store done: ${out.length} raw`)
  return out
}

async function collectGitHub(cfg, stats) {
  const repos = Array.isArray(cfg?.repos) ? cfg.repos : []
  const minReactions = Number(cfg?.minReactions ?? 15)
  const lookbackDays = Number(cfg?.lookbackDays ?? 45)
  const since = new Date(Date.now() - lookbackDays * 86400000).toISOString()
  const headers = { Accept: 'application/vnd.github+json' }
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }

  let rateLimited = false
  const chunks = await mapLimit(repos, 4, async (r) => {
    if (rateLimited) return []
    const url = `https://api.github.com/repos/${r.repo}/issues?state=open&sort=comments&direction=desc&per_page=15&since=${encodeURIComponent(since)}`
    const local = []
    try {
      const issues = await fetchJson(url, headers)
      if (!Array.isArray(issues)) return local
      for (const it of issues) {
        if (it.pull_request) continue
        const reactions = Number(it?.reactions?.['+1'] ?? 0) + Number(it?.reactions?.total_count ?? 0)
        const comments = Number(it?.comments ?? 0)
        if (reactions < minReactions && comments < 12) continue
        const labels = (it.labels ?? []).map((l) => (typeof l === 'string' ? l : l?.name ?? '')).join(', ')
        if (/\b(bug|crash|regression|ci|build)\b/i.test(labels) && !/\b(enhancement|feature|proposal|rfc|idea)\b/i.test(labels)) {
          continue
        }
        local.push({
          source: 'GitHub',
          product: r.product,
          platforms: r.platforms ?? ['web'],
          rating: null,
          engagement: reactions + comments,
          publishedAt: cleanText(it.updated_at || it.created_at, 32),
          title: cleanText(it.title, 180),
          text: cleanText(it.body, 900),
          url: it.html_url
        })
      }
    } catch (err) {
      stats.warnings.push(`GitHub [${r.repo}]: ${err.message}`)
      if (String(err.message).includes('403') || String(err.message).includes('429')) {
        rateLimited = true
      }
    }
    return local
  })
  const out = chunks.flat()
  console.log(`[radar-collect] GitHub done: ${out.length} raw`)
  return out
}

async function collectHackerNews(cfg, stats) {
  const queries = Array.isArray(cfg?.queries) ? cfg.queries : []
  const minPoints = Number(cfg?.minPoints ?? 12)
  const cutoffSec = Math.floor((Date.now() - Number(cfg?.lookbackDays ?? 21) * 86400000) / 1000)

  const chunks = await mapLimit(queries, 3, async (q) => {
    const url =
      `https://hn.algolia.com/api/v1/search_by_date?tags=story&hitsPerPage=15` +
      `&numericFilters=${encodeURIComponent(`created_at_i>${cutoffSec},points>=${minPoints}`)}` +
      `&query=${encodeURIComponent(q)}`
    const local = []
    try {
      const data = await fetchJson(url)
      const hits = Array.isArray(data?.hits) ? data.hits : []
      for (const h of hits) {
        const storyUrl = `https://news.ycombinator.com/item?id=${h.objectID}`
        const text = cleanText(String(h.story_text || '').replace(/<[^>]+>/g, ' '), 900)
        local.push({
          source: 'Hacker News',
          product: 'Web / Indie Tools',
          platforms: ['web'],
          rating: null,
          engagement: Number(h.points ?? 0) + Number(h.num_comments ?? 0),
          publishedAt: cleanText(h.created_at, 32),
          title: cleanText(h.title, 180),
          text: text || cleanText(h.title, 180),
          url: storyUrl
        })
      }
    } catch (err) {
      stats.warnings.push(`Hacker News [${q}]: ${err.message}`)
    }
    return local
  })
  const out = chunks.flat()
  console.log(`[radar-collect] Hacker News done: ${out.length} raw`)
  return out
}

async function getRedditOAuthToken(stats) {
  const id = process.env.REDDIT_CLIENT_ID
  const secret = process.env.REDDIT_CLIENT_SECRET
  if (!id || !secret) return null
  try {
    const auth = Buffer.from(`${id}:${secret}`).toString('base64')
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 8000)
    const res = await fetch('https://www.reddit.com/api/v1/access_token', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': USER_AGENT
      },
      body: 'grant_type=client_credentials',
      signal: ctrl.signal
    })
    clearTimeout(timer)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return data.access_token || null
  } catch (err) {
    stats.warnings.push(`Reddit OAuth 获取失败，回退公开接口: ${err.message}`)
    return null
  }
}

async function collectReddit(cfg, stats) {
  const subs = Array.isArray(cfg?.subreddits) ? cfg.subreddits : []
  const minScore = Number(cfg?.minScore ?? 8)
  const cutoffSec = Math.floor((Date.now() - Number(cfg?.lookbackDays ?? 21) * 86400000) / 1000)
  const token = await getRedditOAuthToken(stats)

  let blocked = false
  const chunks = await mapLimit(subs, 3, async (sub) => {
    if (blocked) return []
    const base = token ? 'https://oauth.reddit.com' : 'https://www.reddit.com'
    const url = `${base}/r/${sub.name}/top.json?t=month&limit=20&raw_json=1`
    const headers = token ? { Authorization: `Bearer ${token}` } : {}
    const local = []
    try {
      const data = await fetchJson(url, headers)
      const children = Array.isArray(data?.data?.children) ? data.data.children : []
      for (const c of children) {
        const p = c?.data
        if (!p || p.stickied) continue
        if (Number(p.created_utc ?? 0) < cutoffSec) continue
        if (Number(p.score ?? 0) < minScore) continue
        const permalink = p.permalink ? `https://www.reddit.com${p.permalink}` : p.url
        local.push({
          source: 'Reddit',
          product: `r/${sub.name}`,
          platforms: sub.platforms ?? ['web'],
          rating: null,
          engagement: Number(p.score ?? 0) + Number(p.num_comments ?? 0),
          publishedAt: p.created_utc ? new Date(p.created_utc * 1000).toISOString() : '',
          title: cleanText(p.title, 180),
          text: cleanText(p.selftext, 900) || cleanText(p.title, 180),
          url: permalink
        })
      }
    } catch (err) {
      stats.warnings.push(`Reddit [r/${sub.name}]: ${err.message}`)
      if (String(err.message).includes('403') || String(err.message).includes('429')) {
        blocked = true
      }
    }
    return local
  })
  const out = chunks.flat()
  console.log(`[radar-collect] Reddit done: ${out.length} raw`)
  return out
}

async function collectV2ex(cfg, stats) {
  const nodes = Array.isArray(cfg?.nodes) ? cfg.nodes : []
  const keywords = Array.isArray(cfg?.keywords) ? cfg.keywords : []

  const chunks = await mapLimit(nodes, 2, async (node) => {
    const url = `https://www.v2ex.com/api/topics/show.json?node_name=${encodeURIComponent(node)}`
    const local = []
    try {
      const topics = await fetchJson(url)
      if (!Array.isArray(topics)) return local
      for (const t of topics) {
        const title = cleanText(t.title, 160)
        const content = cleanText(t.content, 800)
        const combined = `${title} ${content}`
        if (keywords.length > 0 && !keywords.some((kw) => combined.includes(kw))) continue
        const platforms =
          node === 'apple' ? ['ios', 'desktop'] : node === 'android' ? ['android'] : ['web', 'ios', 'android']
        local.push({
          source: 'V2EX',
          product: `V2EX/${node}`,
          platforms,
          rating: null,
          engagement: Number(t.replies ?? 0),
          publishedAt: t.created ? new Date(t.created * 1000).toISOString() : '',
          title,
          text: content || title,
          url: t.url || `https://www.v2ex.com/t/${t.id}`
        })
      }
    } catch (err) {
      stats.warnings.push(`V2EX [${node}]: ${err.message}`)
    }
    return local
  })
  const out = chunks.flat()
  console.log(`[radar-collect] V2EX done: ${out.length} raw`)
  return out
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const config = JSON.parse(readFileSync(SOURCES_PATH, 'utf8'))
  const seenUrls = loadHistoryUrls()
  const stats = { warnings: [], rawBySource: {}, keptBySource: {} }

  const [appStore, github, hackerNews, reddit, v2ex] = await Promise.all([
    collectAppStore(config.appStore, stats),
    collectGitHub(config.github, stats),
    collectHackerNews(config.hackerNews, stats),
    collectReddit(config.reddit, stats),
    collectV2ex(config.v2ex, stats)
  ])

  const buckets = [
    ['App Store', appStore],
    ['GitHub', github],
    ['Hacker News', hackerNews],
    ['Reddit', reddit],
    ['V2EX', v2ex]
  ]
  const allCollected = []
  for (const [name, list] of buckets) {
    stats.rawBySource[name] = list.length
    allCollected.push(...list)
  }

  const localSeen = new Set()
  const bySource = new Map()
  for (const sig of allCollected) {
    if (localSeen.has(sig.url)) continue
    const check = filterRawSignal(sig, seenUrls)
    if (!check.keep) continue
    localSeen.add(sig.url)
    const scored = { ...sig, preScore: scoreRawSignal(sig) }
    const bucket = bySource.get(sig.source) ?? []
    bucket.push(scored)
    bySource.set(sig.source, bucket)
  }

  const selected = []
  const caps = config.perSourceCaps ?? {}
  for (const [source, list] of bySource.entries()) {
    list.sort((a, b) => b.preScore - a.preScore)
    const cap = Number(caps[source] ?? 30)
    const slice = list.slice(0, cap)
    stats.keptBySource[source] = slice.length
    selected.push(...slice)
  }

  selected.sort((a, b) => b.preScore - a.preScore)
  const finalSignals = selected.slice(0, Number(config.maxTotalSignals ?? 150))

  const payload = {
    week: args.week,
    collectedAt: new Date().toISOString(),
    date: isoDate(),
    rawTotal: allCollected.length,
    keptTotal: finalSignals.length,
    sourcesUsed: [...new Set(finalSignals.map((s) => s.source))],
    stats,
    signals: finalSignals
  }

  mkdirSync(dirname(args.out), { recursive: true })
  writeFileSync(args.out, JSON.stringify(payload, null, 2) + '\n', 'utf8')

  console.log(`[radar-collect] week=${args.week} raw=${allCollected.length} kept=${finalSignals.length}`)
  console.log(`[radar-collect] bySource=${JSON.stringify(stats.keptBySource)}`)
  if (stats.warnings.length > 0) {
    console.warn(`[radar-collect] warnings (${stats.warnings.length}):`)
    for (const w of stats.warnings.slice(0, 10)) console.warn(`  - ${w}`)
  }
  console.log(`[radar-collect] saved -> ${args.out}`)

  if (finalSignals.length < 10) {
    console.error(`[radar-collect] 有效信号过少（${finalSignals.length} < 10），请检查网络或数据源状态`)
    process.exit(1)
  }
}

main().catch((err) => {
  console.error('[radar-collect] fatal:', err)
  process.exit(1)
})

#!/usr/bin/env node
/**
 * GSC SEO 机会词与低 CTR 页面自动化巡检脚本（零依赖）
 *
 * 用法：
 *   1. 本地元数据体检（无需 GSC 导出，随时可跑）：
 *      node scripts/gsc-audit.mjs --local
 *   2. 导入 Google Search Console 导出的 CSV（支持英文/中文表头）：
 *      node scripts/gsc-audit.mjs --pages Pages.csv --queries Queries.csv
 *      node scripts/gsc-audit.mjs --dir ./gsc-export --out SEO-OPPORTUNITIES.md
 *   3. 直连 GSC Search Analytics API（需环境变量 GSC_ACCESS_TOKEN）：
 *      GSC_ACCESS_TOKEN=... GSC_SITE_URL=sc-domain:promangofund.com node scripts/gsc-audit.mjs --api
 */
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const DOCS_DIR = fileURLToPath(new URL('../docs/', import.meta.url))
const CANONICAL_HOST = (process.env.CANONICAL_URL || 'https://promangofund.com').replace(/\/$/, '')

function parseArgs(argv) {
  const opts = { local: false, api: false, pages: '', queries: '', dir: '', out: '', days: 28 }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--local') opts.local = true
    else if (a === '--api') opts.api = true
    else if (a === '--pages') opts.pages = argv[++i] || ''
    else if (a === '--queries') opts.queries = argv[++i] || ''
    else if (a === '--dir') opts.dir = argv[++i] || ''
    else if (a === '--out') opts.out = argv[++i] || ''
    else if (a === '--days') opts.days = Number(argv[++i]) || 28
  }
  return opts
}

function walkMd(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith('.') || name === 'public' || name === 'node_modules') continue
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walkMd(p, out)
    else if (name.endsWith('.md')) out.push(p)
  }
  return out
}

function parseFrontmatter(file) {
  const raw = readFileSync(file, 'utf8')
  if (!raw.startsWith('---')) return {}
  const end = raw.indexOf('\n---', 3)
  if (end === -1) return {}
  const fmText = raw.slice(3, end)
  const fm = { hasFaq: /^faq:/m.test(fmText), hasKeywords: /^keywords:/m.test(fmText), hasImage: /^image:/m.test(fmText) }
  for (const line of fmText.split('\n')) {
    const m = line.match(/^([A-Za-z_]+):\s*(.*)$/)
    if (m) fm[m[1]] = m[2].trim().replace(/^['"]|['"]$/g, '')
  }
  return fm
}

function toUrlPath(file) {
  let rel = relative(DOCS_DIR, file).split(sep).join('/').replace(/\.md$/, '')
  if (rel === 'index') return '/'
  if (rel.endsWith('/index')) return '/' + rel.slice(0, -'/index'.length) + '/'
  return '/' + rel
}

function loadSiteIndex() {
  const byPath = new Map()
  const all = []
  for (const file of walkMd(DOCS_DIR)) {
    const fm = parseFrontmatter(file)
    if (fm.draft === 'true' || fm.noindex === 'true') continue
    const urlPath = toUrlPath(file)
    const rel = relative(DOCS_DIR, file).split(sep).join('/')
    const isEn = rel.startsWith('en/')
    const rec = {
      rel,
      urlPath,
      isEn,
      title: fm.title || '',
      description: fm.description || '',
      keywords: fm.keywords || '',
      hasFaq: Boolean(fm.hasFaq),
      hasKeywords: Boolean(fm.hasKeywords),
      hasImage: Boolean(fm.hasImage),
      date: fm.date || ''
    }
    byPath.set(urlPath, rec)
    byPath.set(urlPath.replace(/\/$/, '') || '/', rec)
    all.push(rec)
  }
  return { byPath, all }
}

/** 轻量 RFC4180 CSV 解析器（支持引号与逗号） */
function parseCsv(text) {
  const rows = []
  let row = []
  let cell = ''
  let inQuotes = false
  const clean = text.replace(/^\uFEFF/, '')
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i]
    if (inQuotes) {
      if (ch === '"' && clean[i + 1] === '"') { cell += '"'; i++ }
      else if (ch === '"') inQuotes = false
      else cell += ch
    } else {
      if (ch === '"') inQuotes = true
      else if (ch === ',') { row.push(cell.trim()); cell = '' }
      else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && clean[i + 1] === '\n') i++
        row.push(cell.trim())
        if (row.some(Boolean)) rows.push(row)
        row = []
        cell = ''
      } else cell += ch
    }
  }
  if (cell.length || row.length) {
    row.push(cell.trim())
    if (row.some(Boolean)) rows.push(row)
  }
  return rows
}

function parseMetricNum(raw) {
  if (raw == null) return 0
  const s = String(raw).replace(/[,%\s]/g, '')
  const n = Number(s)
  return Number.isFinite(n) ? n : 0
}

function parseGscCsv(filePath) {
  const rows = parseCsv(readFileSync(filePath, 'utf8'))
  if (rows.length < 2) return []
  const headers = rows[0].map((h) => h.toLowerCase())
  const idxKey = 0
  const findCol = (patterns, fallback) => {
    const idx = headers.findIndex((h, i) => i > 0 && patterns.some((p) => h.includes(p)))
    return idx >= 0 ? idx : fallback
  }
  const idxClicks = findCol(['click', '点击'], 1)
  const idxImpr = findCol(['impression', '展示', '曝光'], 2)
  const idxCtr = findCol(['ctr', '点击率'], 3)
  const idxPos = findCol(['position', '排名'], 4)

  return rows.slice(1).map((r) => {
    const clicks = parseMetricNum(r[idxClicks])
    const impressions = parseMetricNum(r[idxImpr])
    let ctr = parseMetricNum(r[idxCtr])
    // 兼容小数形式 (0.017) 与百分比形式 (1.7%)
    if (ctr > 0 && ctr <= 1 && !String(r[idxCtr] || '').includes('%')) ctr = ctr * 100
    if (ctr === 0 && impressions > 0 && clicks > 0) ctr = (clicks / impressions) * 100
    const position = parseMetricNum(r[idxPos])
    return { key: r[idxKey], clicks, impressions, ctr, position }
  })
}

async function fetchGscApi(days) {
  const token = process.env.GSC_ACCESS_TOKEN
  const siteUrl = process.env.GSC_SITE_URL || `sc-domain:${new URL(CANONICAL_HOST).hostname}`
  if (!token) throw new Error('使用 --api 模式必须设置环境变量 GSC_ACCESS_TOKEN')
  const fmt = (d) => d.toISOString().slice(0, 10)
  const end = new Date(Date.now() - 2 * 86400_000) // GSC 数据通常延迟 2 天
  const start = new Date(end.getTime() - (days - 1) * 86400_000)

  const queryApi = async (dimension) => {
    const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        startDate: fmt(start),
        endDate: fmt(end),
        dimensions: [dimension],
        rowLimit: 500
      })
    })
    if (!res.ok) throw new Error(`GSC API 请求失败 (${res.status}): ${await res.text()}`)
    const data = await res.json()
    return (data.rows || []).map((r) => ({
      key: r.keys[0],
      clicks: r.clicks || 0,
      impressions: r.impressions || 0,
      ctr: (r.ctr || 0) * 100,
      position: r.position || 0
    }))
  }

  const [pages, queries] = await Promise.all([queryApi('page'), queryApi('query')])
  return { pages, queries, range: `${fmt(start)} ~ ${fmt(end)}` }
}

function normalizeUrlToPath(rawUrl) {
  try {
    return new URL(rawUrl).pathname
  } catch {
    return rawUrl.startsWith('/') ? rawUrl : '/' + rawUrl
  }
}

function buildReport({ pages, queries, range, site }) {
  const lines = [
    '# SEO 机会词与低 CTR 页面巡检报告',
    '',
    `- 生成时间：${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`,
    ...(range ? [`- GSC 数据区间：${range}`] : []),
    `- 本地可索引页面总数：${site.all.length}（中文 ${site.all.filter((p) => !p.isEn).length} / 英文 ${site.all.filter((p) => p.isEn).length}）`,
    ''
  ]

  if (pages.length || queries.length) {
    const totalClicks = pages.reduce((s, r) => s + r.clicks, 0) || queries.reduce((s, r) => s + r.clicks, 0)
    const totalImpr = pages.reduce((s, r) => s + r.impressions, 0) || queries.reduce((s, r) => s + r.impressions, 0)
    const avgCtr = totalImpr > 0 ? ((totalClicks / totalImpr) * 100).toFixed(2) : '0.00'
    lines.push(
      '## 1. 整体表现摘要',
      '',
      `- 总点击：**${totalClicks}**｜总曝光：**${totalImpr}**｜平均 CTR：**${avgCtr}%**`,
      ''
    )

    // 低 CTR 高曝光页面：曝光 >= 80 且 CTR < 2.5%
    const lowCtrPages = pages
      .filter((p) => p.impressions >= 80 && p.ctr < 2.5)
      .sort((a, b) => b.impressions * (4 - b.ctr) - a.impressions * (4 - a.ctr))
      .slice(0, 15)

    lines.push('## 2. 高曝光低点击率页面（优先改 Title / Description / FAQ）', '')
    if (!lowCtrPages.length) {
      lines.push('暂无命中（阈值：曝光 ≥ 80 且 CTR < 2.5%）。', '')
    } else {
      lines.push('| 页面路径 | 曝光 | 点击 | CTR | 平均排名 | 本地诊断 |')
      lines.push('|---|---:|---:|---:|---:|---|')
      for (const p of lowCtrPages) {
        const path = normalizeUrlToPath(p.key)
        const local = site.byPath.get(path) || site.byPath.get(path.replace(/\/$/, ''))
        const notes = []
        if (!local) notes.push('未匹配本地文件')
        else {
          if (local.isEn && local.title.length > 60) notes.push(`Title偏长(${local.title.length})`)
          if (!local.isEn && local.title.length > 35) notes.push(`Title偏长(${local.title.length})`)
          if (!local.hasFaq) notes.push('缺FAQ')
          if (!local.hasKeywords) notes.push('缺keywords')
          if (!notes.length) notes.push('建议重写Title对准搜索词')
        }
        lines.push(`| \`${path}\` | ${p.impressions} | ${p.clicks} | ${p.ctr.toFixed(1)}% | ${p.position.toFixed(1)} | ${notes.join(' · ')} |`)
      }
      lines.push('')
    }

    // 近前排机会词：排名 4–20 且曝光 >= 30
    const striking = queries
      .filter((q) => q.position >= 4 && q.position <= 20 && q.impressions >= 30)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 20)

    lines.push('## 3. 近前排冲刺机会词（排名 4–20，补内链/H2/FAQ 冲击 Top 3）', '')
    if (!striking.length) {
      lines.push('暂无命中（阈值：平均排名 4–20 且曝光 ≥ 30）。', '')
    } else {
      lines.push('| 查询词 | 曝光 | 点击 | CTR | 平均排名 | 建议动作 |')
      lines.push('|---|---:|---:|---:|---:|---|')
      for (const q of striking) {
        const action = q.position <= 10 ? '优化 Title + 补 FAQ 提 CTR' : '扩充 H2 章节 + 加 3 条站内锚文本'
        lines.push(`| ${q.key} | ${q.impressions} | ${q.clicks} | ${q.ctr.toFixed(1)}% | ${q.position.toFixed(1)} | ${action} |`)
      }
      lines.push('')
    }

    // 内容缺口词：有曝光 >= 30 但任何现有页面的标题/关键词/路径均未充分覆盖
    const pageHaystacks = site.all.map((p) => `${p.title} ${p.keywords} ${p.urlPath}`.toLowerCase())
    const isQueryCovered = (term) => {
      if (pageHaystacks.some((h) => h.includes(term))) return true
      const tokens = term.split(/[\s\-_/]+/).filter((w) => w.length >= 2)
      if (tokens.length < 2) return false
      return pageHaystacks.some((h) => {
        const matched = tokens.filter((t) => h.includes(t)).length
        return matched / tokens.length >= 0.75
      })
    }
    const gaps = queries
      .filter((q) => {
        if (q.impressions < 30) return false
        const term = q.key.toLowerCase().trim()
        if (term.length < 3) return false
        return !isQueryCovered(term)
      })
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 15)

    lines.push('## 4. 潜在新词/内容缺口（有曝光但站内无标题直接覆盖）', '')
    if (!gaps.length) {
      lines.push('暂无命中（阈值：曝光 ≥ 30 且无标题精确覆盖）。', '')
    } else {
      for (const g of gaps) {
        lines.push(`- **${g.key}**（曝光 ${g.impressions} · 点击 ${g.clicks} · 平均排名 ${g.position.toFixed(1)}）`)
      }
      lines.push('')
    }
  }

  // 本地静态元数据待办清单（始终附带，不依赖外部数据即可行动）
  const enLongTitles = site.all.filter((p) => p.isEn && p.title.length > 60)
  const zhLongTitles = site.all.filter((p) => !p.isEn && p.title.length > 35)
  const missingFaqEn = site.all.filter((p) => p.isEn && p.date && !p.hasFaq)
  const missingFaqZhRecent = site.all.filter((p) => !p.isEn && p.date.replace(/\./g, '-') >= '2026-12-01' && !p.hasFaq)

  lines.push(
    '## 本地元数据体检待办',
    '',
    `- 英文过长标题（>60 字符）：**${enLongTitles.length}** 篇`,
    `- 中文过长标题（>35 字）：**${zhLongTitles.length}** 篇`,
    `- 缺少 FAQ 的英文文章：**${missingFaqEn.length}** 篇`,
    `- 近期（2026-12 起）缺少 FAQ 的中文文章：**${missingFaqZhRecent.length}** 篇`,
    ''
  )
  if (enLongTitles.length) {
    lines.push('### 英文超长标题清单', '')
    for (const p of enLongTitles.slice(0, 10)) lines.push(`- \`${p.rel}\` (${p.title.length} chars): ${p.title}`)
    lines.push('')
  }
  if (missingFaqEn.length) {
    lines.push('### 缺 FAQ 的英文文章', '')
    for (const p of missingFaqEn.slice(0, 10)) lines.push(`- \`${p.rel}\`: ${p.title}`)
    lines.push('')
  }
  if (missingFaqZhRecent.length) {
    lines.push('### 近期缺 FAQ 的中文文章（2026-12 起）', '')
    for (const p of missingFaqZhRecent.slice(0, 15)) lines.push(`- \`${p.rel}\`: ${p.title}`)
    lines.push('')
  }
  return lines.join('\n')
}

async function main() {
  const opts = parseArgs(process.argv.slice(2))
  const site = loadSiteIndex()
  let pages = []
  let queries = []
  let range = ''

  if (opts.api) {
    const res = await fetchGscApi(opts.days)
    pages = res.pages
    queries = res.queries
    range = res.range
  } else {
    let pagesPath = opts.pages
    let queriesPath = opts.queries
    if (opts.dir && existsSync(opts.dir)) {
      for (const name of readdirSync(opts.dir)) {
        const lower = name.toLowerCase()
        if (!lower.endsWith('.csv')) continue
        if (!pagesPath && (lower.includes('page') || lower.includes('网页'))) pagesPath = join(opts.dir, name)
        if (!queriesPath && (lower.includes('quer') || lower.includes('查询'))) queriesPath = join(opts.dir, name)
      }
    }
    if (pagesPath && existsSync(pagesPath)) pages = parseGscCsv(pagesPath)
    if (queriesPath && existsSync(queriesPath)) queries = parseGscCsv(queriesPath)
  }

  const report = buildReport({ pages, queries, range, site })
  if (opts.out) {
    writeFileSync(opts.out, report)
    console.log(`[gsc-audit] 已输出报告到 ${opts.out}`)
  } else {
    process.stdout.write(report)
  }
}

main().catch((err) => {
  console.error('[gsc-audit] 执行失败:', err.message)
  process.exit(1)
})

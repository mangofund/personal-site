#!/usr/bin/env node
/**
 * 需求雷达 Stage 3（方案 A / 方案 B 共用写入器）：
 * 1. 校验草稿 JSON Schema 与证据 URL（可选对齐 raw 文件防幻觉链接）
 * 2. 跨周指纹去重提示
 * 3. 写入 docs/radar/data/issues/<week>.json
 * 4. 重建 docs/radar/data/index.json 与 docs/radar/data/history-index.json
 * 5. 渲染静态 SEO 周报页 docs/radar/issues/<week>.md
 * 6. 更新 docs/radar/index.md 的 frontmatter updated 日期
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { renderIssueMarkdown, validateRadarIssue } from '../lib/radar-schema.mjs'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const RADAR_DIR = join(ROOT, 'docs', 'radar')
const DATA_DIR = join(RADAR_DIR, 'data')
const ISSUES_DATA_DIR = join(DATA_DIR, 'issues')
const ISSUES_MD_DIR = join(RADAR_DIR, 'issues')
const INDEX_JSON_PATH = join(DATA_DIR, 'index.json')
const HISTORY_JSON_PATH = join(DATA_DIR, 'history-index.json')
const RADAR_INDEX_MD = join(RADAR_DIR, 'index.md')

function parseArgs(argv) {
  const args = { input: '', raw: '', allowExternalUrls: false }
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--input' && argv[i + 1]) args.input = argv[++i]
    else if (argv[i] === '--raw' && argv[i + 1]) args.raw = argv[++i]
    else if (argv[i] === '--allow-external-urls') args.allowExternalUrls = true
  }
  return args
}

function main() {
  const args = parseArgs(process.argv.slice(2))
  if (!args.input || !existsSync(args.input)) {
    console.error('[radar-apply] 请通过 --input <draft.json> 指定待写入的周报 JSON 文件')
    process.exit(1)
  }

  const draft = JSON.parse(readFileSync(args.input, 'utf8'))

  let allowedUrls = null
  if (!args.allowExternalUrls && args.raw && existsSync(args.raw)) {
    const rawPayload = JSON.parse(readFileSync(args.raw, 'utf8'))
    allowedUrls = new Set((rawPayload.signals ?? []).map((s) => s.url))
  }

  const check = validateRadarIssue(draft, { allowedUrls })
  if (!check.ok) {
    console.error('[radar-apply] 校验失败，已中止写入：')
    for (const e of check.errors) console.error(`  - ${e}`)
    process.exit(1)
  }

  const issue = check.issue

  mkdirSync(ISSUES_DATA_DIR, { recursive: true })
  mkdirSync(ISSUES_MD_DIR, { recursive: true })

  // 1. 写入单期完整 JSON
  const issueJsonPath = join(ISSUES_DATA_DIR, `${issue.week}.json`)
  writeFileSync(issueJsonPath, JSON.stringify(issue, null, 2) + '\n', 'utf8')

  // 2. 生成单期静态 Markdown 页（供 SEO 与 AI 检索直读）
  const issueMdPath = join(ISSUES_MD_DIR, `${issue.week}.md`)
  writeFileSync(issueMdPath, renderIssueMarkdown(issue), 'utf8')

  // 3. 扫描全部期数重建汇总索引 index.json 与去重表 history-index.json
  const issueFiles = readdirSync(ISSUES_DATA_DIR)
    .filter((f) => /^\d{4}-W\d{2}\.json$/.test(f))
    .sort((a, b) => b.localeCompare(a))

  const allIssues = issueFiles.map((f) => JSON.parse(readFileSync(join(ISSUES_DATA_DIR, f), 'utf8')))

  const indexData = {
    updatedAt: allIssues[0]?.date || issue.date,
    totalIssues: allIssues.length,
    totalItems: allIssues.reduce((sum, x) => sum + (x.items?.length ?? 0), 0),
    issues: allIssues.map((x) => ({
      week: x.week,
      date: x.date,
      mode: x.mode,
      model: x.model,
      rawCount: x.rawCount,
      sourcesUsed: x.sourcesUsed,
      summary: x.summary,
      itemCount: x.items.length,
      issueUrl: `/radar/issues/${x.week}`
    })),
    items: allIssues.flatMap((x) =>
      x.items.map((it) => ({
        ...it,
        date: x.date,
        issueUrl: `/radar/issues/${x.week}`
      }))
    )
  }
  writeFileSync(INDEX_JSON_PATH, JSON.stringify(indexData, null, 2) + '\n', 'utf8')

  const seenUrls = new Set()
  const fingerprints = new Set()
  const recentItems = []
  for (const x of allIssues) {
    for (const it of x.items) {
      if (it.fingerprint) fingerprints.add(it.fingerprint)
      for (const ev of it.evidence ?? []) {
        if (ev.url) seenUrls.add(ev.url)
      }
      if (recentItems.length < 80) {
        recentItems.push({
          week: x.week,
          targetProduct: it.targetProduct,
          title: it.title,
          fingerprint: it.fingerprint
        })
      }
    }
  }
  const historyData = {
    updatedAt: indexData.updatedAt,
    fingerprints: [...fingerprints],
    seenUrls: [...seenUrls],
    recentItems
  }
  writeFileSync(HISTORY_JSON_PATH, JSON.stringify(historyData, null, 2) + '\n', 'utf8')

  // 4. 同步更新 docs/radar/index.md 的 updated 日期
  if (existsSync(RADAR_INDEX_MD)) {
    const md = readFileSync(RADAR_INDEX_MD, 'utf8')
    const nextMd = md.replace(/^updated:\s*'[^']*'/m, `updated: '${indexData.updatedAt}'`)
    if (nextMd !== md) writeFileSync(RADAR_INDEX_MD, nextMd, 'utf8')
  }

  console.log(`[radar-apply] 已写入期数 ${issue.week}（${issue.items.length} 条创意）`)
  console.log(`  - ${issueJsonPath}`)
  console.log(`  - ${issueMdPath}`)
  console.log(`  - ${INDEX_JSON_PATH} (累计 ${indexData.totalIssues} 期 / ${indexData.totalItems} 条)`)
}

main()

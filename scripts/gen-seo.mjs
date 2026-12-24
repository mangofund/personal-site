// 构建时生成 SEO 文件:扫描 docs/**/*.md,输出
//   - docs/public/feed.xml    (RSS,只收录带 title+date 的文章页)
//   - docs/public/sitemap.xml  (全部真实页面,含 /en/;lastmod 用 git 提交时间,不用构建时的 mtime)
//   - docs/.vitepress/i18n-pairs.json (中英都有的路径,给导航语言切换)
// 英文文章不写入中文 RSS、首页 Latest、归档和 articles.json,避免中文站列表被英文稿挤掉。
//   - docs/public/_headers     (Cloudflare Pages 缓存:哈希资源 immutable,图片长缓存,HTML 重新验证)
//   - docs/public/robots.txt   (sitemap 地址跟随部署目标)
//   - docs/public/llms.txt      (给 AI 看的站点说明书:栏目+文章摘要+链接,随构建自动更新)
//   - docs/public/articles.json (给「我的收藏」页:文章 key/title/date/updated,updated 取 git 最后提交时间)
//   - 重写 docs/index.md 的 LATEST 板块(站内链接带 base 前缀)
// 部署目标由环境变量决定:BASE_PATH(默认 '/';GitHub Pages 构建时传 '/personal-site/'),
// SITE_URL(默认 https://mangofund.github.io;Cloudflare Pages 构建时传 https://xxx.pages.dev),
// CANONICAL_URL(默认=SITE_URL 去 base;GitHub Pages 镜像构建时传新域名,使 canonical/sitemap 指向新站)。
// 在 package.json 的 docs:build 中于 vitepress build 之前运行。
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const DOCS_DIR = fileURLToPath(new URL('../docs/', import.meta.url))
const PUBLIC_DIR = join(DOCS_DIR, 'public')
const REPO_DIR = fileURLToPath(new URL('../', import.meta.url))
const CONTENT_DATES_PATH = fileURLToPath(new URL('./content-dates.json', import.meta.url))
// 图片文件名不带内容哈希,缓存 30 天;替换同名文件后最多一个月生效。
const IMAGE_CACHE_SECONDS = 60 * 60 * 24 * 30
// Vite 内容哈希资源可以缓存一年且 immutable。
const HASHED_ASSET_CACHE_SECONDS = 60 * 60 * 24 * 365
const _rawDomain = (process.env.SITE_URL ?? 'https://mangofund.github.io').replace(/\/$/, '')
// 容错:没写 https:// 时自动补上,避免 canonical 写出裸域名
const SITE_DOMAIN = /^https?:\/\//i.test(_rawDomain) ? _rawDomain : `https://${_rawDomain}`
const BASE_PATH = process.env.BASE_PATH ?? '/'
const baseNoSlash = BASE_PATH.endsWith('/') && BASE_PATH.length > 1 ? BASE_PATH.slice(0, -1) : BASE_PATH === '/' ? '' : BASE_PATH
const SITE_URL = SITE_DOMAIN + baseNoSlash
// 规范域名:缺省=部署域名(去 base);GitHub Pages 镜像构建时通过 CANONICAL_URL 传入新域名,
// 使 sitemap/feed/robots.txt 指向新站(搜索引擎只收新站)
const _rawCanon = (process.env.CANONICAL_URL ?? SITE_DOMAIN).replace(/\/$/, '')
const CANONICAL_URL = /^https?:\/\//i.test(_rawCanon) ? _rawCanon : `https://${_rawCanon}`
const SITE_TITLE = 'PRO的茶里芒果'
const SITE_DESC = 'AI、投资、产品，以及一些关于世界如何运行的思考。'

function walk(dir) {
  const out = []
  for (const name of readdirSync(dir)) {
    if (name.startsWith('.')) continue
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) {
      if (name === 'public' || name === 'node_modules') continue
      out.push(...walk(p))
    } else if (name.endsWith('.md')) {
      out.push(p)
    }
  }
  return out
}

// 极简 frontmatter 解析:只取 title / description / date / draft
function parseFrontmatter(file) {
  const raw = readFileSync(file, 'utf8')
  if (!raw.startsWith('---')) return null
  const end = raw.indexOf('\n---', 3)
  if (end === -1) return null
  const fm = {}
  for (const line of raw.slice(3, end).split('\n')) {
    const m = line.match(/^([A-Za-z_]+):\s*(.*)$/)
    if (m) fm[m[1]] = m[2].trim().replace(/^['"]|['"]$/g, '')
  }
  return fm
}

function toUrlPath(file) {
  let rel = relative(DOCS_DIR, file).split(sep).join('/')
  rel = rel.replace(/\.md$/, '')
  if (rel === 'index') return '/'
  // 目录首页真实 URL 带尾斜杠，与 config.ts pagePath() 保持一致（防 canonical 死循环）
  if (rel.endsWith('/index')) return '/' + rel.slice(0, -'/index'.length) + '/'
  return '/' + rel
}

function isEnglishDoc(file) {
  const rel = relative(DOCS_DIR, file).split(sep).join('/')
  return rel === 'en.md' || rel.startsWith('en/')
}

// 中英都存在的 slug（首页用空字符串，目录首页保留尾斜杠如 "ai/"，与 Cloudflare Pages 规范 URL 一致）。给导航语言切换用。
function localeSlug(relNoExt) {
  const english = relNoExt === 'en' || relNoExt.startsWith('en/')
  let slug = english ? (relNoExt === 'en' ? 'index' : relNoExt.slice('en/'.length)) : relNoExt
  if (slug === 'index') slug = ''
  else if (slug.endsWith('/index')) slug = slug.slice(0, -'/index'.length) + '/'
  return { english, slug }
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

const files = walk(DOCS_DIR).sort()

// 浅克隆(Cloudflare Pages 默认 depth=1)里,没在最新一次提交里改过的文件没有提交时间。
// 能连上远端时加深历史;失败也不中断构建,改走 frontmatter / scripts/content-dates.json。
function ensureGitHistory() {
  let shallow = false
  try {
    shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], {
      cwd: REPO_DIR,
      encoding: 'utf8'
    }).trim() === 'true'
  } catch {
    return
  }
  if (!shallow) return
  try {
    execFileSync('git', ['fetch', '--deepen=400'], {
      cwd: REPO_DIR,
      stdio: 'ignore',
      timeout: 25000,
      env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }
    })
  } catch {
    console.warn('[gen-seo] 浅克隆且无法加深历史,lastmod 回退到 frontmatter / content-dates.json')
  }
}

// 每个文件的 map 值是最新一次提交的 committer 时间(%cI)，给 lastmod / updated 用。
// history 另存该文件全部提交时间（新→旧），同日排序时只取与 frontmatter date 同一天的那次。
// 不用工作区 mtime:checkout/构建会把它刷成现在。
function loadGitDates() {
  const map = new Map()
  const history = new Map()
  try {
    const out = execFileSync('git', ['log', '--format=%cI', '--name-only'], {
      cwd: REPO_DIR,
      encoding: 'utf8',
      maxBuffer: 32 * 1024 * 1024
    })
    let pending = null
    for (const line of out.split('\n')) {
      const text = line.trim()
      if (!text) continue
      if (/^\d{4}-\d{2}-\d{2}T/.test(text)) {
        pending = text
        continue
      }
      if (!pending) continue
      if (!map.has(text)) map.set(text, pending)
      let commits = history.get(text)
      if (!commits) {
        commits = []
        history.set(text, commits)
      }
      commits.push(pending)
    }
  } catch {
    console.warn('[gen-seo] 读取 git 提交时间失败,lastmod 回退到 frontmatter / content-dates.json')
  }
  map.history = history
  return map
}

function loadSnapshot() {
  try {
    const obj = JSON.parse(readFileSync(CONTENT_DATES_PATH, 'utf8'))
    return new Map(Object.entries(obj))
  } catch {
    return new Map()
  }
}

function repoRel(file) {
  return relative(REPO_DIR, file).split(sep).join('/')
}

// frontmatter 的 date/updated 是内容时间。纯日期原样输出,避免被解析成 UTC 午夜后跨天。
function frontmatterInstant(fm, key) {
  if (!fm || !fm[key]) return null
  const raw = String(fm[key]).trim()
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return null
  return d.toISOString()
}

function contentLastmod(file, fm, gitDates, snapshot) {
  const rel = repoRel(file)
  return gitDates.get(rel) || frontmatterInstant(fm, 'updated') || frontmatterInstant(fm, 'date') || snapshot.get(rel) || null
}

ensureGitHistory()
const gitDates = loadGitDates()
const snapshotDates = loadSnapshot()
const nextSnapshot = {}
for (const file of files) {
  const rel = repoRel(file)
  const instant = gitDates.get(rel) || snapshotDates.get(rel)
  if (instant) nextSnapshot[rel] = instant
}
const snapshotOut = JSON.stringify(
  Object.fromEntries(Object.keys(nextSnapshot).sort().map((key) => [key, nextSnapshot[key]])),
  null,
  2
) + '\n'
try {
  if (readFileSync(CONTENT_DATES_PATH, 'utf8') !== snapshotOut) writeFileSync(CONTENT_DATES_PATH, snapshotOut)
} catch {
  writeFileSync(CONTENT_DATES_PATH, snapshotOut)
}

// frontmatter 的 date 只到日历日，解析后都是 UTC 午夜，同日文章时间戳相同。
// 次级键：显式 order（整数，越大越靠前；未写 order 时 featured: true 视为 1），
// 再次是与 date 同一日历日（Asia/Shanghai）的 git 提交时间：取该日最新一次提交，
// 忽略之后改旧文的提交（浅克隆缺历史时回退 content-dates.json 里同一天的时间）。
// 展示仍用 dateStr，不把时间写进 date。
const SHANGHAI_OFFSET_MS = 8 * 60 * 60 * 1000

function shanghaiDay(ms) {
  const shifted = new Date(ms + SHANGHAI_OFFSET_MS)
  const month = String(shifted.getUTCMonth() + 1).padStart(2, '0')
  const day = String(shifted.getUTCDate()).padStart(2, '0')
  return `${shifted.getUTCFullYear()}-${month}-${day}`
}

function publishedAtOf(file, frontmatterDate) {
  const rel = repoRel(file)
  const day = String(frontmatterDate || '').slice(0, 10)
  const wantDay = /^\d{4}-\d{2}-\d{2}$/.test(day)
  const history = gitDates.history?.get(rel) || []
  for (const raw of history) {
    const parsed = Date.parse(raw)
    if (Number.isNaN(parsed)) continue
    if (wantDay && shanghaiDay(parsed) !== day) continue
    return parsed
  }
  const snap = Date.parse(snapshotDates.get(rel) || '')
  if (!Number.isNaN(snap) && (!wantDay || shanghaiDay(snap) === day)) return snap
  // 全新未提交文件:git 无记录、快照无记录。回退到构建时刻(正在发布),而不是 0。
  // 回 0 会让它在同日里 publishedAt 最小、排最后,首建沉底,下次构建 git 里有了
  // 提交时间才跳回正确位置。不用文件 mtime:它是写入时间,不是发布时间;
  // 构建时刻才是发布时刻,且一定晚于同日已提交文章,首建即排到正确位置。
  // 已提交过的文件不走这条(history 非空),保持回 0。
  if (history.length === 0 && Number.isNaN(snap)) return Date.now()
  return 0
}

function articleOrder(fm) {
  if (!fm) return 0
  if (fm.order != null && String(fm.order).trim() !== '') {
    const n = Number(fm.order)
    if (Number.isFinite(n)) return n
  }
  return fm.featured === 'true' ? 1 : 0
}

function compareByRecency(a, b) {
  const byDate = b.date - a.date
  if (byDate !== 0) return byDate
  const byOrder = (b.order || 0) - (a.order || 0)
  if (byOrder !== 0) return byOrder
  return (b.publishedAt || 0) - (a.publishedAt || 0)
}

// ---- sitemap.xml:全部会构建出来的真实页面,noindex 页除外 ----
// 2026-10-23 用户拍板:noindex 页移出 sitemap(Google 指引:noindex URL 不应进 sitemap)。
// 页面本身照常构建、可访问,只是不主动提交给搜索引擎;RSS 继续只收正式文章。
const sitemapUrls = files
  .filter((f) => parseFrontmatter(f)?.noindex !== 'true')
  .map((f) => {
    const fm = parseFrontmatter(f)
    const loc = CANONICAL_URL + toUrlPath(f)
    const lastmod = contentLastmod(f, fm, gitDates, snapshotDates)
    const lastmodTag = lastmod ? `<lastmod>${esc(lastmod)}</lastmod>` : ''
    return `  <url><loc>${esc(loc)}</loc>${lastmodTag}</url>`
  })
  .join('\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`

const parseTags = (raw) => {
  if (!raw) return []
  const t = String(raw).trim()
  if (t.startsWith('[') && t.endsWith(']')) {
    return t.slice(1, -1).split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean)
  }
  return []
}

// ---- feed.xml:只收录文章页(带 title+date,非草稿) ----
const items = []
for (const file of files) {
  if (isEnglishDoc(file)) continue  // 英文页不进中文 RSS / 首页 Latest / 归档
  const fm = parseFrontmatter(file)
  if (!fm || !fm.title || !fm.date) continue
  if (fm.draft === 'true') continue
  if (fm.noindex === 'true') continue  // noindex 页面不进 RSS
  const d = new Date(fm.date)
  if (Number.isNaN(d.getTime())) continue
  const updatedDay = fm.updated ? String(fm.updated).trim().slice(0, 10) : ''
  items.push({
    title: fm.title,
    description: fm.description || '',
    category: fm.category || '',
    tags: parseTags(fm.tags),
    image: fm.image || (readFileSync(file, 'utf8').match(/!\[[^\]]*\]\(([^)]+)\)/)?.[1] || ''),
    date: d,
    dateStr: fm.date.replace(/-/g, '.'),
    updatedStr: /^\d{4}-\d{2}-\d{2}$/.test(updatedDay) && updatedDay > fm.date.slice(0, 10) ? updatedDay.replace(/-/g, '.') : '',
    order: articleOrder(fm),
    publishedAt: publishedAtOf(file, fm.date),
    link: CANONICAL_URL + toUrlPath(file),
    urlPath: baseNoSlash + toUrlPath(file)
  })
}
items.sort(compareByRecency)

const feedItems = items
  .map(
    (it) => `    <item>
      <title>${esc(it.title)}</title>
      <link>${esc(it.link)}</link>
      <guid isPermaLink="true">${esc(it.link)}</guid>
      <pubDate>${it.date.toUTCString()}</pubDate>
      <description>${esc(it.description)}</description>
    </item>`
  )
  .join('\n')

const feed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE_TITLE)}</title>
    <link>${CANONICAL_URL}/</link>
    <atom:link href="${CANONICAL_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${esc(SITE_DESC)}</description>
    <language>zh-CN</language>
${items.length > 0 ? `    <lastBuildDate>${items[0].date.toUTCString()}</lastBuildDate>\n` : ''}${feedItems}
  </channel>
</rss>
`

mkdirSync(PUBLIC_DIR, { recursive: true })
writeFileSync(join(PUBLIC_DIR, 'sitemap.xml'), sitemap)
writeFileSync(join(PUBLIC_DIR, 'feed.xml'), feed)

// ---- _headers:Cloudflare Pages 按请求路径匹配。----
// 同一个请求命中两条 Cache-Control 时,值会被逗号拼在一起,所以不要再写一条 /* 兜底。
const htmlCache = 'public, max-age=0, must-revalidate'
const headerBlocks = [
  '# 由 scripts/gen-seo.mjs 生成,勿手工改。',
  '# 哈希静态资源长期 immutable;图片长缓存;HTML / feed / sitemap 每次重新验证。',
  ''
]
function pushCache(pattern, value) {
  headerBlocks.push(`${pattern}\n  Cache-Control: ${value}\n`)
}
// 安全响应头（参考 claude-seo 的技术审计清单）。与 Cache-Control 是不同的头，/* 不会和缓存规则叠加。
// 全站不设 CSP：站内注入 GA4 / AdSense，贸然收紧会拦截脚本。
// /admin 单独收紧。与 docs/public/admin/index.html 的 meta CSP 保持一致（Sveltia CSP builder：基础指令 + GitHub）。
// Sveltia bundle 钉死 0.259.0 版 + SRI hash（2026-11-05 安全审计 medium 项修复）；CSP 只放行钉死版本的
// unpkg 路径（主 bundle 的 lazy chunks、Shiki 引擎 @sveltia/ui@0.89.0、语言/主题 @shikijs/langs|themes@4.6.0、
// locale @0.259.0/locales、版本检查 package.json），不放行裸 unpkg 主机。升级版本时与 index.html、check-seo.mjs 同步改。
const SVELTIA_VERSION = '0.259.0'
const SVELTIA_SRI_HASH = 'sha384-cwh6NV6WNFXT5pPeyg2w/wR/7KLsmLAXD4pyq9Dr1qHn0wI5hffjaa0RiG92TF8h'
const ADMIN_CSP = [
  "style-src 'self' 'unsafe-inline'",
  'font-src \'self\' https://cdn.jsdelivr.net',
  "img-src 'self' blob: data: https://*.githubusercontent.com",
  'media-src blob:',
  'frame-src blob:',
  `script-src 'self' '${SVELTIA_SRI_HASH}' https://unpkg.com/@sveltia/cms@${SVELTIA_VERSION}/ https://unpkg.com/@sveltia/ui@0.89.0/ https://unpkg.com/@shikijs/langs@4.6.0/ https://unpkg.com/@shikijs/themes@4.6.0/`,
  `connect-src 'self' blob: data: https://unpkg.com/@sveltia/cms@${SVELTIA_VERSION}/ https://unpkg.com/@sveltia/cms/package.json https://api.github.com https://www.githubstatus.com`,
  'manifest-src blob:'
].join('; ')
headerBlocks.push([
  '/*',
  '  X-Content-Type-Options: nosniff',
  '  X-Frame-Options: SAMEORIGIN',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
  ...(SITE_DOMAIN !== CANONICAL_URL ? ['  X-Robots-Tag: noindex, nofollow'] : []),
  ''
].join('\n'))
// /admin 规则必须排在文件最前：Cloudflare Pages 的 _headers 最多只认前 100 条规则，
// 本文件约 299 条（每页一条缓存规则），排在末尾的 /admin 块线上根本不生效
// （2026-11-05 安全审计修复时实测：线上 /admin/ 响应无 Content-Security-Policy 头）。
// meta CSP 仍在 index.html 里兜底，但响应头 CSP 也要真正发出来才算修完。
const adminHeaderBody = [
  '  Cache-Control: public, max-age=0, must-revalidate',
  `  Content-Security-Policy: ${ADMIN_CSP}`,
  '  X-Content-Type-Options: nosniff',
  '  X-Frame-Options: SAMEORIGIN',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
  ''
].join('\n')
for (const pattern of ['/admin', '/admin/', '/admin/*']) {
  headerBlocks.push(`${pattern}\n${adminHeaderBody}`)
}
// feed / sitemap 是裸 XML，没有 HTML canonical 标签可写：Google 会把 www 与主域
// 当成两个重复版本（2026-11-10 GSC：www.promangofund.com/feed.xml 被报
// “重复网页，用户未选定规范网页”）。用 HTTP Link 头指明规范地址。
// 必须排在前 100 条规则内才在线上生效（Cloudflare Pages 上限），不能放在
// 后面 assets 循环里（/feed.xml 原先排在约第 300 条，线上根本不生效）。
for (const xml of ['/feed.xml', '/en/feed.xml', '/sitemap.xml']) {
  headerBlocks.push(`${xml}\n  Cache-Control: ${htmlCache}\n  Link: <${CANONICAL_URL}${xml}>; rel="canonical"\n`)
}
// /charts/* 是文章内嵌 iframe 图表碎片，不应被搜索引擎独立收录（必须在前 100 条规则内）
headerBlocks.push(`/charts/*\n  Cache-Control: ${htmlCache}\n  X-Robots-Tag: noindex, nofollow\n`)
const seenHeaderPaths = new Set()
for (const file of files) {
  const path = toUrlPath(file)
  // toUrlPath 对目录首页已带尾斜杠，先归一化再生成「无斜杠/带斜杠」两版，避免出现 /about//
  const base = path === '/' ? '/' : path.replace(/\/$/, '')
  const variants = path === '/' ? ['/'] : [base, `${base}/`]
  for (const variant of variants) {
    if (seenHeaderPaths.has(variant)) continue
    seenHeaderPaths.add(variant)
    pushCache(variant, htmlCache)
  }
}
for (const asset of ['/robots.txt', '/llms.txt', '/llms-full.txt', '/articles.json', '/404.html']) {
  pushCache(asset, htmlCache)
}
pushCache('/assets/*', `public, max-age=${HASHED_ASSET_CACHE_SECONDS}, immutable`)
pushCache('/images/*', `public, max-age=${IMAGE_CACHE_SECONDS}`)
pushCache('/skills/sources/*', htmlCache)
pushCache('/skills/zips/*', htmlCache)
for (const icon of ['/favicon.ico', '/favicon-32x32.png', '/favicon-16x16.png', '/apple-touch-icon.png']) {
  pushCache(icon, `public, max-age=${IMAGE_CACHE_SECONDS}`)
}
writeFileSync(join(PUBLIC_DIR, '_headers'), headerBlocks.join('\n'))
writeFileSync(join(PUBLIC_DIR, 'robots.txt'),
`# PRO的茶里芒果 - 爬虫访问策略
# AI 搜索与训练爬虫的官方文档：
# - OpenAI: https://platform.openai.com/docs/bots
# - Anthropic: https://support.claude.com/en/articles/8896518
# - Perplexity: https://docs.perplexity.ai/guides/bots

User-agent: *
Allow: /
Disallow: /admin/
Disallow: /unnoticed/review
Disallow: /cdn-cgi/
Disallow: /charts/

# --- AI 搜索爬虫：明确允许 ---
# 用于 ChatGPT / Claude / Perplexity 的搜索结果展示，不用于模型训练
User-agent: OAI-SearchBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

# --- AI 用户触发抓取：明确允许 ---
# 用户在 ChatGPT / Claude 中主动要求访问页面时触发
User-agent: ChatGPT-User
Allow: /

User-agent: Claude-User
Allow: /

# --- AI 训练爬虫：当前允许（与 User-agent: * 一致）---
# GPTBot 抓取的内容可能用于 OpenAI 模型训练
# ClaudeBot 抓取的内容可能用于 Anthropic 模型训练
# 如需排除，请将下方 Allow 改为 Disallow: /
User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

# --- 苹果与谷歌：搜索抓取允许；Extended 是训练/Apple Intelligence 的独立开关，不影响搜索收录 ---
User-agent: Googlebot
Allow: /

User-agent: Applebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${CANONICAL_URL}/sitemap.xml
`)

// ---- llms.txt:给 AI 爬虫/问答引擎看的站点说明书(标题+一句话摘要+链接,随构建自动更新) ----
const llmsByCat = new Map()
for (const it of items) {
  const cat = it.category || '未分类'
  if (!llmsByCat.has(cat)) llmsByCat.set(cat, [])
  llmsByCat.get(cat).push(it)
}
const llmsSections = [...llmsByCat.entries()]
  .map(([cat, list]) => `## ${cat}\n\n${list.map((it) => `- [${it.title}](${it.link})：${it.description}（${it.dateStr}）`).join('\n')}`)
  .join('\n\n')

// 中文非定时文章页（工作流指南 + 技能详情页 + AI 产品比价与重置页 + 指标/核心专题页），避免中文 llms.txt 漏掉核心资产
const zhGuideItems = []
const zhSkillItems = []
const zhProductItems = []
const zhIndicatorItems = []
const zhHubItems = []
const CORE_HUB_RELS = new Set(['projects/index.md', 'enterprise-mcp/index.md', 'radar/index.md', 'about/index.md'])
for (const file of files) {
  if (isEnglishDoc(file)) continue
  const rel = relative(DOCS_DIR, file).split(sep).join('/')
  const fm = parseFrontmatter(file)
  if (!fm || !fm.title || !fm.description) continue
  if (fm.draft === 'true' || fm.noindex === 'true') continue
  const updatedDay = fm.updated ? String(fm.updated).trim().slice(0, 10) : ''
  const updatedStr = /^\d{4}-\d{2}-\d{2}$/.test(updatedDay) ? updatedDay.replace(/-/g, '.') : ''
  if (rel.startsWith('ai/workflows/') && !fm.date) {
    zhGuideItems.push({ title: fm.title, description: fm.description, link: CANONICAL_URL + toUrlPath(file), updatedStr, tags: parseTags(fm.tags), file })
  } else if (rel.startsWith('skills/') && rel !== 'skills/index.md') {
    zhSkillItems.push({ title: fm.title, description: fm.description, link: CANONICAL_URL + toUrlPath(file), updatedStr, file })
  } else if (rel.startsWith('ai-products/')) {
    zhProductItems.push({ title: fm.title, description: fm.description, link: CANONICAL_URL + toUrlPath(file), updatedStr, file })
  } else if (rel.startsWith('indicators/') && rel !== 'indicators/index.md') {
    zhIndicatorItems.push({ title: fm.title, description: fm.description, link: CANONICAL_URL + toUrlPath(file), updatedStr, tags: parseTags(fm.tags), file })
  } else if (CORE_HUB_RELS.has(rel)) {
    zhHubItems.push({ title: fm.title, description: fm.description, link: CANONICAL_URL + toUrlPath(file), updatedStr, file })
  }
}
zhGuideItems.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'))
zhSkillItems.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'))
zhProductItems.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'))
zhIndicatorItems.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'))
zhHubItems.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'))
const zhGuidesSection = zhGuideItems.length
  ? `\n## 工作流指南\n\n${zhGuideItems.map((it) => `- [${it.title}](${it.link})：${it.description}`).join('\n')}\n`
  : ''
const zhProductsSection = zhProductItems.length
  ? `\n## AI 产品比价与额度重置\n\n${zhProductItems.map((it) => `- [${it.title}](${it.link})：${it.description}`).join('\n')}\n`
  : ''
const zhIndicatorsSection = zhIndicatorItems.length
  ? `\n## 宏观与市场指标\n\n${zhIndicatorItems.map((it) => `- [${it.title}](${it.link})：${it.description}`).join('\n')}\n`
  : ''
const zhSkillsSection = zhSkillItems.length
  ? `\n## 技能商店\n\n${zhSkillItems.map((it) => `- [${it.title}](${it.link})：${it.description}`).join('\n')}\n`
  : ''

const enLlmsItems = []
for (const file of files) {
  if (!isEnglishDoc(file)) continue
  const fm = parseFrontmatter(file)
  if (!fm || !fm.title || !fm.date) continue
  if (fm.draft === 'true' || fm.noindex === 'true') continue
  const d = new Date(fm.date)
  if (Number.isNaN(d.getTime())) continue
  const rawBody = readFileSync(file, 'utf8')
  enLlmsItems.push({
    title: fm.title,
    description: fm.description || '',
    category: fm.category || '',
    tags: parseTags(fm.tags),
    image: fm.image || (rawBody.match(/!\[[^\]]*\]\(([^)]+)\)/)?.[1] || ''),
    date: d,
    dateStr: fm.date.replace(/-/g, '.'),
    order: articleOrder(fm),
    publishedAt: publishedAtOf(file, fm.date),
    link: CANONICAL_URL + toUrlPath(file),
    urlPath: baseNoSlash + toUrlPath(file),
    file
  })
}
enLlmsItems.sort(compareByRecency)
const enPageItems = []
const enWorkflowItems = []
for (const file of files) {
  if (!isEnglishDoc(file)) continue
  const rel = relative(DOCS_DIR, file).split(sep).join('/')
  const fm = parseFrontmatter(file)
  if (!fm || !fm.title || !fm.description || fm.date) continue
  if (fm.draft === 'true' || fm.noindex === 'true') continue
  const item = {
    title: fm.title,
    description: fm.description,
    link: CANONICAL_URL + toUrlPath(file),
    urlPath: baseNoSlash + toUrlPath(file),
    file
  }
  enPageItems.push(item)
  if (rel.startsWith('en/ai/workflows/')) {
    const rawBody = readFileSync(file, 'utf8')
    const dateRaw = String(contentLastmod(file, fm, gitDates, snapshotDates) || '2026-10-20').slice(0, 10)
    const d = new Date(dateRaw)
    const zhCounterpart = join(DOCS_DIR, rel.slice('en/'.length))
    let img = fm.image || (rawBody.match(/!\[[^\]]*\]\(([^)]+)\)/)?.[1] || '')
    if (!img) {
      try {
        const zhFm = parseFrontmatter(zhCounterpart)
        if (zhFm?.image) img = zhFm.image
      } catch { /* ignore */ }
    }
    enWorkflowItems.push({
      ...item,
      category: 'AI',
      image: img,
      date: Number.isNaN(d.getTime()) ? new Date('2026-10-20') : d,
      dateStr: dateRaw.replace(/-/g, '.'),
      order: 0,
      publishedAt: Number.isNaN(d.getTime()) ? 0 : d.getTime()
    })
  }
}
enPageItems.sort((a, b) => a.title.localeCompare(b.title))
const enLlmsLines = [
  ...enLlmsItems.map((it) => `- [${it.title}](${it.link}): ${it.description} (${it.dateStr})`),
  ...enPageItems.map((it) => `- [${it.title}](${it.link}): ${it.description}`)
]
const enLlmsSection = enLlmsLines.length
  ? `\n## English\n\n${enLlmsLines.join('\n')}\n`
  : ''
const llms = `# ${SITE_TITLE}

> ${SITE_DESC}

中文个人知识库网站，主域名 ${CANONICAL_URL}/，作者 pro（PRO的茶里芒果 / Pro's MangoFund）。内容围绕 AI、Agent Skills、投资、产品与长期思考展开，均为原创文章与可复用工作流。

## 栏目

- [机构与市场指标](${CANONICAL_URL}/indicators/institutional-indicators)：35 个机构投资者核心指标与每日金价参考
- [AI 产品工具](${CANONICAL_URL}/ai/)：订阅比价、额度重置记录与邀请码共享
- [投资](${CANONICAL_URL}/investment/)：美股与长期主义
- [思考](${CANONICAL_URL}/thinking/)：财富、技术与社会
- [企业 MCP 目录](${CANONICAL_URL}/enterprise-mcp/)：国内可用企业 MCP 服务汇总
- [技能商店](${CANONICAL_URL}/skills/)：可直接用于 Codex / Claude Code 的 Agent Skills
- [项目](${CANONICAL_URL}/projects/)：自研产品与朋友的开源项目
- [工具](${CANONICAL_URL}/unnoticed/)：网友提交的独立作品，确认简介后即公开展示
- [雷达](${CANONICAL_URL}/radar/)：每周从公开社区与商店反馈提炼的真实产品功能缺口与 MVP 创意
- [全部归档](${CANONICAL_URL}/archive)
- [关于](${CANONICAL_URL}/about/)

${llmsSections}
${zhGuidesSection}${zhProductsSection}${zhIndicatorsSection}${zhSkillsSection}${enLlmsSection}
## 订阅与完整索引

- RSS (中文): ${CANONICAL_URL}/feed.xml
- RSS (English): ${CANONICAL_URL}/en/feed.xml
- 完整站内知识摘要: ${CANONICAL_URL}/llms-full.txt
- Sitemap: ${CANONICAL_URL}/sitemap.xml
`
writeFileSync(join(PUBLIC_DIR, 'llms.txt'), llms)

// ---- llms-full.txt:面向 AI 检索与 RAG 的全站结构化摘要（含 H2 提纲与 FAQ 问答）----
function unquoteYaml(raw) {
  const s = raw.trim()
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1).replace(/''/g, "'").replace(/\\"/g, '"')
  }
  return s
}

function extractOutlineAndFaq(filePath) {
  let raw = ''
  try { raw = readFileSync(filePath, 'utf8') } catch { return { headings: [], faqs: [] } }
  let fmPart = ''
  let body = raw
  if (raw.startsWith('---')) {
    const end = raw.indexOf('\n---', 3)
    if (end !== -1) { fmPart = raw.slice(3, end); body = raw.slice(end + 4) }
  }
  const cleanBody = body.replace(/```[\s\S]*?```/g, '')
  const headings = [...cleanBody.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim()).slice(0, 8)
  const faqs = []
  // 注意：JS 正则没有 \Z（\Z 会匹配字面量 Z），必须用 (?![\s\S]) 匹配 frontmatter 末尾
  const faqMatch = fmPart.match(/^faq:\s*\n([\s\S]*?)(?=^[A-Za-z_]+:|(?![\s\S]))/m)
  if (faqMatch) {
    const lines = faqMatch[1].split('\n')
    let curQ = null
    let curA = null
    const flush = () => {
      if (curQ && curA) faqs.push({ q: curQ, a: curA })
      curQ = null
      curA = null
    }
    for (const line of lines) {
      const qm = line.match(/^\s*-\s*q:\s*(.+)$/)
      const am = line.match(/^\s*a:\s*(.+)$/)
      if (qm) {
        flush()
        curQ = unquoteYaml(qm[1])
      } else if (am && curQ) {
        curA = unquoteYaml(am[1])
      } else if (curA && /^\s{6,}\S/.test(line)) {
        curA += ' ' + unquoteYaml(line)
      } else if (curQ && !curA && /^\s{6,}\S/.test(line)) {
        curQ += ' ' + unquoteYaml(line)
      }
    }
    flush()
  }
  return { headings, faqs }
}

function formatFullEntry(it, filePath) {
  const { headings, faqs } = filePath ? extractOutlineAndFaq(filePath) : { headings: [], faqs: [] }
  const lines = [
    `### ${it.title}`,
    `- URL: ${it.link}`,
    ...(it.dateStr ? [`- Date: ${it.dateStr}`] : []),
    ...(it.updatedStr ? [`- Updated: ${it.updatedStr}`] : []),
    ...(it.category ? [`- Category: ${it.category}`] : []),
    ...(Array.isArray(it.tags) && it.tags.length ? [`- Tags: ${it.tags.join(', ')}`] : []),
    `- Summary: ${it.description}`
  ]
  if (headings.length) lines.push(`- Sections: ${headings.join(' / ')}`)
  if (faqs.length) {
    lines.push('- FAQ:')
    for (const f of faqs) lines.push(`  - Q: ${f.q}\n    A: ${f.a}`)
  }
  return lines.join('\n')
}

const zhFileByLink = new Map(files.filter((f) => !isEnglishDoc(f)).map((f) => [CANONICAL_URL + toUrlPath(f), f]))
const enHubPages = enPageItems.filter((it) => !it.link.includes('/ai/workflows/'))
const llmsFullParts = [
  `# ${SITE_TITLE} — Full Knowledge Digest`,
  '',
  `> ${SITE_DESC}`,
  '',
  `- Site: ${CANONICAL_URL}/`,
  `- Author: pro (PRO的茶里芒果 / Pro's MangoFund)`,
  `- GitHub: https://github.com/mangofund`,
  `- X: https://x.com/PRO_AI_99T`,
  '',
  '## 核心专题与项目（Hubs & Products）',
  '',
  ...zhHubItems.map((it) => formatFullEntry(it, it.file)),
  '',
  '## 宏观与市场指标',
  '',
  ...zhIndicatorItems.map((it) => formatFullEntry(it, it.file)),
  '',
  '## 中文原创文章',
  '',
  ...items.map((it) => formatFullEntry(it, zhFileByLink.get(it.link))),
  '',
  '## 中文工作流指南',
  '',
  ...zhGuideItems.map((it) => formatFullEntry(it, it.file)),
  '',
  '## 中文 AI 产品比价与额度重置',
  '',
  ...zhProductItems.map((it) => formatFullEntry(it, it.file)),
  '',
  '## 中文技能商店（Agent Skills）',
  '',
  ...zhSkillItems.map((it) => `- [${it.title}](${it.link})：${it.description}`),
  '',
  '## English Articles',
  '',
  ...enLlmsItems.map((it) => formatFullEntry(it, it.file)),
  '',
  '## English Workflow Guides',
  '',
  ...enWorkflowItems.map((it) => formatFullEntry(it, it.file)),
  ...(enHubPages.length ? ['', '## English Hubs & Projects', '', ...enHubPages.map((it) => formatFullEntry(it, it.file))] : [])
]
writeFileSync(join(PUBLIC_DIR, 'llms-full.txt'), llmsFullParts.join('\n') + '\n')

// ---- 英文 RSS (/en/feed.xml) ----
const enFeedEntries = [...enLlmsItems, ...enWorkflowItems].sort(compareByRecency)
const enFeedItems = enFeedEntries
  .map(
    (it) => `    <item>
      <title>${esc(it.title)}</title>
      <link>${esc(it.link)}</link>
      <guid isPermaLink="true">${esc(it.link)}</guid>
      <pubDate>${it.date.toUTCString()}</pubDate>
      <description>${esc(it.description)}</description>
    </item>`
  )
  .join('\n')
const enFeed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Pro's MangoFund</title>
    <link>${CANONICAL_URL}/en/</link>
    <atom:link href="${CANONICAL_URL}/en/feed.xml" rel="self" type="application/rss+xml" />
    <description>English notes from Pro's MangoFund on AI products, investing, and building software with AI coding agents.</description>
    <language>en</language>
${enFeedEntries.length > 0 ? `    <lastBuildDate>${enFeedEntries[0].date.toUTCString()}</lastBuildDate>\n` : ''}${enFeedItems}
  </channel>
</rss>
`
mkdirSync(join(PUBLIC_DIR, 'en'), { recursive: true })
writeFileSync(join(PUBLIC_DIR, 'en', 'feed.xml'), enFeed)

// ---- 英文首页文章流自动生成 + 英文首页 Blog JSON-LD & 相关推荐清单 ----
writeFileSync(join(DOCS_DIR, '.vitepress', 'en-latest-posts.json'), JSON.stringify(enFeedEntries.map((it) => ({
  title: it.title,
  description: it.description,
  category: it.category || 'AI',
  tags: it.tags || [],
  url: it.link,
  date: it.date.toISOString(),
  image: it.image ? CANONICAL_URL + (it.image.startsWith('/') ? it.image : '/' + it.image) : ''
}))))
const enFeedRowsHtml = enFeedEntries.map((it, i) => {
  const image = it.image ? (it.image.startsWith('/') ? it.image : '/' + it.image) : ''
  const loadAttrs = i === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'
  const media = image
    ? `<img class="archive-card-img" src="${esc(image)}" alt="${esc(it.title)}" ${loadAttrs} decoding="async" />`
    : `<div class="archive-card-img archive-card-placeholder" aria-hidden="true"><span>AI</span></div>`
  const iso = it.dateStr.replace(/\./g, '-')
  return `      <a class="feed-row" href="${it.urlPath}"><div class="feed-row-head"><strong>${esc(it.title)}</strong><span class="feed-row-date"> · <time datetime="${iso}">${it.dateStr}</time></span></div><div class="feed-row-body"><div class="feed-row-thumb">${media}</div><p>${esc(it.description)}</p></div></a>`
}).join('\n')
const enIndexPath = join(DOCS_DIR, 'en', 'index.md')
try {
  const enIndexSrc = readFileSync(enIndexPath, 'utf8')
  const enBlock = `<!-- EN-LATEST-START:auto-generated by scripts/gen-seo.mjs -->\n    <div class="feed-list">\n${enFeedRowsHtml}\n    </div>\n    <!-- EN-LATEST-END -->`
  const enUpdated = enIndexSrc.replace(/<!-- EN-LATEST-START[\s\S]*?<!-- EN-LATEST-END -->/, enBlock)
  if (enUpdated !== enIndexSrc) writeFileSync(enIndexPath, enUpdated)
} catch { /* ignore if en/index.md not present */ }

// ---- 首页 Latest:横幅轮播 3 篇 + 图文小卡 4 篇 + 文字列表 6 篇,自动写入 docs/index.md ----
// 首屏尽量多露出文章:轮播占整行(横幅图 + 下方随轮播同步切换的标题摘要),下面 2×2 小卡,再下面是紧凑列表。
const LATEST_CAROUSEL = 3
const LATEST_CARDS = 4
const LATEST_ROWS = 6
const TOPIC_LINKS = { AI: '/archive?category=AI', 投资: '/investment/', 思考: '/thinking/' }
const imgPath = (it) => (it.image ? (it.image.startsWith('/') ? it.image : '/' + it.image) : '')
const isoDay = (it) => it.dateStr.replace(/\./g, '-')
const metaHtml = (it) => '<span class="article-card-meta">' + (it.category ? '<span class="article-card-cat">' + esc(it.category) + '</span>' : '') +
  '<time datetime="' + isoDay(it) + '">' + it.dateStr + '</time></span>'
const latestCard = (it) => {
  const image = imgPath(it)
  const thumb = image
    ? '<img class="article-card-thumb" src="' + esc(image) + '" alt="' + esc(it.title) + '" loading="lazy" decoding="async" />'
    : '<div class="article-card-thumb article-card-placeholder"></div>'
  return '      <a class="article-card" href="' + it.urlPath + '">' +
    '\n        ' + thumb +
    '\n        <div class="article-card-body">' + metaHtml(it) + '<strong>' + esc(it.title) + '</strong></div>' +
    '\n      </a>'
}
const carouselSlide = (it, i) => {
  const image = imgPath(it)
  // 第一张在首屏(LCP 候选),立即高优先级加载;其余懒加载
  const loadAttrs = i === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'
  const media = image
    ? '<img class="hc-img" src="' + esc(image) + '" alt="' + esc(it.title) + '" ' + loadAttrs + ' decoding="async" />'
    : '<div class="hc-img article-card-placeholder"></div>'
  return '        <a class="hc-slide' + (i === 0 ? ' is-active' : '') + '" href="' + it.urlPath + '">' + media + '</a>'
}
const carouselPanel = (it, i) => {
  const desc = it.description ? '<small>' + esc(it.description) + '</small>' : ''
  return '        <a class="hc-panel' + (i === 0 ? ' is-active' : '') + '" href="' + it.urlPath + '">' +
    '\n          ' + metaHtml(it) +
    '\n          <strong>' + esc(it.title) + '</strong>' + desc +
    '\n        </a>'
}
// 置顶必读:check-seo 要求这些文章常驻首页图文卡区(小卡,轮播区不算)。
// 置顶文章排在卡区末尾,先列出的占更靠后的卡位;其余文章按时间顺序补齐轮播、卡片与列表,总数不变。
// PINNED_LATEST 写站内路径,不含 BASE_PATH。镜像站构建时 urlPath 带前缀,比较前先剥掉,
// 否则 GitHub Pages(BASE_PATH=/personal-site/)匹配失败,文章掉进文字列表,check-seo 报「中文首页丢失了 Claude 搜索热度」。
const PINNED_LATEST = ['/ai/trends/claude-search-surge', '/ai/trends/claude-prevent-ban-guide']
const sitePath = (urlPath) => {
  if (!baseNoSlash) return urlPath
  const prefix = baseNoSlash.endsWith('/') ? baseNoSlash : baseNoSlash + '/'
  if (urlPath === baseNoSlash) return '/'
  if (urlPath.startsWith(prefix)) return '/' + urlPath.slice(prefix.length)
  return urlPath
}
const latestItemsRaw = items.slice(0, LATEST_CAROUSEL + LATEST_CARDS + LATEST_ROWS)
const pinnedItems = PINNED_LATEST
  .map((path) => items.find((it) => sitePath(it.urlPath) === path))
  .filter(Boolean)
  .slice(-LATEST_CARDS)
const latestRest = latestItemsRaw.filter((it) => !pinnedItems.includes(it))
const cardFillCount = LATEST_CARDS - pinnedItems.length
const latestItems = [
  ...latestRest.slice(0, LATEST_CAROUSEL),
  ...latestRest.slice(LATEST_CAROUSEL, LATEST_CAROUSEL + cardFillCount),
  ...pinnedItems,
  ...latestRest.slice(LATEST_CAROUSEL + cardFillCount, LATEST_CAROUSEL + cardFillCount + LATEST_ROWS),
]
const carouselItems = latestItems.slice(0, LATEST_CAROUSEL)
const carouselSlides = carouselItems.map(carouselSlide).join('\n')
const carouselPanels = carouselItems.map(carouselPanel).join('\n')
const carouselDots = carouselItems.map((_, i) => '<button class="hc-dot' + (i === 0 ? ' is-active' : '') + '" type="button" aria-label="第 ' + (i + 1) + ' 篇"></button>').join('')
const carouselHtml = `    <div class="home-carousel" data-carousel>
      <div class="hc-stage">
${carouselSlides}
        <button class="hc-arrow hc-prev" type="button" aria-label="上一篇">‹</button>
        <button class="hc-arrow hc-next" type="button" aria-label="下一篇">›</button>
        <div class="hc-dots">${carouselDots}</div>
      </div>
      <div class="hc-panels">
${carouselPanels}
      </div>
    </div>`
const latestCards = latestItems.slice(LATEST_CAROUSEL, LATEST_CAROUSEL + LATEST_CARDS).map(latestCard).join('\n')
// 第二部分和 AI 栏目页同一种列表:标题 · 日期 / 缩略图 + 摘要 / 分隔线,做成紧凑版
const latestRows = latestItems.slice(LATEST_CAROUSEL + LATEST_CARDS, LATEST_CAROUSEL + LATEST_CARDS + LATEST_ROWS).map((it) => {
  const image = imgPath(it)
  const thumb = image
    ? '<img class="latest-row-thumb" src="' + esc(image) + '" alt="' + esc(it.title) + '" loading="lazy" decoding="async" />'
    : '<span class="latest-row-thumb article-card-placeholder"></span>'
  return '      <li><a href="' + it.urlPath + '"><span class="latest-row-head"><span class="latest-row-title">' + esc(it.title) + '</span>' +
    '<span class="latest-row-date">· <time datetime="' + isoDay(it) + '">' + it.dateStr + '</time></span></span>' +
    '<span class="latest-row-body">' + thumb + '<span class="latest-row-desc">' + esc(it.description) + '</span></span></a></li>'
}).join('\n')
// 指标栏目：frontmatter tags 含「指标」的页面（工具页也可，无 date 要求）；
// 首页「指标」栏目与 /indicators/ 分类页共用这份列表，计数为列表长度。
function parseTagList(raw) {
  if (!raw) return []
  const s = String(raw).trim().replace(/^\[|\]$/g, '')
  return s.split(',').map((t) => t.trim()).filter(Boolean)
}
function collectIndicatorItems() {
  const out = []
  for (const file of files) {
    const rel = relative(DOCS_DIR, file).split(sep).join('/')
    if (isEnglishDoc(file)) continue
    if (rel === 'indicators/index.md') continue
    const fm = parseFrontmatter(file)
    if (!fm || !fm.title || fm.draft === 'true' || fm.noindex === 'true') continue
    if (!parseTagList(fm.tags).includes('指标')) continue
    const dateRaw = fm.date || fm.updated || String(contentLastmod(file, fm, gitDates, snapshotDates) || '').slice(0, 10)
    const d = new Date(dateRaw)
    if (!dateRaw || Number.isNaN(d.getTime())) continue
    out.push({
      title: fm.title,
      description: fm.description || '',
      group: '指标',
      image: '',
      date: d,
      dateStr: dateRaw.replace(/-/g, '.'),
      order: articleOrder(fm),
      publishedAt: publishedAtOf(file, fm.date || dateRaw),
      urlPath: baseNoSlash + toUrlPath(file)
    })
  }
  return out.sort(compareByRecency)
}
const indicatorItems = collectIndicatorItems()
const topicCounts = new Map()
for (const it of items) if (it.category) topicCounts.set(it.category, (topicCounts.get(it.category) ?? 0) + 1)
const topicChips = [...topicCounts.entries()]
  .filter(([cat]) => TOPIC_LINKS[cat])
  .sort((a, b) => b[1] - a[1])
  .map(([cat, n]) => '<a class="home-topic" href="' + baseNoSlash + TOPIC_LINKS[cat] + '">' + esc(cat) + '<span>' + n + '</span></a>')
// 「指标」栏目紧跟 AI 之后；没有指标页时不显示。点指标直接进默认 Tab（机构指标页）。
const indicatorChip = indicatorItems.length > 0
  ? '<a class="home-topic" href="' + baseNoSlash + '/indicators/institutional-indicators">指标<span>' + indicatorItems.length + '</span></a>'
  : ''
const aiPos = topicChips.findIndex(c => c.includes('>AI<'))
if (aiPos >= 0 && indicatorChip) topicChips.splice(aiPos + 1, 0, indicatorChip)
const topicChipsHtml = topicChips.join('')
const latestHtml = `<!-- LATEST-START:以下由 scripts/gen-seo.mjs 构建时自动生成,勿手工改 -->
    <div class="home-head">
      <h1>最新文章</h1>
      <nav class="home-topics" aria-label="文章栏目">${topicChipsHtml}<a class="home-topic is-all" href="${baseNoSlash}/archive">全部 ${items.length} 篇 →</a></nav>
    </div>
    <div class="article-list latest-grid">
${carouselHtml}
${latestCards}
    </div>
    <ul class="latest-rows">
${latestRows}
    </ul>
    <!-- LATEST-END -->`
const indexPath = join(DOCS_DIR, 'index.md')
const indexSrc = readFileSync(indexPath, 'utf8')
const updated = indexSrc.replace(
  /<!-- LATEST-START[\s\S]*?<!-- LATEST-END -->/,
  latestHtml
)
if (updated !== indexSrc) writeFileSync(indexPath, updated)

// 首页 JSON-LD 用的最新文章清单(config.ts 的 transformHead 读取,生成 Blog.blogPost)
writeFileSync(join(DOCS_DIR, '.vitepress', 'latest-posts.json'), JSON.stringify(items.slice(0, 12).map((it) => ({
  title: it.title,
  description: it.description,
  category: it.category,
  url: it.link,
  date: it.date.toISOString(),
  image: imgPath(it) ? CANONICAL_URL + imgPath(it) : ''
}))))

// ---- 归档页:Discover 风格信息流,全部文章倒序,自动写入 docs/archive.md ----
// 每 4 篇一组:第 1 篇是横跨整行的头条大卡,后 3 篇是三列小卡。
// 分类筛选用 archive.md 里的 filter ref:v-show 控制显隐;头条位置按「全部」和「本分类」各算一份,
// 标成 hero-all / hero-cat,CSS 按当前筛选取对应那份,筛选后版式仍是一大三小。
const ARCHIVE_ALL = 'all'
// list 已按时间倒序;groupOf(it) 给出筛选分组名,tabs 的顺序为 [分组, 显示名];不传则按篇数排序、显示名即分组名。
// style 'list':单列列表(标题 · 日期 / 缩略图 + 摘要 / 分隔线),否则是一大三小的卡片流
// labels 可选:all / aria / empty,英文栏目页传入英文文案
function renderFeed(list, groupOf, tabs, style = 'cards', labels = {}) {
  const allLabel = labels.all || '全部'
  const ariaLabel = labels.aria || '按分类筛选'
  const groupIndex = new Map()
  const cards = list.map((it, i) => {
    const group = groupOf(it)
    const gi = groupIndex.get(group) ?? 0
    groupIndex.set(group, gi + 1)
    const image = it.image ? (it.image.startsWith('/') ? it.image : '/' + it.image) : ''
    // 首张头条在首屏,立即高优先级加载;其余懒加载
    const loadAttrs = i === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'
    const label = tabs?.find(([g]) => g === group)?.[1] ?? group
    const media = image
      ? `<img class="archive-card-img" src="${esc(image)}" alt="${esc(it.title)}" ${loadAttrs} decoding="async" />`
      : `<div class="archive-card-img archive-card-placeholder" aria-hidden="true"><span>${esc(label)}</span></div>`
    const cls = ['archive-card', i % 4 === 0 ? 'hero-all' : '', gi % 4 === 0 ? 'hero-cat' : ''].filter(Boolean).join(' ')
    const groupLiteral = JSON.stringify(group).replace(/"/g, "'")
    const show = `v-show="filter === '${ARCHIVE_ALL}' || filter === ${groupLiteral}"`
    const time = `<time datetime="${it.dateStr.replace(/\./g, '-')}">${it.dateStr}</time>`
    if (style === 'list') {
      return `<a class="feed-row" href="${it.urlPath}" data-cat="${esc(group)}" ${show}>` +
        `<div class="feed-row-head"><strong>${esc(it.title)}</strong><span class="feed-row-date"> · ${time}</span></div>` +
        `<div class="feed-row-body"><div class="feed-row-thumb">${media}</div><p>${esc(it.description)}</p></div></a>`
    }
    return `<a class="${cls}" href="${it.urlPath}" data-cat="${esc(group)}" ${show}>` +
      `<div class="archive-card-media">${media}</div>` +
      `<div class="archive-card-body"><strong>${esc(it.title)}</strong><p>${esc(it.description)}</p>` +
      `<div class="archive-card-meta"><span class="archive-chip">${esc(label)}</span>${time}</div></div></a>`
  })
  const tabList = (tabs ?? [...groupIndex.entries()].sort((a, b) => b[1] - a[1]).map(([g]) => [g, g]))
    .filter(([g]) => groupIndex.has(g))
  const tab = (id, label, count) => {
    const lit = JSON.stringify(id).replace(/"/g, "'")
    return `<button type="button" class="archive-tab" :aria-pressed="filter === ${lit}" @click="filter = ${lit}">${esc(label)}<span>${count}</span></button>`
  }
  const tabsHtml = `<div class="archive-tabs" role="group" aria-label="${esc(ariaLabel)}">` +
    tab(ARCHIVE_ALL, allLabel, list.length) +
    tabList.map(([g, label]) => tab(g, label, groupIndex.get(g))).join('') + '</div>'
  const emptyHtml = list.length === 0 && labels.empty
    ? `\n<p class="archive-empty" v-show="filter === '${ARCHIVE_ALL}'">${esc(labels.empty)}</p>`
    : ''
  if (list.length === 0 && labels.empty) return emptyHtml.trim()
  if (style === 'list') return `${tabsHtml}\n<div class="feed-list">\n${cards.join('\n')}\n</div>`
  return tabsHtml +
    `\n<div class="archive-feed" :data-filter="filter === '${ARCHIVE_ALL}' ? 'all' : 'cat'">\n${cards.join('\n')}\n</div>`
}

function writeFeedBlock(mdPath, marker, html) {
  const src = readFileSync(mdPath, 'utf8')
  const block = `<!-- ${marker}-START:以下由 scripts/gen-seo.mjs 构建时自动生成,勿手工改 -->\n${html}\n<!-- ${marker}-END -->`
  const updated = src.replace(new RegExp(`<!-- ${marker}-START[\\s\\S]*?<!-- ${marker}-END -->`), block)
  if (updated !== src) writeFileSync(mdPath, updated)
}

// Keep former AI section entries discoverable, including undated workflow guides.
function archiveItems(dated, locale) {
  const existing = new Set(dated.map(item => item.urlPath))
  const guides = collectSectionItems('ai', locale).filter(item => !existing.has(item.urlPath))
  return [...dated, ...guides.map(item => ({ ...item, category: 'AI' }))].sort(compareByRecency)
}

writeFeedBlock(join(DOCS_DIR, 'archive.md'), 'ARCHIVE', renderFeed(archiveItems(items, 'zh'), (it) => it.category || '未分类'))

// 栏目页共用:收 docs/<栏目>/ 或 docs/en/<栏目>/ 下的页面,按子目录筛选
function collectSectionItems(section, locale = 'zh') {
  const prefix = locale === 'en' ? `en/${section}/` : `${section}/`
  const out = []
  for (const file of files) {
    const rel = relative(DOCS_DIR, file).split(sep).join('/')
    if (!rel.startsWith(prefix) || rel === `${prefix}index.md`) continue
    if (rel.endsWith('/index.md')) continue  // 子栏目 index.md 是栏目页,不是文章,不进父栏目 feed
    const fm = parseFrontmatter(file)
    if (!fm || !fm.title || fm.draft === 'true' || fm.noindex === 'true') continue
    const dateRaw = fm.date || String(contentLastmod(file, fm, gitDates, snapshotDates) || '').slice(0, 10)
    const d = new Date(dateRaw)
    if (!dateRaw || Number.isNaN(d.getTime())) continue
    out.push({
      title: fm.title,
      description: fm.description || '',
      group: rel.slice(prefix.length).split('/')[0],
      image: fm.image || (readFileSync(file, 'utf8').match(/!\[[^\]]*\]\(([^)]+)\)/)?.[1] || ''),
      date: d,
      dateStr: dateRaw.replace(/-/g, '.'),
      order: articleOrder(fm),
      publishedAt: publishedAtOf(file, fm.date || dateRaw),
      urlPath: baseNoSlash + toUrlPath(file)
    })
  }
  return out.sort(compareByRecency)
}

const THINKING_TABS = [['society', '社会'], ['first-principles', '第一性原理'], ['wealth', '财富'], ['technology', '技术'], ['life', '生活']]
const INVESTMENT_TABS = [['tesla', 'Tesla'], ['us-stocks', '美股'], ['hk-stocks', '港股'], ['ai-infrastructure', 'AI 基础设施'], ['asset-allocation', '资产配置'], ['methodology', '方法论'], ['crypto', '加密货币']]
writeFeedBlock(join(DOCS_DIR, 'thinking', 'index.md'), 'THINKING-FEED', renderFeed(collectSectionItems('thinking'), (it) => it.group, THINKING_TABS, 'list'))
writeFeedBlock(join(DOCS_DIR, 'investment', 'index.md'), 'INVESTMENT-FEED', renderFeed(collectSectionItems('investment'), (it) => it.group, INVESTMENT_TABS, 'list'))
// 指标栏目没有列表页：点「指标」直接进默认 Tab（机构指标页），/indicators/ 由 _redirects 301 过去。

// 英文栏目页只收 docs/en/ 下已有文章,不把中文稿写进英文列表
const EN_FEED_LABELS = { all: 'All', aria: 'Filter by category', empty: 'No English notes in this section yet.' }
const THINKING_TABS_EN = [['society', 'Society'], ['first-principles', 'First principles'], ['wealth', 'Wealth'], ['technology', 'Technology'], ['life', 'Life']]
const INVESTMENT_TABS_EN = [['tesla', 'Tesla'], ['us-stocks', 'US stocks'], ['hk-stocks', 'Hong Kong stocks'], ['ai-infrastructure', 'AI infrastructure'], ['asset-allocation', 'Asset allocation'], ['methodology', 'Methodology']]
writeFeedBlock(join(DOCS_DIR, 'en', 'thinking', 'index.md'), 'THINKING-FEED', renderFeed(collectSectionItems('thinking', 'en'), (it) => it.group, THINKING_TABS_EN, 'list', EN_FEED_LABELS))
writeFeedBlock(join(DOCS_DIR, 'en', 'investment', 'index.md'), 'INVESTMENT-FEED', renderFeed(collectSectionItems('investment', 'en'), (it) => it.group, INVESTMENT_TABS_EN, 'list', EN_FEED_LABELS))

function collectEnglishArticles() {
  const out = []
  for (const file of files) {
    if (!isEnglishDoc(file)) continue
    const fm = parseFrontmatter(file)
    if (!fm || !fm.title || !fm.date) continue
    if (fm.draft === 'true' || fm.noindex === 'true') continue
    const d = new Date(fm.date)
    if (Number.isNaN(d.getTime())) continue
    out.push({
      title: fm.title,
      description: fm.description || '',
      category: fm.category || 'Uncategorized',
      image: fm.image || (readFileSync(file, 'utf8').match(/!\[[^\]]*\]\(([^)]+)\)/)?.[1] || ''),
      date: d,
      dateStr: fm.date.replace(/-/g, '.'),
      order: articleOrder(fm),
      publishedAt: publishedAtOf(file, fm.date),
      urlPath: baseNoSlash + toUrlPath(file)
    })
  }
  return out.sort(compareByRecency)
}
writeFeedBlock(join(DOCS_DIR, 'en', 'archive.md'), 'ARCHIVE', renderFeed(archiveItems(collectEnglishArticles(), 'en'), (it) => it.category, undefined, 'cards', EN_FEED_LABELS))

// ---- articles.json:给「我的收藏」页用的文章清单(含更新时间) ----
// updated 取 git 最后提交时间(frontmatter 写了 updated 则优先),收藏夹用它判断"有更新"
const articleList = []
for (const file of files) {
  if (isEnglishDoc(file)) continue
  const fm = parseFrontmatter(file)
  if (!fm || !fm.title || !fm.date) continue
  if (fm.draft === 'true') continue
  if (fm.noindex === 'true') continue
  const d = new Date(fm.date)
  if (Number.isNaN(d.getTime())) continue
  const rel = relative(DOCS_DIR, file).split(sep).join('/')
  let updated = null
  if (fm.updated) {
    const ud = new Date(fm.updated)
    if (!Number.isNaN(ud.getTime())) updated = ud.toISOString()
  }
  // 全新未提交文件:git 与快照里都没有。回退到构建时刻(正在发布),
  // 而不是 date 当天 UTC 午夜(d.toISOString());午夜比同日已提交文章的真实时间早,看着也旧。
  if (!updated) updated = gitDates.get(repoRel(file)) || snapshotDates.get(repoRel(file)) || new Date().toISOString()
  // tags: [AI, X, 自动化] 解析成数组,给每日统计的热门页面配标题用
  let tags = []
  if (fm.tags) {
    const t = fm.tags.trim()
    if (t.startsWith('[') && t.endsWith(']')) {
      tags = t
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    }
  }
  articleList.push({
    key: rel,
    title: fm.title,
    date: fm.date,
    updated,
    tags,
    image: fm.image || '',
    order: articleOrder(fm),
    publishedAt: publishedAtOf(file, fm.date)
  })
}
articleList.sort((a, b) => {
  const byDate = b.date.localeCompare(a.date)
  if (byDate !== 0) return byDate
  const byOrder = (b.order || 0) - (a.order || 0)
  if (byOrder !== 0) return byOrder
  return (b.publishedAt || 0) - (a.publishedAt || 0)
})
writeFileSync(
  join(PUBLIC_DIR, 'articles.json'),
  JSON.stringify(articleList.map(({ key, title, date, updated, tags, image }) => ({ key, title, date, updated, tags, image })))
)

const zhSlugs = new Set()
const enSlugs = new Set()
for (const file of files) {
  const relNoExt = relative(DOCS_DIR, file).split(sep).join('/').replace(/\.md$/, '')
  const { english, slug } = localeSlug(relNoExt)
  if (english) enSlugs.add(slug)
  else zhSlugs.add(slug)
}
const pairs = [...zhSlugs].filter((slug) => enSlugs.has(slug)).sort()
const pairsPath = join(DOCS_DIR, '.vitepress', 'i18n-pairs.json')
const pairsOut = JSON.stringify(pairs, null, 2) + '\n'
try {
  if (readFileSync(pairsPath, 'utf8') !== pairsOut) writeFileSync(pairsPath, pairsOut)
} catch {
  writeFileSync(pairsPath, pairsOut)
}

const sitemapCount = sitemapUrls ? sitemapUrls.split('\n').length : 0
console.log(`[gen-seo] sitemap.xml: ${sitemapCount} urls, feed.xml: ${items.length} items, archive: ${items.length} posts, articles.json: ${articleList.length} articles, i18n pairs: ${pairs.length}`)

/**
 * 需求雷达（Gap Radar）数据 Schema、规则过滤、去重指纹与静态 Markdown 渲染器。
 * 纯函数实现，无外部依赖，同时供方案 B（GitHub Actions + Gemini API）
 * 和方案 A（Antigravity 本机额度）共享。
 */

export const VALID_PLATFORMS = /** @type {const} */ ([
  'ios',
  'android',
  'web',
  'extension',
  'desktop'
])

export const VALID_GAP_TYPES = /** @type {const} */ ([
  'missing_feature',
  'abandoned',
  'bloated',
  'cross_platform'
])

export const VALID_EFFORTS = /** @type {const} */ ([
  'weekend',
  '1-2-weeks',
  'month'
])

export const VALID_SOURCES = /** @type {const} */ ([
  'App Store',
  'Google Play',
  'GitHub',
  'Hacker News',
  'Reddit',
  'V2EX',
  'Web'
])

export const PLATFORM_LABELS = {
  ios: 'iOS',
  android: 'Android',
  web: 'Web',
  extension: '浏览器插件',
  desktop: '桌面端'
}

export const GAP_TYPE_LABELS = {
  missing_feature: '功能缺失',
  abandoned: '老品停更',
  bloated: '体验臃肿',
  cross_platform: '跨端断点'
}

export const EFFORT_LABELS = {
  weekend: '周末 MVP（2–3 天）',
  '1-2-weeks': '轻量作品（1–2 周）',
  month: '中型产品（1 个月+）'
}

/**
 * 计算 ISO 周编号，例如 2026-W49
 * @param {Date} [date]
 * @returns {string}
 */
export function isoWeekId(date = new Date()) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()))
  const dayNum = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7)
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`
}

/**
 * 格式化 YYYY-MM-DD（UTC）
 * @param {Date} [date]
 * @returns {string}
 */
export function isoDate(date = new Date()) {
  return date.toISOString().slice(0, 10)
}

/**
 * 清理字符串：折叠连续空白并裁边
 * @param {unknown} v
 * @param {number} [maxLen]
 * @returns {string}
 */
export function cleanText(v, maxLen = 0) {
  const s = String(v ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  if (maxLen > 0 && s.length > maxLen) return `${s.slice(0, maxLen - 1).trim()}…`
  return s
}

/**
 * 构造用于跨周去重的稳定指纹
 * @param {string} targetProduct
 * @param {string} missingFeature
 * @returns {string}
 */
export function normalizeFingerprint(targetProduct, missingFeature) {
  const norm = (s) =>
    String(s ?? '')
      .toLowerCase()
      .replace(/https?:\/\/\S+/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim()
      .split(/\s+/)
      .slice(0, 8)
      .join('-')
  return `${norm(targetProduct)}::${norm(missingFeature)}`
}

/**
 * 校验链接是否为合法的 http(s) URL
 * @param {unknown} u
 * @returns {boolean}
 */
export function isHttpUrl(u) {
  if (typeof u !== 'string' || !u.trim()) return false
  try {
    const parsed = new URL(u.trim())
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

const PURE_CRASH_RE = /^(crash|crashes|crashing|won't open|doesn't open|does not open|blank screen|black screen|buggy|broken|闪退|打不开|黑屏|白屏|卡死|登录不上|收不到验证码)[\s!！.。]*$/i
const PURE_PRICE_RANT_RE = /^(too expensive|way too expensive|greedy|money grab|paywall|why subscription|太贵了|吃相难看|什么都要收费|又要充会员|割韭菜)[\s!！.。]*$/i

/**
 * 规则初筛：剔除过短、纯闪退、纯价格情绪发泄或已消费过的原始信号
 * @param {{ title?: string, text?: string, url?: string, source?: string, rating?: number | null }} signal
 * @param {Set<string>} [seenUrls]
 * @returns {{ keep: boolean, reason?: string }}
 */
export function filterRawSignal(signal, seenUrls = new Set()) {
  if (!signal || typeof signal !== 'object') return { keep: false, reason: 'invalid' }
  if (!isHttpUrl(signal.url)) return { keep: false, reason: 'bad_url' }
  if (seenUrls.has(signal.url)) return { keep: false, reason: 'seen_url' }

  const title = cleanText(signal.title)
  const text = cleanText(signal.text)
  const combined = `${title} ${text}`.trim()

  if (combined.length < 28) return { keep: false, reason: 'too_short' }
  if (PURE_CRASH_RE.test(combined)) return { keep: false, reason: 'pure_crash' }
  if (PURE_PRICE_RANT_RE.test(combined)) return { keep: false, reason: 'pure_price_rant' }

  // App Store 1 星大多是纯情绪宣泄，4-5 星大多是表扬；2-3 星长评论信息密度最高
  if (signal.source === 'App Store' && typeof signal.rating === 'number') {
    if (signal.rating < 2 || signal.rating > 3) return { keep: false, reason: 'rating_out_of_range' }
    if (combined.length < 36) return { keep: false, reason: 'review_too_short' }
  }

  return { keep: true }
}

const HIGH_INTENT_RE =
  /(wish there was|feature request|missing|doesn't support|does not support|no way to|alternative to|would pay|willing to pay|export|offline|sync|widget|shortcut|plugin|extension|api|batch|bulk|markdown|自建|不支持|缺少|希望能|求推荐|替代|平替|导出|离线|同步|批量|快捷键|插件)/i

/**
 * 给原始信号打启发式初筛分（用于从几百条抓取结果里挑出高信噪比 Top N 喂给 LLM）
 * @param {{ title?: string, text?: string, engagement?: number, rating?: number | null, source?: string }} signal
 * @returns {number}
 */
export function scoreRawSignal(signal) {
  const combined = `${signal.title ?? ''} ${signal.text ?? ''}`
  let score = 20

  // 长度适中加分（具体描述场景，而非一句话骂街）
  const len = combined.length
  if (len >= 80 && len <= 1200) score += 20
  else if (len > 1200) score += 12
  else if (len >= 40) score += 8

  // 强需求意图词命中
  const matches = combined.match(new RegExp(HIGH_INTENT_RE.source, 'gi')) ?? []
  score += Math.min(28, matches.length * 7)

  // 社区互动（GitHub reactions / HN points / Reddit upvotes）
  const eng = Number(signal.engagement ?? 0)
  if (eng > 0) score += Math.min(30, Math.round(Math.log2(eng + 1) * 5))

  // App Store 3 星长评通常是最克制、最具体的功能缺口反馈
  if (signal.source === 'App Store' && signal.rating === 3) score += 10
  if (signal.source === 'App Store' && signal.rating === 2) score += 6

  return score
}

/**
 * 校验一期完整的周报 JSON 结构
 * @param {any} raw
 * @param {{ allowedUrls?: Set<string> | null }} [opts]
 * @returns {{ ok: boolean, errors: string[], issue: any }}
 */
export function validateRadarIssue(raw, opts = {}) {
  const errors = []
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['顶层数据必须是 JSON 对象'], issue: null }
  }

  const week = cleanText(raw.week)
  if (!/^\d{4}-W\d{2}$/.test(week)) {
    errors.push(`week 格式必须是 YYYY-Www，实际为 "${week}"`)
  }

  const date = cleanText(raw.date || isoDate())
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    errors.push(`date 格式必须是 YYYY-MM-DD，实际为 "${date}"`)
  }

  const summary = cleanText(raw.summary, 400)
  if (summary.length < 15) {
    errors.push('summary 不能为空且至少 15 个字符')
  }

  const mode = raw.mode === 'plan-a' || raw.mode === 'plan-b' ? raw.mode : 'plan-b'
  const model = cleanText(raw.model || (mode === 'plan-a' ? 'Antigravity' : 'Gemini'), 80)

  if (!Array.isArray(raw.items) || raw.items.length < 3 || raw.items.length > 12) {
    errors.push(`items 必须是 3～12 条数组，实际为 ${Array.isArray(raw.items) ? raw.items.length : typeof raw.items}`)
  }

  const allowedUrls = opts.allowedUrls instanceof Set && opts.allowedUrls.size > 0 ? opts.allowedUrls : null
  const seenIds = new Set()
  const normalizedItems = []

  for (let i = 0; i < (Array.isArray(raw.items) ? raw.items.length : 0); i++) {
    const it = raw.items[i]
    const prefix = `items[${i}]`
    if (!it || typeof it !== 'object') {
      errors.push(`${prefix} 不是对象`)
      continue
    }

    const id = cleanText(it.id)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '')
    if (!id || id.length < 4) errors.push(`${prefix}.id 无效`)
    else if (seenIds.has(id)) errors.push(`${prefix}.id 重复: ${id}`)
    seenIds.add(id)

    const platforms = Array.isArray(it.platforms)
      ? [...new Set(it.platforms.map((p) => String(p).toLowerCase().trim()).filter((p) => VALID_PLATFORMS.includes(/** @type {any} */ (p))))]
      : []
    if (platforms.length === 0) errors.push(`${prefix}.platforms 至少包含一个有效平台 (${VALID_PLATFORMS.join('/')})`)

    const gapType = String(it.gapType ?? '').trim()
    if (!VALID_GAP_TYPES.includes(/** @type {any} */ (gapType))) {
      errors.push(`${prefix}.gapType 无效: "${gapType}"`)
    }

    const effort = String(it.effort ?? '').trim()
    if (!VALID_EFFORTS.includes(/** @type {any} */ (effort))) {
      errors.push(`${prefix}.effort 无效: "${effort}"`)
    }

    const title = cleanText(it.title, 120)
    const targetProduct = cleanText(it.targetProduct, 80)
    const missingFeature = cleanText(it.missingFeature, 260)
    const whyIncumbentMissed = cleanText(it.whyIncumbentMissed, 300)
    const mvpPitch = cleanText(it.mvpPitch, 360)

    if (title.length < 8) errors.push(`${prefix}.title 过短`)
    if (targetProduct.length < 2) errors.push(`${prefix}.targetProduct 不能为空`)
    if (missingFeature.length < 10) errors.push(`${prefix}.missingFeature 过短`)
    if (whyIncumbentMissed.length < 10) errors.push(`${prefix}.whyIncumbentMissed 过短`)
    if (mvpPitch.length < 15) errors.push(`${prefix}.mvpPitch 过短`)

    const signalScore = Math.max(1, Math.min(100, Math.round(Number(it.signalScore ?? 0))))
    if (!Number.isFinite(signalScore) || signalScore < 1) {
      errors.push(`${prefix}.signalScore 必须为 1～100 的整数`)
    }

    const evidence = []
    if (!Array.isArray(it.evidence) || it.evidence.length === 0) {
      errors.push(`${prefix}.evidence 至少包含 1 条可验证证据`)
    } else {
      for (let j = 0; j < it.evidence.length; j++) {
        const ev = it.evidence[j]
        const src = cleanText(ev?.source, 40)
        const quote = cleanText(ev?.quote, 260)
        const url = cleanText(ev?.url, 500)
        if (!VALID_SOURCES.includes(/** @type {any} */ (src))) {
          errors.push(`${prefix}.evidence[${j}].source 无效: "${src}"`)
        }
        if (quote.length < 8) {
          errors.push(`${prefix}.evidence[${j}].quote 过短`)
        }
        if (!isHttpUrl(url)) {
          errors.push(`${prefix}.evidence[${j}].url 不是合法链接: "${url}"`)
        } else if (allowedUrls && !allowedUrls.has(url)) {
          errors.push(`${prefix}.evidence[${j}].url 不在本次采集的原始信号池中（疑似幻觉链接）: ${url}`)
        }
        evidence.push({ source: src, quote, url })
      }
    }

    const tags = Array.isArray(it.tags)
      ? [...new Set(it.tags.map((t) => cleanText(t, 24)).filter(Boolean))].slice(0, 5)
      : []

    normalizedItems.push({
      id,
      week,
      platforms,
      gapType,
      title,
      targetProduct,
      missingFeature,
      evidence,
      whyIncumbentMissed,
      mvpPitch,
      effort,
      signalScore,
      tags,
      fingerprint: normalizeFingerprint(targetProduct, missingFeature),
      // 预留英文扩展字段，方便未来平滑升级双语版
      ...(it.i18n && typeof it.i18n === 'object' ? { i18n: it.i18n } : {})
    })
  }

  const issue = {
    week,
    date,
    mode,
    model,
    rawCount: Math.max(0, Math.round(Number(raw.rawCount ?? 0))),
    sourcesUsed: Array.isArray(raw.sourcesUsed) ? raw.sourcesUsed.map((s) => cleanText(s, 40)).filter(Boolean) : [],
    summary,
    items: normalizedItems
  }

  return { ok: errors.length === 0, errors, issue }
}

/**
 * 转义 YAML 单引号字符串
 * @param {string} s
 */
function yamlSingle(s) {
  return `'${String(s ?? '').replace(/\n/g, ' ').replace(/'/g, "''")}'`
}

/**
 * 将一期验证通过的周报渲染为 VitePress 静态 Markdown（直出完整内容给 SEO 与 AI 检索）
 * @param {any} issue
 * @returns {string}
 */
export function renderIssueMarkdown(issue) {
  const allPlatforms = [...new Set(issue.items.flatMap((it) => it.platforms))]
  const platformNames = allPlatforms.map((p) => PLATFORM_LABELS[p] ?? p).join(' / ')
  const title = `雷达 ${issue.week}：${issue.items.length} 个真实产品功能缺口与 MVP 创意`
  const description = cleanText(
    `${issue.week} 产品缺口周报（覆盖 ${platformNames}）：${issue.summary}`,
    155
  )
  const tags = [...new Set(['雷达', '产品创意', ...allPlatforms.map((p) => PLATFORM_LABELS[p] ?? p)])]

  const lines = [
    '---',
    `title: ${yamlSingle(title)}`,
    `description: ${yamlSingle(description)}`,
    `date: ${yamlSingle(issue.date.replace(/-/g, '.'))}`,
    `updated: ${yamlSingle(issue.date)}`,
    `category: '雷达'`,
    'tags:',
    ...tags.map((t) => `  - ${yamlSingle(t)}`),
    'pageClass: radar-issue-page',
    '---',
    '',
    `# ${title}`,
    '',
    `<p class="meta-line">${issue.date.replace(/-/g, '.')} · 雷达 · ${issue.items.length} 条精选缺口${issue.rawCount ? `（从 ${issue.rawCount} 条公开信号提炼）` : ''}</p>`,
    '',
    `> ${issue.summary}`,
    '',
    `想按平台（iOS / Android / Web / 插件）或开发难度筛选全部期数？前往 [雷达看板](/radar/)。如果你已经把某个方向做成了独立作品，欢迎直接提交到 [工具作品墙](/unnoticed/) 展示。`,
    '',
    '---',
    ''
  ]

  issue.items.forEach((it, idx) => {
    const platStr = it.platforms.map((p) => PLATFORM_LABELS[p] ?? p).join(' · ')
    const gapStr = GAP_TYPE_LABELS[it.gapType] ?? it.gapType
    const effortStr = EFFORT_LABELS[it.effort] ?? it.effort

    lines.push(`## ${idx + 1}. ${it.title}`)
    lines.push('')
    lines.push(
      `- **目标平台**：${platStr} ｜ **缺口类型**：${gapStr} ｜ **开发周期**：${effortStr} ｜ **信号强度**：${it.signalScore}/100`
    )
    lines.push(`- **标杆产品**：${it.targetProduct}`)
    lines.push(`- **具体缺失功能**：${it.missingFeature}`)
    lines.push(`- **原厂为什么没做**：${it.whyIncumbentMissed}`)
    lines.push(`- **MVP 切入建议**：${it.mvpPitch}`)
    lines.push('')
    lines.push('**原始反馈证据**：')
    lines.push('')
    for (const ev of it.evidence) {
      lines.push(`- [${ev.source}](${ev.url})：${ev.quote}`)
    }
    lines.push('')
    lines.push(`[做了这个方向？去「工具」提交你的独立作品 →](/unnoticed/?from=radar&idea=${encodeURIComponent(it.id)})`)
    lines.push('')
    if (idx < issue.items.length - 1) {
      lines.push('---')
      lines.push('')
    }
  })

  lines.push('---')
  lines.push('')
  lines.push(
    `*声明：本栏目内容基于公开社区反馈与开源 Issue 聚合提炼，仅代表独立开发者视角的差异化切入参考，不构成对标杆产品的负面评价。*`
  )
  lines.push('')

  return lines.join('\n')
}

/**
 * Gemini API Structured Outputs (responseSchema) 定义
 */
export function buildGeminiResponseSchema() {
  return {
    type: 'OBJECT',
    required: ['summary', 'items'],
    properties: {
      summary: {
        type: 'STRING',
        description: '本周 60-140 字中文总览，概括跨平台高频痛点趋势，拒绝空泛套话。'
      },
      items: {
        type: 'ARRAY',
        minItems: 5,
        maxItems: 8,
        items: {
          type: 'OBJECT',
          required: [
            'id',
            'platforms',
            'gapType',
            'title',
            'targetProduct',
            'missingFeature',
            'evidence',
            'whyIncumbentMissed',
            'mvpPitch',
            'effort',
            'signalScore',
            'tags'
          ],
          properties: {
            id: {
              type: 'STRING',
              description: '英文短横线 slug，含周号前缀，例如 2026-w49-ios-offline-voice-obsidian'
            },
            platforms: {
              type: 'ARRAY',
              items: { type: 'STRING', enum: [...VALID_PLATFORMS] }
            },
            gapType: {
              type: 'STRING',
              enum: [...VALID_GAP_TYPES]
            },
            title: {
              type: 'STRING',
              description: '具体、可执行的产品切入点中文标题（16-42 字），禁止“做一个更好的 XX”类空话。'
            },
            targetProduct: {
              type: 'STRING',
              description: '被反馈存在功能缺口的标杆产品名。'
            },
            missingFeature: {
              type: 'STRING',
              description: '明确缺失的 1-2 个具体功能点，用中文具体描述场景。'
            },
            evidence: {
              type: 'ARRAY',
              minItems: 1,
              maxItems: 3,
              items: {
                type: 'OBJECT',
                required: ['source', 'quote', 'url'],
                properties: {
                  source: { type: 'STRING', enum: [...VALID_SOURCES] },
                  quote: { type: 'STRING', description: '忠实提炼的用户痛点原意中文摘要（20-90 字）。' },
                  url: { type: 'STRING', description: '必须原样复制输入信号里的真实 url，严禁编造。' }
                }
              }
            },
            whyIncumbentMissed: {
              type: 'STRING',
              description: '客观分析为什么原厂至今未做或做不好（商业模式、包袱、太垂直等，30-120 字）。'
            },
            mvpPitch: {
              type: 'STRING',
              description: '适合 1-2 人独立开发者的具体 MVP 切片方案（功能边界、技术实现切口，40-150 字）。'
            },
            effort: {
              type: 'STRING',
              enum: [...VALID_EFFORTS]
            },
            signalScore: {
              type: 'INTEGER',
              description: '1-100 综合信号分（痛点明确度、复现频次、独立开发可行性）。'
            },
            tags: {
              type: 'ARRAY',
              items: { type: 'STRING' }
            }
          }
        }
      }
    }
  }
}

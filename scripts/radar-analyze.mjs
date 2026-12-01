#!/usr/bin/env node
/**
 * 需求雷达 Stage 2（方案 B 主力）：调用 Google AI Studio Gemini API 免费层
 * 将采集到的原始公开信号池聚类、去噪并提炼为结构化周报草稿。
 *
 * 环境变量：
 * - GEMINI_API_KEY（必填，Google AI Studio 免费 Key）
 * - GEMINI_MODEL（可选，默认优先 gemini-2.5-flash，429/不可用自动降级 gemini-2.5-flash-lite / gemini-2.0-flash）
 * - FALLBACK_LLM_BASE_URL / FALLBACK_LLM_API_KEY / FALLBACK_LLM_MODEL（可选 OpenAI 兼容免费备选，如 Groq / OpenRouter）
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  buildGeminiResponseSchema,
  isoDate,
  isoWeekId,
  validateRadarIssue
} from '../lib/radar-schema.mjs'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const HISTORY_PATH = join(ROOT, 'docs', 'radar', 'data', 'history-index.json')

function parseArgs(argv) {
  const args = { week: isoWeekId(), input: '', out: '' }
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--week' && argv[i + 1]) args.week = argv[++i]
    else if (argv[i] === '--input' && argv[i + 1]) args.input = argv[++i]
    else if (argv[i] === '--out' && argv[i + 1]) args.out = argv[++i]
  }
  if (!args.input) args.input = join(ROOT, 'tmp', `radar-raw-${args.week}.json`)
  if (!args.out) args.out = join(ROOT, 'tmp', `radar-draft-${args.week}.json`)
  return args
}

function loadRecentHistory() {
  if (!existsSync(HISTORY_PATH)) return []
  try {
    const data = JSON.parse(readFileSync(HISTORY_PATH, 'utf8'))
    return Array.isArray(data.recentItems) ? data.recentItems.slice(0, 60) : []
  } catch {
    return []
  }
}

function buildPrompts(rawPayload, recentItems) {
  const systemPrompt = [
    '你是一位极度务实、痛恨空话的产品经理与独立开发顾问，负责为网站「PRO的茶里芒果」撰写每周《需求雷达 / Gap Radar》栏目。',
    '你的任务是从本周采集的真实用户反馈（App Store 2-3 星长评、GitHub 高赞 feature request、Hacker News、Reddit、V2EX）中，提炼 6～8 个**最具体、最可落地、独立开发者真正能切入**的产品功能缺口。',
    '',
    '硬性质量红线（违反任意一条都算失败）：',
    '1. 拒绝“AI 味废话”：严禁输出“做一个更轻量、无广告、带 AI 的 XXX 笔记/记账/待办软件”这种空泛点子。每条必须聚焦一个**具体的、可验证的功能缺失或场景断点**。',
    '2. 拒绝伪需求：忽略单纯抱怨“太贵了/怎么收费了”或偶发 Bug/闪退的吐槽，只保留明确的功能缺口、老工具停更、体验臃肿导致的垂直切片机会或跨端断点。',
    '3. 证据 100% 真实：每条卡片的 evidence[].url 必须**逐字原样复制**自输入信号池中的 url，严禁编造、改写或拼凑任何链接！',
    '4. 平台尽量均衡：在真实信号支撑的前提下，尽量兼顾 iOS、Android、Web / 浏览器插件 / 桌面端，不要全塞同一个平台或同一个产品（同一标杆产品每周最多选 1 条）。',
    '5. 措辞客观中立：定位为“基于公开反馈的差异化功能机会”，客观分析原厂为什么没做（商业模式、历史包袱、目标人群太垂直等），不做情绪化攻击。',
    '6. 全部展示文案使用简体中文，技术专有名词与产品名保留原样。id 必须使用英文短横线 slug 并以本周小写周号开头（例如 2026-w49-ios-xxx）。'
  ].join('\n')

  const compactSignals = rawPayload.signals.map((s, idx) => ({
    idx: idx + 1,
    source: s.source,
    product: s.product,
    platforms: s.platforms,
    rating: s.rating,
    engagement: s.engagement,
    title: s.title,
    text: String(s.text || '').slice(0, 520),
    url: s.url
  }))

  const recentSummary = recentItems.length
    ? recentItems.map((it) => `- [${it.week}] ${it.targetProduct}: ${it.title}`).join('\n')
    : '（首期，暂无历史选题）'

  const userPrompt = [
    `本周编号：${rawPayload.week}（日期 ${rawPayload.date}）`,
    `原始抓取总数：${rawPayload.rawTotal}，初筛后信号数：${compactSignals.length}`,
    '',
    '最近历史已发选题（本周严禁重复以下产品+缺口方向）：',
    recentSummary,
    '',
    '以下是本周高信噪比原始公开信号池（JSON 数组）：',
    JSON.stringify(compactSignals),
    '',
    '请严格按照 JSON Schema 输出 6～8 条高质量缺口创意，按 signalScore 从高到低排序。'
  ].join('\n')

  return { systemPrompt, userPrompt }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

async function callGemini(apiKey, model, systemPrompt, userPrompt) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`
  const body = {
    system_instruction: { parts: [{ text: systemPrompt }] },
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    generationConfig: {
      temperature: 0.35,
      responseMimeType: 'application/json',
      responseSchema: buildGeminiResponseSchema()
    }
  }

  for (let attempt = 1; attempt <= 2; attempt++) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })

    if (res.status === 429 || res.status >= 500) {
      const txt = await res.text().catch(() => '')
      if (attempt < 2) {
        console.warn(`[radar-analyze] ${model} 返回 ${res.status}，15 秒后重试…`)
        await sleep(15000)
        continue
      }
      throw new Error(`Gemini ${model} HTTP ${res.status}: ${txt.slice(0, 240)}`)
    }

    if (!res.ok) {
      const txt = await res.text().catch(() => '')
      throw new Error(`Gemini ${model} HTTP ${res.status}: ${txt.slice(0, 300)}`)
    }

    const data = await res.json()
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
    if (!text) {
      throw new Error(`Gemini ${model} 未返回文本内容: ${JSON.stringify(data).slice(0, 300)}`)
    }
    return JSON.parse(text)
  }
}

async function callOpenAiCompatible(baseUrl, apiKey, model, systemPrompt, userPrompt) {
  const endpoint = `${baseUrl.replace(/\/$/, '')}/chat/completions`
  const schemaHint = `\n\n请只返回一个合法 JSON 对象（不要 markdown 代码块），包含 summary (string) 和 items (6-8 条数组)，字段严格对齐：\n${JSON.stringify(buildGeminiResponseSchema())}`
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      temperature: 0.35,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt + schemaHint },
        { role: 'user', content: userPrompt }
      ]
    })
  })
  if (!res.ok) {
    const txt = await res.text().catch(() => '')
    throw new Error(`Fallback LLM (${model}) HTTP ${res.status}: ${txt.slice(0, 300)}`)
  }
  const data = await res.json()
  const content = data?.choices?.[0]?.message?.content || ''
  const cleaned = content.replace(/^```json\s*/i, '').replace(/```$/i, '').trim()
  return JSON.parse(cleaned)
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  if (!existsSync(args.input)) {
    console.error(`[radar-analyze] 找不到采集文件: ${args.input}，请先运行 npm run radar:collect`)
    process.exit(1)
  }

  const rawPayload = JSON.parse(readFileSync(args.input, 'utf8'))
  const recentItems = loadRecentHistory()
  const { systemPrompt, userPrompt } = buildPrompts(rawPayload, recentItems)
  const allowedUrls = new Set(rawPayload.signals.map((s) => s.url))

  const geminiKey = (process.env.GEMINI_API_KEY || '').trim()
  const fallbackUrl = (process.env.FALLBACK_LLM_BASE_URL || '').trim()
  const fallbackKey = (process.env.FALLBACK_LLM_API_KEY || '').trim()
  const fallbackModel = (process.env.FALLBACK_LLM_MODEL || '').trim()

  if (!geminiKey && !(fallbackUrl && fallbackKey && fallbackModel)) {
    console.error(
      '[radar-analyze] 未配置 GEMINI_API_KEY（也没有配置 FALLBACK_LLM_*）。\n' +
        '  - 方案 B：前往 https://aistudio.google.com/apikey 获取免费 Key 并设置 GEMINI_API_KEY。\n' +
        '  - 方案 A：也可直接把采集文件交给本机 Antigravity 分析后运行 npm run radar:apply。'
    )
    process.exit(2)
  }

  let parsed = null
  let usedModel = ''
  const attemptErrors = []

  if (geminiKey) {
    const preferred = (process.env.GEMINI_MODEL || '').trim()
    const models = [...new Set([preferred, 'gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'].filter(Boolean))]
    for (const m of models) {
      try {
        console.log(`[radar-analyze] 尝试 Gemini 免费模型: ${m}`)
        parsed = await callGemini(geminiKey, m, systemPrompt, userPrompt)
        usedModel = m
        break
      } catch (err) {
        console.warn(`[radar-analyze] ${m} 失败: ${err.message}`)
        attemptErrors.push(err.message)
      }
    }
  }

  if (!parsed && fallbackUrl && fallbackKey && fallbackModel) {
    try {
      console.log(`[radar-analyze] 降级调用备选 OpenAI 兼容模型: ${fallbackModel}`)
      parsed = await callOpenAiCompatible(fallbackUrl, fallbackKey, fallbackModel, systemPrompt, userPrompt)
      usedModel = fallbackModel
    } catch (err) {
      attemptErrors.push(err.message)
    }
  }

  if (!parsed) {
    console.error('[radar-analyze] 所有云端免费模型调用失败，请切换方案 A（Antigravity 本机额度）处理本次采集文件：')
    for (const e of attemptErrors) console.error(`  - ${e}`)
    process.exit(1)
  }

  const candidate = {
    week: rawPayload.week || args.week,
    date: rawPayload.date || isoDate(),
    mode: 'plan-b',
    model: usedModel,
    rawCount: rawPayload.rawTotal || rawPayload.keptTotal || 0,
    sourcesUsed: rawPayload.sourcesUsed || [],
    summary: parsed.summary,
    items: parsed.items
  }

  const check = validateRadarIssue(candidate, { allowedUrls })
  if (!check.ok) {
    console.error('[radar-analyze] 模型输出未通过 Schema / 证据链接校验：')
    for (const e of check.errors) console.error(`  - ${e}`)
    process.exit(1)
  }

  mkdirSync(dirname(args.out), { recursive: true })
  writeFileSync(args.out, JSON.stringify(check.issue, null, 2) + '\n', 'utf8')
  console.log(`[radar-analyze] 成功产出 ${check.issue.items.length} 条缺口创意 (${usedModel}) -> ${args.out}`)
}

main().catch((err) => {
  console.error('[radar-analyze] fatal:', err)
  process.exit(1)
})

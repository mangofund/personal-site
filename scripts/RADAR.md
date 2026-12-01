# 需求雷达（Gap Radar）运维与双模式运行指南

需求雷达采用「采集 → 分析 → 写入 → 构建提 PR」解耦流水线，优先走 **方案 B（GitHub Actions + Google AI Studio Gemini API 免费层）**，同时完整兼容 **方案 A（Antigravity 本机额度）** 作为兜底。

---

## 方案 B：GitHub Actions + Google AI Studio 免费层（主力）

### 1. 获取免费 `GEMINI_API_KEY`（约 1 分钟，无需绑卡）
1. 打开 <https://aistudio.google.com/apikey> 并登录 Google 账号；
2. 点击 **Create API key**，复制生成的 Key；
3. 打开 GitHub 仓库 `Settings → Secrets and variables → Actions → Repository secrets`：
   - 新增 Secret：`GEMINI_API_KEY` = 你刚复制的 Key；
4. （可选）如需覆盖默认模型，可在 `Repository variables` 添加 `GEMINI_MODEL`（默认依次尝试 `gemini-2.5-flash` → `gemini-2.5-flash-lite` → `gemini-2.0-flash`）；
5. （可选）如需配置第二层免费云端兜底（如 Groq 或 OpenRouter `:free`），可添加 Secrets：
   - `FALLBACK_LLM_BASE_URL`（如 `https://api.groq.com/openai/v1` 或 `https://openrouter.ai/api/v1`）
   - `FALLBACK_LLM_API_KEY`
   - `FALLBACK_LLM_MODEL`

### 2. 自动与手动触发
- **每周定时全自动上线**：`.github/workflows/weekly-radar.yml` 每周一北京时间 `09:00`（`UTC 01:00`）自动采集 → Gemini 免费层提炼 → 证据链接校验 → `npm run docs:build` + SEO 门禁全绿后，自动推送到 `main`，Cloudflare Pages 约 1 分钟自动上线（无需人工点 Merge）。
- **手动触发 / 演练**：GitHub 仓库 `Actions → Weekly Gap Radar → Run workflow`（勾选 `dry_run` 可只跑校验不推送）。

---

## 方案 A：本机 Antigravity 额度兜底（或高质量人工补跑）

当云端免费额度临时受限、或某周想让 Antigravity 联网二次核实竞品时：

```bash
# 1. 本地抓取多源公开信号（产物落在 tmp/radar-raw-<week>.json）
npm run radar:collect

# 2. 让 Antigravity 读取 tmp/radar-raw-<week>.json 并输出符合 lib/radar-schema.mjs 的草稿 tmp/radar-draft-<week>.json
#    （也可直接从 GitHub Actions 失败任务的 Artifacts 下载当周 raw 文件）

# 3. 校验并写入站点数据 + 静态周报 Markdown
npm run radar:apply -- --input tmp/radar-draft-2026-W49.json --raw tmp/radar-raw-2026-W49.json

# 4. 本地构建与 SEO 门禁校验
SITE_URL=https://promangofund.com npm run docs:build
```

---

## 维护监控数据源

编辑 `scripts/radar-sources.json` 即可增删：
- `appStore.apps`：App Store 应用 ID（支持 `us` / `cn`）；
- `github.repos`：关注的高活跃开源产品仓库；
- `hackerNews.queries`：Hacker News 检索词；
- `reddit.subreddits`：Reddit 目标版块（如需在 GitHub Actions 稳定抓取，可在 Secrets 配置 `REDDIT_CLIENT_ID` 和 `REDDIT_CLIENT_SECRET`）；
- `v2ex.nodes` / `keywords`：国内开发者视角补充。

单测校验：`npm run test:radar`

# SEO / GEO 检查与维护

检查日期：2026-10-30。范围：本地 VitePress 源码与静态构建产物，未检查线上 CDN、Search Console 或实际排名。

## 本次修改

- 默认规范域名改为主站 promangofund.com，避免未设置环境变量时产生旧域名信号。显式环境变量继续支持镜像部署。
- 草稿从 sitemap 排除，HTML 标记 noindex, follow；noindex 页面保持可抓取，以便搜索引擎读取指令。草稿仍可通过 URL 访问，不能用于存放私密内容。
- 栏目与目录使用 CollectionPage，其他普通页面使用 WebPage，有发布日期的文章使用 Article；Open Graph 同步区分文章与网站页面。
- sitemap 的手动 updated 优先于 git 时间，与 Article 日期策略一致。
- 已有 frontmatter FAQ 在正文末尾静态渲染，问答与 JSON-LD 共用数据源。不会因为存在 FAQ 标记就获得富结果。
- 中英文关于页公开相同作者标识与已有账号链接，增强来源可识别性。
- 修复 llms.txt 的栏目 URL 尾斜杠。保留既有 AI 爬虫访问策略，不改变训练爬虫授权。
- 构建检查增加 canonical 唯一性、noindex 与 sitemap 一致性、栏目类型和 FAQ 可见区域检查。

## 内容维护

新文章写独立 title、description、date，实质更新时填写 updated。结论应有正文支持；涉及数字、产品变化和投资判断时，链接原始来源，说明数据日期、方法和个人判断边界。仅在确有问答价值时添加 faq，避免关键词堆砌或批量生成相似页面。

llms.txt 是补充导航，不是收录要求，也不能保证 AI 引用。GEO 的重点仍是可抓取正文、真实来源、明确作者、可靠内容与内部链接。

## 发布后验证

1. 确认主站及镜像的 canonical、robots、sitemap 都指向主站，CDN 没有阻挡搜索爬虫。
2. 在 Google Search Console 和 Bing Webmaster Tools 提交主站 sitemap；检查首页、栏目页、中英文文章的 URL 索引状态。
3. 持续观察展示、点击、有效索引与来自 AI 搜索的访问。当前没有接入后台数据，无法给出排名或引用提升结论。

## 机会词与低 CTR 自动化巡检（2026-12-06 新增）

使用 `scripts/gsc-audit.mjs`（`npm run seo:audit`）定期排查高曝光低点击率页面、排位 4–20 名的近前排机会词与内容缺口：

```bash
# 仅本地元数据体检（检查过长 Title 与缺 FAQ 页面）
npm run seo:audit -- --local

# 解析 Google Search Console 导出的 Pages.csv / Queries.csv（支持中英文表头）
npm run seo:audit -- --dir ./gsc-export --out SEO-OPPORTUNITIES.md

# 直连 GSC Search Analytics API（拉取最近 28 天）
GSC_ACCESS_TOKEN=<token> GSC_SITE_URL=sc-domain:promangofund.com npm run seo:audit -- --api
```

## 12 月 19 日流量暴涨复盘与可复用操作法（2026-12-24 实证）

GSC 数据显示：12 月 15 日修复 151 个隐藏 i18n 404 死链与屏蔽 `/charts` 碎片索引后，全站平均排名从 12 月 13–15 日的 **24.6–43.9** 跃升至 12 月 16 日起的 **6.9–7.7**；随后 12 月 18–22 日迎来爆发（单日曝光 246 → **437** → 369 → 471 → **545**，5 天共 2,068 曝光 / 17 点击）。

- **为什么拿到这波流量**：
  1. **技术债清零打底**：先消掉 404、重定向链和薄页面，全站平均排名才能进首页区间（第 7 名左右）。
  2. **承接 X 爆款长文的“原文链接 / Status ID / 英文原题”检索**：GSC 查询词中直接出现了 `"2133665154470683001"`（Elad Gil）、`https://x.com/dravenip/status/2134307388383453326`、`"ai 10x acceleration in 2027" elad gil`。读者在 X 刷到爆款长文后，会复制推文 ID、URL 或原英文标题去 Google 找中文完整解读；24 小时内发布结构化长文并保留原链接与原文标题，就能直接卡位 Top 2–8。
- **从数据中发现的两个 CTR 损失点（持续优化方向）**：
  1. **有曝光无点击的海外流量**：12 月 19 日美国曝光 239 次却 0 点击（0% CTR），原因在于纯中文标题/摘要无法吸引搜英文标题或推文 ID 的海外用户；译文应在 `title` / `description` / `keywords` 明确标出原作者 `@handle`、英文原题、Status ID 与「完整译文/核心要点」，重点爆文视情况配 `/en/` 精简双语版。
  2. **高引用页面的 FAQ 缺口**：`fu-peng-market-crash`（GSC「生成式 AI」近 3 个月全站第 1：34 曝光 / 4 点击）、`elad-gil-ai-10x-2027`、`draven-make-money-ai-2027`、`kaoyan-347` 等近期文章缺少 `faq`，导致无法进入 `FAQPage` 与 `llms-full.txt` 问答索引。新发布长文与热点译文应默认补 3 条基于正文事实的 `faq`。

参考：https://developers.google.com/search/docs/appearance/ai-features

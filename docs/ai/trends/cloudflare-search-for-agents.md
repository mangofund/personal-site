---
image: '/images/2026-12-01-cloudflare-search-for-agents-cover-scrapbook.jpg'
title: Cloudflare：一个开关，让 AI 智能体搜索你的网站
date: 2026.12.02
category: AI
tags: [Cloudflare, AI Search, Search for Agents, 智能体, HTTP QUERY]
description: Cloudflare 推出 Search for Agents：后台开一个开关，就自动给全站建索引、生成智能体可发现的搜索 API，还原生支持 HTTP QUERY。
draft: false
keywords: Cloudflare, Search for Agents, AI Search, 智能体, HTTP QUERY, RFC 10008
---

# Cloudflare：一个开关，让 AI 智能体搜索你的网站

<div class="meta-line">2026.12.02 · AI 趋势 · 阅读约 21 分钟</div>

## 编者按

以下两段是本站编者的话，不是 Cloudflare 原文：

> 你知道吗？只需切换一个开关，就能让 AI 智能体搜索你的网站——自动建立内容索引、提供可被发现的搜索 API，并原生支持 HTTP QUERY

> 做海外站和独立开发的朋友，Cloudflare 这个新功能建议直接开起来。不用改一行代码，后台切换一个开关，就能自动给全站建索引、生成可发现的搜索 API，并原生支持 HTTP QUERY，相当于直接给 AI Agent 修了一条读取数据的专用通道。传统 SEO 之外，现在被 AI 顺利检索和引用越来越关键。刚把我托管在 CF 上的几个站点全勾上了，坐等一波 AI 搜索流量。

*译者注：本文译自 Cloudflare 官方博客 2026 年 11 月 25 日文章《Introducing Search for Agents》（作者 Celso Martinho、Gabriel Massadas、Nelson Duarte），原文见 https://blog.cloudflare.com/search-for-agents。译文仅供学习交流，版权归 Cloudflare 所有；文中产品名、代码示例与链接保持原文。*

[AI Search](https://developers.cloudflare.com/ai-search/) 是我们的服务，它会为你的内容建立索引，让你可以为任何应用或智能体加上搜索功能，而不必自己搭建一整套检索基础设施。一直以来，它已经支持把你的[网站](https://developers.cloudflare.com/ai-search/configuration/data-source/website/)作为数据源接入，自动抓取、转换并索引网站页面。

不过，要为网站搭建一个 AI Search 实例，最初还是得手动创建和配置，之后还要做全部集成工作——让搜索端点能从你自己的域名提供服务，并确保智能体知道去哪里找索引、知道怎么用它。

今天，我们推出 Search for Agents，把这套配置收进 Cloudflare 控制台里的一个开关后面。在你的区域（zone）里打开它，我们的服务就会创建你的 AI Search 实例、开始索引你的内容，并让搜索可以从你自己的域名被发现和使用。

## 工作原理

这个想法的源头是 [Markdown for Agents](https://blog.cloudflare.com/markdown-for-agents/)：对于开启了该功能的区域，Cloudflare 网络会利用内容协商标头，把任意 HTML 页面实时转换成 Markdown。Search for Agents 与之类似：它借助 AI Search 的能力，自动为你的区域创建索引，并开放 API，让任何 AI 智能体都能发现这些 API、用它们在你的域名之下搜索你的网站——全部在网络层完成。

你可以通过 API 开启 Search for Agents，也可以在控制台里打开你的区域页面，在"快捷操作（Quick Actions）"下面找到它：

<div class="article-figure">

![在控制台中开启 Search for Agents](/images/2026-12-01-cloudflare-search-for-agents-fig-1.png)

</div>

Search for Agents 向所有客户开放，包括免费版（有[额度限制](https://developers.cloudflare.com/ai-search/platform/limits-pricing/)）。开启后，Cloudflare 会自动创建一个 AI Search 实例，开始抓取并索引你区域内的内容。关于抓取过程如何工作，请参阅我们的[开发者文档](https://developers.cloudflare.com/ai-search/configuration/data-source/website/)。

你可以直接从这个页面访问你的实例，或者进入你账号里的 **AI** > **AI Search** 实例视图：

<div class="article-figure">

![Search for Agents 的 AI Search 实例](/images/2026-12-01-cloudflare-search-for-agents-fig-2.png)

</div>

为你的区域创建的 AI Search 实例采用默认设置，但你可以随时开启重排序（reranking），或更改缓存设置等配置选项。完整选项列表请参阅我们的[文档](https://developers.cloudflare.com/ai-search/configuration/)。

AI Search 索引了你的内容之后，你或互联网上的任何智能体就可以开始使用 Search for Agents 了，但要遵守你的域名设置（例如机器人管理设置、[AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/) 和 Web 应用防火墙（[WAF](https://developers.cloudflare.com/ai-crawl-control/configuration/ai-crawl-control-with-waf/)）配置）。

### 可发现性

如果智能体不知道搜索入口在哪里，搜索就没什么用。为了便于发现，Search for Agents 会在你网站的每个页面上自动公布搜索端点。

例如，对于 HTML 响应，我们会在页面的 `<head>` 里加入元数据：

```
<meta name="agent:instructions" content="Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.">
<meta name="agent:endpoint" content="https://developers.cloudflare.com/.well-known/search?q={query}">
<meta name="agent:method" content="GET">
<meta name="agent:documentation" content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/">
```

如果你同时开启了 [Markdown for Agents](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/)，智能体在请求页面时带上 `Accept: text/markdown`，就能在 YAML front matter 里收到同样的信息：

```
---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
---
```

智能体很容易就能读到这些说明，知道接下来该怎么搜索你的网站。

### 搜索内容

智能体一旦知道你的网站有搜索端点，就可以开始使用它：

```
$ curl "https://developers.cloudflare.com/.well-known/search?q=cloudflare+artifacts"
# Search results for: "cloudflare artifacts"

## docs/artifacts/api/workers-binding/index.md (score: 1.000)

# Workers binding · Artifacts · Cloudflare Artifacts docs

Call Artifacts from a Worker binding.

---

## docs/artifacts/index.md (score: 0.951)

# Artifacts · Cloudflare Artifacts docs

Store, version, and share filesystem artifacts across Workers, APIs, and Git-compatible tools.
...
```

根据你的 AI Search 配置，智能体还可以用自然语言向搜索端点提问：

```
$ curl --get "https://developers.cloudflare.com/.well-known/search" --data-urlencode "q=What is the maximum push size for Cloudflare Artifacts?"
# Search results for: "What is the maximum push size for Cloudflare Artifacts?"

## docs/artifacts/platform/limits/index.limits-cloudflare-artifacts-docs.md (score: 1.000)

# Limits · Cloudflare Artifacts docs
Section: Limits · Cloudflare Artifacts docs

title: Limits
description: Review Artifacts platform limits.
pcx_content_type: reference
products:
  - artifacts

Limits that apply to creating, importing, cloning, and pushing Artifacts are detailed below.

These limits cover naming rules, storage, request rates for control-plane and Git operations, and the size of each push.

FeatureLimitControl-plane request rate2,000 requests per 10 seconds per Artifacts namespaceGit request rate, per artifact2,000 requests per 10 seconds per artifactMaximum storage per repository1 GB for repos created on or after 2026-09-29. Repos created earlier have a 10 GB limit. See size limit change.Maximum storage per account1 TB (can be raised on request)Maximum number of repositoriesUnlimitedMaximum number of namespacesUnlimitedNamespace name length2–63 charactersNamespace and repo namesStart with a letter or digit. Remaining characters may include letters, digits, ., _, and -.Maximum push size64 MiB per push. Includes all data sent in the push. Split larger work into several smaller pushes.Maximum objects per push50,000 objects, such as file versions, folders, and commits.Maximum file size32 MiB per file. Already-compressed files, like images, video, or zip archives, may be rejected slightly below 32 MiB.Maximum ref updates per push1 MiB of branch and tag updates per push.Maximum entries per folder100,000 files and subfolders in a single folder.
...
```

注意，这个搜索端点返回的是检索到的 Markdown 内容，而不是生成的答案。智能体本身已有 AI 模型、也正在和用户对话；它需要的只是你网站上的相关信息，而不是另一个 AI 模型替它作答。

### 支持新的 HTTP 方法：QUERY

新的 HTTP QUERY 方法是一项 IETF 提议标准（IETF Proposed Standard），顺便一提，它由我们自己的 [James Snell](https://blog.cloudflare.com/author/jasnell/) 参与起草，于 2026 年 6 月作为 [RFC 10008](https://www.rfc-editor.org/rfc/rfc10008.html) 发布。QUERY 允许客户端在请求体中发送搜索条件，既安全又幂等，而且不会修改服务器状态。这使它非常适合 AI 搜索。

QUERY 的采用正在推进：主流浏览器厂商正在[讨论](https://github.com/whatwg/fetch/issues/1938)这份 RFC，多家框架和客户端要么已经采用（例如 [curl](https://daniel.haxx.se/blog/2026/06/21/query-with-curl/) 和 [undici](https://github.com/nodejs/undici/releases/tag/v8.6.0)），要么正在[讨论](https://github.com/zalando/skipper/issues/4113)采用。

Search for Agents 原生支持 QUERY，请求体可以用纯文本，也可以用 JSON：

```
# Plain text
curl -X QUERY 'https://developers.cloudflare.com/.well-known/search' \
  --data 'What is the maximum payload size per ingestion request in Basin Pipelines?'

# JSON
curl -X QUERY 'https://developers.cloudflare.com/.well-known/search' \
  --header 'Content-Type: application/json' \
  --data '{"q":"How many bulk import requests per minute does Email Service allow?"}'
```

### 实际效果

我们来看它在一次智能体会话中的实际表现。我们的[开发者文档](https://developers.cloudflare.com/)已经开启了 Search for Agents。当我们打开一个 OpenCode 会话，问"Cloudflare Artifacts 的最大推送大小是多少？"时，从日志里可以看到，智能体先在首页上发现了搜索端点，然后带着这个问题请求 `/.well-known/search` 获取搜索结果。

<div class="article-figure">

![一次 Search for Agents 请求](/images/2026-12-01-cloudflare-search-for-agents-fig-3.png)

</div>

答案几秒后就返回了，而且是正确的。

<div class="article-figure">

![OpenCode 通过 Search for Agents 得到答案](/images/2026-12-01-cloudflare-search-for-agents-fig-4.png)

</div>

智能体一旦发现了搜索 API，在同一次会话里，每当需要在同一个网站里搜索内容时，很可能都会反复使用它。

在发布这篇公告之前，我们已经为开发者文档开启了 Search for Agents。我们发现，智能体在执行任务时，能够很好地发现搜索 API 并加以使用。

<div class="article-figure">

![开发者文档中的 Search for Agents 请求示例](/images/2026-12-01-cloudflare-search-for-agents-fig-5.png)

</div>

### 它仍然是一个 AI Search 实例

由于 Search for Agents 由你账号中的一个 AI Search 实例驱动，你同样能使用全部标准配置选项和功能。例如，你可以开启公开的 [REST API](https://developers.cloudflare.com/ai-search/api/search/public-endpoint/) 或 [MCP](https://developers.cloudflare.com/ai-search/api/search/mcp/) 端点，在 [Workers](https://developers.cloudflare.com/ai-search/api/search/workers-binding/) 中使用它，甚至把 AI Search [嵌入](https://search.ai.cloudflare.com/)你的网站，供人类访客使用。

<div class="article-figure">

![嵌入 Cloudflare 博客的 AI Search 片段](/images/2026-12-01-cloudflare-search-for-agents-fig-6.png)

</div>

### 开始使用 Search for Agents

从今天起，Search for Agents 向所有客户开放。使用量按 [AI Search 定价](https://developers.cloudflare.com/ai-search/platform/limits-pricing/)计费，包括内容摄取、索引内容存储和查询服务，具体以账号在 Workers 免费版和付费版方案中包含的使用量和额度为准。

我们还建议你查看我们的 [Agent Readiness](https://isitagentready.com/) 页面（见相关[公告](https://blog.cloudflare.com/agent-readiness/)），了解如何让你的网站为智能体做好优化——从引导智能体如何完成身份验证，到控制智能体能看到哪些内容、收到什么格式、以及如何为此付费。

<div class="article-figure">

![Search for Agents 的 Agent Readiness 检查](/images/2026-12-01-cloudflare-search-for-agents-fig-7.png)

</div>

更多信息请查看 Search for Agents [开发者文档](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/)。欢迎在 [X](https://x.com/CloudflareDev) 上关注我们，或来 [Cloudflare 开发者 Discord](https://discord.cloudflare.com) 找我们聊聊。我们很想听听那些正在让自己的内容可供智能体搜索的网站主的声音。

## 参考来源

1. Cloudflare 官方博客原文《Introducing Search for Agents》：https://blog.cloudflare.com/search-for-agents
2. Search for Agents 开发者文档：https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
3. AI Search 开发者文档：https://developers.cloudflare.com/ai-search/
4. AI Search 额度与定价：https://developers.cloudflare.com/ai-search/platform/limits-pricing/
5. Markdown for Agents：https://blog.cloudflare.com/markdown-for-agents/
6. RFC 10008（HTTP QUERY 方法）：https://www.rfc-editor.org/rfc/rfc10008.html
7. Agent Readiness：https://isitagentready.com/
8. Cloudflare Agent Readiness 公告：https://blog.cloudflare.com/agent-readiness/

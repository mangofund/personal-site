---
image: /images/2026-11-30-uber-agent-skills-evals-cover-photo.jpg
title: Uber 每月如何评估 100 万次 Agent Skill 调用
date: 2026.11.30
category: AI
tags: [Agent Skills, Uber, Claude Code, 评估]
description: Uber 的共享 Skill 市场一年内从 1 个增长到 5000 多个，Agent 每月调用 Skill 超过 100 万次。本文翻译自 Uber Engineering 的长文，讲他们如何分发、评估、压低成本并持续改进企业级 Agent Skill。
draft: false
keywords: Uber, Agent Skills, Skill 评估, aifx, Claude Code, 盲评, 消融测试
---

# Uber 每月如何评估 100 万次 Agent Skill 调用

<div class="meta-line">2026.11.30 · AI 趋势 · 阅读约 24 分钟</div>

**译者注：** 本文翻译自 Uber Engineering 2026 年 11 月 24 日发表的《How Uber Evals 1 Million Agent Skill Invocations a Month》，作者 @Mager、@JasonVarbedian、@udaykiran。原文见 X 文章（https://x.com/UberEng/article/2125008806249930999）与 Uber 官方博客（https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/）。翻译仅供学习交流，版权归原作者与 Uber 所有；文中观点不代表本网站立场。

## 企业级规模下的 Skill

Skill（技能）是一个 Markdown 文件，教 AI Agent 把一项工作做好，比如创建拉取请求、查询指标库，或者拟一份每周销售演示的大纲。Skill 是 Uber「软件工厂」（software factory）的基石之一。Uber 共享的 Skill 市场在短短一年里从 2025 年 10 月的 1 个 Skill 增长到 5000 多个。成千上万的人写过 Skill，Agent 在短短一个月里调用 Skill 超过 100 万次。

到了企业级规模，Skill 的管理、质量、效率和分发带来许多挑战，也带来许多机会。这篇文章写给正在全公司推行 Agent 的团队。我们分享如何提升 AI 的赋能效果，以及如何用 Agent 来帮忙。

### 什么是 Skill

Skill 就是一个工作流，而「企业的原子单位就是工作流」[1]。一个 Skill 打包了一个工作流：一份操作手册、一个团队的流程，或者一位专家手工完成的任务。它可以短到改一个 Linear® issue，也可以长到做一次完整的根因分析。

落在磁盘上，一个 Skill 就是一个目录。里面的 SKILL.md 文件有名、描述和一串操作指令。目录里还可以放脚本和参考文件。Agent 分三个阶段加载它，所以几千个 Skill 平摊下来，每个只占一段简短描述的成本：

- **始终加载：** 名字和描述，约 100 个 token。Agent 用描述来判断这个 Skill 是否适用。
- **Skill 运行时加载：** 正文，控制在 500 行以内。
- **按需加载：** 脚本和参考文件，只有需要的那一步才会读。

图 1：一个 Skill 文件夹，以及 Agent 在什么时候加载它的每一部分。Agent Skills 规范里有对这一开放格式的详细介绍。

### 分发 Skill

我们给所有人建了一个统一放 Skill 的地方，让 Skill 在大家用 Agent 的任何地方都能轻松加载。最好的落点是 Git® 仓库，因为版本控制本身就给每个 Skill 配好了负责人、评审和历史记录。

图 2：13 个月里每周末 Skill 市场里的 Skill 数量，根据仓库的 Git 历史统计。

图 3：2026 年 3 月到 10 月每月记录到的 Skill 调用次数，覆盖 Claude Code™、OpenCode™、Codex™ 和 Uber 内部 Agent。

#### 给混乱立规矩：常驻、核心与领域

目标是让团队写 Skill 更容易，同时默认给他们一套精选的 Skill。为了让开发又快又好，我们把市场分成三层，Skill 越往上走，对质量和效率的要求越高。Skill 要升级，得先跑我们的评估系统，再过一组质量和实用性检查。

- **领域层（Domain）。** 任何团队都可以开自己的领域。每个领域指定自己的评审人，所以一个团队只要拿到一位同事的批准、通过 CI 检查就能发布，不用等中央团队。
- **核心层（Core）。** 广泛使用的 Skill 会升到这里。它们有人推荐、有人测试、有人维护，平台团队会评审每一次改动。
- **常驻层（Always-on）。** 约 100 个广泛有用的 Skill 对所有人默认开启，新员工第一次运行 Agent 就有 Skill 可用。它们覆盖拉取请求、代码评审、工具访问、数据分析和聊天。

图 4：三层结构、一个插件里有什么，以及从拉取请求到发布的路径。

#### 一次安装，处处可用

支持多种不同的 Agent 是我们策略的一部分。这是机会，因为人可以按任务挑顺手的 Agent。这也是挑战，因为每个 Agent 定义和安装 Skill 的方式都不一样。

我们做了一个叫 aifx 的命令行工具（CLI），用来启动各类 Agent、保存配置。后来我们把它扩展到 Skill 管理、MCP 调用、可观测性以及更高级的配置。aifx 抹平了各平台在 Skill 定义和安装上的差异。人或者 Agent 运行 `aifx plugin add data-analyst` 就能安装一组 Skill（这组 Skill 叫一个*插件*，plugin），运行 `aifx skill add analyze` 则安装单个 Skill。aifx 把选择记在一个配置文件里，下次启动哪个 Agent 都生效。在 Claude Code™、Codex™ 和 OpenCode™ 之间来回切换的工程师，用的始终是同一套 Skill。

图 5：aifx 是做什么的。一个命令行工具，给每个 Agent 同一套登录、Skill 和工具。aifx 按层合并配置：公司默认值、团队或项目、仓库、工作目录、用户，以及本地覆盖。后面的层只会增加插件、不会删掉插件，所以仓库可以声明在里面工作的每个人都需要哪些插件。

图 6：aifx 合并六层配置，写入每个 Agent 自己的配置文件。aifx 还管理工程师、数据科学家等不同角色的 persona（角色配置），设定默认的 Skill 和配置。

图 7：一个 Skill 仓库同时供给笔记本上的 Agent、托管的 Agent 和搜索功能。遥测数据、评估结果和 papercut 会回流给 Skill 的负责人。

### 发现 Skill

Skill 有几千个，帮用户找到适合某个工作流的那个 Skill 至关重要。我们有一个 find-skills Skill，能找到一个优质 Skill、下载下来，并在某个具体工作流里运行它。为了支持发现，我们用评估结果和运行次数给 Skill 分类排名，并算出一个 Skill 质量分。

借助内部的上下文图谱（context graph），任何员工都可以问：「把我的同事在用、而我还没用的 Skill 给我。」

图 8：find-skills Skill 如何根据提示词找到 Skill。

### 衡量 Skill 的使用情况

我们用 OpenTelemetry 的钩子（hook）从 Agent 那里收集使用统计。钩子会发送会话开始、工具调用这类事件，让我们能记录 Skill 的使用及其上下文。当调用的工具是一个 Skill，事件会记录这个 Skill、它的版本，以及是 Agent 自己选的还是用户敲的命令。事件里不带提示词文本，也不带文件内容。

图 9：一条使用事件从 Agent 的钩子走到展示 Skill 使用情况的页面的路径。根据这些事件，我们给每个 Skill 算 12 项指标，包括用户数、留存、成本、延迟和错误。作者可以在 Skill Workshop（我们的作者工具）里这个 Skill 的页面上看到这些指标。

图 10：我们为每个 Skill 衡量的内容，以及每项指标的用途。

### 为 Skill 质量打一场没有终点的仗

Skill 支撑的 Agent 工作流，挑战和 Agent 本身不一样。它们要在许多不同的上下文里工作，在那些「正确答案需要人类判断」的领域里工作，还要在许多不同的 Agent 环境里工作。我们做了 Skill Workshop，一个插件加一个 Web 应用，用科学方法、系统评估和用户反馈，帮 Skill 的作者和使用者改进 Skill。

#### Skill Workshop

一个 Skill 有自己的生命周期。作者写好它、测试它、通过市场发布它。然后作者根据真实运行情况不断改进它，直到更好的模型让它不再必要、它退役。Skill Workshop 为每个阶段都准备了工作流，每个 Skill 都有一个页面，展示它的使用量、成本和质量。

一个 Skill 从一份定义清晰的 spec（规格说明）开始。模型和测试框架变得很快，我们希望 Skill 在我们迭代实现的同时一直能用。spec 留住 Skill 的意图：它的目标、它的产出、必须做或禁止做的工具操作，以及它面向的 Agent 和模型。Skill Workshop 根据 spec 编译出 SKILL.md 和测试提示词，模型或 Agent 一变就重新编译。

图 11：Skill Workshop 里一个 Skill 的页面，以及它的三组工作流。

#### 把 Skill 的坏味道提炼成一个 Linter

我们把好 Skill 的共性、出问题的根源、研究论文和模型提示词指南提炼成一个 Linter，做通过/不通过的检查。下面是其中最有用的几条：

- 步骤要编号，每一步只有一个目标，并且至少有一种办法能粗略验证它。
- 每一步给出具体命令，并且在进入下一步之前检查它的结果。
- Skill 要有一节错误恢复：一个故障与修复办法对照表。「再试一次」不算数。

#### 评估（Evals）

我们需要超越靠用户手动反馈来判断 Skill 质量的做法。我们建了好几套系统，在我们众多的 Agent 界面上评估 Skill。我们做了人工标注的提示词和运行时环境来测试它们。我们对一个评估套件的建议配比是：约 5% 是黄金用例（固定输入加预期输出，配工具 mock），80% 是真实提示词、按轨迹（trajectory）打分，15% 由作者评判。*轨迹*指的是 Agent 是否按正确顺序用了正确的 Skill 和工具。

图 12：一个评估套件里的提示词，以及我们测试 Skill 改动的三种环境。我们在三个地方跑评估：Minion，我们的后台 Agent 平台；AES，我们托管的 Agent 沙箱；还有 devpods，我们的远程开发机。干净环境（clean room）能发现对作者本机的依赖。就像每个说「在我机器上能跑」的开发者一样，强制用远程环境找出了许多问题。有些 Skill 默认某些文件路径、缓存文档或者某些操作系统工具一定存在。

<div class="article-figure">

![评估套件配比：黄金用例 5%、真实提示词 80%、作者评判 15%](/images/2026-11-30-uber-agent-skills-evals-fig-eval-mix.png)

</div>

用非确定性的大语言模型做评估，至今仍是一半艺术、一半科学。依我们的经验，通过率在 70%–90% 的评估，往往比通过率 100% 的评估更有用。答案会变，评判也会变。100% 的通过率可能意味着评估漏掉了答案里有意义的变化。

判定一次评估运行是否通过，就是判定什么重要。措辞必须一字不差吗？什么变了还不改变原意？Agent 自己未必总能做出这些区分。它们可能盯着无关紧要的细节，也可能在答案其余部分都符合预期格式时漏掉一个严重的幻觉。

LLM 评判（LLM-as-judge）最好搭配人工标注的数据集。Skill 作者必须创建这些数据集、从用户那里收集、反复打分。这就是为什么我们把评估套件分成黄金集、真实提示词和作者自建用例。

轨迹评估看的是 Agent 试图做什么、为什么这么做，不看结果。Agent 是不是按预期用了 MCP 或流程？它查表了吗？读 Google 文档了吗？查上下文图谱了吗？它看错误恢复说明了吗？我们用结果分数和轨迹分数来评估对 Skill 和工作流的改动。

#### 少即是多：消融测试（Ablation）

我们在隔离的评估环境里，用同样的输入提示词，测试去掉某些词、甚至去掉整个 Skill 的效果。对整个 Skill，我们把真实提示词重放两次：一次带 Skill，一次不带，让盲评（blind judge）挑出更好的答案。我们拿重度使用的 Skill 和真实提示词做了大量测试：带 Skill、不带 Skill、只带 Skill 的一部分都试过。模型越变越好，字越多反而可能越拖后腿，所以我们也测试从 Skill 里删词的效果。

图 13：带 Skill 的答案在盲评对比中获胜的比例，附 95% 置信区间。阴影带是每个 Skill 的噪声带，也就是两次完全相同的运行之间的差异。大多数情况下，Skill 让会话更成功、成本更低。最大的胜利来自那些给了 Agent 它自己不容易找到或理解的东西的 Skill，比如访问内部文档，或者运行数仓查询的办法。

<div class="article-figure">

![盲评胜率：100 次对比中，带 Skill 的答案获胜 87 次（深色点），不带 Skill 的答案获胜 13 次](/images/2026-11-30-uber-agent-skills-evals-fig-ablation-win.png)

</div>

### Skill 的效率

Skill 让我们能量化一项任务的成本，于是我们把更多会话迁移到使用 Skill 上来。不用 Skill 的会话可能尝试许多办法，找到错误的答案和错误的表，还把工具调用搞砸。用了 Skill，拿到正确答案的概率上升了，而且更高效。在我们对一个跑数仓查询的 Skill 做的消融测试里，不用 Skill 的会话工具调用多了 13%，工具错误是 6 倍，耗时长了 31%，而带 Skill 的答案在 87% 的对比中获胜。

<div class="article-figure">

![不用 Skill 的代价（相对带 Skill 的会话）：工具调用 1.13 倍、工具错误 6 倍、耗时 1.31 倍](/images/2026-11-30-uber-agent-skills-evals-fig-ablation-cost.png)

</div>

能改进答案的 Skill 也有成本。它的指令、它的工具调用以及调用结果都会进入 Agent 的上下文，会话里此后的每一轮都要为这段上下文再付一次钱。我们衡量每个 Skill 的成本，并用几个杠杆把它压下来。

#### 我们怎么衡量一个 Skill 的成本

Agent 会持续累计一个会话到目前为止花了多少钱，遥测系统定期把这个累计值快照上报。Agent 调用一个 Skill 时，我们取调用前最后一次上报的累计值和调用后第一次上报的累计值，相减，差值就是这次调用的成本。我们把每个 Skill 每天的调用成本加起来，除以调用次数，就得到这个 Skill 每次调用的成本。

这个数字包括模型读 Skill 的成本、随后的对话轮次，以及这个窗口里的其他工具调用。我们用它来看成本花在哪里，也用来对比一个 Skill 改动前后的成本。

#### 我们用过哪些杠杆压低 Skill 的成本

一个中央团队专攻最常用 Skill 的效率，平台负责人像对待 UI 或软件那样对待 Skill 的归属权。他们给质量和效率设 KPI。

- **用代码代替 LLM。** 从不变化的步骤放进脚本里跑，模型就不用读每个工具的定义和每个结果。这就是下面讲的 Code Mode（代码模式）。
- **把 Skill 放在更便宜的模型上的 worker（子 Agent）里跑。** Skill 会派一个子 Agent，调用方选模型：查东西用小模型，汇总结果用最强的模型。大的工具结果留在 worker 的上下文里，只返回一段有长度上限的摘要，此后的对话轮次就不用再为它付钱了。在一次前后对比里，一个追踪（tracing）类 Skill 每次调用的成本下降了 46%。一个部署类 Skill 在第一周没有下降，所以每次改动后我们都要逐个 Skill 衡量效果。
- **Skill 加载时就运行脚本。** 当结果很小、而且每次都需要时，Skill 在加载时就运行脚本，把输出放进提示词里，这样就省掉一轮模型调用。一个搜索类 Skill 从四轮降到三轮，平均成本下降了 32%。
- **把轮询移出主会话。** 在我们花钱最多的 20 个会话里，通知类的对话轮次约占支出的三分之一。9 月，我们把拉取请求监控 Skill 的轮询移到了一个跑在更便宜模型上的后台 Agent。

<div class="article-figure">

![压低 Skill 成本的杠杆：追踪类 Skill 每次调用成本下降 46%，搜索类 Skill 平均成本下降 32%（四轮降到三轮）](/images/2026-11-30-uber-agent-skills-evals-fig-cost-levers.png)

</div>

#### Code Mode：能用代码就别用 LLM

对确定性工作，代码比 LLM 更便宜、更容易测试、结果也更好。我们看到许多 token 都花在同样的工具调用上：跑一个查询、读响应，读并发送 Slack® 消息，搜索远程代码，读并发送邮件。Agent 只要结果，却不得不通过 LLM 和它的上下文窗口加载并运行所有东西，又慢又贵。

LLM 客户端默认的 MCP 安装让情况更糟，因为它会在每次调用里加载每个工具的完整描述。工具超过 100 个时，这些定义在用户还没打字之前就占了 50,000 到 70,000 个 token。

受 Cloudflare 的 Code Mode 启发，我们把这些流程搬进了工具脚本里，脚本通过我们的网关调用工具。在我们的配置下，这样就不用预加载那些工具定义，Agent 只读它需要的每段结果的部分。脚本提升了我们最常用流程的成功率、延迟和成本。

Code Mode 的 Skill 成了包（package），公司里其余的 Skill 按名字引用它们，这样就能依赖高质量的流程实现。我们还在 Skill 和插件里屏蔽 .mcp.json 文件——这种文件会安装工具服务器。

图 14：装好的工具服务器会把每个工具的定义和每个结果都塞进上下文窗口。Code Mode 下，Skill 通过 aifx 和工具网关调用工具，结果写进文件。Token 数是我们的估计值。

### 持续改进：Agent 自己报 Bug

一个 Skill 可能因为一千个原因停止工作。模型升级改变了 Agent 读指令的方式，工具改了参数，或者 Agent 框架改了运行 Skill 的方式。

Agent 知道 Skill、工具或流程什么时候出问题了。Agent 能意识到自己在按吩咐做事时遇到了困难、已经花了 100 轮去跟某个奇怪的错误较劲。它看到帮助文档里列了、工具却拒绝的参数，看到出错却返回 0 的命令，或者看到本该命中却什么都没返回的查询。

Agent 有时能找到变通办法，但要为此浪费一堆 token 和宝贵的上下文。我们发现，加一个始终可用的 Skill，让 Agent 把它看到的摩擦或 Bug 报上来，就能形成一个强大的改进飞轮。

#### 发现问题

我们把每一份这样的报告叫做 *papercut*（小问题单）。Agent 用 log-papercut 这个常驻 Skill 上报它，所以每个 Agent 都能看到这个 Skill、无需被要求就上报。这既改善了以后的会话，也改善了出 Bug 的那个会话本身，因为 Agent 知道有时候事情就是乱的，它应该认出自己正在挣扎。它甚至能查到别人是怎么绕过那个问题的。

报告里写 Agent 尝试了什么、期望发生什么、实际发生了什么、以及怎么修。所有报告都汇总到一个看板，按 Skill 分组。

图 15：一个 Agent 在 10 月上报的 papercut，已缩短。这些字段让我们能把相同的报告归到一组，报告也告诉负责人该修什么。

#### 解决问题

一份 papercut 要经过分组、分流（triage）、根因分析、修复、评估和批准。修复上线后，要先衡量效果、检查有没有回归，工单才能关闭。

图 16：papercut 的处理闭环。人在其中两个标出的步骤采取行动。Agent 在短短三个月里上报了几千份 papercut。几百份已经修好，这些修复改进了工作流，让它们省了许多 token。下面是一些有意思的修复：

- 拉取请求 Skill 把提交信息写进了一个共享临时文件，于是两个并发会话互相改了对方的拉取请求。
- 一个部署 Skill 让 Agent 传纪元秒（epoch seconds），而 API 要的是毫秒。
- 一个配置查询 Skill 在请求的键不存在时返回了另一个属性，而且不报错。
- 一个拉取请求 Skill 在一个根本没有 CI 检查的仓库上等 CI 检查，还一遍遍重复同一个 404，直到超时。

#### 人的信号

不管 Agent 怎么想，我们还有人工评分员给 Agent 会话打分。在 Fawkes（Uber 的自动软件维护工厂）里，我们有开拉取请求的代码维护类 Skill。如果一个拉取请求收到评论、被反复修改，或者没被接受，我们就用这些信号改进创建它的 Skill。被拦下的拉取请求会进入评估集。我们在许多领域和 Agent 平台上都用同样的模式。

## 结语

Skill 把文字变成了行动和结果。随着使用量增长、模型变好，我们的重心从写 Skill 转向 Skill 的质量和评估。眼前还没解决的难题是：评估那些很少运行、非常重要、又很难评判的工作流。在投入的过程中，我们正在尝试轨迹与追踪分析、结构化人工标注和 Skill 路由。

## TL;DR

- **一种格式、一个仓库，服务所有 Agent。** 同一个 Skill 可以在笔记本上的 Claude Code™、OpenAI Codex™、OpenCode™ 和 Cursor® 里运行，也可以在我们所有托管的 Agent 里运行。我们的命令行工具 aifx 服务所有 Agent 界面的身份认证、Skill 分发和 MCP 连接。
- **Skill 是给所有人的，不只是工程师。** 工程师用它们做各种事，比如根因分析和实验解读。其他团队用它们取指标、准备待审的文档草稿，帮客户经理回答商户的支持问题。
- **先写 spec。** spec.md 记录一个 Skill 必须产出什么、支持哪些 Agent 和模型。我们的作者工具 Skill Workshop 根据它编译出 SKILL.md 和测试提示词，这样 Skill 在模型和 Agent 变化时还能继续工作。
- **少即是多。** 我们用真实提示词重放两次——带 Skill 和不带 Skill，让盲评挑出更好的答案。模型越变越好，有些 Skill 需要改，甚至退役。
- **从轨迹里改进 Skill。** 作者读自己会话里 Skill 真实运行出错的地方，把每个失败变成一个测试用例。
- **Agent 自己报 Bug。** Agent 遇到坏的参数、错的文档或者静默的错误时，会提交一份结构化的报告，叫做 *papercut*，负责人会收到它。

### 下一步做什么？

下面是我们接下来要做的事：

- **对 Skill 做 A/B 测试。** 我们想大规模 A/B 测试 Skill 里的内容来评估它们。这能让我们对重要 Skill 的改动先做金丝雀发布。
- **按模型编译 Skill。** 随着模型在提示词指南和建议上各自漂移，我们发现不同措辞和长度的 SKILL.md 文件在不同模型家族里效果更好。
- **收集并处理 Skill 运行的轨迹。** 我们会按评估给会话建索引，记录用户想做什么、发生了什么、有没有遇到麻烦、成没成功。我们会问：还能怎么改进？哪些做得特别好、值得分享给更多会话？
- **Skill 推荐。** 我们会告诉用户他们应该用哪些 Skill。
- **任务路由器。** 用户想做的任何事，都可以问一个地方，由它路由到合适的 Agent、Skill 和上下文。

### 致谢

这项工作横跨 AIFX、Developer Platform（开发者平台）、Michelangelo、uReview、Fawkes、Minion、Cortana、Agentic XP 和 Conan AI 团队，以及 Uber 各地写了市场里的 Skill、还在维护它们的几百位工程师。

*封面图片说明：图片由 ChatGPT 生成*

*Anthropic® is a registered trademark of Anthropic PBC. Claude Code™ and Claude® are trademarks of Anthropic, PBC.*

*Cloudflare® is a registered trademark of Cloudflare, Inc.*

*Cursor® is a registered trademark of Anysphere, Inc.*

*Git and the Git logo are either registered trademarks or trademarks of Software Freedom Conservancy, Inc., corporate home of the Git Project, in the United States and/or other countries.*

*Linear is a registered trademark of Linear Orbit, Inc.*

*OpenCode™ is a trademark of Anomaly Innovations, Inc.*

*OpenAI®, OpenAI Codex™, and its logos are registered trademarks of OpenAI®.*

*Slack® is a registered trademark and service mark of Slack Technologies, Inc.*

*All other product names, logos, and brands are the property of their respective owners.*

#### 参考文献

1. Shyam Sankar 接受 Ben Thompson 访谈，*Stratechery*，2026 年 10 月 29 日。

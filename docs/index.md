---
title: PRO的茶里芒果
titleTemplate: AI、投资与长期思考的中文个人博客
description: AI、投资、产品，以及一些关于世界如何运行的思考。
keywords: PRO的茶里芒果, AI 趋势, Claude, AI Agent, AI 编程, 美股投资, 特斯拉, 价值投资, 长期主义, Agent Skills
aside: false
---

<script setup>
import { withBase } from 'vitepress'
import { onMounted, onUnmounted } from 'vue'
const xmadeImg = withBase('/images/projects/xmade.jpg')
const storeUrl = 'https://chromewebstore.google.com/detail/xmade-twitter-video-downl/bgopfpaklpnjmjbngflljdnjnblhnbjm'
const streamlyricImg = withBase('/images/projects/streamlyric.jpg')
const streamlyricStoreUrl = 'https://chromewebstore.google.com/detail/streamlyric-youtube-music/faagghkdpemmnbidgnooigolgkmbkkna'
const bingImg = withBase('/images/bing-wallpaper/cover.jpg')

// 首页头条轮播:每 5 秒切换,图与下方文字同步;悬停暂停,圆点和箭头可手动切
let hcStop = null
onMounted(() => {
  const root = document.querySelector('[data-carousel]')
  if (!root) return
  const slides = [...root.querySelectorAll('.hc-slide')]
  const panels = [...root.querySelectorAll('.hc-panel')]
  const dots = [...root.querySelectorAll('.hc-dot')]
  if (slides.length < 2) return
  let cur = 0
  let timer = null
  const show = (n) => {
    cur = (n + slides.length) % slides.length
    slides.forEach((el, i) => el.classList.toggle('is-active', i === cur))
    panels.forEach((el, i) => el.classList.toggle('is-active', i === cur))
    dots.forEach((el, i) => el.classList.toggle('is-active', i === cur))
  }
  const play = () => { stop(); timer = setInterval(() => show(cur + 1), 5000) }
  const stop = () => { if (timer) { clearInterval(timer); timer = null } }
  dots.forEach((d, i) => d.addEventListener('click', () => { show(i); play() }))
  root.querySelector('.hc-prev')?.addEventListener('click', () => { show(cur - 1); play() })
  root.querySelector('.hc-next')?.addEventListener('click', () => { show(cur + 1); play() })
  root.addEventListener('mouseenter', stop)
  root.addEventListener('mouseleave', play)
  play()
  hcStop = stop
})
onUnmounted(() => { if (hcStop) hcStop() })

</script>

<!-- Latest 板块由构建脚本按当次部署目标自动生成。技能卡链到 /skills/，相对路径兼容 GitHub Pages 与 Cloudflare Pages。-->
<div class="home-page">
  <section class="home-section home-latest">
<!-- LATEST-START:以下由 scripts/gen-seo.mjs 构建时自动生成,勿手工改 -->
    <div class="home-head">
      <h1>最新文章</h1>
      <nav class="home-topics" aria-label="文章栏目"><a class="home-topic" href="/archive?category=AI">AI<span>84</span></a><a class="home-topic" href="/indicators/institutional-indicators">指标<span>2</span></a><a class="home-topic" href="/investment/">投资<span>33</span></a><a class="home-topic" href="/thinking/">思考<span>7</span></a><a class="home-topic is-all" href="/archive">全部 126 篇 →</a></nav>
    </div>
    <div class="article-list latest-grid">
    <div class="home-carousel" data-carousel>
      <div class="hc-stage">
        <a class="hc-slide is-active" href="/investment/saas-ai-budget-shift"><img class="hc-img" src="/images/2026-12-03-saas-ai-budget-shift-cover-photo.jpg" alt="SaaS 提价 8% 到 12%，企业把预算转向了 AI" loading="eager" fetchpriority="high" decoding="async" /></a>
        <a class="hc-slide" href="/ai/trends/unitree-robot-fight"><img class="hc-img" src="/images/2026-12-03-unitree-robot-fight-cover-photo.jpg" alt="机器人格斗不用人操控了，王兴兴：某种意义上人打不过机器人" loading="lazy" decoding="async" /></a>
        <a class="hc-slide" href="/investment/jd-waimai-500yi"><img class="hc-img" src="/images/jd-waimai-500yi/cover.jpg" alt="京东烧掉500亿后还是打不赢美团阿里" loading="lazy" decoding="async" /></a>
        <button class="hc-arrow hc-prev" type="button" aria-label="上一篇">‹</button>
        <button class="hc-arrow hc-next" type="button" aria-label="下一篇">›</button>
        <div class="hc-dots"><button class="hc-dot is-active" type="button" aria-label="第 1 篇"></button><button class="hc-dot" type="button" aria-label="第 2 篇"></button><button class="hc-dot" type="button" aria-label="第 3 篇"></button></div>
      </div>
      <div class="hc-panels">
        <a class="hc-panel is-active" href="/investment/saas-ai-budget-shift">
          <span class="article-card-meta"><span class="article-card-cat">投资</span><time datetime="2026-12-03">2026.12.03</time></span>
          <strong>SaaS 提价 8% 到 12%，企业把预算转向了 AI</strong><small>SaaS 厂商续签提价 8% 到 12%，企业实际支付的软件账单中位数却下降 0.4%。与此同时，Anthropic 每家付费企业月支出增长 667%。涨价的钱没有整齐地流进 AI，裁员省下的钱也没有证据表明转成了算力——企业只是在换一种方式为软件付费。</small>
        </a>
        <a class="hc-panel" href="/ai/trends/unitree-robot-fight">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-03">2026.12.03</time></span>
          <strong>机器人格斗不用人操控了，王兴兴：某种意义上人打不过机器人</strong><small>宇树 G1 已能端到端自主格斗，王兴兴说某种意义上人已经打不过机器人了。但从擂台到客厅，机器人还要过六道关：看懂世界、掌握物体、身体协调、陌生环境泛化、可靠性与成本。</small>
        </a>
        <a class="hc-panel" href="/investment/jd-waimai-500yi">
          <span class="article-card-meta"><span class="article-card-cat">投资</span><time datetime="2026-12-02">2026.12.02</time></span>
          <strong>京东烧掉500亿后还是打不赢美团阿里</strong><small>京东烧掉约500亿，只换来630万单日均订单、约4.95%的份额。补贴能买来2500万单的峰值，却买不到留存。外卖真正的护城河不是骑手数量，而是订单密度。</small>
        </a>
      </div>
    </div>
      <a class="article-card" href="/ai/trends/claude-code-verification">
        <img class="article-card-thumb" src="/images/claude-code-verification/cover.jpg" alt="Claude Code 靠验证，让上百 Agent 并行干活" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-02">2026.12.02</time></span><strong>Claude Code 靠验证，让上百 Agent 并行干活</strong></div>
      </a>
      <a class="article-card" href="/investment/buffett-munger-legendary-life">
        <img class="article-card-thumb" src="/images/buffett-munger-legendary-life/cover.jpg" alt="巴芒的传奇人生" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">投资</span><time datetime="2026-12-02">2026.12.02</time></span><strong>巴芒的传奇人生</strong></div>
      </a>
      <a class="article-card" href="/ai/trends/claude-search-surge">
        <img class="article-card-thumb" src="/images/claude-search-surge/fig01_gt_compare.png" alt="Claude 搜索热度是 OpenAI 的 13 倍？开发者为什么都在用 Claude" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-10-16">2026.10.16</time></span><strong>Claude 搜索热度是 OpenAI 的 13 倍？开发者为什么都在用 Claude</strong></div>
      </a>
      <a class="article-card" href="/ai/trends/claude-prevent-ban-guide">
        <img class="article-card-thumb" src="/images/claude-prevent-ban-guide/cover.jpg" alt="Claude预防封号保姆级教程" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-10-29">2026.10.29</time></span><strong>Claude预防封号保姆级教程</strong></div>
      </a>
    </div>
    <ul class="latest-rows">
      <li><a href="/ai/trends/cloudflare-search-for-agents"><span class="latest-row-head"><span class="latest-row-title">Cloudflare：一个开关，让 AI 智能体搜索你的网站</span><span class="latest-row-date">· <time datetime="2026-12-02">2026.12.02</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-01-cloudflare-search-for-agents-cover-scrapbook.jpg" alt="Cloudflare：一个开关，让 AI 智能体搜索你的网站" loading="lazy" decoding="async" /><span class="latest-row-desc">Cloudflare 推出 Search for Agents：后台开一个开关，就自动给全站建索引、生成智能体可发现的搜索 API，还原生支持 HTTP QUERY。</span></span></a></li>
      <li><a href="/ai/trends/anthropic-lattice-bitcoin"><span class="latest-row-head"><span class="latest-row-title">Anthropic发布了格密码的论文，可以破解加密货币吗？</span><span class="latest-row-date">· <time datetime="2026-12-01">2026.12.01</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/anthropic-lattice-bitcoin/cover.jpg" alt="Anthropic发布了格密码的论文，可以破解加密货币吗？" loading="lazy" decoding="async" /><span class="latest-row-desc">Anthropic 的格密码论文没有破解比特币，也没有改变比特币的量子威胁时间表。但破 secp256k1 的门槛已经降到 50 万个量子比特以下，AI 也开始参与密码分析了。</span></span></a></li>
      <li><a href="/radar/issues/2026-W49"><span class="latest-row-head"><span class="latest-row-title">雷达 2026-W49：8 个真实产品功能缺口与 MVP 创意</span><span class="latest-row-date">· <time datetime="2026-12-01">2026.12.01</time></span></span><span class="latest-row-body"><span class="latest-row-thumb article-card-placeholder"></span><span class="latest-row-desc">2026-W49 产品缺口周报（覆盖 桌面端 / iOS / 浏览器插件 / Web / Android）：本周（2026-W49）从 223 条公开社区与商店信号中筛选出 8 个高确定性产品缺口：头部工具停服迁移（Arc 12 月下线）、多平台 AI 对话割裂、重型笔记软件移动端臃肿，以及 Google…</span></span></a></li>
      <li><a href="/ai/trends/chatgpt-4th-anniversary"><span class="latest-row-head"><span class="latest-row-title">ChatGPT四周年：AI已经改变了世界，AGI还要等多久？</span><span class="latest-row-date">· <time datetime="2026-12-01">2026.12.01</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-01-chatgpt-4th-anniversary-cover-photo-16x9.jpg" alt="ChatGPT四周年：AI已经改变了世界，AGI还要等多久？" loading="lazy" decoding="async" /><span class="latest-row-desc">ChatGPT 发布四周年：从一个聊天窗口到 12 亿周活用户、持续工作的数字员工。AGI 还要等多久？先看四年里真正改变了什么。</span></span></a></li>
      <li><a href="/ai/trends/anthropic-lattice-crypto"><span class="latest-row-head"><span class="latest-row-title">Anthropic发现格密码新算法，现有加密安全吗？</span><span class="latest-row-date">· <time datetime="2026-12-01">2026.12.01</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-01-anthropic-lattice-crypto-cover-photo-16x9.jpg" alt="Anthropic发现格密码新算法，现有加密安全吗？" loading="lazy" decoding="async" /><span class="latest-row-desc">Anthropic 公布四篇格密码论文，AI 参与发现新算法并完成 Lean 4 形式化证明。RSA 没被破解，ML-KEM 与 ML-DSA 也未被实际攻破，但 2^1000 次量子操作的门槛之外，密码学的长期安全边界需要重新评估。</span></span></a></li>
      <li><a href="/ai/trends/wilkinson-software-starving"><span class="latest-row-head"><span class="latest-row-title">Wilkinson：软件吃掉了世界，如今它自己正在饿死</span><span class="latest-row-date">· <time datetime="2026-12-01">2026.12.01</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/wilkinson-software-starving/cover.jpg" alt="Wilkinson：软件吃掉了世界，如今它自己正在饿死" loading="lazy" decoding="async" /><span class="latest-row-desc">Andrew Wilkinson：软件不会消失，死的是利润、护城河和做软件的人的财富。Stack Overflow 提问跌 99%，Chegg 市值跌 99%，一个人用 Claude 十天克隆了 Adobe 七款应用。</span></span></a></li>
    </ul>
    <!-- LATEST-END -->
  </section>

  <section class="home-section">
    <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;">
      <h2>技能商店</h2>
      <a href="skills/" style="font-size:14px;color:#1d9bf0;white-space:nowrap;">进入技能商店 →</a>
    </div>
    <SkillShowcase />
  </section>

  <section class="home-section" id="projects">
    <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;">
      <h2>项目</h2>
      <a href="projects/" style="font-size:14px;color:#1d9bf0;white-space:nowrap;">查看全部项目 →</a>
    </div>
    <div class="project-list project-list-home">
      <article class="project-tile">
        <a class="skill-thumb" :href="storeUrl" target="_blank" rel="noopener">
          <img :src="xmadeImg" alt="XMade：一键下载 X 上的推文、视频和长文" width="800" height="450" loading="lazy" decoding="async" />
        </a>
        <h3><a :href="storeUrl" target="_blank" rel="noopener">XMade</a></h3>
        <p class="skill-pitch">Chrome 扩展：一键下载 X 上的推文、视频和长文，整理好直接推送到微信公众号草稿。我自己每天在用的工具。</p>
        <div class="skill-foot">
          <span class="skill-chip">Chrome 扩展</span>
          <div class="skill-controls">
            <a class="skill-zip" :href="storeUrl" target="_blank" rel="noopener">去 Chrome 应用店安装 →</a>
          </div>
        </div>
      </article>
      <article class="project-tile">
        <a class="skill-thumb" :href="streamlyricStoreUrl" target="_blank" rel="noopener">
          <img :src="streamlyricImg" alt="StreamLyric：给 YouTube Music 加上同步歌词" width="800" height="450" loading="lazy" decoding="async" />
        </a>
        <h3><a :href="streamlyricStoreUrl" target="_blank" rel="noopener">StreamLyric</a></h3>
        <p class="skill-pitch">Chrome 扩展：给 YouTube Music 加上同步歌词，字体、颜色、布局都能调，调好了一键推到 OBS，直播、录屏都能用。</p>
        <div class="skill-foot">
          <span class="skill-chip">Chrome 扩展</span>
          <div class="skill-controls">
            <a class="skill-zip" :href="streamlyricStoreUrl" target="_blank" rel="noopener">去 Chrome 应用店安装 →</a>
          </div>
        </div>
      </article>
      <article class="project-tile">
        <a class="skill-thumb" href="https://fairzy.github.io/bingwallpaper-for-mac/" target="_blank" rel="noopener">
          <img :src="bingImg" alt="必应每日壁纸 for Mac：每天自动把必应每日图片设成桌面" width="800" height="450" loading="lazy" decoding="async" />
        </a>
        <h3><a href="https://fairzy.github.io/bingwallpaper-for-mac/" target="_blank" rel="noopener">必应每日壁纸 for Mac</a></h3>
        <p class="skill-pitch">开源应用：用 REA 逆向 Windows 官方必应壁纸的行为，在 macOS 上用 Swift 原生复刻。只占菜单栏，每天自动换上必应每日图片，MIT 开源，免费。</p>
        <div class="skill-foot">
          <span class="skill-chip">macOS 应用 · 开源</span>
          <div class="skill-controls">
            <a class="skill-zip" href="/ai/products/bing-wallpaper-for-mac">看介绍 →</a>
            <a class="skill-zip" href="https://github.com/fairzy/bingwallpaper-for-mac" target="_blank" rel="noopener">GitHub →</a>
          </div>
        </div>
      </article>
    </div>
  </section>

</div>

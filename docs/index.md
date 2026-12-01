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
      <nav class="home-topics" aria-label="文章栏目"><a class="home-topic" href="/archive?category=AI">AI<span>82</span></a><a class="home-topic" href="/indicators/institutional-indicators">指标<span>2</span></a><a class="home-topic" href="/investment/">投资<span>30</span></a><a class="home-topic" href="/thinking/">思考<span>7</span></a><a class="home-topic is-all" href="/archive">全部 121 篇 →</a></nav>
    </div>
    <div class="article-list latest-grid">
    <div class="home-carousel" data-carousel>
      <div class="hc-stage">
        <a class="hc-slide is-active" href="/ai/trends/cloudflare-search-for-agents"><img class="hc-img" src="/images/2026-12-01-cloudflare-search-for-agents-cover-scrapbook.jpg" alt="Cloudflare：一个开关，让 AI 智能体搜索你的网站" loading="eager" fetchpriority="high" decoding="async" /></a>
        <a class="hc-slide" href="/ai/trends/anthropic-lattice-bitcoin"><img class="hc-img" src="/images/anthropic-lattice-bitcoin/cover.jpg" alt="Anthropic发布了格密码的论文，可以破解加密货币吗？" loading="lazy" decoding="async" /></a>
        <a class="hc-slide" href="/radar/issues/2026-W49"><div class="hc-img article-card-placeholder"></div></a>
        <button class="hc-arrow hc-prev" type="button" aria-label="上一篇">‹</button>
        <button class="hc-arrow hc-next" type="button" aria-label="下一篇">›</button>
        <div class="hc-dots"><button class="hc-dot is-active" type="button" aria-label="第 1 篇"></button><button class="hc-dot" type="button" aria-label="第 2 篇"></button><button class="hc-dot" type="button" aria-label="第 3 篇"></button></div>
      </div>
      <div class="hc-panels">
        <a class="hc-panel is-active" href="/ai/trends/cloudflare-search-for-agents">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-02">2026.12.02</time></span>
          <strong>Cloudflare：一个开关，让 AI 智能体搜索你的网站</strong><small>Cloudflare 推出 Search for Agents：后台开一个开关，就自动给全站建索引、生成智能体可发现的搜索 API，还原生支持 HTTP QUERY。</small>
        </a>
        <a class="hc-panel" href="/ai/trends/anthropic-lattice-bitcoin">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-01">2026.12.01</time></span>
          <strong>Anthropic发布了格密码的论文，可以破解加密货币吗？</strong><small>Anthropic 的格密码论文没有破解比特币，也没有改变比特币的量子威胁时间表。但破 secp256k1 的门槛已经降到 50 万个量子比特以下，AI 也开始参与密码分析了。</small>
        </a>
        <a class="hc-panel" href="/radar/issues/2026-W49">
          <span class="article-card-meta"><span class="article-card-cat">雷达</span><time datetime="2026-12-01">2026.12.01</time></span>
          <strong>雷达 2026-W49：8 个真实产品功能缺口与 MVP 创意</strong><small>2026-W49 产品缺口周报（覆盖 桌面端 / iOS / 浏览器插件 / Web / Android）：本周（2026-W49）从 223 条公开社区与商店信号中筛选出 8 个高确定性产品缺口：头部工具停服迁移（Arc 12 月下线）、多平台 AI 对话割裂、重型笔记软件移动端臃肿，以及 Google…</small>
        </a>
      </div>
    </div>
      <a class="article-card" href="/ai/trends/chatgpt-4th-anniversary">
        <img class="article-card-thumb" src="/images/2026-12-01-chatgpt-4th-anniversary-cover-photo-16x9.jpg" alt="ChatGPT四周年：AI已经改变了世界，AGI还要等多久？" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-01">2026.12.01</time></span><strong>ChatGPT四周年：AI已经改变了世界，AGI还要等多久？</strong></div>
      </a>
      <a class="article-card" href="/ai/trends/anthropic-lattice-crypto">
        <img class="article-card-thumb" src="/images/2026-12-01-anthropic-lattice-crypto-cover-photo-16x9.jpg" alt="Anthropic发现格密码新算法，现有加密安全吗？" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-01">2026.12.01</time></span><strong>Anthropic发现格密码新算法，现有加密安全吗？</strong></div>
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
      <li><a href="/ai/trends/wilkinson-software-starving"><span class="latest-row-head"><span class="latest-row-title">Wilkinson：软件吃掉了世界，如今它自己正在饿死</span><span class="latest-row-date">· <time datetime="2026-12-01">2026.12.01</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/wilkinson-software-starving/cover.jpg" alt="Wilkinson：软件吃掉了世界，如今它自己正在饿死" loading="lazy" decoding="async" /><span class="latest-row-desc">Andrew Wilkinson：软件不会消失，死的是利润、护城河和做软件的人的财富。Stack Overflow 提问跌 99%，Chegg 市值跌 99%，一个人用 Claude 十天克隆了 Adobe 七款应用。</span></span></a></li>
      <li><a href="/investment/hong-kong-restaurants"><span class="latest-row-head"><span class="latest-row-title">香港食肆总收益还在涨，老字号酒楼却一家接一家关门</span><span class="latest-row-date">· <time datetime="2026-12-01">2026.12.01</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/hong-kong-restaurants/cover.jpg" alt="香港食肆总收益还在涨，老字号酒楼却一家接一家关门" loading="lazy" decoding="async" /><span class="latest-row-desc">2026年第三季度，香港食肆总收益274.89亿港元，同比增长3.1%。但粤式酒楼七年少了290间，非中式餐馆收益却增长10.9%。增长与关门，发生在同一张桌子上。</span></span></a></li>
      <li><a href="/ai/trends/tuanle-addictive-storytelling"><span class="latest-row-head"><span class="latest-row-title">让人停不下来的视频，背后是五步心理套路</span><span class="latest-row-date">· <time datetime="2026-12-01">2026.12.01</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-01-tuanle-addictive-storytelling-cover-scrapbook.jpg" alt="让人停不下来的视频，背后是五步心理套路" loading="lazy" decoding="async" /><span class="latest-row-desc">Tuan Le 的爆款视频心理学：日料店从两三百播放到 180 万，只改了故事。停、留、感、收、传五步，让人停不下来、看完还想转发。</span></span></a></li>
      <li><a href="/ai/trends/addy-osmani-critical-thinking"><span class="latest-row-head"><span class="latest-row-title">Agent 干的活越多，批判性思维越不能丢</span><span class="latest-row-date">· <time datetime="2026-11-30">2026.11.30</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-11-30-addy-osmani-critical-thinking-cover-photo.jpg" alt="Agent 干的活越多，批判性思维越不能丢" loading="lazy" decoding="async" /><span class="latest-row-desc">Addy Osmani 写给重度使用 Agent 的工程师：活可以外包，判断不能——认知卸载、认知投降与验证习惯。</span></span></a></li>
      <li><a href="/ai/trends/ai-steals-google-ecommerce-business"><span class="latest-row-head"><span class="latest-row-title">AI正在抢走谷歌和电商平台的生意</span><span class="latest-row-date">· <time datetime="2026-11-30">2026.11.30</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/ai-steals-google-ecommerce-business-cover.jpg" alt="AI正在抢走谷歌和电商平台的生意" loading="lazy" decoding="async" /><span class="latest-row-desc">2026 年黑五，美国线上花了 131 亿美元，AI 渠道转化率高出 68%。但这笔钱有多少真是 AI 创造的需求？从换机、眼镜到购物入口，看 AI 到底在抢谁的生意。</span></span></a></li>
      <li><a href="/ai/trends/cybertruck-sales-halved-price-hike"><span class="latest-row-head"><span class="latest-row-title">Cybertruck销量近乎腰斩后，特斯拉又涨价了</span><span class="latest-row-date">· <time datetime="2026-11-30">2026.11.30</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/cybertruck-sales-halved-price-hike-cover.jpg" alt="Cybertruck销量近乎腰斩后，特斯拉又涨价了" loading="lazy" decoding="async" /><span class="latest-row-desc">美国销量从 2024 年 38,965 辆跌到 2025 年 20,237 辆，少了 48.1%，特斯拉却把 Cybertruck 涨到只剩 114,990 美元顶配可订。从百万预约讲起，看价格、配置和销量三条线是怎么走偏的。</span></span></a></li>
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

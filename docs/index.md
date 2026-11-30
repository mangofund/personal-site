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
      <nav class="home-topics" aria-label="文章栏目"><a class="home-topic" href="/archive?category=AI">AI<span>74</span></a><a class="home-topic" href="/investment/">投资<span>29</span></a><a class="home-topic" href="/thinking/">思考<span>7</span></a><a class="home-topic is-all" href="/archive">全部 111 篇 →</a></nav>
    </div>
    <div class="article-list latest-grid">
    <div class="home-carousel" data-carousel>
      <div class="hc-stage">
        <a class="hc-slide is-active" href="/ai/trends/cybertruck-sales-halved-price-hike"><img class="hc-img" src="/images/cybertruck-sales-halved-price-hike-cover.jpg" alt="Cybertruck销量近乎腰斩后，特斯拉又涨价了" loading="eager" fetchpriority="high" decoding="async" /></a>
        <a class="hc-slide" href="/ai/trends/uber-agent-skills-evals"><img class="hc-img" src="/images/2026-11-30-uber-agent-skills-evals-cover-photo.jpg" alt="Uber 每月如何评估 100 万次 Agent Skill 调用" loading="lazy" decoding="async" /></a>
        <a class="hc-slide" href="/ai/trends/iphone-duo-screen-crack"><img class="hc-img" src="/images/iphone-duo-screen-crack-cover.jpg" alt="苹果折叠屏直播时裂开漏液，15999元的首代产品为什么这么脆？" loading="lazy" decoding="async" /></a>
        <button class="hc-arrow hc-prev" type="button" aria-label="上一篇">‹</button>
        <button class="hc-arrow hc-next" type="button" aria-label="下一篇">›</button>
        <div class="hc-dots"><button class="hc-dot is-active" type="button" aria-label="第 1 篇"></button><button class="hc-dot" type="button" aria-label="第 2 篇"></button><button class="hc-dot" type="button" aria-label="第 3 篇"></button></div>
      </div>
      <div class="hc-panels">
        <a class="hc-panel is-active" href="/ai/trends/cybertruck-sales-halved-price-hike">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-11-30">2026.11.30</time></span>
          <strong>Cybertruck销量近乎腰斩后，特斯拉又涨价了</strong><small>美国销量从 2024 年 38,965 辆跌到 2025 年 20,237 辆，少了 48.1%，特斯拉却把 Cybertruck 涨到只剩 114,990 美元顶配可订。从百万预约讲起，看价格、配置和销量三条线是怎么走偏的。</small>
        </a>
        <a class="hc-panel" href="/ai/trends/uber-agent-skills-evals">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-11-30">2026.11.30</time></span>
          <strong>Uber 每月如何评估 100 万次 Agent Skill 调用</strong><small>Uber 的共享 Skill 市场一年内从 1 个增长到 5000 多个，Agent 每月调用 Skill 超过 100 万次。本文翻译自 Uber Engineering 的长文，讲他们如何分发、评估、压低成本并持续改进企业级 Agent Skill。</small>
        </a>
        <a class="hc-panel" href="/ai/trends/iphone-duo-screen-crack">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-11-30">2026.11.30</time></span>
          <strong>苹果折叠屏直播时裂开漏液，15999元的首代产品为什么这么脆？</strong><small>11月29日，一段韩国女主播的直播录屏冲上微博热搜第一：展开 iPhone Duo 时屏幕裂开漏液。上市仅37天，从澳大利亚到中国再到韩国，多名消费者报告了高度相似的故障。15999元的首代折叠屏，问题可能出在苹果最引以为傲的铰链上。</small>
        </a>
      </div>
    </div>
      <a class="article-card" href="/investment/lab-monkey-260k">
        <img class="article-card-thumb" src="/images/lab-monkey-260k/cover.jpg" alt="实验猴一只报价26万元" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">投资</span><time datetime="2026-11-29">2026.11.29</time></span><strong>实验猴一只报价26万元</strong></div>
      </a>
      <a class="article-card" href="/investment/deposit-50-trillion">
        <img class="article-card-thumb" src="/images/2026-11-29-deposit-50-trillion-cover-photo.jpg" alt="50 万亿存款到期，九成留在了银行？" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">投资</span><time datetime="2026-11-29">2026.11.29</time></span><strong>50 万亿存款到期，九成留在了银行？</strong></div>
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
      <li><a href="/investment/chinext-rally-1161"><span class="latest-row-head"><span class="latest-row-title">创业板一天涨11.61%，年内还跌23.7%</span><span class="latest-row-date">· <time datetime="2026-11-28">2026.11.28</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-11-28-chinext-rally-cover-photo.jpg" alt="创业板一天涨11.61%，年内还跌23.7%" loading="lazy" decoding="async" /><span class="latest-row-desc">11 月 27 日，创业板单日暴涨 11.61%，但年内仍跌 23.7%。午间国常会首次同时点名国家队与中央汇金的类平准基金，把一场超跌反弹点成了全市场井喷。本文拆解这次表述新在哪、类平准基金怎么运转，以及“抄底力度已超 924”这个说法到底站不站得住脚。</span></span></a></li>
      <li><a href="/ai/trends/gpt6-quantum-gravity"><span class="latest-row-head"><span class="latest-row-title">斯坦福学者用GPT-6花了4亿token探路量子引力</span><span class="latest-row-date">· <time datetime="2026-11-27">2026.11.27</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-11-27-gpt6-quantum-gravity-cover-shi-tu.jpg" alt="斯坦福学者用GPT-6花了4亿token探路量子引力" loading="lazy" decoding="async" /><span class="latest-row-desc">斯坦福学者 Chandrasekaran 用 GPT-6 Astra 烧掉 4 亿 token，交出一份 83 页的量子引力候选方案。账其实不贵，框架也不是大一统——它离真正的检验还隔着三道墙。</span></span></a></li>
      <li><a href="/investment/spacex-two-shares-trump-account"><span class="latest-row-head"><span class="latest-row-title">马斯克送孩子的两股SpaceX股票，到底值多少钱</span><span class="latest-row-date">· <time datetime="2026-11-27">2026.11.27</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/spacex-two-shares-trump-account/cover.jpg" alt="马斯克送孩子的两股SpaceX股票，到底值多少钱" loading="lazy" decoding="async" /><span class="latest-row-desc">马斯克给每个美国孩子两股 SpaceX 股票，名义 180 亿美元。但只有激活的特朗普账户能拿到，股票还要锁 5 年，成年取现还要缴税。</span></span></a></li>
      <li><a href="/investment/trump-shenzhen-tariffs"><span class="latest-row-head"><span class="latest-row-title">特朗普刚夸完深圳，转身就想对华加20%关税？</span><span class="latest-row-date">· <time datetime="2026-11-26">2026.11.26</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/trump-tariffs/cover.jpg" alt="特朗普刚夸完深圳，转身就想对华加20%关税？" loading="lazy" decoding="async" /><span class="latest-row-desc">特朗普刚夸完深圳干净无瑕，六天后 USTR 就对华提出最高 20% 的关税方案。20% 从哪来、手机和餐盘为什么待遇不同、40% 又在什么情况下才会用？</span></span></a></li>
      <li><a href="/investment/liang-wenfeng-deepseek-valuation"><span class="latest-row-head"><span class="latest-row-title">梁文锋身价飙升到550亿美元，持股变少但钱变多了</span><span class="latest-row-date">· <time datetime="2026-11-26">2026.11.26</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/liang-wenfeng/cover.jpg" alt="梁文锋身价飙升到550亿美元，持股变少但钱变多了" loading="lazy" decoding="async" /><span class="latest-row-desc">梁文锋持股从 81.65% 降到 67.4%，身家却从 360 亿美元涨到 550 亿美元。涨的不是他收到的钱，是投资人重新给 DeepSeek 定的价。</span></span></a></li>
      <li><a href="/investment/spacex-starmind"><span class="latest-row-head"><span class="latest-row-title">SpaceX获批部署百万颗卫星，什么样的AI生意值得搬上太空?</span><span class="latest-row-date">· <time datetime="2026-11-26">2026.11.26</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-11-26-spacex-starmind-cover-photo.jpg" alt="SpaceX获批部署百万颗卫星，什么样的AI生意值得搬上太空?" loading="lazy" decoding="async" /><span class="latest-row-desc">FCC 附条件批准 SpaceX 部署最多 100 万颗计算卫星 Starmind，美国历史上首个太空数据中心星座授权。本文从第一颗卫星的生意算起：谁愿意付钱，把一道原本可以在地面算的题送上天？</span></span></a></li>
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

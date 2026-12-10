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
const xshareExtImg = withBase('/images/projects/xshare-chrome.jpg')
const storeUrl = 'https://chromewebstore.google.com/detail/bgopfpaklpnjmjbngflljdnjnblhnbjm'
const streamlyricImg = withBase('/images/projects/streamlyric.jpg')
const streamlyricStoreUrl = 'https://chromewebstore.google.com/detail/streamlyric-youtube-music/faagghkdpemmnbidgnooigolgkmbkkna'
const xshareAppImg = withBase('/images/projects/xshare.jpg')
const xshareAppStoreUrl = 'https://apps.apple.com/us/app/id6840067168'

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
      <nav class="home-topics" aria-label="文章栏目"><a class="home-topic" href="/archive?category=AI">AI<span>92</span></a><a class="home-topic" href="/indicators/institutional-indicators">指标<span>2</span></a><a class="home-topic" href="/investment/">投资<span>36</span></a><a class="home-topic" href="/thinking/">思考<span>8</span></a><a class="home-topic is-all" href="/archive">全部 138 篇 →</a></nav>
    </div>
    <div class="article-list latest-grid">
    <div class="home-carousel" data-carousel>
      <div class="hc-stage">
        <a class="hc-slide is-active" href="/investment/us-stocks/tencent-music-maus-vs-profits"><img class="hc-img" src="/images/2026-12-10-tencent-music-cover-shitu.jpg" alt="腾讯音乐两年流失6400万月活，为什么用户越来越少，利润却越来越高？" loading="eager" fetchpriority="high" decoding="async" /></a>
        <a class="hc-slide" href="/investment/us-stocks/2027-top10-portfolio"><img class="hc-img" src="/images/2026-12-10-us-stocks-2027-top10-cover-shitu.jpg" alt="2027 年只买 10 只美股，我把 84% 的仓位押在 AI 产业链上，剩下 16% 留给金融和医疗" loading="lazy" decoding="async" /></a>
        <a class="hc-slide" href="/investment/us-stocks/tesla-spacex-merger"><img class="hc-img" src="/images/tesla-spacex-merger/cover.jpg" alt="史上最大合并谈崩了，特斯拉一天跌超10%" loading="lazy" decoding="async" /></a>
        <button class="hc-arrow hc-prev" type="button" aria-label="上一篇">‹</button>
        <button class="hc-arrow hc-next" type="button" aria-label="下一篇">›</button>
        <div class="hc-dots"><button class="hc-dot is-active" type="button" aria-label="第 1 篇"></button><button class="hc-dot" type="button" aria-label="第 2 篇"></button><button class="hc-dot" type="button" aria-label="第 3 篇"></button></div>
      </div>
      <div class="hc-panels">
        <a class="hc-panel is-active" href="/investment/us-stocks/tencent-music-maus-vs-profits">
          <span class="article-card-meta"><span class="article-card-cat">投资</span><time datetime="2026-12-10">2026.12.10</time></span>
          <strong>腾讯音乐两年流失6400万月活，为什么用户越来越少，利润却越来越高？</strong><small>腾讯音乐两年流失约6400万月活，利润却增长25%：存量用户变成更贵的会员，音乐发现的入口正在从音乐App移向短视频。</small>
        </a>
        <a class="hc-panel" href="/investment/us-stocks/2027-top10-portfolio">
          <span class="article-card-meta"><span class="article-card-cat">投资</span><time datetime="2026-12-10">2026.12.10</time></span>
          <strong>2027 年只买 10 只美股，我把 84% 的仓位押在 AI 产业链上，剩下 16% 留给金融和医疗</strong><small>摩根大通 2026 年 11 月的展望说 AI 投资从建设期转向推广应用，我按这个判断把 10 只美股配成 84% 的 AI 产业链与 16% 的金融医疗，再用三层估值筛子挑能把技术变成收入和现金流的公司。</small>
        </a>
        <a class="hc-panel" href="/investment/us-stocks/tesla-spacex-merger">
          <span class="article-card-meta"><span class="article-card-cat">投资</span><time datetime="2026-12-08">2026.12.08</time></span>
          <strong>史上最大合并谈崩了，特斯拉一天跌超10%</strong><small>12月7日，特斯拉与 SpaceX 终止合并谈判，特斯拉一天跌 10.36%，市值蒸发约 1680 亿美元。谈崩的核心是估值：没了 SpaceX 这张牌，特斯拉必须独立证明，自己值不值得 400 倍以上的市盈率。</small>
        </a>
      </div>
    </div>
      <a class="article-card" href="/ai/trends/dan-koe-lifestyle-business">
        <img class="article-card-thumb" src="/images/2026-12-08-dan-koe-lifestyle-business-cover-shitu.jpg" alt="Dan Koe：如何把你的兴趣变成一门能赚钱的生活方式生意" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-08">2026.12.08</time></span><strong>Dan Koe：如何把你的兴趣变成一门能赚钱的生活方式生意</strong></div>
      </a>
      <a class="article-card" href="/ai/trends/tesla-one-system">
        <img class="article-card-thumb" src="/images/2026-12-07-tesla-one-system-cover.jpg" alt="特斯拉到底在造什么？" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-07">2026.12.07</time></span><strong>特斯拉到底在造什么？</strong></div>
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
      <li><a href="/thinking/society/liang-jiecai"><span class="latest-row-head"><span class="latest-row-title">梁杰才死了，亚裔为何屡受攻击？12岁黑人小孩该如何承担责任？</span><span class="latest-row-date">· <time datetime="2026-12-06">2026.12.06</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/liang-jiecai/cover-photo.jpg" alt="梁杰才死了，亚裔为何屡受攻击？12岁黑人小孩该如何承担责任？" loading="lazy" decoding="async" /><span class="latest-row-desc">12月4日，42岁的梁杰才死在布鲁克林地铁袭击9天后。一个人的生命，不应该因为施暴者只有12岁就被打折。</span></span></a></li>
      <li><a href="/ai/trends/f5-zenity-acquisition"><span class="latest-row-head"><span class="latest-row-title">F5拟以7亿美元收购Zenity，Agent安全值多少钱？</span><span class="latest-row-date">· <time datetime="2026-12-06">2026.12.06</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-06-f5-zenity-acquisition-cover-photo.jpg" alt="F5拟以7亿美元收购Zenity，Agent安全值多少钱？" loading="lazy" decoding="async" /><span class="latest-row-desc">2026年12月3日，F5宣布拟以约7亿美元收购Agent安全公司Zenity，算上留任股权整体价值可能超过9亿美元，而Zenity在2027财年预计只贡献约2000万美元收入。</span></span></a></li>
      <li><a href="/ai/trends/minimax-m4"><span class="latest-row-head"><span class="latest-row-title">MiniMax M4登顶开源榜首，前端追上Opus 5.5</span><span class="latest-row-date">· <time datetime="2026-12-05">2026.12.05</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/minimax-m4/cover.jpg" alt="MiniMax M4登顶开源榜首，前端追上Opus 5.5" loading="lazy" decoding="async" /><span class="latest-row-desc">MiniMax 12月3日发布 M4：2.74万亿参数、每 Token 只激活 660亿，30 项评测拿下 27 项开源第一。看点不在参数，在把有限算力用足：MSA2、MFlashKV、异构芯片与 MOPD 是一套系统工程。</span></span></a></li>
      <li><a href="/ai/trends/praneeta-uniquehuman-retention"><span class="latest-row-head"><span class="latest-row-title">我是如何打造一款留存比 TikTok 还高的消费级健康产品的</span><span class="latest-row-date">· <time datetime="2026-12-04">2026.12.04</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-04-praneeta-uniquehuman-retention-cover-photo.jpg" alt="我是如何打造一款留存比 TikTok 还高的消费级健康产品的" loading="lazy" decoding="async" /><span class="latest-row-desc">前 Apple Watch 产品经理打造的慢性病 AI 健康 Agent UniqueHuman，30 日留存 36% 超过 TikTok 的 32%，88% 用户接入 Apple Health，获客成本约 2 美元。</span></span></a></li>
      <li><a href="/ai/trends/congress-hearings-musk"><span class="latest-row-head"><span class="latest-row-title">历史上哪些名人都去过美国国会喝茶？下一个会是马斯克吗？</span><span class="latest-row-date">· <time datetime="2026-12-04">2026.12.04</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-04-congress-hearings-musk-cover-photo.jpg" alt="历史上哪些名人都去过美国国会喝茶？下一个会是马斯克吗？" loading="lazy" decoding="async" /><span class="latest-row-desc">2026年12月3日黄仁勋在参议院银行委员会坐了三个多小时，第二天马斯克就在X上放话，真轮到他会让场面变得特别精彩，而从1998年盖茨到今天，听证席上换了一批又一批科技巨头，下一个很可能轮到马斯克。</span></span></a></li>
      <li><a href="/ai/trends/bitcoin-quantum-crash"><span class="latest-row-head"><span class="latest-row-title">NSA说没有直接威胁，比特币一天却跌了14%</span><span class="latest-row-date">· <time datetime="2026-12-04">2026.12.04</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-04-bitcoin-quantum-crash-cover-photo.jpg" alt="NSA说没有直接威胁，比特币一天却跌了14%" loading="lazy" decoding="async" /><span class="latest-row-desc">比特币一天盘中最大跌幅约14%，密码却没有被破解。投资者卖出，是在为一个还没到来的风险提前定价。NSA的声明、Anthropic的格密码论文、沉睡17年的巨鲸转账，三条消息拼在一起；按 NIST 和 NCSC 的时间表，2030年到2031年就是迁移的最后期限。</span></span></a></li>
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
    <div class="project-list">
      <article class="project-tile">
        <a class="skill-thumb" :href="storeUrl" target="_blank" rel="noopener">
          <img :src="xshareExtImg" alt="XShare：一键把 X 推文变成分享海报卡片" width="800" height="450" loading="lazy" decoding="async" />
        </a>
        <h3><a :href="storeUrl" target="_blank" rel="noopener">XShare（Chrome 扩展）</a></h3>
        <p class="skill-pitch">Chrome 扩展：一键把 X 推文变成分享海报卡片，长文、原图、高清视频都能存，整理好直接推送到微信公众号草稿。我自己每天在用的工具。</p>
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
        <a class="skill-thumb" :href="xshareAppStoreUrl" target="_blank" rel="noopener">
          <img :src="xshareAppImg" alt="XShare：把 X 帖子与长文排版成高清分享长图" width="800" height="450" loading="lazy" decoding="async" />
        </a>
        <h3><a :href="xshareAppStoreUrl" target="_blank" rel="noopener">XShare（iOS 应用）</a></h3>
        <p class="skill-pitch">iOS 应用：把公开的 X 帖子与长文排版成高清分享长图。复制链接自动解析，3× 高清导出，无需注册、无广告。免费，可选 Pro 订阅。</p>
        <div class="skill-foot">
          <span class="skill-chip">iOS 应用 · 免费 + Pro</span>
          <div class="skill-controls">
            <a class="skill-zip" :href="xshareAppStoreUrl" target="_blank" rel="noopener">去 App Store 下载 →</a>
          </div>
        </div>
      </article>
    </div>
  </section>

</div>

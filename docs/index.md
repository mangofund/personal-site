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
      <nav class="home-topics" aria-label="文章栏目"><a class="home-topic" href="/archive?category=AI">AI<span>95</span></a><a class="home-topic" href="/indicators/institutional-indicators">指标<span>2</span></a><a class="home-topic" href="/investment/">投资<span>42</span></a><a class="home-topic" href="/thinking/">思考<span>8</span></a><a class="home-topic is-all" href="/archive">全部 147 篇 →</a></nav>
    </div>
    <div class="article-list latest-grid">
    <div class="home-carousel" data-carousel>
      <div class="hc-stage">
        <a class="hc-slide is-active" href="/investment/us-stocks/kobeissi-top1pct-investors"><img class="hc-img" src="/images/kobeissi-top1pct-investors/cover.jpg" alt="如何像前1%的投资者那样思考：10年经验，15分钟讲完" loading="eager" fetchpriority="high" decoding="async" /></a>
        <a class="hc-slide" href="/ai/trends/smart-driving-subscription"><img class="hc-img" src="/images/2026-12-14-zhijia-shoufei-cover-photo.jpg" alt="智能辅助驾驶收费为什么这么难？" loading="lazy" decoding="async" /></a>
        <a class="hc-slide" href="/investment/us-stocks/nvidia-vera-rubin-lease"><img class="hc-img" src="/images/2026-12-11-nvidia-vera-rubin-lease-cover-shitu.jpg" alt="黄仁勋改变英伟达卖芯片的方式：Vera Rubin 只租不卖，AI 算力生意要变天了" loading="lazy" decoding="async" /></a>
        <button class="hc-arrow hc-prev" type="button" aria-label="上一篇">‹</button>
        <button class="hc-arrow hc-next" type="button" aria-label="下一篇">›</button>
        <div class="hc-dots"><button class="hc-dot is-active" type="button" aria-label="第 1 篇"></button><button class="hc-dot" type="button" aria-label="第 2 篇"></button><button class="hc-dot" type="button" aria-label="第 3 篇"></button></div>
      </div>
      <div class="hc-panels">
        <a class="hc-panel is-active" href="/investment/us-stocks/kobeissi-top1pct-investors">
          <span class="article-card-meta"><span class="article-card-cat">投资</span><time datetime="2026-12-14">2026.12.14</time></span>
          <strong>如何像前1%的投资者那样思考：10年经验，15分钟讲完</strong><small>近90%的主动基金15年没跑赢标普500。Kobeissi Letter 用10年经验拆解前1%投资者的框架：交易预期、盯债券市场、用概率和风险收益比管理仓位。</small>
        </a>
        <a class="hc-panel" href="/ai/trends/smart-driving-subscription">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-14">2026.12.14</time></span>
          <strong>智能辅助驾驶收费为什么这么难？</strong><small>小鹏宣布2027年二季度起图灵AI智驾向全球新购车用户收费订阅；蔚来约4万辆二手车中常态付费用户约8000人，渗透率接近20%。智驾收费难在价值未形成付费依赖、L2责任未随收费转移。</small>
        </a>
        <a class="hc-panel" href="/investment/us-stocks/nvidia-vera-rubin-lease">
          <span class="article-card-meta"><span class="article-card-cat">投资</span><time datetime="2026-12-11">2026.12.11</time></span>
          <strong>黄仁勋改变英伟达卖芯片的方式：Vera Rubin 只租不卖，AI 算力生意要变天了</strong><small>12月10日，黄仁勋向国会提交声明：从 Vera Rubin 开始，英伟达向区域云服务商只租不卖，保留设备所有权。过去卖的是芯片，现在要掌握芯片背后的使用权。</small>
        </a>
      </div>
    </div>
      <a class="article-card" href="/ai/trends/qwen4-lookatmyquant">
        <img class="article-card-thumb" src="/images/qwen4-lookatmyquant/cover.jpg" alt="变天？350亿参数大模型，只需要3.5GB内存？本地AI大模型门槛正在极速降低！" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-11">2026.12.11</time></span><strong>变天？350亿参数大模型，只需要3.5GB内存？本地AI大模型门槛正在极速降低！</strong></div>
      </a>
      <a class="article-card" href="/investment/ai-debt-crisis">
        <img class="article-card-thumb" src="/images/2026-12-10-ai-debt-crisis-cover-scrapbook.jpg" alt="马斯克警告：AI 行业将迎来第一场大型债务危机" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">投资</span><time datetime="2026-12-10">2026.12.10</time></span><strong>马斯克警告：AI 行业将迎来第一场大型债务危机</strong></div>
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
      <li><a href="/ai/trends/open-weight-ai-blocked"><span class="latest-row-head"><span class="latest-row-title">如果开放权重 AI 被封锁：普通人还能拥有自己的 AI 吗？</span><span class="latest-row-date">· <time datetime="2026-12-10">2026.12.10</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-10-open-weight-ai-cover-shitu.jpg" alt="如果开放权重 AI 被封锁：普通人还能拥有自己的 AI 吗？" loading="lazy" decoding="async" /><span class="latest-row-desc">传闻说政府和部分前沿实验室可能收紧开放权重模型。12 月 1 日 Amazon Ergo 发布，11 月 4 日 Kimi K3.1 Pro 权重公布，开放的势头是真的，窗口也可能正在收窄，保住普通人独立获得、运行和使用 AI 的选择权才是关键。</span></span></a></li>
      <li><a href="/investment/us-stocks/how-to-master-the-game-of-money"><span class="latest-row-head"><span class="latest-row-title">如何精通金钱的游戏</span><span class="latest-row-date">· <time datetime="2026-12-10">2026.12.10</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-10-antibearthesis-cover-shitu.jpg" alt="如何精通金钱的游戏" loading="lazy" decoding="async" /><span class="latest-row-desc">@antibearthesis 发表于 X 的长文《How to master the game of money》中文翻译：富有是拥有自己的时间；从自由月数算起，讲清为什么预测市场不是工作，以及一年一天的财富日怎么做</span></span></a></li>
      <li><a href="/investment/yu-e-bao-yield-decline"><span class="latest-row-head"><span class="latest-row-title">1万块放余额宝一天只赚2毛钱，普通人的闲钱还能放在哪里？</span><span class="latest-row-date">· <time datetime="2026-12-10">2026.12.10</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-10-yu-e-bao-cover-scrapbook.jpg" alt="1万块放余额宝一天只赚2毛钱，普通人的闲钱还能放在哪里？" loading="lazy" decoding="async" /><span class="latest-row-desc">天弘余额宝7日年化跌到0.7720%，1万元一天只赚两毛钱。货币基金收益率短期内难回2%以上，闲钱先分清用途再谈收益。</span></span></a></li>
      <li><a href="/investment/us-stocks/micron-buyback"><span class="latest-row-head"><span class="latest-row-title">美光351亿美元回购额度解禁，芯片法案两年禁令到期</span><span class="latest-row-date">· <time datetime="2026-12-10">2026.12.10</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/micron-buyback/cover.jpg" alt="美光351亿美元回购额度解禁，芯片法案两年禁令到期" loading="lazy" decoding="async" /><span class="latest-row-desc">12月9日，美光芯片法案补贴附带的两年回购限制到期，351.6亿美元回购授权解禁，当天股价涨11.1%。补贴值不值，要看工厂按期建成、产能持续增加；美光是长期增长的AI公司，还是站在周期顶端的周期股，12月17日的财报能给出第一个答案。</span></span></a></li>
      <li><a href="/investment/us-stocks/tencent-music-maus-vs-profits"><span class="latest-row-head"><span class="latest-row-title">腾讯音乐两年流失6400万月活，为什么用户越来越少，利润却越来越高？</span><span class="latest-row-date">· <time datetime="2026-12-10">2026.12.10</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-10-tencent-music-cover-shitu.jpg" alt="腾讯音乐两年流失6400万月活，为什么用户越来越少，利润却越来越高？" loading="lazy" decoding="async" /><span class="latest-row-desc">腾讯音乐两年流失约6400万月活，利润却增长25%：存量用户变成更贵的会员，音乐发现的入口正在从音乐App移向短视频。</span></span></a></li>
      <li><a href="/investment/us-stocks/2027-top10-portfolio"><span class="latest-row-head"><span class="latest-row-title">2027 年只买 10 只美股，我把 84% 的仓位押在 AI 产业链上，剩下 16% 留给金融和医疗</span><span class="latest-row-date">· <time datetime="2026-12-10">2026.12.10</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-10-us-stocks-2027-top10-cover-shitu.jpg" alt="2027 年只买 10 只美股，我把 84% 的仓位押在 AI 产业链上，剩下 16% 留给金融和医疗" loading="lazy" decoding="async" /><span class="latest-row-desc">摩根大通 2026 年 11 月的展望说 AI 投资从建设期转向推广应用，我按这个判断把 10 只美股配成 84% 的 AI 产业链与 16% 的金融医疗，再用三层估值筛子挑能把技术变成收入和现金流的公司。</span></span></a></li>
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

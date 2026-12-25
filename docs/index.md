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
      <nav class="home-topics" aria-label="文章栏目"><a class="home-topic" href="/archive?category=AI">AI<span>119</span></a><a class="home-topic" href="/indicators/institutional-indicators">指标<span>2</span></a><a class="home-topic" href="/investment/">投资<span>43</span></a><a class="home-topic" href="/thinking/">思考<span>9</span></a><a class="home-topic is-all" href="/archive">全部 173 篇 →</a></nav>
    </div>
    <div class="article-list latest-grid">
    <div class="home-carousel" data-carousel>
      <div class="hc-stage">
        <a class="hc-slide is-active" href="/ai/trends/nuradu-rare-earth"><img class="hc-img" src="/images/2026-12-25-nuradu-rare-earth-cover-shitu.jpg" alt="美国不是没钱采稀土，是采一座山要先杀死一座山" loading="eager" fetchpriority="high" decoding="async" /></a>
        <a class="hc-slide" href="/ai/trends/google-70-tips-2026"><img class="hc-img" src="/images/2026-12-24-google-70-tips-2026-cover-scrapbook.jpg" alt="Google官方：2026年最实用的70条技巧和提示词" loading="lazy" decoding="async" /></a>
        <a class="hc-slide" href="/ai/trends/altman-federal-ai-regulator"><img class="hc-img" src="/images/2026-12-24-altman-federal-ai-regulator-cover-scrapbook.jpg" alt="奥特曼要求政府给AI智力设上限，人类要留控制权" loading="lazy" decoding="async" /></a>
        <button class="hc-arrow hc-prev" type="button" aria-label="上一篇">‹</button>
        <button class="hc-arrow hc-next" type="button" aria-label="下一篇">›</button>
        <div class="hc-dots"><button class="hc-dot is-active" type="button" aria-label="第 1 篇"></button><button class="hc-dot" type="button" aria-label="第 2 篇"></button><button class="hc-dot" type="button" aria-label="第 3 篇"></button></div>
      </div>
      <div class="hc-panels">
        <a class="hc-panel is-active" href="/ai/trends/nuradu-rare-earth">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-25">2026.12.25</time></span>
          <strong>美国不是没钱采稀土，是采一座山要先杀死一座山</strong><small>稀土一点都不稀有，美国、澳大利亚、越南地下都有。真正卡住全世界的是开采方式：一座山先剃光，再灌强酸把整座山溶掉，1 吨稀土换来 1,000 到 2,000 吨毒性废料。中国能占住 80% 到 90% 的精炼和中重稀土市场，靠的不是外星技术，是几十年把最脏最毒的活全扛了下来。</small>
        </a>
        <a class="hc-panel" href="/ai/trends/google-70-tips-2026">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-24">2026.12.24</time></span>
          <strong>Google官方：2026年最实用的70条技巧和提示词</strong><small>Google 把 2026 年分享过的技巧全收进一篇，一共 70 条，覆盖 Gemini、搜索 AI 模式、Ask Maps、Chrome 里的 Gemini 等产品。从做简历、订机票、理研究，到改照片、防诈骗，都给了具体做法，带提示词的条目保留英文原文，可以直接复制去用。</small>
        </a>
        <a class="hc-panel" href="/ai/trends/altman-federal-ai-regulator">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-24">2026.12.24</time></span>
          <strong>奥特曼要求政府给AI智力设上限，人类要留控制权</strong><small>2026年12月23日，萨姆·奥特曼说模型在一些重要方面已经比人类更聪明，要求美国联邦政府成立专门的AI监管机构，给最先进模型设能力上限，未来甚至限制AI相对于人类的智力水平。五项原则、双重使命、监管俘获与集体行动困境，这场竞赛正在从比技术变成比控制权。</small>
        </a>
      </div>
    </div>
      <a class="article-card" href="/ai/trends/intel-crescent-island-china-commitments">
        <img class="article-card-thumb" src="/images/intel-crescent-island-china-commitments/cover.jpg" alt="字节阿里腾讯承诺购买200多万颗英特尔芯片" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-24">2026.12.24</time></span><strong>字节阿里腾讯承诺购买200多万颗英特尔芯片</strong></div>
      </a>
      <a class="article-card" href="/ai/trends/lenny-suno-jack-brody">
        <img class="article-card-thumb" src="/images/2026-12-24-lenny-suno-jack-brody-cover-scrapbook.jpg" alt="Lenny访谈Suno产品官：AI不必只选一个窄人群" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-24">2026.12.24</time></span><strong>Lenny访谈Suno产品官：AI不必只选一个窄人群</strong></div>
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
      <li><a href="/ai/trends/sky-zhang-1m-users-agent"><span class="latest-row-head"><span class="latest-row-title">Sky Zhang：AI产品半年100万真用户，靠Agent选你</span><span class="latest-row-date">· <time datetime="2026-12-24">2026.12.24</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-24-sky-zhang-1m-users-agent-cover-shitu.jpg" alt="Sky Zhang：AI产品半年100万真用户，靠Agent选你" loading="lazy" decoding="async" /><span class="latest-row-desc">TinyFish 6月10日上线核心产品，半年用户过100万，涨了约30倍。注册用户里真正在用的超过70%，多数人是经 agent 找上门的。人没在信息流里刷到它，是 agent 干活干到一半把它选了出来。文末附一张8个维度的自查清单，可以拿去给自己的产品打分。</span></span></a></li>
      <li><a href="/ai/trends/va1ag-chinese-already-won"><span class="latest-row-head"><span class="latest-row-title">Valag：中国人已经赢了</span><span class="latest-row-date">· <time datetime="2026-12-23">2026.12.23</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-23-va1ag-chinese-already-won-cover-scrapbook.jpg" alt="Valag：中国人已经赢了" loading="lazy" decoding="async" /><span class="latest-row-desc">作者时隔七年重访中国，认为中国已经赢了，未来几个世纪难有国家能与之竞争。他从历史、差距、新机会、未来已成日常、美国梦消退和西方吃老本谈起，又谈信息不对称、赢的代价、中国制造、中国最大的对手是自己，以及中国正被模仿，最后落在乐观的复利和皇帝的信上，劝西方人亲自来看看，别重蹈覆辙。</span></span></a></li>
      <li><a href="/ai/trends/heypcb-oura-ring-open-source"><span class="latest-row-head"><span class="latest-row-title">HeyPCB把Oura戒指开源了，处理器传感器都能自己选</span><span class="latest-row-date">· <time datetime="2026-12-22">2026.12.22</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/heypcb-oura-ring-open-source/cover.jpg" alt="HeyPCB把Oura戒指开源了，处理器传感器都能自己选" loading="lazy" decoding="async" /><span class="latest-row-desc">HeyPCB照着Oura Ring 4重构了一枚智能戒指Aura，连同无线充电盒一起从电子元件到机械装配全部开源。买戒指通常只能选尺寸和颜色，这次处理器、传感器、电池都能自己选，设计可以直接在浏览器里fork、编辑。</span></span></a></li>
      <li><a href="/ai/trends/jacob-eiting-stop-selling-software"><span class="latest-row-head"><span class="latest-row-title">Jacob Eiting：别再卖软件了，2027年规则全变了</span><span class="latest-row-date">· <time datetime="2026-12-22">2026.12.22</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-22-jacob-eiting-stop-selling-software-cover-scrapbook.jpg" alt="Jacob Eiting：别再卖软件了，2027年规则全变了" loading="lazy" decoding="async" /><span class="latest-row-desc">RevenueCat CEO Jacob Eiting说，写代码的价格跌掉几个数量级后，软件本身不再带来定价权，纯软件的利润将趋近于零。他用RevenueCat的数据讲供给暴涨、每个应用分到的钱被摊薄，再借Helmer的《7 Powers》列出网络、品牌、锁定等还能守住利润的来源，最后劝大家别再卖软件。</span></span></a></li>
      <li><a href="/ai/trends/codard-ai-renaissance-make-money"><span class="latest-row-head"><span class="latest-row-title">我们正处在AI文艺复兴中间，普通人怎么从中赚钱</span><span class="latest-row-date">· <time datetime="2026-12-22">2026.12.22</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-22-codard-ai-renaissance-cover-scrapbook.jpg" alt="我们正处在AI文艺复兴中间，普通人怎么从中赚钱" loading="lazy" decoding="async" /><span class="latest-row-desc">Codard把AI比作古腾堡的印刷机：发财的不是发明机器的人，而是用它做出人们想要的东西的人。作者给出七条没有粉丝也能做的赚钱路径，从给本地商家做AI前台、召回老客户，到给小团队做AI部署培训，每条带例子、起步步骤和可复制提示词。</span></span></a></li>
      <li><a href="/investment/us-stocks/musk-spacex-trump-accounts-children"><span class="latest-row-head"><span class="latest-row-title">马斯克送出28亿美元股票，7000万美国儿童却只有13%领到了</span><span class="latest-row-date">· <time datetime="2026-12-22">2026.12.22</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-22-musk-spacex-trump-accounts-children-cover-poster.jpg" alt="马斯克送出28亿美元股票，7000万美国儿童却只有13%领到了" loading="lazy" decoding="async" /><span class="latest-row-desc">2026年12月21日，马斯克和SpaceX把约28亿美元股票放进920万个儿童账户，每户2股值308美元；但7000多万个Trump Accounts里，家长完成认领的约占13%，账户建好了、钱进去了，大多数家庭还没进来。</span></span></a></li>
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

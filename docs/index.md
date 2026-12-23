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
      <nav class="home-topics" aria-label="文章栏目"><a class="home-topic" href="/archive?category=AI">AI<span>113</span></a><a class="home-topic" href="/indicators/institutional-indicators">指标<span>2</span></a><a class="home-topic" href="/investment/">投资<span>43</span></a><a class="home-topic" href="/thinking/">思考<span>9</span></a><a class="home-topic is-all" href="/archive">全部 167 篇 →</a></nav>
    </div>
    <div class="article-list latest-grid">
    <div class="home-carousel" data-carousel>
      <div class="hc-stage">
        <a class="hc-slide is-active" href="/ai/trends/va1ag-chinese-already-won"><img class="hc-img" src="/images/2026-12-23-va1ag-chinese-already-won-cover-scrapbook.jpg" alt="Valag：中国人已经赢了" loading="eager" fetchpriority="high" decoding="async" /></a>
        <a class="hc-slide" href="/ai/trends/heypcb-oura-ring-open-source"><img class="hc-img" src="/images/heypcb-oura-ring-open-source/cover.jpg" alt="HeyPCB把Oura戒指开源了，处理器传感器都能自己选" loading="lazy" decoding="async" /></a>
        <a class="hc-slide" href="/ai/trends/jacob-eiting-stop-selling-software"><img class="hc-img" src="/images/2026-12-22-jacob-eiting-stop-selling-software-cover-scrapbook.jpg" alt="Jacob Eiting：别再卖软件了，2027年规则全变了" loading="lazy" decoding="async" /></a>
        <button class="hc-arrow hc-prev" type="button" aria-label="上一篇">‹</button>
        <button class="hc-arrow hc-next" type="button" aria-label="下一篇">›</button>
        <div class="hc-dots"><button class="hc-dot is-active" type="button" aria-label="第 1 篇"></button><button class="hc-dot" type="button" aria-label="第 2 篇"></button><button class="hc-dot" type="button" aria-label="第 3 篇"></button></div>
      </div>
      <div class="hc-panels">
        <a class="hc-panel is-active" href="/ai/trends/va1ag-chinese-already-won">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-23">2026.12.23</time></span>
          <strong>Valag：中国人已经赢了</strong><small>作者时隔七年重访中国，认为中国已经赢了，未来几个世纪难有国家能与之竞争。他从历史、差距、新机会、未来已成日常、美国梦消退和西方吃老本谈起，又谈信息不对称、赢的代价、中国制造、中国最大的对手是自己，以及中国正被模仿，最后落在乐观的复利和皇帝的信上，劝西方人亲自来看看，别重蹈覆辙。</small>
        </a>
        <a class="hc-panel" href="/ai/trends/heypcb-oura-ring-open-source">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-22">2026.12.22</time></span>
          <strong>HeyPCB把Oura戒指开源了，处理器传感器都能自己选</strong><small>HeyPCB照着Oura Ring 4重构了一枚智能戒指Aura，连同无线充电盒一起从电子元件到机械装配全部开源。买戒指通常只能选尺寸和颜色，这次处理器、传感器、电池都能自己选，设计可以直接在浏览器里fork、编辑。</small>
        </a>
        <a class="hc-panel" href="/ai/trends/jacob-eiting-stop-selling-software">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-22">2026.12.22</time></span>
          <strong>Jacob Eiting：别再卖软件了，2027年规则全变了</strong><small>RevenueCat CEO Jacob Eiting说，写代码的价格跌掉几个数量级后，软件本身不再带来定价权，纯软件的利润将趋近于零。他用RevenueCat的数据讲供给暴涨、每个应用分到的钱被摊薄，再借Helmer的《7 Powers》列出网络、品牌、锁定等还能守住利润的来源，最后劝大家别再卖软件。</small>
        </a>
      </div>
    </div>
      <a class="article-card" href="/ai/trends/codard-ai-renaissance-make-money">
        <img class="article-card-thumb" src="/images/2026-12-22-codard-ai-renaissance-cover-scrapbook.jpg" alt="我们正处在AI文艺复兴中间，普通人怎么从中赚钱" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-22">2026.12.22</time></span><strong>我们正处在AI文艺复兴中间，普通人怎么从中赚钱</strong></div>
      </a>
      <a class="article-card" href="/investment/us-stocks/musk-spacex-trump-accounts-children">
        <img class="article-card-thumb" src="/images/2026-12-22-musk-spacex-trump-accounts-children-cover-poster.jpg" alt="马斯克送出28亿美元股票，7000万美国儿童却只有13%领到了" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">投资</span><time datetime="2026-12-22">2026.12.22</time></span><strong>马斯克送出28亿美元股票，7000万美国儿童却只有13%领到了</strong></div>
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
      <li><a href="/ai/trends/deepseek-pay-per-use"><span class="latest-row-head"><span class="latest-row-title">DeepSeek首次向普通用户收费，一句问答只要一到三分钱</span><span class="latest-row-date">· <time datetime="2026-12-22">2026.12.22</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/deepseek-pay-per-use/cover.jpg" alt="DeepSeek首次向普通用户收费，一句问答只要一到三分钱" loading="lazy" decoding="async" /><span class="latest-row-desc">12月21日《晚点 LatePost》报道，DeepSeek即将在网页端和App端向普通用户收费，不卖包月，按实际消耗的Token计费。一句问答一到三分钱，月耗1000万输入加500万输出测算约30元，用量翻倍就逼近豆包68元月费。</span></span></a></li>
      <li><a href="/ai/trends/jack-clark-singularity-summer-2026"><span class="latest-row-head"><span class="latest-row-title">Jack Clark说奇点今年夏天已经开始，2027年会像把今年过十遍</span><span class="latest-row-date">· <time datetime="2026-12-22">2026.12.22</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-22-jack-clark-singularity-summer-2026-cover-scrapbook.jpg" alt="Jack Clark说奇点今年夏天已经开始，2027年会像把今年过十遍" loading="lazy" decoding="async" /><span class="latest-row-desc">Anthropic联合创始人Jack Clark 2026年12月15日在伦敦说奇点基本上今年夏天已经开始；同日访谈称2027年体感像把今年过十遍，递归自我改进更可能在2027年变得可行，但人不该放手去做。</span></span></a></li>
      <li><a href="/ai/trends/draven-make-money-ai-2027"><span class="latest-row-head"><span class="latest-row-title">2027年，人们将如何用AI赚钱</span><span class="latest-row-date">· <time datetime="2026-12-21">2026.12.21</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-21-draven-make-money-ai-2027-cover-scrapbook.jpg" alt="2027年，人们将如何用AI赚钱" loading="lazy" decoding="async" /><span class="latest-row-desc">draven认为2027年普通人用AI赚钱的机会在中间地带：高盛调查76%的小企业在用AI，只有14%用进核心业务。帮小商家解决回评价、写报价这类无聊问题，8个客户约6个月业余时间凑出第一个1万美元。</span></span></a></li>
      <li><a href="/ai/trends/satya-nadella-fire-extinguisher-cyber"><span class="latest-row-head"><span class="latest-row-title">纳德拉：向纵火者买灭火器，AI攻防的新物理学</span><span class="latest-row-date">· <time datetime="2026-12-21">2026.12.21</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/satya-nadella-fire-extinguisher-cyber/cover.jpg" alt="纳德拉：向纵火者买灭火器，AI攻防的新物理学" loading="lazy" decoding="async" /><span class="latest-row-desc">杰米·戴蒙把向头部AI实验室买网络防御比作「向纵火者买灭火器」，纳德拉接过话头：攻击者只需一个漏洞，防御方要堵全部漏洞及变体，补丁窗口从一周压到几分钟。他提三条主张：给防御方先手、降低防御税、为数字资产重设运行点。</span></span></a></li>
      <li><a href="/ai/trends/sergey-brin-return-google-ai"><span class="latest-row-head"><span class="latest-row-title">谢尔盖布林回到谷歌抢救AI，2019年退休后想在咖啡店研究物理学</span><span class="latest-row-date">· <time datetime="2026-12-21">2026.12.21</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-21-sergey-brin-return-google-ai-cover-scrapbook.jpg" alt="谢尔盖布林回到谷歌抢救AI，2019年退休后想在咖啡店研究物理学" loading="lazy" decoding="async" /><span class="latest-row-desc">谢尔盖·布林2019年12月卸任，原想在咖啡店研究物理学，2023年却回到Gemini研发一线。布林占Alphabet总投票权25.3%，据金融时报报道已直接介入TPU芯片分配，皮查伊的权力边界被重新划定。</span></span></a></li>
      <li><a href="/ai/trends/greg-isenberg-one-person-ios-app"><span class="latest-row-head"><span class="latest-row-title">Greg Isenberg：一个人用AI智能体做到8000万美元</span><span class="latest-row-date">· <time datetime="2026-12-20">2026.12.20</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/greg-isenberg-one-person-ios-app/cover.jpg" alt="Greg Isenberg：一个人用AI智能体做到8000万美元" loading="lazy" decoding="async" /><span class="latest-row-desc">Greg Isenberg 12月18日发长文讲一人公司打法：6个AI智能体共用1个文件夹，靠complaints.md统领选品、开发、测试、定价和增长，案例heyyyy只有3个人、年入8000万美元。2020年前上线的应用仍占订阅收入69%，硬付费墙转化约10.7%，免费增值只有2.1%。</span></span></a></li>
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

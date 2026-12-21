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
      <nav class="home-topics" aria-label="文章栏目"><a class="home-topic" href="/archive?category=AI">AI<span>105</span></a><a class="home-topic" href="/indicators/institutional-indicators">指标<span>2</span></a><a class="home-topic" href="/investment/">投资<span>42</span></a><a class="home-topic" href="/thinking/">思考<span>9</span></a><a class="home-topic is-all" href="/archive">全部 158 篇 →</a></nav>
    </div>
    <div class="article-list latest-grid">
    <div class="home-carousel" data-carousel>
      <div class="hc-stage">
        <a class="hc-slide is-active" href="/ai/trends/sergey-brin-return-google-ai"><img class="hc-img" src="/images/2026-12-21-sergey-brin-return-google-ai-cover-scrapbook.jpg" alt="谢尔盖布林回到谷歌抢救AI，2019年退休后想在咖啡店研究物理学" loading="eager" fetchpriority="high" decoding="async" /></a>
        <a class="hc-slide" href="/ai/trends/greg-isenberg-one-person-ios-app"><img class="hc-img" src="/images/greg-isenberg-one-person-ios-app/cover.jpg" alt="Greg Isenberg：一个人用AI智能体做到8000万美元" loading="lazy" decoding="async" /></a>
        <a class="hc-slide" href="/ai/trends/openai-pbc-impact-report-2026"><img class="hc-img" src="/images/2026-12-19-openai-pbc-impact-report-2026-cover-scrapbook.jpg" alt="OpenAI周活12亿九成免费，3亿人每周问健康问题" loading="lazy" decoding="async" /></a>
        <button class="hc-arrow hc-prev" type="button" aria-label="上一篇">‹</button>
        <button class="hc-arrow hc-next" type="button" aria-label="下一篇">›</button>
        <div class="hc-dots"><button class="hc-dot is-active" type="button" aria-label="第 1 篇"></button><button class="hc-dot" type="button" aria-label="第 2 篇"></button><button class="hc-dot" type="button" aria-label="第 3 篇"></button></div>
      </div>
      <div class="hc-panels">
        <a class="hc-panel is-active" href="/ai/trends/sergey-brin-return-google-ai">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-21">2026.12.21</time></span>
          <strong>谢尔盖布林回到谷歌抢救AI，2019年退休后想在咖啡店研究物理学</strong><small>谢尔盖·布林2019年12月卸任，原想在咖啡店研究物理学，2023年却回到Gemini研发一线。布林占Alphabet总投票权25.3%，据金融时报报道已直接介入TPU芯片分配，皮查伊的权力边界被重新划定。</small>
        </a>
        <a class="hc-panel" href="/ai/trends/greg-isenberg-one-person-ios-app">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-20">2026.12.20</time></span>
          <strong>Greg Isenberg：一个人用AI智能体做到8000万美元</strong><small>Greg Isenberg 12月18日发长文讲一人公司打法：6个AI智能体共用1个文件夹，靠complaints.md统领选品、开发、测试、定价和增长，案例heyyyy只有3个人、年入8000万美元。2020年前上线的应用仍占订阅收入69%，硬付费墙转化约10.7%，免费增值只有2.1%。</small>
        </a>
        <a class="hc-panel" href="/ai/trends/openai-pbc-impact-report-2026">
          <span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-19">2026.12.19</time></span>
          <strong>OpenAI周活12亿九成免费，3亿人每周问健康问题</strong><small>OpenAI 12月17日发布首份公益影响报告：周活12亿、九成以上免费、3亿人每周问健康问题，2026年两次暂停前沿训练。报告证明了规模，却没披露收入、利润和付费人数。</small>
        </a>
      </div>
    </div>
      <a class="article-card" href="/thinking/society/kaoyan-347">
        <img class="article-card-thumb" src="/images/kaoyan-347/cover.jpg" alt="347万人今天考研，复旦研究生新生已是本科生的2.68倍" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">思考</span><time datetime="2026-12-19">2026.12.19</time></span><strong>347万人今天考研，复旦研究生新生已是本科生的2.68倍</strong></div>
      </a>
      <a class="article-card" href="/ai/trends/elad-gil-ai-10x-2027">
        <img class="article-card-thumb" src="/images/2026-12-18-elad-gil-ai-10x-2027-cover-scrapbook.jpg" alt="Elad Gil：2027年AI加速十倍" loading="lazy" decoding="async" />
        <div class="article-card-body"><span class="article-card-meta"><span class="article-card-cat">AI</span><time datetime="2026-12-18">2026.12.18</time></span><strong>Elad Gil：2027年AI加速十倍</strong></div>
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
      <li><a href="/ai/trends/tech-credit"><span class="latest-row-head"><span class="latest-row-title">AI 时代的新技术债务：今天能做的事，留给两个月后的模型</span><span class="latest-row-date">· <time datetime="2026-12-17">2026.12.17</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/tech-credit/cover.jpg" alt="AI 时代的新技术债务：今天能做的事，留给两个月后的模型" loading="lazy" decoding="async" /><span class="latest-row-desc">Claude Code 负责人 Boris Cherny 12月17日提出技术信贷：工程师把功能推迟一两个月，等更强的模型。等待省下的成本盖过丢掉的商业价值才是策略，盖不过是拖延借口。</span></span></a></li>
      <li><a href="/ai/trends/anthropic-jack-clark-10x-2027"><span class="latest-row-head"><span class="latest-row-title">Anthropic联合创始人：明年AI的冲击感将提高十倍</span><span class="latest-row-date">· <time datetime="2026-12-17">2026.12.17</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-17-anthropic-10x-cover-photo.jpg" alt="Anthropic联合创始人：明年AI的冲击感将提高十倍" loading="lazy" decoding="async" /><span class="latest-row-desc">Jack Clark 12月15日说2027年AI的冲击感将是今年十倍，这十倍是体感不是指标；能核实的证据是Anthropic能力指数年增速从约15点升到约33点，METR独立评估测得1.9倍。</span></span></a></li>
      <li><a href="/ai/trends/fei-fei-li-patent-the-sun-open-science"><span class="latest-row-head"><span class="latest-row-title">李飞飞：你能给太阳申请专利吗？AI为什么必须保持开放科学</span><span class="latest-row-date">· <time datetime="2026-12-16">2026.12.16</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-16-feifei-open-science-cover-scrapbook.jpg" alt="李飞飞：你能给太阳申请专利吗？AI为什么必须保持开放科学" loading="lazy" decoding="async" /><span class="latest-row-desc">李飞飞在 2026 年 12 月 15 日的长文中说，AI 对科学太重要，不能被少数公司拥有：斯坦福基础模型透明度指数显示，前沿实验室的平均披露分数一年内从 58 分跌到 40 分（满分 100）；她提出分层开放策略，并呼吁国会按需求规模资助国家人工智能研究资源。</span></span></a></li>
      <li><a href="/ai/trends/openai-enterprise-ai-gap"><span class="latest-row-head"><span class="latest-row-title">头部企业AI用量是普通企业的8.1倍，半年前这个差距还是4.9倍</span><span class="latest-row-date">· <time datetime="2026-12-16">2026.12.16</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-16-openai-enterprise-gap-cover-scrapbook.jpg" alt="头部企业AI用量是普通企业的8.1倍，半年前这个差距还是4.9倍" loading="lazy" decoding="async" /><span class="latest-row-desc">OpenAI 12 月 15 日的企业报告显示，2026 年 11 月前 10% 企业每名活跃用户的输出 Token 是普通企业的 8.1 倍，半年前还是 4.9 倍；智能体已占企业输出 Token 的 76%，企业竞争正从买模型转向改造工作流程。</span></span></a></li>
      <li><a href="/ai/trends/dan-koe-lucrative-ai-business-2027"><span class="latest-row-head"><span class="latest-row-title">Dan Koe：2027年最赚钱的AI生意</span><span class="latest-row-date">· <time datetime="2026-12-15">2026.12.15</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-15-dan-koe-lucrative-ai-business-cover-scrapbook.jpg" alt="Dan Koe：2027年最赚钱的AI生意" loading="lazy" decoding="async" /><span class="latest-row-desc">Dan Koe 在 2026 年 11 月 3 日的 X 长文中说，2027 年一个人能做的最赚钱的 AI 生意，是成为自己或别人的「一人创意团队」：高盛预测创作者经济将从 2023 年的 2500 亿美元涨到 2027 年的 4800 亿美元，而抓住注意力、做内容，正在变成最值钱的技能。</span></span></a></li>
      <li><a href="/ai/trends/gpt-6-3-persistent-mode-cost"><span class="latest-row-head"><span class="latest-row-title">GPT-6.3额度翻了三倍，持续推理跑一天的账却贵了三倍</span><span class="latest-row-date">· <time datetime="2026-12-15">2026.12.15</time></span></span><span class="latest-row-body"><img class="latest-row-thumb" src="/images/2026-12-15-gpt63-persistent-cover-photo.jpg" alt="GPT-6.3额度翻了三倍，持续推理跑一天的账却贵了三倍" loading="lazy" decoding="async" /><span class="latest-row-desc">OpenAI 在 2026 年 12 月 11 日把 GPT-6.3 Astra 的订阅额度翻了三倍，还让持续推理模式在 API 里最长跑满 24 小时；但独立评测中持续推理的单任务成本是 Max 模式的 3.02 倍，得分反而低了 1.07 分。持续推理值不值这个价，要看任务能不能给它有效反馈，而不是看它跑了多久。</span></span></a></li>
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

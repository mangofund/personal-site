---
title: 思考
description: 一些无法在短期内验证、但值得长期追踪的问题:稀缺性、财富、技术与社会。
layout: page
sidebar: false
pageClass: archive-discover
---

<script setup>
import { ref } from 'vue'
// 子栏目筛选:'all' 或子目录名;卡片和标签的绑定由 scripts/gen-seo.mjs 生成
const filter = ref('all')
</script>

<div class="archive-page">
<header class="archive-header">
<h1>思考</h1>
<p>一些无法在短期内验证、但值得长期追踪的问题。不追求结论，更在意把问题问准。</p>
</header>
<div class="archive-layout is-single">
<div class="archive-main">

<!-- THINKING-FEED-START:以下由 scripts/gen-seo.mjs 构建时自动生成,勿手工改 -->
<div class="archive-tabs" role="group" aria-label="按分类筛选"><button type="button" class="archive-tab" :aria-pressed="filter === 'all'" @click="filter = 'all'">全部<span>9</span></button><button type="button" class="archive-tab" :aria-pressed="filter === 'society'" @click="filter = 'society'">社会<span>3</span></button><button type="button" class="archive-tab" :aria-pressed="filter === 'first-principles'" @click="filter = 'first-principles'">第一性原理<span>1</span></button><button type="button" class="archive-tab" :aria-pressed="filter === 'wealth'" @click="filter = 'wealth'">财富<span>1</span></button><button type="button" class="archive-tab" :aria-pressed="filter === 'technology'" @click="filter = 'technology'">技术<span>1</span></button><button type="button" class="archive-tab" :aria-pressed="filter === 'life'" @click="filter = 'life'">生活<span>3</span></button></div>
<div class="feed-list">
<a class="feed-row" href="/thinking/society/kaoyan-347" data-cat="society" v-show="filter === 'all' || filter === 'society'"><div class="feed-row-head"><strong>347万人今天考研，复旦研究生新生已是本科生的2.68倍</strong><span class="feed-row-date"> · <time datetime="2026-12-19">2026.12.19</time></span></div><div class="feed-row-body"><div class="feed-row-thumb"><img class="archive-card-img" src="/images/kaoyan-347/cover.jpg" alt="347万人今天考研，复旦研究生新生已是本科生的2.68倍" loading="eager" fetchpriority="high" decoding="async" /></div><p>2027年考研报名347万人，比去年多4万，离2023年474万峰值还少127万。复旦2026级研究生新生13664人，是本科生的2.68倍。扩招成不成功，不看人数，看毕业生能不能解决更复杂的问题。</p></div></a>
<a class="feed-row" href="/thinking/society/liang-jiecai" data-cat="society" v-show="filter === 'all' || filter === 'society'"><div class="feed-row-head"><strong>梁杰才死了，亚裔为何屡受攻击？12岁黑人小孩该如何承担责任？</strong><span class="feed-row-date"> · <time datetime="2026-12-06">2026.12.06</time></span></div><div class="feed-row-body"><div class="feed-row-thumb"><img class="archive-card-img" src="/images/liang-jiecai/cover-photo.jpg" alt="梁杰才死了，亚裔为何屡受攻击？12岁黑人小孩该如何承担责任？" loading="lazy" decoding="async" /></div><p>12月4日，42岁的梁杰才死在布鲁克林地铁袭击9天后。一个人的生命，不应该因为施暴者只有12岁就被打折。</p></div></a>
<a class="feed-row" href="/thinking/life/dan-koe-deep-work-routine" data-cat="life" v-show="filter === 'all' || filter === 'life'"><div class="feed-row-head"><strong>Dan Koe：改变我人生的深度工作法（每天早上 1 小时）</strong><span class="feed-row-date"> · <time datetime="2026-11-26">2026.11.26</time></span></div><div class="feed-row-body"><div class="feed-row-thumb"><img class="archive-card-img" src="/images/dan-koe-deep-work/cover.jpg" alt="Dan Koe：改变我人生的深度工作法（每天早上 1 小时）" loading="lazy" decoding="async" /></div><p>Dan Koe：如果你能花 8 小时帮别人实现梦想，就能花 1 小时实现自己的梦想。每天早上 1 小时深度工作，365 小时改变人生。全文翻译，附版权说明。</p></div></a>
<a class="feed-row" href="/thinking/life/fix-life-in-1-day" data-cat="life" v-show="filter === 'all' || filter === 'life'"><div class="feed-row-head"><strong>如何用一天重启你的人生</strong><span class="feed-row-date"> · <time datetime="2026-11-05">2026.11.05</time></span></div><div class="feed-row-body"><div class="feed-row-thumb"><img class="archive-card-img" src="/images/fix-life-in-1-day/cover.jpg" alt="如何用一天重启你的人生" loading="lazy" decoding="async" /></div><p>Dan Koe 这篇在 X 上约 2 亿阅读，相关中文图解本据拼多多商品页约卖 265 万。全文整理其七大观点与一日重启协议，帮你挖清真正想要的人生。</p></div></a>
<a class="feed-row" href="/thinking/technology/ai-most-important-ability" data-cat="technology" v-show="filter === 'all' || filter === 'technology'"><div class="feed-row-head"><strong>当 AI 能帮你做任何事，你最重要的能力是什么？</strong><span class="feed-row-date"> · <time datetime="2026-10-25">2026.10.25</time></span></div><div class="feed-row-body"><div class="feed-row-thumb"><img class="archive-card-img" src="/images/ai-most-important-ability-cover.jpg" alt="当 AI 能帮你做任何事，你最重要的能力是什么？" loading="lazy" decoding="async" /></div><p>AI 时代最重要的能力是什么？当 AI 让想法的实现成本大幅下降，真正决定一个人能走多远的，不再是能做多少事，而是判断什么事值得做。</p></div></a>
<a class="feed-row" href="/thinking/life/global-living-system" data-cat="life" v-show="filter === 'all' || filter === 'life'"><div class="feed-row-head"><strong>别急着移民：未来十年，如何设计自己的全球生活系统</strong><span class="feed-row-date"> · <time datetime="2026-10-18">2026.10.18</time></span></div><div class="feed-row-body"><div class="feed-row-thumb"><img class="archive-card-img" src="/images/global-living/cover.jpg" alt="别急着移民：未来十年，如何设计自己的全球生活系统" loading="lazy" decoding="async" /></div><p>从身份、收入到资产、居住、医疗养老与家庭安排，建立一套能计算成本、能够调整、也允许退出的长期方案。</p></div></a>
<a class="feed-row" href="/thinking/society/ai-labor-capital" data-cat="society" v-show="filter === 'all' || filter === 'society'"><div class="feed-row-head"><strong>AI 技术终将造福每个人吗？</strong><span class="feed-row-date"> · <time datetime="2026-10-06">2026.10.06</time></span></div><div class="feed-row-body"><div class="feed-row-thumb"><img class="archive-card-img" src="/images/labor-dilution.webp" alt="AI 技术终将造福每个人吗？" loading="lazy" decoding="async" /></div><p>AI 真正摧毁的不是工作，而是劳动的稀缺性；资本的产权毫发无伤，但超额利润正在被夷平。</p></div></a>
<a class="feed-row" href="/thinking/first-principles/scarcity" data-cat="first-principles" v-show="filter === 'all' || filter === 'first-principles'"><div class="feed-row-head"><strong>当智能可以无限复制，什么才是真正稀缺？</strong><span class="feed-row-date"> · <time datetime="2026-10-05">2026.10.05</time></span></div><div class="feed-row-body"><div class="feed-row-thumb"><img class="archive-card-img" src="/images/scarcity-four.png" alt="当智能可以无限复制，什么才是真正稀缺？" loading="lazy" decoding="async" /></div><p>当智能的边际成本不断下降，稀缺性会迁移到哪里？</p></div></a>
<a class="feed-row" href="/thinking/wealth/first-principles" data-cat="wealth" v-show="filter === 'all' || filter === 'wealth'"><div class="feed-row-head"><strong>财富的第一性原理是什么？</strong><span class="feed-row-date"> · <time datetime="2026-09-10">2026.09.10</time></span></div><div class="feed-row-body"><div class="feed-row-thumb"><img class="archive-card-img" src="/images/wealth-option.webp" alt="财富的第一性原理是什么？" loading="lazy" decoding="async" /></div><p>财富不是数字的堆积，而是对未来资源调度能力的储存。</p></div></a>
</div>
<!-- THINKING-FEED-END -->

</div>
</div>
</div>

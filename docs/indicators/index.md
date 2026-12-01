---
title: 指标
description: 机构与市场指标工具的分类页：现在收录机构指标清单，以后还会增加更多指标工具。
layout: page
sidebar: false
pageClass: archive-discover
updated: '2026-12-01'
---

<script setup>
import { ref } from 'vue'
// 列表由 scripts/gen-seo.mjs 生成：frontmatter tags 含「指标」的页面
const filter = ref('all')
</script>

<div class="archive-page">
<header class="archive-header">
<h1>指标</h1>
<p>机构与市场指标的工具集合。现在收录机构指标清单，以后还会增加更多指标。</p>
</header>
<div class="archive-layout is-single">
<div class="archive-main">

<!-- INDICATORS-FEED-START:以下由 scripts/gen-seo.mjs 构建时自动生成,勿手工改 -->
<div class="archive-tabs" role="group" aria-label="按分类筛选"><button type="button" class="archive-tab" :aria-pressed="filter === 'all'" @click="filter = 'all'">全部<span>1</span></button><button type="button" class="archive-tab" :aria-pressed="filter === '指标'" @click="filter = '指标'">指标<span>1</span></button></div>
<div class="feed-list">
<a class="feed-row" href="/indicators/institutional-indicators" data-cat="指标" v-show="filter === 'all' || filter === '指标'"><div class="feed-row-head"><strong>机构指标清单</strong><span class="feed-row-date"> · <time datetime="2026-12-01">2026.12.01</time></span></div><div class="feed-row-body"><div class="feed-row-thumb"><div class="archive-card-img archive-card-placeholder" aria-hidden="true"><span>指标</span></div></div><p>53 个机构投资者与对冲基金跟踪的指标：情绪、广度、波动、信用、流动性、仓位、宏观、估值、金融条件与黄金，每项写清信号含义、买卖触发线、免费来源与最新读数。读数为 2026-12-01 调研时点值，非实时。</p></div></a>
</div>
<!-- INDICATORS-FEED-END -->

</div>
</div>
</div>

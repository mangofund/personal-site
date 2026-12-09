---
title: 项目
description: 我在做的产品，和朋友们做的开源项目。目前包括 XShare（Chrome 扩展与 iOS 应用）、StreamLyric、必应每日壁纸 for Mac。
---

<script setup>
import { withBase } from 'vitepress'
const xshareExtImg = withBase('/images/projects/xshare-chrome.jpg')
const bingImg = withBase('/images/bing-wallpaper/cover.jpg')
const storeUrl = 'https://chromewebstore.google.com/detail/bgopfpaklpnjmjbngflljdnjnblhnbjm'
const streamlyricImg = withBase('/images/projects/streamlyric.jpg')
const streamlyricStoreUrl = 'https://chromewebstore.google.com/detail/streamlyric-youtube-music/faagghkdpemmnbidgnooigolgkmbkkna'
const xshareImg = withBase('/images/projects/xshare.jpg')
const xshareStoreUrl = 'https://apps.apple.com/us/app/id6840067168'
</script>

# 项目

<div class="project-list">
  <article class="project-tile">
    <a class="skill-thumb" :href="storeUrl" target="_blank" rel="noopener">
      <img :src="xshareExtImg" alt="XShare：一键把 X 推文变成分享海报卡片" width="800" height="450" loading="eager" decoding="async" />
    </a>
    <h2 class="skill-title"><a :href="storeUrl" target="_blank" rel="noopener">XShare（Chrome 扩展）</a></h2>
    <p class="skill-pitch">Chrome 扩展：一键把 X 推文变成精美分享海报卡片，8 套主题随便换；长文、原图、高清视频一键保存。基础版免费，可选 Pro 升级（月度 $2/月、年度 $14/年、终身买断 $28，由 Creem 处理支付）。</p>
    <div class="skill-foot">
      <span class="skill-chip">Chrome 扩展 · 免费 + Pro</span>
      <div class="skill-controls">
        <a class="skill-zip" :href="storeUrl" target="_blank" rel="noopener">去 Chrome 应用店安装 →</a>
        <a class="skill-zip" href="/terms">定价与条款 →</a>
      </div>
    </div>
  </article>
  <article class="project-tile">
    <a class="skill-thumb" :href="streamlyricStoreUrl" target="_blank" rel="noopener">
      <img :src="streamlyricImg" alt="StreamLyric：给 YouTube Music 加上同步歌词" width="800" height="450" loading="lazy" decoding="async" />
    </a>
    <h2 class="skill-title"><a :href="streamlyricStoreUrl" target="_blank" rel="noopener">StreamLyric</a></h2>
    <p class="skill-pitch">Chrome 扩展：给 YouTube Music 加上同步歌词，字体、颜色、布局都能调，调好了一键推到 OBS，直播、录屏都能用。</p>
    <div class="skill-foot">
      <span class="skill-chip">Chrome 扩展</span>
      <div class="skill-controls">
        <a class="skill-zip" :href="streamlyricStoreUrl" target="_blank" rel="noopener">去 Chrome 应用店安装 →</a>
      </div>
    </div>
  </article>
  <article class="project-tile">
    <a class="skill-thumb" :href="xshareStoreUrl" target="_blank" rel="noopener">
      <img :src="xshareImg" alt="XShare：把 X 帖子与长文排版成高清分享长图" width="800" height="450" loading="lazy" decoding="async" />
    </a>
    <h2 class="skill-title"><a :href="xshareStoreUrl" target="_blank" rel="noopener">XShare（iOS 应用）</a></h2>
    <p class="skill-pitch">iOS 应用：把公开的 X 帖子与长文排版成高清分享长图。复制链接自动解析，3× 高清导出，多款画布主题，卡片只保存在本机，无需注册、无广告。免费，可选 Pro 订阅（月度首月 $1.99、年度首年 $14.99）。</p>
    <div class="skill-foot">
      <span class="skill-chip">iOS 应用 · 免费 + Pro</span>
      <div class="skill-controls">
        <a class="skill-zip" :href="xshareStoreUrl" target="_blank" rel="noopener">去 App Store 下载 →</a>
      </div>
    </div>
  </article>
  <article class="project-tile">
    <a class="skill-thumb" href="https://fairzy.github.io/bingwallpaper-for-mac/" target="_blank" rel="noopener">
      <img :src="bingImg" alt="必应每日壁纸 for Mac：每天自动把必应每日图片设成桌面" width="800" height="450" loading="lazy" decoding="async" />
    </a>
    <h2 class="skill-title"><a href="https://fairzy.github.io/bingwallpaper-for-mac/" target="_blank" rel="noopener">必应每日壁纸 for Mac</a></h2>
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

---
title: Projects
description: Products I build, and open-source projects by friends. Currently XMade, a Chrome extension for saving posts from X, StreamLyric, a Chrome extension for synced YouTube Music lyrics, XShare, an iOS app for turning posts into share cards, and Bing Wallpaper for Mac.
---

<script setup>
import { withBase } from 'vitepress'
const xmadeImg = withBase('/images/projects/xmade.jpg')
const bingImg = withBase('/images/bing-wallpaper/cover.jpg')
const storeUrl = 'https://chromewebstore.google.com/detail/xmade-twitter-video-downl/bgopfpaklpnjmjbngflljdnjnblhnbjm'
const streamlyricImg = withBase('/images/projects/streamlyric.jpg')
const streamlyricStoreUrl = 'https://chromewebstore.google.com/detail/streamlyric-youtube-music/faagghkdpemmnbidgnooigolgkmbkkna'
const xshareImg = withBase('/images/projects/xshare.jpg')
const xshareStoreUrl = 'https://apps.apple.com/us/app/id6840067168'
</script>

# Projects

<div class="project-list">
  <article class="project-tile">
    <a class="skill-thumb" :href="storeUrl" target="_blank" rel="noopener">
      <img :src="xmadeImg" alt="XMade: one-click download of posts, videos, and long articles from X" width="800" height="450" loading="eager" decoding="async" />
    </a>
    <h2 class="skill-title"><a :href="storeUrl" target="_blank" rel="noopener">XMade / XShare</a></h2>
    <p class="skill-pitch">A local-first Chrome extension for saving posts, images, videos, and long articles from X and rendering share cards locally. Free core tier with optional Pro plans ($2/month, $14/year, or $28 lifetime, billed via Creem).</p>
    <div class="skill-foot">
      <span class="skill-chip">Chrome Extension · Free + Pro</span>
      <div class="skill-controls">
        <a class="skill-zip" :href="storeUrl" target="_blank" rel="noopener">Install from the Chrome Web Store →</a>
        <a class="skill-zip" href="/en/terms">Pricing &amp; Terms →</a>
      </div>
    </div>
  </article>
  <article class="project-tile">
    <a class="skill-thumb" :href="streamlyricStoreUrl" target="_blank" rel="noopener">
      <img :src="streamlyricImg" alt="StreamLyric: synced lyrics for YouTube Music" width="800" height="450" loading="lazy" decoding="async" />
    </a>
    <h2 class="skill-title"><a :href="streamlyricStoreUrl" target="_blank" rel="noopener">StreamLyric</a></h2>
    <p class="skill-pitch">Chrome extension that adds synced lyrics to YouTube Music. Fonts, colors, and layout are all adjustable — tune it once and push it to OBS with one click, for streams and recordings.</p>
    <div class="skill-foot">
      <span class="skill-chip">Chrome Extension</span>
      <div class="skill-controls">
        <a class="skill-zip" :href="streamlyricStoreUrl" target="_blank" rel="noopener">Install from the Chrome Web Store →</a>
      </div>
    </div>
  </article>
  <article class="project-tile">
    <a class="skill-thumb" :href="xshareStoreUrl" target="_blank" rel="noopener">
      <img :src="xshareImg" alt="XShare: turn X posts and long articles into high-resolution share cards" width="800" height="450" loading="lazy" decoding="async" />
    </a>
    <h2 class="skill-title"><a :href="xshareStoreUrl" target="_blank" rel="noopener">XShare</a></h2>
    <p class="skill-pitch">iOS app that turns public X posts and long articles into crisp, high-resolution share cards. Paste a link to auto-parse, 3× HD export, multiple canvas themes, everything stored on-device. No account, no ads. Free with optional Pro subscription (monthly from $1.99, yearly from $14.99).</p>
    <div class="skill-foot">
      <span class="skill-chip">iOS app · Free + Pro</span>
      <div class="skill-controls">
        <a class="skill-zip" :href="xshareStoreUrl" target="_blank" rel="noopener">Download on the App Store →</a>
      </div>
    </div>
  </article>
  <article class="project-tile">
    <a class="skill-thumb" href="https://fairzy.github.io/bingwallpaper-for-mac/" target="_blank" rel="noopener">
      <img :src="bingImg" alt="Bing Wallpaper for Mac: the Bing daily photo as your desktop, automatically" width="800" height="450" loading="lazy" decoding="async" />
    </a>
    <h2 class="skill-title"><a href="https://fairzy.github.io/bingwallpaper-for-mac/" target="_blank" rel="noopener">Bing Wallpaper for Mac</a></h2>
    <p class="skill-pitch">An open-source app: the behavior of the official Windows Bing Wallpaper, reverse-engineered with REA and rebuilt natively in Swift for macOS. Lives in the menu bar and sets the Bing daily photo as your desktop every day. MIT, free.</p>
    <div class="skill-foot">
      <span class="skill-chip">macOS app · Open source</span>
      <div class="skill-controls">
        <a class="skill-zip" href="/en/ai/products/bing-wallpaper-for-mac">Read the intro →</a>
        <a class="skill-zip" href="https://github.com/fairzy/bingwallpaper-for-mac" target="_blank" rel="noopener">GitHub →</a>
      </div>
    </div>
  </article>
</div>

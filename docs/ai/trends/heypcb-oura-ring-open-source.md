---
image: /images/heypcb-oura-ring-open-source/cover.jpg
title: HeyPCB把Oura戒指开源了，处理器传感器都能自己选
date: 2026.12.22
category: AI
tags: [HeyPCB, Oura Ring, 智能戒指, 开源硬件, Aura]
description: HeyPCB照着Oura Ring 4重构了一枚智能戒指Aura，连同无线充电盒一起从电子元件到机械装配全部开源。买戒指通常只能选尺寸和颜色，这次处理器、传感器、电池都能自己选，设计可以直接在浏览器里fork、编辑。
draft: false
keywords: HeyPCB, Oura Ring, Design Your Own Oura Ring, heypcbai, 2134759771001761927, 智能戒指, 开源硬件, Aura, PCB, 柔性电路板
faq:
  - q: HeyPCB 开源的智能戒指 Aura 包含哪些硬件文件？
    a: 包含完整的原理图、可编辑柔性 PCB（nRF54L15 主控、ADPD4101 光学传感、BMA530 加速度计、TMP117 温度传感器）、3D 机械装配 CAD，以及带 STM32 与无线充电发射线圈的充电盒设计。
  - q: 普通用户或开发者怎么修改并定制这枚开源戒指？
    a: 直接访问 heypcb.ai/ring 在浏览器内 fork 和编辑设计，查看元件走线与外壳余量，并可通过 Inky 1.0 改出静音振动闹钟、手势控制器或更大电池版本。
  - q: 它是 Oura 官方发布的吗？
    a: 不是。这是 HeyPCB（@heypcbai）受 Oura Ring 4 启发在自家工具里重构并完全开源的硬件项目 Aura，方便开发者自由定制。
---

# HeyPCB把Oura戒指开源了，处理器传感器都能自己选

<div class="meta-line">2026.12.22 · AI · 阅读约 3 分钟</div>

> **摘要**：HeyPCB 照着 Oura Ring 4，在自家工具里重构了一枚智能戒指 Aura，连同无线充电盒一起，从单个电子元件到机械装配全部开源。买戒指时通常只能选尺寸和颜色，这次处理器、传感器、电池都能自己选。设计可以直接在浏览器里 fork、编辑，入口在 heypcb.ai/ring。

Justin Kim 2026 年 12 月 20 日在 X 发帖官宣（[原帖](https://x.com/justinplaygame/status/2134761467333484557)）：

> 我们把 Oura Ring 开源了，一直开源到电路板。（可编辑的 PCB + CAD + 装配 + 充电底座）
>
> Fork 它、改它、把它变成你自己的，全都在浏览器里完成。
>
> https://heypcb.ai/ring

*译者注：本文译自 HeyPCB 2026 年 12 月 20 日在 X 发布的长文《Design Your Own Oura Ring》。*

买一枚智能戒指时，你能选的只有尺寸和颜色。

如果处理器、传感器、电池，还有中间的一切，也都能选呢？

受 Oura Ring 4 启发，我们在 HeyPCB 里重构了一枚智能戒指和它的无线充电盒，从单个电子元件一直到机械装配。

我们叫它 Aura。

![Aura 智能戒指：外观、拆解结构与展开的柔性电路板](/images/heypcb-oura-ring-open-source/orig-1.jpg)

仔细看上面这张图。那块弧形电池占了戒指近一半的空间。

另一半是一台电脑。

右边那两条金色长条呢？它们是同一块电路板的正反两面。

![Aura 的柔性电路板与戒指外壳](/images/heypcb-oura-ring-open-source/orig-2.jpg)

Aura 的核心是一颗 Nordic nRF54L15，负责处理和蓝牙连接。

旁边还有一颗做光学传感的 ADPD4101、一颗做运动追踪的 BMA530 加速度计，和一颗 TMP117 温度传感器。

全部装在一块绕着手指弯曲的柔性 PCB 上。

![Aura 柔性电路板的各层走线](/images/heypcb-oura-ring-open-source/orig-3.jpg)

## 而这还只是戒指

![Aura 的无线充电盒](/images/heypcb-oura-ring-open-source/orig-4.jpg)

Aura 的充电盒本身就是一台电子设备。

里面是一块圆形 PCB，上面有 STM32 微控制器、无线充电发射器、稳压电路，还有一个 USB-C 接口。

![充电盒内部的圆形电路板](/images/heypcb-oura-ring-open-source/orig-5.jpg)

我们最喜欢的一个细节，是这两个设备怎么拼在一起。

一圈铜线圈绕在充电柱上，占的正是你手指平时占的那个位置。

把戒指套到柱子上，两个线圈就对齐了，一个套在另一个里面。

两个线圈合在一起，就组成了无线充电系统。

![戒指套在充电柱上，两个线圈对齐](/images/heypcb-oura-ring-open-source/orig-6.jpg)

还记得充电盒正面那盏小绿灯吗？

它有自己的 PCB。

两条铜走线加一颗 LED，做在一根沿着外壳边缘弯曲的柔性条上。

主电路板平躺在盒子底部，LED 朝向前方。

![充电盒指示灯的柔性电路条](/images/heypcb-oura-ring-open-source/orig-7.jpg)

## 你会改什么？

大多数消费电子产品里，你能定制的东西，到设置菜单就到头了。

我们想把这件事再往前推一点。

在 HeyPCB 里，你可以打开 Aura 的硬件设计，查看单个元件，追踪它们的电气连接，还能在 3D 里看所有部件怎么拼在一起。

![在 HeyPCB 里查看 Aura 的原理图、PCB、3D 板和机械 CAD](/images/heypcb-oura-ring-open-source/orig-8.jpg)

好奇心率传感器怎么工作？沿着原理图追它的连接。

想要更长的续航？看看外壳里面还有多少空间。

你也可以让 Inky 1.0 帮你设计自己的版本。

> 加一个振动马达，做静音闹钟。

> 把戒指变成我电脑的手势控制器。

> 重新设计外壳，塞进一块更大的电池。

![用 Inky 1.0 修改 Aura 的设计](/images/heypcb-oura-ring-open-source/orig-9.jpg)

同样的硬件，可以变成睡眠追踪器、演示遥控器、健身伴侣，或者我们还没想到的东西。

那一部分，就留给你了。

[在 HeyPCB 里探索 Aura ↗](https://heypcb.ai/ring)

在 [Circuit World](https://heypcb.ai/world) 上探索和再创作 42,200 多个开源 PCB 设计。

---

*版权声明：原文作者 HeyPCB（@heypcbai），2026 年 12 月 20 日发布于 X，原文链接 https://x.com/heypcbai/status/2134759771001761927 。译文仅供学习交流，版权归原作者所有。*

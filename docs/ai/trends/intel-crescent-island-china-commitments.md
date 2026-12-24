---
image: /images/intel-crescent-island-china-commitments/cover.jpg
title: 字节阿里腾讯承诺购买200多万颗英特尔芯片
date: 2026.12.24
category: AI
tags: [英特尔, Crescent Island, 字节跳动, 阿里巴巴, 腾讯, AI芯片]
description: 路透社援引知情人士称，字节、阿里、腾讯承诺采购超200万颗英特尔Crescent Island，潜在价值160亿至220亿美元。但承诺不等于订单：芯片2027年第二季度才量产，年供应目标最高100万颗，出口管制也是变量。
draft: false
keywords: 英特尔, Crescent Island, 字节跳动, 阿里巴巴, 腾讯, AI芯片, 英伟达, 出口管制
---

# 字节阿里腾讯承诺购买200多万颗英特尔芯片

<div class="meta-line">2026.12.24 · AI · 阅读约 9 分钟</div>

本文只讨论产业与供应链，不构成任何投资建议。

12月22日，路透社援引三名知情人士称，字节、阿里、腾讯承诺采购超200万颗英特尔Crescent Island。按每颗8000至11000美元算，潜在价值160亿至220亿美元。

![潜在交易价值160亿至220亿美元：200万颗乘每颗8000至11000美元](/images/intel-crescent-island-china-commitments/fig-01-value-range.jpg)

我的判断是，这200多万颗先别当成200亿美元订单。路透同时写了两种说法：一名知情人士称尚未正式下单，另两名称主要云厂商已经下单。

承诺的价值在别处。英伟达对华出货暂停后，三家巨头需要第二供应来源，英特尔拿到了进入推理机房的入场券。

但入场券不等于交付。芯片要到2027年第二季度才量产，年供应目标最高100万颗，200多万颗至少要两年产能。

## 英伟达停供，巨头找第二来源

今年10月，路透曾报道三家订购超300万张英伟达RTX Pro 5500，按约11400美元一张算，总额超350亿美元。

12月中旬，路透又报道英伟达暂停多款合规芯片对华出货，并取消RTX Pro 5500原定12月的小批量出货。暂停原因和时长，报道未给出明确说法。

数据中心已经规划好建设、推理服务和产品扩张，算力供应不能断。买不到英伟达，也不能明天就把架构全换成国产芯片。

服务器设计、软件适配、集群调度、网络架构、模型优化都要跟着变。基础设施一旦定型，换供应商的迁移成本很高。

所以第二供应来源有直接的商业价值。英特尔恰好在这个时候推销Crescent Island，而且推广开始得比英伟达停供还早。

## 这颗芯片卖的是大显存

Crescent Island面向数据中心AI推理，英特尔以GPU D系列推广，首款卡是D270。它不跟英伟达旗舰训练芯片硬拼算力。

它用LPDDR5X内存，英特尔自有卡单卡160GB，合作伙伴方案最高可到480GB。功耗350W，风冷PCIe卡，能进传统服务器。

大显存对推理有用。模型参数、KV Cache和并发请求都吃显存，长上下文、多智能体、高并发场景里，显存先成为瓶颈。

一张卡装下更多模型数据，可以减少模型切分和跨卡通信，也能提高单台服务器的并发规模。

但大显存不等于高性能。英伟达在计算能力、软件生态和集群互联上仍占优势，Crescent Island要证明特定负载下够用且便宜。

价格上，8000至11000美元低于RTX Pro 5500的约11400美元。单颗差价不大，乘上数百万颗，就是数十亿美元。

英特尔还有一张牌：把CPU和GPU打包卖。它有几十年数据中心CPU客户和服务器供应链，能借原有渠道切入AI基础设施。

## 200多万颗，产能先不够

把承诺拆开算。200万颗乘8000美元是160亿美元，乘11000美元是220亿美元，算术没有问题。

产能是另一本账。英特尔告诉客户年供应超50万颗，年产量目标100万颗。按50万颗算，200万颗要四年；按100万颗算，也要两年。

![交付年限：年供50万颗需4年，年产100万颗需2年](/images/intel-crescent-island-china-commitments/fig-02-delivery-years.jpg)

这还假设全部产能都给这三家，没有其他客户争抢，也没有爬坡、内存供应和出口审批问题。

2027年第二季度才量产，第一年更不能按100万颗算。100万颗是目标年产能，不是2027年的交付承诺。

供应链也要同步扩张。LPDDR5X避开了最紧张的HBM，但200万颗量级仍要提前锁定内存、封装和配套资源。

承诺和交付之间，隔着一整套工业生产体系。

## 承诺有多大约束力

采购意向、采购承诺、框架协议、正式订单、实际交付，是五个不同阶段。意向是表达兴趣，承诺是释放明确需求信号。

![承诺、订单、交付，还隔着两步](/images/intel-crescent-island-china-commitments/fig-03-three-steps.jpg)

承诺有没有法律约束力，要看具体协议。框架协议约了规模和价格，也不必然要求全部买完。正式订单同样可能带取消和延期条款。

路透没有公开协议，也没有披露三家各自的数量、付款条件、取消条款和最低采购义务。英特尔未确认客户身份，三家也未回应置评请求。

所以160亿至220亿美元是按数量和报价推算的潜在价值，不是英特尔确认的合同收入。

承诺对英特尔仍有价值。它能据此排生产计划、协调供应链、锁定内存，也能向其他客户证明产品被大云厂商看中。

英特尔CEO陈立武11月在SGLang峰会上说过，一家客户已承诺采购近22亿美元，另一家超大规模云客户预计跟进。他没说客户是谁。

如果三家中国巨头确实进入承诺阶段，英特尔就从单个客户验证，走向了大型客户群体的商业拓展。

## 出口管制是更大的变量

Crescent Island是美国企业设计销售的AI加速器，卖到中国要符合美国法律。客户愿意买，英特尔也不能单方面决定全部交付。

12月21日，美国国会通过《2026年出口管制现代化法案》，送交总统签署。法案含芯片追踪防转运、先进芯片出口许可等要求。

法案是否签署、细则怎么落到Crescent Island上，还要看后续执行。这一条，足以改变200多万颗承诺的兑现节奏。

中国也在推动算力国产化，国内厂商同样在争这三家的采购。进口政策或国产芯片竞争力一变，采购结构就可能调整。

英特尔要同时满足三个条件：产品能进生产环境，产能按计划兑现，跨境供应持续进行。任何一个出问题，承诺都会变。

## 占位，还是真看中

提前锁定供应已经是AI基础设施竞争的一部分。预算再足，拿不到加速器，数据中心就建不起来。

承诺也能换谈判空间。英伟达供应不确定时，客户让其他供应商相信需求真实，才可能拿到好价格和优先供货。

但把英特尔只当谈判工具，也低估了推理市场的变化。智能体、长上下文和实时推理在扩大，数据中心需要的芯片不止一种。

不同价格、功耗、显存和部署方式的设备，都有位置。英特尔在细分场景站稳，就有机会拿长期订单。

它最大的坎是软件生态。CUDA的模型、算子、推理框架和开发工具已经成型，客户买GPU，买的是一整套验证过的环境。

英特尔要让客户证明：模型能迁移，推理性能达标，集群稳定运行，维护成本可接受。这比规格表难得多。

采购决策最后落到单位有效算力成本。芯片便宜两成，若要更多服务器和更复杂的适配运维，未必划算。

反过来，它若能接住一部分英伟达供不稳的推理任务，性能不是最强也有采购价值。

AI芯片市场正在从单一供应商主导，走向多供应商竞争。客户更看重供应链安全、价格谈判和架构组合。

英特尔想借CPU客户基础进加速器市场，中国巨头想降低对单一厂商的依赖。双方利益在这个时间点交汇。

但这不等于英特尔已经是英伟达的真正对手。它先要完成从产品展示到大规模交付的跨越。

## 接下来盯四件事

一是正式订单。三家是否公开采购，有没有明确数量和交付周期的订单。

二是实际产能。2027年第二季度能否如期量产，年供应能否从50万颗爬到100万颗。

三是实际性能。真实推理场景的吞吐量、显存利用率、能耗和单位Token成本，能否跟英伟达产品竞争。

四是出口许可。美国政策是否允许持续对华交付，中国客户能否拿到稳定供应。

![接下来盯四件事：正式订单、实际产能、实际性能、出口许可](/images/intel-crescent-island-china-commitments/fig-04-four-indicators.jpg)

这四件事，比200亿美元的潜在数字更能决定英特尔在AI市场的未来。

对英特尔，拿到承诺只是开始。对三家巨头，锁定第二来源也只是供应问题的一部分。

真正的考验，是2027年把承诺变成机房里真实运行的算力。

**一颗芯片卖出去，证明的是客户愿意买；一百万颗芯片按时交付，才证明这门生意真正成立。**

## 参考来源

1. [Reuters：Intel wins major China AI chip commitments as Nvidia falters，2026年12月22日](https://www.reuters.com/world/china/intel-wins-major-china-ai-chip-commitments-nvidia-falters-2026-12-22/)
2. [TechTarget：Intel reportedly lands up to $22B in China AI chip commitments](https://www.techtarget.com/news/intel-reportedly-lands-up-to-22b-in-china-ai-chip-commitments/886619/)
3. [Tom's Hardware：Crescent Island技术规格、产能与供应链分析](https://www.tomshardware.com/tech-industry/artificial-intelligence/intel-reportedly-lands-up-to-usd22-billion-in-crescent-island-ai-gpu-commitments-from-chinese-cloud-giants-alibaba-bytedance-and-tencent-said-to-want-over-two-million-accelerators)
4. [Business Standard转载路透：Intel secures major AI chip commitments in China as Nvidia falters](https://www.business-standard.com/world-news/intel-secures-major-ai-chip-commitments-in-china-as-nvidia-falters-126122200619_1.html)
5. [ServeTheHome：Intel Crescent Island 160GB to 480GB LPDDR5X AI GPU at Hot Chips 2026](https://www.servethehome.com/intel-crescent-island-160gb-to-480gb-lpddr5x-ai-gpu-at-hot-chips-2026/)
6. [Calcalist/CTech：Intel CEO reveals nearly $2.2 billion order for its AI GPU](https://www.calcalistech.com/ctechnews/article/5ktcs698b)
7. [Nextgov：Congress passes AI chip export controls package](https://www.nextgov.com/artificial-intelligence/2026/12/congress-passes-ai-chip-export-controls-package/417940/)

*信源说明：200多万颗采购承诺及客户身份主要来自路透社三名匿名知情人士。相关协议未公开，正式订单、约束力和具体客户采购数量仍未得到独立证实；路透报道中对是否已正式下单存在两种说法。*

---
title: "DMIT 订购全流程：电信选 Pro、联通移动选 EB"
slug: "dmit-ordering-guide"
date: "2026-12-17"
description: "DMIT 洛杉矶 Pocket 两款同价同配置，差在线路：Pro 与 EB 怎么按自家宽带选，价格、流量、退款与换 IP 规则按官方页面核实。"
category: "基线文档"
tags: ["基线", "VPS", "DMIT", "服务器"]
author: "Muse"
camp: "server"
series: "why-three-vps"
stage: "order"
keywords: ["DMIT", "Pro", "EB", "Pocket", "洛杉矶", "换IP"]
updated: "2026-12-17"
---

本文是[手记 02《为什么我只推荐这三款 VPS》](/blog/why-three-vps)的订购篇：决定买 DMIT 之后，Pro 和 EB 选哪条。买回来之后装什么，见[《VPS 买回来先装什么》](/blog/vps-first-setup-ssh)；另一款的订购篇见[《搬瓦工订购全流程》](/blog/bandwagonhost-ordering-guide)。

## 先分清：Pro 和 EB 不是高配低配，是两条线路

DMIT 洛杉矶 AS3 平台有两条线路系列。Pro（Premium）：官方称走 Tier 1 加精品 transit（含自有骨干），提供 CN2 GIA 等中国优质路由，并与中国电信 AS4809、中国联通 AS9929、中国移动国际 AS58807 直接对等，定位最低延迟与最稳定。EB（Eyeball）：官方称走 Tier 1 加 CMIN2/CMI 等中国 eyeball 网络的尽力而为路由，明确不带 Premium 同等级别的优质路由保证，但优于纯 Tier 1。

一句话选法：家里是电信宽带，选 Pro；联通或移动宽带，选 EB。理由：CN2 GIA 本质是电信的精品线路，联通、移动的流量绕道电信回程，未必比走自家 9929 / CMIN2 的 eyeball 路由更优——EB 正是为联通、移动用户设计的这一档，流量还多一倍（见下节）。CN2 GIA、9929、CMIN2 标记怎么看，见[《三网线路 CN2 GIA / 9929 / CMIN2 怎么看》](/blog/china-telecom-routes-cn2-gia-9929-cmin2)。官网没有公布逐运营商的回程对照表，上面的对等名单不等于逐网保证，买前能测则测。

![Pro 与 EB 选法总览图卡](/images/dmit-ordering/01-overview.png)

*图卡由慕岚奈整理，数据来源 dmit.io 官方页面，2026-12-17 核查。*

## 两款 Pocket：同价同配置，EB 流量多一倍

2026-12-17 核查官网价格页：LAX.AS3.Pro.Pocket 与 LAX.AS3.EB.Pocket 均为 2 核、2 GB 内存、40 GB SSD、4 Gbps 端口，月付 17.90 美元。差别在月流量：Pro 1500 GB，EB 3000 GB。也就是说，联通/移动用户选 EB 不仅线路对口，流量还多一倍；电信用户为 CN2 GIA 优先的线路接受一半流量。

库存提醒：核查时官网价格页两款均显示可订（Order Now 可点），但本站库存监控同日早些时候的快照显示无货，两处不一致——监控页「有货 / 缺货 / 未知」怎么读，见[《VPS 库存怎么看》](/blog/vps-stock-monitor-guide)。DMIT 洛杉矶款经常缺货，以官网下单页实时状态为准；价格页脚注亦称价格可能未及时更新、仅供参考。价格页还提示 LAX AS3 仍在建设中，部分时段可能出现次优路由。

![两款 Pocket 同价不同流量图卡](/images/dmit-ordering/02-pricing.png)

*图卡由慕岚奈整理，数据来源 dmit.io 价格页，2026-12-17 核查。*

## 下单与支付

在官网价格页依次选 Los Angeles、Premium 或 Eyeball、平台 AS3，再选 Pocket 档下单。官方文档实查提及的支付方式有 PayPal 与信用卡（Stripe 处理）；完整支付清单官网公开页未列，支付宝等是否支持下单页为准，不要假设。

## 退款与换 IP：规则比搬瓦工紧

退款：新订单 3 天内可全额退款，30 天内可按剩余时长比例部分退款，超过 30 天不退；续费订单不适用，已用流量超限、违规、IP 被封等情形受限。经工单申请、原路退回。

换 IP：免费换需同时满足购买满 7 天、距上次申请至少 15 天、ICMP 与全部 TCP 端口均被封、剩余有效期至少 7 天；开通时 IP 即被封可工单免费换。不满足条件可付费换，5 美元/次，IP 随机分配、不可指定网段、不可转移、换后不可逆。多数套餐不支持加购额外 IP，IPv6 默认 /64。跨机房迁移的公开规则官网未公布，不要假设能换。

![退款与换 IP 规则图卡](/images/dmit-ordering/03-rules.png)

*图卡由慕岚奈整理，数据来源 docs.dmit.io，2026-12-17 核查。*

## 154 段 IP 退役：老用户注意

官方公告：154 开头的 Cogent IP 自 2026-12-01 起每 IP 每月加收 1 美元；2026-11-30 更新决定不再保留该段 IP，2026 年 12 月内首批退役、2027 年 3 月前全部淘汰，现用地址将被重新分配，预付费用按公告退还或抵扣。新购用户一般不涉及；手里有 154 段地址的，留意官方通知，换 IP 后记得更新解析与白名单。

## 下单前核查清单

1. 先看自家宽带：电信选 Pro.Pocket，联通/移动选 EB.Pocket。
2. 确认是洛杉矶 AS3 平台，月付 17.90 美元，流量 Pro 1500 GB / EB 3000 GB。
3. 库存以官网下单页为准，缺货就蹲补货，不要买错系列凑合。
4. 支付方式下单页确认，文档实查为 PayPal 与信用卡。
5. 退款窗口记牢：3 天全额、30 天比例，试用别拖。
6. 买回来按[《VPS 买回来先装什么》](/blog/vps-first-setup-ssh)先做 SSH 加固。

## 资料核查

2026-12-17 核查 DMIT 官方页面：价格页 https://www.dmit.io/pages/pricing （两款 Pocket 价格/配置/可订状态）、首页与洛杉矶机房页（Premium/Eyeball 线路说明）、退款文档 https://docs.dmit.io/guide/faq/refund 、账单文档 https://docs.dmit.io/guide/faq/billing 、IP 文档 https://docs.dmit.io/guide/faq/ip 、154 段 IP 公告 https://dmit.news/2026-09-10-transition-to-self-managed-ip-addresses 。官网未公布逐运营商回程对照表、完整支付清单与跨机房迁移规则，文中已如实标注；库存与价格以官网下单页实时显示为准。

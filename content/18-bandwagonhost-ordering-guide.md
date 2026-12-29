---
title: "搬瓦工订购全流程：选机房、看线路与下单核查"
slug: "bandwagonhost-ordering-guide"
date: "2026-12-16"
description: "搬瓦工 E-Commerce 40G 订购前核查：三网优化机房名单、季付价格、免费迁机房、30 天退款条件与支付方式，全部按官方页面核实。"
category: "基线文档"
tags: ["基线", "VPS", "搬瓦工", "服务器"]
author: "Muse"
camp: "server"
series: "why-three-vps"
stage: "order"
keywords: ["搬瓦工", "BandwagonHost", "E-Commerce", "迁机房", "退款"]
updated: "2026-12-16"
---

本文是[手记 02《为什么我只推荐这三款 VPS》](/blog/why-three-vps)的订购篇：决定买搬瓦工之后，下单页上怎么选才不选错。买回来之后装什么，见[《VPS 买回来先装什么》](/blog/vps-first-setup-ssh)。

## 先分清：同是 40G，两款不是一回事

官网首页有一款「40G KVM VPS」，半年付 52.99 美元、1 Gbps 端口；E-Commerce 线的 40G 是另一款，2.5 Gbps 端口、季付 89.99 美元起。名字都带 40G，下单前先确认自己在 E-Commerce 分类里。

E-Commerce 40G（官方名 SPECIAL 40G KVM PROMO V5 - CN2 GIA ECOMMERCE）配置：3 核 CPU、2 GB 内存、40 GB SSD、月流量 2000 GB、2.5 Gbps 端口、1 个 IPv4、含 IPv6，带免费自动备份与免费快照。价格：季付 89.99 美元、半年付 169.99 美元、年付 299.99 美元；这一档没有月付，最短就是季付。核查当天洛杉矶两个三网机房均有货，库存随时变，下单页为准；缺货时怎么蹲补货，见[《VPS 库存怎么看》](/blog/vps-stock-monitor-guide)。

![E-Commerce 40G 配置与价格图卡](/images/bandwagon-ordering/01-ecommerce-40g.png)

*E-Commerce 40G 配置与价格，Muse 按 bandwagonhost.com 官方订购页整理（2026-12-16 核查），下单前以官网为准。*

## 选机房：认准三网标注

同是 E-Commerce，不是每个机房都带三网优化线路。订购页每个机房有一行线路标注，电信、联通、移动三家都要优化，认准同时写明 China Telecom CN2 GIA、China Mobile CMIN2、China Unicom Premium 的机房。2026-12-16 核查时符合的是：洛杉矶 USCA_6、洛杉矶 USCA_9、圣何塞 USCA_SJC5、纽约 USNY_8、温哥华 CABC_6。CN2 GIA、9929、CMIN2 这些标记怎么看，见[《三网线路 CN2 GIA / 9929 / CMIN2 怎么看》](/blog/china-telecom-routes-cn2-gia-9929-cmin2)。

提醒一句机房位置：名单里纽约在美国东部、温哥华在加拿大，都不是美西，延迟与到美国服务的链路都不如洛杉矶、圣何塞。按[手记 02](/blog/why-three-vps)「机房选美西」的标准，优先洛杉矶 / 圣何塞，纽约、温哥华只作美西缺货时的备选。

容易选错的例子：洛杉矶 USCA_2 标注的是普通互联（peering），不是三网优化；阿姆斯特丹是 CTGNet 而非 CN2 GIA；迪拜只有 CN2 GIA 与 CMIN2、缺联通优化。只看城市名不看标注，是最常见的坑。

![三网优化机房名单图卡](/images/bandwagon-ordering/02-datacenters.png)

*同时带 CN2 GIA、CMIN2、China Unicom Premium 的机房名单，Muse 按 bandwagonhost.com 官方订购页标注整理（2026-12-16 核查）。*

## 下单与支付

选好机房与周期后进购物车结算。结算页支持四种支付：PayPal、信用卡（Stripe）、银联、支付宝。没有微信支付，也没有加密货币选项（核查当天结算页显示）。

## 买错了怎么办：迁机房与退款

迁机房：官方写明 VPS 可随时在机房间免费迁移、不丢数据，KiwiVM 面板里自助操作；但个别机房的迁入迁出可能不可用。迁移后 IP 是否变化，官方页面未写明，不要假设不变，迁之前先确认业务能否承受 IP 变化。

退款：30 天退款保证只适用于新订单的首笔付款，续费、升级、附加项不退；须在下单 30 天内申请；已用流量须少于月流量额度的 10%（40G 档即少于 200 GB）；账户无欠费、无违规、IP 未进黑名单、付款未被争议或拒付。退款后服务立即终止。也就是说，试用期别跑满流量，先小流量测线路。


## 下单前核查清单

1. 在 E-Commerce 分类，不是首页 52.99 美元那款 40G。
2. 机房标注同时含 CN2 GIA、CMIN2、China Unicom Premium，且优先美西（洛杉矶 / 圣何塞），纽约、温哥华非美西。
3. 接受季付起步（89.99 美元），没有月付。
4. 支付方式在 PayPal、信用卡、银联、支付宝之内。
5. 前 30 天流量控制在 200 GB 以内，保留退款资格。
6. 买回来按[《VPS 买回来先装什么》](/blog/vps-first-setup-ssh)先做 SSH 加固。

## 资料核查

2026-12-16 核查 bandwagonhost.com 官方页面：E-Commerce 订购页（洛杉矶 USCA_6/USCA_9 等机房页）、套餐配置页、服务条款（30 天退款条件）、结算页（支付方式）、首页（KiwiVM 功能与另一款 40G 的区分）。价格、库存与机房标注以官网下单页实时显示为准；迁移后 IP 是否变化官方未写明，文中已如实标注。

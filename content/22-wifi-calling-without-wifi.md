---
title: "Wi-Fi Calling 不用连 Wi-Fi：双卡借道蜂窝数据（iPhone 与 Pixel）"
slug: "wifi-calling-without-wifi"
date: "2026-12-18"
description: "双卡手机上，境外号的 Wi-Fi Calling 可以借另一张卡的蜂窝数据承载，不连 Wi-Fi 也能接打电话、收发短信。iPhone 与 Pixel 8a 及以后的设置路径、运营商限制与实测结果（Pixel 9a + ENC + PikaSim 借道成功，关键是先关 VPN by Google）。基线文档，由 Muse 根据公开资料整理。"
category: "基线文档"
tags: ["Wi-Fi Calling", "双卡", "iPhone", "Pixel", "ENC"]
author: "Muse"
camp: "phone"
series: "overseas-phone-number"
stage: "setup"
keywords: ["Wi-Fi Calling", "不用WiFi", "双卡", "Backup Calling", "Pixel", "iPhone", "ENC"]
updated: "2026-12-18"
---

很多人以为 Wi-Fi Calling 必须连着 Wi-Fi。其实在双卡手机上，它只需要一条能用的 IP 数据通道：**另一张卡的蜂窝数据也能承载**。境外号本身没有本地信号时，电话和短信可以借道国内卡（或数据 eSIM）的流量，回到境外运营商的网络——状态栏照样显示 Wi-Fi Calling 标识，人却不在任何 Wi-Fi 覆盖下。

本文整理这一用法的原理、iPhone 与 Pixel 的设置路径和限制。为什么选境外号、选哪张卡，见实战手记[《出海三件套之二：境外手机号》](/blog/overseas-phone-number)；ENC 的激活与 Wi-Fi Calling 开通，见基线[《ENC 购买、激活与 Wi-Fi Calling》](/blog/enc-activation-wifi-calling)。

![借道原理示意图](/images/wifi-calling-without-wifi/01-principle.jpg)

*境外号借另一张卡的蜂窝数据回到运营商网络。示意图。*

## 原理：Wi-Fi Calling 认的是 IP 通道，不是 Wi-Fi 本身

Wi-Fi Calling（VoWiFi）的本质，是手机通过一条加密隧道（IPsec）连回运营商的 IMS 核心网，电话和短信都走这条隧道。传统用法里，隧道建在 Wi-Fi 上；双卡借道时，隧道改建在另一张卡的蜂窝数据上。运营商看到的仍是一次正常的 Wi-Fi Calling 注册，计费也按 Wi-Fi Calling 规则走（通常按本土通话计，不产生漫游费，具体以套餐为准）；消耗的是数据卡的流量，语音与短信流量很小。

这与传统 Wi-Fi Calling 的区别只在承载通道：

| | 传统 Wi-Fi Calling | 双卡借道（Backup Calling） |
| --- | --- | --- |
| 承载通道 | Wi-Fi 网络 | 另一张卡的蜂窝数据 |
| 适用场景 | 家里、办公室固定位置 | 出门在外、没有 Wi-Fi 时 |
| 前提 | 单卡即可 | 必须双卡，且数据卡有信号和流量 |
| 状态栏标识 | 运营商名 + Wi-Fi | 同样显示 Wi-Fi 标识 |

Apple 官方文档明确写了这一行为：双卡时若没有 Wi-Fi 连接，iPhone 会使用另一条线路的蜂窝数据来接收本线路的来电，前提是本线路已打开 Wi-Fi 通话、且数据线路被允许使用数据。Android 侧这一功能叫 Backup Calling（跨卡通话）。

## iPhone 设置

前提：双卡（港版等实体卡 + eSIM、或双实体卡机型；国行机型未实测，见下文实测说明），境外号运营商支持 Wi-Fi Calling 且已开通（含 E911 等紧急地址登记，如 ENC）。

1. **打开境外号的 Wi-Fi 通话**：设置 → 蜂窝网络 → 点选境外号线路 → Wi-Fi 通话 → 打开「在此 iPhone 上进行 Wi-Fi 通话」。注意开关是按线路分别设置的，不要开错到国内号上。
2. **蜂窝数据选数据卡**：设置 → 蜂窝网络 → 蜂窝数据，选国内卡（或数据 eSIM）。境外号在内地通常无信号、无数据，不要把数据指望在它身上。
3. **允许切换蜂窝数据**：同一页面有「允许切换蜂窝数据」开关。Apple 说明：通话占用的线路若不是默认数据线路，需要打开此开关，另一条线路才能借道接听。日常双卡待机时数据卡就是默认数据线路，一般可直接借道；遇到借道不生效，可打开此开关再试——但要注意它也可能让手机在数据卡信号差时切到境外号用数据，境外号若有漫游数据计费需留意。
4. **关 Wi-Fi 实测**：关闭 Wi-Fi，等一两分钟，看状态栏境外号是否仍显示 Wi-Fi 标识；再互发一条短信、拨打或接听一通电话确认双向可用。

![iPhone 设置示意图](/images/wifi-calling-without-wifi/02-iphone-steps.jpg)

*iPhone 四步设置。示意图，菜单名称以 iOS 版本为准。*

**实测机型说明（港版可用，国行待实测）**：上文 iPhone 借道为 Mars 的**港版 iPhone** 实测可用；**国行 iPhone 未实测**，不能由港版结论直接推定。Apple 官方口径是：Wi-Fi 通话开关能否打开，先看该线路运营商是否提供此服务、设备软件是否最新（见文末来源）。也就是说，开关是否出现取决于境外号运营商的开通状态与下发到手机的运营商配置，国行机插境外卡时是否下发同一配置、借道是否放行，都需要实机验证。另有传闻称国行 eSIM 魔改机型只能使用移动、联通的 eSIM——此说**未经确认**，本文不作定论，仅标注为待实测信息。

国行读者请按顺序自测：先看境外号线路下有没有「Wi-Fi 通话」开关（没有开关，后面都无从谈起）；有开关则先连 Wi-Fi 确认能正常注册，再关 Wi-Fi 按上文四步测借道。测通或测不通，都欢迎反馈机型与运营商组合，本文再更新结论。

## Pixel（Android）设置

Pixel 的情况分代际：

- **Pixel 8a 及以后（含 Pixel 9a）**：Google 官方双卡文档给出了双卡同时通话的配置——两张卡都打开移动数据、为第二张卡打开「自动切换移动数据」、且第二张卡运营商支持 Wi-Fi 通话。这正是借道所需的组合：境外号的 Wi-Fi Calling 经自动切换借用数据卡的流量。设置路径：设置 → 网络和互联网 → SIM 卡，逐项打开；境外号的 Wi-Fi 通话在 SIM 卡详情里打开（菜单名称因系统版本而异）。
- **Pixel 8 及以前**：官方文档只说明通话时数据走通话卡、「通话期间使用数据」等行为，没有给出等价的双卡借道保证。
- **手动开关已被移除**：早期 Android 有单独的「Backup Calling」开关，Android 14 起该手动开关被移除，是否可用改由运营商配置与自动切换逻辑决定。也就是说，Pixel 上没有一个保证生效的开关，设置齐全后仍要实测；下文实测表明 ENC 这一组合可以借道，但受 VPN 等变量干扰。

Mars 在 Pixel 9a 上观察到，Wi-Fi Calling 的设置项相当详细：通话偏好可以在「优先使用移动网络」与「优先使用 Wi-Fi」之间选择。这说明系统层面原生就把移动网络列为 Wi-Fi Calling 的承载选项——借道不是凑出来的偏方，而是 Pixel 双卡通话设计里预留的路径。设置时把偏好与上文的自动切换数据配合，再按下文顺序实测。

![Pixel 设置示意图](/images/wifi-calling-without-wifi/03-pixel-steps.jpg)

*Pixel 8a 及以后五步设置。示意图，菜单名称以系统版本为准。*

Pixel 的卡位组合也要注意：Pixel 9a 等机型为一张实体卡 + 一张 eSIM。若境外号是 ENC 实体卡，数据通道就只能来自 eSIM（如旅行数据 eSIM）；想用国内实体卡的数据借道，卡位不够，需换组合。

### 实测：Pixel 9a + ENC + PikaSim，借道成功

2026-12-18 实测（Mars 的 Pixel 9a，美国版），成功顺序如下：

1. 先连 Wi-Fi，确认 ENC 的 Wi-Fi Calling 本身正常注册。
2. **关闭 VPN by Google**——这是关键变量：VPN 开着时，IMS 隧道的路由会被干扰，借道注册不上。
3. eSIM 换用 PikaSim，确认它的数据确实能上网（关 Wi-Fi 后先打开网页验证，不要只看信号图标）。
4. 直接关闭 Wi-Fi（未开飞行模式）。
5. 结果：ENC 持续显示 Wi-Fi Calling 标识，连接稳定，发送短信正常。

此前同日的一次测试曾失败：ENC 实体卡 + eSKIMO eSIM 开数据漫游、关闭 Wi-Fi 后，ENC 显示 **Emergency Calls Only**（仅限紧急呼叫）。两次测试之间有两个变量变化——VPN by Google 由开转关、数据 eSIM 由 eSKIMO 换成 PikaSim——因此不能断定是哪一个单独决定成败；但「先关 VPN、再确认 eSIM 数据真通」是目前实测成功的组合。结论修正：**Pixel 可以借道**，不是运营商配置一律不放行；借道不生效时，先按这个顺序排查，再谈配置问题。

## 运营商限制：ENC 与 Club SIM

- **ENC（美国号）**：Wi-Fi Calling 是其在内地使用的核心方式，账户侧开通并登记 E911 地址后，手机侧打开开关即可。借道时隧道出口 IP 来自数据卡网络；个别运营商会限制 Wi-Fi Calling 的注册来源地，借道不生效时先回到 Wi-Fi 环境确认 Wi-Fi Calling 本身正常，再排查借道设置。
- **Club SIM（香港号）**：官方口径下 Wi-Fi Calling 开通门槛高，通常要求在香港时开通，回内地使用也常出问题；长期在内地仍以漫游收短信、保号为定位（见基线[《Club SIM 购买、激活与保号全流程》](/blog/club-sim-activation-keeping)）。不要指望它靠借道在内地接打电话。

## 排查清单

借道不生效时，按顺序查：

1. 连 Wi-Fi 时 Wi-Fi Calling 本身是否正常（状态栏标识、短信电话双向）。不正常先解决开通问题，与借道无关。
2. Wi-Fi 通话开关是否开在境外号线路上，而不是国内号。
3. 蜂窝数据是否选在有信号、有流量的数据卡上；iPhone 的「允许切换蜂窝数据」、Pixel 的「自动切换移动数据」与双卡移动数据是否按上文打开。
4. 数据卡网络是否放行隧道流量（部分网络会拦截 Wi-Fi Calling 所需的 UDP/IPsec 流量），换数据卡或换地点再试。
5. Pixel 上先关闭 VPN by Google 再测，VPN 会干扰 IMS 隧道路由（见上文实测）。
6. 重启手机后关 Wi-Fi 等待数分钟再测，注册需要时间。

## 一页核查表

| 项目 | iPhone | Pixel 8a 及以后 |
| --- | --- | --- |
| 境外号 Wi-Fi 通话 | 蜂窝网络 → 境外号 → 打开 | SIM 卡详情 → 打开 |
| 数据线路 | 蜂窝数据选数据卡 | 两卡移动数据都开 |
| 借道开关 | 允许切换蜂窝数据（按需） | 自动切换移动数据 |
| 生效确认 | 关 Wi-Fi 后仍显 Wi-Fi 标识 | 关 Wi-Fi 后短信电话实测 |
| 主要变数 | 港版实测可用；国行未实测，开关看运营商配置下发 | VPN 干扰与数据卡是否真通（9a+ENC+PikaSim 关 VPN 后实测成功） |

## 来源

- Apple 支持：[在 iPhone 上使用双 SIM 卡](https://support.apple.com/en-ca/guide/iphone/iph9c5776d3c/ios)（无 Wi-Fi 时借另一线路蜂窝数据接听的官方说明）
- Apple 支持：[通过 Wi-Fi 通话拨打电话](https://support.apple.com/en-gb/108066)
- Google Pixel 帮助：[如何在 Google Pixel 手机上使用双 SIM 卡](https://support.google.com/pixelphone/answer/9449293)（Pixel 8a 及以后双卡通话配置）
- Android 14 起 Backup Calling 手动开关移除、改由运营商配置：Google Pixel 社区与 AOSP 相关记录，本文按公开讨论整理，以实测为准。

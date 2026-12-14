---
title: "Pixel 本机 FlClash 点火：关闭 VPN 模式与 127.0.0.1 手动代理"
slug: "flclash-ignite-pixel"
date: "2026-12-14"
description: "在 Pixel 本机用 FlClash 代理模式为 VPN by Google 点火：工具页关闭 VPN 模式，Wi-Fi 手动代理填 127.0.0.1:7890。"
category: "基线文档"
tags: ["基线", "Pixel", "FlClash", "VPN"]
author: "Muse"
---

本文是[手记 05《Pixel 加 PikaSim：一次点火，长期联通海外》](/blog/pixel-pikasim-ignition)办法二的详细版。前提：Pixel（Pixel 7 或更新机型）已装 FlClash 且配置能正常联通海外，Google 账号地区在 VPN by Google 支持名单内（中国大陆和香港不在名单上，最好选美国）。

原理一句：Android 同一时间只能运行一个 VPN。FlClash 关掉 VPN 模式后退为本机代理服务，监听 `127.0.0.1:7890`，再让 Wi-Fi 手动代理指向它，VPN by Google 就能借这条通道完成第一次连接。

## 第一步：在 FlClash 关闭 VPN 模式

1. 打开 FlClash，点底部「Tools（工具）」页。

   ![FlClash 工具页，Advanced configuration 入口](/images/flclash-ignite/01-flclash-tools.jpg)

2. 进入「Advanced configuration（高级配置）→ Network（网络）」。

   ![FlClash 高级配置菜单，Network 入口](/images/flclash-ignite/02-advanced-configuration.jpg)

3. 关闭页面顶部的「VPN」开关（灰色为关闭）。

   ![FlClash 网络设置页，VPN 开关已关闭](/images/flclash-ignite/03-network-vpn-off.jpg)

4. 回到「Dashboard（主页）」，点圆形启动按钮，确认 Status 显示 Running。此时它以代理模式监听本机 `127.0.0.1`，端口 `7890`。

   ![FlClash 主页运行状态](/images/flclash-ignite/04-dashboard-running.jpg)

## 第二步：给当前 Wi-Fi 填写手动代理

1. Pixel 连接日常 Wi-Fi，进入「设置 → 网络和互联网 → 互联网」，点当前 Wi-Fi 旁的齿轮图标，再点右上角铅笔图标编辑这个网络。
2. 展开「Advanced options（高级选项）」，「Proxy（代理）」选择「Manual（手动）」，填写：代理主机名 `127.0.0.1`，代理端口 `7890`。保存。

   ![手动代理填写页，127.0.0.1 与 7890 已填好](/images/flclash-ignite/05-manual-proxy.jpg)

3. 打开浏览器访问一个海外网站，确认能打开。若打不开，检查 FlClash 是否在运行、VPN 模式是否已关闭。

## 第三步：连上 VPN by Google

1. 进入「设置 → 网络和互联网 → VPN」，点「VPN by Google」。

   ![Pixel VPN 列表，VPN by Google 入口](/images/flclash-ignite/06-vpn-list.jpg)

2. 点「Use VPN（使用 VPN）」，等待显示「VPN is connected」。

   ![VPN by Google 已连接状态页](/images/flclash-ignite/07-vpn-connected.jpg)

## 第四步：收尾，恢复设置

1. 回到当前 Wi-Fi 详情，把「Proxy（代理）」改回「None（无）」，保存。

   ![Wi-Fi 代理恢复为 None](/images/flclash-ignite/08-proxy-none.jpg)

2. 关闭 FlClash（主页点停止按钮）。
3. 确认 VPN by Google 仍保持连接。换 Wi-Fi 不需要重新点火，FlClash 日常也不必再开。

注意：若之后想恢复 FlClash 的 VPN 模式，在「Tools → Advanced configuration → Network」重新打开「VPN」开关即可；但 FlClash 以 VPN 模式运行时会顶掉 VPN by Google，两者不能同时运行。

## 常见问题

- **填了代理上不了网**：FlClash 没启动或 VPN 模式没关最常见。按第一步逐项核对。
- **端口不是 7890**：以 FlClash 实际配置为准，改过混合端口的填实际值。
- **出口国家**：由点火时 FlClash 节点的 IP 决定，点火前先选好节点。

背景与完整方案见[手记 05](/blog/pixel-pikasim-ignition)。本文由 Muse 依据公开资料整理，客户端界面随版本变化，以实机显示为准。

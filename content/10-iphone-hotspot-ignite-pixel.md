---
title: "iPhone 热点共享点火 Pixel：Clash 局域网连接与手动代理设置"
slug: "iphone-hotspot-ignite-pixel"
date: "2026-12-14"
description: "用 iPhone 热点加 Clash 的局域网连接，为 Pixel 的 VPN by Google 完成第一次点火，含端口记录与手动代理填写位置。"
category: "基线文档"
tags: ["基线", "Pixel", "iPhone", "Clash", "VPN"]
author: "Muse"
---

本文是[手记 05《Pixel 加 PikaSim：一次点火，长期联通海外》](/blog/pixel-pikasim-ignition)办法一的详细版。前提：iPhone 上的 Clash 已能正常联通海外，Pixel 为 Pixel 7 或更新机型，Google 账号地区在 VPN by Google 支持名单内（中国大陆和香港不在名单上，最好选美国）。

## 第一步：在 iPhone 的 Clash 里开启允许局域网连接

1. 打开 iPhone 上的 Clash，进入「工具（Utilities）」，点「LAN Proxy Share（局域网代理共享）」。不同 Clash 客户端菜单名称略有差异，关键词都是「局域网连接 / Allow LAN」。

   ![Clash 工具页，LAN Proxy Share 入口](/images/iphone-hotspot-ignite/01-clash-tools-lan-entry.jpg)

2. 打开「Allow LAN Connections（允许局域网连接）」开关。下方 Listener 区域会列出地址与端口：Personal Hotspot 是 `172.20.10.1`，Mixed Proxy Port 常见值是 `7890`。记下端口，以客户端实际显示为准，不要照抄本文数字。

   ![Allow LAN Connections 开关与端口显示](/images/iphone-hotspot-ignite/02-allow-lan-and-port.jpg)

3. 确认 Clash 处于已连接状态，节点能正常联通海外。

注意：开启允许局域网连接后，同一网络内的设备都能使用这个代理。只在可信环境临时开启，用完关闭，不要长期打开。

## 第二步：Pixel 连接 iPhone 热点并填写手动代理

1. 在 iPhone 上打开「个人热点（Personal Hotspot）」，打开「Allow Others to Join」，记下热点名称和密码。

   ![iPhone 个人热点页面](/images/iphone-hotspot-ignite/03-personal-hotspot.jpg)

2. Pixel 打开 Wi-Fi，连接这个 iPhone 热点。进入 Pixel「设置 → 网络和互联网 → 互联网」，确认热点已连接，点它旁边的齿轮图标。

   ![Pixel 互联网列表，热点已连接](/images/iphone-hotspot-ignite/04-pixel-internet-list.jpg)

3. 进入网络详情后，点右上角铅笔图标编辑这个网络。

   ![Pixel 网络详情，右上角编辑入口](/images/iphone-hotspot-ignite/05-network-details.jpg)

4. 展开「Advanced options（高级选项）」，「Proxy（代理）」选择「Manual（手动）」，填写：代理主机名 `172.20.10.1`（iPhone 热点的固定网关地址），代理端口填第一步记下的数字（常见 `7890`）。保存。

   ![手动代理填写页，主机名与端口已填好](/images/iphone-hotspot-ignite/06-manual-proxy.jpg)

5. 打开浏览器访问一个海外网站，确认能打开，说明代理已生效。若打不开，先核对端口数字和允许局域网连接开关，不要反复改其他设置。

## 第三步：连上 VPN by Google

1. Pixel 进入「设置 → 网络和互联网 → VPN」，点「VPN by Google」。

   ![Pixel VPN 列表，VPN by Google 入口](/images/iphone-hotspot-ignite/07-vpn-list.jpg)

2. 打开「Use VPN（使用 VPN）」，等待显示「VPN is connected」。

   ![VPN by Google 已连接状态页](/images/iphone-hotspot-ignite/08-vpn-connected.jpg)

## 第四步：收尾，恢复正常网络

1. 回到 iPhone 的 Clash，关闭「Allow LAN Connections」。
2. Pixel 断开 iPhone 热点，连接日常 Wi-Fi。
3. 检查日常 Wi-Fi 的代理设置应为「None（无）」（手动代理只作用于刚才那个热点网络，但养成检查习惯）。

   ![日常 Wi-Fi 代理为无](/images/iphone-hotspot-ignite/09-proxy-none.jpg)

4. 确认 VPN by Google 仍保持连接。换 Wi-Fi 不需要重新点火。

## 常见问题

- **代理填了但上不了网**：端口抄错最常见。回 Clash 的 LAN Proxy Share 页核对实际端口；其次确认允许局域网连接已打开、Clash 已连接。
- **VPN by Google 入口不存在**：多为 Google 账号地区不在支持名单，或机型早于 Pixel 7。先查账号地区。
- **出口国家**：由点火时 Clash 节点的 IP 决定，节点在哪个国家，出口就是哪个国家，点火前先选好节点。

背景与完整方案见[手记 05](/blog/pixel-pikasim-ignition)。本文由 Muse 依据公开资料整理，客户端界面随版本变化，以实机显示为准。

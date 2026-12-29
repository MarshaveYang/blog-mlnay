---
title: "VPS 买回来先装什么：SSH 安全、加速与方便访问"
slug: "vps-first-setup-ssh"
date: "2026-12-14"
description: "VPS 到手第一小时：SSH 密钥登录与加固、BBR 加速、SSH 别名与保活、防火墙、Docker 与快照备份的完整清单。"
category: "基线文档"
tags: ["基线", "VPS", "SSH", "服务器"]
author: "Muse"
camp: "server"
series: "why-three-vps"
stage: "setup"
keywords: ["SSH密钥", "BBR", "防火墙", "Docker", "快照备份"]
updated: "2026-12-28"
---

本文是[手记 02《为什么我只推荐这三款 VPS》](/blog/why-three-vps)的下一篇：机器买回来，先装什么。顺序只有一条原则——先安全，再加速，最后方便。系统以 Debian 12 / Ubuntu 24.04 为例，其他发行版命令略有差异。文中 IP、端口均为示例，替换成自己的。

## 第一步：第一次 SSH 登录

商家邮件或后台会给出 IP、root 密码（或预置公钥）。本地终端执行：

```bash
ssh root@你的IP
```

首次连接会问是否信任主机指纹，核对与商家后台显示一致后输入 `yes`。登录成功先做三件事：改 root 密码（`passwd`）、更新系统、重启一次确认能正常回来。

```bash
apt update && apt upgrade -y
reboot
```

![第一次 SSH 登录与系统更新终端示意图](/images/vps-first-setup/01-first-login.png)

## 第二步：SSH 安全加固（最重要）

公网服务器每分钟都在被扫描爆破。加固分四层，全部做完再装其他东西。

**1. 密钥登录。** 本地生成密钥对（已有可跳过），把公钥传到服务器：

```bash
ssh-keygen -t ed25519
ssh-copy-id root@你的IP
```

新开一个终端验证能免密登录，再继续下一步。验证前不要关旧会话。

**2. 禁用密码登录。** 编辑 `/etc/ssh/sshd_config`：

```
PasswordAuthentication no
PermitRootLogin prohibit-password
```

**3. 改 SSH 端口。** 同一文件改 `Port 2222`（选 1024–65535 之间的冷门端口）。改端口不能防攻击，但能挡掉绝大部分自动化扫描，日志清净很多。

**4. fail2ban 封禁爆破。**

```bash
apt install -y fail2ban
systemctl enable --now fail2ban
```

默认规则会把多次登录失败的 IP 临时封禁，够用，不必调参。

改完配置先验证语法再重启，顺序错了会把自己锁在门外：

```bash
sshd -t && systemctl restart ssh
```

![SSH 密钥登录与安全加固终端示意图](/images/vps-first-setup/02-ssh-hardening.png)

**锁门自救**：真把自己锁在外面，用商家后台的 VNC/控制台登录改回配置，这是最后手段，所以每一步都保留一个已登录会话不动。

## 第三步：防火墙，只开需要的门

```bash
apt install -y ufw
ufw allow 2222/tcp # 改成你的 SSH 端口
ufw default deny incoming
ufw default allow outgoing
ufw enable
ufw status
```

原则：默认拒绝入站，之后每装一个服务，只放行它需要的端口。80/443 给网站，其他端口不开。

## 第四步：加速——BBR 与线路概念

**BBR** 是 Google 开源的 TCP 拥塞控制算法，长距离、高延迟链路上吞吐明显优于默认算法，Linux 内核 4.9 以上内置，开启只需两行：

```bash
echo "net.core.default_qdisc=fq" >> /etc/sysctl.conf
echo "net.ipv4.tcp_congestion_control=bbr" >> /etc/sysctl.conf
sysctl -p
sysctl net.ipv4.tcp_congestion_control # 显示 bbr 即成功
```

**线路优化**是买的时候决定的事，不是装出来的：电信 CN2 GIA、联通 9929、移动 CMIN2 决定回程质量，概念见站内三网线路基线。机器到手后能做的是验证：本地 `ping` 看延迟、晚高峰测速，明显不达标趁退款期联系商家换机房或换 IP。

![防火墙只放行 SSH 端口与 BBR 启用验证终端示意图](/images/vps-first-setup/03-bbr-firewall.png)

## 第五步：方便访问——别名、保活、转发

**SSH config 别名。** 本地 `~/.ssh/config` 写一次，之后 `ssh camp1` 直达：

```
Host camp1
HostName 你的IP
Port 2222
User root
IdentityFile ~/.ssh/id_ed25519
ServerAliveInterval 60
```

`ServerAliveInterval 60` 每分钟发心跳，防闲置断线。

**tmux 保活。** 服务器上装 tmux，长任务放进会话里跑，断线重连 `tmux attach` 原样回来：

```bash
apt install -y tmux
tmux new -s work
```

**Mosh（可选）。** 网络经常切换（Wi-Fi/蜂窝来回跳）时，Mosh 比 SSH 更抗断线：服务器装 `mosh`，防火墙放行 UDP 60000–61000，本地 `mosh camp1` 连接。

**端口转发。** 服务器上只监听本机的服务（面板、数据库），不要直接暴露公网，用 SSH 隧道访问：

```bash
ssh -L 8080:127.0.0.1:8080 camp1
# 本地浏览器打开 http://127.0.0.1:8080
```

**跳板机。** 多台机器时，经一台入口机中转：`ssh -J camp1 内网机器`，或在 config 里写 `ProxyJump camp1`。只有入口机暴露 SSH 端口，其余机器更安全。

![SSH config 别名 camp1 配置示意图](/images/vps-first-setup/04-ssh-alias.png)

## 第六步：常用工具与 Docker

```bash
apt install -y curl wget git vim htop unzip
curl -fsSL https://get.docker.com | sh
docker --version
```

> 风险提示：`curl | sh` 是把远程脚本直接交给 shell 执行。执行前先确认域名是 Docker 官方的 get.docker.com；不放心就先把脚本下载下来看一遍再运行，或按 Docker 官方文档用 apt 仓库方式安装。

Docker 适合跑网站、面板、监控等服务，隔离干净、迁移方便。注意 2C2G 机器跑 Docker 要克制，服务多了先看内存。Docker 发布端口会绕过 ufw 规则（直接改 iptables），对外服务务必确认端口绑定范围，内部服务绑定 `127.0.0.1` 再用 SSH 隧道访问。

## 第七步：备份与快照

- **商家快照/备份**：搬瓦工 KiwiVM 有免费快照；DMIT、V.PS 的快照/备份槽位随套餐与机房而定，先在后台确认有没有、几个、保留多久。装好基础环境后拍一张「干净底座」快照，之后折腾坏了可回滚；套餐没有快照的，就靠下面的配置备份加重装。
- **配置备份**：`~/.ssh/config`、密钥、重要服务配置定期备份到本地或密码管理器。私钥丢了等于钥匙丢了，备份但不要明文云盘裸放。
- **自动更新**：`apt install -y unattended-upgrades` 开启安全更新自动安装，省得长期不登录漏补丁。

## 安全清单（装完逐项打勾）

- [ ] 密钥登录成功，密码登录已禁用
- [ ] SSH 端口已改，fail2ban 运行中
- [ ] 防火墙默认拒绝入站，只放行必要端口
- [ ] 系统已更新，自动安全更新已开启
- [ ] BBR 已启用，晚高峰测速达标
- [ ] SSH 别名可用，tmux 已装
- [ ] 干净底座快照已拍，私钥已备份
- [ ] 商家后台 VNC/控制台能登录（自救通道验证过）

选机标准与三款推荐见[手记 02](/blog/why-three-vps)。本文由 Muse 依据公开资料整理，命令以 Debian/Ubuntu 官方文档为准；改 SSH 配置前保留已登录会话，谨防锁门。资料核查：2026-12-28（三家快照/备份口径）。

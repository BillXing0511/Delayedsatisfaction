# Clawdbot (OpenClaw) 安装与设置教程

Clawdbot（现更名为 OpenClaw）是一个开源个人 AI 助手平台。它将大语言模型（如 Claude）连接到你日常使用的消息应用，包括 WhatsApp、Telegram、Discord、Slack、Signal 等。

## 目录

1. [前置条件](#前置条件)
2. [安装方式](#安装方式)
3. [初始化配置](#初始化配置)
4. [连接消息渠道](#连接消息渠道)
5. [配置 AI 模型](#配置-ai-模型)
6. [常用命令](#常用命令)
7. [常见问题](#常见问题)

---

## 前置条件

| 需求 | 说明 |
|------|------|
| **Node.js** | >= 22（推荐使用 LTS 版本） |
| **操作系统** | macOS / Linux / Windows (WSL2) |
| **硬件** | 最低 1 vCPU + 2GB RAM |
| **网络** | 需要持续在线（建议 24/7 运行） |

检查 Node.js 版本：

```bash
node --version
# 应输出 v22.x.x 或更高版本
```

> **Windows 用户注意**：不支持原生 Windows，必须使用 WSL2。

---

## 安装方式

### 方式一：npm 安装（推荐）

```bash
npm install -g clawdbot@latest
```

验证安装：

```bash
clawdbot --version
```

### 方式二：安装脚本

Clawdbot 提供自动检测操作系统、安装依赖并启动配置向导的安装脚本：

```bash
curl -fsSL https://get.clawd.bot | bash
```

### 方式三：Docker

```bash
git clone https://github.com/clawdbot/clawdbot.git
cd clawdbot
./docker-setup.sh
```

Docker 方式会自动构建镜像、运行初始化配置并启动 Gateway。启动后访问 `http://127.0.0.1:18789/` 并粘贴生成的 token。

---

## 初始化配置

安装完成后，运行交互式配置向导：

```bash
clawdbot onboard --install-daemon
```

向导将引导你完成以下步骤：

1. **Gateway 设置** — 配置本地网关服务
2. **工作空间设置** — 选择工作目录
3. **渠道设置** — 连接消息应用
4. **技能配置** — 启用/禁用 AI 功能

---

## 连接消息渠道

Clawdbot 支持以下消息平台：

| 平台 | 状态 |
|------|------|
| WhatsApp | 扫描二维码连接 |
| Telegram | 通过 Bot Token 连接 |
| Discord | 通过 Bot Token 连接 |
| Slack | OAuth 授权 |
| Signal | 通过 Signal CLI 连接 |
| iMessage | 通过 BlueBubbles 连接（仅 macOS） |
| Microsoft Teams | OAuth 授权 |
| Google Chat | API 连接 |
| WebChat | 内置，默认启用 |

### 示例：连接 WhatsApp

在配置向导中选择 WhatsApp，终端会显示一个二维码。用手机 WhatsApp 扫描即可完成连接。

### 示例：连接 Telegram

1. 在 Telegram 中找到 [@BotFather](https://t.me/BotFather)
2. 发送 `/newbot` 创建新 Bot
3. 获取 Bot Token
4. 在配置向导中粘贴 Token

---

## 配置 AI 模型

Clawdbot 本身不是 AI 模型，而是一个 **AI 网关**，需要连接模型提供商。

### 选项一：使用 Claude Code 订阅 Token

如果你有 Claude Max 或 Pro 订阅：

```bash
# 在另一个终端中运行
claude setup-token

# 将生成的 token 粘贴到配置向导中
```

### 选项二：使用 Anthropic API Key

1. 访问 [console.anthropic.com](https://console.anthropic.com)
2. 创建账号并添加支付方式
3. 生成 API Key
4. 在配置向导中粘贴 Key

> 费用约 $0.1–1 / 对话轮次，大多数人每天几美元。

### 选项三：使用其他模型提供商

Clawdbot 也支持 OpenAI、本地模型等其他提供商。

---

## 常用命令

```bash
# 启动 Gateway
clawdbot start

# 查看运行状态
clawdbot status

# 重新运行配置向导
clawdbot onboard

# 查看帮助
clawdbot --help

# 更新到最新版本
npm update -g clawdbot
```

---

## 常见问题

### Q: Clawdbot 和 OpenClaw 是什么关系？

Clawdbot 在 2026 年 1 月更名为 OpenClaw，两个名字指的是同一个项目。

### Q: 必须 24/7 运行吗？

如果想随时通过消息应用使用 AI 助手，是的。可以部署在云服务器、Mac Mini 或任何持续在线的设备上。

### Q: 数据安全吗？

Clawdbot 运行在你自己的设备上，数据不经过第三方服务器（除了你选择的 AI 模型 API）。你也可以选择本地模型，数据完全不离开设备。

### Q: 费用是多少？

Clawdbot 本身免费开源。费用取决于你使用的 AI 模型 API。如果已有 Claude Code 订阅，可以直接复用。

---

## 参考链接

- [GitHub 仓库](https://github.com/clawdbot/clawdbot)
- [官方文档](https://docs.openclaw.ai/start/getting-started)
- [官方网站](https://clawd.bot/)
- [5 分钟快速入门（英文）](https://help.apiyi.com/en/clawdbot-beginner-guide-personal-ai-assistant-2026-en.html)
- [DEV Community 教程（英文）](https://dev.to/ajeetraina/getting-started-with-clawdbot-the-complete-step-by-step-guide-2ffj)
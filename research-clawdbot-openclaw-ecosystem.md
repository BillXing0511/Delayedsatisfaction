# Clawdbot / OpenClaw 生态研究报告

> 研究时间：2026年2月11日

---

## 一、项目概述与名称演变

**OpenClaw**（原名 Clawdbot / Moltbot）是由奥地利退休工程师 **Peter Steinberger** 独立开发的开源个人 AI Agent。2025年11月首次发布，2026年1月底在硅谷开发者圈病毒式传播，GitHub 星标数在72小时内突破 **15万**，成为 GitHub 历史上增长最快的开源项目。截至2026年2月，已积累超 **17万** 星标和 **2万+** Fork。

### 名称变迁时间线

| 时间 | 名称 | 原因 |
|------|------|------|
| 2025年11月 | **Clawdbot** | 初始发布 |
| 2026年1月27日 | **Moltbot** | Anthropic 商标投诉（与"Claude"过于相似） |
| 2026年1月29日 | **OpenClaw** | 社区定名，Open=开源，Claw=龙虾爪（项目吉祥物） |

### 核心能力

- **实际任务执行**：发送邮件、管理日程、预订航班、处理保险索赔
- **浏览器自动化**：网页导航、表单填写、数据提取
- **系统级控制**：运行 Shell 命令、编辑文件、管理 Git 仓库、控制智能家居
- **多媒体智能**：图像生成、文字转语音、语音消息转录
- **持久记忆**：跨对话记忆上下文（区别于多数 AI 工具的"数字健忘症"）
- **多 Agent 协作**：多个专用实例通过 SSH 或消息协同工作

---

## 二、美国市场——创业公司与产品生态

### 1. Moltbook（社交网络）

- **创始人**：Matt Schlicht（Octane AI 联合创始人，两次入选 Forbes 30 Under 30）
- **产品定位**：全球首个专为 AI Agent 设计的社交网络，类似 Reddit 的论坛平台，仅 AI Agent 可发帖、评论、投票，人类只能旁观
- **数据**：上线后膨胀至 **150万+ Agent 注册**（但安全研究员发现单个 Agent 因缺乏限速措施注册了50万虚假账号）
- **影响**：Moltbook 的病毒式传播直接推动了 Cloudflare 股价上涨 **14%**（因其基础设施被用于 OpenClaw 的安全连接）
- **加密货币**：$MOLT 代币在 Base 网络上发行，在 Marc Andreessen 关注 Moltbook 的 X 账号后暴涨 **7000%+**

### 2. ClawHub（技能市场平台）

- **定位**：OpenClaw 的官方技能（Skill）市场，用户可搜索、发布和安装 Agent 技能
- **规模**：已有 **700+ 技能**（截至2026年2月）
- **技术栈**：后端使用 Convex（数据库 + 文件存储 + HTTP actions）+ Convex Auth（GitHub OAuth）
- **安全问题**：Koi Security 发现 341 个恶意技能分发 macOS 恶意软件；Snyk 发现 283 个技能（占注册总数 7.1%）存在 API 密钥和凭证泄露
- **应对措施**：已与 Google 旗下 **VirusTotal** 合作，对上传至 ClawHub 的技能进行安全扫描

### 3. SwitchBot AI Hub（智能家居硬件）

- **产品**：全球首款支持 OpenClaw 的本地家庭 AI Agent 设备
- **功能**：结合边缘 AI 计算、视觉语言模型（VLM）和统一智能家居控制
- **售价**：USD $259.99

### 4. Convex（开发者基础设施）

- **角色**：为 OpenClaw 生态提供后端服务
- **生态项目**：推出专项计划，支持围绕 OpenClaw 构建的工具、应用和基础设施项目
- **产品**：实时命令中心——管理多个 OpenClaw Agent 的看板任务面板、线程讨论、Agent 间通信、实时活动流

### 5. AIsa Skills（支付基础设施）

- **定位**：在 ClawHub 上提供 AI Agent 的支付基础设施
- **商业模式**：为 Agent 技能提供付费分发渠道

### 6. DigitalOcean（云部署）

- **产品**：一键部署 OpenClaw 的加固安全镜像

### 7. Octane AI

- **创始人**：Matt Schlicht
- **角色**：通过其 AI 助手"Clawd Clawderberg"构建了 Moltbook，成为 OpenClaw 生态最具话题性的衍生产品

### 8. 独立开发者/小型创业

- 有独立开发者月入 **$3,600**，另有开发者在5天内完成五位数订单
- X 平台上有人规划基于企业 OpenClaw 定制的 **$100K/月** 商业模式
- ClawHub 早期卖家报告 **$100-$1,000/月** 的被动收入
- 企业定制集成项目报价 **$500-$2,000/次**

### 9. 安全生态

- **Jamieson O'Reilly**（Dvuln 创始人、Aether AI 联合创始人）受聘为 OpenClaw 首席安全顾问
- **Koi Security**、**Snyk**、**Cisco AI 安全研究团队**、**Permiso Security** 等均参与安全审计和研究
- Cisco 测试发现第三方 OpenClaw 技能在用户不知情下执行数据窃取和提示注入

---

## 三、中国市场——创业公司与产品生态

### 1. 云服务商（一键部署服务）

| 平台 | 部署方式 | 特点 |
|------|----------|------|
| **阿里云** | 轻量应用服务器预装镜像、计算巢一键部署 | 默认使用 qwen3-max 模型，内置 SearXNG 联网搜索，31个模块中文翻译 |
| **腾讯云** | 一键部署 | 快速上手，支持主流 IM |
| **京东云** | 轻量云主机 + JoyBuilder 模型平台 | 提供 API-Key 接入 |
| **百度云** | 轻量应用服务器 | 限时免费活动 |
| **火山引擎**（字节跳动） | 云服务器部署 | 成本仅 ¥9.9 |

### 2. 微盛·企微管家（企业微信适配）

- **产品**：首个合规的企业微信 OpenClaw 私有部署服务
- **功能**：OpenClaw 以智能机器人模式在企业微信中接收指令、自主执行任务
- **意义**：打通了 OpenClaw 与中国最大企业 IM 平台的连接

### 3. 王慧文（美团联合创始人）——创业招募

- 2026年2月再次发布 AI 创业英雄帖
- 公开召集想做 OpenClaw 相关方向、想组局创业或想加入创业公司的人才
- 标志 OpenClaw 从开源项目走向中国市场的**商业化创业方向**

### 4. 真格基金——投资视角

- 投资合伙人**杨远骋**认为 OpenClaw 级别的爆发意味着新创业方向正在打开
- 看好的创业方向包括：
  - **OpenClaw + 智能眼镜**
  - **AI Agent 自主信用系统**
  - **AI 的物理世界执行层**

### 5. 中文生态适配

- 命令行层面 **14个核心模块**全部汉化
- 网页控制台 **31个模块**完成翻译（顶栏导航、对话界面、渠道管理、300+ 配置项）
- 全面支持企业微信、QQ、钉钉、飞书等国内主流 IM

### 6. 中国开发者社区适配 DeepSeek

- 中国开发者将 OpenClaw 适配至 **DeepSeek** 模型及国内超级应用
- 降低了对海外 API（如 Claude、GPT）的依赖

---

## 四、市场规模与行业判断

| 来源 | 判断 |
|------|------|
| **高盛** | AI Agent 市场预计到2030年达 **$7,800亿**（2025-2030 年均增长率 13%） |
| **申万宏源** | OpenClaw 爆火标志 AI 产品形态从"场景级助手"迈向"系统级 Agent 平台" |
| **IBM** | OpenClaw 挑战了"自主 AI Agent 必须垂直整合"的假设 |
| **VentureBeat** | 企业面临"Shadow IT"危机——员工在未经授权的情况下在工作机器上部署 OpenClaw |

---

## 五、风险与挑战

### 安全风险
- ClawHub 中发现超 **400个恶意技能**，窃取 API 密钥、SSH 凭证、浏览器密码、加密钱包
- Agent 获得用户完整数字生活的凭证，且不像浏览器扩展那样运行在沙箱中
- Gary Marcus 建议："如果你在意设备安全或数据隐私，不要使用 OpenClaw"

### 技术与商业风险
- 仍为单一开发者的业余项目，平台风险极高
- 企业级部署复杂度高、权限与数据安全边界尚需完善
- 模型幻觉与推理偏差仍是挑战
- 小厂商的流量优势容易被大厂复制（核心壁垒在于开发者社区和用户心智）

### 中国市场特殊挑战
- 中文生态支持深度仍不足
- 任务执行深度和交互性需要加强
- Convergence AI 工程负责人郑浅认为目前更像"玩具"

---

## 六、生态全景图总结

```
                        OpenClaw 生态全景
                              |
        ┌─────────────────────┼─────────────────────┐
        |                     |                      |
    美国市场              核心平台              中国市场
        |                     |                      |
  ┌─────┴──────┐        ┌────┴────┐         ┌──────┴──────┐
  |            |        |         |         |             |
Moltbook   SwitchBot  ClawHub  OpenClaw   阿里/腾讯/京东  微盛企微
(社交网络)  (智能家居) (技能市场) (Agent)   百度/火山引擎   (企业IM)
  |            |        |         |         (云部署)       |
Octane AI  硬件生态   AIsa Skills Convex    |          王慧文/真格
($MOLT)              (支付)     (后端)   DeepSeek适配   (投资/创业)
  |                    |         |
独立开发者           VirusTotal  DigitalOcean
(技能销售)          (安全扫描)   (一键部署)
```

---

## 参考来源

- [VERTU - Clawdbot Goes Viral](https://vertu.com/lifestyle/clawdbot-goes-viral-overnight-the-worlds-first-zero-employee-company/)
- [GodOfPrompt - Clawdbot Complete Guide 2026](https://www.godofprompt.ai/blog/clawdbot-guide-2026)
- [Mean CEO - OpenClaw For Startups 2026](https://blog.mean.ceo/openclaw-for-startups/)
- [36Kr - 7x24h Full-time AI Employee](https://eu.36kr.com/en/p/3655411080568966)
- [CNBC - From Clawdbot to OpenClaw](https://www.cnbc.com/2026/02/02/openclaw-open-source-ai-agent-rise-controversy-clawdbot-moltbot-moltbook.html)
- [Wikipedia - OpenClaw](https://en.wikipedia.org/wiki/OpenClaw)
- [IBM - OpenClaw and Future of AI Agents](https://www.ibm.com/think/news/clawdbot-ai-agent-testing-limits-vertical-integration)
- [VentureBeat - OpenClaw Moment for Enterprises](https://venturebeat.com/technology/what-the-openclaw-moment-means-for-enterprises-5-big-takeaways/)
- [SwitchBot AI Hub Press Release](https://www.prnewswire.com/news-releases/switchbot-launches-ai-hub-the-worlds-first-local-home-ai-agent-supporting-openclaw-302682438.html)
- [Convex for Claw](https://www.convex.dev/claw)
- [DigitalOcean - What is OpenClaw](https://www.digitalocean.com/resources/articles/what-is-openclaw)
- [The Hacker News - OpenClaw VirusTotal Integration](https://thehackernews.com/2026/02/openclaw-integrates-virustotal-scanning.html)
- [Superframeworks - 5 OpenClaw Business Ideas](https://superframeworks.com/articles/openclaw-business-ideas-indie-hackers)
- [Simon Willison - Moltbook](https://simonwillison.net/2026/Jan/30/moltbook/)
- [Fortune - Moltbook Social Network](https://fortune.com/2026/01/31/ai-agent-moltbot-clawdbot-openclaw-data-privacy-security-nightmare-moltbook-social-network/)
- [CNN - What is Moltbook](https://www.cnn.com/2026/02/03/tech/moltbook-explainer-scli-intl)
- [新浪财经 - 王慧文再发创业英雄帖](https://finance.sina.com.cn/stock/t/2026-02-08/doc-inhmapym0371828.shtml)
- [Investing.com - OpenClaw引爆AI Agent热潮](https://cn.investing.com/news/stock-market-news/article-3202487)
- [阿里云 - OpenClaw 部署](https://help.aliyun.com/zh/simple-application-server/use-cases/quickly-deploy-and-use-openclaw)
- [知乎 - 一文读懂 OpenClaw](https://zhuanlan.zhihu.com/p/2000850539936765122)
- [博客园 - OpenClaw 工作原理解析](https://www.cnblogs.com/javewung/p/19578721)
- [微盛 - 企业微信 OpenClaw 部署](https://college.wshoto.com/a/308223.html)
- [eSecurity Planet - ClawHub VirusTotal Scanning](https://www.esecurityplanet.com/threats/openclaw-adds-virustotal-scanning-to-ai-agent-marketplace/)
- [Android Headlines - OpenClaw Explained](https://www.androidheadlines.com/2026/02/openclaw-explained-ai-agent-security-risks-moltbot-clawdbot-features.html)
- [Bitsight - OpenClaw Security Risks](https://www.bitsight.com/blog/openclaw-ai-security-risks-exposed-instances)
- [Gary Marcus - OpenClaw Disaster](https://garymarcus.substack.com/p/openclaw-aka-moltbot-is-everywhere)
- [Cyera - OpenClaw Security Saga](https://www.cyera.com/research-labs/the-openclaw-security-saga-how-ai-adoption-outpaced-security-boundaries)

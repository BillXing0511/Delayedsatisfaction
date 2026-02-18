# 字节跳动 2026 春节 AI 模型发布总结

2026年马年春节期间，字节跳动密集发布了三款核心 AI 模型，被业界称为"三箭齐发"。

---

## 一、豆包大模型 2.0（语言模型，2月14日发布）

豆包大模型自2024年5月发布以来的首次跨代升级，定位为多模态 Agent 模型。包含 **Pro、Lite、Mini** 三款通用模型和 **Code** 模型。

### 定量 Benchmark

| 基准测试 | 豆包 2.0 Pro | 对比参考 |
|---------|-------------|---------|
| AIME 2025 | **98.3** | GPT 5.2: 96.7 (AIME26) |
| Codeforces Rating | **3020** | — |
| VideoMME | **89.5** | — |
| HLE-Text（人类最后考试）| **54.2（最高分）** | 大幅领先其他模型 |
| SuperGPQA | 超过 GPT 5.2 | 科学领域与 Gemini 3 Pro、GPT 5.2 相当 |
| HealthBench | **第一名** | — |
| Putnam Bench | 超越 Gemini 3 Pro | — |
| BrowseComp | 77.3 | — |
| τ²-Bench (Retail) | 90.4 | — |
| τ²-Bench (Telecom) | 94.2 | — |
| Terminal Bench | 55.8 | — |
| LMSYS Chatbot Arena | 文本第6、视觉第3 | — |
| IMO/CMO/ICPC | **金牌** | — |

### 定价

- Pro 32k：输入 3.2 元 / 百万 tokens，输出 16 元 / 百万 tokens
- Lite：输入 0.6 元 / 百万 tokens
- 相比 GPT 5.2 **便宜约 10 倍**

### 用户与外界评价

- C端用户反馈积极，有用户称其"预判了我的预判"，代码能力实测"惊艳"
- 豆包 App C端日活过亿，火山引擎模型服务国内份额第一，日均 Token 调用量与 OpenAI/Google 同档
- 有观点认为"豆包在国内消费者端碾压其他所有竞争对手"
- 不足：在交互创意性方面（如网页互动效果）不如 Claude 和 Gemini 丰富

---

## 二、Seedance 2.0（视频生成模型，2月7日上线内测 / 2月12日正式发布）

### 核心能力

- 支持文生视频、图生视频，**多模态参考能力**（最多上传12个文件：图片/视频/音频）
- 输出 **2K 分辨率**，最长 **15秒**，24fps
- 原生音画同步：自动生成环境音效、背景音乐、角色口型同步
- 精确接触物理效果、慢动作、子弹时间、3D 预可视化输入

### 反响与评价

- **冯骥（《黑神话：悟空》制作人）**：直言 Seedance 2.0 是"当前地表最强的视频生成模型，没有之一"，感慨"AIGC的童年时代，结束了"
- **Elon Musk** 在 X 上评论："It's happening fast"
- **YouTube博主 Theoretically Media**："一周前我认为 Kling 3.0 是行业新标杆；一周后 Seedance 2.0 彻底改写了游戏规则"
- 业界称之为视频领域的"DeepSeek时刻"
- 争议：因未经同意的语音克隆功能被质疑后暂停该特性；美国电影协会批评其大规模使用版权作品

### 产业落地

- 中文在线接入 Seedance 2.0 上线多部 AI 短剧，累计播放量突破 **5亿**
- 上海电影将"葫芦娃""黑猫警长"转化为 4K 续作短片，上线三日播放量破**亿**

### 与可灵 Kling 3.0 对比

| 维度 | Seedance 2.0 | Kling 3.0 |
|------|-------------|-----------|
| 分辨率 | 2K | 1080p |
| 时长 | 15秒 | 10秒 |
| 帧率 | 24fps（电影标准）| 30fps（社交媒体更流畅）|
| 多模态输入 | 最多12个文件 | 1-2张图片或文本 |
| 运动质量 | 物理效果出色 | 自然运动更顺滑 |
| 特色 | 导演级控制、音画同步 | Motion Brush 绘制运动轨迹 |
| 价格 | ~$0.60/10秒 | ~$0.50/10秒（便宜约17%）|

---

## 三、Seedream 5.0（图像生成模型，2月10日发布）

### 核心突破

- **实时检索增强生图**：首个支持联网实时搜索的图像生成模型，可根据最新时事生成图像
- 支持 **2K/4K** 分辨率直出
- 深度集成剪映、CapCut、即梦 AI，实现生图→剪辑→成片→分发的全链路闭环
- 精准解析抽象指令，支持局部笔刷编辑

### Benchmark

- 在 MagicBench 内部基准中，prompt following 和 alignment 维度显著提升
- MagicArena 竞技平台双盲对战中获得高 Elo 排名

---

## 四、与千问（Qwen）模型的详细对比

阿里于2月16日（除夕前）发布了 **Qwen 3.5**（旗舰版 397B-A17B，稀疏 MoE 架构，每次推理仅激活 170 亿参数）。

### 语言模型：豆包 2.0 Pro vs Qwen 3.5

| 维度 | 豆包 2.0 Pro | Qwen 3.5 (397B-A17B) |
|------|-------------|----------------------|
| 架构 | 闭源，参数未公开 | 稀疏 MoE，397B 总参 / 17B 激活 |
| AIME | 98.3 (AIME25) | 91.3 (AIME26) |
| LiveCodeBench v6 | — | 83.6 |
| 对标 | GPT 5.2、Gemini 3 Pro | GPT 5.2、Claude 4.5、Gemini 3 Pro |
| 数学竞赛 | IMO/CMO/ICPC 金牌 | 未公布同等竞赛成绩 |
| HLE-Text | **54.2（最高分）** | 未公布 |
| 多模态 | 长视频理解领先 | 原生多模态，视觉/空间智能突出 |
| Agent 能力 | 工具调用、指令遵循顶级 | 通用智能体能力领先 |
| 开源 | 闭源（API） | 有开源系列 |
| 视觉 benchmark | LMSYS Vision 第3 | 视觉 benchmark 超 GPT 5.2 |
| 推理成本 | 比 GPT 5.2 便宜 ~10x | 比 GPT 5.2 便宜 ~60% |
| 用户规模 | 1.55亿周活 | 从700万日活冲至5800万（受30亿补贴推动）|

### 关键差异分析

1. **数学推理**：豆包 2.0 Pro 公布了更详细的竞赛成绩（AIME 98.3、IMO/CMO 金牌），数据上领先 Qwen 3.5 的 91.3
2. **架构透明度**：Qwen 3.5 公开了 MoE 架构细节（397B/17B），豆包 2.0 Pro 未公开参数规模
3. **开源生态**：Qwen 系列有完整的开源版本，豆包仅通过 API 提供，对开发者生态差异显著
4. **成本策略**：豆包走极致低价路线（10x cheaper），Qwen 走相对便宜路线（60% cheaper）
5. **用户基本盘**：豆包 C端遥遥领先，但 Qwen 在 B 端（通过阿里云）更具优势；阿里30亿补贴使 Qwen 日活急速逼近豆包

### 重要提醒

> 以上 benchmark 数据均为各厂商自行公布，尚未经过完整的独立第三方验证。《南华早报》指出，无论是中国还是美国的 AI 实验室，自报分数都应视为方向性参考，直到独立测试确认。

---

## 五、战略背景

- 火山引擎成为 2026 春晚独家 AI 云合作伙伴，豆包登上春晚发放红包
- 摩根大通称中国 AI 行业正迎来"史上最密集的旗舰模型发布潮"
- 字节此次密集发布被认为是吸取了2025年春节被 DeepSeek 抢走风头的教训
- 截至2025年12月，豆包大模型日均使用量突破 **63万亿 Tokens**，居中国第一、全球前三

---

## 参考来源

- [字节三模齐发，大模型春节"赛马"提前开跑 - 36氪](https://36kr.com/p/3661664287912710)
- [ByteDance Releases Doubao-Seed-2.0 - TechNode](https://technode.com/2026/02/14/bytedance-releases-doubao-seed-2-0-positions-pro-model-against-gpt-5-2-and-gemini-3-pro/)
- [What is Doubao 2.0? - Gulf News](https://gulfnews.com/technology/what-is-doubao-20-all-about-chinas-new-ai-app-thats-cheaper-than-deepseek-and-rivaling-gpt-52-1.500444799)
- [ByteDance Seed 2.0: Benchmarks & Complete Guide](https://www.digitalapplied.com/blog/bytedance-seed-2-doubao-ai-model-benchmarks-guide)
- [Alibaba launches Qwen 3.5 - Tech Startups](https://techstartups.com/2026/02/16/alibaba-launches-qwen-3-5-says-new-agentic-ai-model-outperforms-gpt-5-2-claude-and-gemini/)
- [New China AIs - CNBC](https://www.cnbc.com/2026/02/14/new-china-ai-models-alibaba-bytedance-seedance-kuaishou-kling.html)
- [字节Seedance 2.0火了 - 36氪](https://36kr.com/p/3677500134715912)
- [Seedance 2.0 vs Kling 3.0 Comparison](https://seedancevideo.com/vs-kling/)
- [字节跳动发布Seedream5.0 - 新浪科技](https://finance.sina.com.cn/tech/roll/2026-02-11/doc-inhmmfcn0664767.shtml)
- [豆包大模型2.0迎史诗级加强 - 中新网](https://www.chinanews.com.cn/cj/2026/02-14/10572614.shtml)
- [整整21个月，豆包大模型正式进入2.0时代 - 量子位](https://www.qbitai.com/2026/02/380355.html)
- [大模型三箭齐发 - 每经网](https://www.nbd.com.cn/articles/2026-02-15/4263458.html)
- [Alibaba Releases Qwen 3.5 - Implicator AI](https://www.implicator.ai/alibaba-releases-qwen-3-5-claims-it-outperforms-gpt-5-2-at-60-lower-cost/)

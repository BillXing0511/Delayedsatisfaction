---
name: audio-transcript
description: >
  录音逐字稿生成器。用户上传或提供任意本地录音/视频文件（会议、创始人访谈、电话、路演、
  尽调对话，格式包括 mp3/m4a/wav/aac/flac/ogg/opus/mp4/mov 等），生成忠实的逐字稿。
  当用户说"帮我把这段录音转成文字"、"生成逐字稿"、"这个会议录音转文字"、"把访谈转录一下"、
  "meeting录音整理成文字"、"transcribe 这段音频"、"上传录音给我出转录"，或直接丢来一个音频/视频
  文件并希望得到文字稿时，必须使用此 Skill。转录结果可直接作为 investment-log-generator 的
  "会议转录"输入。注意：只做逐字转录，不做总结提炼——需要投资 Log 请转 investment-log-generator。
---

# 录音逐字稿生成器

把一段本地录音转成**忠实的逐字稿**。核心原则：一字不改地还原说话内容，只做可读性排版
（分段、时间戳），不做总结、不做提炼、不替说话人"润色"。投资人拿逐字稿是为了 verify 细节和
喂给下游分析，任何自作主张的删改都会损害它的价值。

## 什么时候用 / 不用

- **用**：手里有一个音频或视频文件，想要文字稿。
- **不用**：
  - 用户给的是 podcast / YouTube **链接** → 用 `podcast-transcript` Skill。
  - 用户要的是会议纪要总结 / 投资备忘录 → 先用本 Skill 出逐字稿，再转 `investment-log-generator`。

## 执行流程

### Step 1：确认输入文件

拿到音频/视频文件的**本地路径**。如果用户是上传的，文件通常在当前工作目录或用户指明的路径。
确认文件存在后，用一句话告诉用户你在做什么，例如：
> "正在把录音压缩并转录（Groq Whisper large-v3），1 小时的会议通常 1–2 分钟出稿…"

如果用户提到了**公司名、人名、产品名、行业术语**（尤其中英混杂的专有名词），记下来，
下一步作为 `--prompt` 传给转录脚本——这能显著提升专有名词的识别准确率
（例如把 "wiim" 正确转成 "WiiM"，而不是 "微姆"）。

### Step 2：运行转录脚本

脚本封装了全部重活：ffmpeg 压缩（16kHz 单声道，1 小时 ≈ 11MB）→ 超 24MB 自动切片 →
Groq Whisper 转录 → 拼接时间轴 → 写出多种格式。**不要自己手写 ffmpeg / API 调用，直接用脚本**：

```bash
python3 <此Skill目录>/scripts/transcribe.py "<音频文件路径>" \
    --language zh \
    --prompt "关键公司名、人名、术语，逗号分隔"
```

参数说明：
- `--language`：默认 `zh`（中文会议）。纯英文录音用 `--language en`；中英混杂或不确定用 `--language auto`。
- `--model`：默认 `whisper-large-v3`（最准，逐字稿首选）。用户明确要"快/省"时可用 `whisper-large-v3-turbo`。
- `--prompt`：Step 1 记下的专有名词，可选但强烈建议。
- `--outdir`：可选，默认写到音频文件同目录的 `<文件名>_transcript/`。

脚本会在 stdout 打出一行 JSON（`{"ok":true,"outdir":...,"duration_sec":...,"segments":...}`），
并在 `outdir` 生成：
- `transcript.txt` — 纯逐字稿（无时间戳），下游首选
- `transcript.md` — 带 `[mm:ss]` 时间戳、按停顿分段的可读版
- `segments.json` — 每条 segment 的起止时间和文本
- `meta.json` — 时长/语言/模型/分片数等

**如果脚本返回 `{"ok":false,...}`**：
- 报错含 `GROQ_API_KEY` → 环境未配置转录服务的 key。告诉用户先设置：
  `export GROQ_API_KEY=gsk_...`（免费注册 https://console.groq.com 获取），或把它写进
  shell 配置 / Claude Code 环境变量里，之后即可长期使用。
- 报错含 `403`/`connect`/`tunnel`/policy → 当前环境的网络策略禁止访问 `api.groq.com`。
  如实告诉用户："当前环境的出网策略封了转录服务（api.groq.com），无法在这里转录。
  在你本地的 Claude Code 环境（放行 Groq）里运行这个 Skill 即可。" **不要**尝试绕过或换域名重试。
- 报错含 `ffmpeg` → 文件可能损坏或格式异常，请用户确认文件能正常播放。

### Step 3：读取并交付逐字稿

读 `transcript.md`（带时间戳的可读版），生成给用户的成品。默认交付**两样东西**：

1. **对话内 preview**：直接把 `transcript.md` 的内容贴出来（或前若干段 + "共 N 段，完整见文件"），
   让用户马上能看到。
2. **本地 HTML 文件**：按下方模板写一个 `<文件名>_逐字稿_<YYYY-MM-DD>.html`，方便用户全选复制到
   富文本编辑器（与 investment-log-generator 的交付方式一致）。用 Write 工具写入并告知路径。

如果录音短（< 5 分钟）或用户只是想快速看看，可只贴 preview、问一句要不要存 HTML。

### 说话人区分（按需，不要瞎标）

Whisper **不做说话人分离（diarization）**，脚本已按"停顿"把文本切成段落，但**无法知道谁在说话**。
因此：
- **默认不编造说话人标签**。只给时间戳分段的逐字稿。
- 如果用户提供了说话人信息（如"两个人：我和创始人张三"），你可以基于对话内容、
  提问/回答的语气做**推断性**标注，并明确告诉用户"说话人是根据上下文推断的，请核对"。
- 绝不凭空捏造"发言人 A/B"当成确定事实。宁可不标，也不要标错。

## HTML 交付模板

```html
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  body { font-family: -apple-system, "PingFang SC", sans-serif; max-width: 860px; margin: 40px auto; padding: 0 24px; color: #1a1a1a; line-height: 1.8; }
  h1 { font-size: 20px; font-weight: 600; margin-bottom: 4px; }
  .meta { color: #666; font-size: 13px; margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 12px; }
  .seg { margin: 10px 0; }
  .ts { color: #999; font-size: 12px; font-family: ui-monospace, monospace; margin-right: 8px; }
</style>
</head>
<body>
  <h1>【录音名】逐字稿</h1>
  <div class="meta">时长 XX 分钟 · 语言 中文 · 转录模型 whisper-large-v3 · 生成于 YYYY-MM-DD</div>
  <!-- 逐段填充：<div class="seg"><span class="ts">[mm:ss]</span>这一段的文字…</div> -->
</body>
</html>
```

## 写作与忠实度铁律

- **逐字**：还原说话人原话，包括口语、重复、"呃/那个/然后"等口头语可保留（这是逐字稿，不是纪要）。
  只允许 Whisper 自带的标点和你做的分段，**不允许**改写措辞、合并句子、删"废话"。
- **不确定就标注**：某处听不清、Whisper 明显出错（如把公司名转错），用 `[听不清]` 或
  `[疑为 XXX]` 标注，不要脑补一个通顺但可能错误的版本。
- **不总结**：本 Skill 的产物是逐字稿本身。用户要总结/投资 Log，交给 `investment-log-generator`。
- **数字和专有名词**：金额、估值、时间、公司名、人名是投资人最关心的，转录后重点核对这些，
  发现明显识别错误（如把"两千万"转成"两百万"且上下文矛盾）时标注 `[数字请核对]`。

## 环境依赖

- **Groq API key**：脚本从环境变量 `GROQ_API_KEY` 读取（出于安全，密钥不写进仓库）。
  首次使用前设置一次：`export GROQ_API_KEY=gsk_...`（免费注册 https://console.groq.com）。
- **网络**：需能访问 `api.groq.com`（转录服务）。部分受限环境（如网页版 Claude Code 的严格出网策略）
  会封锁该域名，此时无法转录——见 Step 2 的错误处理。
- **ffmpeg**：脚本自动使用系统 ffmpeg，没有则自动 `pip install imageio-ffmpeg` 用其自带静态二进制。
- **groq SDK**：脚本缺失时自动 `pip install groq`。

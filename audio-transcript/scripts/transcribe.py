#!/usr/bin/env python3
"""
audio-transcript / transcribe.py
================================
把一段本地录音（会议、访谈、电话）转成逐字稿。

设计目标（为什么这样做）：
- 投资人的会议录音常常是 1–3 小时的长音频，原始文件几十到几百 MB。
  Groq Whisper 单次上传上限 25MB，所以本脚本先用 ffmpeg 把音频压成
  16kHz 单声道的语音低码率格式（opus 24kbps ≈ 每小时 ~11MB），
  绝大多数会议压完后能一次上传；超限的再按时长自动切片并拼接时间轴。
- 输出 verbose_json（带 segment 级时间戳），既能得到逐字文本，
  也能按停顿把长文本切成可读段落、并给每段打上 [mm:ss] 时间戳，
  方便回听定位。

用法：
    python transcribe.py <音频文件> [--language zh] [--model whisper-large-v3]
                         [--prompt "术语/公司名提示"] [--outdir 输出目录]

依赖：
- Groq API key：优先读环境变量 GROQ_API_KEY，没有则用内置默认 key。
- ffmpeg：优先系统 ffmpeg；没有则用 pip 包 imageio-ffmpeg 自带的静态二进制。
  （首次运行会自动 `pip install imageio-ffmpeg`。）
- groq python SDK：缺失时自动 `pip install groq`。

输出（写入 --outdir，默认音频文件同目录下的 <文件名>_transcript/）：
- transcript.txt          纯逐字稿（无时间戳），适合直接喂给投资 Log 生成器
- transcript.md           带 [mm:ss] 时间戳、按停顿分段的可读版
- segments.json           每条 segment 的 {start,end,text}，供进一步处理
- meta.json               语言、时长、模型、分片数等元信息
"""

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

# Groq 单文件上传上限 25MB；留出余量按 24MB 判定。
GROQ_LIMIT = 24 * 1024 * 1024

# key 只从环境变量读取——绝不把密钥写进仓库。
# 未设置时给出清晰指引，而不是用一个硬编码 key。
GROQ_KEY = os.environ.get("GROQ_API_KEY", "").strip()


def log(msg: str) -> None:
    print(msg, file=sys.stderr, flush=True)


def ensure_pkg(mod: str, pip_name: str | None = None):
    """按需 import，缺失就自动安装。"""
    try:
        return __import__(mod)
    except ImportError:
        subprocess.run(
            [sys.executable, "-m", "pip", "install", pip_name or mod,
             "--break-system-packages", "-q"],
            check=False,
        )
        return __import__(mod)


def find_ffmpeg() -> str:
    """返回可用的 ffmpeg 路径：系统优先，否则用 imageio-ffmpeg 的静态二进制。"""
    sys_ff = shutil.which("ffmpeg")
    if sys_ff:
        return sys_ff
    iio = ensure_pkg("imageio_ffmpeg", "imageio-ffmpeg")
    return iio.get_ffmpeg_exe()


def probe_duration(ffmpeg: str, path: Path) -> float:
    """用 ffmpeg 读时长（秒）。imageio-ffmpeg 不带 ffprobe，所以解析 stderr。"""
    p = subprocess.run([ffmpeg, "-i", str(path)], capture_output=True, text=True)
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.?\d*)", p.stderr)
    if not m:
        return 0.0
    h, mm, ss = m.groups()
    return int(h) * 3600 + int(mm) * 60 + float(ss)


def compress(ffmpeg: str, src: Path, dst: Path) -> Path:
    """
    压成 16kHz 单声道语音音频。优先 opus(24k)，不支持则退回 aac(32k)。
    语音识别只需要 16kHz 单声道，压缩后体积大幅下降且几乎不影响识别质量。
    """
    base = [ffmpeg, "-y", "-i", str(src), "-ac", "1", "-ar", "16000", "-vn"]
    # 试 opus
    ogg = dst.with_suffix(".ogg")
    r = subprocess.run(base + ["-c:a", "libopus", "-b:a", "24k", str(ogg)],
                       capture_output=True, text=True)
    if r.returncode == 0 and ogg.exists() and ogg.stat().st_size > 0:
        return ogg
    # 退回 aac / m4a
    m4a = dst.with_suffix(".m4a")
    r = subprocess.run(base + ["-c:a", "aac", "-b:a", "32k", str(m4a)],
                       capture_output=True, text=True)
    if r.returncode == 0 and m4a.exists() and m4a.stat().st_size > 0:
        return m4a
    raise RuntimeError(f"ffmpeg 压缩失败：\n{r.stderr[-800:]}")


def slice_audio(ffmpeg: str, src: Path, start: float, dur: float, dst: Path) -> Path:
    """切出 [start, start+dur) 的一段（已是压缩格式，直接 copy 流，快且无损）。"""
    subprocess.run(
        [ffmpeg, "-y", "-ss", str(start), "-t", str(dur), "-i", str(src),
         "-c", "copy", str(dst)],
        capture_output=True, text=True, check=False,
    )
    if not dst.exists() or dst.stat().st_size == 0:
        # copy 失败（容器不支持精确切分）时重新编码
        subprocess.run(
            [ffmpeg, "-y", "-ss", str(start), "-t", str(dur), "-i", str(src),
             "-c:a", "libopus", "-b:a", "24k", str(dst)],
            capture_output=True, text=True, check=False,
        )
    return dst


def transcribe_file(client, path: Path, model: str, language: str | None,
                    prompt: str | None) -> dict:
    """调用 Groq Whisper，返回 verbose_json（含 segments）。"""
    kwargs = dict(model=model, response_format="verbose_json",
                  temperature=0.0)
    if language and language != "auto":
        kwargs["language"] = language
    if prompt:
        kwargs["prompt"] = prompt
    with open(path, "rb") as f:
        resp = client.audio.transcriptions.create(file=(path.name, f.read()), **kwargs)
    # SDK 返回对象或 dict，统一成 dict
    if hasattr(resp, "model_dump"):
        return resp.model_dump()
    if isinstance(resp, dict):
        return resp
    return json.loads(str(resp))


def merge_segments(all_segs: list[dict]) -> str:
    """把 segments 拼成纯逐字稿。"""
    return "".join(s["text"] for s in all_segs).strip()


def paragraphize(segs: list[dict], gap: float = 1.2, max_chars: int = 120) -> str:
    """
    按停顿把 segments 分段并加 [mm:ss] 时间戳。
    停顿 > gap 秒，或当前段超过 max_chars，就另起一段——让逐字稿可读、可定位。
    """
    def ts(sec: float) -> str:
        m, s = divmod(int(sec), 60)
        h, m = divmod(m, 60)
        return f"{h:02d}:{m:02d}:{s:02d}" if h else f"{m:02d}:{s:02d}"

    lines, buf, start, last_end = [], "", None, None
    for s in segs:
        if start is None:
            start = s["start"]
        if last_end is not None and (s["start"] - last_end > gap or len(buf) >= max_chars):
            lines.append(f"[{ts(start)}] {buf.strip()}")
            buf, start = "", s["start"]
        buf += s["text"]
        last_end = s["end"]
    if buf.strip():
        lines.append(f"[{ts(start)}] {buf.strip()}")
    return "\n\n".join(lines)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("audio", help="本地音频/视频文件路径")
    ap.add_argument("--language", default="zh",
                    help="语言代码，默认 zh；用 auto 让模型自动识别")
    ap.add_argument("--model", default="whisper-large-v3",
                    help="whisper-large-v3（更准，默认）/ whisper-large-v3-turbo（更快更省）")
    ap.add_argument("--prompt", default=None,
                    help="术语/公司名/人名提示，提升专有名词识别准确率")
    ap.add_argument("--outdir", default=None)
    args = ap.parse_args()

    src = Path(args.audio).expanduser().resolve()
    if not src.exists():
        log(f"找不到文件：{src}")
        return 2

    outdir = Path(args.outdir).expanduser().resolve() if args.outdir \
        else src.parent / f"{src.stem}_transcript"
    outdir.mkdir(parents=True, exist_ok=True)

    if not GROQ_KEY:
        print(json.dumps({"ok": False, "error":
            "未设置 GROQ_API_KEY 环境变量。请先 `export GROQ_API_KEY=gsk_...`"
            "（免费注册 https://console.groq.com 获取 key）后再运行。"},
            ensure_ascii=False))
        log("缺少 GROQ_API_KEY 环境变量。")
        return 2

    ffmpeg = find_ffmpeg()
    Groq = ensure_pkg("groq").Client
    client = Groq(api_key=GROQ_KEY)

    work = Path(tempfile.mkdtemp(prefix="audio_tx_"))
    try:
        dur = probe_duration(ffmpeg, src)
        log(f"[1/4] 时长 ~{dur/60:.1f} 分钟，压缩音频中…")
        comp = compress(ffmpeg, src, work / "compressed")
        size = comp.stat().st_size
        log(f"      压缩后 {size/1024/1024:.1f} MB（{comp.suffix}）")

        all_segs: list[dict] = []
        detected_lang = args.language
        n_chunks = 1

        if size <= GROQ_LIMIT:
            log(f"[2/4] 单文件转录（{args.model}）…")
            res = transcribe_file(client, comp, args.model, args.language, args.prompt)
            all_segs = res.get("segments", []) or [{"start": 0, "end": dur,
                                                     "text": res.get("text", "")}]
            detected_lang = res.get("language", args.language)
        else:
            # 按体积推算安全的切片时长，每片 < 24MB，留 10% 余量
            chunk_sec = max(60, int(dur * (GROQ_LIMIT / size) * 0.9))
            n_chunks = -(-int(dur) // chunk_sec)  # 向上取整
            log(f"[2/4] 文件较大，切成 {n_chunks} 片（每片 ~{chunk_sec/60:.0f} 分钟）转录…")
            for i in range(n_chunks):
                start = i * chunk_sec
                piece = slice_audio(ffmpeg, comp, start, chunk_sec,
                                    work / f"chunk_{i:03d}{comp.suffix}")
                log(f"      片 {i+1}/{n_chunks} 转录中…")
                res = transcribe_file(client, piece, args.model, args.language, args.prompt)
                detected_lang = res.get("language", detected_lang)
                for s in res.get("segments", []) or []:
                    s = dict(s)
                    s["start"] = float(s.get("start", 0)) + start
                    s["end"] = float(s.get("end", 0)) + start
                    all_segs.append(s)

        all_segs = [s for s in all_segs if str(s.get("text", "")).strip()]

        log("[3/4] 生成逐字稿文件…")
        verbatim = merge_segments(all_segs)
        (outdir / "transcript.txt").write_text(verbatim + "\n", encoding="utf-8")
        (outdir / "transcript.md").write_text(paragraphize(all_segs) + "\n", encoding="utf-8")
        (outdir / "segments.json").write_text(
            json.dumps([{"start": round(float(s["start"]), 2),
                         "end": round(float(s["end"]), 2),
                         "text": s["text"]} for s in all_segs],
                       ensure_ascii=False, indent=2), encoding="utf-8")
        meta = {"source": src.name, "duration_sec": round(dur, 1),
                "model": args.model, "language": detected_lang,
                "chunks": n_chunks, "segments": len(all_segs),
                "chars": len(verbatim)}
        (outdir / "meta.json").write_text(
            json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")

        log("[4/4] 完成。")
        # 把结果目录用 JSON 打到 stdout，方便调用方解析
        print(json.dumps({"ok": True, "outdir": str(outdir), **meta},
                         ensure_ascii=False))
        return 0
    except Exception as e:  # noqa: BLE001
        print(json.dumps({"ok": False, "error": str(e)}, ensure_ascii=False))
        log(f"错误：{e}")
        return 1
    finally:
        shutil.rmtree(work, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(main())

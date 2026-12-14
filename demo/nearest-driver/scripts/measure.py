"""Decode each presentation frame once. Statistics refer to 320x180 RGB proxies."""

import subprocess as sp, csv, json, re
import numpy as np


def run(*cmd):
    return sp.check_output(cmd, stderr=sp.STDOUT)


def check(source, out):
    info = json.loads(run("ffprobe", "-v", "error", "-show_streams", "-of", "json", source))
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    a = next((s for s in info["streams"] if s["codec_type"] == "audio"), None)
    n, d = map(int, v["avg_frame_rate"].split("/"))
    fps = n / d
    cmd = ["ffmpeg", "-v", "error", "-i", source]
    wav = (
        np.frombuffer(run(*cmd, "-vn", "-ar", "24000", "-ac", "1", "-f", "f32le", "-"), "<f4")
        if a
        else np.zeros(0)
    )
    proc = sp.Popen(
        [
            *cmd,
            "-an",
            "-vf",
            "scale=320:180:flags=area",
            "-fps_mode",
            "passthrough",
            "-pix_fmt",
            "rgb24",
            "-f",
            "rawvideo",
            "-",
        ],
        stdout=sp.PIPE,
    )
    i = 0
    palette = []
    rows = []
    while b := proc.stdout.read(180 * 320 * 3):
        rgb = np.frombuffer(b, "u1").reshape(180, 320, 3)
        if i % 15 == 0:
            palette.append(rgb[::2, ::2].reshape(-1, 3))
        if i == 0:
            last = rgb
        # Exclude the outermost 8 percent vertically from the active graphic
        r = rgb[14:-14]
        bg = np.median(rgb[168:174:2, ::4], axis=(0, 1))
        mask = np.abs(r.astype("i2") - bg.astype("i2")).max(2) > 12
        level = rgb[:, :, 1]
        change = np.abs(level.astype("i2") - last[:, :, 1])
        yy, xx = np.where(change > 10)
        signal = wav[round(24000 * i / fps) : round(24000 * (i + 1) / fps)]
        db = 10 * np.log10(1e-10 + np.mean(signal * signal)) if signal.size else -100
        ys = np.flatnonzero(mask.any(1))
        xs = np.flatnonzero(mask.any(0))
        rows.append(
            [
                i,
                i / fps,
                level.mean(),
                mask.mean(),
                (r[:, :, 1] > 130).mean(),
                change.mean(),
                len(xx) / 57600,
                xx.mean() / 320 if len(xx) else -1,
                yy.mean() / 180 if len(yy) else -1,
                xs[0] / 320 if xs.size else 0,
                (ys[0] + 14) / 180 if ys.size else 0,
                (xs[-1] + 1) / 320 if xs.size else 0,
                (ys[-1] + 15) / 180 if ys.size else 0,
                db,
            ]
        )
        last = rgb
        i += 1
    if proc.wait() or not rows:
        raise ValueError(source)
    with out.with_suffix(".csv").open("w", newline="") as f:
        w = csv.writer(f)
        w.writerow(
            "frame sec meanGreen coverage bright delta changed centerX centerY left top right bottom dBFS".split()
        )
        w.writerows(np.array(rows).round(6))
    values = np.array(rows)
    pal = np.concatenate(palette)
    top = np.bincount(pal[:, 1]).argmax()
    colors = pal[(np.ptp(pal, axis=1) > 60) & (pal.max(axis=1) > 125)]
    buckets = (colors.astype(int) // 32) @ [64, 8, 1]

    def hexcolor(c):
        return "#%02x%02x%02x" % tuple(np.median(c, axis=0).astype(int))

    accents = [
        hexcolor(colors[buckets == k])
        for k in np.bincount(buckets).argsort()[::-1][:20]
        if (buckets == k).any()
    ]
    peaks = []
    for j in np.argsort(values[:, 5])[::-1]:
        if all(abs(j - k) > fps * 1.2 for k in peaks):
            peaks.append(int(j))
        if len(peaks) >= 12:
            break
    metrics = dict(
        frames=i,
        fps=fps,
        width=v["width"],
        height=v["height"],
        seconds=round(i / fps, 3),
        bg=hexcolor(pal[pal[:, 1] == top]),
        accents=accents,
        pctls=[10, 50, 90, 99],
        coverage=np.percentile(values[:, 3], [10, 50, 90, 99]).round(4).tolist(),
        bright=np.percentile(values[:, 4], [10, 50, 90, 99]).round(4).tolist(),
        delta=np.percentile(values[:, 5], [10, 50, 90, 99]).round(4).tolist(),
        stillFraction=round(np.mean(values[:, 6] < 0.0002), 4),
        activeFraction=round(np.mean(values[:, 6] > 0.005), 4),
        strongestChanges=[round(k / fps, 3) for k in peaks],
        rmsDB=np.percentile(values[:, -1], [10, 50, 90, 99]).round(2).tolist(),
    )
    if a:
        report = (
            run(
                "ffmpeg",
                "-hide_banner",
                "-nostats",
                "-i",
                source,
                "-vn",
                "-af",
                "ebur128=peak=true",
                "-f",
                "null",
                "-",
            )
            .decode(errors="replace")
            .split("Summary:")[-1]
        )
        metrics.update(
            lufs=float(re.search(r"I:\s*([-\d.]+)", report)[1]),
            truePeak=float(re.search(r"Peak:\s*([-\d.]+)", report)[1]),
        )
    print(out, metrics, flush=True)
    out.with_suffix(".json").write_text(json.dumps(metrics, indent=2))
    return metrics

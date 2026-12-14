# /// script
# requires-python = ">=3.11,<3.14"
# dependencies = ["numpy==2.5.5"]
# ///
"""Full decode, sync/levels, sampled boards and optional reference comparison."""

import argparse, json, math, subprocess as sp
from pathlib import Path
from itertools import groupby
import numpy as np
from measure import check


def spans(flags, minimum):
    i = 0
    for flag, items in groupby(flags):
        n = sum(1 for _ in items)
        if flag and n >= minimum:
            yield [i, i + n - 1]
        i += n


def boards(path, picks, folder):
    for k in range(0, len(picks), 12):
        part = picks[k : k + 12]
        select = "+".join("eq(n\\," + str(f) + ")" for f in part)
        vf = f"select={select},scale=480:270,tile=3x{math.ceil(len(part) / 3)}:nb_frames={len(part)}:padding=3:color=0x303038"
        sp.run(
            [
                "ffmpeg",
                "-v",
                "error",
                "-y",
                "-i",
                str(path),
                "-vf",
                vf,
                "-frames:v",
                "1",
                "-q:v",
                "2",
                str(folder / f"board-{k // 12 + 1}.jpg"),
            ],
            check=True,
        )


def review():
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--draft", action="store_true")
    mode.add_argument("--web", action="store_true", help="Check the web copy in docs/nearest-driver")
    parser.add_argument("--reference", type=Path, help="Local clip or a measure.py JSON summary")
    args = parser.parse_args()
    stem = "web" if args.web else "draft" if args.draft else "film"
    folder = Path("out") / (stem + "-qa")
    folder.mkdir(parents=True, exist_ok=True)
    path = Path("../../docs/nearest-driver/nearest-driver.mp4") if args.web else Path("out") / (stem + ".mp4")
    timing = json.loads(Path("src/timing.json").read_text(encoding="utf8"))
    info = json.loads(sp.check_output(["ffprobe", "-v", "error", "-show_streams", "-of", "json", str(path)]))
    streams = info["streams"]
    v = next(s for s in streams if s["codec_type"] == "video")
    a = next((s for s in streams if s["codec_type"] == "audio"), None)
    if not a:
        raise SystemExit("Missing audio stream")
    stats = check(str(path), folder / "frames")
    values = np.loadtxt(folder / "frames.csv", delimiter=",", skiprows=1)
    errors, warnings = [], []
    fps = timing["fps"]
    if stats["frames"] != timing["frames"] or abs(stats["fps"] - fps) > 0.001:
        errors.append("Wrong picture length or frame rate")
    dimensions = {"web": (1280, 720), "draft": (960, 540), "film": (1920, 1080)}
    if (v["width"], v["height"]) != dimensions[stem]:
        errors.append("Incorrect delivery dimensions")
    if (
        v["codec_name"] != "h264"
        or a["codec_name"] != "aac"
        or int(a["sample_rate"]) != 48000
        or v["pix_fmt"] != "yuv420p"
    ):
        errors.append("Check playback format")
    if (
        abs(float(a["duration"]) - float(v["duration"])) > 1.1 / fps
        or abs(float(a["start_time"]) - float(v["start_time"])) > 1 / fps
    ):
        errors.append("A/V endpoints disagree")
    if abs(stats["lufs"] + 19.2) > 1 or stats["truePeak"] > -1:
        errors.append("Master outside loudness/peak limits")
    blank = list(spans(values[:, 3] < 0.0015, 4))
    if blank:
        errors.append(f"Possible blank frames {blank}")
    holds = list(spans(values[:, 6] < 0.0002, round(fps * 2.25)))
    if holds:
        warnings.append(f"Inspect possible long holds {holds}")
    if any(values[:, 8] > 0.96):
        warnings.append("Check activity along bottom edge")
    picks = []
    for c in timing["cues"]:
        start = c["start"]
        segment = values[start : start + c["speech"]]
        if not len(segment) or np.max(segment[:, -1]) < -44:
            errors.append("Quiet/missing phrase " + c["id"])
        picks.append(start + int(c["speech"] * 0.72))
    if not errors:
        boards(path, picks, folder)
    comparison = {}
    if args.reference:
        ref = (
            json.loads(args.reference.read_text())
            if args.reference.suffix == ".json"
            else check(str(args.reference), folder / "reference")
        )
        for key in ("coverage", "bright", "stillFraction", "activeFraction", "lufs", "truePeak", "fps"):
            a, b = ref[key], stats[key]
            if isinstance(a, list):
                a, b = a[1], b[1]
            comparison[key] = {"reference": a, "film": b, "difference": round(b - a, 5)}
        for key, limit, tip in [
            ("coverage", 0.09, "Resize the active group or adjust panel density"),
            ("bright", 0.018, "Review text size and large bright fills"),
            ("stillFraction", 0.20, "Inspect static holds or continuous decorative motion"),
            ("activeFraction", 0.10, "Check repeated full-screen movement"),
        ]:
            if abs(comparison[key]["difference"]) > limit:
                warnings.append(tip)
    report = {
        "frames": stats["frames"],
        "boardFrames": picks,
        "warnings": warnings,
        "errors": errors,
        "comparison": comparison,
    }
    (folder / "review.json").write_text(json.dumps(report, indent=2))
    print(json.dumps(report, indent=2))
    if errors:
        raise SystemExit(1)


if __name__ == "__main__":
    review()

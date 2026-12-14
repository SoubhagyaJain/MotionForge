# /// script
# requires-python = ">=3.11,<3.14"
# dependencies = ["numpy==2.5.5"]
# ///
"""Measure encoded audio lag against the approved mix, check for identical frames and verify the numerical example."""

import subprocess as sp
import json
import itertools
import sys
from pathlib import Path
import numpy as np

name = "web" if "--web" in sys.argv else "draft" if "--draft" in sys.argv else "film"
path = Path("../../docs/nearest-driver/nearest-driver.mp4") if name == "web" else Path("out") / (name + ".mp4")
out = Path("out") / (name + "-qa")
sheet = json.loads(Path("src/timing.json").read_text())
report = json.loads((out / "review.json").read_text())
assert not report["errors"]
rate = 12000


def audio(p):
    raw = sp.check_output(
        ["ffmpeg", "-v", "error", "-i", str(p), "-vn", "-ar", str(rate), "-ac", "1", "-f", "f32le", "-"]
    )
    return np.frombuffer(raw, "<f4")


ref = audio("public/mix.wav")
encode = audio(path)
results = []
for cue in sheet["cues"]:
    fps = sheet["fps"]
    i = round(rate * cue["start"] / fps)
    n = round(rate * cue["speech"] / fps)
    # +/- 100 ms search, including AAC boundary padding.
    d = rate // 10
    x = ref[i : i + n].astype(float)
    y = encode[i - d : i + n + d].astype(float)
    assert len(x) == n and len(y) == n + 2 * d
    curve = np.correlate(y, x, "valid")
    best = curve.argmax()
    corr = curve[best] / (np.linalg.norm(x) * np.linalg.norm(y[best : best + n]))
    results.append(
        dict(
            id=cue["id"],
            frame=cue["start"],
            lag_ms=round(float(best - d) / rate * 1000, 4),
            correlation=round(float(corr), 6),
        )
    )
    assert abs(best - d) <= rate / (2 * fps) and corr > 0.97, (cue["id"], corr, best - d)
cmd = [
    "ffmpeg",
    "-v",
    "error",
    "-i",
    str(path),
    "-an",
    "-vf",
    "scale=320:180:flags=area",
    "-f",
    "framemd5",
    "-",
]
hashes = [
    row.split(",")[-1]
    for row in sp.check_output(cmd, text=True).splitlines()
    if row and not row.startswith("#")
]
assert len(hashes) == sheet["frames"]
matches = [i for i in range(1, len(hashes)) if hashes[i] == hashes[i - 1]]
# Each row is a driver, columns identify the two riders. Enumerate valid assignments.
cost = [[2, 1], [3, 7]]
plans = [sum(cost[j][i] for i, j in enumerate(p)) for p in itertools.permutations([0, 1])]
assert plans == [9, 4] and min(plans) / 2 == 2 and max(plans) - min(plans) == 5
assert sum([45, 75, 60]) == 180
summary = dict(
    max_abs_lag_ms=max(abs(t["lag_ms"]) for t in results),
    min_correlation=min(t["correlation"] for t in results),
    adjacent_duplicate_proxies=matches,
    frames_checked=len(hashes),
    example_total_minutes=plans,
)
print(summary)
(out / "sync.json").write_text(json.dumps(dict(summary=summary, checks=results), indent=2))

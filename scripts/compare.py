"""Compare two 30 fps Afterglow exports, optionally with private source footage."""
import argparse
from pathlib import Path
import subprocess as sp

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("draft", nargs="?", default="analysis/draft.mp4")
parser.add_argument("master", nargs="?", default="demo/Afterglow.mp4")
parser.add_argument("--references", nargs=4, metavar=("SHIP", "DATABASE", "TYPING", "WIFI"))
args = parser.parse_args()
folder = Path("analysis/local" if args.references else "analysis/edits")
folder.mkdir(exist_ok=True)
for i, (second, frame) in enumerate([(19.7, 353), (123, 1433), (84, 717), (78.5, 1192)]):
    inputs = [(args.draft, frame/30), (args.master, frame/30)]
    if args.references:
        inputs.insert(0, (args.references[i], second))
    cmd = ["ffmpeg", "-v", "error", "-y", "-filter_complex_threads", "1"]
    for media, t in inputs:
        cmd += ["-ss", str(t), "-i", media]
    graphs = [f"[{n}:v]scale=360:640:flags=lanczos,setsar=1,pad=366:640:3:0:color=0x37383c[s{n}]" for n in range(len(inputs))]
    graphs.append("".join(f"[s{n}]" for n in range(len(inputs))) + f"hstack=inputs={len(inputs)}[v]")
    sp.run(cmd + ["-filter_complex", ";".join(graphs), "-map", "[v]", "-frames:v", "1", "-q:v", "2", str(folder / f"pair-{i+1}.jpg")], check=True)

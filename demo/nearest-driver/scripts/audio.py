# /// script
# requires-python = ">=3.11,<3.14"
# dependencies = ["kokoro-onnx==0.6.1", "numpy==2.5.5", "onnxruntime==1.32.0"]
# ///
"""Local phrase synthesis, frame-exact cue sheet, soft foley and two-pass mastering."""

import hashlib, json, math, os, re, subprocess as sp, urllib.request, wave
from pathlib import Path
import numpy as np

RATE, FPS = 24000, 30
STEP = RATE // FPS
CACHE = Path(os.getenv("MOTIONFORGE_MODELS", Path.home() / ".cache" / "motionforge"))
MODELS = {
    "kokoro-v1.0.int8.onnx": "6e742170d309016e5891a994e1ce1559c702a2ccd0075e67ef7157974f6406cb",
    "voices-v1.0.bin": "bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d",
}


def fetch(name):
    path = CACHE / name

    def good(p):
        return p.is_file() and hashlib.sha256(p.read_bytes()).hexdigest() == MODELS[name]

    if not good(path):
        CACHE.mkdir(parents=True, exist_ok=True)
        tmp = path.with_suffix(f".{os.getpid()}.part")
        try:
            print("Fetching verified model", name, flush=True)
            urllib.request.urlretrieve(
                "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/" + name, tmp
            )
            if not good(tmp):
                raise ValueError("Model failed SHA-256 verification")
            tmp.replace(path)
        finally:
            tmp.unlink(missing_ok=True)
    return str(path)


def load():
    import onnxruntime as rt
    from kokoro_onnx import Kokoro

    opt = rt.SessionOptions()
    opt.intra_op_num_threads = 4
    sess = rt.InferenceSession(
        fetch("kokoro-v1.0.int8.onnx"), sess_options=opt, providers=["CPUExecutionProvider"]
    )
    return Kokoro.from_session(sess, fetch("voices-v1.0.bin"))


def stamp(frame):
    s, ms = divmod(round(frame * 1000 / FPS), 1000)
    return f"{s // 3600:02}:{(s // 60) % 60:02}:{s % 60:02},{ms:03}"


def wav(path, x):
    with wave.open(str(path), "wb") as f:
        f.setparams((1, 2, RATE, 0, "NONE", "NONE"))
        f.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())


def effect(kind):
    t = np.arange(int(0.28 * RATE)) / RATE

    def note(hz, decay, offset=0, bend=0):
        u = np.maximum(t - offset, 0)
        return (1 - np.exp(-u * 900)) * np.exp(-u * decay) * np.sin(2 * np.pi * (hz * u + bend * u * u))

    return {
        "tap": note(680, 60, 0, -1300) + 0.55 * note(190, 34),
        "tick": note(1046, 39) + 0.32 * note(1568, 32),
        "low": note(268, 22, 0, -270),
        "send": 0.55 * note(410, 17, 0, 1100),
        "save": 0.68 * note(784, 21) + 0.57 * note(1174, 20, 0.068),
    }[kind]


def normalize(src, dest):
    cmd = ["ffmpeg", "-nostdin", "-y", "-nostats", "-i", str(src), "-af"]
    settings = "loudnorm=I=-19.2:TP=-3.6:LRA=7"
    stats = sp.run(
        cmd + [settings + ":print_format=json", "-f", "null", "-"], stderr=sp.PIPE, check=True, text=True
    ).stderr
    stats = json.loads(stats[stats.rfind("{") : stats.rfind("}") + 1])
    args = (
        settings
        + ":measured_I={input_i}:measured_TP={input_tp}:measured_LRA={input_lra}:measured_thresh={input_thresh}:offset={target_offset}:linear=true".format(
            **stats
        )
    )
    sp.run(cmd + [args, "-loglevel", "error", "-ar", "48000", "-ac", "2", str(dest)], check=True)


def main():
    story = json.loads(Path("story.json").read_text(encoding="utf-8-sig"))
    voice, speed = story.get("voice", "af_heart"), story.get("speed", 1.05)
    if not 0.65 <= speed <= 1.5 or not story["cues"]:
        raise ValueError("Check speed or missing cues")
    for p in ("public", "out", ".cache", "src"):
        Path(p).mkdir(exist_ok=True)
    engine = None
    track = [np.zeros(4 * STEP)]
    cues, subs, seen = [], [], set()
    frame = 4
    for i, c in enumerate(story["cues"]):
        key, text = c["id"], c["say"].strip()
        if not re.fullmatch("[a-z][a-z0-9-]*", key) or key in seen or not text:
            raise ValueError(f"Invalid or duplicate cue {key}")
        seen.add(key)
        gap = c.get("gap", 5)
        if type(gap) != int or not 0 <= gap <= 300:
            raise ValueError("gap must be 0 to 300 frames")
        recording = Path("recordings") / (key + ".wav")
        digest = hashlib.sha256(json.dumps([text, voice, speed, "0.6.1"]).encode()).hexdigest()
        cached = Path(".cache") / (digest + ".npy")
        if recording.exists():
            x = np.frombuffer(
                sp.check_output(
                    [
                        "ffmpeg",
                        "-v",
                        "error",
                        "-i",
                        str(recording),
                        "-f",
                        "f32le",
                        "-ac",
                        "1",
                        "-ar",
                        str(RATE),
                        "-",
                    ]
                ),
                "<f4",
            )
        elif cached.exists():
            x = np.load(cached, allow_pickle=False)
        else:
            engine = engine or load()
            x, sr = engine.create(text, voice=voice, speed=speed, lang="en-us")
            if sr != RATE:
                raise ValueError("Unexpected model sample rate")
            np.save(cached, x)
        if not x.size or not np.isfinite(x).all() or np.max(abs(x)) < 0.005:
            raise ValueError(f"Silent cue {key}")
        n = math.ceil(len(x) / STEP)
        y = np.pad(x.astype(float) * 0.78, (0, (n + gap) * STEP - len(x)))
        if "sfx" in c:
            at = c.get("at", 0)
            if not 0 <= at <= 1:
                raise ValueError("at must be a speech fraction")
            start = round(n * at) * STEP
            fx = effect(c["sfx"])[: len(y) - start]
            y[start : start + len(fx)] += 0.022 * fx
        cues.append({**c, "start": frame, "speech": n, "duration": n + gap})
        track.append(y)
        cap = c.get("caption", text)
        if len(cap) > 42 and "\n" not in cap:
            parts = cap.split()
            if len(parts) > 1:
                split = min(
                    range(1, len(parts)),
                    key=lambda j: abs(len(" ".join(parts[:j])) - len(" ".join(parts[j:]))),
                )
                cap = " ".join(parts[:split]) + "\n" + " ".join(parts[split:])
        subs.append(f"{i + 1}\n{stamp(frame)} --> {stamp(frame + n)}\n{cap}\n\n")
        print(key, frame, n, flush=True)
        frame += n + gap
    mix = np.concatenate(track)
    if story.get("score"):
        from score import produce

        produce(mix, cues, RATE)
    else:
        wav(".cache/pre.wav", mix / max(1, np.max(abs(mix)) * 1.05))
    normalize(".cache/pre.wav", "public/mix.wav")
    Path("src/timing.json").write_text(
        json.dumps({"frames": frame, "fps": FPS, "cues": cues}, indent=2), encoding="utf-8"
    )
    Path("out/captions.srt").write_text("".join(subs), encoding="utf-8")
    Path(".cache/story.sha").write_text(hashlib.sha256(Path("story.json").read_bytes()).hexdigest())


if __name__ == "__main__":
    main()

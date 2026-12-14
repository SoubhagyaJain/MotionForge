"""Original underscore, city ambiences and close foley, at the narration clock."""

import numpy as np
import wave


def produce(mono, cues, rate):
    length = mono.size
    sources = {c["id"]: c for c in cues}

    def at(k, p=0):
        c = sources[k]
        return (c["start"] + round(c["speech"] * p)) / 30

    rng = np.random.default_rng(772)
    bed = np.zeros((length, 2), np.float32)
    fx = np.zeros_like(bed)

    def tt(d):
        return np.arange(int(d * rate)) / rate

    def put(x, start, pan=0, track=bed):
        i = round(start * rate)
        a = max(-i, 0)
        b = min(length - i, len(x))
        if b <= a:
            return
        track[i + a : i + b] += x[a:b, None] * np.sqrt([1 - pan, 1 + pan])

    def hz(note):
        return 440 * 2 ** ((note - 69) / 12)

    def sin(cycles):
        return np.sin(2 * np.pi * cycles)

    def noise(d, lo, hi):
        t = tt(d)
        w = np.fft.rfftfreq(t.size, 1 / rate)
        k = np.fft.rfft(rng.normal(size=len(t))) * np.exp(-((w / hi) ** 2)) * (1 - np.exp(-((w / lo) ** 2)))
        y = np.fft.irfft(k, n=t.size)
        return y / y.std()

    def bell(t0, n, velocity=0.18, pan=0, track=fx, long=1):
        d = 1.75 * long
        t = tt(d)
        q = hz(n)
        y = (
            (
                sin(q * t)
                + 0.33 * sin(q * 2.003 * t) * np.exp(-t * 10)
                + 0.13 * sin(q * 4.11 * t) * np.exp(-t * 20)
            )
            * (1 - np.exp(-t * 310))
            * np.exp(-t * 4.9 / long)
            * velocity
        )
        put(y, t0, pan, track)
        for j in (1, 2, 3):
            put(y * (0.35**j), t0 + j * 0.201, pan * (-1) ** j, track)

    def sweep(t0, width=1.24, vol=0.13, direction=1, tone=880):
        t = tt(width)
        x = t / width
        wind = noise(width, 90, tone) * 0.68 + noise(width, 560, 3700) * 0.18
        env = np.sin(np.pi * x) ** 2 * np.exp(-np.abs(x - 0.59) * 4)
        y = vol * env * (wind + 0.41 * sin(78 * t + 41 * t * t / width))
        put(y * np.sqrt(1 - x), t0 - 0.59 * width, -0.91 * direction, fx)
        put(y * np.sqrt(x), t0 - 0.59 * width, 0.91 * direction, fx)

    def thud(t0, vol=0.2):
        t = tt(0.87)
        put(
            vol * np.exp(-7 * t) * (1 - np.exp(-340 * t)) * sin(45 * t + 2.5 * (1 - np.exp(-36 * t))),
            t0,
            0,
            fx,
        )

    # Slow D minor voicings with two slightly detuned, independently panned layers.
    chords = [[38, 45, 53, 60, 64], [34, 41, 53, 57, 62], [41, 48, 55, 60, 65], [36, 43, 55, 62, 64]]
    for j in range(26):
        when = j * 4.8
        notes = chords[j % 4] if j < 23 else [38, 45, 53, 60, 62]
        t = tt(6.55)
        env = np.clip(t / 1.3, 0, 1) * np.clip((6.55 - t) / 1.2, 0, 1)
        for k, note in enumerate(notes):
            for p in [-1, 1]:
                fr = hz(note) * (1 + p * 0.0019)
                drift = 0.069 * sin(0.13 * t + rng.random())
                tone = sin(fr * t + drift) + 0.19 * sin(2 * fr * t + drift) + 0.08 * sin(3.01 * fr * t)
                put(env * tone * [0.09, 0.055, 0.043, 0.036, 0.032][k], when - 0.87, p * 0.76)
        if when < 113:
            for i in range(8):
                start = when + i * 0.6
                if 8.32 < start < 11 or 68 < start < 71.8 or 86.75 < start < 88.5:
                    continue
                t = tt(0.69)
                y = sin(hz(notes[0] - 12) * t + 1.44 * (1 - np.exp(-t * 29))) + 0.48 * sin(hz(notes[0]) * t)
                put(y * np.exp(-7.2 * t) * (1 - np.exp(-t * 133)) * (0.239 if i % 2 == 0 else 0.13), start)
                if 18 <= start < 106:
                    k = [1, 2, 3, 4, 2, 3, 1, 3][i]
                    bell(
                        start + 0.3,
                        notes[k] + (12 if j % 2 else 0),
                        0.049 + (i % 3) * 0.011,
                        0.58 * (-1) ** i,
                        bed,
                        0.68,
                    )
                    t = tt(0.095)
                    put(
                        noise(0.095, 4200, 8000) * 0.047 * np.exp(-t * 61) * (1 - np.exp(-t * 1450)),
                        start + 0.301,
                        0.32 * (-1) ** i,
                    )
    for i in range(2):
        d = 6.5
        t = tt(d)
        tint = noise(d, 80, 550) * 0.072 + noise(d, 340, 2050) * 0.026
        put(tint * np.clip((d - t) * 0.41, 0, 1) * np.clip(t * 12, 0, 1), 0, (-1) ** i * 0.96, fx)
    for k, p, vol, width in [
        ("gold", 0.13, 0.13, 0.84),
        ("blue", 0.18, 0.17, 1.53),
        ("rewind", 0.38, 0.24, 1.59),
        ("grid", 0.24, 0.23, 2.42),
        ("tap", 0.04, 0.17, 1.52),
        ("route", 0, 0.26, 1.66),
        ("forecast", 0.42, 0.19, 1.6),
        ("model", 0.27, 0.16, 2.1),
        ("sum", 0.02, 0.13, 1.27),
        ("graph", 0.07, 0.22, 1.74),
        ("switch", 0.1, 0.24, 1.25),
        ("four", 0.27, 0.15, 1.93),
        ("sync", 0.13, 0.135, 1.6),
        ("end", 0.01, 0.19, 1.5),
    ]:
        sweep(at(k, p), width, vol, -1 if k in ["rewind", "grid", "end", "switch"] else 1)
    for k, p, n, pan in [
        ("gold", 0.58, 69, -0.51),
        ("blue", 0.62, 74, 0.61),
        ("bounce", 0.32, 82, 0.46),
        ("snap", 0.68, 74, 0),
        ("surge", 0.6, 65, 0),
        ("tap", 0.76, 74, 0),
        ("fast", 0.21, 69, -0.35),
        ("leo", 0.14, 77, -0.39),
        ("first", 0.56, 69, -0.3),
        ("long", 0.29, 62, 0.3),
        ("switch", 0.6, 74, 0.34),
        ("short", 0.43, 81, -0.32),
        ("four", 0.12, 77, 0.23),
        ("aim", 0.85, 74, 0.32),
        ("accept", 0.56, 81, 0),
        ("commit", 0.49, 77, 0),
        ("answer", 0.4, 74, 0.08),
    ]:
        bell(at(k, p), n, 0.218, pan)
    for k, p, pitches in [
        ("gps", 0.4, [86, 81, 77]),
        ("grid", 0.25, [62, 69, 76, 77, 81]),
        ("cells", 0.26, [77, 74]),
        ("pings", 0.27, [74, 77, 81, 84]),
        ("measure", 0.25, [72, 74]),
        ("weigh", 0.04, [74, 77, 81]),
        ("sum", 0.23, [69, 72, 74]),
        ("weights", 0.13, [65, 69, 74, 77]),
        ("accept", 0.57, [74, 77]),
        ("commit", 0.4, [62, 69, 74]),
        ("answer", 0.35, [62, 65, 69, 74]),
    ]:
        for i, n in enumerate(pitches):
            delta = {"weigh": 1.54, "sum": 22 / 30, "gps": 0.4, "grid": 0.27, "answer": 0.28}.get(k, 0.17)
            bell(at(k, p) + i * delta, n, 0.103, -0.5 + i * 0.22, long=1.55 if k == "answer" else 0.68)
    for k, p in [
        ("show", 0.14),
        ("blue", 0.39),
        ("tap", 0.76),
        ("jam", 0.18),
        ("long", 0.62),
        ("four", 0.05),
        ("commit", 0.51),
        ("end", 0.65),
    ]:
        thud(at(k, p), 0.37)
    # Car pass, tire hiss and low motor easing to idle at the curb.
    t = tt(4.67)
    sp = np.clip(1 - t / 3.1, 0, 1)
    engine = sin(np.cumsum((50 + 63 * sp) / rate)) + 0.3 * sin(np.cumsum((153 + 185 * sp) / rate))
    v = (
        (0.15 * engine + noise(4.67, 115, 890) * 0.152 + noise(4.67, 1700, 6100) * 0.035)
        * (0.25 + 0.75 * sp)
        * np.minimum(t * 3, 1)
    )
    put(v * sp, at("end"), 0.74, fx)
    put(v * (1 - sp), at("end"), -0.2, fx)
    # Frame-envelope side chain, with gain based on the actual recorded vocal energy.
    width = rate // 30
    db = np.sqrt(np.mean(mono.reshape(-1, width) ** 2, axis=1))
    duck = np.convolve(np.clip(db / 0.034, 0, 1), np.ones(13) / 13, mode="same")
    duck = np.interp(np.arange(length) / width, np.arange(len(db)), duck)
    voice_rms = np.sqrt(np.mean(mono**2))
    gain = lambda x, db: voice_rms * 10 ** (db / 20) / np.sqrt(np.mean(x * x))
    bed *= gain(bed, -13.9)
    bed *= 1 - 0.28 * duck[:, None]
    fx *= gain(fx, -19.6)
    time = np.arange(length) / rate
    fade = np.minimum(1, time * 11) * np.minimum(1, (time[-1] - time) * 1.42)
    music = (bed + fx) * fade[:, None]
    result = mono[:, None] + music

    def write(name, samples):
        with wave.open(name, "wb") as h:
            h.setparams((2, 2, rate, 0, "NONE", "NONE"))
            h.writeframes((np.clip(samples, -1, 1) * 32767).astype("<i2").tobytes())

    write(".cache/score.wav", music)
    write(".cache/pre.wav", result / max(1, np.max(np.abs(result)) * 1.03))

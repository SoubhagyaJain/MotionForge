---
name: sync-audio
description: "Generate local narration, align recorded voice and sound effects to Remotion frames, mix the master and deliver synchronized captions for MotionForge."
---

# Let the voice set the clock

Use this project's audio script and the dedicated ~/.cache/motionforge model directory. Leave MOTIONFORGE_MODELS unset unless the user supplied a separate model directory for MotionForge. Never point the script at another skill's cache or environment. If models are absent, use the verified download built into audio.py.

Use the project’s `npm run voice`. This invokes [audio.py](../../template/scripts/audio.py) using uv's isolated script environment, downloads hash-checked Kokoro assets on first use and keeps speech local. Use MOTIONFORGE_MODELS for a pre-provisioned model directory. For a recorded take place one clean file per cue at recordings/ID.wav. Recorded files win over generated speech. For languages outside the default English model use supplied or authorized local recordings and suitable fonts.

The script writes a 48 kHz stereo mix, per-phrase captions and src/timing.json. The first voice starts at frame 4. All cues are quantized up to whole frames. Gaps are silence in frames after speech. Reserve a readable final hold. Treat duration as a result, measure before designing motion. Rerun voice after changing story.json or recordings. Cached synthesis is keyed by text, model package, voice and speed.

- Say is the spoken string. Caption can supply a different printed spelling. Use short clauses and meaningful line breaks. Listen for pronunciation, cuts, repeated syllables and pauses. Adjust punctuation or supply a take if necessary.
- Choose sfx from tap, tick, low, send, save. Optional at is a fraction of speech in [0,1]. Put the visible contact at the same offset. A restrained accent is enough. Default to no music for a dense technical explanation. Add a licensed bed only when appropriate and duck it beneath speech before normalization.
- Loudness is measured twice around an FFmpeg loudnorm pass, targeting −19.2 LUFS and a true peak ceiling of −3.6 dBTP. Confirm the delivered encode in [QA](../finish-video/SKILL.md). Low peaks alone do not justify boosting a correctly leveled master.

Inspect the timing, audition the mix, then use [motion-design](../motion-design/SKILL.md). Do not claim forced word alignment. Split cues or locate precise landmarks by ear when changing visuals inside a phrase.

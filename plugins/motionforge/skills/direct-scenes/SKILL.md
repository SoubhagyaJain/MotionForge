---
name: direct-scenes
description: "Storyboard a MotionForge explainer or analyze a reference movie for its pacing, typography, color, sound, UI states and transitions."
---

# Direct one visible change at a time

Create board.md in the film project. For each cue record the spoken landmark, starting state, action, end state, persistent anchor, text, sound and eventual review frame. Include styling, target, sources and any requested duration. A useful row might keep the player fixed, move an image from cache to cover on “hit”, and leave the server lane inactive through the next clause.

## Learn from an available reference

Read [the style notes](../../references/direction.md). With a local portrait movie, run `uv run --no-project --with numpy python scripts/measure.py "<absolute-video-path>" ref` in the generated project. Inspect ref.json, ref.csv and a board. On Windows or POSIX this FFmpeg invocation makes a 60-second overview at five-second intervals.

```sh
ffmpeg -v error -i "source.mp4" -vf "fps=1/5,scale=216:-2,tile=4x3" -frames:v 1 overview.jpg
```

Adjust the interval or use more pages to cover longer material. For one transition use `-ss 12.3` before the input and `-vf "scale=216:-2,tile=5x3"` to see 15 consecutive source frames. Inspect the beginning, middle and end, longest hold, a rapid transition, tiny UI changes and matching speech. Listen to the soundtrack when possible. Report what was measured and what was inferred. Analyze local files locally unless authorized otherwise.

Choose a motif that can survive the entire explanation. Decide which shapes will stay completely still. Budget a second visual layer for exceptions. Avoid changing viewpoint while someone reads. A pan is earned when a real object leaves the field. Specify how the next shot inherits position, size or direction. For a new format adapt Stage, composition dimensions and QA expectations together. Keep pixel density and legibility across sizes.

Send asset specifications to [assets](../make-assets/SKILL.md) and align the visual cues with [measured speech](../sync-audio/SKILL.md).

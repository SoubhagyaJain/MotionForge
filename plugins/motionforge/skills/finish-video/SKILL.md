---
name: finish-video
description: "Render, compare, diagnose and iteratively refine a MotionForge Remotion film, including automated frame, audio, visual and sync checks."
---

# Render, inspect, correct, repeat

Run commands in the generated project. Regenerate speech after script or take changes. Keep source and output outside installed plugins.

1. Run `npm run check`, `npm test`, and `npm run stills`. Use `npm run stills -- 0 17 45` to sample specific frames. Inspect real images in out/stills. For first cuts or major changes run `npm run draft` and `npm run qa -- --draft`. With a reference append `--reference "ref.json"` after the npm separator, or supply a local portrait MP4. For a new subject use [direction](../direct-scenes/SKILL.md) to identify comparable actions.
2. Read the QA JSON, frame CSV and contact sheets in out/draft-qa. Look at stills on both sides of high-change frames, label replacements and semantic landings. Check at phone size for lost contrast, collisions, timing, wrong direction, clipping and a readable last frame. Play or audition excerpts including the last spoken line. Report any sensory checks you cannot perform.
3. Automate corrections with the existing text fit, row reflow and measured speech timing. Fix anything left in source. For a long hold add a meaningful action only if the narration advances, for instance compare two stored tags, then reveal the response. Keep an intentional reading hold. For dense frames reduce secondary content before shrinking type. For simultaneous movement pin the actor and animate the evidence. For sync drift rerun voice and move the visual to the correct cue. Render the affected frames, inspect and record the improvement. Repeat until the acceptance criteria are met. Do not hide failures by relaxing limits.
4. Run `npm run render`, then `npm run qa` or `npm run qa -- --reference "ref.json"`. For one command on a prepared project, `npm run film` rebuilds speech, checks types, renders and analyzes. Review the *final* board and audio. After any visual change rerender the master. Check out/film.mp4, out/captions.srt and out/film-qa/review.json.

[Review script](../../template/scripts/review.py) decodes each frame and checks stream format, frame count, A/V endpoints, near-blank runs, cue audio and levels. Holds over 2.25 seconds and style differences are warnings to judge in context. A successful command cannot certify creative quality or word-level sync. Compare matched actions side by side and keep a brief findings log with before/after measurements and artistic exceptions. Always return the actual files and explain any unresolved defect.

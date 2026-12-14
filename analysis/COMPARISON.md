# What changed between renders

[Play the master](https://soubhagyajain.github.io/MotionForge/) · [Draft measurements](draft.json) · [Read the reference study](REFERENCE.md) · [Open the final checks](../demo/qa/review.json)

The purpose of the comparison was to see if someone could follow the same object through three visits. I used the chat film for the closest timing comparison and all four sources for the broader range. The shots differ in content. Pixel similarity would reward recreating the wrong interface. The pictures below compare the same kind of action, at matched scale.

**Each pair shows the first draft on the left and the final render on the right.** The accompanying text describes the reference. FFmpeg extracted the encoded movies at 360 × 640 per column. The draft is 540 × 960 and the master is 1080 × 1920. This affects fine edges and compression, so treat small differences in the measurements as approximate.

## 1. Let the label occupy its focus area

![Afterglow draft and master at frame 353](edits/pair-1.jpg)

The pull-request example fits the outline tightly to the affected field. The first cache-miss highlight had a conspicuous gap on its left. The final label is centered in a narrower box. “No saved copy” identifies what is missing. The reusable UI guidance now checks label bounds and the relationship between paired fields.

## 2. Leave enough time for the answer

![Afterglow draft and master at frame 1433](edits/pair-2.jpg)

The database diagram contains multiple related tables. A three-row comparison carries the same role for this smaller story. I kept the result stable in both renders. The last 69 frames trigger the automated long-hold warning. At that point the voice lands on a single full transfer and the audience needs to read three different outcomes. This hold is intentional.

## 3. Make elapsed time visible

![Afterglow draft and master at frame 717](edits/pair-3.jpg)

The reference uses a steady actor pair while the lower region explains a new fact. In the first draft, the line comparing age and lifetime remained still for over three seconds. The final cut highlights the age as the narrator says the copy is fresh. Four of five segments remain. The cache artwork is still the same size and in the same place.

## 4. Show the reason before the result

![Afterglow draft and master at frame 1192](edits/pair-4.jpg)

The original uses a boundary around the object being transformed. The draft left a five-second hold around tag validation and labeled the outgoing value ambiguously. The final rendering displays both ETags, labels the request If-None-Match, outlines the two matching values, then draws the check. A further full-resolution pass kept the cache in its validating state until the small response packet arrived. In the film only the local leg carries an image on this visit.

## Measurement and review

| Metric | Four sources | Draft | Final |
| --- | ---: | ---: | ---: |
| Frame rate | 30 | 30 | 30 |
| Typical graphic coverage | 16.0–33.4% | 31.37% | 30.15% |
| Typical bright area | 0.93–2.25% | 1.86% | 1.80% |
| Nearly still frames | 27.07–60.77% | 73.07% | 59.02% |
| Frames with larger changes | 4.06–15.07% | 7.73% | 8.07% |
| Integrated loudness | −19.4 to −19.1 LUFS | −19.2 | −19.2 |
| True peak | −3.7 to −3.5 dBTP | −6.5 | −6.5 |

The revised film has more locked frames than the chat sample alone (46.55%). It uses larger type, a shorter arc, a 3D hero and fewer simultaneous nodes. Its lower audio peaks leave additional headroom at the same integrated level. I kept these differences for readability and the original album theme. The measurements show comparable characteristics within the set. They do not prove a subjective quality ranking.

- [Draft data](draft.json) and [final data](../demo/qa/frames.json) come from every decoded frame. The [frame log](../demo/qa/frames.csv) has 1,474 rows. The [first](../demo/qa/board-1.jpg) and [second](../demo/qa/board-2.jpg) boards show a review position in all 18 spoken cues.
- The final picture is H.264 yuv420p at 1080 × 1920 and 30 fps for 49.133333 s. The stereo AAC track runs 49.133 s at 48 kHz. No missing audio cues, blank runs, duration mismatches or level failures were detected. I checked rendered boards, focused stills and audio excerpts. Timing of each spoken phrase is exact to a frame of the prepared mix. Positions of words within phrases are approximate.
- The reusable workflow now measures and fits text with the loaded font, reflows rows, wraps captions, quantizes the mix, flags long holds and checks the rendered output. Editorial corrections were made by an agent working on the Remotion source. Unseen subjects still require visual review.

## Reproducibility

Use `python scripts/compare.py draft.mp4 master.mp4` with equal-length Afterglow cuts and FFmpeg on PATH. The early draft stays local. See [the storyboard](../demo/BOARD.md) and [the reusable package](../plugins/motionforge/README.md) for the timing and render steps.

The package was tested using Node 24, Codex CLI 0.177.4 and Claude Code 2.1.278 on Windows. I validated all eight skills, installed the extracted ZIP with isolated configuration directories for both hosts, and checked that each cached copy created a project in a path containing spaces. Both CLIs registered the plugin. I did not run two independent paid host-model sessions. The separate [conveyor test](https://github.com/SoubhagyaJain/MotionForge/releases/download/v1.0.1/Conveyor.mp4) used the skill with a new prompt and generated a different animated scene. This additional test ran at draft resolution and passed [its checks](../demo/conveyor/qa/review.json). To reproduce it create a new starter project, copy in demo/conveyor/story.json and demo/conveyor/src/Film.tsx at the same relative paths, then run the normal workflow.

---
name: write-script
description: "Write or revise a MotionForge explainer script with speakable clauses, verifiable claims and stable timed cue identifiers."
---

# Write for the pictured action

Write the narration directly in the MotionForge project using the cue contract below. Keep script validation and the finished-film handoff within this plugin. For a requested video, continue through [create-video](../create-video/SKILL.md) with the same project.

Turn the topic into a question the audience could ask. Pick a concrete, named example and one variable to change. Demonstrate the ordinary case first. Introduce a term only when its effect is visible. Let the final line resolve the opening with a test, a number or a decision. A nontechnical topic can use one journey, one transformation or a comparison. Avoid slogans, stock introductions and gratuitous calls to action.

For technical or current claims check authoritative sources. Put sources and qualifications in board.md, separate from spoken copy. Distinguish examples from guarantees. In the album film, five minutes is the server's chosen freshness lifetime for that image.

## Cue contract

Edit the generated project’s `story.json` using valid UTF-8 JSON. Read the [starter](../../starter/story.json). Required fields are a nonempty cues array with a unique lower-case id matching `[a-z][a-z0-9-]*` and nonempty say per cue. Title is for humans. The audio stage reads voice, speed, optional cue gap, caption, sfx and at. Keep identifiers stable across script changes.

```json
{"title":"A waiting list","voice":"af_heart","speed":1.05,"cues":[
  {"id":"question","say":"Who gets the next copy?","gap":7},
  {"id":"pickup","say":"Mia asked first, so she gets the notice.","sfx":"send","at":0.58,"gap":26}
]}
```

Start near 145–175 spoken words per minute for an accessible cut. Prefer 6–15 words per breath. Give names and numbers space. Use punctuation for phrasing, spell out ambiguous spoken acronyms, and use caption for the printed equivalent. Use separate cues at precise synchronization points. Avoid cutting a sentence into unnatural fragments. After [synthesis](../sync-audio/SKILL.md) adjust the copy to meet the runtime. Hand the stable ids to [direction](../direct-scenes/SKILL.md).

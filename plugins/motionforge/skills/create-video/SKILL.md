---
name: create-video
description: "Create a professional animated explainer video about a topic from a natural-language prompt. Direct the complete MotionForge workflow through a narrated, checked Remotion MP4 and captions."
---

# Direct the film

For this workflow, use only the seven sibling production skills linked below. Keep writing, direction, voice and rendering inside MotionForge. Never load another explainer skill, invoke its helpers, or reuse its private templates, virtual environment or cached files. If something is missing, repair the MotionForge setup or explain the dependency. This applies to revisions and retries as well as new films.

Use the topic and constraints in the user's prompt. Complete the production in the current task. An outline or a poster is only an intermediate result. Assume a curious general audience, one core idea, about 35–60 seconds, English narration and vertical framing when unspecified. Honor supplied copy, media, target audience, aspect and duration. Ask only for missing essentials. Use the available host model for all writing, shot design and TSX edits. No separate chat API is involved.

## Workspace

Find this file's directory on disk. Its grandparent is the plugin root, with `scripts/new.mjs`, `starter`, `template` and `skills`. Claude Code can also resolve `${CLAUDE_PLUGIN_ROOT}`. Quote paths. Check Node 20+, npm, uv, FFmpeg and ffprobe. Read [the local guide](../../README.md) for installation or missing dependencies. Work in the user's project, outside the installed plugin. Reuse an existing project when revising it.

Run `node "<plugin-root>/scripts/new.mjs" "<new-project>"` and then `npm ci` inside that folder. Use `--demo` only for the album-art example. The starter is a working library example. Replace its narration AND its imagery, including the book and both names. Never deliver a retitled example. Use original, user-provided or appropriately licensed assets.

## Run the following linked skills in order

Read their SKILL.md files directly from the plugin even if only this skill was loaded. They are stages of one task. Keep the same project, cue identifiers, assets and working files throughout.

1. [Script](../write-script/SKILL.md) writes `story.json`. [Direction](../direct-scenes/SKILL.md) maps every cue to a state in `board.md` and analyzes provided references.
2. [Voice and sound](../sync-audio/SKILL.md) measures real audio using `npm run voice`. Inspect the resulting timing before choosing motion offsets.
3. [Assets](../make-assets/SKILL.md), [UI](../animate-ui/SKILL.md) and [animation](../motion-design/SKILL.md) produce the actual film in `src/Film.tsx` plus topic-specific components. Use the stages appropriate to the subject. Preserve spatial relationships across edits.
4. [Finish](../finish-video/SKILL.md) runs type checks, tests, previews, a draft when useful, the full render and QA. Read the boards, refine the work, render and verify again after changing it.

Deliver links to the movie, caption file, editable project and review. Mention actual resolution, duration, source assumptions, synthetic narration and any caveats. Keep private assets local. Publishing or sharing requires a separate request.

# MotionForge

A topic becomes a narrated portrait film in Codex or Claude Code. The host agent writes the script, directs shots, edits React components, renders with Remotion and inspects the movie. Local scripts handle the repeatable steps. There is no additional application, chat API key or hosted voice service.

## Install

Have Node.js 20+ with npm, [uv](https://docs.astral.sh/uv/getting-started/installation/), [FFmpeg and ffprobe](https://ffmpeg.org/download.html) on PATH, plus a plugin-capable Codex or Claude Code CLI. The tested system runs Node 24 on Windows. On Linux see [Chromium dependencies](https://www.remotion.dev/docs/miscellaneous/linux-dependencies). Check the [Remotion terms](https://www.remotion.dev/license) for your production use.

Extract the ZIP and enter the motionforge folder containing plugin.json. Run **one** command.

| Host | Command |
| --- | --- |
| Codex | `node scripts/install.mjs codex` |
| Claude Code | `node scripts/install.mjs claude` |
| Both | `node scripts/install.mjs both` |

The installer stages this release in ~/.motionforge/marketplaces/1.0.1, registers the local marketplace and enables the plugin via the selected native CLI. Set MOTIONFORGE_HOME for another base directory. The installer reuses an existing release with this version. Start a new agent session in a writable project and say

> Create a professional animated explainer video about how a cache works.

Explicit shortcuts are `$motionforge:create-video Explain how eclipses work` in Codex and `/motionforge:create-video Explain how eclipses work` in Claude Code. Normal host permissions apply. MotionForge uses its own scriptwriting, voice, rendering and QA skills. The installer leaves unrelated skills untouched. To reserve another local Codex skill for explicit requests, set `policy.allow_implicit_invocation` to `false` in that skill’s agents/openai.yaml as described in [Codex skill metadata](https://developers.openai.com/codex/skills/).

### Manual install or local development

Run `node scripts/install.mjs prepare` to prepare the marketplace only. Use the printed absolute directory or the full source repository root as PATH. This also works when the CLI is only available as a shell shim.

```sh
codex plugin marketplace add "PATH"
codex plugin add motionforge@motionforge-local
```

```sh
claude plugin marketplace add "PATH"
claude plugin install motionforge@motionforge-local
```

Check `codex plugin list` or `claude plugin list`. If the marketplace already exists, check its registered path before changing it. For temporary testing, use `claude --plugin-dir "/absolute/path/to/motionforge"`. The package follows [OpenAI's plugin format](https://developers.openai.com/codex/plugins/build) and the [Claude Code layout](https://code.claude.com/docs/en/plugins). It includes a portable manifest, both host manifests, eight skills and their resources.

## Reproduce the demo

Run these from the folder containing this guide. Create a new project outside the plugin.

```sh
node scripts/new.mjs ../afterglow --demo
cd ../afterglow
npm ci
npm run film
npm test
```

Omit `--demo` for the shorter library example. These commands reproduce prepared examples. In the natural-language workflow your coding agent creates a new script **and** composition for each topic.

| Command after project setup | Result |
| --- | --- |
| `npm run voice` | Generate or import speech and write src/timing.json, public/mix.wav and out/captions.srt |
| `npm run check` and `npm test` | Type checking, cue validation, recording precedence, retiming and failure tests after voice |
| `npm run studio` | Remotion preview after voice |
| `npm run stills -- 0 45 90` | Inspect chosen frames, or omit numbers for one per phrase |
| `npm run draft` then `npm run qa -- --draft` | 540 × 960 preview and review |
| `npm run render` then `npm run qa` | 1080 × 1920, 30 fps H.264 with 48 kHz AAC plus reports |
| `npm run qa -- --reference "/path/to/ref.mp4"` | Compare frame and audio statistics. Accepts a previously generated frames.json too |
| `npm run film` | Synthesize, type check, render and verify the master |

The movie is out/film.mp4. Captions are a separate UTF-8 SRT. In out/film-qa review the JSON, frame CSV and JPG boards, including any warnings. Text fits within declared widths and fails when it would become unreadable. The agent judges storytelling and timing, edits the source and renders again when needed.

## How to edit a production

Start at [create-video](skills/create-video/SKILL.md). [Script](skills/write-script/SKILL.md) defines stable identifiers and [direction](skills/direct-scenes/SKILL.md) defines the visual state at each cue. [Sound](skills/sync-audio/SKILL.md) measures actual duration. [Assets](skills/make-assets/SKILL.md), [UI](skills/animate-ui/SKILL.md) and [motion](skills/motion-design/SKILL.md) share a design plane and timing helpers. [Finishing](skills/finish-video/SKILL.md) closes the review loop. [Style notes](references/direction.md) describe the source-derived defaults.

- Edit story.json. Use say for speech, caption for alternate spelling, gap for silent frames, sfx for a preset and at for its fractional position in the line. Supply clean recordings/ID.wav per cue to override synthetic speech. English is the built-in narration language. Regenerate audio after changing the text or takes. Split long cues at precise landmarks.
- Edit src/Film.tsx and its imported React components. src/motion.tsx and src/Recipes.tsx provide helpers. src/Art.tsx and src/Vinyl.tsx demonstrate original SVG and WebGL assets. For another ratio update Stage, composition size, analysis proxy and QA dimensions together.
- First use downloads locked npm dependencies, Chromium, a uv-managed Python environment and, if needed, [Kokoro assets](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0). The model and voice files are hash-checked. Set MOTIONFORGE_MODELS to a directory containing kokoro-v1.0.int8.onnx and voices-v1.0.bin to provision them manually. The default is ~/.cache/motionforge. Python dependencies are pinned inline. Media processing and speech synthesis run locally.
- On low-memory systems set MOTIONFORGE_JOBS to 1 or 2. Default is 3. The software GL backend is swangle. Try MOTIONFORGE_GL=angle for an alternative backend. npm may warn about the esbuild install script. Confirm the type check and a preview before changing npm policy.
- Use permitted assets and voices. The album illustration is original geometry and its artist and metadata are fictional. Fontsource supplies the fonts. Models, fonts and packages retain their own terms.

The default visual measurements assume dark portrait animation. Use visual judgment for unrelated styles. QA checks duration, codecs, blackouts, levels and audio presence. It cannot certify equal creative quality, factual accuracy or word-level sync.

# MotionForge

**Make a narrated animated explainer in Codex or Claude Code.** Describe the idea. Your agent writes the script, animates an editable Remotion project, and checks the rendered film.

[![Three excerpts from Afterglow showing the record sleeve, a cache miss, and the final download comparison](demo/preview.gif)](https://soubhagyajain.github.io/MotionForge/)

**[▶ Watch Afterglow with sound](https://soubhagyajain.github.io/MotionForge/)** · [Download MP4](https://github.com/SoubhagyaJain/MotionForge/releases/download/v1.0.1/Afterglow.mp4) · [Captions](demo/Afterglow.srt) · [Editable project](https://github.com/SoubhagyaJain/MotionForge/releases/download/v1.0.1/afterglow-project.zip)

> Create a professional animated explainer video about why album art loads faster the second time.

The demo follows one album cover through three visits to a music app. A Three.js record slides out of its sleeve, the artwork travels between a server and a phone, and the final table shows why the app only downloads the image once. The three panels above come from the finished film.

**49 seconds** · 1080 × 1920 · 30 fps · 18 narration cues · Synthetic English voice

## Why Uber Doesn't Always Send You the Nearest Driver

[![A gold car is two minutes away, but the blue car three minutes away gets the ride. Watch the Uber matching explainer.](docs/nearest-driver/poster.jpg)](https://soubhagyajain.github.io/MotionForge/nearest-driver/)

**[▶ Watch with sound and captions](https://soubhagyajain.github.io/MotionForge/nearest-driver/)** · [MP4](docs/nearest-driver/nearest-driver.mp4) · [English captions](demo/nearest-driver/captions.srt) · [Editable project](demo/nearest-driver/)

The concert ends. Your closest driver is two minutes away. Why would Uber offer your ride to someone three minutes away? Follow one request through a 3D city and see how a second rider around the corner changes the math.

This two-minute widescreen demo uses Three.js and React Three Fiber. The [storyboard and sources](demo/nearest-driver/board.md) explain which details come from Uber's engineering publications and which numbers illustrate the example.

## Install

You need **Node.js 20+** with npm, [uv](https://docs.astral.sh/uv/getting-started/installation/), [FFmpeg and ffprobe](https://ffmpeg.org/download.html), and a plugin-capable Codex or Claude Code CLI on your PATH.

[Download MotionForge v1.0.1](https://github.com/SoubhagyaJain/MotionForge/releases/download/v1.0.1/motionforge.zip), extract it, and open a terminal in the `motionforge` folder. Run the command for your host.

| Host | Command |
| --- | --- |
| Codex | `node scripts/install.mjs codex` |
| Claude Code | `node scripts/install.mjs claude` |
| Both | `node scripts/install.mjs both` |

Start a new agent session in a writable project and ask for a video. Include the audience or runtime when they matter.

> Create a professional animated explainer video about how a conveyor belt moves a book. Keep it under 10 seconds.

[Watch the eight-second test render](https://github.com/SoubhagyaJain/MotionForge/releases/download/v1.0.1/Conveyor.mp4) · [Read its storyboard](demo/conveyor/board.md) · [Inspect the animation](demo/conveyor/src/Film.tsx)

The agent writes new scenes for each topic. Rendering and speech synthesis run locally. The first run downloads dependencies, Chromium and voice models. You can supply your own recordings. See the [installation and production guide](plugins/motionforge/README.md) for manual setup, narration controls and troubleshooting.

## Render the demo from source

This path works without a coding agent. Run the following in a terminal with Git and the production dependencies above.

```sh
git clone https://github.com/SoubhagyaJain/MotionForge.git
cd MotionForge
node plugins/motionforge/scripts/new.mjs my-film --demo
cd my-film
npm ci
npm run film
npm test
```

Open `out/film.mp4` and `out/captions.srt`. The review folder, `out/film-qa/`, contains frame boards, measurements and warnings. Run `npm run studio` to inspect the timeline. Omit `--demo` when scaffolding to start with the shorter library example.

## Inside the workflow

| Stage | What the agent produces |
| --- | --- |
| [Direct the film](plugins/motionforge/skills/create-video/SKILL.md) | One project with a common timeline |
| [Write](plugins/motionforge/skills/write-script/SKILL.md) and [storyboard](plugins/motionforge/skills/direct-scenes/SKILL.md) | Short spoken cues in `story.json` and a shot plan in `board.md` |
| [Time the narration](plugins/motionforge/skills/sync-audio/SKILL.md) | Local Kokoro voice or recorded takes, sound effects, an audio mix and captions |
| [Draw assets](plugins/motionforge/skills/make-assets/SKILL.md) and [animate UI](plugins/motionforge/skills/animate-ui/SKILL.md) | Original SVG artwork, Three.js geometry and editable interface states |
| [Animate](plugins/motionforge/skills/motion-design/SKILL.md) | A frame-driven Remotion composition with typography and transitions |
| [Render and review](plugins/motionforge/skills/finish-video/SKILL.md) | An MP4, cue checks, loudness measurements and visual review boards |

The [storyboard](demo/BOARD.md) and [source composition](plugins/motionforge/template/src/Film.tsx) show how this fits together. The [reference study](analysis/REFERENCE.md) and [draft comparison](analysis/COMPARISON.md) document why the timing changed during production.

## Verification and limits

The [published film report](demo/qa/review.json) covers 1,474 decoded frames. It flags the closing hold, which leaves the three rows on screen for reading. Automated checks catch technical faults. The editor still needs to review legibility, story accuracy and synchronization within each phrase.

The default project targets portrait video and English narration. The release was tested on Windows with Node 24. See [release checks and packaging](scripts/README.md) for the commands and platform scope. Review [Remotion licensing](https://www.remotion.dev/license) and the terms of any media, fonts and models you use.

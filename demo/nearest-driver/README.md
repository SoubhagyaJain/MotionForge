# Why Uber Doesn't Always Send You the Nearest Driver

[Watch the film](https://soubhagyajain.github.io/MotionForge/nearest-driver/) · [Web MP4](../../docs/nearest-driver/nearest-driver.mp4) · [English subtitles](captions.srt) · [Storyboard and references](board.md)

One rider leaves a concert. A second rider requests a car around the corner. In this example, swapping their drivers cuts the combined wait from nine minutes to four. The city, demand counts and travel times are illustrative. The storyboard links each technical concept to Uber's public writing.

## Run locally

Use the [MotionForge prerequisites](../../README.md#install). From the repository root, run the following commands.

```sh
cd demo/nearest-driver
npm ci
npm run voice
npm run check
npm test
npm run studio
```

The voice step creates the timing data, stereo mix and captions required by the preview. It uses MotionForge's local Kokoro cache and the synthetic English voice `af_heart`. Run it again after changing the narration. The editorial breaks in [captions.mjs](scripts/captions.mjs) must match the spoken text.

## Render and verify

```sh
npm run stills -- 215 968 2013 2774 3599
npm run render
npm run qa
uv run --no-project --script scripts/verify.py
```

The master is a 1920 × 1080, 30 fps MP4 in `out/film.mp4`. The player serves a smaller 1280 × 720 copy of the entire film. The renderer uses ANGLE by default. Set `MOTIONFORGE_GL=swangle` for software rendering.

After generating the narration, you can check the committed video without rendering a new master. Run `npm run qa -- --web` followed by `uv run --no-project --script scripts/verify.py --web`.

## Edit the film

| Component | Purpose |
| --- | --- |
| [Script](story.json) and [score](scripts/score.py) | Spoken cues, music, sound effects and timing |
| [Scene](src/World.tsx), [geometry](src/city.ts) and [camera](src/lens.ts) | Frame-driven React Three Fiber and Three.js animation |
| [District](src/District.tsx) and [H3 data](scripts/mesh.mjs) | Pickup pin, cell counts and surge pricing. Run `npm run grid` to rebuild the grid after editing its origin. |
| [Forecast](src/Forecast.tsx) | Live and historical traffic, segment forecasts and route times |
| [Matching](src/Match.tsx) | Two driver assignments, shared wait time, acceptance and the database transaction |

The film uses original procedural geometry, vector graphics and synthesized sound. The accompanying poster was generated with OpenAI image generation using three frames from the film as references.

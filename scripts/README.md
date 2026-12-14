# Release checks

Run from the repository root. Packaging requires Python 3.11+ and PyYAML. With uv, run `uv run --no-project --with pyyaml python scripts/package.py`. The script validates both marketplaces, three manifests, eight skill directories, links and the contents of the resulting plugin ZIP.

## Install and render

Extract the ZIP outside the checkout. In separate test profiles run each of the four modes in the [installation guide](../plugins/motionforge/README.md). For isolated CLI tests set CODEX_HOME, CLAUDE_CONFIG_DIR and MOTIONFORGE_HOME to new, writable directories. Check each host's plugin list. Generate a project from the installed files and compare its source to the packaged example. Validate the plugin directory and root marketplace with `claude plugin validate` and `--strict`.

Use the [demo commands](../README.md#render-the-demo-from-source). The generated project's `npm test` checks cue validity and timing, duplicate cue rejection, WAV replacement and downstream retiming. It needs the audio pass first. Check the movie with `npm run qa` and inspect the boards. Review the exported file before publishing it.

## What was tested for v1.0.1

Windows, Node 24.19.0, Codex CLI 0.177.4 and Claude Code 2.1.278. Isolated installs for each host, both together and manual marketplace setup exposed the eight skills and scaffolded the demo. Claude Code strict validation passed. The CLI checks cover plugin installation and discovery. They do not measure how different models respond to a prompt.

A clean `npm ci`, `npm run film` and `npm test` run produced the same MP4 and captions as the release master. All three tests passed. The [QA report](../demo/qa/review.json) retains the warning about the deliberate closing hold.

## Media

`python scripts/preview.py path/to/film.mp4` generates the README animation. Use `python scripts/compare.py draft.mp4 master.mp4` to update the before-and-after pairs. Both commands require FFmpeg. Supply the four review films via `--references` only for a private, local comparison. The [study](../analysis/REFERENCE.md) explains the measurements.

Release downloads hold the full movies and project archives. Keep private source footage, model assets, third-party frame grabs, caches and generated working directories outside Git.

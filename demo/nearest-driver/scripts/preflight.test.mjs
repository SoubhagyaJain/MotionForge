import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
const story = JSON.parse(readFileSync('story.json', 'utf8').replace(/^\uFEFF/, ''));
test('unique cues, valid sound effects and timing', () => {
  const seen = new Set();
  assert.ok(story.cues.length > 0);
  for (const c of story.cues) {
    assert.match(c.id, /^[a-z][a-z0-9-]*$/);
    assert.ok(c.say.trim() && !seen.has(c.id));
    seen.add(c.id);
    assert.ok(!c.sfx || ['tap', 'low', 'tick', 'send', 'save'].includes(c.sfx));
    assert.ok(!c.at || (c.at >= 0 && c.at <= 1));
  }
});
test('freshly generated cues follow the audio and captions', () => {
  assert.ok(existsSync('src/timing.json'), 'Run npm run voice first');
  const { fps, frames, cues } = JSON.parse(readFileSync('src/timing.json', 'utf8'));
  const subtitles = readFileSync('out/captions.srt', 'utf8');
  let cursor = 4;
  assert.equal(cues.length, story.cues.length);
  for (const [i, c] of cues.entries()) {
    assert.equal(c.id, story.cues[i].id);
    assert.equal(c.say, story.cues[i].say);
    assert.ok(subtitles.replace(/\s+/g, ' ').includes((c.caption ?? c.say).replace(/\s+/g, ' ')));
    assert.equal(c.start, cursor);
    assert.ok(c.duration >= c.speech && c.speech > 0);
    cursor += c.duration;
  }
  assert.equal(cursor, frames);
  const duration = Number(
    execFileSync('ffprobe', [
      '-v',
      'error',
      '-show_entries',
      'format=duration',
      '-of',
      'csv=p=0',
      'public/mix.wav',
    ]),
  );
  assert.ok(Math.abs(duration - frames / fps) < 1 / fps);
});
test('duplicate identifiers fail, recordings override TTS and adjust the next cue', () => {
  const dir = mkdtempSync(join(tmpdir(), 'motionforge-'));
  const run = () =>
    spawnSync('uv', ['run', '--no-project', '--script', resolve('scripts/audio.py')], {
      cwd: dir,
      encoding: 'utf8',
    });
  try {
    mkdirSync(join(dir, 'recordings'));
    const audio = (file, dur) =>
      execFileSync('ffmpeg', [
        '-y',
        '-v',
        'error',
        '-f',
        'lavfi',
        '-i',
        'sine=frequency=440:duration=' + dur,
        join(dir, 'recordings', file + '.wav'),
      ]);
    const input = (ids) =>
      writeFileSync(
        join(dir, 'story.json'),
        JSON.stringify({ cues: ids.map((id) => ({ id, say: 'Example.' })) }),
      );
    audio('one', 1);
    audio('two', 1);
    input(['one', 'one']);
    const bad = run();
    assert.notEqual(bad.status, 0);
    assert.match(bad.stderr, /duplicate cue/);
    input(['one', 'two']);
    const timing = () => JSON.parse(readFileSync(join(dir, 'src/timing.json'), 'utf8')).cues[1].start;
    const ok = run();
    assert.equal(ok.status, 0, ok.stderr);
    const first = timing();
    audio('one', 2);
    const second = run();
    assert.equal(second.status, 0, second.stderr);
    assert.equal(timing() - first, 30);
  } finally {
    rmSync(dir, { force: true, recursive: true });
  }
});

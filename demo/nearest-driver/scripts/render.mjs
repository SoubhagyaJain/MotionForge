import { bundle } from '@remotion/bundler';
import { openBrowser, selectComposition, renderMedia, renderStill } from '@remotion/renderer';
import { readFileSync as read, mkdirSync, renameSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const mode = process.argv[2];
if (!['render', 'draft', 'stills'].includes(mode)) throw Error('Unknown render mode');
if (createHash('sha256').update(read('story.json')).digest('hex') !== read('.cache/story.sha', 'utf8').trim())
  throw Error('Script changed. Run npm run voice again.');
const { frames, cues } = JSON.parse(read('src/timing.json'));
const serveUrl = await bundle({ entryPoint: resolve('src/index.tsx') });
const chromiumOptions = { gl: process.env.MOTIONFORGE_GL || 'angle' };
const puppeteerInstance = await openBrowser('chrome', { chromiumOptions });
const base = {
  onBrowserLog: (m) => {
    if (m.type === 'error' || m.text.includes('GPU:')) console.log(m.text);
  },
  serveUrl,
  puppeteerInstance,
  chromiumOptions,
  timeoutInMilliseconds: 90000,
};
try {
  const composition = await selectComposition({ ...base, id: 'Explainer' });
  if (composition.durationInFrames !== frames) throw Error('Stale timing');
  const opts = { ...base, composition };
  if (mode === 'stills') {
    mkdirSync('out/stills', { recursive: true });
    const picks =
      process.argv.length > 3
        ? process.argv.slice(3).map(Number)
        : cues.map((c) => c.start + Math.floor(0.7 * c.speech));
    for (const frame of picks) {
      await renderStill({
        ...opts,
        frame,
        scale: 2 / 3,
        imageFormat: 'png',
        output: 'out/stills/' + frame + '.png',
      });
      console.log('Still', frame);
    }
  } else {
    const id = mode === 'draft' ? 'draft' : 'film';
    let last = -1;
    await renderMedia({
      ...opts,
      codec: 'h264',
      colorSpace: 'bt709',
      pixelFormat: 'yuv420p',
      imageFormat: 'jpeg',
      jpegQuality: id === 'film' ? 97 : 90,
      crf: id === 'film' ? 16 : 21,
      muted: true,
      scale: id === 'film' ? 1 : 0.5,
      concurrency: Number(process.env.MOTIONFORGE_JOBS || 3),
      outputLocation: '.cache/' + id + '.mp4',
      onProgress: ({ progress }) => {
        const n = Math.floor(progress * 20);
        if (n > last) {
          console.log(n * 5 + '%');
          last = n;
        }
      },
    });
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-loglevel',
        'error',
        '-i',
        '.cache/' + id + '.mp4',
        '-i',
        'public/mix.wav',
        '-map',
        '0:v',
        '-map',
        '1:a',
        '-c:v',
        'copy',
        '-c:a',
        'aac',
        '-b:a',
        '192k',
        '-ar',
        '48000',
        '-metadata',
        'title=' + JSON.parse(read('story.json', 'utf8').replace(/^\uFEFF/, '')).title,
        '-movflags',
        '+faststart',
        '-af',
        'apad',
        '-t',
        String(frames / composition.fps),
        'out/' + id + '.tmp.mp4',
      ],
      { stdio: 'inherit' },
    );
    renameSync('out/' + id + '.tmp.mp4', 'out/' + id + '.mp4');
  }
} finally {
  await puppeteerInstance.close({ silent: true });
}

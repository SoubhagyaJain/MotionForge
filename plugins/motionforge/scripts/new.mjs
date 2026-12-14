import { existsSync, mkdirSync, copyFileSync } from 'node:fs';
import { resolve, dirname, join, relative, isAbsolute, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const [folder, example, ...extra] = process.argv.slice(2);
if (!folder || folder.startsWith('-') || (example && example !== '--demo') || extra.length) {
  console.error('Usage: node scripts/new.mjs <new-directory> [--demo]');
  process.exit(2);
}
const dest = resolve(folder);
const delta = relative(root, dest);
if (!isAbsolute(delta) && !delta.startsWith('..' + sep) && delta !== '..')
  throw Error('Choose a working folder outside the plugin');
if (existsSync(dest))
  throw Error('Destination already exists. Choose a new folder or edit the existing project.');
mkdirSync(dirname(dest), { recursive: true });
mkdirSync(dest);
const files = [
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  'src/index.tsx',
  'src/motion.tsx',
  'src/Vinyl.tsx',
  'src/Art.tsx',
  'src/Recipes.tsx',
  'scripts/render.mjs',
  'scripts/audio.py',
  'scripts/measure.py',
  'scripts/review.py',
  'scripts/preflight.test.mjs',
  '.gitignore',
];
for (const file of [...files, 'src/Film.tsx', 'story.json']) {
  const base = !files.includes(file) && !example ? 'starter' : 'template';
  const to = join(dest, file);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(join(root, base, file), to);
}
console.log('Created', dest);
console.log('Run npm ci in that folder, then edit story.json and src/Film.tsx. Run npm run film.');

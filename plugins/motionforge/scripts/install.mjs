// Install the single-plugin distribution or a source checkout via native CLIs.
import { existsSync, readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { join, resolve, dirname, basename } from 'node:path';
const target = process.argv[2];
if (!['codex', 'claude', 'both', 'prepare'].includes(target)) {
  console.error('Usage: node scripts/install.mjs codex|claude|both|prepare');
  process.exit(2);
}
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const { version, name, description, author } = JSON.parse(readFileSync(join(root, 'plugin.json'), 'utf8'));
if (name !== 'motionforge' || !/^\d+\.\d+\.\d+$/.test(version)) throw Error('Unexpected package identity');
const marketplace = 'motionforge-local';
const location = './plugins/' + name;
const market = resolve(
  process.env.MOTIONFORGE_HOME || join(homedir(), '.motionforge'),
  'marketplaces',
  version,
);
const dest = join(market, location);
const marker = join(market, '.motionforge-release');
if (existsSync(market) && (!existsSync(marker) || readFileSync(marker, 'utf8') !== version)) {
  throw Error(
    'Existing folder is incomplete or belongs to another project. Set MOTIONFORGE_HOME to an unused folder.',
  );
}
const put = (file, data) => {
  const path = join(market, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(data, null, 2) + '\n');
};
if (!existsSync(marker)) {
  if (market === root || market.startsWith(root + '/') || market.startsWith(root + '\\'))
    throw Error('Choose a destination outside the plugin');
  mkdirSync(dest, { recursive: true });
  for (const entry of [
    'plugin.json',
    '.claude-plugin',
    '.codex-plugin',
    'skills',
    'template',
    'starter',
    'references',
    'assets',
    'scripts',
    'README.md',
  ]) {
    const from = join(root, entry);
    cpSync(from, join(dest, entry), {
      recursive: true,
      filter: (path) =>
        !['node_modules', 'out', '.cache', '__pycache__', '.venv', 'mix.wav', 'timing.json'].includes(
          basename(path),
        ),
    });
  }
  put('.agents/plugins/marketplace.json', {
    name: marketplace,
    interface: { displayName: 'MotionForge Studio' },
    plugins: [
      {
        name,
        source: { source: 'local', path: location },
        policy: { installation: 'AVAILABLE', authentication: 'ON_INSTALL' },
        category: 'Creativity',
      },
    ],
  });
  put('.claude-plugin/marketplace.json', {
    name: marketplace,
    owner: author,
    metadata: { description: 'Local motion design and narrated Remotion films for coding agents.' },
    plugins: [{ name, source: location, description, version }],
  });
  writeFileSync(marker, version);
}
console.log('Prepared local marketplace at', market);
for (const host of ['codex', 'claude']) {
  if (target !== host && target !== 'both') continue;
  try {
    execFileSync(host, ['plugin', 'marketplace', 'add', market], { stdio: 'inherit' });
    execFileSync(host, ['plugin', host === 'codex' ? 'add' : 'install', name + '@' + marketplace], {
      stdio: 'inherit',
    });
    console.log('Installed for', host, '— start a new session to discover the skills.');
  } catch {
    console.error(
      'Native install did not complete. Check the CLI error above and the manual commands in README.md.',
    );
    process.exitCode = 1;
  }
}

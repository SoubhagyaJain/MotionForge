import { interpolate, Easing } from 'remotion';
import timing from './timing.json';
export const C = {
  bg: '#090909',
  panel: '#19191b',
  line: '#424246',
  well: '#101012',
  white: '#f7f7f5',
  muted: '#b6b5bc',
  cyan: '#57d9ed',
  mint: '#69e1ac',
  red: '#ff7781',
  amber: '#ffbf52',
  lilac: '#b199ff',
};
export const fonts = { sans: 'Inter Variable', mono: 'JetBrains Mono Variable' };
export const cues = timing.cues;
export function cue(id: string) {
  const c = cues.find((c) => c.id === id);
  if (!c) throw Error('Unknown cue ' + id);
  return c;
}
export function at(id: string, fraction = 0) {
  const c = cue(id);
  return c.start + Math.round(c.speech * fraction);
}
export const unit = (n: number) => Math.min(1, Math.max(0, n));
export const ease = (f: number, start: number, len = 11) =>
  interpolate(f, [start, start + len], [0, 1], {
    easing: Easing.bezier(0.36, 0, 0.2, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
export const span = (f: number, start: number, end = 1e9, duration = 10) =>
  ease(f, start, duration) * (1 - ease(f, end, Math.min(7, duration)));
export const range = (f: number, start: number, len = 11) => unit((f - start) / len);
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

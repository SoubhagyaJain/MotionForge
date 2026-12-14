import * as T from 'three';
import { at as a, unit, mix } from './motion';
export type P = [number, number, number];
export const YOU: P = [0, 0.3, -7],
  GOLD: P = [-53, 1.2, 2.4],
  BLUE: P = [156, 1.2, -2.4],
  LEO: P = [-43, 0.4, -51];
export const teal = '#56ecda',
  blue = '#53c0ff',
  gold = '#ffbd46',
  white = '#fafcff',
  coral = '#ff805e';
export function carX(f: number) {
  const p = unit((f - a('end') + 6) / (a('answer', 0.46) - a('end') + 6));
  return 1 + 36 * (1 - p) ** 2;
}
// Focus X, Y, Z, dolly distance, pitch, heading and vertical field of view.
type Key = [number, number, number, number, number, number, number, number];
const opening: Key[] = [
  [0, 0, 6, -25, 49, 17, -29, 45],
  [a('show', 0.62), 0, 4, -18, 58, 26, -21, 45],
  [a('gold', 0.53), -19, 0, -14, 105, 53, -9, 44],
  [a('blue') - 9, -18, 0, -14, 113, 58, -6, 44],
  [a('blue', 0.57), 48, 0, -24, 182, 73, 3, 44],
  [a('rewind') - 5, 48, 0, -24, 188, 75, 4, 44],
  [a('gps') + 15, 3, 3, -10, 43, 22, 21, 47],
  [a('gps', 0.66), 1, 3, -8, 39, 19, 9, 47],
  [a('bounce', 0.48), 8, 5, -9, 63, 32, -11, 45],
  [a('snap') - 4, 3, 1, -2, 67, 57, -21, 45],
  [a('snap', 0.7), 0, 1, -5, 58, 56, -17, 45],
  [a('grid') - 5, 0, 1, -7, 58, 54, -14, 45],
  [a('grid', 0.7), 10, 0, -13, 264, 72, 1, 46],
  [a('cells', 0.45), 15, 0, -16, 304, 78, 9, 46],
  [a('surge') - 5, 16, 0, -18, 308, 75, 12, 46],
  [a('surge', 0.8), 10, 0, -13, 262, 56, 25, 46],
  [a('balance', 0.7), 7, 1, -16, 243, 53, 32, 46],
  [a('tap', 0.27), 0, 3, -18, 74, 32, 15, 46],
  [a('route') - 1, 0, 4, -19, 67, 27, 10, 46],
];
const traffic: Key[] = [
  [a('route'), 143, 1, -2, 35, 12, 70, 42],
  [a('pings'), 116, 1, -1, 67, 28, 57, 43],
  [a('pings', 0.65), 111, 0, 0, 89, 60, 21, 42],
  [a('measure', 0.82), 100, 0, -1, 99, 69, 7, 42],
  [a('forecast', 0.47), 76, 1, -1, 47, 23, 66, 43],
  [a('model') - 2, 67, 2, 0, 41, 16, 75, 43],
  [a('model', 0.58), 76, 2, -6, 108, 42, 28, 45],
  [a('weigh', 0.5), 72, 1, -6, 130, 52, 10, 45],
  [a('jam', 0.6), 70, 1, -6, 118, 50, -5, 45],
  [a('sum', 0.22), 77, 0, -3, 144, 76, -3, 45],
  [a('sum', 0.94), 75, 0, -5, 151, 79, 0, 45],
  [a('fast', 0.34), 45, 0, -20, 186, 71, 2, 45],
  [a('leo', 0.68), 39, 0, -24, 195, 74, 5, 45],
  [a('batch', 0.72), 39, 0, -22, 204, 77, 7, 45],
  [a('graph', 0.7), 38, 0, -20, 226, 83, 3, 45],
  [a('four'), 42, 0, -14, 280, 81, -12, 45],
  [a('aim', 0.6), 42, 0, -13, 264, 78, -14, 45],
  [a('accept') - 14, 53, 0, -18, 202, 65, 0, 44],
  [a('accept', 0.9), 120, 0, -7, 118, 34, 30, 44],
  [a('sync', 0.5), 120, 0, -6, 148, 47, 35, 44],
  [a('commit', 0.93), 94, 2, -3, 225, 68, 50, 44],
];
const end: Key[] = [
  [a('end'), 0, 1, -2.5, 13, 11, -59, 34],
  [a('end', 0.85), 0, 1.25, -2.65, 11, 9, -45, 35],
  [a('answer', 0.46), 0, 1.32, -2.8, 10, 9, -27, 37],
  [a('answer', 1) + 27, 0, 1.7, -3.2, 13, 12, -10, 38],
];
function evalKeys(seq: Key[], f: number) {
  let j = 0;
  while (j < seq.length - 2 && seq[j + 1][0] < f) j++;
  const l = seq[Math.max(0, j - 1)],
    p = seq[j],
    q = seq[j + 1],
    r = seq[Math.min(seq.length - 1, j + 2)];
  const len = q[0] - p[0],
    u = unit((f - p[0]) / len);
  const slope = (x: number, y: number) => (x * y > 0 ? (2 * x * y) / (x + y) : 0);
  return p.map((v, i) => {
    const m = (q[i] - v) / len,
      s = slope((p[i] - l[i]) / Math.max(1, p[0] - l[0]), m),
      t = slope(m, (r[i] - q[i]) / Math.max(1, r[0] - q[0]));
    return mix(v, q[i], u * u * (3 - 2 * u)) + len * u * (1 - u) * ((1 - u) * s - u * t);
  });
}
export function cameraFor(f: number, c = new T.PerspectiveCamera(45, 16 / 9, 0.16, 1400)) {
  const last = f >= a('end');
  const [, cx, cy, cz, d, p, h, fov] = evalKeys(last ? end : f >= a('route') ? traffic : opening, f);
  const x = cx + (last ? carX(f) : 0),
    v = (p * Math.PI) / 180,
    b = (h * Math.PI) / 180;
  c.fov = fov;
  c.aspect = 16 / 9;
  c.near = 0.16;
  c.far = 1400;
  c.position.set(x + d * Math.cos(v) * Math.sin(b), cy + d * Math.sin(v), cz + d * Math.cos(v) * Math.cos(b));
  c.lookAt(x, cy, cz);
  c.updateProjectionMatrix();
  c.updateMatrixWorld(true);
  return c;
}
export function projection(f: number) {
  const cam = cameraFor(f);
  return (p: P) => {
    const q = new T.Vector3(...p).project(cam);
    return { x: 960 * (1 + q.x), y: 540 * (1 - q.y), z: q.z };
  };
}

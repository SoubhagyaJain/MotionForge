import React from 'react';
import { unit, mix, fonts } from './motion';
import { blue, gold, white, teal } from './lens';
export type XY = { x: number; y: number };
export const dim = '#a7b7cb',
  ink = '#07121f';
export const sin = Math.sin,
  cos = Math.cos;
export const lerp = (a: XY, b: XY, p: number) => ({ x: mix(a.x, b.x, p), y: mix(a.y, b.y, p) });
export const xy = (v: XY) => v.x + ',' + v.y;
export const translate = (x: number, y: number) => 'translate(' + x + ' ' + y + ')';
export const move = (p: XY) => translate(p.x, p.y);
export function Word({
  x,
  y,
  s = 35,
  c = white,
  w = 630,
  mono = false,
  anchor = 'middle',
  p = 1,
  children,
  spacing,
}: {
  x: number;
  y: number;
  s?: number;
  c?: string;
  w?: number;
  mono?: boolean;
  anchor?: 'start' | 'middle' | 'end';
  p?: number;
  children: React.ReactNode;
  spacing?: number;
}) {
  if (p <= 0) return null;
  return (
    <text
      fontFamily={mono ? fonts.mono : fonts.sans}
      fontWeight={w}
      letterSpacing={spacing ?? (mono ? s * 0.048 : -s * 0.033)}
      fontSize={s}
      textAnchor={anchor}
      x={x}
      y={y + 12 * (1 - p)}
      fill={c}
      opacity={p}
    >
      {children}
    </text>
  );
}
export function Defs() {
  return (
    <defs>
      <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#020a18" stopOpacity=".93" />
        <stop offset="1" stopColor="#020a18" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="foot" x1="0" y1="1" x2="0" y2="0">
        <stop stopColor="#030918" stopOpacity=".96" />
        <stop offset="1" stopColor="#030918" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="side">
        <stop stopColor="#020916" stopOpacity=".93" />
        <stop offset="1" stopColor="#020916" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="dark">
        <stop stopColor="#061525" stopOpacity=".18" />
        <stop offset="1" stopColor="#010713" stopOpacity=".78" />
      </radialGradient>
      <radialGradient id="halo">
        <stop stopColor="white" />
        <stop offset=".26" stopColor="white" stopOpacity=".45" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}
export function Tag({
  v,
  c = white,
  label,
  p = 1,
  dy = -74,
  dx = 0,
  s = 31,
  mono = false,
}: {
  v: XY;
  c?: string;
  label: string;
  p?: number;
  dy?: number;
  dx?: number;
  s?: number;
  mono?: boolean;
}) {
  if (p <= 0) return null;
  const x = v.x + dx,
    y = v.y + dy + (1 - p) * 9;
  const w = Math.max(92, label.length * s * (mono ? 0.66 : 0.571) + 41),
    h = s + 31;
  return (
    <g opacity={p}>
      {dy !== 0 && (
        <path d={'M' + xy(v) + 'L' + x + ' ' + y} stroke={c} strokeOpacity={0.87} strokeWidth={2.8} />
      )}
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        fill={ink}
        rx={h * 0.5}
        stroke={c}
        strokeOpacity={0.64}
        strokeWidth={2}
      />
      <Word x={x} y={y + s * 0.35} c={c} mono={mono} s={s} w={700}>
        {label}
      </Word>
    </g>
  );
}
export function Glow({ v, c = teal, r = 9, p = 1 }: { v: XY; c?: string; r?: number; p?: number }) {
  return (
    <g transform={move(v)} opacity={p}>
      <circle r={r * 3.3} fill={c} opacity=".1" />
      <circle r={r * 1.73} fill={c} opacity=".29" />
      <circle r={r} fill={c} />
      <circle r={r * 0.5} fill="white" />
    </g>
  );
}
export function Trace({
  points,
  p = 1,
  c = teal,
  w = 8,
  alpha = 1,
  tip = true,
  dash = false,
}: {
  points: XY[];
  p?: number;
  c?: string;
  w?: number;
  alpha?: number;
  tip?: boolean;
  dash?: boolean;
}) {
  if (p <= 0 || alpha <= 0 || points.length < 2) return null;
  const lengths = points.slice(1).map((b, i) => Math.hypot(b.x - points[i].x, b.y - points[i].y));
  let dist = lengths.reduce((s, n) => s + n, 0) * unit(p),
    path = [points[0]];
  for (let i = 0; i < lengths.length; i++) {
    const frac = unit(dist / Math.max(0.00001, lengths[i]));
    path.push(lerp(points[i], points[i + 1], frac));
    dist -= lengths[i];
    if (dist <= 0) break;
  }
  return (
    <g opacity={alpha}>
      {[3.5, 1.8, 1, 0.29].map((k, i) => (
        <polyline
          key={i}
          points={path.map(xy).join(' ')}
          stroke={i === 3 ? white : c}
          strokeWidth={w * k}
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="none"
          strokeOpacity={[0.088, 0.22, 0.98, 0.59][i]}
          strokeDasharray={dash ? '10 16' : undefined}
        />
      ))}
      {tip && <Glow v={path[path.length - 1]} c={c} r={w * 1.4} />}
    </g>
  );
}
export function Pin({
  v,
  f,
  label = 'YOU',
  p = 1,
  c = white,
  small = false,
}: {
  v: XY;
  f: number;
  label?: string;
  p?: number;
  c?: string;
  small?: boolean;
}) {
  if (p <= 0) return null;
  const t = (f % 51) / 51;
  return (
    <g opacity={p} transform={move(v) + ' scale(' + (small ? 0.65 : 1) * (0.76 + 0.24 * p) + ')'}>
      <ellipse rx={23 + 60 * t} ry={13 + 32 * t} fill="none" stroke={c} strokeWidth={3} opacity={1 - t} />
      <ellipse rx={25} ry={13} fill={c} opacity={0.23} />
      <ellipse rx={14} ry={7.5} fill={c} />
      <path
        d="M0 -3 C-10 -27 -38 -48 -38 -72 A38 38 0 1 1 38 -72 C38 -48 10 -27 0 -3"
        fill={c}
        stroke={ink}
        strokeWidth={3.5}
      />
      <circle cy={-72} r={15} fill={ink} />
      {label && (
        <g>
          <rect x={-55} y={-170} rx={10} width={110} height={51} fill={ink} />
          <Word x={0} y={-134} mono c={c} s={31}>
            {label}
          </Word>
        </g>
      )}
    </g>
  );
}
export function Vehicle({
  v,
  c = blue,
  scale = 1,
  back = false,
}: {
  v: XY;
  c?: string;
  scale?: number;
  back?: boolean;
}) {
  return (
    <g transform={move(v) + ' scale(' + (back ? -scale : scale) + ' ' + scale + ')'}>
      <rect x="-53" y="-25" width="106" height="50" rx="15" fill={c} stroke={ink} strokeWidth={4} />
      <path fill={ink} d="M-32 -14 Q-38 0 -32 14 L-19 18 L-19 -18 Z M29 -16 Q38 0 29 16 L20 18 L20 -18Z" />
      <rect x="-15" y="-17" width="31" height="34" rx="5" fill="#fff" opacity=".34" />
      {[-1, 1].map((i) => (
        <g key={i} transform={'scale(1 ' + i + ')'}>
          <path d="M-15 18L-12 13H12L15 18" fill={ink} />
          <rect x="-47" y="7" width="5" height="11" rx="2" fill="white" />
          <rect x="42" y="7" width="6" height="11" rx="2" fill="#ff5e47" />
        </g>
      ))}
    </g>
  );
}
export function Badge({
  v,
  c = gold,
  p = 1,
  f,
  back = false,
  scale = 1,
}: {
  v: XY;
  c?: string;
  p?: number;
  f: number;
  back?: boolean;
  scale?: number;
}) {
  const t = (f % 48) / 48;
  return (
    <g opacity={p} transform={move(v) + ' scale(' + (p * 0.25 + 0.75) * scale + ')'}>
      <circle r={51 + t * 30} strokeWidth={3} fill="none" stroke={c} opacity={0.68 * (1 - t)} />
      <circle r={49} fill={ink} strokeWidth={4} stroke={c} />
      <Vehicle v={{ x: 0, y: 0 }} c={c} scale={0.74} back={back} />
    </g>
  );
}

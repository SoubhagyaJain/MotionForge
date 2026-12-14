import React from 'react';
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
export const fonts = { sans: 'Inter Variable', pen: 'Permanent Marker', mono: 'JetBrains Mono Variable' };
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
type El = {
  children?: React.ReactNode;
  x: number;
  y: number;
  w: number;
  h?: number;
  show?: number;
  s?: React.CSSProperties;
};
export function Box({ x, y, w, h, show = 1, children, s }: El) {
  return (
    <div
      style={{
        position: 'absolute',
        boxSizing: 'border-box',
        left: x,
        top: y,
        width: w,
        height: h,
        opacity: show,
        ...s,
      }}
    >
      {children}
    </div>
  );
}
export function Plate(props: El) {
  return (
    <Box
      {...props}
      s={{ background: C.panel, border: '1.5px solid ' + C.line, borderRadius: 21, ...props.s }}
    />
  );
}
let ctx: CanvasRenderingContext2D | null = null;
export function fit(text: string, w: number, size: number, font: string, weight: number) {
  ctx ??= document.createElement('canvas').getContext('2d')!;
  ctx.font = weight + ' ' + size + 'px "' + font + '"';
  const measured = ctx.measureText(text).width;
  return Math.min(size, Math.floor((10 * size * w) / Math.max(1, measured + 2)) / 10);
}
type Label = Omit<El, 'children'> & {
  children: string;
  size?: number;
  color?: string;
  face?: keyof typeof fonts;
  weight?: number;
  align?: 'center' | 'left' | 'right';
  min?: number;
};
export function Text({
  children,
  size = 24,
  color = C.white,
  face = 'sans',
  weight = face === 'pen' ? 400 : 600,
  align = 'left',
  min = 16,
  ...p
}: Label) {
  const px = fit(children, p.w, size, fonts[face], weight);
  if (px < Math.min(size, min))
    throw Error('Shorten "' + children + '" or widen ' + p.w + 'px box, fit fell to ' + px + 'px');
  return (
    <Box
      {...p}
      s={{
        fontFamily: fonts[face],
        fontWeight: weight,
        fontSize: px,
        whiteSpace: 'pre',
        textAlign: align,
        lineHeight: 1.18,
        color,
        ...p.s,
      }}
    >
      {children}
    </Box>
  );
}
export function Reveal({ p, children, dy = 14 }: { p: number; children: React.ReactNode; dy?: number }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: p,
        transform: 'translateY(' + (1 - p) * dy + 'px)',
      }}
    >
      {children}
    </div>
  );
}
export function Phrase({
  f,
  start,
  lines,
  y = 280,
  size = 54,
  accent = C.cyan,
}: {
  f: number;
  start: number;
  lines: string[];
  y?: number;
  size?: number;
  accent?: string;
}) {
  return (
    <>
      {lines.map((s, i) => (
        <Reveal key={i} p={ease(f, start + 5 * i, 12)} dy={23}>
          <Text
            x={38}
            y={y + i * size * 1.17}
            w={644}
            size={size}
            align="center"
            face="pen"
            min={28}
            color={i === lines.length - 1 ? accent : C.white}
          >
            {s}
          </Text>
        </Reveal>
      ))}
    </>
  );
}
export function Focus({
  x,
  y,
  w,
  h,
  p,
  color = C.white,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  p: number;
  color?: string;
}) {
  return (
    <svg
      width={w + 8}
      height={h + 8}
      style={{ position: 'absolute', left: x - 4, top: y - 4, opacity: p, overflow: 'visible' }}
    >
      <rect
        x={4}
        y={4}
        width={w}
        height={h}
        stroke={color}
        strokeWidth={2.6}
        rx={13}
        fill="none"
        strokeDasharray="12 9"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function Route({
  x,
  y,
  x2,
  y2,
  color = C.cyan,
  progress,
  base = C.line,
  dashed = true,
}: {
  x: number;
  y: number;
  x2: number;
  y2: number;
  color?: string;
  progress: number;
  base?: string;
  dashed?: boolean;
}) {
  const k = unit(progress);
  return (
    <svg style={{ position: 'absolute', inset: 0, overflow: 'visible' }} width={720} height={1280}>
      <line
        x1={x}
        y1={y}
        x2={x2}
        y2={y2}
        stroke={base}
        strokeWidth={2.7}
        strokeDasharray={dashed ? '7 7' : 'none'}
      />
      {k > 0 && (
        <>
          <line
            x1={x}
            y1={y}
            x2={mix(x, x2, k)}
            y2={mix(y, y2, k)}
            stroke={color}
            strokeLinecap="round"
            strokeWidth={3}
          />
          <circle cx={mix(x, x2, k)} cy={mix(y, y2, k)} r={5} fill={color} />
        </>
      )}
    </svg>
  );
}
export function Mark() {
  return (
    <Box x={490} y={48} w={180} h={38}>
      <svg width={48} height={35}>
        <path
          d="M4 23L12 8L20 26L28 8M31 26L40 8H35"
          fill="none"
          stroke={C.cyan}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <Text x={50} y={4} w={135} size={20} weight={630}>
        MotionForge
      </Text>
    </Box>
  );
}

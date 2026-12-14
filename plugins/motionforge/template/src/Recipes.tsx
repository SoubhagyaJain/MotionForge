import React from 'react';
import { Box, Text, Focus, Plate, C, Reveal, Route, ease, span, mix } from './motion';
type Row = { key: string; value: string; p: number; focus?: number; color?: string };
export function RowList({ x, y, w, rows }: { x: number; y: number; w: number; rows: Row[] }) {
  const h = rows.reduce((n, r) => n + 78 * r.p, 22);
  return (
    <Plate x={x} y={y} w={w} h={h} s={{ opacity: Math.min(1, (h - 22) / 30) }}>
      {rows.map((r, i) => {
        const top = 11 + rows.slice(0, i).reduce((n, r) => n + 78 * r.p, 0);
        return (
          <Box
            x={12}
            y={top}
            w={w - 24}
            h={72}
            key={r.key}
            show={r.p}
            s={{
              transform: 'translateX(' + (1 - r.p) * 12 + 'px)',
              background: '#242428',
              borderRadius: 12,
            }}
          >
            <Text x={18} y={20} w={w * 0.43} size={25}>
              {r.key}
            </Text>
            <Text x={w * 0.47} y={21} w={w * 0.53 - 47} size={23} face="mono" color={r.color} align="right">
              {r.value}
            </Text>
            <Focus x={0} y={0} w={w - 25} h={72} p={r.focus ?? 0} color={r.color} />
          </Box>
        );
      })}
    </Plate>
  );
}
export function Transfer({
  f,
  start,
  y,
  from,
  to,
  what,
}: {
  f: number;
  start: number;
  y: number;
  from: string;
  to: string;
  what: string;
}) {
  const p = ease(f, start, 18);
  return (
    <>
      <Route x={192} y={y + 41} x2={528} y2={y + 41} progress={p} />
      {[from, to].map((name, i) => (
        <Plate key={i} x={i ? 522 : 48} y={y} w={150} h={82}>
          <Text x={9} y={26} w={130} align="center" size={23}>
            {name}
          </Text>
        </Plate>
      ))}
      <Box
        x={mix(179, 516, p)}
        y={y + 29}
        w={26}
        h={24}
        show={span(f, start, start + 16, 4)}
        s={{ borderRadius: 6, background: C.cyan }}
      />
      <Reveal p={ease(f, start - 7, 7)}>
        <Text x={207} y={y - 9} w={306} face="mono" color={C.cyan} align="center" size={20}>
          {what}
        </Text>
      </Reveal>
    </>
  );
}

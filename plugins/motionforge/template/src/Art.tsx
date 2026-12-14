import React, { useId } from 'react';
import { Box, C } from './motion';

// Original miniature landscape. Each copy gets private gradient and clip IDs.
export function Cover({ x, y, w, show = 1 }: { x: number; y: number; w: number; show?: number }) {
  const id = 'cover' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <Box
      x={x}
      y={y}
      w={w}
      h={w}
      show={show}
      s={{ overflow: 'hidden', borderRadius: w * 0.052, boxShadow: '0 4px 12px #0005' }}
    >
      <svg viewBox="0 0 300 300" width="100%" height="100%">
        <defs>
          <linearGradient id={id + 'a'} x2="0" y2="1">
            {['#20215e', '#5b48a2', '#ca6098', '#ff8a69', '#ffdf98'].map((c, i) => (
              <stop key={i} offset={i / 4} stopColor={c} />
            ))}
          </linearGradient>
          <linearGradient id={id + 'b'} x2="0" y2="1">
            <stop stopColor="#fff9c7" />
            <stop offset="1" stopColor="#ffb34f" />
          </linearGradient>
          <linearGradient id={id + 'c'} x2="0" y2="1">
            <stop stopColor="#ed7590" />
            <stop offset=".32" stopColor="#7448a4" />
            <stop offset="1" stopColor="#181b4c" />
          </linearGradient>
        </defs>
        <rect width={300} height={200} fill={'url(#' + id + 'a)'} />
        {Array.from({ length: 75 }, (_, i) => (
          <circle
            key={i}
            fill="#ffecd9"
            cx={(i * i * 7 + 13 * i) % 300}
            cy={(i * 47) % 99}
            r={i % 10 === 0 ? 1.45 : 0.58}
            opacity={0.4 + (i % 6) * 0.1}
          />
        ))}
        <path
          fill="#fff"
          d="M69 30l1.5 7L77 39l-6.5 1.5L69 48l-1.7-7.5L61 39l6.3-2zM228 57l1.2 4L234 62l-4.8 1-1.2 4-1-4-4-1 4-1z"
        />
        <circle cx={160} cy={131} r={77} fill={'url(#' + id + 'b)'} />
        {[120, 128, 137, 148, 161, 176].map((y, i) => (
          <rect key={y} x={80} y={y} width={160} height={1.3 + i * 0.65} fill="#ff936c" />
        ))}
        <path
          d="M0 132L37 119 56 139 91 133 132 164 166 152 190 163 222 130 246 141 278 110 300 119V209H0"
          fill="#a64e88"
        />
        <path
          d="M0 95L24 116 42 120 63 149 96 154 114 174 141 185H166L203 157 223 161 266 126 300 103V210H0"
          fill="#593579"
        />
        <path
          d="M0 141L27 152 59 177 96 183 113 193H177L209 183 243 166 268 163 300 129V210H0"
          fill="#2c225b"
        />
        <rect y={195} width={300} height={105} fill={'url(#' + id + 'c)'} />
        {Array.from({ length: 48 }, (_, i) => {
          const a = Math.sin(92 * i),
            b = Math.cos(17 * i);
          return (
            <rect
              key={i}
              x={151 - (1 - i / 49) * 41 + a * (12 + i * 0.73)}
              y={196 + i * 2.1}
              width={Math.max(3, 73 - 1.35 * i + 24 * b)}
              height={i % 4 === 0 ? 2 : 1.3}
              fill={i < 16 ? '#ffde87' : '#ff9982'}
              opacity={1 - i / 55}
            />
          );
        })}
        <path
          fill="#191740"
          d="M0 167L48 195 112 207 43 208 72 212 0 217M300 159L247 190 207 200 265 201 251 204 300 208M0 243L42 256 55 269 130 300H0M300 232L254 246 236 262 163 300H300"
        />
        {[
          [0, 30, 43],
          [209, 68, 45],
          [210, 73, 35],
          [0, 83, 60],
          [6, 87, 35],
        ].map(([x, y, w]) => (
          <path key={y} d={'M' + x + ' ' + y + 'h' + w + 'l-13 1.5z'} fill="#ffcbcb" opacity=".6" />
        ))}
      </svg>
    </Box>
  );
}
export function Stack({ color = C.lilac }: { color?: string }) {
  return (
    <svg viewBox="0 0 90 90" width="100%" height="100%" strokeLinejoin="round">
      {[29, 15, 1].map((y, i) => (
        <g key={i} transform={'translate(5 ' + y + ')'} stroke={color} strokeWidth={2.6}>
          <path d="M2 24L40 3 78 24V32L40 53 2 32Z" fill="#201e2a" />
          <path
            d="M2 24L40 3 78 24 40 45Z"
            fill={i === 2 ? color : '#252133'}
            fillOpacity={i === 2 ? 0.19 : 1}
          />
          <path d="M40 45v8M51 42l7-4" />
        </g>
      ))}
    </svg>
  );
}
export function Rack({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 92 78" width="100%">
      {[4, 29, 54].map((y) => (
        <g key={y} transform={'translate(2 ' + y + ')'}>
          <rect width="87" height="20" rx={5} fill="#29292e" stroke="#505057" strokeWidth={1.4} />
          {[10, 17, 24, 31].map((x) => (
            <path key={x} d={'M' + x + ' 6v8'} stroke="#9999a4" strokeWidth={2} strokeLinecap="round" />
          ))}
          <circle cx={65} cy={10} r={2.6} fill="#84848e" />
          <circle cx={76} cy={10} r={3.3} fill={active ? C.mint : C.muted} />
        </g>
      ))}
    </svg>
  );
}

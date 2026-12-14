import { at as a, ease as e, mix, range as r, span as s } from './motion';
import { blue, teal, white, coral, projection, YOU, BLUE } from './lens';
import { Word, Pin, Trace, Glow, Tag, Badge, xy, lerp, dim, sin } from './graphics';

export function Forecast({ f }: { f: number }) {
  const q = projection(f),
    start = q(BLUE),
    you = q(YOU);
  const dots = s(f, a('pings') - 4, a('forecast') - 9, 13);
  const slow = s(f, a('forecast', 0.26), a('model', 0.38), 16),
    brain = s(f, a('model', 0.23), a('sum') - 9, 21);
  const sum = s(f, a('sum') - 5, a('fast') - 11, 15),
    timing = s(f, a('measure') - 3, a('forecast') - 6, 12);
  const roads = [156, 108, 36, 0];
  return (
    <>
      <rect width="1920" height="1080" fill="url(#dark)" opacity={0.37 + 0.4 * Math.max(dots, brain, sum)} />
      {dots > 0 && (
        <g opacity={dots}>
          <rect width="1920" height="298" fill="url(#shade)" />
          <Word x={103} y={136} s={62} anchor="start">
            Map matching
          </Word>
          {Array.from({ length: 10 }, (_, i) => {
            const m = r(f, a('pings', 0.43) + i * 2, 23),
              t = e(f, a('pings') + i * 3, 12);
            const x = 150 - i * 9.5,
              v = q([x, 0.88, -2.3 + (1 - m) * sin(8 * i + 1) * 8]),
              to = q([x, 0.88, -2.3]);
            return (
              <g key={i} opacity={t}>
                <line
                  x1={v.x}
                  x2={to.x}
                  y1={v.y}
                  y2={to.y}
                  stroke={dim}
                  strokeWidth={3}
                  strokeDasharray="6 7"
                />
                <Glow c={m < 0.86 ? white : teal} v={v} r={12} />
              </g>
            );
          })}
          <Trace
            points={[q([150, 0.93, -2.3]), q([64.5, 0.93, -2.3])]}
            p={r(f, a('pings', 0.63), 29)}
            c={teal}
            w={5}
          />
          <g opacity={timing}>
            {[0, 1].map((i) => {
              const start = a('measure') + i * 19,
                p = r(f, start, 31),
                x = 150 - 42.75 * i;
              return (
                <g key={i}>
                  <Trace points={[q([x, 1, -2.3]), q([x - 42.75, 1, -2.3])]} c={white} p={p} w={10} />
                  <Tag
                    c={teal}
                    label={Math.round((i ? 28 : 22) * p) + ' sec'}
                    v={q([x - 21, 1, -2.3])}
                    s={38}
                    dy={-134}
                    p={e(f, start)}
                  />
                </g>
              );
            })}
          </g>
        </g>
      )}
      {slow > 0 && (
        <g opacity={slow}>
          <Trace
            points={[q([91, 1.7, -2.4]), q([46, 1.7, -2.4])]}
            c={coral}
            p={e(f, a('forecast', 0.32), 35)}
            w={9}
          />
          {Array.from({ length: 6 }, (_, i) => (
            <Glow
              key={i}
              c={coral}
              v={q([48 + 6.9 * i, 1.9, -2.4])}
              p={e(f, a('forecast', 0.35) + i * 4)}
              r={12}
            />
          ))}
        </g>
      )}
      {brain > 0 && (
        <g opacity={brain}>
          <rect width="1920" height="1080" fill="#061120" opacity=".48" />
          <rect width="1920" height="453" fill="url(#shade)" />
          <Word x={110} y={139} s={74} anchor="start">
            DeepETT
          </Word>
          <Word x={115} y={194} s={30} mono anchor="start" c={teal} p={e(f, a('model', 0.63), 15)}>
            TRANSFORMER AI
          </Word>
          <Trace
            points={[q([108, 0.6, -2]), q([36, 0.6, -2])]}
            c={coral}
            p={e(f, a('model', 0.36), 43)}
            w={15}
          />
          <Trace
            points={[q([108, 1, -25]), q([108, 1, -2]), q([145, 1, -2])]}
            c={blue}
            p={e(f, a('weigh', 0.67), 36)}
            w={6}
          />
          <Trace points={[q([36, 1, 38]), q([36, 1, -24])]} c={blue} p={e(f, a('weigh', 0.67), 33)} w={6} />
          {[0, 1, 2].map((i) => {
            const landmark = [a('weigh', 0.24), a('weigh', 0.46), a('weigh', 0.76)][i],
              p = e(f, landmark - 15, 22),
              u = e(f, a('jam') - 2, 35);
            const c = [coral, teal, blue][i],
              x = 476 + i * 484,
              y = 392,
              target = q([72, 3, -2]);
            const path = Array.from({ length: 40 }, (_, j) => ({
              x: x - 148 + j * 7.56,
              y:
                y -
                8 -
                (i === 0 ? (j < 22 ? 13 : 65) : i === 1 ? 29 : 37) -
                12 * sin(j * 0.37 + f * 0.074 + i * 7) -
                6 * sin(j * 2.1 - f * 0.031),
            }));
            const line = Array.from({ length: 29 }, (_, k) => {
              let h = k / 28;
              return { x: mix(x, target.x, h * h * (3 - 2 * h)), y: mix(y + 21, target.y, h) };
            });
            return (
              <g key={i} opacity={p * (i === 0 ? 1 : 1 - 0.57 * u)}>
                <Word x={x} y={y - 123} s={38} c={c}>
                  {['Live traffic', 'History', 'Nearby roads'][i]}
                </Word>
                <path
                  d={
                    'M' + (x - 148) + ' ' + y + 'L' + path.map(xy).join(' ') + 'L' + (x + 148) + ' ' + y + 'Z'
                  }
                  fill={c}
                  fillOpacity={0.15}
                />
                <Trace points={path} c={c} p={p} w={4.4} tip={false} />
                <Trace points={line} c={c} w={i === 0 ? 4 + 10 * u : 4} alpha={0.74} p={p} tip={false} />
                <Trace points={line} c={c} w={i === 0 ? 6 + 6 * u : 5} p={((f - landmark + 44) % 44) / 44} />
              </g>
            );
          })}
          <Tag
            v={q([72, 1, -2])}
            dy={138}
            s={45}
            c={coral}
            label={Math.round(42 + 33 * e(f, a('jam') + 3, 42)) + ' sec'}
            p={e(f, a('weigh', 0.79), 13)}
          />
          <Word x={960} y={906} mono s={27} c={white} p={e(f, a('weigh', 0.78), 13)}>
            SEGMENT FORECAST
          </Word>
        </g>
      )}
      {sum > 0 && (
        <g opacity={sum}>
          <rect width="1920" height="330" fill="url(#shade)" />
          <Word x={105} y={142} s={57} anchor="start">
            Predicted travel time
          </Word>
          <Word x={1800} y={135} anchor="end" s={27} c={dim} mono>
            EXAMPLE
          </Word>
          {[0, 1, 2].map((i) => {
            const x = roads[i],
              x2 = roads[i + 1],
              when = a('sum', 0.12) + i * 22,
              t = r(f, when, 22);
            const v = q([x, 1, -2.4]),
              v2 = q([x2, 1, -2.4]);
            const c = [blue, coral, blue][i];
            return (
              <g key={i}>
                <Trace points={[v, v2]} c={c} w={13} p={t} />
                <Tag
                  v={lerp(v, v2, 0.5)}
                  c={c}
                  dy={132}
                  label={[45, 75, 60][i] + ' sec'}
                  s={38}
                  p={e(f, when + 7, 13)}
                />
              </g>
            );
          })}
          <Pin v={you} f={f} p={e(f, a('sum', 0.19))} />
          <Badge v={start} c={blue} f={f} p={e(f, a('sum', 0.09))} />
          <rect width="1920" height="313" y={767} fill="url(#foot)" />
          <Word x={960} y={937} s={59} p={e(f, a('sum', 0.62), 14)}>
            180 seconds <tspan fill={blue}> = 3 min</tspan>
          </Word>
        </g>
      )}
    </>
  );
}

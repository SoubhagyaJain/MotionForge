import { at as a, ease as e, range as r, span as s, unit } from './motion';
import { blue, teal, white, gold, projection, YOU, GOLD, BLUE, LEO } from './lens';
import { Word, Pin, Trace, Glow, Tag, Badge, Vehicle, move, lerp, dim, ink, sin } from './graphics';

export function Match({ f }: { f: number }) {
  const q = projection(f),
    g = q(GOLD),
    b = q(BLUE),
    you = q(YOU),
    leo = q(LEO);
  const graph = e(f, a('graph') - 6, 42) * (1 - e(f, a('four') + 17, 39));
  const swap = e(f, a('switch') - 3, 18),
    first = e(f, a('first') - 6, 18);
  const focus = e(f, a('graph') - 1, 18) * (1 - e(f, a('accept') - 17, 19));
  const pts = [g, b, you, leo].map((v, i) => lerp(v, { x: i > 1 ? 1517 : 400, y: i % 2 ? 704 : 338 }, graph));
  const title = s(f, a('graph', 0.05), a('four') + 10, 15);
  const weights = e(f, a('weights') - 4, 16) * (1 - e(f, a('four') + 12, 19));
  const total = s(f, a('long', 0.49), a('switch') - 4, 15);
  const diff = s(f, a('four', 0.32), a('aim') - 7, 14),
    mean = e(f, a('aim') - 5, 13);
  const map = e(f, a('four') + 17, 39);
  const active = [
    e(f, a('first') - 6, 18) * (1 - swap),
    e(f, a('long') - 6, 19) * (1 - swap),
    e(f, a('switch', 0.25), 16),
    e(f, a('short') - 6, 17),
  ];
  const links = [
    [0, 2, 2],
    [1, 3, 7],
    [1, 2, 3],
    [0, 3, 1],
  ];
  const answer = f >= a('switch');
  return (
    <g opacity={focus}>
      <rect width="1920" height="1080" fill="#030c19" opacity={0.46 + 0.365 * graph} />
      <rect width="1920" height="350" fill="url(#shade)" />
      <rect y="732" width="1920" height="348" fill="url(#foot)" />
      <g opacity={title}>
        <Word x={104} y={133} anchor="start" s={63} w={650}>
          {!first ? 'Bipartite graph' : answer ? 'Swap the drivers' : 'Nearest first'}
        </Word>
        <Word x={1812} y={125} anchor="end" s={28} c={dim} mono>
          EXAMPLE / MINUTES
        </Word>
      </g>
      <g opacity={graph}>
        {links.map(([i, j, n], k) => {
          const v = pts[i],
            u = pts[j],
            c = i === 0 ? gold : blue,
            p = e(f, a('graph', 0.26) + k * 7, 22);
          const wt = e(f, a('weights') + k * 6, 15);
          const high = active[k],
            strength = 1 - first + high,
            br = unit(0.14 + 0.86 * strength);
          const t = e(f, [a('first') - 6, a('long') - 6, a('switch', 0.28), a('short') - 6][k], 31);
          const particle = ((f + k * 37) % 93) / 93;
          const gauge = lerp(v, u, k < 2 ? 0.5 : 0.272);
          const beat = 1 + 0.08 * s(f, a('puzzle', 0.31) + k * 8, a('puzzle', 0.31) + k * 8 + 11, 8);
          return (
            <g key={k} opacity={p}>
              <Trace points={[v, u]} c={c} w={4} p={p} tip={false} alpha={0.57 * br} />
              <Trace points={[v, u]} c={c} w={12} p={t} alpha={high} />
              <Glow v={lerp(v, u, particle)} c={c} p={br} r={5 + high * 4} />
              <g
                opacity={wt * weights * unit(br + 0.08)}
                transform={move(gauge) + ' scale(' + beat * (0.9 + 0.15 * high) + ')'}
              >
                <circle r="51" fill={ink} stroke={c} strokeWidth="3.5" />
                <Word x={0} y={20} s={56} w={690} c={c}>
                  {n}
                </Word>
              </g>
            </g>
          );
        })}
      </g>
      {map > 0 && (
        <g opacity={map}>
          <Trace
            points={[g, q([-36, 1, 2.4]), q([-36, 1, -51]), leo]}
            c={gold}
            w={11}
            p={e(f, a('four') + 30, 32)}
          />
          <Trace points={[b, q([7, 1, -2.4]), you]} c={blue} w={11} p={e(f, a('four') + 30, 33)} />
        </g>
      )}
      {pts.map((v, i) => {
        const c = [gold, blue, white, teal][i];
        return (
          <g key={i} transform={move(v)}>
            {i < 2 ? (
              <Badge v={{ x: 0, y: 0 }} f={f} c={c} scale={1 + graph * 0.72} back />
            ) : (
              <Pin
                v={{ x: 0, y: graph * 53 }}
                f={f}
                c={c}
                label={graph > 0.42 ? '' : i === 2 ? 'YOU' : 'LEO'}
              />
            )}
            <g opacity={unit((graph - 0.65) / 0.35)}>
              <Word x={i < 2 ? -122 : 99} y={16} anchor={i < 2 ? 'end' : 'start'} c={c} s={46}>
                {['Gold', 'Blue', 'You', 'Leo'][i]}
              </Word>
            </g>
          </g>
        );
      })}
      <Word x={960} y={940} s={48} c={teal} p={s(f, a('puzzle', 0.56), a('first') - 11, 16)}>
        Shortest combined wait?
      </Word>
      <Word x={960} y={949} s={70} p={total}>
        <tspan fill={gold}>2</tspan> + <tspan fill={blue}>7</tspan> = 9 min
      </Word>
      <Word x={960} y={939} s={64} p={s(f, a('short', 0.62), a('four') + 18, 12)}>
        <tspan fill={blue}>3</tspan> + <tspan fill={gold}>1</tspan> = 4 min
      </Word>
      <Tag v={you} c={white} p={diff * map} label="+1 min" dy={112} s={37} />
      <Tag
        v={leo}
        c={teal}
        p={diff * map * e(f, a('four', 0.68), 12)}
        label="−6 min"
        dx={-172}
        dy={-16}
        s={37}
      />
      <g opacity={map}>
        <Word x={960} y={876} s={30} c={dim} mono>
          {mean > 0.5 ? 'AVERAGE WAIT' : 'COMBINED WAIT'}
        </Word>
        <Word x={960} y={974} s={79} w={710} p={1 - mean}>
          9 min → <tspan fill={teal}>4 min</tspan>
        </Word>
        <Word x={960} y={974} s={79} w={710} p={mean}>
          4.5 min →{' '}
          <tspan fill={teal} opacity={e(f, a('aim', 0.33), 11)}>
            2 min
          </tspan>
        </Word>
      </g>
    </g>
  );
}

export function Dispatch({ f }: { f: number }) {
  const q = projection(f),
    p = q(BLUE),
    v = q(YOU);
  const accept = s(f, a('accept') - 15, a('sync') + 2, 14);
  const system = s(f, a('sync') - 8, a('end') - 13, 19);
  const nodes = [
      { x: 528, y: 541 },
      { x: 1392, y: 541 },
    ],
    hub = { x: 960, y: 541 };
  const sent = e(f, a('sync', 0.27), 42),
    commit = e(f, a('commit', 0.41), 14);
  const last = f >= a('end');
  return (
    <>
      {accept > 0 && (
        <g opacity={accept}>
          <rect width="1920" height="1080" fill="url(#dark)" />
          <Trace points={[p, v]} c={blue} w={10} tip={false} />
          <Badge v={p} f={f} c={blue} scale={1.3} />
          <Tag v={p} c={teal} label="Accepted" s={41} dy={-148} p={e(f, a('accept', 0.47), 11)} />
        </g>
      )}
      {system > 0 && (
        <g opacity={system}>
          <rect width="1920" height="1080" fill="#04101e" opacity=".83" />
          <Word x={960} y={151} s={62} p={e(f, a('sync'), 16)}>
            Distributed systems
          </Word>
          {nodes.map((center, i) => {
            const color = i ? blue : teal;
            const reveal = e(f, a('sync') + i * 12, 22);
            return (
              <g key={i} opacity={reveal}>
                <Trace points={[hub, center]} c={color} w={5} p={sent} tip={false} />
                {sent === 1 && <Glow v={lerp(hub, center, (f % 41) / 41)} c={color} r={10} />}
                <g transform={move(center)}>
                  {[3, 2, 1, 0].map((k) => {
                    const dy = k * (32 + 13 * (1 - commit)) + 16 * sin(f * 0.061 - k * 0.19);
                    const pts = '-185,0 0,-80 185,0 0,80';
                    return (
                      <g key={k} transform={'translate(0 ' + (dy - 47) + ')'}>
                        <path
                          d="M-185 0 L-185 24 0 104 185 24 185 0Z"
                          stroke={color}
                          strokeWidth="2.5"
                          fill={ink}
                        />
                        <polygon points={pts} fill={ink} stroke={color} strokeWidth={3} />
                        <polygon points={pts} fill={color} opacity={k === 0 ? 0.21 + 0.54 * commit : 0.1} />
                        {Array.from({ length: 8 }, (_, j) => (
                          <circle
                            key={j}
                            cx={37 + 14 * j}
                            cy={76 - 6.1 * j}
                            r="3.6"
                            fill={color}
                            opacity={0.6 + 0.38 * sin(f * 0.18 + k * 0.6 + j * 0.8)}
                          />
                        ))}
                      </g>
                    );
                  })}
                  <Word y={-192} x={0} s={43} c={color}>
                    {i ? 'Driver' : 'Trip'}
                  </Word>
                  <Word y={282} x={0} s={43} p={1 - commit} c={dim}>
                    {i ? 'Offer sent' : 'Pending'}
                  </Word>
                  <Word y={282} x={0} s={43} p={commit} c={white}>
                    {i ? 'En route' : 'Matched'}
                  </Word>
                </g>
              </g>
            );
          })}
          <g transform={move(hub)}>
            <circle r="73" fill={ink} stroke={teal} strokeWidth={4} />
            <circle
              r="59"
              fill="none"
              strokeWidth="5"
              stroke={teal}
              pathLength={1}
              strokeDasharray={r(f, a('sync', 0.35), 90) + ' 1'}
              transform="rotate(-90)"
            />
            <g opacity={1 - commit}>
              <Vehicle v={{ x: 0, y: 0 }} c={blue} scale={0.8} />
            </g>
            <path
              d="M-27 1 l19 19 37 -42"
              fill="none"
              stroke={teal}
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={commit + ' 1'}
            />
            <Word x={0} y={146} mono c={teal} s={30} p={commit}>
              COMMIT
            </Word>
          </g>
          <Word x={960} y={956} s={44} p={e(f, a('commit') - 4, 16)}>
            One transaction
          </Word>
        </g>
      )}
      {last && (
        <g>
          <rect width="1920" height="354" y="726" fill="url(#foot)" />
          <Word x={106} y={952} s={58} p={s(f, a('end') - 2, a('answer') - 10, 13)} anchor="start">
            3 minutes later
          </Word>
          <Word x={105} y={950} s={75} w={690} anchor="start" p={e(f, a('answer', 0.18), 18)}>
            <tspan fill={teal}>5 minutes</tspan> saved together.
          </Word>
        </g>
      )}
    </>
  );
}

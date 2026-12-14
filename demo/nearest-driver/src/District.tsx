import { at as a, ease as e, range as r, span as s, unit } from './motion';
import { blue, teal, white, coral, gold, projection, YOU, GOLD, BLUE, LEO } from './lens';
import { Word, Pin, Trace, Glow, Tag, Badge, xy, move, lerp, dim, ink, cos, sin } from './graphics';
import cells from './mesh.json';

export function District({ f }: { f: number }) {
  const q = projection(f),
    you = q(YOU),
    g = q(GOLD),
    b = q(BLUE),
    leo = q(LEO);
  const first = f < a('route');
  const goldP = first ? s(f, a('gold') - 13, a('rewind'), 16) : s(f, a('fast') + 9, a('graph') + 2, 14);
  const blueP = first ? s(f, a('blue', 0.22), a('rewind'), 19) : s(f, a('sum', 0.15), a('graph') + 2, 11);
  const lp = s(f, a('leo') - 3, a('graph') + 2, 17);
  const title = s(f, a('blue') - 24, a('rewind') - 2, 18);
  const showPin = first
    ? s(f, a('show', 0.32), a('grid', 0.4), 16) + s(f, a('tap') - 4, a('route'), 13)
    : s(f, a('sum', 0.16), a('graph') + 2, 17);
  const gps = s(f, a('gps', 0.17), a('snap') - 8, 13);
  const error = e(f, a('bounce', 0.43), 33) * (1 - e(f, a('snap', 0.24), 28));
  const pos = q([YOU[0] + error * 3, 0.25, YOU[2] + 16.1 * error]);
  const ray = q([46.9, 12, -23]);
  const batch = s(f, a('batch', 0.21), a('graph') + 3, 17);
  const link1 = first
    ? r(f, a('gold', 0.23), 41) * (1 - r(f, a('rewind') - 7, 13))
    : s(f, a('fast') + 9, a('batch') - 3, 21);
  const link2 = first
    ? r(f, a('blue', 0.3), 36) * (1 - r(f, a('rewind') - 10, 16))
    : s(f, a('fast') - 3, a('batch') - 3, 12);
  const press = a('tap', 0.73),
    tap = s(f, a('tap') - 2, a('route') - 12, 12);
  return (
    <>
      <rect
        width="1920"
        height="1080"
        fill="url(#dark)"
        opacity={0.27 + 0.54 * Math.max(goldP, gps, batch)}
      />
      {f >= a('grid') - 12 && f < a('tap') + 10 && <Market f={f} />}
      {gps > 0 && (
        <g opacity={gps}>
          <rect width="1920" height="369" fill="url(#shade)" opacity=".8" />
          {[0, 1, 2].map((i) => {
            const x = 350 + (i === 2 ? 444 : 590) * i,
              t = r(f, a('gps', 0.2) + i * 12, 29),
              bounce = e(f, a('bounce') - 4, 25),
              hit = lerp(lerp({ x, y: -30 }, you, 0.54), ray, bounce);
            const pts = i === 2 ? [{ x, y: -30 }, hit, you] : [{ x, y: -30 }, you],
              col = i === 2 && bounce > 0.43 ? coral : teal;
            return (
              <g key={i}>
                <Trace points={pts} p={t} c={col} w={5} alpha={0.64} tip={false} />
                <Trace points={pts} p={((f + i * 13) % 41) / 41} c={col} w={7} alpha={t * 0.94} />
                {i === 2 && <Glow v={hit} c={coral} r={14} p={bounce} />}
              </g>
            );
          })}
          <Word x={105} y={134} anchor="start" s={64} p={e(f, a('gps', 0.52), 15)}>
            GPS
          </Word>
        </g>
      )}
      {error > 0 && (
        <g>
          <ellipse
            cx={pos.x}
            cy={pos.y}
            rx={130 * error}
            ry={87 * error}
            fill={blue}
            fillOpacity=".22"
            stroke={blue}
            strokeWidth="3"
          />
          <Glow c={teal} v={you} r={13} p={error} />
          <Trace p={error} points={[you, pos]} c={white} w={3} alpha={error * 0.75} dash tip={false} />
        </g>
      )}
      {batch > 0 && (
        <g opacity={batch}>
          {Array.from({ length: 2 }, (_, i) => {
            let p = ((f - a('batch', 0.21) + i * 47) % 94) / 94;
            const pts = Array.from({ length: 65 }, (_, j) =>
              q([
                48 + (124 + p * 13) * cos((j * Math.PI) / 32),
                2,
                -24 + (45 + p * 17) * sin((j * Math.PI) / 32),
              ]),
            );
            return (
              <polygon
                key={i}
                points={pts.map(xy).join(' ')}
                fill={teal}
                fillOpacity=".05"
                stroke={teal}
                strokeOpacity={0.97 - p * 0.93}
                strokeDasharray="15 11"
                strokeWidth={3}
              />
            );
          })}
          <rect y={769} width="1920" height={311} fill="url(#foot)" />
          <Word x={960} y={940} s={55}>
            Batched matching
          </Word>
        </g>
      )}
      <Trace points={[g, q([-6, 0.3, 2.4]), you]} p={link1} w={11} c={gold} />
      <Trace points={[b, q([7, 0.3, -2.4]), you]} p={link2} w={11} c={blue} />
      {goldP > 0 && (
        <>
          <Badge v={g} p={goldP} f={f} back c={gold} />
          <Tag c={gold} v={g} label="2 min" dy={100} s={38} p={goldP * (first ? e(f, a('gold', 0.53)) : 1)} />
        </>
      )}
      {blueP > 0 && (
        <>
          <Badge v={b} p={blueP} f={f} c={blue} />
          <Tag c={blue} v={b} label="3 min" dy={100} s={38} p={blueP * (first ? e(f, a('blue', 0.59)) : 1)} />
        </>
      )}
      <Pin v={pos} p={showPin} f={f} label={gps > 0 ? '' : 'YOU'} />
      <Pin v={leo} p={lp} f={f} c={teal} label="LEO" />
      {title > 0 && (
        <g opacity={title}>
          <rect width="1920" height="521" fill="url(#shade)" />
          <Word x={102} y={138} s={72} w={540} anchor="start">
            Why Uber Doesn't Always
          </Word>
          <Word x={102} y={225} s={80} w={740} anchor="start" p={e(f, a('blue') - 7, 20)}>
            Send You the Nearest Driver.
          </Word>
        </g>
      )}
      {tap > 0 && (
        <g opacity={tap}>
          <rect y="724" height="356" width="1920" fill="url(#foot)" />
          <g transform={'translate(960 915) scale(' + (1 - 0.08 * s(f, press - 4, press + 2, 4)) + ')'}>
            <rect x="-217" y="-58" width="434" height="116" rx="58" fill={f < press ? white : teal} />
            <Word x={0} y={15} c={ink} s={44}>
              {f < press ? 'Request ride' : 'Requested'}
            </Word>
            <circle
              r={r(f, press, 22) * 143}
              fill="none"
              stroke={white}
              strokeWidth="4"
              opacity={1 - r(f, press, 21)}
            />
          </g>
        </g>
      )}
    </>
  );
}

function Market({ f }: { f: number }) {
  const q = projection(f),
    opened = e(f, a('grid', 0.17), 32),
    exit = 1 - e(f, a('tap') - 21, 19);
  const details = e(f, a('cells') + 6, 14),
    hot = e(f, a('surge', 0.14), 82),
    cool = e(f, a('balance', 0.33), 67),
    heat = hot - 0.77 * cool;
  const arrivals = [0, 1, 2].map((i) => e(f, a('balance', 0.12) + i * 12, 28));
  const carCount = 4 + arrivals.filter((u) => u > 0.84).length,
    people = 4 + Math.round(10 * hot) - Math.round(5 * cool);
  const offset = heat * 24;
  const proj = (p: number[], h: number) => q([p[0] * 0.65, h, p[1] * 0.65 - 7]);
  const cellColor = heat > 0.38 ? coral : teal;
  return (
    <g opacity={opened * exit}>
      <rect width="1920" height="1080" fill="#030c19" opacity=".52" />
      {cells
        .slice()
        .sort((a, b) => b.d - a.d)
        .map(({ id, verts, d }, i) => {
          const t = e(f, a('grid', 0.22) + d * 11, 29);
          if (t <= 0) return null;
          const dy = d === 0 ? offset : Math.max(0, heat * 11 - (d - 1) * 9) * (0.6 + 0.4 * sin(i * 8));
          const pts = verts.map((point) => proj(point, dy + 2)),
            cold = d === 0 ? cellColor : d === 1 && heat > 0.51 ? gold : blue;
          return (
            <g key={id} opacity={t}>
              {dy > 1 &&
                pts.map((p, j) => {
                  const k = (j + 1) % 6;
                  return (
                    <polygon
                      key={j}
                      fill={cold}
                      opacity=".22"
                      points={[p, pts[k], proj(verts[k], 1), proj(verts[j], 1)].map(xy).join(' ')}
                    />
                  );
                })}
              <polygon
                points={pts.map(xy).join(' ')}
                fill={cold}
                fillOpacity={d === 0 ? 0.21 + heat * 0.39 : d === 1 ? 0.05 + heat * 0.16 : 0.035}
                stroke={cold}
                strokeWidth={d === 0 ? 6 : 2}
                strokeOpacity={d === 0 ? 1 : 0.63}
              />
            </g>
          );
        })}
      <g opacity={details}>
        {Array.from({ length: people }, (_, i) => {
          const p = i * 2.4,
            R = 7.8 * Math.sqrt(i + 1),
            v = proj([R * cos(p), R * sin(p)], offset + 3);
          return <Glow v={v} c={white} key={i} r={9.8 + 2 * sin(p + f * 0.14)} />;
        })}
        {Array.from({ length: 7 }, (_, i) => {
          const k = i * 2.399 + 0.15,
            R = 42 + (i < 4 ? 0 : 94 * (1 - arrivals[i - 4]));
          const v = proj([cos(k) * R, sin(k) * R], offset + 3);
          return (
            <g
              key={i}
              opacity={i < 4 ? 1 : unit(arrivals[i - 4] * 5)}
              transform={move(v) + ' rotate(' + k * 57.3 + ')'}
            >
              <rect fill={ink} x="-19" y="-13" width="38" height="26" rx="8" stroke={blue} strokeWidth="5" />
              <rect fill={blue} x="2" y="-7" width="9" height="14" rx="2" />
            </g>
          );
        })}
      </g>
      <rect width="760" height="1080" fill="url(#side)" />
      <Word anchor="start" x={100} y={150} s={70} p={1 - e(f, a('surge', 0.58), 12)}>
        H3
      </Word>
      <Word anchor="start" x={100} y={150} s={66} p={e(f, a('surge', 0.64), 14)}>
        Surge pricing
      </Word>
      <Word anchor="start" x={104} y={211} s={30} mono c={teal} p={details * (1 - e(f, a('surge'), 12))}>
        {cells[0].id}
      </Word>
      <g opacity={e(f, a('cells', 0.37), 14)}>
        <Word x={104} y={420} anchor="start" c={dim} mono s={26}>
          EXAMPLE CELL
        </Word>
        <Word x={104} y={518} anchor="start" s={74} c={blue}>
          {carCount}
        </Word>
        <Word x={221} y={511} anchor="start" s={42}>
          drivers
        </Word>
        <Word x={104} y={621} anchor="start" s={74} c={white}>
          {people}
        </Word>
        <Word x={221} y={614} anchor="start" s={42}>
          requests
        </Word>
      </g>
    </g>
  );
}

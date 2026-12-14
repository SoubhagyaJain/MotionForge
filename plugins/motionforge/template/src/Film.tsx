import React from 'react';
import { at, Box, Text, C, Focus, Plate, Mark, Phrase, Reveal, ease, span, mix, unit } from './motion';
import { Cover, Rack, Stack } from './Art';
import { Vinyl } from './Vinyl';

type Frame = { f: number };
const b = at;
function Player({ f }: Frame) {
  const open = ease(f, b('open') - 6, 17);
  const again = ease(f, b('again'), 11),
    late = ease(f, b('late'), 11);
  const ending = ease(f, b('end') - 2, 12);
  const phase = f < b('again') ? 0 : f < b('late') ? 1 : 2;
  const stamp = ['00:00', '01:00', '06:00'][phase];
  const p =
    span(f, b('return', 0.41), b('again'), 10) +
    span(f, b('hit', 0.81), b('late'), 10) +
    ease(f, b('reuse', 0.37), 10);
  const tap = b('open', 0.22);
  const press =
    span(f, tap, tap + 6, 4) +
    span(f, b('again', 0.58), b('again', 0.58) + 6, 4) +
    span(f, b('late', 0.35), b('late', 0.35) + 6, 4);
  const hero = 1 - open;
  const progress = 0.02 + 0.22 * ease(f, tap, 53) + 0.07 * again + 0.09 * late;
  const playing =
    span(f, tap, tap + 51, 11) +
    span(f, b('local', 0.19), b('local', 0.78), 14) +
    span(f, b('reuse', 0.48), b('end'), 10);
  return (
    <>
      <Box x={0} y={0} w={720} h={1280} show={1 - ease(f, b('open') - 12, 9)}>
        <Phrase
          lines={['Why does album art', 'load faster', 'the second time?']}
          f={f}
          start={-6}
          y={218}
          size={52}
        />
      </Box>
      {hero > 0 && (
        <Box
          x={mix(110, 163 + ease(f, 3, 26) * 110, hero)}
          y={mix(239, 496, hero)}
          w={mix(165, 334, hero)}
          show={hero}
        >
          <Vinyl f={f} />
        </Box>
      )}
      <Box x={0} y={0} w={720} show={open}>
        <Text face="pen" x={56} y={174} w={420} color={C.cyan} size={31}>
          {ending > 0.5
            ? 'Same song, three visits'
            : ['First play', 'One minute later', 'Six minutes in'][phase]}
        </Text>
        <Box x={520} y={178} w={146} show={1 - ending}>
          <svg
            width={31}
            height={31}
            viewBox="0 0 32 32"
            fill="none"
            stroke={C.muted}
            strokeWidth={2.4}
            strokeLinecap="round"
          >
            <circle cx={16} cy={16} r={13} />
            <path d="M16 6v10l7 4" transform={'rotate(' + (again * 60 + late * 300) + ' 16 16)'} />
          </svg>
          <Text face="mono" x={39} y={0} w={107} size={25} color={C.muted}>
            {stamp}
          </Text>
        </Box>
        <Plate x={52} y={231} w={616} h={200}>
          <Box
            x={22}
            y={22}
            w={154}
            h={154}
            s={{ borderRadius: 10, background: C.well, border: '2px dashed #444449' }}
          >
            <svg
              width={150}
              height={150}
              viewBox="0 0 150 150"
              stroke="#6f6f78"
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
            >
              <rect x={48} y={48} width={54} height={54} rx={7} />
              <circle cx={64} cy={64} r={5} />
              <path d="M48 93l15-14 9 7 16-16 14 13" />
            </svg>
          </Box>
          <Text x={201} y={28} w={278} size={37} weight={730}>
            Afterglow
          </Text>
          <Text x={202} y={77} w={220} size={23} color={C.muted} weight={500}>
            Nova Vale
          </Text>
          <Focus
            x={15}
            y={15}
            w={168}
            h={168}
            p={span(f, b('look') - 4, b('look', 0.35), 7)}
            color={C.cyan}
          />
          <Box x={201} y={126} w={373} h={37}>
            <svg width={373} height={37}>
              {Array.from({ length: 62 }, (_, i) => {
                const h =
                  (1 + playing * 0.34 * Math.sin(f * 0.36 + i * 0.44)) *
                  (0.28 + 0.72 * Math.abs(Math.sin(i * 0.35))) *
                  (0.37 + 0.63 * Math.abs(Math.cos(i * i * 1.12))) *
                  34;
                return (
                  <rect
                    key={i}
                    x={i * 6}
                    y={18 - h / 2}
                    width={3.4}
                    height={h}
                    rx={1.7}
                    fill={i < 62 * progress ? C.cyan : '#61616b'}
                  />
                );
              })}
            </svg>
          </Box>
          <Focus
            x={15}
            y={15}
            w={168}
            h={168}
            p={span(f, b('local'), b('local', 0.44), 8)}
            color={C.mint}
          />
          <Box x={509} y={36} w={65} h={65} s={{ transform: 'scale(' + (1 - 0.13 * press) + ')' }}>
            <svg width={65} height={65}>
              <circle cx={32} cy={32} r={31} fill={C.cyan} />
              {p > 0.51 ? <path d="M21 20h8v25h-8zM35 20h8v25h-8z" /> : <path d="M25 18L47 32 25 46Z" />}
            </svg>
          </Box>
          <Box x={526} y={61} w={50} show={span(f, tap - 12, tap + 7, 7)}>
            <svg width={50} height={55} viewBox="0 0 50 55">
              <path
                d="M5 3l34 26-16 2 8 16-9 4-7-17-10 11Z"
                stroke="#08080a"
                strokeLinejoin="round"
                fill="white"
                strokeWidth={3}
              />
            </svg>
          </Box>
        </Plate>
      </Box>
      <Cover
        x={mix(75, 131, hero)}
        y={mix(254, 500, hero)}
        w={mix(154, 320, hero)}
        show={Math.max(hero, p)}
      />
    </>
  );
}

function Lane({
  y,
  to,
  from,
  end,
  reverse = false,
  label,
  tone,
  art = false,
  fade = 1,
}: {
  y: number;
  to: number;
  from: number;
  end: number;
  reverse?: boolean;
  label: string;
  tone: string;
  art?: boolean;
  fade?: number;
}) {
  const p = unit((from + 1) / end);
  const start = reverse ? to : y,
    stop = reverse ? y : to;
  const cy = mix(start, stop, p);
  const live = span(from, -3, end - 2, 5);
  return (
    <Box x={0} y={0} w={720} show={fade}>
      <svg width="720" height="1280" style={{ position: 'absolute' }} strokeLinecap="round">
        <path d={'M360 ' + start + 'V' + stop} stroke="#525259" strokeWidth={2.6} strokeDasharray="7 8" />
        <path d={'M360 ' + start + 'V' + cy} stroke={tone} strokeWidth={3} opacity={0.86} />
        <path
          d={reverse ? 'M351 ' + (y + 16) + 'l9 -12 9 12' : 'M351 ' + (to - 16) + 'l9 12 9 -12'}
          stroke={p > 0.92 ? tone : C.muted}
          strokeWidth={3}
          fill="none"
        />
      </svg>
      <Box x={0} y={0} w={720} show={live}>
        {art ? (
          <Cover x={336} y={cy - 24} w={48} />
        ) : (
          <Box
            x={343}
            y={cy - 10}
            w={34}
            h={20}
            s={{ borderRadius: 7, background: tone, border: '3px solid #090909' }}
          />
        )}
      </Box>
      <Text x={407} y={(y + to) / 2 - 16} w={262} color={tone} size={22} face="mono">
        {label}
      </Text>
    </Box>
  );
}
function Diagram({ f }: Frame) {
  const f1 = b('look', 0.32),
    miss = b('miss', 0.34),
    get = b('get', 0.35),
    back = b('return') - 4,
    save = b('save') - 6;
  const again = b('again'),
    hit = b('hit', 0.28),
    late = b('late'),
    stale = b('stale', 0.72),
    check = b('check', 0.32),
    same = b('same', 0.66),
    use = b('reuse', 0.1);
  const old = f >= late && f < same;
  const status =
    f < miss
      ? f < b('miss')
        ? ''
        : 'Empty'
      : f < back
        ? 'Cache miss'
        : f < save
          ? 'Receiving'
          : f < again
            ? 'Saved'
            : f < hit
              ? 'Checking'
              : f < late
                ? 'Cache hit'
                : f < stale
                  ? 'Checking'
                  : f < check
                    ? 'Stale'
                    : f < same + 20
                      ? 'Validating'
                      : 'Fresh again';
  const statusColor =
    f < miss
      ? C.muted
      : f < back
        ? C.red
        : f < save
          ? C.cyan
          : f < late
            ? C.mint
            : f < same + 20
              ? C.amber
              : C.mint;
  const origin = span(f, get - 24, again - 4, 12) + ease(f, check - 25, 12);
  const drawn = ease(f, f1, 14);
  const art = ease(f, back + 17, 8);
  const incoming = f < again ? f >= back + 16 : f < late ? f >= hit : f >= use;
  const upperCue =
    f < again
      ? incoming
        ? back + 16
        : f1
      : f < late
        ? incoming
          ? hit
          : again + 30
        : incoming
          ? use
          : late + 14;
  const text =
    f < again
      ? incoming
        ? 'cover.jpg'
        : 'Find cover'
      : f < late
        ? incoming
          ? 'Local copy'
          : 'Find cover'
        : incoming
          ? 'Local copy'
          : 'Check age';
  const lowerReturn = f < again ? f >= back : f >= same;
  const lowerCue = f < again ? (lowerReturn ? back : get) : lowerReturn ? same : check;
  const lowerText =
    f < again
      ? lowerReturn
        ? '200  +  image'
        : 'GET  /cover.jpg'
      : lowerReturn
        ? '304  Unchanged'
        : 'If-None-Match';
  const serverColor = lowerReturn ? C.mint : old ? C.lilac : C.cyan;
  const pair = span(f, check + 25, same, 11);
  const age =
    span(f, save + 3, again - 6, 7) +
    span(f, b('fresh') - 8, hit - 10, 7) +
    span(f, b('stale') - 3, check - 7, 7);
  const ticks =
    f < again
      ? ease(f, save + 5, 43)
      : f < late
        ? 1 - 0.2 * ease(f, b('fresh'), 28)
        : 1 - ease(f, b('stale'), 42);
  const compare = span(f, b('same') - 3, same - 2, 9);
  const locked = span(f, miss, miss + 29, 5) + span(f, hit, hit + 32, 5) + span(f, stale, stale + 26, 5);
  return (
    <Box x={0} y={0} w={720} show={drawn * (1 - ease(f, b('end') - 4, 10))}>
      <Lane
        y={431}
        to={560}
        from={f - upperCue}
        end={19}
        reverse={incoming}
        art={incoming}
        tone={incoming ? C.mint : C.cyan}
        label={text}
      />
      <Lane
        y={720}
        to={870}
        from={f - lowerCue}
        end={21}
        reverse={lowerReturn}
        tone={serverColor}
        art={lowerReturn && f < again}
        label={lowerText}
        fade={origin}
      />
      <Text
        x={406}
        y={814}
        w={217}
        size={23}
        face="mono"
        color={C.lilac}
        show={span(f, check - 3, same - 5, 6)}
        s={{ transform: 'translateY(' + (1 - ease(f, check - 3, 14)) * -16 + 'px)' }}
      >
        {'"v1"'}
      </Text>
      <Box x={92} y={768} w={222} show={compare}>
        <Text
          x={0}
          y={9}
          w={171}
          show={ease(f, b('same', 0.18), 9)}
          size={25}
          face="pen"
          color={C.mint}
          align="right"
        >
          Same tag
        </Text>
        <svg width="43" height="43" style={{ position: 'absolute', left: 187, top: 3 }}>
          <circle cx={21} cy={21} r={18} stroke={C.mint} strokeWidth={2.6} fill="none" />
          <path
            d="M11 21l7 7 13-15"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - ease(f, b('same', 0.22), 17)}
            stroke={C.mint}
            strokeWidth={3.4}
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </Box>
      <Reveal p={ease(f, f1 + 9, 11)}>
        <Plate x={52} y={560} w={616} h={160}>
          <Box x={27} y={29} w={94} h={93}>
            <Stack />
          </Box>
          <Text face="pen" x={148} y={26} w={219} color={C.lilac} size={28}>
            {f < b('cache', 0.25) ? 'On this phone' : 'Phone cache'}
          </Text>
          <Box x={148} y={81} w={53} h={52} s={{ border: '2px dashed #606066', borderRadius: 7 }} />
          <Box x={155} y={96} w={43} show={span(f, f1 + 17, b('miss') - 5, 5)}>
            <svg width={42} height={25}>
              {[0, 1, 2].map((i) => (
                <circle key={i} cx={6 + 13 * i} cy={12 + 4 * Math.sin(f * 0.24 - i)} r={4} fill={C.lilac} />
              ))}
            </svg>
          </Box>
          <Cover x={148} y={81} w={53} show={art} />
          <Text face="mono" x={215} y={93} w={356} size={22} color={C.muted}>
            {f < back + 18
              ? f < b('miss')
                ? 'Looking for cover…'
                : 'No saved copy'
              : f < save
                ? 'cover.jpg'
                : f < again
                  ? 'Fresh for 5 min'
                  : f < late
                    ? 'Age 1 min  /  5 min'
                    : f < check
                      ? 'Age 6 min  /  5 min'
                      : f < same + 20
                        ? 'ETag  "v1"'
                        : 'Fresh for 5 more min'}
          </Text>
          <Text face="pen" x={376} y={28} w={215} color={statusColor} size={27} align="center">
            {status}
          </Text>
          <Focus x={380} y={18} w={207} h={54} p={locked} color={statusColor} />
          <Box x={215} y={137} w={259} show={age}>
            <svg width={259} height={8}>
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i}>
                  <rect x={52 * i} width={47} height={5} fill="#46454b" rx={2} />
                  <rect
                    x={52 * i}
                    width={47 * unit(ticks * 5 - i)}
                    height={5}
                    fill={old ? C.amber : C.mint}
                    rx={2}
                  />
                </g>
              ))}
            </svg>
          </Box>
          <Focus x={207} y={83} w={150} h={47} p={pair} color={C.lilac} />
          <Focus
            x={206}
            y={83}
            w={277}
            h={47}
            p={span(f, b('fresh', 0.29), hit - 5, 7) + span(f, b('stale', 0.25), stale, 6)}
            color={old ? C.amber : C.mint}
          />
        </Plate>
      </Reveal>
      <Focus x={43} y={551} w={634} h={178} p={span(f, b('cache') - 4, b('miss') - 3, 6)} color={C.lilac} />
      <Reveal p={origin}>
        <Plate x={82} y={870} w={556} h={125}>
          <Box x={28} y={22} w={91}>
            <Rack active={f >= get} />
          </Box>
          <Text x={146} y={22} w={298} size={27} weight={680}>
            Image server
          </Text>
          <Text x={146} y={68} w={298} size={22} face="mono" color={C.muted}>
            {f < again ? 'cover.jpg' : 'ETag  "v1"'}
          </Text>
          <Focus x={138} y={58} w={150} h={46} p={span(f, check + 49, same, 11)} color={C.lilac} />
          <Cover x={443} y={21} w={81} />
        </Plate>
        <Text
          x={70}
          y={1014}
          w={580}
          size={28}
          face="pen"
          color={C.mint}
          align="center"
          show={ease(f, same + 20, 10)}
        >
          No image sent
        </Text>
      </Reveal>
      <Reveal p={span(f, b('local') - 3, late - 5, 12)}>
        <svg width="720" height="1050" style={{ position: 'absolute' }}>
          <path d="M360 746v48" stroke="#59595f" fill="none" strokeWidth={3} strokeDasharray="5 6" />
          <circle cx={360} cy={810} r={15} stroke="#7c7c84" strokeWidth={2.5} fill="none" />
          <path d="M350 820l20-20" stroke="#7c7c84" strokeWidth={2.5} />
        </svg>
        <Text
          x={45}
          y={851}
          show={ease(f, b('local', 0.43), 11)}
          w={630}
          size={39}
          face="pen"
          color={C.mint}
          align="center"
        >
          Zero server requests
        </Text>
      </Reveal>
    </Box>
  );
}
function Summary({ f }: Frame) {
  const start = b('end') + 4;
  return (
    <Reveal p={ease(f, start, 12)}>
      <Plate x={52} y={498} w={616} h={262}>
        {['First play', 'After 1 min', 'After 6 min'].map((v, i) => (
          <Reveal p={ease(f, start + i * 6, 10)} key={i} dy={10}>
            <Box
              x={23}
              y={10 + i * 80}
              w={568}
              h={80}
              s={{ borderBottom: i < 2 ? '1px solid ' + C.line : undefined }}
            >
              <Text x={5} y={24} w={173} size={23}>
                {v}
              </Text>
              <Text x={183} y={23} w={165} size={23} face="pen" color={[C.red, C.mint, C.amber][i]}>
                {['Miss', 'Hit', 'Stale'][i]}
              </Text>
              <Text x={326} y={24} w={236} size={21} face="mono" align="right">
                {['Full image', 'Local copy', '304 · No image'][i]}
              </Text>
            </Box>
          </Reveal>
        ))}
      </Plate>
      <Phrase
        f={f}
        start={b('end', 0.49)}
        lines={['Only one download.']}
        y={831}
        size={44}
        accent={C.cyan}
      />
    </Reveal>
  );
}
export function Film({ f }: Frame) {
  return (
    <>
      <Mark />
      <Player f={f} />
      <Diagram f={f} />
      <Summary f={f} />
    </>
  );
}

import React from 'react';
import { Box, Text, Phrase, Mark, at, ease, span, C, Reveal } from './motion';
import { RowList, Transfer } from './Recipes';

function Book() {
  return (
    <svg
      width={100}
      height={110}
      viewBox="0 0 100 110"
      fill="none"
      stroke={C.lilac}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 91V22Q16 11 29 11H84V80H26A10 10 0 0 0 26 100H84V80" fill="#211b34" />
      <path d="M29 90h46M31 12v66M44 31h28m-28 11h15" />
    </svg>
  );
}
export function Film({ f }: { f: number }) {
  const q = at('queue'),
    a = at('notify', 0.5),
    b = at('pass', 0.69);
  const next = f >= b;
  return (
    <>
      <Mark />
      <Phrase f={f} start={-5} lines={['One book,', 'two readers']} y={194} size={48} />
      <Box x={310} y={383} w={100}>
        <Book />
      </Box>
      <Reveal p={ease(f, q)}>
        <Transfer
          f={f}
          start={next ? b : a}
          from="Library"
          to={next ? 'Leo' : 'Mia'}
          what="Pickup notice"
          y={559}
        />
        <RowList
          x={61}
          y={723}
          w={598}
          rows={[
            {
              key: 'Mia',
              value: next ? 'Expired' : f >= a + 18 ? 'Ready' : 'First',
              color: next ? C.red : C.mint,
              p: ease(f, q + 5),
              focus: span(f, a + 18, b),
            },
            {
              key: 'Leo',
              value: f >= b + 18 ? 'Ready' : 'Second',
              color: f >= b + 18 ? C.mint : C.muted,
              p: ease(f, q + 20),
              focus: ease(f, b + 18),
            },
          ]}
        />
      </Reveal>
      <Text
        x={55}
        y={965}
        w={610}
        size={32}
        face="pen"
        align="center"
        color={C.mint}
        show={ease(f, b + 20)}
      >
        Leo can pick it up
      </Text>
    </>
  );
}

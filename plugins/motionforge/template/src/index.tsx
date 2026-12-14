import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  continueRender,
  delayRender,
  registerRoot,
  staticFile,
  useCurrentFrame,
  cancelRender,
} from 'remotion';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/permanent-marker/latin-400.css';
import timing from './timing.json';
import { Film } from './Film';
import { C, fonts } from './motion';

function Stage() {
  const f = useCurrentFrame();
  const [ready, set] = useState(false);
  const [handle] = useState(() => delayRender('Loading local type'));
  useEffect(() => {
    let alive = true;
    Promise.all(
      Object.values(fonts).map((family) => document.fonts.load('32px "' + family + '"', 'Letters 123')),
    )
      .then((loaded) => {
        if (loaded.some((f) => !f.length)) throw Error('A font did not load');
        if (alive) set(true);
      })
      .catch(cancelRender);
    return () => {
      alive = false;
    };
  }, [handle]);
  useEffect(() => {
    if (ready) continueRender(handle);
  }, [ready, handle]);
  return (
    <AbsoluteFill style={{ background: C.bg, color: C.white, fontFamily: fonts.sans }}>
      <Audio src={staticFile('mix.wav')} />
      <div
        style={{
          position: 'absolute',
          width: 720,
          height: 1280,
          transform: 'scale(1.5)',
          transformOrigin: '0 0',
        }}
      >
        {ready ? <Film f={f} /> : null}
      </div>
    </AbsoluteFill>
  );
}
const Root = () => (
  <Composition
    id="Explainer"
    component={Stage}
    width={1080}
    height={1920}
    fps={timing.fps}
    durationInFrames={timing.frames}
  />
);
registerRoot(Root);

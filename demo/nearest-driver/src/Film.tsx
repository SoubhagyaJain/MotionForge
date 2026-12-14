import { World } from './World';
import { Defs } from './graphics';
import { District } from './District';
import { Forecast } from './Forecast';
import { Match, Dispatch } from './Match';
import { at as a } from './motion';
export function Film({ f }: { f: number }) {
  return (
    <>
      <World f={f} />
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <Defs />
        {(f < a('route') || (f >= a('fast') - 10 && f < a('graph') + 22)) && <District f={f} />}
        {f >= a('route') && f < a('fast') && <Forecast f={f} />}
        {f >= a('graph') - 6 && f < a('accept') && <Match f={f} />}
        {f >= a('accept') - 15 && <Dispatch f={f} />}
      </svg>
    </>
  );
}

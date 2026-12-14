import { useRef, useLayoutEffect, useMemo, useState } from 'react';
import { createRoot, extend, useFrame, useThree } from '@react-three/fiber';
import { cancelRender, continueRender, delayRender, useVideoConfig } from 'remotion';
import * as T from 'three';
import { cameraFor } from './lens';
import { buildCity } from './city';
import { postF, postV } from './shaders';
extend({ HemisphereLight: T.HemisphereLight, DirectionalLight: T.DirectionalLight });
function composite(w: number, h: number) {
  const target = new T.WebGLRenderTarget(w, h, {
    samples: 4,
    minFilter: T.LinearMipMapLinearFilter,
    generateMipmaps: true,
  });
  const flat = new T.Scene(),
    cam = new T.Camera();
  flat.add(
    new T.Mesh(
      new T.PlaneGeometry(2, 2),
      new T.ShaderMaterial({
        vertexShader: postV,
        fragmentShader: postF,
        uniforms: { raw: { value: target.texture } },
        depthTest: false,
      }),
    ),
  );
  return { flat, cam, target };
}
type Clock = { f: number; draw?: () => void };
function CityTake({ clock, ready }: { clock: Clock; ready: () => void }) {
  const { gl, advance } = useThree();
  const { world, frame } = useMemo(() => buildCity(), []);
  const { flat, cam, target } = useMemo(() => composite(gl.domElement.width, gl.domElement.height), [gl]);
  useFrame(({ gl, camera, scene }) => {
    cameraFor(clock.f, camera as T.PerspectiveCamera);
    frame(clock.f);
    gl.setRenderTarget(target);
    gl.render(scene, camera);
    gl.setRenderTarget(null);
    gl.render(flat, cam);
  }, 1);
  useLayoutEffect(() => {
    const ctx = gl.getContext(),
      ext = ctx.getExtension('WEBGL_debug_renderer_info');
    console.log('GPU: ' + (ext ? ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.capabilities.precision));
    clock.draw = () => advance(clock.f / 30, false);
    clock.draw();
    ready();
    return () => {
      clock.draw = undefined;
      for (const group of [world, flat])
        group.traverse((o) => {
          if (o instanceof T.Mesh) {
            o.geometry.dispose();
            o.material.map?.dispose();
            o.material.dispose();
            if (o instanceof T.InstancedMesh) o.dispose();
          }
        });
      target.dispose();
    };
  }, []);
  return (
    <>
      <hemisphereLight args={['#bedcff', '#695269', 1.97]} />
      <directionalLight color="#ffdfba" position={[40, 72, -86]} intensity={2.5} />
      <directionalLight color="#86cdff" position={[-55, 32, 30]} intensity={1.48} />
      <primitive object={world} dispose={null} />
    </>
  );
}
export function World({ f }: { f: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const clock = useRef<Clock>({ f });
  const [handle] = useState(() => delayRender('Constructing the arena district'));
  const { width, height } = useVideoConfig();
  useLayoutEffect(() => {
    const root = createRoot(ref.current!);
    let alive = true;
    (async () => {
      try {
        await root.configure({
          gl: {
            alpha: false,
            antialias: false,
            preserveDrawingBuffer: true,
            powerPreference: 'high-performance',
          },
          camera: cameraFor(clock.current.f),
          size: { width, height, left: 0, top: 0 },
          flat: true,
          linear: true,
          dpr: 1,
          frameloop: 'never',
        });
        if (alive) root.render(<CityTake clock={clock.current} ready={() => continueRender(handle)} />);
      } catch (e) {
        cancelRender(e as Error);
      }
    })();
    return () => {
      alive = false;
      root.unmount();
    };
  }, []);
  useLayoutEffect(() => {
    clock.current.f = f;
    clock.current.draw?.();
  }, [f]);
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width, height }} />;
}

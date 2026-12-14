import React, { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { ease } from './motion';

// A real grooved disc with an anisotropic highlight. Geometry, GPU state and the
// camera live for the shot. The frame sets the pose even on out-of-order seeks.
function make(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(570, 570, false);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(27, 1, 0.05, 20);
  camera.position.z = 4.48;
  const disc = new THREE.Group();
  scene.add(disc);
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 1, 0.025, 128, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x68666c }),
  );
  body.rotation.x = Math.PI / 2;
  const grooves = new THREE.Mesh(
    new THREE.RingGeometry(0.021, 1, 168),
    new THREE.ShaderMaterial({
      vertexShader: `varying vec2 coord;
 void main(){coord=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
      uniforms: { angle: { value: 0 } },
      fragmentShader: `varying vec2 coord;
 uniform float angle;
 void main(){
 float r=length(coord);
 float a=atan(coord.y,coord.x);
 float glow=pow(abs(cos(a+angle-.64)),9.)+.4*pow(abs(cos(a+angle+1.08)),16.);
 float groove=sin(805.*r)*.026+sin(161.*r)*.014;
 vec3 color=vec3(.092,.095,.116)+groove+vec3(.25,.265,.32)*glow;
 if(abs(r-.665)<.01||abs(r-.821)<.01||r>.966||r<.36)color*=.67;
 if(r>.989||abs(r-.351)<.004)color=vec3(.39,.39,.42)+.3*glow;
 if(r<.312){
  color=mix(vec3(.95,.36,.38),vec3(1.,.8,.39),coord.y*1.9+.5);
  if(abs(r-.261)<.005||abs(r-.078)<.005)color*=.36;
  if(abs(coord.x)<.12&&abs(coord.y-.149)<.022)color=vec3(.18,.1,.19);
  if(abs(coord.x)<.075&&abs(coord.y+.14)<.008)color=vec3(.18,.1,.19);
 }
 gl_FragColor=vec4(color,1.);
 }`,
    }),
  );
  grooves.position.z = 0.013;
  disc.add(body, grooves);
  return {
    draw(f: number) {
      disc.rotation.y = -0.43 + 0.38 * ease(f, 0, 40);
      disc.rotation.x = 0.26 - 0.21 * ease(f, 0, 52);
      disc.rotation.z = f * 0.041;
      grooves.material.uniforms.angle.value = f * 0.041 + disc.rotation.y * 0.6;
      renderer.render(scene, camera);
    },
    dispose() {
      for (const obj of [body, grooves]) {
        obj.geometry.dispose();
        obj.material.dispose();
      }
      renderer.dispose();
    },
  };
}
export function Vinyl({ f }: { f: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const rig = useRef<ReturnType<typeof make> | null>(null);
  useLayoutEffect(() => {
    const r = make(ref.current!);
    rig.current = r;
    return () => {
      r.dispose();
      rig.current = null;
    };
  }, []);
  useLayoutEffect(() => {
    rig.current?.draw(f);
  }, [f]);
  return <canvas style={{ width: '100%', height: '100%' }} ref={ref} />;
}

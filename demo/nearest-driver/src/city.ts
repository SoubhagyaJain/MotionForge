import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { at as a, unit } from './motion';
import { carX } from './lens';
import { atmosphere, blockV, blockF, floorV, floorF } from './shaders';

const TAU = Math.PI * 2;
const tone = (s: string) => new T.Color(s).convertLinearToSRGB();
const unlit = (s: string) => new T.MeshBasicMaterial({ color: tone(s) });
function add(g: T.Object3D, geo: T.BufferGeometry, mat: T.Material, x: number, y: number, z: number) {
  const m = new T.Mesh(geo, mat);
  m.position.set(x, y, z);
  g.add(m);
  return m;
}
function kit(g: T.Object3D, geo: T.BufferGeometry, mat: T.Material) {
  const o = new T.Object3D();
  const arr: T.Matrix4[] = [],
    cs: T.Color[] = [];
  function stamp(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
    ry = 0,
    rz = 0,
  ) {
    o.position.set(x, y, z);
    o.rotation.set(0, ry, rz);
    o.scale.set(w, h, d);
    o.updateMatrix();
    arr.push(o.matrix.clone());
    cs.push(tone(c));
  }
  function bake() {
    let m = new T.InstancedMesh(geo, mat, arr.length);
    for (let i = 0; i < arr.length; i++) {
      m.setMatrixAt(i, arr[i]);
      m.setColorAt(i, cs[i]);
    }
    g.add(m);
    return m;
  }
  return { stamp, bake };
}
function gradient(color: string, shadow = false) {
  const c = document.createElement('canvas');
  c.width = c.height = 96;
  const b = c.getContext('2d')!;
  const j = b.createRadialGradient(48, 48, 0, 48, 48, 48);
  j.addColorStop(0, color + 'ff');
  j.addColorStop(0.35, color + (shadow ? 'fa' : '67'));
  j.addColorStop(0.7, color + (shadow ? '9f' : '1a'));
  j.addColorStop(1, color + '00');
  b.fillStyle = j;
  b.fillRect(0, 0, 96, 96);
  return new T.CanvasTexture(c);
}
function arena(g: T.Object3D) {
  const s = new T.Group();
  g.add(s);
  s.position.set(0, 0, -35);
  s.scale.x = 1.14;
  const ring = (u: number, v: number, y: number, h: number, c: string) => {
    const m = add(s, new T.CylinderGeometry(u, v, h, 112), unlit(c), 0, y, 0);
    return m;
  };
  ring(19, 20, 0.32, 0.64, '#536270');
  ring(18, 18, 4.6, 8.3, '#793c2c');
  ring(21, 18, 6, 2, '#364656');
  ring(20.5, 20.5, 7.1, 0.35, '#ffe7a1');
  ring(23.2, 20.4, 10, 5.5, '#293146');
  ring(23.3, 22.8, 12.86, 0.45, '#ff6c44');
  ring(23.45, 23.45, 13.17, 0.19, '#fff3d8');
  ring(23.4, 23.4, 13.57, 0.62, '#485663');
  ring(18, 23.4, 14.3, 0.85, '#526875');
  ring(17.97, 18, 14.9, 0.36, '#f19c67');
  ring(15, 17.97, 15.4, 0.8, '#1e3243');
  ring(10.6, 14.9, 15.89, 0.32, '#354658');
  ring(10.52, 10.52, 16.1, 0.2, '#fac285');
  ring(10.3, 10.3, 16.25, 0.1, '#19283b');
  const b = kit(s, new T.BoxGeometry(), new T.MeshBasicMaterial());
  for (let i = 0; i < 112; i++) {
    const u = (i * TAU) / 112,
      x = Math.sin(u),
      z = Math.cos(u);
    b.stamp(x * 18.2, 2.55, z * 18.2, 0.86, 3.98, 0.21, i % 4 === 0 ? '#733727' : '#e39c54', u);
    b.stamp(x * 21.71, 9.93, z * 21.71, 0.31, 6.3, 0.72, i % 4 === 0 ? '#ffce92' : '#96adbc', u);
    b.stamp(x * 21.77, 10.8, z * 21.77, 0.96, 3.64, 0.16, i % 7 === 0 ? '#e76f43' : '#dc874a', u);
    if (i % 2 === 0) b.stamp(x * 19.3, 3.1, z * 19.3, 0.35, 6.2, 0.35, '#293547', u);
    b.stamp(x * 20.5, 14.59, z * 20.5, 0.133, 0.13, 5.5, '#81939f', u);
  }
  b.bake();
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#131d2b';
  ctx.fillRect(0, 0, 2048, 256);
  ctx.fillStyle = '#fff2d1';
  ctx.font = 'bold 144px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('A  R  E  N  A', 1024, 183);
  for (let i = 0; i < 24; i++) {
    ctx.fillStyle = i % 2 ? '#ff984c' : '#fdf0ac';
    const h = 80 + 53 * Math.cos(i * 0.83);
    for (const side of [1, -1]) ctx.fillRect(1024 + side * (545 + i * 19), 128 - h / 2, 8, h);
  }
  const map = new T.CanvasTexture(c);
  map.anisotropy = 4;
  add(
    s,
    new T.CylinderGeometry(23.71, 23.71, 3.65, 96, 1, true, -0.62, 1.24),
    new T.MeshBasicMaterial({ map, side: T.DoubleSide }),
    0,
    10.1,
    0,
  );
}
function sedan(color: string) {
  const g = new T.Group();
  const paint = new T.MeshPhongMaterial({ color: tone(color), specular: tone('#c2e9ff'), shininess: 37 });
  const black = unlit('#08121e'),
    rubber = unlit('#070c12'),
    silver = unlit('#9aafc1'),
    glass = new T.MeshPhongMaterial({ color: tone('#112336'), specular: tone('#dfecff'), shininess: 18 });
  const white = unlit('#fcffff'),
    red = unlit('#ff371c');
  const box = (x: number, y: number, z: number, w: number, h: number, d: number, r: number, m: T.Material) =>
    add(g, new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z);
  box(0, 0.59, 0, 4.74, 0.76, 1.97, 0.22, paint);
  box(0.07, 0.868, 0, 4.22, 0.29, 1.86, 0.138, paint);
  box(0, 0.26, 0, 4.4, 0.12, 1.95, 0.05, black);
  box(-2.345, 0.555, 0, 0.08, 0.32, 1.34, 0.04, black);
  box(-2.39, 0.43, 0, 0.045, 0.025, 1.53, 0.01, silver);
  for (let i = -3; i <= 3; i++) box(-2.39, 0.56, i * 0.087, 0.025, 0.18, 0.026, 0.01, silver);
  box(2.369, 0.635, 0, 0.035, 0.18, 0.53, 0.008, silver);
  const shell = new T.Shape();
  shell.moveTo(-1.46, 0.95);
  shell.lineTo(-0.67, 1.55);
  shell.quadraticCurveTo(0, 1.65, 0.85, 1.55);
  shell.lineTo(1.65, 0.94);
  shell.closePath();
  const cabin = add(
    g,
    new T.ExtrudeGeometry(shell, {
      depth: 1.53,
      bevelSegments: 4,
      bevelSize: 0.065,
      bevelThickness: 0.074,
      curveSegments: 12,
    }),
    glass,
    0,
    0,
    -0.765,
  );
  cabin.geometry.computeVertexNormals();
  box(0.095, 1.611, 0, 1.61, 0.085, 1.52, 0.04, paint);
  for (const s of [-1, 1]) {
    box(0.053, 1.255, s * 0.845, 0.107, 0.628, 0.03, 0.01, black);
    box(1.207, 1.277, s * 0.835, 0.17, 0.98, 0.06, 0.02, paint).rotation.z = 0.93;
    box(-1.06, 1.278, s * 0.835, 0.064, 0.99, 0.06, 0.02, paint).rotation.z = -0.89;
    box(0, 0.96, s * 0.926, 3.61, 0.041, 0.045, 0.02, silver);
    box(-0.964, 1.05, s * 1.02, 0.276, 0.14, 0.235, 0.055, paint);
    box(-2.296, 0.787, s * 0.656, 0.137, 0.13, 0.57, 0.055, white);
    box(-2.334, 0.71, s * 0.892, 0.081, 0.192, 0.083, 0.028, white);
    box(2.334, 0.785, s * 0.662, 0.083, 0.15, 0.57, 0.025, red);
    box(2.346, 0.765, 0, 0.033, 0.044, 1.58, 0.012, red);
    box(0, 0.53, s * 0.989, 0.014, 0.65, 0.013, 0.005, black);
    for (const x of [-1.48, 1.48]) {
      box(x < 0 ? -0.26 : 1.06, 0.821, s * 0.99, 0.25, 0.033, 0.024, 0.011, silver);
      for (const [r, d, m] of [
        [0.393, 0.264, rubber],
        [0.272, 0.277, silver],
        [0.221, 0.282, black],
        [0.076, 0.301, silver],
      ] as const) {
        add(g, new T.CylinderGeometry(r, r, d, 36), m, x, 0.394, s * 0.913).rotation.x = Math.PI / 2;
      }
      for (let i = 0; i < 6; i++) {
        const spoke = box(x, 0.394, s * 1.058, 0.024, 0.452, 0.02, 0.009, silver);
        spoke.rotation.z = (Math.PI * i) / 6;
        spoke.userData.offset = spoke.rotation.z;
      }
    }
  }
  for (const [x, z, w, d, c] of [
    [0, 0, 7, 3.5, '#000000'],
    [-4.44, 0.61, 7.1, 1.68, '#d3eaff'],
    [-4.44, -0.61, 7.1, 1.68, '#d3eaff'],
    [2.55, 0, 2.8, 2.3, '#ff3111'],
  ] as const) {
    const dark = x === 0;
    add(
      g,
      new T.PlaneGeometry(w, d),
      new T.MeshBasicMaterial({
        map: gradient(c, dark),
        blending: dark ? T.NormalBlending : T.AdditiveBlending,
        transparent: true,
        opacity: dark ? 0.96 : 0.55,
        depthWrite: false,
      }),
      x,
      0.047,
      z,
    ).rotation.x = -Math.PI / 2;
  }
  return g;
}
export function buildCity() {
  const world = new T.Group();
  let seed = 729031;
  const rng = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const ground = add(
    world,
    new T.PlaneGeometry(1650, 1650),
    new T.ShaderMaterial({ vertexShader: floorV, fragmentShader: floorF }),
    0,
    0,
    0,
  );
  ground.rotation.x = -Math.PI / 2;
  add(
    world,
    new T.SphereGeometry(1070, 48, 30),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: floorV,
      fragmentShader:
        atmosphere +
        `
 varying vec3 wp;
 void main(){vec3 rd=normalize(wp-cameraPosition);gl_FragColor=vec4(dusk(rd),1.);}`,
    }),
    0,
    0,
    0,
  );
  const boxes = new T.BoxGeometry();
  const dims: number[] = [];
  const mat = new T.ShaderMaterial({ vertexShader: blockV, fragmentShader: blockF });
  const towers = new T.InstancedMesh(boxes, mat, 3000);
  let n = 0;
  const b = kit(world, new T.BoxGeometry(), new T.MeshBasicMaterial());
  const tree = kit(world, new T.IcosahedronGeometry(1, 1), new T.MeshLambertMaterial({ flatShading: true }));
  function block(x: number, z: number, w: number, h: number, d: number) {
    const m = new T.Matrix4().makeScale(w, h, d);
    m.setPosition(x, h * 0.5, z);
    towers.setMatrixAt(n++, m);
    dims.push(w, h, d, rng() * 600);
    if (Math.abs(x) < 320 && Math.abs(z) < 320) {
      b.stamp(x + w * 0.1, h + 0.89, z, w * 0.38, 1.78, d * 0.34, '#243747');
      b.stamp(x + w * 0.1, h + 1.8, z, w * 0.37, 0.12, d * 0.335, '#647581');
      if (h > 32) {
        b.stamp(x, h + 4, z, 0.26, 8, 0.26, '#384857');
        b.stamp(x, h + 8, z, 0.39, 0.47, 0.39, '#ff5946');
      }
    }
  }
  for (let i = -10; i <= 11; i++)
    for (let j = -10; j < 10; j++) {
      const x = i * 72,
        z = j * 72 + 36;
      if (i === 0 && j === -1) continue;
      const park = j === 0 && i >= -1 && i <= 2;
      const far = Math.abs(j) > 4 || Math.abs(i) > 5;
      if (!park)
        for (let a1 = -1; a1 <= 1; a1 += 2)
          for (let a2 = -1; a2 <= 1; a2 += 2) {
            let h = 9 + Math.pow(rng(), 2.1) * 76;
            if (j === -1 && i >= -1 && i <= 2) h = 9 + rng() * 17;
            if (j === -2 && i === 0) h = 17 + rng() * 33;
            if (j === -1 && i === 1 && a1 === -1 && a2 === 1) h = 32;
            if (j === 0 && i === 3) h = 8 + rng() * 9;
            block(x + a1 * 12.58, z + a2 * 12.56, 17 + rng() * 7, h, 17 + rng() * 7);
          }
      if (far) continue;
      if (park) {
        b.stamp(x, 0.047, z, 49, 0.09, 49, '#113435');
        for (let l = 0; l < 3; l++) b.stamp(x - 16 + l * 16, 0.12, z, 1.6, 0.05, 49, '#536164');
        for (let l = 0; l < 3; l++) b.stamp(x, 0.11, z - 16 + l * 16, 49, 0.053, 1.6, '#475965');
        for (let h = 0; h < 58; h++) {
          const dx = Math.sin(h * 61.83 + i) * 22,
            dz = Math.cos(h * 5.111) * 20;
          if (Math.abs(dx % 16) < 1.8 || Math.abs(dz % 16) < 1.7 || dz < -12) continue;
          tree.stamp(x + dx, 2.3, z + dz, 1.88, 2.57, 1.92, h % 3 ? '#155454' : '#308474');
          b.stamp(x + dx, 0.64, z + dz, 0.32, 1.27, 0.32, '#40362b');
        }
        for (const z1 of [-9, 9])
          for (let x1 = -21; x1 < 22; x1 += 7) {
            b.stamp(x + x1, 0.65, z + z1, 0.15, 1.3, 0.15, '#172e36');
            b.stamp(x + x1, 1.28, z + z1, 0.42, 0.31, 0.42, '#ffd088');
          }
        if (i !== 0 && i !== 1) {
          block(x, z, 21, 4.4, 19);
        }
      }
      for (let k = 0; k < 4; k++) {
        const phi = (k * Math.PI) / 2,
          c = Math.cos(phi),
          s = Math.sin(phi);
        for (const d of [-18, 0, 18]) {
          const xx = x + c * 28 - s * d,
            zz = z + s * 28 + c * d;
          if (Math.abs(xx) > 0.1 || Math.abs(zz - 8) > 0.1) {
            b.stamp(xx, 2.2, zz, 0.113, 4.4, 0.113, '#406077');
            b.stamp(xx, 4.42, zz, 0.58, 0.16, 0.58, '#ffdf9c');
          }
          if (j === 0 && k === 3 && i >= 0 && i <= 1) continue;
          for (const side of [-1, 1]) {
            const tx = xx - c * 2.3 - s * 4.6 * side,
              tz = zz - s * 2.3 + c * 4.6 * side;
            const h = 1.55 + rng() * 0.94;
            b.stamp(tx, 1, tz, 0.26, 2, 0.26, '#302c2c');
            tree.stamp(tx, 2.6, tz, h * 0.87, h, h * 0.86, rng() > 0.45 ? '#145256' : '#277070');
          }
        }
      }
    }
  towers.count = n;
  boxes.setAttribute('dims', new T.InstancedBufferAttribute(new Float32Array(dims), 4));
  world.add(towers);
  for (const x of [-18, 18]) {
    b.stamp(x, 2.8, -7.8, 0.13, 5.6, 0.13, '#456277');
    b.stamp(x, 5.7, -7.8, 1, 0.19, 0.6, '#ffdf9c');
  }
  for (let i = 0; i < 95; i++) {
    const x = (rng() - 0.5) * 33,
      z = -8.7 - rng() * (5 + Math.abs(x) * 0.2);
    if (Math.abs(x) < 1.4) continue;
    const h = 1.15 + rng() * 0.28,
      c = ['#45577d', '#9c5440', '#527581', '#c9a37a', '#25293a'][i % 5];
    const turn = rng() * 6.28;
    for (const d of [-1, 1]) {
      b.stamp(x + 0.107 * d, 0.39, z + 0.046 * d, 0.155, 0.76, 0.18, '#192339', turn);
      b.stamp(x + 0.24 * d, 1.014, z, 0.126, 0.61, 0.152, c, 0, d * 0.14);
    }
    tree.stamp(x, (h + 0.69) * 0.5, z, 0.294, (h - 0.55) * 0.76, 0.231, c);
    tree.stamp(x, h + 0.19, z, 0.164, 0.202, 0.166, '#bc8c72');
    tree.stamp(x, h + 0.281, z, 0.181, 0.148, 0.18, i % 3 ? '#231d24' : '#46302c');
  }
  b.bake();
  tree.bake();
  arena(world);
  const hero = sedan('#0788fc'),
    other = sedan('#ffab18');
  other.rotation.y = Math.PI;
  other.position.set(-53, 0, 2.4);
  world.add(hero, other);
  const fleet = new T.InstancedMesh(
    new RoundedBoxGeometry(1, 1, 1, 1, 0.12),
    new T.MeshBasicMaterial(),
    4700,
  );
  fleet.frustumCulled = false;
  const m = new T.Object3D();
  const lights = ['#8495a3', '#283848', '#7c94a4', '#475479', '#9a412c', '#796157', '#35435c'].map(tone);
  const head = tone('#f6ffff'),
    tail = tone('#ff441f'),
    roof = tone('#112436');
  let count = 0;
  function vehicle(x: number, z: number, dir: number, i: number) {
    const c = lights[i % lights.length],
      cs = Math.cos(dir),
      sn = Math.sin(dir);
    function piece(dx: number, y: number, dz: number, w: number, h: number, d: number, t: T.Color) {
      m.position.set(x + cs * dx + sn * dz, y, z - sn * dx + cs * dz);
      m.rotation.set(0, dir, 0);
      m.scale.set(w, h, d);
      m.updateMatrix();
      fleet.setMatrixAt(count, m.matrix);
      fleet.setColorAt(count++, t);
    }
    piece(0, 0.609, 0, 4.23, 0.777, 1.91, c);
    piece(0, 0.16, 0, 4.08, 0.27, 1.79, roof);
    piece(0.09, 1.116, 0, 2.58, 0.594, 1.72, roof);
    piece(0.12, 1.43, 0, 1.88, 0.095, 1.65, c);
    for (const k of [-1, 1]) {
      for (const xx of [-1.4, 1.4]) piece(xx, 0.31, k * 0.91, 0.59, 0.62, 0.22, roof);
      piece(-2.066, 0.73, k * 0.623, 0.22, 0.225, 0.48, head);
      piece(2.09, 0.77, k * 0.618, 0.25, 0.29, 0.59, tail);
    }
  }
  world.add(fleet);
  function frame(f: number) {
    hero.position.set(
      f < a('end') ? 156 : carX(f),
      0,
      f < a('end') ? -2.4 : -2.8 - 1.74 * (0.5 - 0.5 * Math.cos(Math.PI * unit((f - a('end')) / 60))),
    );
    if (f >= a('end'))
      for (const wheel of hero.children)
        if ('offset' in wheel.userData) wheel.rotation.z = wheel.userData.offset - carX(f) / 0.393;
    count = 0;
    for (let j = -3; j <= 3; j++)
      for (let i = 0; i < 20; i++) {
        const s = i % 2 ? 1 : -1,
          off = i * 54 + j * 345 + 1200;
        if (j !== 0)
          vehicle(((off - s * f * 0.274) % 556) - 245, 72 * j - s * 2.6, s > 0 ? 0 : Math.PI, i + j + 7);
        const z = ((off + 1200 - s * f * 0.295) % 554) - 277;
        if ((Math.abs(z) > 15 || Math.abs(j) > 2) && !(f >= a('end') && j === 0))
          vehicle(j * 72 - 36 + s * 2.6, z, s > 0 ? -Math.PI / 2 : Math.PI / 2, i + 17);
      }
    const street = f >= a('route') && f < a('fast');
    if (street) {
      const travel = (f - a('route')) / 30;
      for (let i = 0; i < 9; i++) {
        const t = travel - 0.64 * i;
        let x = 48 + i * 6.9 + Math.max(0, 35 - t * 6.7) ** 2 / 125 - Math.max(0, t - 9) * 0.62;
        vehicle(x, -2.4, 0, i + 1);
      }
    }
    if (f < a('end'))
      for (let i = 0; i < 11; i++) {
        const x = ((f * 0.282 + i * 38) % 418) - 175;
        if (Math.abs(x + 53) > 9) vehicle(x, 5.31, Math.PI, i + 12);
      }
    fleet.count = count;
    fleet.instanceMatrix.needsUpdate = true;
    if (fleet.instanceColor) fleet.instanceColor.needsUpdate = true;
  }
  return { world, frame };
}

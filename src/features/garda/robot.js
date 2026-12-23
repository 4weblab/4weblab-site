import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
export function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(geometry, material);
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}
export const surface = (color, metalness = 0, roughness = 0.46) =>
  new T.MeshStandardMaterial({ color, metalness, roughness });
export const block = (p, m, w, h, d, x, y, z, r = 0) =>
  mesh(p, r ? new RoundedBoxGeometry(w, h, d, 3, r) : new T.BoxGeometry(w, h, d), m, x, y, z);
export const disc = (p, m, r, h, x, y, z, n = 48) => mesh(p, new T.CylinderGeometry(r, r, h, n), m, x, y, z);

// Bake rigid subassemblies by material. Animated joints stay separate.
export function bake(root) {
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert(),
    sets = new Map();
  root.traverse((obj) => {
    if (!obj.isMesh) return;
    const g = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry;
    g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, obj.matrixWorld));
    g.deleteAttribute('uv');
    if (!sets.has(obj.material)) sets.set(obj.material, []);
    sets.get(obj.material).push(g);
  });
  root.clear();
  for (const [mat, geos] of sets) mesh(root, mergeGeometries(geos), mat);
}
const white = surface(0xf7f5ee, 0.13, 0.24),
  graphite = surface(0x4c5256, 0.6, 0.35),
  black = surface(0x181b1f, 0.28, 0.3),
  rubber = surface(0x242729, 0.03, 0.87),
  steel = surface(0xbbbab2, 0.8, 0.24),
  bronze = surface(0xc8ae7e, 0.68, 0.29),
  glass = surface(0x061117, 0.4, 0.12),
  led = new T.MeshBasicMaterial({ color: 0xfff9df }),
  board = surface(0x115e53, 0.36),
  blue = surface(0x295576, 0.4, 0.15);
const pi = Math.PI;
function wheel(p, r, x, z, width, spokes, trim) {
  const g = group(p, x, r, z);
  g.rotation.z = x > 0 ? -pi / 2 : pi / 2;
  disc(g, rubber, r * 0.95, width, 0, 0, 0);
  for (let i = 0; i < 32; i++) {
    const a = (pi * i) / 16;
    const lug = block(
      g,
      rubber,
      r * 0.14,
      (r * 0.98 * width) / r,
      r * 0.08,
      Math.sin(a) * r * 0.958,
      0,
      Math.cos(a) * r * 0.958,
    );
    lug.rotation.set(0, a, 0.13, 'YXZ');
  }
  const face = width * 0.51;
  disc(g, black, r * 0.8, 0.022, 0, face, 0);
  disc(g, trim, r * 0.755, 0.022, 0, face + 0.012, 0);
  disc(g, graphite, r * 0.723, 0.022, 0, face + 0.02, 0);
  for (let i = 0; i < spokes; i++) {
    const a = (2 * pi * i) / spokes;
    const spoke = block(
      g,
      black,
      r * 0.24,
      0.046,
      r * 0.57,
      Math.sin(a) * r * 0.426,
      face + 0.042,
      Math.cos(a) * r * 0.426,
    );
    spoke.rotation.set(0, a, 0.16, 'YXZ');
  }
  disc(g, trim, r * 0.226, 0.034, 0, face + 0.057, 0);
  disc(g, black, r * 0.19, 0.038, 0, face + 0.064, 0);
}
// Smooth superelliptical cross sections, flared above the rear axle.
function shell(p, material, rings) {
  const xyz = [],
    idx = [],
    segments = 96;
  const pow = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.55);
  rings.forEach(([y, w, d], k) => {
    for (let i = 0; i < segments; i++) {
      const a = (2 * pi * i) / segments,
        z = d * pow(Math.cos(a)),
        x = w * pow(Math.sin(a));
      const arch = Math.exp(-Math.pow((z - 0.0 + 1.1) / 0.97, 4));
      const amount = T.MathUtils.clamp((1.57 - y) * 1.75, 0, 1);
      xyz.push(x * (1 - 0.23 * arch * amount), y - z * 0.049, z);
      if (k) {
        const j = (k - 1) * segments + i,
          l = (k - 1) * segments + ((i + 1) % segments);
        idx.push(j, l, j + segments, l, l + segments, j + segments);
      }
    }
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  mesh(p, geo, material);
}
function wordmark(p) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 100;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#252a2a';
  ctx.font = 'bold 76px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('A E R I S', 256, 78);
  const m = mesh(
    p,
    new T.PlaneGeometry(0.76, 0.15),
    new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true }),
    0,
    1.534,
    1.43,
  );
  m.rotation.x = -1.36;
}
export function robot(parent, index) {
  const root = group(parent),
    hood = group(root),
    eyes = group(root),
    wheels = group(root),
    deck = group(root),
    core = group(root),
    drive = group(root),
    sensor = group(root);
  const trim = [steel, bronze, steel, bronze][index];
  shell(hood, white, [
    [0.68, 0, 0],
    [0.68, 1.38, 1.99],
    [0.71, 1.46, 2.033],
    [1.16, 1.475, 2.04],
    [1.33, 1.47, 2],
    [1.46, 1.43, 1.9],
    [1.54, 1.37, 1.72],
    [1.59, 1.24, 1.44],
    [1.62, 1.1, 1.12],
    [1.65, 0.84, 0.83],
    [1.68, 0.48, 0.51],
    [1.69, 0, 0],
  ]);
  shell(core, black, [
    [0.34, 0, 0],
    [0.34, 1.27, 1.79],
    [0.42, 1.39, 1.96],
    [0.67, 1.445, 2.02],
    [0.69, 1.39, 1.99],
    [0.69, 0, 0],
  ]);
  for (const side of [-1, 1]) {
    wheel(wheels, 0.734, side * 1.28, -1.06, 0.39, [5, 6, 7, 9][index], trim);
    wheel(wheels, 0.325, side * 0.95, 1.22, 0.25, 5, steel);
    for (let i = 0; i < 4; i++)
      block(hood, graphite, 0.034, 0.14, 0.037, side * 1.455, 0.91, 0.32 + 0.1 * i).rotation.x = 0.32;
    block(hood, black, 0.53, 0.096, 0.06, 0.65 * side, 1.072, -2.015, 0.026);
    block(hood, trim, 0.4, 0.025, 0.02, 0.65 * side, 1.07, -2.048);
  }
  block(eyes, glass, 2.44, 0.36, 0.27, 0, 0.98, 1.935, 0.125);
  for (const side of [-1, 1]) {
    block(eyes, led, 0.46, 0.035, 0.035, 0.846 * side, 0.988, 2.074, 0.016);
    if (index >= 2 || side === 1) {
      const x = index >= 2 ? 0.46 * side : 0;
      for (const [r, m, d] of [
        [0.123, graphite, 2.075],
        [0.104, black, 2.09],
        [0.074, blue, 2.103],
        [0.048, glass, 2.115],
        [0.013, led, 2.124],
      ]) {
        disc(eyes, m, r, 0.025, x, 0.98, d).rotation.x = pi / 2;
      }
    }
  }
  if (index >= 2) {
    const r = index === 3 ? 0.46 : 0.34;
    disc(sensor, graphite, r + 0.076, 0.056, 0, 1.704, -0.57);
    disc(sensor, glass, r, 0.17, 0, 1.81, -0.57);
    disc(sensor, trim, r + 0.004, 0.016, 0, 1.888, -0.57);
    disc(sensor, black, r, 0.035, 0, 1.91, -0.57);
    disc(sensor, graphite, r * 0.94, 0.016, 0, 1.93, -0.57);
  } else {
    block(sensor, trim, 0.8, 0.037, 0.28, 0, 1.708, -0.48, 0.018);
    block(sensor, black, 0.75, 0.044, 0.23, 0, 1.716, -0.48, 0.022);
  }
  // Motor, battery, control board and cooling fins.
  block(drive, graphite, 2.22, 0.19, 2.84, 0, 0.795, -0.04, 0.09);
  for (let i = 0; i < 8; i++) {
    disc(drive, bronze, 0.09, 0.94, i * 0.244 - 0.854, 1, -0.74, 16).rotation.x = pi / 2;
    for (const z of [-1.12, -0.36]) block(drive, black, 0.225, 0.21, 0.08, i * 0.244 - 0.854, 1, z);
  }
  block(drive, board, 1.9, 0.068, 1.05, 0, 0.94, 0.62);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) block(drive, steel, 0.038, 0.16, 0.71, side * (0.52 + i * 0.052), 1.04, 0.64);
    block(core, graphite, 0.27, 0.12, 1.65, side * 0.73, 0.703, 0.48, 0.055);
    disc(core, steel, 0.16, 0.42, side * 1.05, 0.64, -1.06).rotation.z = pi / 2;
  }
  disc(drive, graphite, 0.45, 0.32, 0, 1.1, 0.57);
  disc(drive, steel, 0.33, 0.06, 0, 1.27, 0.57);
  disc(drive, black, 0.18, 0.1, 0, 1.31, 0.57);
  disc(deck, black, 0.98, 0.12, 0, 0.242, 0.14);
  disc(deck, steel, 0.46, 0.14, 0, 0.254, 0.14);
  for (let i = 0; i < 3; i++) {
    const a = group(deck, 0, 0.23, 0.14);
    a.rotation.y = (2 * pi * i) / 3;
    block(a, steel, 0.25, 0.044, 0.62, 0, 0, 1.058, 0.02);
    disc(a, bronze, 0.043, 0.15, 0, 0, 0.89);
  }
  for (const part of [hood, eyes, wheels, core, deck, drive, sensor]) bake(part);
  wordmark(hood);
  const points = [];
  for (const x of [-0.84, 0.84])
    for (const z of [-0.84, 0.84]) {
      points.push(new T.Vector3(x, -1.47, z), new T.Vector3(x, 1.3, z));
    }
  const lines = new T.LineSegments(
    new T.BufferGeometry().setFromPoints(points),
    new T.LineDashedMaterial({ color: 0xf7dfaf, transparent: true, dashSize: 0.072, gapSize: 0.055 }),
  );
  lines.computeLineDistances();
  root.add(lines);
  root.scale.set(0.92 + index * 0.04, 0.93 + index * 0.035, 0.88 + index * 0.056);
  return {
    root,
    explode(t) {
      lines.visible = t > 0.12;
      lines.scale.y = t;
      lines.position.y = 0.48;
      lines.material.opacity = t * 0.7;
      hood.position.y = t * 1.44;
      sensor.position.y = t * 2.13;
      eyes.position.z = t * 0.84;
      eyes.position.y = t * 0.66;
      drive.position.y = t * 0.21;
      core.position.y = -t * 0.89;
      deck.position.y = -t * 1.85;
      wheels.position.y = -t * 0.91;
    },
  };
}

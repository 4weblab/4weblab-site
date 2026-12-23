import * as T from 'three';
import { surface, group, disc, block, mesh, bake } from './robot.js';

export function garden(scene) {
  const island = group(scene),
    land = group(island);
  const chalk = surface(0xf6eed8),
    stone = surface(0xd0bda0),
    wood = surface(0x926443),
    windowMat = surface(0x406462, 0.25),
    leaf = surface(0x376144),
    lime = surface(0x92ac57),
    olive = surface(0x628e4b),
    tyre = surface(0x242b2c);
  const lawn = group(land);
  block(lawn, stone, 11, 0.59, 8, 0, -0.415, 0, 0.15);
  block(lawn, olive, 11, 0.15, 8, 0, -0.13, 0, 0.06);
  for (let i = 0; i < 16; i++)
    block(lawn, i % 2 ? surface(0x82aa59) : surface(0x91b75e), 10.99, 0.065, 0.5, 0, -0.032, i * 0.5 - 3.75);
  for (const s of [-1, 1]) {
    block(lawn, leaf, 0.35, 0.47, 7.88, s * 5.31, 0.2, 0, 0.1);
    block(lawn, leaf, 3.8, 0.47, 0.35, s * 3.35, 0.2, -3.8, 0.1);
  }
  for (let i = 0; i < 9; i++) block(lawn, stone, 1.08, 0.04, 0.32, -3.88, 0.014, -3.42 + i * 0.425, 0.019);
  bake(lawn);
  const villa = group(land, 0.8, 0, -3);
  block(villa, stone, 4.7, 0.26, 2.38, 0, 0.1, 0.16);
  block(villa, windowMat, 4.2, 1.46, 1.82, 0, 0.94, 0);
  block(villa, chalk, 4.64, 0.24, 2.24, 0, 1.74, 0, 0.03);
  block(villa, chalk, 2.4, 0.51, 1.38, 0.67, 2, -0.12);
  for (let i = 0; i < 8; i++) block(villa, wood, 0.065, 1.39, 0.12, i * 0.58 - 2, 0.92, 0.92);
  for (let i = 0; i < 10; i++) block(villa, wood, 0.18, 0.04, 1.13, -1.7 + 0.2 * i, 0.245, 1.32);
  bake(villa);
  const trees = [
    [-2.65, -1.1],
    [3.92, -1.12],
    [1, 0.85],
    [-1.28, 1.08],
    [4.4, 1.4],
    [-4.53, 1.22],
    [-2.55, -3.12],
    [4.54, -2.98],
  ].map(([x, z], i) => {
    const g = group(land, x, 0, z);
    disc(g, wood, 0.085, 1.25, 0, 0.6, 0, 10);
    disc(g, olive, 0.46, 0.045, 0, 0.023, 0, 24);
    if (i % 3 === 0) {
      mesh(g, new T.SphereGeometry(1, 12, 10), leaf, 0, 1.46, 0).scale.set(0.37, 1.33, 0.37);
    } else {
      for (let j = 0; j < 5; j++) {
        const a = j * 1.57;
        const geo = new T.IcosahedronGeometry(j === 4 ? 0.59 : 0.47, 1);
        geo.computeVertexNormals();
        mesh(
          g,
          geo,
          [olive, leaf, lime, olive, lime][j],
          j === 4 ? 0 : 0.36 * Math.cos(a),
          j === 4 ? 1.83 : 1.39,
          j === 4 ? 0 : 0.36 * Math.sin(a),
        );
      }
    }
    bake(g);
    return g;
  });
  const zones = Array.from({ length: 3 }, () => {
    const g = group(land);
    for (let i = 0; i < 19; i++) block(g, chalk, 0.041, 0.018, 0.22, 0, 0.018, i * 0.405 - 3.6);
    bake(g);
    return g;
  });
  const mower = group(land);
  block(mower, tyre, 0.48, 0.12, 0.68, 0, 0.115, 0, 0.05);
  block(mower, chalk, 0.5, 0.18, 0.7, 0, 0.214, 0, 0.084);
  block(mower, windowMat, 0.42, 0.045, 0.055, 0, 0.19, 0.335);
  disc(mower, tyre, 0.081, 0.084, 0, 0.31, -0.1);
  for (const s of [-1, 1]) disc(mower, tyre, 0.148, 0.085, 0.23 * s, 0.145, -0.169, 16).rotation.z = 1.57;
  bake(mower);
  const track = new T.CatmullRomCurve3(
    [
      [-4.45, 3.33],
      [4.46, 3.33],
      [4.73, 2.99],
      [4.42, 2.56],
      [-4.44, 2.56],
      [-4.72, 2.94],
    ].map(([x, z]) => new T.Vector3(x, 0, z)),
    true,
  );
  const trail = mesh(land, new T.TubeGeometry(track, 160, 0.022, 5, true), chalk);
  trail.position.y = 0.02;
  return {
    island,
    update(v) {
      land.rotation.x = Math.atan(v.slope / 100);
      villa.rotation.x = -land.rotation.x;
      // Grow the terrace foundation uphill, keeping the roof level.
      villa.position.y = v.slope * 0.009;
      const foundation = (villa.userData.base ??= block(villa, stone, 4.64, 1, 2.31, 0, -0.5, 0.16));
      foundation.scale.y = 1 + v.slope * 0.025;
      foundation.position.y = -foundation.scale.y / 2;
      trees.forEach((g, i) => {
        g.visible = i < v.trees;
        g.rotation.x = -land.rotation.x;
      });
      zones.forEach((g, i) => {
        g.visible = i < v.zones - 1;
        g.position.x = 11 * ((i + 1) / v.zones - 0.5);
      });
      const size = Math.sqrt(v.area / 5000);
      land.scale.set(0.73 + 0.34 * size, 0.85 + 0.15 * size, 0.76 + 0.31 * size);
      mower.scale.setScalar(1.16 - 0.37 * size);
    },
    tick(t) {
      const u = t % 1,
        dir = track.getTangentAt(u);
      mower.position.copy(track.getPointAt(u));
      mower.rotation.y = Math.atan2(dir.x, dir.z);
    },
  };
}

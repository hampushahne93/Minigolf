// Banorna. x = sidled, z = framåt, h(x,z) = höjd på mattan. Allt i meter.
const { PI, sin, cos, hypot, max, min } = Math;
const bump = t => Math.abs(t) < 1 ? .5 + .5 * cos(PI * t) : 0;
const smooth = (a, b, x) => { const t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const arc = (cx, cz, r, a0, a1, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + r * cos(a), cz + r * sin(a)]; });
// rektangel med avfasade hörn
const rect = (x0, z0, x1, z1, c = .14) => [[x0 + c, z0], [x1 - c, z0], [x1, z0 + c], [x1, z1 - c], [x1 - c, z1], [x0 + c, z1], [x0, z1 - c], [x0, z0 + c]];
const snake = z => 1.25 * sin(2 * PI * z / 7.4) * smooth(-.2, 1.2, z);
const slope = z => (snake(z + .01) - snake(z - .01)) / .02;
const snakePoly = () => { const L = [], R = [], w = .56; for (let z = -.6; z <= 8.3; z += .15) { const s = slope(z), k = hypot(1, s), nx = 1 / k, nz = -s / k; L.push([snake(z) - nx * w, z - nz * w]); R.push([snake(z) + nx * w, z + nz * w]); } return [...R.reverse(), ...L]; };
export const LOOP = { r: .4, z: 3.2, x0: -.2, x1: .2 };
const loopPath = () => { const p = [[-.2, 0, 2.9]]; for (let i = 0; i <= 64; i++) { const a = i / 64 * 2 * PI; p.push([-.2 + .4 * smooth(0, 1, i / 64), LOOP.r * (1 - cos(a)), LOOP.z + LOOP.r * sin(a)]); } p.push([.2, 0, 3.6]); return p; };
const pipe = (x, ex, ez, dx, dz) => { // mjuk kurva från slottsporten ner till greenen
  const a = [x, .6, 5.5], b = [x, .6, 6.1], c = [ex - dx * .9, .02, ez - dz * .9], d = [ex, 0, ez], o = [];
  for (let i = 0; i <= 30; i++) { const t = i / 30, u = 1 - t; o.push([0, 1, 2].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k])); } return o; };

import { NEW } from './holes2.js';
export const HOLES = [
  { name: 'Uppvärmningen', par: 2, cup: [0, 5.7], polys: [rect(-.7, -.6, .7, 6.5)], h: (x, z) => .15 * bump((z - 3) / 1) },
  { name: 'Kröken', par: 2, cup: [3.5, 4.86], polys: [[[-.7, -.6], [.7, -.6], [.7, 4], [4.2, 4], [4.2, 5.6], [.68, 5.6], [-.7, 4.2]]], h: () => 0, posts: [[1.9, 5.25, .13]], way: [[0, 4.7]] },
  { name: 'Väderkvarnen', par: 3, cup: [.3, 6.7], polys: [[[-.7, -.6], [.7, -.6], [.7, 4.2], [1.15, 4.9], [1.15, 7.1], [.85, 7.4], [-.85, 7.4], [-1.15, 7.1], [-1.15, 4.9], [-.7, 4.2]]],
    h: () => 0, blocks: [{ p: [[-.7, 3.2], [-.17, 3.2], [-.17, 4.2], [-.7, 4.2]], top: 3 }, { p: [[.17, 3.2], [.7, 3.2], [.7, 4.2], [.17, 4.2]], top: 3 }],
    mill: { z: 3.02, y: 1.2, len: 1.13, w: .1, n: 4, sp: .85 }, way: [[0, 3], [0, 4.4]] },
  { name: 'Vulkanen', par: 3, cup: [0, 5], polys: [[[-.7, -.6], [.7, -.6], ...arc(0, 5, 1.75, -PI / 2 + .41, 1.5 * PI - .41, 44)]],
    h: (x, z) => { const d = hypot(x, z - 5); return .4 * (1 - smooth(.24, 1.3, d)) - .05 * (1 - smooth(.06, .26, d)); } },
  { name: 'Loopen', par: 3, cup: [.25, 7], polys: [rect(-.7, -.6, .7, 8)], h: () => 0,
    blocks: [{ p: [[-.7, 2.1], [-.32, 2.85], [-.32, 3.32], [-.7, 3.32]], top: .1 }, { p: [[.7, 1.7], [.7, 3.32], [-.08, 3.32], [-.08, 2.85]], top: .1 }],
    segs: [[-.32, 3.32, -.08, 3.32, .1]], rails: [{ pts: loopPath(), hw: .12, z: 2.9, x: -.2, loss: .35, loop: true }], way: [[-.2, 2.8], [.2, 3.7]] },
  { name: 'Hoppet', par: 3, cup: [.3, 6.5], polys: [[[-.7, -.6], [.7, -.6], [.7, 1.2], [1.85, 1.2], [1.85, 7.6], [-1, 7.6], [-1, 4.5], [1.35, 4.5], [1.35, 3], [.7, 3], [-.7, 3]]], open: [6, 7, 9],
    h: (x, z) => x < .7 && z < 3.01 ? .24 * max(0, (z - 1.9) / 1.1) ** 1.6 : 0, segs: [[.7, 1.9, .7, 3, .3]], water: [-1.7, 3, 1.35, 4.5], way: [[0, 3], [0, 4.7]] },
  { name: 'Stockarna', par: 3, cup: [0, 7.2], polys: [rect(-.8, -.6, .8, 8)], h: (x, z) => .1 * smooth(5.2, 6.4, z),
    movers: [{ z: 2.3, a: .4, sp: 1.3, ph: 0, hx: .4, hz: .09 }, { z: 4.3, a: .4, sp: 1.6, ph: 2, hx: .4, hz: .09 }] },
  { name: 'Ormen', par: 3, cup: [snake(7.7), 7.7], polys: [snakePoly()], h: (x, z) => { const s = slope(z), d = (x - snake(z)) / hypot(1, s); return .16 * min(1.3, (d / .56) ** 2) * smooth(.2, 1.2, z) * (1 - smooth(6.6, 7.4, z)); },
    sand: [[snake(6.6) + .2, 6.62, .22]], way: [1.2, 2, 3, 4, 5, 5.8, 6.8].map(z => [snake(z), z]) },
  { name: 'Slottet', par: 3, cup: [.05, 9.4], polys: [[[-.7, -.6], [.7, -.6], [.7, 5.6], [-.7, 5.6]], rect(-1.9, 6.9, 1.9, 10.2, .4)],
    h: (x, z) => z < 6 ? .6 * smooth(2, 4, z) : 0, tall: [[-.75, 5.6, .75, 5.6, 3], [-1.9, 6.9, 1.9, 6.9, 3]],
    rails: [{ pts: pipe(0, 0, 7.05, 0, 1), hw: .11, z: 5.52, x: 0, loss: .3 }, { pts: pipe(-.45, -1.35, 7.05, -.2, 1), hw: .11, z: 5.52, x: -.45, loss: .3 }, { pts: pipe(.45, 1.35, 7.05, .2, 1), hw: .11, z: 5.52, x: .45, loss: .3 }],
    movers: [{ z: 8.2, x: .44, spin: 1.5, hx: .5, hz: .05 }], way: [[0, 5.5], [0, 7.1]] },
];
HOLES.push(...NEW); export const ENVS = ['Parken', 'Skärgården', 'Fjället', 'Öknen', 'Månbasen'];
HOLES.forEach((H, i) => { H.i = i; H.start = [0, 0]; });

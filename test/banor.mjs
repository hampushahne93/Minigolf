import { HOLES } from '../src/holes.js'; import { track, simulate, newBall, left, goal, VMAX, step, shoot, R } from '../src/physics.js';
let fel = 0;
const bara = process.argv[2]; for (const H of HOLES) { if (bara && !bara.split(',').some(b => { const [x, y = x] = b.split('-').map(Number); return H.i + 1 >= x && H.i + 1 <= y; })) continue;
  const T = track(H.i), t0 = Date.now(); let hio = 0, n = 0, wat = 0, out = 0, nan = 0, long = 0;
  for (let i = 0; i < 1500; i++) { const b = simulate(T, newBall(0, 0, T), (Math.random() - .5) * 1.6, .8 + Math.random() * 6.2, Math.random() * 20); n++; if (b.done === 'hole') hio++; if (b.done === 'water') wat++; if (b.done === 'out') out++; if (!isFinite(b.x + b.y + b.z)) nan++; if (b.sec > 20) long++; }
  // enkel spelare: bästa av 150 gissningar med handdarr
  let sum = 0, worst = 0; const G = 16; for (let g = 0; g < G; g++) { let b = newBall(0, 0, T), s = 0, t = g; while (s < 12) { let best = null; for (let k = 0; k < 130; k++) { const a = goal(T, b.x, b.z) + (Math.random() - .5) * (k < 90 ? .7 : 6.28), p = .4 + Math.random() ** 1.3 * 6.5, r = simulate(T, b, a, p, t), v = r.done === 'hole' ? -5 : r.done ? 50 : left(T, r.x, r.z); if (!best || v < best.v) best = { v, a, p }; }
      const r = simulate(T, b, best.a + (Math.random() - .5) * .03, best.p * (1 + (Math.random() - .5) * .06), t); s++; t += r.sec + 1; if (r.done === 'hole') break; if (r.done) s++; else b = { ...r, done: null }; } sum += s; worst = Math.max(worst, s); }
  console.log(`${H.i + 1} ${H.name.padEnd(14)} par ${H.par} hål-i-ett ${(hio / n * 100).toFixed(2)}% vatten ${(wat / n * 100).toFixed(1)}% ute ${(out / n * 100).toFixed(1)}% trög ${long} nan ${nan} snitt ${(sum / G).toFixed(2)} värst ${worst} ${Date.now() - t0}ms`);
  if (nan || worst > 11 || left(T, 0, 0) > 100) { fel++; console.log('   ^^^ FEL', left(T, 0, 0)); }
}
if (fel) { console.log('FEL på', fel, 'banor'); process.exit(1); } console.log('banorna stämmer');

import { HOLES } from './holes.js';
export const R = .03, CUP = .078, G = 9.81, DT = 1 / 480, VMAX = 7, WALL = .09, LAWN = -.2, CUPD = .13;
const { hypot, sqrt, abs, sin, cos, tan, floor } = Math;
const inside = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const segD = (s, x, z) => { const dx = s[2] - s[0], dz = s[3] - s[1], t = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz))); return [s[0] + t * dx, s[1] + t * dz]; };
const C = .2;
export class Track { // färdigräknad bana: väggar i ett rutnät så att det går snabbt
  constructor(H) {
    this.H = H; this.g = H.g || G; this.floor = LAWN - (H.up || 0); this.mu = .85; for (const z of H.zones || []) if (z.t === 'yta') this.mu = z.mu; this.Z = (H.zones || []).filter(z => z.t !== 'yta'); const W = this.walls = [];
    H.polys.forEach((p, k) => p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if (!(k === 0 && H.open?.includes(i)) && !H.openAt?.((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)) W.push([a[0], a[1], b[0], b[1], WALL, 1]); }));
    for (const b of H.blocks || []) b.p.forEach((a, i) => { const c = b.p[(i + 1) % b.p.length]; W.push([a[0], a[1], c[0], c[1], b.top]); });
    for (const s of [...(H.segs || []), ...(H.tall || [])]) W.push(s);
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of H.polys) for (const [x, z] of p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    this.box = [x0, z0, x1, z1]; x0 -= .4; z0 -= .4; this.x0 = x0; this.z0 = z0; this.nx = Math.ceil((x1 + .4 - x0) / C); this.nz = Math.ceil((z1 + .4 - z0) / C); this.cells = [];
    for (let j = 0; j < this.nz; j++) for (let i = 0; i < this.nx; i++) {
      const cx = x0 + (i + .5) * C, cz = z0 + (j + .5) * C, near = W.filter(s => { const q = segD(s, cx, cz); return hypot(q[0] - cx, q[1] - cz) < C * .71 + R + .02; });
      const edge = H.polys.some(p => p.some((a, n) => { const b = p[(n + 1) % p.length], q = segD([a[0], a[1], b[0], b[1]], cx, cz); return hypot(q[0] - cx, q[1] - cz) < C * .71; }));
      this.cells.push({ w: near, e: edge, i: H.polys.some(p => inside(p, cx, cz)) });
    }
    for (const r of H.rails || []) { r.len = [0]; for (let i = 1; i < r.pts.length; i++) { const a = r.pts[i - 1], b = r.pts[i]; r.len.push(r.len[i - 1] + hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])); } r.L = r.len.at(-1); }
  }
  cell(x, z) { const i = floor((x - this.x0) / C), j = floor((z - this.z0) / C); return i < 0 || j < 0 || i >= this.nx || j >= this.nz ? null : this.cells[j * this.nx + i]; }
  on(x, z) { const c = this.cell(x, z); return !!c && (c.e ? this.H.polys.some(p => inside(p, x, z)) : c.i); }
  h(x, z) { return this.H.h(x, z); }
}
export const whirl = (z, t) => { const m = z.m; return [m[0] * sin(m[1] * t), m[2] + m[3] * sin(m[4] * t + 1)]; }; export const tiltAt = (H, t) => H.tilt.a * sin(H.tilt.w * t);
const cache = []; export const track = i => cache[i] ||= new Track(HOLES[i]);
export const railAt = (r, s) => { let i = 1; while (i < r.len.length - 1 && r.len[i] < s) i++; const a = r.pts[i - 1], b = r.pts[i], l = r.len[i] - r.len[i - 1] || 1e-6, t = (s - r.len[i - 1]) / l; return { p: a.map((v, k) => v + (b[k] - v) * t), d: a.map((v, k) => (b[k] - v) / l) }; };
export const newBall = (x, z, T) => ({ x, y: T.h(x, z) + R, z, vx: 0, vy: 0, vz: 0, g: true, rest: true, rail: null, done: null });
export const shoot = (b, ang, pow) => { b.vx = sin(ang) * pow; b.vz = cos(ang) * pow; b.vy = 0; b.rest = false; b.done = null; b.t = 0; b.mt = 0; b.still = 0; b.kl = 0; };
export const moverAt = (m, t) => m.spin ? { x: m.x, z: m.z, a: m.spin * t + (m.ph || 0), vx: 0, w: m.spin } : m.orb ? { x: m.orb[0] + m.orb[2] * cos(m.sp * t + m.ph), z: m.orb[1] + m.orb[2] * sin(m.sp * t + m.ph), a: 0, vx: -m.orb[2] * m.sp * sin(m.sp * t + m.ph), vz: m.orb[2] * m.sp * cos(m.sp * t + m.ph), w: 0 } : m.door ? { x: m.x, z: m.z, a: 0, vx: 0, w: 0, y: .42 * Math.max(0, Math.min(1, (sin(2 * Math.PI * t / m.per + m.ph) - m.thr) * 4 + .5)) } : m.pen ? (() => { const a = m.amp * sin(m.sp * t + m.ph); return { x: m.len * sin(a), z: m.z, a: 0, vx: m.len * cos(a) * m.amp * m.sp * cos(m.sp * t + m.ph), w: 0, y: m.len * (1 - cos(a)) + .012, th: a }; })() : { x: m.a * sin(m.sp * t + m.ph), z: m.z, a: 0, vx: m.a * m.sp * cos(m.sp * t + m.ph), w: 0 };
// ett tidssteg. t = banans klocka (för kvarnen och stockarna). ev(namn, styrka) för ljud.
// hinder som rör sig: hit(nx, nz, djup, studs, hinderfart) anropas för varje träff
function movers(T, b, t, h, hit) { const H = T.H;
  for (const m of H.movers || []) { const q = moverAt(m, t); if (q.y > R * 2) continue; if (m.orb) { const dx = b.x - q.x, dz = b.z - q.z, d = hypot(dx, dz); if (d < R + m.r && b.y < m.r * 2) hit(dx / d, dz / d, R + m.r - d, .6, q.vx, q.vz); continue; } const ca = cos(q.a), sa = sin(q.a), px = b.x - q.x, pz = b.z - q.z, lx = px * ca - pz * sa, lz = px * sa + pz * ca, kx = Math.max(-m.hx, Math.min(m.hx, lx)), kz = Math.max(-m.hz, Math.min(m.hz, lz)); let dx = lx - kx, dz = lz - kz, d = hypot(dx, dz), dd;
    if (d >= R || b.y - h > .5) continue; if (d < 1e-6) { dx = 0; dz = lz >= 0 ? 1 : -1; dd = R + m.hz - abs(lz); d = 1; if (m.door) b.vz += dz * 1.1; } else dd = R - d; dx /= d; dz /= d; const nx = dx * ca + dz * sa, nz = -dx * sa + dz * ca; hit(nx, nz, dd, .55, q.vx + q.w * pz, -q.w * px); }
  const M = H.mill; if (M && abs(b.z - M.z) < R + .025) for (let i = 0; i < M.n; i++) { const a = M.sp * t + i * 2 * Math.PI / M.n; if (cos(a) <= 0) continue; const y = M.y - b.y; if (y / cos(a) > M.len + R) continue; const bx = tan(a) * y, dx = b.x - bx; if (abs(dx) < M.w / cos(a) + R) { const s = b.z < M.z ? -1 : 1; hit(0, s, R + .025 - abs(b.z - M.z), .5); b.vx += Math.max(-1, Math.min(1, M.sp * y)) * .3; break; } }
}
// ligger bollen i vägen för ett hinder? Då väcks den, och nästa steg knuffar undan den
export function poke(T, b, t) { if (!b.rest || b.done || b.rail || !(T.H.movers || T.H.mill)) return false; let deep = 0; movers(T, { ...b }, t, T.h(b.x, b.z), (nx, nz, d) => { deep = Math.max(deep, d); }); if (deep < .002) return false; b.rest = false; b.t = b.mt = b.still = 0; return true; }
// klämd mellan ett hinder och en vägg: ta närmaste fria plats bredvid
function loose(T, b, t) { let best = null; for (let r = .06; r <= .72 && !best; r += .06) for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12, x = b.x + sin(a) * r, z = b.z + cos(a) * r, c = T.cell(x, z); if (!T.on(x, z) || !c || abs(T.h(x, z) - T.h(b.x, b.z)) > .2) continue; if (c.w.some(s => { const q = segD(s, x, z); return hypot(q[0] - x, q[1] - z) < R + .01; }) || (T.H.posts || []).some(p => hypot(p[0] - x, p[1] - z) < p[2] + R + .01)) continue; let near = false; for (const u of [0, .25, .5, .8]) movers(T, { ...b, x, z, y: T.h(x, z) + R }, t + u, T.h(x, z), () => { near = true; }); if (!near && !(T.H.blocks || []).some(q => inside(q.p, x, z))) { best = [x, z]; break; } } if (best) { [b.x, b.z] = best; b.y = T.h(b.x, b.z) + R; } b.vx = b.vz = b.vy = 0; }
export function step(T, b, t, ev) {
  if (b.rest || b.done) return; const H = T.H; b.t += DT;
  if (b.rail) { const k = b.rail, r = k.r, q = railAt(r, k.s); if (r.cv) k.v = r.cv; else k.v -= T.g * (5 / 7) * q.d[1] * DT + Math.sign(k.v) * .25 * DT; if (r.min && k.v < r.min) k.v = r.min; if (!r.cv && !r.min && abs(k.v) < .06 && abs(q.d[1]) < .12) k.v = -.35; k.s += k.v * DT; const n = railAt(r, Math.max(0, Math.min(r.L, k.s)));
    [b.x, b.y, b.z] = n.p; b.y += R; b.vx = n.d[0] * k.v; b.vy = n.d[1] * k.v; b.vz = n.d[2] * k.v; // y i rälsen räknas från mattan
    if (k.s >= r.L && r.cannon) { const v = r.cannon[0] + r.cannon[1] * k.v0; b.vx = n.d[0] * v; b.vy = n.d[1] * v; b.vz = n.d[2] * v; b.rail = null; b.g = false; ev?.('kanon', 1); }
    else if (k.s >= r.L) { const v = (r.keep ? k.v0 * r.keep : k.v * (1 - r.loss)), l = hypot(n.d[0], n.d[2]) || 1; b.vx = n.d[0] / l * v; b.vz = n.d[2] / l * v; b.vy = 0; b.rail = null; b.g = true; b.z += .02; }
    else if (k.s <= 0) { b.vy = 0; b.rail = null; b.g = true; b.z -= .03; b.vz = -abs(k.v) * .8; b.vx = 0; } return; }
  const [cx, cz] = H.cup, ox = b.x, oz = b.z, dc = hypot(b.x - cx, b.z - cz), on = T.on(b.x, b.z);
  b.vy -= 0; const g = T.g, h = on ? T.h(b.x, b.z) : T.floor; let ground = false;
  if (dc < CUP && b.y < h + R * 3) { // över koppen: kanten är en riktig kant, så bollen kan läppa ut
    b.vy -= g * DT; b.g = false; const f = dc > 1e-6 ? 1 / dc : 0, ux = (b.x - cx) * f, uz = (b.z - cz) * f;
    if (b.y < h) { const m = CUP - R; if (dc > m) { b.x = cx + ux * m; b.z = cz + uz * m; const vn = b.vx * ux + b.vz * uz; if (vn > 0) { b.vx -= 1.35 * vn * ux; b.vz -= 1.35 * vn * uz; if (!b.clk) ev?.('kopp', vn); b.clk = 1; } } if (b.y < h - CUPD + R) { b.y = h - CUPD + R; b.done = 'hole'; b.rest = true; b.vx = b.vy = b.vz = 0; ev?.('hal', 1); return; } }
    else { const ex = -ux * (CUP - dc), ez = -uz * (CUP - dc), ey = b.y - h, d = hypot(ex, ey, ez); if (d < R && d > 1e-6) { const nx = ex / d, ny = ey / d, nz = ez / d, vn = b.vx * nx + b.vy * ny + b.vz * nz; b.x += nx * (R - d); b.y += ny * (R - d); b.z += nz * (R - d); if (vn < 0) { b.vx -= 1.25 * vn * nx; b.vy -= 1.25 * vn * ny; b.vz -= 1.25 * vn * nz; } } }
  } else {
    const gap = b.y - R - h;
    if (gap <= 0 || (b.g && gap < .006)) {
      if (!on) { if (gap <= 0 || b.y < 0) { b.done = (H.pools || (H.water ? [H.water] : [])).some(w => b.x > w[0] - .05 && b.x < w[2] + .05 && b.z > w[1] - .05 && b.z < w[3] + .05) ? 'water' : 'out'; b.rest = true; ev?.(b.done, 1); return; } }
      else if (gap < -.022 && H.i > 8) { const e = .03; let nx = -(T.h(b.x + e, b.z) - T.h(b.x - e, b.z)), nz = -(T.h(b.x, b.z + e) - T.h(b.x, b.z - e)); if (!T.on(b.x - Math.sign(b.vx) * .03, b.z - Math.sign(b.vz) * .03)) { nx = -b.vx; nz = -b.vz; } const l = hypot(nx, nz) || 1; nx /= l; nz /= l; const vn = b.vx * nx + b.vz * nz; if (vn < 0) { b.vx -= 1.5 * vn * nx; b.vz -= 1.5 * vn * nz; } b.x = b.px + nx * .002; b.z = b.pz + nz * .002; b.vy -= g * DT; b.y += b.vy * DT; if (T.on(b.x, b.z) && b.y - R < T.h(b.x, b.z)) { b.y = T.h(b.x, b.z) + R; b.vy = Math.max(0, b.vy); } b.nw = (b.nw || 0) + 1; if (b.nw > 2000) { b.rest = true; b.nw = 0; } return; }
      else {
        const e = .004; let nx = -(T.h(b.x + e, b.z) - T.h(b.x - e, b.z)) / (2 * e), nz = -(T.h(b.x, b.z + e) - T.h(b.x, b.z - e)) / (2 * e); if (hypot(nx, nz) > 3) nx = nz = 0; const l = 1 / sqrt(nx * nx + nz * nz + 1), ny = l; nx *= l; nz *= l;
        const vn = b.vx * nx + b.vy * ny + b.vz * nz, air = !b.g; b.y = h + R;
        const k = air && vn < -.35 ? 1.38 : 1; if (k > 1) ev?.('duns', -vn); b.vx -= k * vn * nx; b.vy -= k * vn * ny; b.vz -= k * vn * nz; b.g = k === 1; ground = b.g;
        if (ground) {
          const gt = g * 5 / 7, ax = gt * ny * nx, az = gt * ny * nz, ay = -gt * (1 - ny * ny); let sp = hypot(b.vx, b.vy, b.vz), mu = T.mu, fx = ax, fz = az, bx = 0, bz = 0;
          for (const z of T.Z) { if (z.t === 'virvel') { const [cx, cz] = whirl(z, t), dx = b.x - cx, dz = b.z - cz, d = hypot(dx, dz); if (d < z.r) { const q = Math.min(1, (1 - d / z.r) * 2.2), i = 1 / Math.max(d, .08); fx += q * (-dz * i * z.k - dx * i * z.pull); fz += q * (dx * i * z.k - dz * i * z.pull); } continue; }
            const c = z.c, r = z.r, dx = c ? b.x - c[0] : 0, dz = c ? b.z - c[1] : 0, d = c ? hypot(dx, dz) : 0; if (c ? d > c[2] : b.x < r[0] || b.x > r[2] || b.z < r[1] || b.z > r[3]) continue;
            if (z.t === 'sand') mu = z.mu; else if (z.t === 'fart') { fx += z.a[0]; fz += z.a[1]; if (!b.fz) ev?.('fart', 1); b.fz = 30; } else if (z.t === 'band') { bx = z.v[0]; bz = z.v[1]; mu = 3.2; } else if (z.t === 'skiva') { const q = Math.max(0, Math.min(1, (9 - b.t) / 2)); bx = -dz * z.w * q; bz = dx * z.w * q; mu = 1.5; } else if (z.t === 'brunn') { const q = z.k * (1 - d / c[2]) ** .5 / Math.max(d, .05); fx -= dx * q; fz -= dz * q; } else if (z.t === 'vatten') { b.done = 'water'; b.rest = true; ev?.('water', 1); return; } else if (z.t === 'hopp') { if (d < c[2] - .02) { b.vy = z.vy; b.y += .008; b.g = false; ev?.('hopp', 1); b.x += b.vx * DT; b.z += b.vz * DT; return; } } else if (z.t === 'port') { const a = z.da, ca = cos(a), sa = sin(a), vx = b.vx, vz = b.vz, l = hypot(vx, vz) || 1, k = Math.max(l, 1) / l; b.vx = (vx * ca + vz * sa) * k; b.vz = (-vx * sa + vz * ca) * k; b.x = z.to[0]; b.z = z.to[1]; b.y = T.h(b.x, b.z) + R; ev?.('port', 1); return; } }
          if (b.fz) b.fz--; if (H.tilt) fx += gt * sin(tiltAt(H, t)); for (const s of H.sand || []) if (hypot(b.x - s[0], b.z - s[1]) < s[2]) mu = 5;
          const ga = H.tilt ? 0 : hypot(fx, fz);
          if (sp < .035 && ga < mu * 1.05 && !bx && !bz) { b.vx = b.vy = b.vz = 0; if ((b.still += DT) > .15) { b.rest = true; return; } }
          else { b.still = 0; b.vx += fx * DT; b.vy += ay * DT; b.vz += fz * DT; sp = hypot(b.vx - bx, b.vy, b.vz - bz); const f = Math.max(0, 1 - (mu + .06 * sp) * DT / Math.max(sp, 1e-6)); b.vx = bx + (b.vx - bx) * f; b.vy *= f; b.vz = bz + (b.vz - bz) * f; }
          if (b.t > (b.mt || 0) + 1 || b.t < b.mt) { if (b.mt && hypot(b.x - b.mx, b.z - b.mz) < .012 && b.t > b.mt) { b.vx = b.vy = b.vz = 0; b.rest = true; return; } b.mt = b.t; b.mx = b.x; b.mz = b.z; }
          if (b.t > 25) { b.vx = b.vy = b.vz = 0; b.rest = true; return; }
        }
      }
    } else b.g = false;
    if (!ground) b.vy -= g * DT;
  }
  b.px = b.x; b.pz = b.z; b.x += b.vx * DT; b.y += b.vy * DT; b.z += b.vz * DT;
  for (const r of H.rails || []) if (abs(b.x - r.x) < r.hw && b.z >= r.z && oz < r.z && b.vz > 0) { b.rail = { r, s: .001, v: b.vz, v0: b.vz }; ev?.('rals', b.vz); return; }
  const hit = (nx, nz, d, e, wx = 0, wz = 0) => { b.x += nx * d; b.z += nz * d; const vn = (b.vx - wx) * nx + (b.vz - wz) * nz; if (vn < 0) { b.vx -= (1 + e) * vn * nx; b.vz -= (1 + e) * vn * nz; b.still = 0; if (vn < -.08) ev?.('vagg', -vn); } };
  const c = T.cell(b.x, b.z);
  if (c) for (const s of c.w) { const q = segD(s, b.x, b.z), dx = b.x - q[0], dz = b.z - q[1], d = hypot(dx, dz); if (d < R && b.y - R < (T.on(q[0], q[1]) || s[5] || s[4] < 1 ? H.h(q[0], q[1]) : 0) + s[4]) { if (d < 1e-7) { b.x = ox; b.z = oz; b.vx *= -.5; b.vz *= -.5; } else { b.wl = .06; hit(dx / d, dz / d, R - d, .74); } } }
  for (const p of H.posts || []) { const dx = b.x - p[0], dz = b.z - p[1], d = hypot(dx, dz); if (d < R + p[2]) { b.wl = .06; hit(dx / d, dz / d, R + p[2] - d, .7); if (p[3]) { b.vx += dx / d * p[3]; b.vz += dz / d * p[3]; ev?.('studs', 1); } } }
  if (H.movers || H.mill) { b.wl = Math.max(0, (b.wl || 0) - DT); movers(T, b, t, h, (...a) => { b.ml = 1; hit(...a); }); if (b.ml && b.wl > 0) b.kl = (b.kl || 0) + DT; else b.kl = Math.max(0, (b.kl || 0) - DT * .5); b.ml = 0; if (b.kl > .5) { b.kl = 0; loose(T, b, t); } }
}
// krock mellan två lika tunga bollar: ändrar a och ger tillbaka knuffen som b ska få (eller null om de är på väg isär)
export function clash(a, b, e = .95) { let nx = b.x - a.x, ny = b.y - a.y, nz = b.z - a.z; if (abs(ny) < R) ny = 0; const l = hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; const v = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny + (a.vz - b.vz) * nz; if (v <= .02) return null; const j = (1 + e) / 2 * v; a.vx -= j * nx; a.vy -= j * ny; a.vz -= j * nz; a.x = b.x - nx * R * 2.002; a.z = b.z - nz * R * 2.002; if (ny) a.y = b.y - ny * R * 2.002; a.still = 0; return { x: j * nx, y: j * ny, z: j * nz, v }; }
// räknar ut hela slaget direkt (datorspelarna och testerna)
export function simulate(T, b0, ang, pow, t0) { const b = { ...b0, rail: null }; shoot(b, ang, pow); let t = t0, n = 0; while (!b.rest && n++ < 480 * 26) { step(T, b, t); t += DT; } b.sec = n * DT; return b; }
// väg kvar till hålet: räknas ut en gång per bana som ett avståndsfält runt väggar, genom rör och maskhål
const Q = .07;
export function field(T) {
  if (T.F) return T.F; const [x0, z0, x1, z1] = T.box, H = T.H, nx = Math.ceil((x1 - x0) / Q) + 1, nz = Math.ceil((z1 - z0) / Q) + 1, N = nx * nz, D = new Float64Array(N).fill(1e9), ok = new Uint8Array(N), hh = new Float32Array(N), id = (x, z) => Math.max(0, Math.min(nz - 1, Math.round((z - z0) / Q))) * nx + Math.max(0, Math.min(nx - 1, Math.round((x - x0) / Q)));
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = x0 + i * Q, z = z0 + j * Q, k = j * nx + i, c = T.cell(x, z); hh[k] = T.on(x, z) ? H.h(x, z) : -9; let g = hh[k] > -9; if (!g && (H.water ? x < 1.35 && z > 2.9 && z < 4.6 : H.gaps) && x > x0 && x < x1) { g = true; ok[k] = 2; } if (g) for (const s of c?.w || []) { const q = segD(s, x, z); if (hypot(q[0] - x, q[1] - z) < Q * .72) { g = false; break; } } if (g) for (const p of H.posts || []) if (hypot(p[0] - x, p[1] - z) < p[2] + .02) g = false; if (g) for (const z2 of H.zones || []) if (z2.t === 'vatten' && hypot(z2.c[0] - x, z2.c[1] - z) < z2.c[2] + .04) g = false; for (const b of H.blocks || []) if (g && inside(b.p, x, z)) g = false; if (!g) ok[k] = 0; else if (!ok[k]) ok[k] = 1; }
  const link = {}; const add = (a, b, c) => (link[b] ||= []).push([a, c]); for (const r of H.rails || []) { const e = r.pts.at(-1); let ex = e[0], ez = e[2]; if (r.cannon) [ex, ez] = [0, 6]; for (const dx of [-.07, 0, .07]) for (const dz of [0, .07, .14, .21]) for (const ez2 of [0, .1, .2]) add(id(r.x + dx, r.z - dz), id(ex, ez + ez2), 1.5); } for (const z of H.zones || []) if (z.t === 'port') add(id(z.c[0], z.c[1]), id(...z.to), .3);
  const heap = [[0, id(...H.cup)]]; D[heap[0][1]] = 0; const push = (d, k) => { let i = heap.push([d, k]) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= d) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } }, pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= heap[i][0]) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return t; };
  while (heap.length) { const [d, k] = pop(); if (d > D[k]) continue; const i = k % nx, j = k / nx | 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const u = i + a, v = j + b; if ((!a && !b) || u < 0 || v < 0 || u >= nx || v >= nz) continue; const n = v * nx + u; if (!ok[n] || (a && b && (!ok[j * nx + u] || !ok[v * nx + i]))) continue; if (H.i > 8 && ok[n] === 1 && ok[k] === 1 && hh[k] - hh[n] > .1) continue; const e = d + Q * hypot(a, b) * (ok[n] === 2 ? 1.4 : 1); if (e < D[n] - 1e-6) { D[n] = e; push(e, n); } } for (const [n, c] of link[k] || []) if (d + c < D[n]) { D[n] = d + c; push(d + c, n); } }
  return T.F = { D, at(x, z) { const i = Math.round((x - x0) / Q), j = Math.round((z - z0) / Q); let m = 1e9; for (let r = 0; r < 4 && m > 1e8; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { const u = i + a, v = j + b; if (u >= 0 && v >= 0 && u < nx && v < nz) m = Math.min(m, D[v * nx + u] + r * Q); } return m; }, next(x, z) { let i = Math.round((x - x0) / Q), j = Math.round((z - z0) / Q), l = 0, gx = x, gz = z; for (let n = 0; n < 60; n++) { let b = null, m = D[j * nx + i] ?? 1e9; for (let a = -2; a < 3; a++) for (let c = -2; c < 3; c++) { const u = i + a, v = j + c; if (u >= 0 && v >= 0 && u < nx && v < nz && D[v * nx + u] < m) { m = D[v * nx + u]; b = [u, v]; } } if (!b) break; const X = x0 + b[0] * Q, Z = z0 + b[1] * Q; if (hypot(b[0] - i, b[1] - j) > 3) break; const dx = X - x, dz = Z - z, L = hypot(dx, dz); let see = true; for (let s = .1; s < L; s += .1) if (!ok[id(x + dx * s / L, z + dz * s / L)] && s > .15) { see = false; break; } if (!see) break; [i, j] = b; gx = X; gz = Z; l = L; } return [gx, gz, l]; } };
}
export const left = (T, x, z) => field(T).at(x, z);
export function goal(T, x, z) { const [a, b, l] = field(T).next(x, z), c = T.H.cup; return l > .12 ? Math.atan2(a - x, b - z) : Math.atan2(c[0] - x, c[1] - z); }

import { HOLES } from './holes.js';
export const R = .03, CUP = .078, G = 9.81, DT = 1 / 480, VMAX = 7, WALL = .09, LAWN = -.2, CUPD = .13;
const { hypot, sqrt, abs, sin, cos, tan, floor } = Math;
const inside = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const segD = (s, x, z) => { const dx = s[2] - s[0], dz = s[3] - s[1], t = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz))); return [s[0] + t * dx, s[1] + t * dz]; };
const C = .2;
export class Track { // färdigräknad bana: väggar i ett rutnät så att det går snabbt
  constructor(H) {
    this.H = H; const W = this.walls = [];
    H.polys.forEach((p, k) => p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if (!(k === 0 && H.open?.includes(i))) W.push([a[0], a[1], b[0], b[1], WALL, 1]); }));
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
const cache = []; export const track = i => cache[i] ||= new Track(HOLES[i]);
export const railAt = (r, s) => { let i = 1; while (i < r.len.length - 1 && r.len[i] < s) i++; const a = r.pts[i - 1], b = r.pts[i], l = r.len[i] - r.len[i - 1] || 1e-6, t = (s - r.len[i - 1]) / l; return { p: a.map((v, k) => v + (b[k] - v) * t), d: a.map((v, k) => (b[k] - v) / l) }; };
export const newBall = (x, z, T) => ({ x, y: T.h(x, z) + R, z, vx: 0, vy: 0, vz: 0, g: true, rest: true, rail: null, done: null });
export const shoot = (b, ang, pow) => { b.vx = sin(ang) * pow; b.vz = cos(ang) * pow; b.vy = 0; b.rest = false; b.done = null; b.t = 0; b.mt = 0; b.still = 0; };
export const moverAt = (m, t) => m.spin ? { x: m.x, z: m.z, a: m.spin * t, vx: 0, w: m.spin } : { x: m.a * sin(m.sp * t + m.ph), z: m.z, a: 0, vx: m.a * m.sp * cos(m.sp * t + m.ph), w: 0 };
// ett tidssteg. t = banans klocka (för kvarnen och stockarna). ev(namn, styrka) för ljud.
export function step(T, b, t, ev) {
  if (b.rest || b.done) return; const H = T.H; b.t += DT;
  if (b.rail) { const k = b.rail, r = k.r, q = railAt(r, k.s); k.v -= G * (5 / 7) * q.d[1] * DT + Math.sign(k.v) * .25 * DT; if (abs(k.v) < .06 && abs(q.d[1]) < .12) k.v = -.35; k.s += k.v * DT; const n = railAt(r, Math.max(0, Math.min(r.L, k.s)));
    [b.x, b.y, b.z] = n.p; b.y += R; b.vx = n.d[0] * k.v; b.vy = n.d[1] * k.v; b.vz = n.d[2] * k.v; // y i rälsen räknas från mattan
    if (k.s >= r.L) { const v = k.v * (1 - r.loss), l = hypot(n.d[0], n.d[2]) || 1; b.vx = n.d[0] / l * v; b.vz = n.d[2] / l * v; b.vy = 0; b.rail = null; b.g = true; b.z += .02; }
    else if (k.s <= 0) { b.vy = 0; b.rail = null; b.g = true; b.z -= .03; b.vz = -abs(k.v) * .8; b.vx = 0; } return; }
  const [cx, cz] = H.cup, ox = b.x, oz = b.z, dc = hypot(b.x - cx, b.z - cz), on = T.on(b.x, b.z);
  b.vy -= 0; const h = on ? T.h(b.x, b.z) : LAWN; let ground = false;
  if (dc < CUP && b.y < h + R * 3) { // över koppen: kanten är en riktig kant, så bollen kan läppa ut
    b.vy -= G * DT; b.g = false; const f = dc > 1e-6 ? 1 / dc : 0, ux = (b.x - cx) * f, uz = (b.z - cz) * f;
    if (b.y < h) { const m = CUP - R; if (dc > m) { b.x = cx + ux * m; b.z = cz + uz * m; const vn = b.vx * ux + b.vz * uz; if (vn > 0) { b.vx -= 1.35 * vn * ux; b.vz -= 1.35 * vn * uz; if (!b.clk) ev?.('kopp', vn); b.clk = 1; } } if (b.y < h - CUPD + R) { b.y = h - CUPD + R; b.done = 'hole'; b.rest = true; b.vx = b.vy = b.vz = 0; ev?.('hal', 1); return; } }
    else { const ex = -ux * (CUP - dc), ez = -uz * (CUP - dc), ey = b.y - h, d = hypot(ex, ey, ez); if (d < R && d > 1e-6) { const nx = ex / d, ny = ey / d, nz = ez / d, vn = b.vx * nx + b.vy * ny + b.vz * nz; b.x += nx * (R - d); b.y += ny * (R - d); b.z += nz * (R - d); if (vn < 0) { b.vx -= 1.25 * vn * nx; b.vy -= 1.25 * vn * ny; b.vz -= 1.25 * vn * nz; } } }
  } else {
    const gap = b.y - R - h;
    if (gap <= 0 || (b.g && gap < .006)) {
      if (!on) { if (gap <= 0 || b.y < 0) { const w = H.water; b.done = w && b.x > w[0] - .05 && b.x < w[2] + .05 && b.z > w[1] - .05 && b.z < w[3] + .05 ? 'water' : 'out'; b.rest = true; ev?.(b.done, 1); return; } }
      else {
        const e = .004; let nx = -(T.h(b.x + e, b.z) - T.h(b.x - e, b.z)) / (2 * e), nz = -(T.h(b.x, b.z + e) - T.h(b.x, b.z - e)) / (2 * e); if (hypot(nx, nz) > 3) nx = nz = 0; const l = 1 / sqrt(nx * nx + nz * nz + 1), ny = l; nx *= l; nz *= l;
        const vn = b.vx * nx + b.vy * ny + b.vz * nz, air = !b.g; b.y = h + R;
        const k = air && vn < -.35 ? 1.38 : 1; if (k > 1) ev?.('duns', -vn); b.vx -= k * vn * nx; b.vy -= k * vn * ny; b.vz -= k * vn * nz; b.g = k === 1; ground = b.g;
        if (ground) {
          const gt = G * 5 / 7, ax = gt * ny * nx, az = gt * ny * nz, ay = -gt * (1 - ny * ny); let sp = hypot(b.vx, b.vy, b.vz), mu = .85; for (const s of H.sand || []) if (hypot(b.x - s[0], b.z - s[1]) < s[2]) mu = 5;
          const ga = gt * sqrt(1 - ny * ny);
          if (sp < .035 && ga < mu * 1.05) { b.vx = b.vy = b.vz = 0; if ((b.still += DT) > .15) { b.rest = true; return; } }
          else { b.still = 0; b.vx += ax * DT; b.vy += ay * DT; b.vz += az * DT; const f = Math.max(0, 1 - (mu + .06 * sp) * DT / Math.max(sp, 1e-6)); b.vx *= f; b.vy *= f; b.vz *= f; }
          if (b.t > (b.mt || 0) + 1 || b.t < b.mt) { if (b.mt && hypot(b.x - b.mx, b.z - b.mz) < .012 && b.t > b.mt) { b.vx = b.vy = b.vz = 0; b.rest = true; return; } b.mt = b.t; b.mx = b.x; b.mz = b.z; }
          if (b.t > 25) { b.vx = b.vy = b.vz = 0; b.rest = true; return; }
        }
      }
    } else b.g = false;
    if (!ground) b.vy -= G * DT;
  }
  b.x += b.vx * DT; b.y += b.vy * DT; b.z += b.vz * DT;
  for (const r of H.rails || []) if (abs(b.x - r.x) < r.hw && b.z >= r.z && oz < r.z && b.vz > 0) { b.rail = { r, s: .001, v: b.vz }; ev?.('rals', b.vz); return; }
  const hit = (nx, nz, d, e, wx = 0, wz = 0) => { b.x += nx * d; b.z += nz * d; const vn = (b.vx - wx) * nx + (b.vz - wz) * nz; if (vn < 0) { b.vx -= (1 + e) * vn * nx; b.vz -= (1 + e) * vn * nz; b.still = 0; if (vn < -.08) ev?.('vagg', -vn); } };
  const c = T.cell(b.x, b.z);
  if (c) for (const s of c.w) { const q = segD(s, b.x, b.z), dx = b.x - q[0], dz = b.z - q[1], d = hypot(dx, dz); if (d < R && b.y - R < (T.on(q[0], q[1]) || s[5] || s[4] < 1 ? H.h(q[0], q[1]) : 0) + s[4]) { if (d < 1e-7) { b.x = ox; b.z = oz; b.vx *= -.5; b.vz *= -.5; } else hit(dx / d, dz / d, R - d, .74); } }
  for (const p of H.posts || []) { const dx = b.x - p[0], dz = b.z - p[1], d = hypot(dx, dz); if (d < R + p[2]) hit(dx / d, dz / d, R + p[2] - d, .7); }
  for (const m of H.movers || []) { const q = moverAt(m, t), ca = cos(q.a), sa = sin(q.a), px = b.x - q.x, pz = b.z - q.z, lx = px * ca - pz * sa, lz = px * sa + pz * ca, kx = Math.max(-m.hx, Math.min(m.hx, lx)), kz = Math.max(-m.hz, Math.min(m.hz, lz)); let dx = lx - kx, dz = lz - kz, d = hypot(dx, dz), dd;
    if (d >= R || b.y > .5) continue; if (d < 1e-6) { dx = 0; dz = lz >= 0 ? 1 : -1; dd = R + m.hz - abs(lz); d = 1; } else dd = R - d; dx /= d; dz /= d; const nx = dx * ca + dz * sa, nz = -dx * sa + dz * ca; hit(nx, nz, dd, .55, q.vx + q.w * pz, -q.w * px); }
  const M = H.mill; if (M && abs(b.z - M.z) < R + .025) for (let i = 0; i < M.n; i++) { const a = M.sp * t + i * 2 * Math.PI / M.n; if (cos(a) <= 0) continue; const y = M.y - b.y; if (y / cos(a) > M.len + R) continue; const bx = tan(a) * y, dx = b.x - bx; if (abs(dx) < M.w / cos(a) + R) { const s = b.z < M.z ? -1 : 1; hit(0, s, R + .025 - abs(b.z - M.z), .5); b.vx += Math.max(-1, Math.min(1, M.sp * y)) * .3; break; } }
}
// räknar ut hela slaget direkt (datorspelarna och testerna)
export function simulate(T, b0, ang, pow, t0) { const b = { ...b0, rail: null }; shoot(b, ang, pow); let t = t0, n = 0; while (!b.rest && n++ < 480 * 26) { step(T, b, t); t += DT; } b.sec = n * DT; return b; }
// ungefärlig väg kvar till hålet, via banans riktpunkter
export function left(T, x, z) { const H = T.H, w = (H.way || []).filter(p => p[1] > z + .05 && !(H.i === 1 && x > .7)); let d = 0, px = x, pz = z; for (const p of [...w, H.cup]) { d += hypot(p[0] - px, p[1] - pz); px = p[0]; pz = p[1]; } return d; }

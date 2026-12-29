// Ett spelrum. Körs på servern när man spelar online och direkt i webbläsaren när man spelar själv.
export const COLORS = ['#f4f1e8', '#ff6a2b', '#ffd23a', '#e8407f', '#3d8bff', '#8a5cf0', '#27c2b0', '#e2352b'];
export const MAXP = 8, MAXS = 10; const BOTN = ['Birger', 'Gunilla', 'Kjell', 'Siv', 'Roffe', 'Berit', 'Lasse'];
import { HOLES, ENVS } from './holes.js';
export const PARS = HOLES.map(h => h.par);
const id = () => Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
export class Room {
  constructor(code, empty) { this.code = code; this.empty = empty; this.pl = []; this.phase = 'lobby'; this.hole = 0; this.env = 0; this.host = null; this.deadline = 0; this.round = 0; this.timers = {}; this.banor = []; this.bv = 0; this.en = ''; }
  get n() { return this.env === 5 ? this.banor.length : 9; }
  setBanor(L) { this.banor = L; this.bv++; this.send(this.bpub()); } bpub() { return { t: 'banor', L: this.banor }; }
  send(m, but) { const s = JSON.stringify(m); for (const p of this.pl) if (p.ws && p !== but) p.ws.send(s); }
  pub() { return { t: 'state', code: this.code, phase: this.phase, env: this.env, b: this.env === 5 ? this.en : '', n: this.n, hole: this.hole, round: this.round, host: this.host, now: Date.now(), deadline: this.deadline, pl: this.pl.map(p => ({ id: p.id, name: p.name, color: p.color, bot: p.bot || 0, on: !!(p.ws || p.bot), sc: p.sc, s: p.s, done: p.done, holed: p.holed })) }; }
  sync() { this.send(this.pub()); }
  after(k, ms, f) { clearTimeout(this.timers[k]); if (f) { this.timers[k] = setTimeout(f, ms); this.timers[k].unref?.(); } }
  free(c) { return COLORS.includes(c) && !this.pl.some(p => p.color === c) ? c : COLORS.find(c => !this.pl.some(p => p.color === c)) || COLORS[0]; }
  make(o) { return { id: id().slice(0, 6), token: id() + id(), sc: Array(this.n).fill(null), s: 0, done: false, holed: false, ...o }; }
  join(ws, who) {
    let p = who.token && this.pl.find(p => p.token === who.token && !p.bot); this.after('empty');
    if (p) { if (p.ws && p.ws !== ws) { const o = p.ws; p.ws = null; o.room = null; o.close?.(); } p.name = who.name; }
    else { if (this.pl.length >= MAXP) { const g = this.pl.findIndex(q => !q.ws); if (g < 0) return null; this.pl.splice(g, 1); } p = this.make({ name: who.name }); p.color = this.free(who.color); this.pl.push(p); if (this.phase === 'play') { p.late = this.hole; } }
    p.ws = ws; ws.room = this; ws.player = p; if (!this.pl.some(q => q.id === this.host && q.ws)) this.host = p.id;
    ws.send(JSON.stringify({ t: 'joined', id: p.id, token: p.token, code: this.code })); if (this.env === 5) ws.send(JSON.stringify(this.bpub())); if (p.pos) ws.send(JSON.stringify({ t: 'back', pos: p.pos })); this.sync(); if (this.phase === 'play') for (const q of this.pl) if (q !== p && q.pos) ws.send(JSON.stringify({ t: 'p', id: q.id, h: q.pos.h, x: q.pos.x, y: q.pos.y || 0, z: q.pos.z, r: 1 })); return p;
  }
  leave(p, gone) { p.ws = null; if (gone || this.phase === 'lobby') this.pl = this.pl.filter(q => q !== p); const l = this.pl.filter(q => q.ws); if (!l.length) { this.after('empty', gone ? 10 : 180000, () => { for (const k in this.timers) clearTimeout(this.timers[k]); this.empty?.(this); }); return; } if (this.host === p.id) this.host = l[0].id; this.check(); this.sync(); }
  begin(h) { if (h === 0) for (const p of this.pl) p.sc = Array(this.n).fill(null); this.phase = 'play'; this.hole = h; this.round++; this.deadline = 0; this.after('dl'); this.after('nx'); for (const p of this.pl) { p.s = 0; p.done = p.holed = false; p.pos = null; } this.sync(); }
  finish(p, holed) { if (p.done) return; p.done = true; p.holed = holed; p.sc[this.hole] = p.s = Math.min(MAXS, Math.max(1, p.s)); }
  check() { if (this.phase !== 'play') return; const act = this.pl.filter(p => p.ws || p.bot); if (!act.length) return; if (act.every(p => p.done)) return this.result();
    if (!this.deadline && act.length > 1 && act.filter(p => !p.bot).some(p => p.done) && act.some(p => !p.done)) { this.deadline = Date.now() + 90000; this.after('dl', 90000, () => { for (const p of this.pl) if (!p.done && (p.ws || p.bot)) { p.s = MAXS; this.finish(p, false); } this.result(); }); } }
  result() { for (const p of this.pl) if (!p.done) { p.s = MAXS; this.finish(p, false); } this.after('dl'); this.phase = this.hole >= this.n - 1 ? 'end' : 'result'; if (this.phase === 'end' && this.env < 5) for (const p of this.pl) if (p.ws && p.sc.every(v => v != null)) this.onRound?.(p, this.env, p.sc.reduce((a, b) => a + b, 0)); this.deadline = this.phase === 'result' ? Date.now() + 9000 : 0; if (this.phase === 'result') this.after('nx', 9000, () => this.begin(this.hole + 1)); this.sync(); }
  handle(p, m) {
    const host = p.id === this.host, who = m.as && host ? this.pl.find(q => q.id === m.as && q.bot) || p : p, num = v => typeof v === 'number' && isFinite(v) && Math.abs(v) < 60;
    switch (m.t) {
      case 'leave': return this.leave(p, true);
      case 'start': if (host && this.n && (this.phase === 'lobby' || this.phase === 'end')) this.begin(0); return;
      case 'env': if (host && (this.phase === 'lobby' || this.phase === 'end') && Number.isInteger(m.e) && m.e >= 0 && m.e <= ENVS.length) { this.env = m.e; if (this.phase === 'end') this.phase = 'lobby'; if (m.e < 5) return this.sync(); { const en = this.en = typeof m.b === 'string' && /^[0-9a-f]{16}$/.test(m.b) ? m.b : ''; this.setBanor([]); this.sync(); Promise.resolve(this.hämta?.(en) || []).then(L => { if (this.env === 5 && this.en === en && this.phase === 'lobby') { this.setBanor(L); this.sync(); } }, () => {}); } } return;
      case 'lobby': if (host && this.phase === 'end') { this.phase = 'lobby'; this.pl = this.pl.filter(q => q.ws || q.bot); this.sync(); } return;
      case 'next': if (host && this.phase === 'result') this.begin(this.hole + 1); return;
      case 'bot': if (host && this.phase === 'lobby' && this.pl.length < MAXP) { const used = this.pl.map(q => q.name); const b = this.make({ name: BOTN.find(n => !used.includes(n)) || 'Bot', bot: [1, 2, 3].includes(m.lv) ? m.lv : 2 }); b.color = this.free(COLORS[1 + Math.floor(Math.random() * 7)]); this.pl.push(b); this.sync(); } return;
      case 'unbot': if (host && this.phase === 'lobby') { this.pl = this.pl.filter(q => !(q.bot && q.id === m.id)); this.sync(); } return;
      case 'color': if (this.phase === 'lobby' && COLORS.includes(m.c) && !this.pl.some(q => q !== p && q.color === m.c)) { p.color = m.c; this.sync(); } return;
      case 'p': if (this.phase !== 'play' || m.h !== this.hole || ![m.x, m.y, m.z].every(num)) return; if (m.r) who.pos = { h: m.h, x: m.x, y: m.y, z: m.z }; return this.send({ t: 'p', id: who.id, h: m.h, x: m.x, y: m.y, z: m.z, r: m.r ? 1 : 0 }, p);
      case 'bump': { // någon har skjutit på en annans boll: skicka knuffen till den som räknar åt bollen
        const o = this.pl.find(q => q.id === m.to), v = [m.vx, m.vy, m.vz]; if (this.phase !== 'play' || m.h !== this.hole || !o || o === who || !o.s || o.done || who.done || ![m.x, m.z, ...v].every(num) || Math.hypot(...v) > 14) return; const w = o.bot ? this.pl.find(q => q.id === this.host)?.ws : o.ws; w?.send(JSON.stringify({ t: 'bump', id: o.id, by: who.id, h: m.h, x: m.x, z: m.z, vx: m.vx, vy: m.vy, vz: m.vz })); return; }
      case 'hit': if (this.phase !== 'play' || m.h !== this.hole || who.done) return; who.s = Math.min(MAXS, who.s + 1); this.send({ t: 's', id: who.id, s: who.s }); return;
      case 'pen': if (this.phase !== 'play' || m.h !== this.hole || who.done) return; who.s = Math.min(MAXS, who.s + 1); this.send({ t: 's', id: who.id, s: who.s, w: m.w === 'water' ? 'water' : 'out' }); if (who.s >= MAXS) { this.finish(who, false); this.check(); this.sync(); } return;
      case 'rest': if (this.phase === 'play' && m.h === this.hole && !who.done && who.s >= MAXS) { this.finish(who, false); this.check(); this.sync(); } return;
      case 'hole': if (this.phase !== 'play' || m.h !== this.hole || who.done) return; this.finish(who, true); if (!who.bot && !m.k) this.env < 5 ? this.onHole?.(who, this.env, this.hole, who.s) : this.onHemma?.(who, this.banor[this.hole], who.s); this.check(); this.sync(); return;
      case 'chat': { const s = String(m.s || '').replace(/\s+/g, ' ').trim().slice(0, 160); if (s) this.send({ t: 'chat', id: p.id, name: p.name, color: p.color, s }); return; }
    }
  }
}
// ställning räknat mot par, så att den som kom sent inte straffas
export const total = (p, env = 0) => p.sc.reduce((a, v, i) => v == null ? a : [a[0] + v, a[1] + v - PARS[env * 9 + i], a[2] + 1], [0, 0, 0]);

// högst nio egna banor per runda, slumpade om det finns fler, och de i samma miljö efter varandra
export const plocka = L => { const a = [...L]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, 9).sort((x, y) => x.e - y.e); };

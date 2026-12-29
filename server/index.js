import http from 'http'; import fs from 'fs'; import path from 'path'; import zlib from 'zlib'; import { fileURLToPath } from 'url';
import { WebSocketServer } from 'ws'; import { Room } from '../src/room.js'; import * as stat from './statistik.js'; import * as bank from './banor.js'; import { märke } from '../src/egen.js';
const PUB = path.join(path.dirname(fileURLToPath(import.meta.url)), '../public');
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.glb': 'model/gltf-binary', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const cache = new Map();
function load(f) { const st = fs.statSync(f); let c = cache.get(f); if (c && c.m === st.mtimeMs) return c; const raw = fs.readFileSync(f), ext = path.extname(f); c = { m: st.mtimeMs, raw, type: TYPE[ext] || 'application/octet-stream', tag: `"${st.size.toString(36)}-${Math.floor(st.mtimeMs).toString(36)}"` }; if (['.html', '.js', '.css', '.svg', '.glb'].includes(ext)) c.gz = zlib.gzipSync(raw); cache.set(f, c); return c; }
const json = (r, c, o) => { r.writeHead(c, { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }); r.end(JSON.stringify(o)); };
// resultat från den som spelar själv (online räknar servern själv)
const hits = new Map(); setInterval(() => hits.clear(), 60000).unref();
function api(q, r, u) {
  if (u === '/api/statistik' && q.method === 'GET') return stat.read().then(o => json(r, 200, o), e => { console.error('Statistik:', e.message); json(r, 503, { on: true, fel: true }); });
  if (u.startsWith('/api/banor') || u === '/api/granska') return bank.api(q, r, u, json);
  if (u !== '/api/resultat' || q.method !== 'POST') return json(r, 404, {}); const ip = String(q.headers['x-forwarded-for'] || q.socket.remoteAddress).split(',')[0], n = (hits.get(ip) || 0) + 1; hits.set(ip, n); if (n > 60) return json(r, 429, {});
  let d = ''; q.on('data', c => { d += c; if (d.length > 500) q.destroy(); }); q.on('end', async () => { let m; try { m = JSON.parse(d); } catch { return json(r, 400, {}); } const I = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, namn = typeof m?.namn === 'string' ? m.namn.replace(/\s+/g, ' ').trim().slice(0, 14) : ''; if (!namn || !I(m.env, 0, 4)) return json(r, 400, {});
    if (m.runda !== undefined) { if (!I(m.runda, 9, 90)) return json(r, 400, {}); return json(r, 200, { rekord: await stat.round(namn, m.env, m.runda) }); } if (!I(m.bana, 0, 8) || !I(m.slag, 1, 10)) return json(r, 400, {}); await stat.hole(namn, m.env, m.bana, m.slag); json(r, 200, {}); });
}
const server = http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x').pathname; if (u === '/health') return r.end('ok'); if (u.startsWith('/api/')) return api(q, r, u); let f; try { f = path.normalize(path.join(PUB, decodeURIComponent(u === '/' ? '/index.html' : u))); } catch { r.writeHead(400); return r.end(); }
  if (!f.startsWith(PUB + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); return r.end('Sidan finns inte'); }
  const c = load(f), h = { 'content-type': c.type, etag: c.tag, 'cache-control': u.startsWith('/assets/') ? 'public, max-age=86400' : 'no-cache', 'x-content-type-options': 'nosniff', vary: 'accept-encoding' }; if (q.headers['if-none-match'] === c.tag) { r.writeHead(304, h); return r.end(); }
  const gz = c.gz && /gzip/.test(q.headers['accept-encoding'] || ''); if (gz) h['content-encoding'] = 'gzip'; const b = gz ? c.gz : c.raw; h['content-length'] = b.length; r.writeHead(200, h); r.end(q.method === 'HEAD' ? undefined : b);
});
const rooms = new Map(), AB = 'ABCDEFGHJKLMNPRSTUVXYZ23456789'; const newCode = () => { let c; do c = Array.from({ length: 5 }, () => AB[Math.floor(Math.random() * AB.length)]).join(''); while (rooms.has(c)); return c; };
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 2048 });
wss.on('connection', ws => {
  ws.alive = true; ws.on('pong', () => ws.alive = true); let n = 0, t0 = Date.now(); const err = (msg, code) => ws.send(JSON.stringify({ t: 'error', msg, code }));
  ws.on('message', d => {
    if (Date.now() - t0 > 5000) { t0 = Date.now(); n = 0; } if (++n > 900) return ws.close(); let m; try { m = JSON.parse(d); } catch { return; } if (!m || typeof m !== 'object') return; if (m.t === 'ping') return ws.send('{"t":"pong"}');
    if (m.t === 'create' || m.t === 'join') {
      if (ws.room) ws.room.handle(ws.player, { t: 'leave' }); const who = { name: String(m.name || '').replace(/\s+/g, ' ').trim().slice(0, 14) || 'Spelare', color: m.color, token: typeof m.token === 'string' ? m.token : null }; let room;
      if (m.t === 'create') { if (rooms.size > 300) return err('Servern är full just nu. Försök igen om en stund.'); room = new Room(newCode(), r => rooms.delete(r.code)); rooms.set(room.code, room); const R = room; R.hämta = bank.runda; R.onHemma = async (p, d, s) => { const k = await bank.resultat(p.name, märke(d), s); if (k) R.send({ t: 'rekord', ...k }); }; R.onHole = (p, env, h, s) => stat.hole(p.name, env, h, s); R.onRound = async (p, env, s) => { const k = await stat.round(p.name, env, s); if (k) R.send({ t: 'rekord', ...k }); }; }
      else { room = rooms.get(String(m.code || '').toUpperCase().trim()); if (!room) return err('Den rundan finns inte längre. Be om en ny länk eller starta en egen.', 'noroom'); }
      if (!room.join(ws, who)) err('Rundan är full, det går att vara åtta.', 'full'); return;
    }
    if (ws.room && ws.player) ws.room.handle(ws.player, m);
  });
  ws.on('close', () => { if (ws.room && ws.player?.ws === ws) ws.room.leave(ws.player, false); }); ws.on('error', () => {});
});
setInterval(() => { for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); } }, 25000);
const port = process.env.PORT || 3000; server.listen(port, '0.0.0.0', () => console.log('Minigolf körs på port ' + port));

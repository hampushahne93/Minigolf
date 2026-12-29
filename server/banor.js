// Banor som polarna har byggt. De hamnar i Neon och syns för alla först när de har godkänts.
// GRANSKA_KOD är lösenordet för att godkänna. Utan den kan ingen godkänna något.
import crypto from 'crypto'; import { db } from './statistik.js'; import { rensa, fel } from '../src/egen.js'; import { plocka } from '../src/room.js'; import { medPolare } from '../src/polare.js';
const KOD = (process.env.GRANSKA_KOD || '').trim(), VÄNTAR = 200; let ready = null, cache = null, cacheT = 0;
const start = () => ready ||= db().query(`CREATE TABLE IF NOT EXISTS banor (id bigserial PRIMARY KEY, status text NOT NULL DEFAULT 'ny', sig text NOT NULL UNIQUE, bana jsonb NOT NULL, tid timestamptz NOT NULL DEFAULT now())`).catch(e => { ready = null; throw e; });
const rad = r => { const d = rensa(r.bana); return d && { id: +r.id, d, status: r.status, tid: r.tid }; };
async function lista() { if (!db()) return []; if (cache && Date.now() - cacheT < 15000) return cache; await start(); const r = await db().query(`SELECT id, bana, status, tid FROM banor WHERE status = 'ok' ORDER BY id DESC LIMIT 200`); cache = r.rows.map(rad).filter(Boolean); cacheT = Date.now(); return cache; }
export const runda = async () => plocka(medPolare(await lista().catch(() => [])).map(b => b.d));
const lika = (a, b) => { const h = s => crypto.createHash('sha256').update(String(s)).digest(); return crypto.timingSafeEqual(h(a), h(b)); };
const antal = new Map(); setInterval(() => antal.clear(), 600000).unref(); const spärr = (k, max) => { const n = (antal.get(k) || 0) + 1; antal.set(k, n); return n > max; };
const läs = (q, max) => new Promise((ok, no) => { let d = Buffer.alloc(0); q.on('data', c => { d = Buffer.concat([d, c]); if (d.length > max) { no(Object.assign(new Error('stor'), { kod: 413 })); q.removeAllListeners('data'); q.resume(); } }); q.on('end', () => { try { ok(JSON.parse(d.toString('utf8'))); } catch { no(Object.assign(new Error('trasig'), { kod: 400 })); } }); q.on('error', no); });
export async function api(q, r, u, json) {
  const ip = String(q.headers['x-forwarded-for'] || q.socket.remoteAddress).split(',')[0]; try {
    if (!db()) return json(r, 200, { on: false, banor: [] });
    if (u === '/api/banor' && q.method === 'GET') return json(r, 200, { on: true, banor: (await lista()).map(b => ({ id: b.id, d: b.d })) });
    if (u === '/api/banor' && q.method === 'POST') { if (spärr('s' + ip, 20)) return json(r, 429, { fel: 'Du har skickat in många banor på kort tid. Vänta tio minuter.' }); const d = rensa(await läs(q, 24000)); if (!d || !d.n || fel(d).length) return json(r, 400, { fel: 'Banan gick inte att läsa.' }); await start(); const n = await db().query(`SELECT count(*)::int AS n FROM banor WHERE status = 'ny'`); if (n.rows[0].n >= VÄNTAR) return json(r, 429, { fel: 'Det är kö. Försök igen senare.' });
      const sig = crypto.createHash('sha256').update(JSON.stringify({ ...d, n: '', av: '', par: 0 })).digest('hex'), i = await db().query(`INSERT INTO banor (sig, bana) VALUES ($1, $2) ON CONFLICT (sig) DO NOTHING RETURNING id`, [sig, JSON.stringify(d)]); return i.rows.length ? json(r, 200, { ok: true }) : json(r, 409, { fel: 'Den här banan är redan inskickad.' }); }
    if (u === '/api/granska' && q.method === 'POST') { const m = await läs(q, 1000), nyckel = 'k' + ip; if (!KOD) return json(r, 403, { fel: 'Det finns ingen granskningskod på servern än. Lägg in GRANSKA_KOD på Render.' }); if ((antal.get(nyckel) || 0) >= 10 || (antal.get('k') || 0) >= 80) return json(r, 429, { fel: 'För många försök. Vänta tio minuter.' }); if (typeof m?.kod !== 'string' || !lika(m.kod.trim(), KOD)) { spärr(nyckel, 0); spärr('k', 0); return json(r, 403, { fel: 'Fel kod.' }); } await start();
      if (m.id !== undefined) { if (!Number.isSafeInteger(m.id) || !['ok', 'nej'].includes(m.status)) return json(r, 400, { fel: 'Gick inte.' }); await db().query(`UPDATE banor SET status = $1 WHERE id = $2`, [m.status, m.id]); cache = null; }
      const L = await db().query(`SELECT id, bana, status, tid FROM banor WHERE status IN ('ny', 'ok') ORDER BY status, id DESC LIMIT 400`); return json(r, 200, { banor: L.rows.map(rad).filter(Boolean) }); }
    return json(r, 404, {});
  } catch (e) { if (e.kod) return json(r, e.kod, { fel: 'Banan gick inte att läsa.' }); console.error('Banor:', e.message); json(r, 503, { fel: 'Databasen svarar inte just nu. Försök igen om en stund.' }); }
}

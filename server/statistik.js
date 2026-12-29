// Rekord och statistik i Neon (Postgres). Utan DATABASE_URL, eller om databasen strular, fungerar spelet som vanligt fast utan statistik.
import pg from 'pg';
const URL_ = (process.env.DATABASE_URL || '').trim().replace(/^psql\s+/, '').replace(/^['"]|['"]$/g, ''); let pool = null, ready = null, best = null, cache = null, cacheT = 0;
export const on = () => !!pool, db = () => pool;
const key = n => n.toLowerCase();
if (/^postgres(ql)?:\/\//.test(URL_)) { pool = new pg.Pool({ connectionString: URL_, max: 4, idleTimeoutMillis: 30000, connectionTimeoutMillis: 15000 }); pool.on('error', e => console.error('Statistik:', e.message)); start().catch(() => {}); } else if (URL_) console.error('Statistik: DATABASE_URL ska börja med postgresql://');
function start() { return ready ||= (async () => {
  await pool.query(`CREATE TABLE IF NOT EXISTS resultat (id bigserial PRIMARY KEY, namn text NOT NULL, nyckel text NOT NULL, env smallint NOT NULL, bana smallint NOT NULL, slag smallint NOT NULL, tid timestamptz NOT NULL DEFAULT now())`);
  await pool.query(`CREATE TABLE IF NOT EXISTS rundor (id bigserial PRIMARY KEY, namn text NOT NULL, nyckel text NOT NULL, env smallint NOT NULL, slag smallint NOT NULL, tid timestamptz NOT NULL DEFAULT now())`);
  await pool.query(`CREATE INDEX IF NOT EXISTS resultat_bana ON resultat (env, bana, slag, id)`); await pool.query(`CREATE INDEX IF NOT EXISTS rundor_env ON rundor (env, slag, id)`);
  await records(); console.log('Statistik: databasen är igång'); })().catch(e => { ready = null; console.error('Statistik:', e.message); throw e; }); }
async function records() { const r = await pool.query(`SELECT DISTINCT ON (env) env, slag FROM rundor ORDER BY env, slag, id`); best = {}; for (const x of r.rows) best[x.env] = x.slag; }
export const okName = n => typeof n === 'string' && n.trim().length > 0 && key(n.trim()) !== 'spelare';
const fel = e => { console.error('Statistik:', e.message); best = null; ready = null; return null; };
// varje hål sparas för hål-i-ett-räkningen
export async function hole(namn, env, bana, slag) { if (!pool || !okName(namn)) return; try { await start(); namn = namn.trim(); await pool.query('INSERT INTO resultat (namn, nyckel, env, bana, slag) VALUES ($1,$2,$3,$4,$5)', [namn, key(namn), env, bana, slag]); cache = null; } catch (e) { fel(e); } }
// hel runda. Ger tillbaka rekordet om det blev ett nytt på kartan. Lika bra räcker inte: den som var först behåller det.
export async function round(namn, env, slag) { if (!pool || !okName(namn)) return null; try { await start(); namn = namn.trim(); const old = best[env], nytt = old === undefined || slag < old; if (nytt) best[env] = slag; await pool.query('INSERT INTO rundor (namn, nyckel, env, slag) VALUES ($1,$2,$3,$4)', [namn, key(namn), env, slag]); cache = null; return nytt ? { namn, slag, env, forst: old === undefined } : null; } catch (e) { return fel(e); } }
export async function read() { if (!pool) return { on: false }; if (cache && Date.now() - cacheT < 15000) return cache; await start();
  const [ru, sp] = await Promise.all([pool.query(`SELECT env, namn, slag, tid FROM (SELECT *, row_number() OVER (PARTITION BY env ORDER BY slag, id) AS n FROM (SELECT DISTINCT ON (env, nyckel) * FROM rundor ORDER BY env, nyckel, slag, id) a) b WHERE n <= 5 ORDER BY env, n`),
    pool.query(`WITH r AS (SELECT DISTINCT ON (env) nyckel FROM rundor ORDER BY env, slag, id), k AS (SELECT nyckel, count(*)::int AS rekord FROM r GROUP BY nyckel), u AS (SELECT nyckel, count(*)::int AS rundor FROM rundor GROUP BY nyckel) SELECT p.nyckel, (array_agg(p.namn ORDER BY p.id DESC))[1] AS namn, count(p.slag)::int AS hal, count(*) FILTER (WHERE p.slag = 1)::int AS ett, coalesce(max(k.rekord), 0)::int AS rekord, coalesce(max(u.rundor), 0)::int AS rundor FROM (SELECT id, namn, nyckel, slag FROM resultat UNION ALL SELECT id, namn, nyckel, NULL FROM rundor) p LEFT JOIN k ON k.nyckel = p.nyckel LEFT JOIN u ON u.nyckel = p.nyckel GROUP BY p.nyckel ORDER BY rekord DESC, ett DESC, hal DESC LIMIT 50`)]);
  cache = { on: true, rundor: ru.rows, spelare: sp.rows.map(({ nyckel, ...x }) => x) }; cacheT = Date.now(); return cache; }

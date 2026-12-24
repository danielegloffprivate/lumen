// Supabase as the sync server (your own free project). Loaded only when sync is set up and online.
// Security: the "anon/publishable" key is meant to be public; row-level security in the database
// (supabase/schema.sql) makes sure every account only ever sees its own rows and files.
// Stored with the app (esm.sh browser bundle of @supabase/supabase-js 2.120.1), so nothing loads from a CDN.
const SDK = new URL('../../vendor/supabase/supabase-js.mjs', import.meta.url).href;
export const AUTH_KEY = 'lumen-sync-auth'; // where the session is kept (localStorage)

/* ---------- address and key ---------- */
/** Accept the URL however Supabase shows it: …supabase.co, …/rest/v1/, with or without trailing slash. */
export const normalizeUrl = (u) => String(u || '').trim().replace(/\/(rest|auth|storage)\/v1\/?.*$/i, '').replace(/\/+$/, '');
export const isProjectUrl = (u) => /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(u);

const SECRET = 'This is the secret key. It opens all data without any protection, so Lumen never stores it. Copy the “anon” or “publishable” key instead.';
const roleOf = (key) => {
  const parts = key.split('.');
  if (parts.length !== 3) return null;
  try { return JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'))).role || null; } catch { return null; }
};
/**
 * The one check every key passes, however it got here (typed, connection code, already stored). Only the two public
 * kinds are let in: "sb_publishable_…" and the older long key whose role is "anon". Returns the tidied key.
 */
export function assertPublicKey(raw) {
  const key = String(raw || '').replace(/^\s*bearer\s+/i, '').replace(/["'“”\s]/g, '');
  const role = roleOf(key);
  if (/^sb_secret_/i.test(key) || /service_role/i.test(key) || (role && role !== 'anon')) {
    throw Object.assign(new Error(SECRET), { kind: 'key', stop: true });
  }
  if (/^sb_publishable_\S{8,}$/.test(key) || role === 'anon') return key;
  throw Object.assign(new Error('This is not a complete public key. It starts with “sb_publishable_” or “eyJ”. Copy it once more.'), { kind: 'key', stop: true });
}

/* ---------- errors ----------
   kind: 'network' | 'paused' | 'setup' | 'key' | 'auth' · stop: nothing else would work either · badData: this record is to blame */
const error = (message, props) => Object.assign(new Error(message), props);
export const PAUSED = 'Your Supabase project is asleep. That happens on the free plan after about a week without use. Open supabase.com and tap “Restore”.';
export function explain(e, status = e?.status) {
  if (e?.kind) return e; // already explained
  const msg = e?.message || String(e), code = String(e?.code || '');
  if (status === 540) return error(PAUSED, { kind: 'paused', stop: true });
  if (e?.name === 'AuthRetryableFetchError' || /failed to fetch|load failed|networkerror|network request|fetch failed/i.test(msg)) {
    return error('Your Supabase project could not be reached. Check your connection. After a longer break the project may be asleep: open supabase.com and tap “Restore”.', { kind: 'network', stop: true });
  }
  if (code === '42501' || /permission denied for table/i.test(msg)) {
    return error('The database doesn’t let Lumen in yet. Run the two lines that start with “grant” from supabase/schema.sql in the SQL Editor (guide, step 2).', { kind: 'setup', stop: true });
  }
  if (code === 'PGRST205' || code === '42P01' || /schema cache|relation .* does not exist/i.test(msg)) {
    return error('The database table is missing. Run supabase/schema.sql in the SQL Editor (guide, step 2).', { kind: 'setup', stop: true });
  }
  if (/invalid login credentials/i.test(msg)) return error('Email or password is not right. Try again, or create an account if you don’t have one yet.', { kind: 'auth' });
  if (/email not confirmed/i.test(msg)) return error('Your email is not confirmed yet. Open the link in the email from Supabase, then sign in here.', { kind: 'auth' });
  if (/already registered/i.test(msg)) return error('There is already an account with this email. Use “Sign in”.', { kind: 'auth' });
  if (/rate limit|too many requests/i.test(msg) || status === 429) return error('Too many tries in a short time. Wait a few minutes, then try again.', { kind: 'auth', stop: true });
  if (/^PGRST30[0-3]$/.test(code) || /jwt|refresh token/i.test(msg)) return error('You were signed out. Sign in again; nothing is lost.', { kind: 'auth', stop: true });
  if (/api key|apikey/i.test(msg)) return error('The key was rejected. Copy the “anon” or “publishable” key once more.', { kind: 'key', stop: true });
  if (/exceeded the maximum allowed size/i.test(msg)) return error('larger than 50 MB', { kind: 'file' });
  return error(msg, { badData: /^(22|23|54)/.test(code) || code === 'PGRST102' || status === 413 });
}
const check = ({ data, error: e, status }) => { if (e) throw explain(e, e.status || status); return data; };

/* ---------- connection ---------- */
let cache = null; // { url, key, sb }

export async function createSupabaseRemote(cfg) {
  const url = cfg.url, key = assertPublicKey(cfg.key);
  if (cache?.url === url && cache?.key === key) return wrap(cache.sb);
  const { createClient } = await import(SDK);
  const sb = createClient(url, key, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: AUTH_KEY },
  });
  cache = { url, key, sb };
  return wrap(sb);
}

/** Forgets the session of this device, also without a connection. Other devices stay signed in. */
export function forgetSession() {
  try { cache?.sb.auth.stopAutoRefresh(); } catch { /* ignore */ }
  cache = null;
  try { for (const k of Object.keys(localStorage)) if (k.startsWith(AUTH_KEY)) localStorage.removeItem(k); } catch { /* storage blocked */ }
}

function wrap(sb) {
  const records = () => sb.from('records'), files = () => sb.storage.from('files');
  return {
    async user() {
      const { data, error: e } = await sb.auth.getSession();
      if (e && e.name === 'AuthRetryableFetchError') throw explain(e); // not signed out, only out of reach
      const u = data?.session?.user;
      return u ? { id: u.id, email: u.email } : null;
    },
    async signIn(email, password) { check(await sb.auth.signInWithPassword({ email, password })); },
    async signUp(email, password, redirectTo) {
      const data = check(await sb.auth.signUp({ email, password, options: { emailRedirectTo: redirectTo } }));
      return { needsConfirmation: !data.session };
    },
    /** Only this device, unless `everywhere` (for a lost phone). */
    async signOut({ everywhere = false } = {}) { check(await sb.auth.signOut({ scope: everywhere ? 'global' : 'local' })); },
    async pull(since, limit) {
      let q = records().select('store,id,data,deleted,updated_at,client_updated').order('updated_at', { ascending: true }).limit(limit);
      if (since) q = q.gt('updated_at', since);
      return check(await q);
    },
    async push(rows, userId) {
      check(await records().upsert(rows.map((r) => ({ ...r, user_id: userId })), { onConflict: 'user_id,store,id' }));
    },
    async upload(path, blob) { check(await files().upload(path, blob, { upsert: true, contentType: blob.type || 'application/octet-stream' })); },
    async download(path) { return check(await files().download(path)); },
    async remove(path) { check(await files().remove([path])); },
    /** Quick check that the project is set up (table exists, key valid). */
    async ping() {
      // A normal GET (a HEAD request carries no error text). Before signing in, a correctly set-up
      // project answers "permission denied" (42501), which means: table exists and is protected. Good.
      let res;
      try { res = await records().select('id').limit(1); } catch (e) { res = { error: e }; }
      const { error: e, status } = res;
      if (!e || e.code === '42501' || /permission denied|row-level/i.test(e.message || '')) return;
      const why = explain(e, status);
      if (why.kind === 'network') throw error('This project can’t be reached. Check the Project URL and your connection.', { kind: 'network' });
      throw why.kind ? why : error(why.message || `Unexpected answer from Supabase (${status}).`);
    },
  };
}

// Supabase as the sync server (your own free project). Loaded only when sync is set up and online.
// Security: the "anon/publishable" key is meant to be public; row-level security in the database
// (supabase/schema.sql) makes sure every account only ever sees its own rows and files.
// Stored with the app (esm.sh browser bundle of @supabase/supabase-js 2.120.1), so nothing loads from a CDN.
const SDK = new URL('../../vendor/supabase/supabase-js.mjs', import.meta.url).href;

let cache = null; // { url, key, sb }

export async function createSupabaseRemote({ url, key }) {
  if (cache?.url === url && cache?.key === key) return wrap(cache.sb);
  const { createClient } = await import(SDK);
  const sb = createClient(url, key, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: 'lumen-sync-auth' },
  });
  cache = { url, key, sb };
  return wrap(sb);
}

const fail = (error) => {
  if (!error) return;
  if (error.code === '42501' || /permission denied for table/i.test(error.message || '')) {
    throw new Error('The database doesn’t allow access yet — run the two “grant …” lines from supabase/schema.sql in the SQL Editor (see SETUP-SYNC.md, step 2).');
  }
  throw new Error(error.message || String(error));
};

/** Accept the URL however Supabase shows it: …supabase.co, …/rest/v1/, with or without trailing slash. */
export const normalizeUrl = (u) => String(u || '').trim().replace(/\/(rest|auth|storage)\/v1\/?.*$/i, '').replace(/\/+$/, '');

function wrap(sb) {
  return {
    async user() {
      const { data } = await sb.auth.getSession();
      const u = data.session?.user;
      return u ? { id: u.id, email: u.email } : null;
    },
    async signIn(email, password) {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      fail(error);
    },
    async signUp(email, password, redirectTo) {
      const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: redirectTo } });
      fail(error);
      return { needsConfirmation: !data.session };
    },
    async signOut() { await sb.auth.signOut(); },
    async pull(since, limit) {
      let q = sb.from('records').select('store,id,data,deleted,updated_at,client_updated').order('updated_at', { ascending: true }).limit(limit);
      if (since) q = q.gt('updated_at', since);
      const { data, error } = await q;
      fail(error);
      return data;
    },
    async push(rows, userId) {
      const { error } = await sb.from('records').upsert(rows.map((r) => ({ ...r, user_id: userId })), { onConflict: 'user_id,store,id' });
      fail(error);
    },
    async upload(path, blob) {
      const { error } = await sb.storage.from('files').upload(path, blob, { upsert: true, contentType: blob.type || 'application/octet-stream' });
      fail(error);
    },
    async download(path) {
      const { data, error } = await sb.storage.from('files').download(path);
      fail(error);
      return data;
    },
    async remove(path) {
      const { error } = await sb.storage.from('files').remove([path]);
      fail(error);
    },
    /** Quick check that the project is set up (table exists, key valid). */
    async ping() {
      // A normal GET (a HEAD request carries no error text). Before signing in, a correctly set-up
      // project answers "permission denied" (42501) — that means: table exists and is protected. Good.
      let res;
      try { res = await sb.from('records').select('id').limit(1); } catch {
        throw new Error('Can’t reach this project — check the Project URL and your connection.');
      }
      const { error } = res;
      if (!error || error.code === '42501' || /permission denied|row-level/i.test(error.message || '')) return;
      const msg = error.message || '';
      if (error.code === 'PGRST205' || /schema cache|does not exist|relation/i.test(msg)) throw new Error('The database table is missing — run supabase/schema.sql in the SQL Editor (step 2 of the guide).');
      if (/api key|apikey|JWT|Invalid/i.test(msg)) throw new Error('The key was rejected — copy the anon / publishable key again.');
      if (/fetch|network/i.test(msg)) throw new Error('Can’t reach this project — check the Project URL and your connection.');
      throw new Error(msg || `Unexpected answer from Supabase (status ${res.status}).`);
    },
  };
}

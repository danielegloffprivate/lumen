-- Lumen sync: run this once in your Supabase project (SQL Editor → New query → paste → Run).
-- It creates one table for all synced data and a private file bucket for your PDFs and pictures,
-- both protected so that every account only ever sees its own data.

-- 1) Synced records ---------------------------------------------------------
create table if not exists public.records (
  user_id        uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  store          text        not null,          -- topics, blocks, progress, activity, trials, sources, media, kv
  id             text        not null,          -- the record's key inside the app
  data           jsonb,                         -- the record (null when deleted)
  deleted        boolean     not null default false,
  client_updated bigint      not null,          -- when the device changed it (ms) — newer wins
  updated_at     timestamptz not null default now(), -- when the server got it — devices pull by this
  primary key (user_id, store, id)
);

create index if not exists records_pull_idx on public.records (user_id, updated_at);

-- Keep the newer version if an older change arrives late, and stamp server time.
create or replace function public.records_guard() returns trigger
language plpgsql as $$
begin
  if tg_op = 'UPDATE' and new.client_updated < old.client_updated then
    return null; -- ignore the older change
  end if;
  new.updated_at := clock_timestamp();
  return new;
end $$;

drop trigger if exists records_guard on public.records;
create trigger records_guard before insert or update on public.records
  for each row execute function public.records_guard();

-- Signed-in users may use the table (row-level security below limits them to their own rows).
-- Newer Supabase projects don't grant this automatically.
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.records to authenticated;

alter table public.records enable row level security;

drop policy if exists "own records" on public.records;
create policy "own records" on public.records
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 2) Private file storage for source PDFs ---------------------------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('files', 'files', false, 52428800)  -- 50 MB per file
on conflict (id) do nothing;

drop policy if exists "own files: read" on storage.objects;
drop policy if exists "own files: add" on storage.objects;
drop policy if exists "own files: change" on storage.objects;
drop policy if exists "own files: delete" on storage.objects;

create policy "own files: read" on storage.objects for select to authenticated
  using (bucket_id = 'files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own files: add" on storage.objects for insert to authenticated
  with check (bucket_id = 'files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own files: change" on storage.objects for update to authenticated
  using (bucket_id = 'files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own files: delete" on storage.objects for delete to authenticated
  using (bucket_id = 'files' and (storage.foldername(name))[1] = auth.uid()::text);

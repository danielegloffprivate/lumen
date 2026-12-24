# Set up sync (about 10 minutes, once)

Sync keeps Lumen the same on your iPad, iPhone and laptop: topics, learning blocks, source PDFs, progress, exams, your Matura setup and Lernziele coverage, trial exams, the Mega Story with your changes to it, saved journeys and study time. It runs on your own free [Supabase](https://supabase.com) project, so your data stays in your account. Your Anthropic API key, the settings of the app and half-finished exams stay on each device.

Supabase sometimes renames menu items. If something here is named slightly differently, look for the closest match.

## 1. Create a free Supabase project
1. Go to **supabase.com** and sign up (the free plan is enough).
2. Click **New project**:
   - **Name:** `lumen`.
   - **Database password:** pick a strong one. The app doesn't need it.
   - **Region:** Central EU (Zurich) or Frankfurt.
3. Wait about a minute until the project is ready.

## 2. Create the database table and file storage
1. In the left menu, open **SQL Editor**, then **New query**.
2. Open [`supabase/schema.sql`](supabase/schema.sql) from this repository, copy **everything**, and paste it.
3. Click **Run**. It should say *Success. No rows returned*.

If you ran an older version of this script before 14 December 2026, also run these two lines. Newer Supabase projects need them:
```sql
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.records to authenticated;
```

This creates one table for your data and a private folder for your PDFs. Both are locked so that each account only ever sees its own data.

## 3. Let the confirmation email link back to the app
1. Open **Authentication → URL Configuration**.
2. Set **Site URL** to `https://danielegloffprivate.github.io/lumen/`.
3. Add the same address under **Redirect URLs** and click **Save**.

## 4. Copy the two connection values
Open **Project Settings → API** (also called *Data API* or *API Keys*) and copy:
- the **Project URL**, which looks like `https://abcdefgh.supabase.co`. The form ending in `/rest/v1/` works too;
- the **anon / publishable** key. This key is meant to be public.

**Important:** never use the **service_role / secret** key. It bypasses all protection. Lumen refuses it, also inside a connection code. If you ever pasted it somewhere, make a new one in Supabase (**API Keys**), so the old one stops working.

## 5. Connect the first device
1. In Lumen, open the menu, then **Settings → Sync between devices → Set up sync for the first time**.
2. Paste the Project URL and the key, then tap **Connect**.
3. Tap **Create account**, using your email and a password of at least 8 characters.
4. Open the confirmation email, tap the link, then come back to Lumen and **Sign in**.

Everything already on this device is now uploaded.

## 6. Add your other devices
1. On the connected device: **Settings → Sync between devices → Copy connection code**.
2. Send the code to the other device, for example by AirDrop or in Notes.
3. On the other device, open Lumen **from its Home Screen icon**, go to **Settings → Sync between devices**, paste the code, tap **Connect with the code**, and **Sign in** with the same email and password.

## How it behaves
- **When it syncs:** when the app starts, when you open it or switch away, a few seconds after you change something, when you come back online, and every 5 minutes while it's open.
- **Offline:** you can learn offline. Changes are uploaded when you're back online.
- **Same thing on two devices:** if you learned the same block on two devices, nothing is lost. Story progress, games, best scores, passed exams and trial attempts are combined. A new device never winds back your Mega Story or empties your exam dates. For other edits, such as renaming, the newer change wins.
- **Deleting:** if you delete a topic on one device, it disappears on the others too.
- **Erasing a device:** **Settings → Delete → Erase this device** only clears that device. Your cloud copy stays, and connecting again restores it.
- **Deleting progress:** "Delete my progress" counts for all your devices. Saved journeys stay.
- **Signing out:** counts only for the device you are on. After losing a device, use **Sign out on all devices** (under "What syncs, and signing out").
- **Files that wait:** a file that could not be sent or received doesn't stop the rest. Lumen names it and tries again by itself. A single file can have up to 50 MB.
- **When something is wrong:** the first line under **Sync between devices** says what it is.

## Free plan limits
500 MB of database and 1 GB of files. That's thousands of learning blocks and many PDFs. Supabase pauses free projects after about a week without any use. Lumen then says that the project is asleep: open supabase.com and tap **Restore**. Nothing is lost, your devices keep everything in the meantime.

A backup file (**Settings → Backup file**) is a good second copy, also with sync.

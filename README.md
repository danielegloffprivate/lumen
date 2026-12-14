# Lumen: Matura learning app

An installable web app (PWA) that turns study material into small learning blocks with stories, minigames, math trainers and exams. It also tracks the official Lernziele of the Schweizerische Maturitätsprüfung. It works on iPad, iPhone and laptop, and offline once installed.

- App code: [`lumen/`](lumen/), with details in [lumen/README.md](lumen/README.md).
- Deployment: [`.github/workflows/pages.yml`](.github/workflows/pages.yml) publishes `lumen/` to GitHub Pages on every push to `main`.

## Run locally
```
python -m http.server 5174 --directory lumen
```
Then open http://localhost:5174.

## Release a new version
Commit and push to `main`. About a minute later, every device shows "New version available → Update".
If you added or removed files, the workflow refreshes the offline file list automatically. To do it locally, run `python tools/stamp_sw.py lumen`.

## Install on iPad / iPhone
Open the GitHub Pages address in **Safari**, then tap **Share → Add to Home Screen**. Always start the app from the Home Screen icon: its data is kept separately from Safari and stays safer there.

## Sync between devices (optional)
See [SETUP-SYNC.md](SETUP-SYNC.md). Sync runs on your own free Supabase project; the database setup is in [`supabase/schema.sql`](supabase/schema.sql).

Your topics and progress are stored on the device, and in your Supabase project if sync is on. Your API key never leaves the device. None of your data is ever in this repository.

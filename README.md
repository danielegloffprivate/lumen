# Lumen: Matura learning app

An installable web app (PWA) for the Schweizerische Maturitätsprüfung. It leads you through all subjects as one long story, a new episode every day: short lessons, exercises, exams, and questions that come back when they are due. It works on iPad, iPhone and laptop, and offline once installed.

- The app: [`lumen/`](lumen/). How it is built: [lumen/README.md](lumen/README.md).
- Checks: [`tests/`](tests/). Tools for the lessons, drawings and exercises: [tools/README.md](tools/README.md).

## Run locally
The app is plain JavaScript without a build step. Any web server will do:
```
npm start
```
(or `python3 -m http.server 5174 --directory lumen`), then open http://localhost:5174.

## Check before you push
Needs Node 22.21 or newer and Python 3. Once: `npm ci && npx playwright install chromium`. Then:
```
npm run check
```
It checks that all code loads, that the lessons and exercises are sound, runs the unit tests, goes through the app in a real browser from an empty device, and tries offline use, updates and the repair screen. `npm run check:quick` leaves out the browser. After changes to the exercises, `npm run check:exercises` also plays every single one (about 20 minutes).

## Release a new version
Push to `main`. [The workflow](.github/workflows/pages.yml) runs the same checks and publishes `lumen/` to GitHub Pages only if they pass; every device then shows "New version available". The version and the offline file list are written during the deploy, so there is nothing to update by hand. Other branches are checked, but not published.

## Install on iPad / iPhone
Open the GitHub Pages address in **Safari**, then tap **Share → Add to Home Screen**. Always start the app from the Home Screen icon: its data is kept separately from Safari and stays safer there.

## Sync between devices (optional)
See [SETUP-SYNC.md](SETUP-SYNC.md). Sync runs on your own free Supabase project; the database setup is in [`supabase/schema.sql`](supabase/schema.sql).

Your topics and progress are stored on the device, and in your Supabase project if sync is on. Your API key never leaves the device except to call Claude. None of your data is ever in this repository.

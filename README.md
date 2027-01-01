# Oya Lagos

What's on in Lagos, and what it costs to get there.

Open it at https://adeoluwakiishi.github.io/oya-lagos/

To install it on Android, open the link in Chrome and tap **Install app**. On iPhone, open the link, tap **Share**, then **Add to Home Screen**.

`events.json` holds all the events and is refreshed every week. `index.html` is the app.

## The weekly updater

`.github/workflows/weekly-update.yml` runs every Thursday at 12:23pm Lagos time, for free. It reads the sites in `updater/sources.json`, uses Gemini to pick out events, and drops anything it cannot confirm on the page.

- **Key:** save a Gemini key as a repository secret named `GEMINI_API_KEY`. Never put it in a file.
- **Trial or live:** in `updater/settings.json`, `"mode": "trial"` only writes `updater/trial-events.json`. Change it to `"live"` to update the app.
- **Results:** read `updater/report.md` after each run.
- **More sites:** add them to `updater/sources.json`.

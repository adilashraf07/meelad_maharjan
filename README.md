# Meelad Maharjan 2026 — Live Results Dashboard

A free, mobile-first alternative to Glide for viewing live competition data.
Reads directly from your Apps Script web app — no separate backend, no cost.

**Theme:** deep Madeena-night green with minaret gold and warm sandstone
paper tones, "Reem Kufi" (a Kufic-inscription-inspired display face) for
headings, and a quiet mosque-arcade line framing the header and nav — kept
restrained so it reads as considered rather than decorative.

## 1. Point it at your data

Open `src/config.js` and paste your deployed Apps Script Web App URL:

```js
export const API_BASE_URL = 'https://script.google.com/macros/s/AKfycb.../exec';
```

That's the only required setup step.

## 2. Run it locally

```bash
npm install
npm run dev
```

Open the printed localhost URL. Test every tab — Home, Leaderboard, Results,
Groups, Participants — against your real sheet before deploying.

## 3. Deploy to Vercel

Same flow as your portfolio site:

1. Push this folder to a new GitHub repo.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset: **Vite** (should auto-detect). Build command
   `npm run build`, output directory `dist` — Vercel usually fills these
   in automatically.
4. Deploy. You'll get a `*.vercel.app` URL, shareable with judges/organizers
   on their phones.

No environment variables needed — the API URL lives in `src/config.js` and
gets baked into the build.

## What's on each tab

- **Home** — overall counts, group (A/B/C) standings preview, top 5 leaderboard,
  and a "just released" strip for the latest poster.
- **Leaderboard** — toggle between individual rankings (filterable by category)
  and the combined A/B/C group leaderboard.
- **Results** — item-wise, per-event results in rank order. Search by event
  name. Events only appear once judging is complete.
- **Groups** — A/B/C tabs, full participant list per group across all categories.
- **Participants** — searchable directory, filterable by category.
- **Posters** — a gallery of announcement/result graphics as they're released,
  with a "New" badge on anything posted in the last 24 hours and a small dot
  on the nav icon until someone's opened the tab.

## Setting up Posters

This reuses the exact same no-cost pattern as everything else: a sheet tab
plus one more `action` in your Apps Script — no file uploads, no new hosting.

**1. Add a new tab to your spreadsheet called `Posters`** with these columns:

| Title | ImageURL | Caption | Date | Published |
|---|---|---|---|---|
| Day 1 Results | (link) | Optional caption | 2026-07-19 18:00 | Yes |

To publish a poster: upload the image to Google Drive, right-click → **Share**
→ **Anyone with the link**, then paste that share link into `ImageURL`. The
app automatically converts normal Drive share links into a viewable image
URL, so you don't need to hand-craft anything. Any other publicly hosted
image URL works too. Set `Published` to `No` to hide a row without deleting it.

**2. Add this action to your Apps Script**, alongside your existing ones
(match whatever pattern your script already uses for the other actions —
this is the shape the app expects back):

```js
function getPosters() {
  const sheet = SpreadsheetApp.getActive().getSheetByName('Posters');
  const rows = sheet.getDataRange().getValues();
  const headers = rows.shift();
  return rows
    .filter(r => r.some(cell => cell !== ''))
    .map(r => Object.fromEntries(headers.map((h, i) => [h, r[i]])));
}
```

and wire `action=posters` to call it, the same way `action=summary` calls
your existing summary function.

**3. Redeploy** — Deploy → Manage deployments → edit → **New version**.
Existing deployments don't pick up script changes until you version-bump.

If the `Posters` tab or action doesn't exist yet, the Posters screen just
shows its empty state — nothing else breaks.

## Auto-refresh

Every screen re-fetches from your sheet every 30 seconds in the background
(no flicker — the old data stays on screen until new data arrives). Change
`REFRESH_INTERVAL_MS` in `src/config.js` if you want it faster/slower.

## Notes

- This is entirely read-only — nothing here writes back to the spreadsheet.
- If a screen shows "Couldn't load this," it's almost always one of:
  the Apps Script deployment needs a new *version* (not a new deployment)
  after script edits, or the URL in `src/config.js` is stale/wrong.
- Test the raw JSON in a browser first if something looks off, e.g.
  `YOUR_WEB_APP_URL?action=groupleaderboard` — if that returns clean JSON,
  the problem is in this app, not the script.

# Tutorial HTML

Builds [`tutorials/v4/html/`](../../tutorials/v4/html/index.html): one HTML page with every version 4 tutorial and a screenshot beside each step that has something to see.

There are two parts:

1. **Screenshots.** `shots.mjs` drives a browser through the tutorials, in order, on a scratch copy of Rosters, and saves about 58 screenshots. It changes the scratch data as the tutorials do, so each run starts from fresh data.
2. **The page.** `build.mjs` turns the Markdown tutorials into one page (`page.css`, `page.js`), puts each screenshot at the end of its step, and copies the screenshots to `html/img/`.

The captions and the step each screenshot belongs to are in `build.mjs` (`FIGS`). What each screenshot shows is in `shots.mjs`. Keep the two in step.

## When to run it

- A tutorial's **text** changed: run step 4 only (the page is rebuilt from the Markdown).
- A **screen** in roster-manager changed, or a tutorial's **steps** changed: run every step.

## How to run it

Run everything in the roster-manager development container, with this repository next to roster-manager. The commands assume roster-manager is at `/workspaces/roster-manager` (set `ROSTER_MANAGER` otherwise).

1. Once: `npm install` and `npx playwright install chromium` in this folder.
2. In roster-manager, start the database: `docker compose up -d db redis`. Stop any API on port 8000.
3. Start the scratch copy, the frontend, and take the screenshots (about 6 minutes):

   ```bash
   ./scratch.sh start                      # database rosters_tutorial + API on port 8000
   (cd /workspaces/roster-manager/frontend && npm run dev) &   # UI on port 5173
   npm run shots                           # writes out/shots/*.png
   ```

   `scratch.sh` never touches the development database `rosters`, and `shots.mjs` refuses to run unless the API on port 8000 is the scratch one (`check-api.sh`).
4. Build the page, and look at it at a desktop and a phone width:

   ```bash
   npm run build                           # writes ../../tutorials/v4/html/
   npm run look                            # out/look-*.png; reports sideways scroll and script errors
   ```

5. Stop the scratch copy: `./scratch.sh stop`, and stop the frontend.

Open `tutorials/v4/html/index.html` in a browser to read it. The page loads the Inter font from Google Fonts and, on tutorial 01 only, the diagram library from cdnjs.

## Rules

- The screenshots show the made-up sample data only. Never take them on a database with real people in it.
- The dates are the real workbook dates (January 2027), and the browser uses Australia/Perth and Australian English.

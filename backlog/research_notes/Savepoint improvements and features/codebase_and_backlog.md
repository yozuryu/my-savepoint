# Savepoint codebase and backlog: improvement candidates (as of 2026-12-06)

Scope: the repo at /Users/bambang/projects/personal/gaming-hub (`yozuryu/my-savepoint`), branch `main` at `ebb474fe`, data pulled locally (latest `data` commit 2026-12-05 17:17 UTC). Sources are repo files with line numbers (paths relative to the repo root), local measurements (`wc -c`, `gzip -c | wc -c`, Node one-liners over `data/`), `git log`, and three unauthenticated requests to public CDNs (unpkg, esm.sh, cdn.tailwindcss.com) to see what the pages actually load. No secrets were read, nothing was edited except this file. Effort: S = under half a day, M = 1-2 days, L = more. Confidence: High = read in code or measured; Medium = mechanism read in code, impact inferred; Low = plausible, not verified.

## 1. What does backlog/ list as planned but not done, and is it really open?

### Takeaway
Most backlog items are done. Still open: the `main` history cleanup (a month overdue, the repo is 340 MB packed), pipeline cleanup D2/E3/E4, the per-game share card, and Xbox Mythic (parked on purpose). The backlog index has drifted: it lists finished work as planned and still uses the old `gaming-hub` name.

### Cited Findings
- **README index status:** the index marks #3 "B, C, F done; D, E to do", #5 history cleanup "To do, not before 2026-11-08", #8 share card "Planned", #10 RA wide art "Planned". [backlog/README.md:10-17](backlog/README.md)
- **#10 RA wide art is done but the index says Planned.** The item's own doc says "Admin built (2026-11-05); site: RA profile tiles + backgrounds, hub / Activity Playing tiles, Completions highlights (2026-11-06)". [backlog/ra-art-steamgriddb.md:3](backlog/ra-art-steamgriddb.md). Its two open questions (hotlink vs copies; a Steam `art.json` override for poor store banners) are still open. [backlog/ra-art-steamgriddb.md:84-87](backlog/ra-art-steamgriddb.md)
- **#5 history cleanup (still open, overdue):** the plan is to run `git filter-repo` on generated paths, expecting about 80-100 commits and a few MB. [backlog/history-cleanup.md:3,27-40](backlog/history-cleanup.md). Measured today: `main` has 5,084 commits. 1,449 of them touch `data/steam/games/index.json` and 431 are titled `chore: update data`/`midnight`. `git count-objects -vH` shows size-pack 340.44 MiB, plus 108.68 MiB of garbage (a stray `tmp_pack`) and 45 packs.
- **D1 Firestore removal (done):** no `firestore`/`firebase` left in `scripts/*.js` or `package.json`. Dependencies are only `@retroachievements/api` and `dotenv`. [package.json:36-43](package.json)
- **D2 legacy `games.json` fallbacks (open).** Steam still has "Migration fallback: read old games.json". [scripts/steam-pipeline.js:262-268](scripts/steam-pipeline.js). RA reads and deletes the old file. [scripts/ra-pipeline.js:496-497,520-530](scripts/ra-pipeline.js). build-series also falls back to it. [scripts/build-series.js:25](scripts/build-series.js). `data/ra/games.json` is still listed in [scripts/data-paths.json](scripts/data-paths.json) "paths".
- **D3 package metadata (done):** `homepage`/`repository` now point at `my-savepoint`. [package.json:4-11](package.json)
- **E1 RA `--debug` writes files (done):** DEBUG now gates the playtime, history and game-file writes. [scripts/ra-pipeline.js:637,667,679,709](scripts/ra-pipeline.js)
- **E2 push race (mostly moot):** the data branch is written only by this workflow, one run at a time. The workflow says so in "Only this workflow writes to data… so no rebase". [.github/workflows/fetch-data.yml:203-205](.github/workflows/fetch-data.yml)
- **E3 shared HTTP helper (open).** There are still three separate retry implementations: RA `withRetry` [scripts/ra-pipeline.js:69-75](scripts/ra-pipeline.js), Steam `steamGet`, and Xbox `xblGet` with fixed 2/5/15 s delays [scripts/xbox-pipeline.js:60,105-115](scripts/xbox-pipeline.js).
- **E4 Steam "Profile is not public" counted as a failure (open):** it is still thrown as `TransientError`. [scripts/steam-pipeline.js:353-356](scripts/steam-pipeline.js). The backlog notes 146 such games buried real failures in a full refresh. [backlog/pipeline-improvements.md:110](backlog/pipeline-improvements.md)
- **#8 share card (open):** the planned renderer `assets/sharecard.js` does not exist. The only `navigator.share`/share code is in `memory-card/page.html` (yearly recap, not per game). The design has five open decisions. [backlog/share-card.md:121,221-227](backlog/share-card.md)
- **Overlay stickers and the Fable 5.2 set** are status "Idea, designed". [backlog/share-card.md:166,211](backlog/share-card.md)
- **#7 Xbox Mythic** is parked until OpenXBL exposes it. All three "to find out" checks are unchecked. [backlog/xbox-mythic.md:266-270](backlog/xbox-mythic.md)
- **playtime-and-analytics "Later":** the "Year in review page" is done as Memory Card. "'This week' playtime on the hub cards" is not built as such; the hub has a 7-day bar under Recent activity instead. [backlog/playtime-and-analytics.md:161](backlog/playtime-and-analytics.md); [CLAUDE.md](CLAUDE.md) Hub, "Recent Activity feed"
- **TODO.md is stale:** "Steam — Manual Beaten Flag" proposes a hand-kept `data/steam/beaten.json`. Win conditions and `scripts/build-beaten.js` replaced that, and `data/steam/beaten.json` is now generated output with that same name. [TODO.md](TODO.md); [CLAUDE.md](CLAUDE.md) "Beaten games"
- **manual-todos.md still uses the old repo name:** it links `github.com/yozuryu/gaming-hub` and gives `git remote set-url … gaming-hub.git`. The repo was renamed to my-savepoint on 2026-11-12, and `origin` is `git@github-yozuryu:yozuryu/my-savepoint.git`. [backlog/manual-todos.md:284-301](backlog/manual-todos.md)

### Inferences
- The overdue history cleanup is the biggest unfinished backlog item, but its user impact is low: clones and Actions are already shallow (`fetch-data.yml` checks out `data` shallow on purpose, "fetch-depth 0 would fetch… ~300 MB"). The real cost is the local repo and any full clone. Effort M, one-way (force-push); confidence High that it is still open.
- The README index and TODO.md need a 15-minute refresh (S, High). Otherwise the next planning pass will treat #10 as unstarted and may rebuild a manual beaten flag.
- D2 and E4 are each S and remove misleading log output. E3 (one shared retry helper honouring `Retry-After`) is S-M and also fits the Xbox 429 problem below.

### Gaps
- I couldn't see whether GitHub's displayed repo size matches the local pack size. That needs the GitHub API with credentials, which I didn't call.

## 2. Reliability: what can still silently show stale or wrong data?

### Takeaway
The pipelines are defensive, but the delivery path is not. A crash in a showcase-only build step (Memory Card or series) blocks every data deploy. Xbox has been frozen at 7 Oct with no sign of it on the public site. "Last change" can't tell "didn't play" from "sync broken". The service worker's network-first data path has no timeout and an unbounded cache.

### Cited Findings
- **A showcase build step can block every data deploy.** In the "Assemble site" step, `build-series.js`, `build-beaten.js` and `build-recap.js` run unguarded. Only `render-recap.js` has `|| echo "::warning::…"`. [.github/workflows/deploy.yml](.github/workflows/deploy.yml) (Assemble site: `node scripts/build-series.js _site`, `node scripts/build-beaten.js _site`, `node scripts/build-recap.js _site`, then `RECAP_VIDEO_RENDER=… node scripts/render-recap.js _site || echo …`). GitHub's default bash shell stops on the first failing command, so an exception in the Memory Card page build fails the deploy. The data is committed to `data`, but the site keeps the old data.
- **Deploy retries cover only the artifact race:** up to 3 retries at 30/60/90 s. [.github/workflows/deploy.yml](.github/workflows/deploy.yml) (Deploy, retry 1-3). If every attempt fails, nothing redeploys until the next run with activity or a push. A data run only deploys when it changed data: `deploy: needs.fetch.outputs.deploy == 'true'`. [.github/workflows/fetch-data.yml:217-221](.github/workflows/fetch-data.yml)
- **Xbox is frozen at 2026-10-07:** `data/xbox/profile.json` has `metadata.extractionTimestamp: 2026-10-07T03:47:07Z` (local data pull). The pause is `XBOX_ENABLED: 'false'`. [.github/workflows/fetch-data.yml:53-56](.github/workflows/fetch-data.yml)
- **The paused state shows only in the admin:** chips at [admin/index.html:394,1374,1524,1554](admin/index.html) and `/api/sync-state` at [scripts/admin-server.js:492-496](scripts/admin-server.js). The public Xbox profile only prints "Last change {date}". [profile/xbox/app.js:1265,1276](profile/xbox/app.js)
- **Xbox still looks live elsewhere:** `data/hub/config.json` keeps `platforms.xbox` `visible: true, active: true`, so the hub, Activity, Completions and Analytics include Xbox numbers that are two months old.
- **Xbox 429s get only short retries:** 429 and 5xx are retried at 2/5/15 s, about 22 s in all, with no `Retry-After` handling. [scripts/xbox-pipeline.js:60,82,100,105-115](scripts/xbox-pipeline.js). A failing platform still fails the whole job, which sends the email. [.github/workflows/fetch-data.yml:208-212](.github/workflows/fetch-data.yml). The root CLAUDE.md records 429s on the first request in 5 of about 100 runs on 8-9 Oct. [CLAUDE.md](CLAUDE.md) "Xbox sync is paused".
- **"Last change" can't tell idle from broken:** incremental runs exit before writing when there is no activity. [scripts/steam-pipeline.js:827-834](scripts/steam-pipeline.js). The site labels the timestamp "Last change". [index.html:249](index.html), [profile/steam/app.js:1298](profile/steam/app.js), [profile/ra/app.js:1952](profile/ra/app.js). No file records the last successful check: no `heartbeat`, `checkedAt` or `lastCheck` exists in the pipelines or pages.
- **A midnight run can zero the Steam totals.** Steam has no guard for an empty owned-games answer: `const owned = ownedRes.response?.games ?? []` [scripts/steam-pipeline.js:174-182](scripts/steam-pipeline.js) feeds `stats.totalGames` and `totalPlaytimeHrs`. The playtime log skips an empty list [scripts/steam-pipeline.js:766-767](scripts/steam-pipeline.js), and the baseline carries unseen games over [scripts/lib/playtime.js:64](scripts/lib/playtime.js). But midnight (`--refresh-unlocked-games`) bypasses the activity check and writes `profile.json` anyway [scripts/steam-pipeline.js:826-850](scripts/steam-pipeline.js).
- **The data cache in sw.js has no timeout and no bound.** Data is fetched network-first with no timeout and no `res.ok` check before `cache.put`. Every data URL ever fetched is kept under one `CACHE_NAME`. [sw.js:78-89](sw.js). With 718 Steam, 104 RA and 84 Xbox per-game files (18 MB, 4.5 MB and 3.4 MB on disk), every sheet opened adds to a cache that is only cleared by Refresh app or a `CACHE_NAME` bump.
- **The precache list is out of date:** `PRECACHE` lacks `series/`, `assets/game-sheet.js`, `ra-icon.js`, `subseries.js`, `completions.js`, `activity-ui.js`, `art-fallback.js`/`.webp`, `mobile-nav.js`, `update-notice.js` and the favicons. [sw.js:4-43](sw.js). Code files are stale-while-revalidate one by one. [sw.js:90-104](sw.js)
- **Every CDN script but the import map is unpinned:** `https://unpkg.com/@babel/standalone/babel.min.js` (9 pages) and `https://cdn.tailwindcss.com` (10 pages). [profile/steam/index.html:14,46](profile/steam/index.html). On 2026-12-06 unpkg resolved the Babel URL to `@babel/standalone@8.1.5`, a major version 8. Tailwind resolved to `3.4.17`. The import map pins `react@18.2.0` and `lucide-react@0.263.1`. [profile/steam/index.html:36-44](profile/steam/index.html)
- **Two concurrency groups can drop or stall runs:**
  - Data runs share one group with `cancel-in-progress: false`. [.github/workflows/fetch-data.yml:44-46](.github/workflows/fetch-data.yml). The called deploy, including Chrome renders, runs inside the same workflow run. [.github/workflows/fetch-data.yml:214-221](.github/workflows/fetch-data.yml)
  - Deploys also share the `pages` group. [.github/workflows/deploy.yml](.github/workflows/deploy.yml)
- **Stale site URL in config:** `data/hub/config.json` has `"siteUrl": "yozuryu.github.io/gaming-hub"`, rendered as the hub footer text. [index.html:442,550](index.html). The site moved to `/my-savepoint/` on 2026-11-12. [CLAUDE.md](CLAUDE.md) Bottom navigation
- **Build scripts mistake a flag for the site root:** `build-series.js` and `build-beaten.js` take `process.argv[2]` as the root even when it is a flag. [scripts/build-series.js:10](scripts/build-series.js), [scripts/build-beaten.js:12](scripts/build-beaten.js). `build-recap.js` was fixed to skip `--` args. [scripts/build-recap.js:18](scripts/build-recap.js). An untracked `./--debug/data/hub/recap/index.json` in the working tree is that kind of misfire.

### Inferences
- **Guard the showcase steps (S, High).** Wrap `build-recap.js` with `|| echo ::warning`, as `render-recap.js` already is. Keep `build-series.js` and `build-beaten.js` fatal only if their output is required. This turns a Memory Card bug from "site stops updating" into "Memory Card is a day old".
- **Heartbeat (S, High on the gap, Medium on value).** A pipeline-written `data/hub/status.json`, or a `checkedAt` that changes on every run without touching the per-platform files, would let the hub show "checked 12 min ago" next to "Last change". It would also catch a dead cron-job.org dispatch, for example an expired fine-grained `GH_DISPATCH_TOKEN`. Today the only fallback is the 6-hourly `schedule`. Trade-off: committing every run brings the commit noise back. A deploy-time `version.json`-style stamp avoids that, but only proves a deploy happened.
- **Xbox paused state (S, High).** Either show a "Sync paused since 7 Oct" chip on the Xbox profile and hub cell, or set Xbox `visible: false`. Two months of frozen numbers presented as current is misleading to visitors.
- **Resuming Xbox (S-M, Medium).**
  - Run it at a lower cadence (midnight only, or every 3 h).
  - Honour `Retry-After` and back off longer (60-120 s).
  - Treat a 429 on the first call as "skipped, try next run", not a job failure.
  - That removes the email noise that drove the pause.
- **Pin Babel to an exact version (S, High).** The unpinned URL already moved to Babel 8. A future major or a broken publish would break all nine React pages at once, with no deploy on the owner's side.
- **Steam empty-library guard (S, Medium).** If `owned.length === 0` while the cache knows hundreds of games, abort before writing, like the other profile-level failures. Whether Steam really returns HTTP 200 with `{"response":{}}` here wasn't verified against logs.
- **Service worker (S, Medium):**
  - Add a 3-5 s network timeout that falls back to the cache for `data/`.
  - Skip caching non-OK responses.
  - Cap or prune the per-game file entries: keep N, or don't cache `games/{id}.json`.
  - Refresh the `PRECACHE` list so a cold offline open works.

### Gaps
- Run durations and how often a pending midnight run was cancelled or delayed need the Actions run history. `gh` here is a different account and the brief rules out credentialed API calls, so this wasn't checked.
- Expiry date of the cron-job.org `GH_DISPATCH_TOKEN`: in `.env` and the cron jobs, which I did not read.
- Whether GitHub redirects the old `/gaming-hub/` Pages URL after the rename wasn't tested.

## 3. Performance on a phone: payloads, duplicated logic, repeated fetches

### Takeaway
The biggest phone cost isn't app data. Every React page downloads about 540 KB of Babel standalone and compiles 25-125 KB of JSX on the device, plus the Tailwind play CDN. Lucide comes from esm.sh as the whole icon set and pulls a second React version. In app data, one field (`preview`) is 44% of the Steam index, and three pages download that 1.8 MB file for a handful of fields. Rules the docs say to "keep in sync" exist in 4-9 copies.

### Cited Findings
- **Babel standalone** is loaded on 9 pages via `<script src="https://unpkg.com/@babel/standalone/babel.min.js">`, with `<script type="text/babel" data-type="module" src="./app.js">`. [profile/steam/index.html:46,50](profile/steam/index.html). Measured on 2026-12-06: 2,244,858 bytes raw, 538,196 bytes compressed transfer (v8.1.5). The JSX it compiles on every load: `profile/ra/app.js` 126 KB, `analytics/app.js` 107 KB, `profile/steam/app.js` 96 KB, `profile/xbox/app.js` 94 KB, `activity/app.js` 72 KB (`wc -c`).
- **Tailwind play CDN** (`cdn.tailwindcss.com` → 3.4.17, 407,279 bytes raw) is on 10 pages. It generates CSS at runtime in the browser. Tailwind's docs describe the Play CDN as for development, not production — [Tailwind v3 Play CDN docs](https://v3.tailwindcss.com/docs/installation/play-cdn). Not re-fetched this session; from prior knowledge, Medium confidence.
- **Lucide from esm.sh loads a second React and every icon.** `esm.sh/lucide-react@0.263.1` resolves to `icons.mjs` (319,048 B raw) plus `lucide-react.mjs` (371,894 B raw), and imports `"/react@^18.3.1?target=es2022"`. The import map maps `react` to `esm.sh/react@18.2.0` [index.html:15-20](index.html), [profile/steam/index.html:39-41](profile/steam/index.html). Because the import is an absolute esm.sh path, not the bare `react` specifier, the import map doesn't redirect it: a second React (18.3.x) loads next to 18.2.0, and every icon ships whether used or not. Measured with unauthenticated requests on 2026-12-06.
- **Steam `games/index.json` is 1,827,560 B raw and 324,129 B gzipped** (716 games, 175 with unlocks).
  - Field breakdown: `preview` takes 807,388 B of serialized value bytes, six full achievement objects per game including the 541 games with no unlocks (`apiName`, `displayName`, `unlockedAt`, `iconUrl`, `iconGrayUrl`, `globalPct`).
  - The only frontend use of `preview` is finding the icon of `lastUnlockName`. [profile/steam/app.js:824](profile/steam/app.js), [profile/xbox/app.js:796](profile/xbox/app.js), [scripts/build-series.js:107](scripts/build-series.js)
  - Without `preview`, minified: 253 KB raw and 52 KB gzipped, about 6× smaller (local Node measurement). Xbox's index is 313 KB raw and 74 KB gzipped, with `preview` 142 KB of it.
- **Who downloads the Steam index:**
  - Steam profile, on every tab including Overview. [profile/steam/app.js:1135-1138](profile/steam/app.js). Its doc still says "~200KB". [profile/steam/CLAUDE.md:5](profile/steam/CLAUDE.md), [CLAUDE.md:77](CLAUDE.md)
  - Activity page, only to map icons. [activity/app.js:827-832](activity/app.js). It also downloads the Xbox index for icons. [activity/app.js:815-820](activity/app.js)
  - Analytics. [analytics/app.js:646-647](analytics/app.js)
- **Waterfalls of small files:**
  - Analytics awaits `ra/art.json`, `idle-games.json` and `hidden-games.json` one after another, after the first `Promise.all`, before the history files. [analytics/app.js:653-658](analytics/app.js)
  - `assets/playing.js` awaits `art.json`, `farm-games.json`, `hidden-games.json` and `idle-games.json` in series. [assets/playing.js:117-125](assets/playing.js)
- **Playing fetches files before it filters.** It fetches the full per-game file of every Steam game with a session in the window before applying the minutes threshold. [assets/playing.js:144-158](assets/playing.js). On today's data that is 14 Steam games, 310,772 B raw and 59,307 B gzipped, to read five fields (`total`, `unlocked`, `playtimeForever`, `gameName`, `iconUrl`) that the index already has. The hub's Analytics strip does the same for its farm check. [index.html:1000-1013](index.html)
- **Other sizes (raw / gzip):** `data/hub/series-games.json` 192,767 / 35,650 (hub, phone too), `data/ra/watchlist.json` 279,636 / 29,294, `data/ra/achievements/3.json` 210,468 / 17,342, `changelog.md` 164,334 B (fetched whole by the changelog page). Every other hub file is under 10 KB gzipped.
- **Copies the docs say to keep in sync:**
  - **`xboxImg`, 9 definitions:** [index.html:636](index.html), [admin/index.html:1184](admin/index.html), [series/app.js:20](series/app.js), [assets/game-sheet.js:26](assets/game-sheet.js), [memory-card/page.html:692](memory-card/page.html), [analytics/utils.js:81](analytics/utils.js), [activity/utils/helpers.js:32](activity/utils/helpers.js), [profile/xbox/utils/helpers.js:57](profile/xbox/utils/helpers.js), [completions/app.js:117](completions/app.js)
  - **Farm thresholds, 5 copies** (15 per hour, 10 unlocks): [analytics/utils.js:32-33](analytics/utils.js), [assets/playing.js:39-40](assets/playing.js), [scripts/build-recap.js:23](scripts/build-recap.js), [admin/index.html:2239](admin/index.html), plus literals `g.unlocked >= 10 … > 15` in [index.html:1012](index.html)
  - **`parseTitle`, 6 copies:** [activity/utils/helpers.js:20](activity/utils/helpers.js), [index.html:714](index.html), [profile/ra/utils/helpers.js:38](profile/ra/utils/helpers.js), [completions/app.js:26](completions/app.js), [scripts/build-recap.js:51](scripts/build-recap.js), [analytics/utils.js:69](analytics/utils.js)
  - **`raIcon` placeholder rule, 4 copies:** [assets/ra-icon.js:6](assets/ra-icon.js), [index.html:702](index.html), [scripts/build-series.js:38](scripts/build-series.js), [scripts/build-recap.js:71](scripts/build-recap.js)
  - **`applyProgressView`, 3 copies:** [profile/ra/app.js:110](profile/ra/app.js), [profile/steam/app.js:599](profile/steam/app.js), [profile/xbox/app.js:616](profile/xbox/app.js). [profile/ra/CLAUDE.md:24](profile/ra/CLAUDE.md) says "keep them in sync".
  - **Day-part definitions, 2 copies:** `DAY_PARTS` in [analytics/utils.js:40-45](analytics/utils.js) and a hand copy `PARTS` in [index.html:1079](index.html). Identical today.

### Inferences
- **Highest value per effort: drop or replace `preview` in the Steam and Xbox indexes (S, High).**
  - Write `lastUnlockIcon` (one hash) in `steam-pipeline.js` and `xbox-pipeline.js`, then update the 3 readers.
  - The Steam profile, Activity and Analytics each go from about 324 KB to about 52 KB gzipped for the Steam index, and phones parse 1.8 MB less JSON.
  - Then Playing and the hub's farm check could read the slim index instead of 14+ per-game files, or the pipeline could put those 5 fields into `playtime/{YYYY}.json` `games{}`.
- **Pin Lucide and dedupe React (S, High on the mechanism, Medium on the saving).** Use `lucide-react@0.263.1?deps=react@18.2.0` or `?external=react`, and `?exports=` the icons used, or self-host one ESM file at deploy. That removes a second React copy and most of about 690 KB raw of icon code.
- **Precompile JSX at deploy (M, High on the saving).** `deploy.yml` already runs Node over `_site`. A deploy-time transform of each `app.js` with Babel, swapping `type="text/babel"` for `type="module"`, keeps "no build step" for local work, since local dev could keep in-browser Babel. It removes about 540 KB of download and the on-device compile, likely several hundred ms on a mid-range Android, not measured here. The same applies to Tailwind: a deploy-time Tailwind CLI pass would emit static CSS (M). Both are deliberate stack choices in CLAUDE.md ("no bundler"), so this is a decision for the owner, not a bug.
- **Parallelise the serial awaits (S, High).** Use one `Promise.all` in `analytics/app.js:653-658` and `assets/playing.js:117-125`. That saves 3-4 round trips on cellular.
- **One shared rules module (M, High on the duplication, Medium on the payoff).** Put `assets/rules.js` (ESM) next to `assets/ra-icon.js` with the farm thresholds, `xboxImg`, `parseTitle`, the RA placeholder rule and `DAY_PARTS`. The hub already loads modules with `import()` (CLAUDE.md, Hub "Playing section"). Node scripts can `await import()` it. That collapses 25+ copies to 1. Changing the farm threshold today means editing 5 places, one of them bare numbers.
- **`changelog.md` (S, Low priority).** At 164 KB and growing about 5 KB per release, the changelog page could fetch a split or only the recent part. Low priority.

### Gaps
- No on-device timing (Babel compile, Tailwind JIT, time to first paint) was measured. The 450 px iframe check in CLAUDE.md needs a running server, which the brief excluded.
- The Tailwind CDN's compressed transfer size didn't come back (curl printed 0), so only the raw size is cited.

## 4. Consistency: features on one platform but not the others, and pages missing required patterns

### Takeaway
Only a few gaps are left, and they are mostly documented: Xbox has no sub-series and no playtime-driven features, and RA icons get picked stand-ins while the other platforms need none. The rest is doc drift: size claims and the site URL are out of date, and one "Loading…" string breaks the house rule.

### Cited Findings
- **Sub-series on profiles:** `SubFold`/`SubChips`/`SubStrip` appear twice each in `profile/ra/app.js` and `profile/steam/app.js`, and 0 times in `profile/xbox/app.js` (grep counts). The docs say "Xbox series don't support them yet". [CLAUDE.md:278](CLAUDE.md)
- **Xbox has no playtime (data-source limit):** OpenXBL `stats` is null, so there are no Hours stats or sort, and Xbox is out of Playing and the playtime side of Analytics. [profile/xbox/CLAUDE.md:14](profile/xbox/CLAUDE.md); [CLAUDE.md](CLAUDE.md) "Playing" ("RA and Steam only")
- **Shared pieces are on all three profiles:** `CompletionsPanel`, `useSwipeTabs`, `tabPeeks`, `ovUnlocks`, `useAnimatedHeight`, `vtoggle` and `ActivitySummary` each appear on RA, Steam and Xbox (grep counts 2-4 each).
- **Every page uses the motion classes and skeletons** (grep counts of `anim-`/`motion-fade` and `shimmer`/`skeleton`):

  | Page | Motion | Skeleton |
  |---|---|---|
  | `index.html` | 7 | 48 |
  | activity | 16 | 17 |
  | analytics | 9 | 5 |
  | changelog | 6 | 3 |
  | completions | 4 | 6 |
  | series | 5 | 1 |
  | RA profile | 30 | 38 |
  | Steam profile | 26 | 26 |
  | Xbox profile | 26 | 26 |

  `series/app.js` has a single skeleton reference.
- **House-rule breach:** the rule is "Every load state uses a shimmer skeleton, never 'Loading…' text". [CLAUDE.md](CLAUDE.md) Motion. Yet [assets/mobile-nav.js:353](assets/mobile-nav.js) renders `<span class="mnav-popup-loading">Loading…</span>` in the Profile popup while `config.json` loads.
- **Doc drift:**
  - The Steam index is described as "~200KB". [CLAUDE.md:77](CLAUDE.md), [profile/steam/CLAUDE.md:5](profile/steam/CLAUDE.md). It is 1.8 MB raw and 324 KB gzipped today.
  - `siteUrl` still says `gaming-hub` (section 2).
  - The root CLAUDE.md is 89,817 bytes. It changed in 88 of the commits since 2026-11-01. [CLAUDE.md](CLAUDE.md), `git log --since=2026-11-01 --name-only`
- **Platform rules that differ but match their data:** Steam art is banners while RA/Xbox use squares/posters, and the Completions panel shape follows that. [CLAUDE.md](CLAUDE.md) Profile tabs, Completions

### Inferences
- **Xbox sub-series (S-M, Medium).** Mostly wiring `assets/subseries.js` into `profile/xbox/app.js` plus the admin's Xbox Series editor. Low value while Xbox sync is paused and `data/xbox/series.json` is 800 bytes.
- **Doc drift fixes (S, High).** Fix the "~200KB" claims and the `siteUrl`. The 90 KB root CLAUDE.md is itself a maintenance cost: it is loaded into every agent session and edited with most changes. Moving the Memory Card section (the longest) to `memory-card/CLAUDE.md` would follow the per-page pattern already used. Medium value.
- **mobile-nav "Loading…" (S, High).** Swap it for a skeleton pill, or prefetch `config.json` at nav init.

### Gaps
- I didn't check the 450 px layouts visually (no server run). Info-text-rule compliance ("never a grey sentence") needs a visual pass, not grep.

## 5. Tests and safety nets

### Takeaway
There is no automated check of any kind: no tests, no lint, no syntax check, and no smoke test in CI. A broken `app.js` or a bad data shape is found by the owner on the phone. Of 94 `fix:` changelog entries, the largest groups are art/icon fallbacks (13), timezone/day-boundary bugs (9) and counts/totals (7). Most of these sit in pure functions that `node:test` could cover cheaply.

### Cited Findings
- **No test or lint setup:** `package.json` scripts have no `test`/`lint`, and `devDependencies` is only `sharp`. [package.json:16-43](package.json). There are no `*.test.js`, `*.spec.js`, ESLint or Prettier configs in the repo (find). Neither workflow has a test step. [.github/workflows/fetch-data.yml](.github/workflows/fetch-data.yml), [.github/workflows/deploy.yml](.github/workflows/deploy.yml)
- **Changelog tally:** `grep -c '^- fix:' changelog.md` gives 94 fix, 236 new and 346 improved entries. Keyword counts within fix entries:
  - icon/banner/art/image/picture: 13
  - timezone/local day/UTC/midnight: 9
  - count/total/number: 7
  - blink/flash/jump/pop: 6
  - skeleton/shimmer/loading: 5
  - beaten/win condition: 4

  The timezone fixes include "RA dates no longer off by 7 hours for UTC+7 viewers", "Streak missed today late at night in UTC+ timezones" and "Today / Yesterday / Nd ago labels count calendar days in your timezone". [changelog.md](changelog.md)
- **Recent git churn and reverts:** 170 non-data commits since 2026-11-01. Reverts include "Revert 'fix(steam): family library games…'", "Revert 'fix(ra): profile header blurs…'", "revert: remove the sheet bar fill animation", "Revert 'chore(data): move pipeline output to a data branch…'", plus a temporary "debug: ?dbg switch to bisect the sheet blink on Android". The same fix was committed twice (`b6c246e6` and `6cee2325`, both "fix(steam): family library games in the play log…"). `git log --oneline`
- **Already-pure modules that tests could cover:** `scripts/lib/playtime.js` (`diffPlaytime`, `writePlaytimeFiles`), `scripts/lib/win-conditions.js` (`beatenBy`), `scripts/lib/history.js`, `assets/time.js` (`toDate`, `dayKey`, `addDays`), `computeStreak` in `assets/activity-ui.js`, and `FARM_*` in `analytics/utils.js`. [scripts/lib/playtime.js:41-132](scripts/lib/playtime.js), [assets/time.js:14-48](assets/time.js)
- **Chrome is already on the deploy runner:** it runs headless Chrome (`render-recap.js` waits for `body[data-ready="1"]` and writes blank pictures on a script error). [CLAUDE.md](CLAUDE.md) Memory Card "Share pictures"

### Inferences
Cheapest safety nets, in order of value per effort:
1. **(S, High) A JSX syntax gate in `deploy.yml`:** `npx @babel/cli` (or `esbuild --loader=jsx`) over each `app.js` and `assets/*.js`, failing the deploy before upload. Today a typo ships to the phone and blanks a page. If JSX precompilation (section 3) is adopted, this comes for free.
2. **(S-M, High) `node --test` for the pure functions,** using fixtures from today's data:
   - `toDate` on RA `YYYY-MM-DD HH:MM:SS` strings across UTC+7 midnight
   - `dayKey` and the streak in UTC+7 / UTC-5
   - `diffPlaytime` merge, minimum-length, negative-delta and unknown-game cases
   - `beatenBy` or/and cases

   These cover the 9 timezone fixes and the playtime rules, which the root CLAUDE.md says to "check against real data before shipping".
3. **(S, Medium) A post-pipeline sanity check** before the commit step in `fetch-data.yml`. Fail if a platform's game count drops more than 20%, if hours fall to 0, or if a JSON file won't parse. This catches the empty-Steam-library case and API shape changes.
4. **(M, Medium) A headless smoke test after `_site` is assembled:** load each page at 450×900 in the Chrome the deploy already installs, fail on uncaught console errors or on a page that never leaves its skeleton. This would also catch CDN breakage such as an unpinned Babel major. Visual diffing is L and probably not worth it for a single-owner site.
5. **(S) Pin CDN versions,** so a "safety net" doesn't have to catch someone else's release.

### Gaps
- The changelog themes come from keyword grep over one-line headlines, so the buckets overlap and are approximate. Mapping each fix to its root cause would need reading every entry.
- I didn't check whether the template (`yozuryu/savepoint`) or its two copies have any CI that could be shared.

### Consolidated candidate list (ranked by value / effort)

| # | Candidate | Where | Effect for the user | Effort | Confidence |
|---|---|---|---|---|---|
| 1 | Replace `preview` with one `lastUnlockIcon` in the Steam/Xbox indexes | steam-pipeline.js, xbox-pipeline.js; readers at profile/steam/app.js:824, profile/xbox/app.js:796, build-series.js:107 | Steam profile, Activity and Analytics download ~52 KB instead of ~324 KB gzipped | S | High |
| 2 | Pin Babel (now resolving to 8.1.5) and Tailwind to exact versions | 9-10 `index.html` files | No surprise breakage from a CDN release | S | High |
| 3 | Guard `build-recap.js` (and decide on build-series/beaten) in the deploy | deploy.yml Assemble site | A Memory Card bug no longer freezes all data | S | High |
| 4 | Show Xbox as paused, or hide it | profile/xbox/app.js:1265, hub, config.json | Visitors stop seeing 7 Oct data as current | S | High |
| 5 | JSX syntax gate + `node --test` for time / playtime / win conditions | package.json, deploy.yml | Catches the recurring timezone/count bugs and typos before the phone does | S-M | High |
| 6 | Lucide from esm.sh: `?deps=react@18.2.0` / `?exports=` | import maps | One React instead of two, a few hundred KB less | S | High (mechanism) |
| 7 | Parallelise serial awaits; Playing and hub farm check read the index, not per-game files | analytics/app.js:653-658, assets/playing.js:117-145, index.html:1000-1013 | Faster Playing on the hub and Activity | S | High |
| 8 | Service worker: data fetch timeout, no caching of non-OK responses, bound the per-game cache, refresh PRECACHE | sw.js:4-43, 78-89 | No long hangs on weak signal; storage doesn't grow forever | S | Medium |
| 9 | Heartbeat ("checked N min ago") separate from "Last change" | pipelines + hub header | Tells idle apart from broken sync | S-M | Medium |
| 10 | Steam empty owned-games guard | steam-pipeline.js:174-182 | No day of "0 hours" after a Steam hiccup at midnight | S | Medium |
| 11 | Xbox resume plan: lower cadence, Retry-After, 429 = skip | xbox-pipeline.js:60-115, fetch-data.yml | Xbox data flows again without failure emails | S-M | Medium |
| 12 | One shared rules module (farm, xboxImg, parseTitle, raIcon, DAY_PARTS) | 25+ copies listed in section 3 | Rule changes land everywhere at once | M | High |
| 13 | Precompile JSX (and Tailwind) at deploy | deploy.yml | About 540 KB less JS and no on-device compile per page | M | High (size), Low (ms) |
| 14 | History cleanup (filter-repo) | backlog/history-cleanup.md | Smaller repo, faster full clones | M | High (still open) |
| 15 | Backlog hygiene: README #10 status, TODO.md, manual-todos URLs, "~200KB" docs, `siteUrl` | backlog/README.md:17, TODO.md, config.json | Correct plans and footer | S | High |
| 16 | D2 legacy `games.json` removal; E4 "not public" as a skip; shared retry helper (E3) | steam/ra pipelines, build-series.js:25, data-paths.json | Cleaner logs, less dead code | S | High |
| 17 | Xbox sub-series | profile/xbox/app.js, admin | Parity with RA and Steam | S-M | Medium (low value while paused) |
| 18 | mobile-nav "Loading…" → skeleton | assets/mobile-nav.js:353 | Matches the house rule | S | High |
| 19 | Per-game share card (backlog #8) | backlog/share-card.md | New feature, designs approved | L | High (still open) |

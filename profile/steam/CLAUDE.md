# Steam Profile — Page Context

**Two designs on one page:** everything below is the current one. The Preview switch (on the hub) picks `assets/console-preview.js`, fed by `con` / `pvGames` in `app.js`; see the root CLAUDE.md, "Preview build". When you change what this page loads, check that the preview still gets it.

## Data Sources
- `../../data/steam/profile.json` — fetched on mount
- `../../data/steam/games/index.json` — fetched when any game tab opens (~200KB, no `achievements[]`)
- `../../data/steam/games/{appId}.json` — lazy-fetched per game when user opens achievement modal (`handleViewDetails`)
- `../../data/steam/art.json` — pictures picked on SteamGridDB where Steam has none (root CLAUDE.md "Steam art picks"), awaited before the profile is shown
- `../../data/steam/backlog.json` and `unplayed.json` — fetched when the Backlog tab first opens
- `../../data/steam/achievements/1–4.json` — all four fetched when Activity tab opens (the heatmap is built in the browser from these chunks, in the viewer's timezone); the timeline reveals them one at a time (`shownChunks`) via IntersectionObserver

## Completions
- The shared `CompletionsPanel` (`assets/completions.js`, see the root CLAUDE.md "Profile tabs"), `shape="wd"`: store banners (`header.jpg`), 3 per row; Latest's art is `library_hero.jpg`, falling back to the banner
- `completionItems`: Perfect games (`profileData.perfectGames`, fact = the last achievement and its rarity) then beaten-only games (win conditions, fact = the win-condition achievement). Beaten games come from `../../data/steam/beaten.json` (built at deploy, see Beaten games in the root CLAUDE.md). Skeleton until it's in (`beatenLoaded`). Tapping a game opens it through `openGameById` (the games index, like `?game=`)

## Tabs
Six tabs: **Overview** (User, the default) · **Recent** (Clock) · **Progress** (BarChart2) · **Backlog** (ListOrdered) · **Series** (Layers, only with a series of 3+ owned games) · **Activity** (Activity), in the shared `TabBar` (`assets/tabs.js`)

- Tab state persists in URL: `?tab=progress`
- Overview holds what used to sit above the tabs: Last Played (`GameListRow` with the game's latest unlock as its `extra` line), Recent unlocks (plus the `ovUnlocks` rows with rarity % on wide screens), User Stats as `StatTiles` (header numbers left out), Year vs year (`YearVsYear p="steam"`, Finished from `completionItems`, waits for `beatenLoaded`; root CLAUDE.md "Profile tabs"), Completions; on ≥1024px stats, Year vs year and Completions sit in the right rail. `games/index.json` loads on every tab, Overview included; sticky bar and swipe as on RA
- Recent: a search over every game in `games/index.json`, newest played first (up to 50); empty = Steam's recently played list. Searches ignore accents and case (`fold()`)

## Backlog tab
`BacklogTab` (root CLAUDE.md "Backlog"): the queue from `backlog.json` joined with the games index (time played, unlocks) and `seriesData` (the series name on the first game's card); finished games (all achievements, or in `beatenMap`) and the ones in the Playing group (`backlogPlaying()`, loaded with the tab: the play log, achievement chunk 1 and the files of queued games played lately) left out. The first is `.bl-hero` (`library_hero.jpg`, then the banner), the rest `.bl-row` (rank, banner, name, time played or note or Not started, hours on the right, a progress line along the bottom once something is unlocked). Folded to the first 5 (`BL_FOLD`): **Show all N** / **Show less** (`.cmp-more.bl-fold`) under the rows; Show less scrolls the section back into view when its top had scrolled away. On desktop the open list keeps the art card at its folded height (measured on opening, `--bl-h`) and sticky beside the rows (`.bl-top.open`), instead of stretching with them. **Never played**: `unplayed.json` as `.bl-tile`s (banner + name), 3 per row on phones, 4 on tablets, 6 on desktop, batches of 30 (`BL_POOL`, `assets/batch.js`), search (`fold()`) and the Achievements toggle (`stats`); the heading's count follows them (`283 of 480` with a filter on, `480 of 1,308 owned` without) and so does the search placeholder; a queued game gets a `#N` badge. Every game opens through `openGameById`: a played game its sheet here, a never-played one the shared sheet ("Never played", store link). Skeleton until the index, both files and `beaten.json` are in. Styles: the Backlog block at the end of `assets/ui.css`. Empty queue: a short empty state, the pool still shows

## Completion Progress Filters
- Shared `ProgressFilterBar` + `applyProgressView()` (duplicated in RA and Steam `app.js` — keep them in sync)
- **Views** (first match wins, completed games excluded): **Nearly there** = 75%+ done, fewest achievements left first (ignores recency on purpose) · **In progress** = under 75%, played in the last 30 days, most recent first · **Abandoned** = under 75%, not played for 30+ days (or never), most recent first · **All** = everything, with the sort options and a **Perfect** toggle (hidden by default)
- Sort buttons only appear in the All view; the other views have a fixed order and show a one-line rule instead
- Mobile: views are a full-width 4-column segmented control; sort is a native `<select>` (chips on desktop)
- All-view sorts: `PROGRESS_SORTS` in `utils/constants.js` (Completion, Hours, Last Played)
- **Batches:** 40 games, then more as you scroll with the meter (`assets/batch.js`, same as RA and Xbox); back to the first batch on any filter, sort, search or view change. All was 159 games, 11,556px at 450px; 3,283px now

- All tabs use `#66c0f4` (blue) — no gold accent tabs on Steam

## Game list: list / tiles
Recent Games and Completion Progress render `GameListRow` (full store banner, title, playtime · last played, count + bar, hero art faded on the right, status stripe) or `GameTile` (banner uncropped on top, last played, title, bar, count + playtime, status colour on the bottom edge), switched by `ViewToggle` and `useGameView()` (`assets/game-view.js`, `localStorage['gh:gameView']`, shared with RA and Xbox). Styles are the `.glist/.grow/.gtiles/.gtile` classes in `assets/ui.css`. Both only need `games/index.json` fields; full achievement data loads when the sheet opens.

## Store banners
- `headerUrl(appId)` (`utils/helpers.js`) returns the moved address when the games index has one (`setMovedHeaders`, called when the index loads), else the fixed `header.jpg`; banner `<img>`s use `bannerError(appId)`, which tries the hero art once before hiding. See the root CLAUDE.md, Steam pipeline

## Achievement Modal
- `handleViewDetails` checks `gameDetails[appId]` cache first
- If not cached: opens the modal right away with `loading: true` (header from the card's index data, `ModalListSkeleton` in place of the filter bar + list), fetches `games/{appId}.json`, caches it, then fills the same modal (skipped if it was closed meanwhile). The panel height animates from the skeleton to the list (`useAnimatedHeight`)
- Fallback: opens modal with index data (no achievements) if fetch fails
- Do not change the modal game banner (`w-32 h-16` image) — previous attempts to resize it were rejected
- The modal shell is the shared sheet (`assets/sheet.js` `useSheet`, `.sheet-*` in `assets/ui.css`): bottom sheet below `md` (drag the header down to close), centred dialog from `md`. Header art: `library_hero.jpg`, falling back to `header.jpg` (`useArtSrc`)
- **Sheet extras** (`assets/sheet-extras.js`, root CLAUDE.md "Game sheet"): `SheetHead` gets `moreStats()` (sessions, avg, per unlock; no idle: the header shows Last played), `SeriesRow` sits under it, and the list is `SheetList` (How it went with "Perfect" and lifetime `playtimeForever`, Rarity, Sessions, left easiest first, unlocked newest first). Unlocked rows have a tier-coloured border (silver on the win condition) and `tier · pct%` label; left rows get `TierPct`; locked rows are no longer dimmed. `rarityLabel` / `rarityBorderColor` in `utils/helpers.js` use the five tiers (Common `#546270`)
- Profile header: the most recently played game's hero art blurred behind it (`HeaderArt`)

## Series
- `data/steam/series.json` (hand-made in the admin, Steam → Series; same shape as RA's: `{ id, name, gameIds, showProgress, coverGameId }`, ids are appIds). The tab only appears when a series has `SERIES_MIN` (3) of its games in `games/index.json`
- `buildSeries()` → cards (`.scard`, store banner as `.scard-cover.banner`, hero art behind, `.smooth` = no pixelated scaling) and `SeriesSheet` (the shared `SheetHead` with status tags and the Games meter; hours played · achievements · %, latest unlock from the index's `lastUnlockName`, its icon from the index `preview` (which always holds the newest unlocks), groups In progress · Perfect · Beaten · Not started · No achievements). Beaten = the win-condition games (`beatenGames`). Perfect games use `PerfectRow` (`.smast` band: `perfectGames[].completedAt` and the last achievement unlocked, which is not the rarest). Opening a game sets `seriesBack`; `AchievementModal` then shows `.sheet-back`
- **Share** (in the series sheet header once something is started): `ShareButton spec={seriesShare(…)}` (`assets/sheet.js`), the series share cards for the series or the picked sub-series (root CLAUDE.md "Share cards")
- **Sub-series** (`groups` on a series, see Shared Series in the root CLAUDE.md): `buildSeries()` builds each with `buildSeriesCard()` on its games (no 3-game minimum), plus Other; `SubFold` in the list, `SubChips` / `SubStrip` in the sheet, the picked one kept as `__sub` on the card, so `seriesBack` returns to it
- Same code in the Xbox page (keep them in step), RA's version in `profile/ra/app.js`

## Activity tab
Same design as the Activity page, from `assets/activity-ui.js`: `ActivitySummary` (folded by default on phones: the last 14 days' unlocks and games and the 14 days as bars; open: past-year numbers, the 14 days with streak tiles, this page's heatmap), sticky `DayHead`s under the tab bar (`.tl-tabs`), one `RunCard` per run of unlocks in one game (art band, icon, title, time range, trophy count; long runs fold after 4) with `UnlockRow`s. Rows show rarity % in the tier colour; the strip art is `library_hero.jpg`, else `header.jpg`. The hooks sit above the early loading / empty returns (React error #310 otherwise)

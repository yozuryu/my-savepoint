# Xbox Profile — Page Context

Built from `profile/steam/` and kept structurally parallel to it. When changing shared behavior (Progress views, Completions panel, tabs, Activity tab), check whether the Steam page needs the same change.

**Two designs on one page:** everything below is the current one. The Preview switch (on the hub) picks `assets/console-preview.js`, fed by `con` / `pvGames` in `app.js`; see the root CLAUDE.md, "Preview build". When you change what this page loads, check that the preview still gets it.

## Data Sources
- `../../data/xbox/profile.json` — fetched on mount (profile, stats, recentlyPlayed, perfectGames)
- `../../data/xbox/games/index.json` — fetched when any game tab opens (no `achievements[]`)
- `../../data/xbox/games/{titleId}.json` — lazy-fetched when the achievement modal opens (`handleViewDetails`): the modal opens at once with `loading: true` (skeleton list) and fills in when the file arrives, its height animating (`useAnimatedHeight`), same as Steam
- `../../data/xbox/achievements/1–4.json` — all four fetched when Activity tab opens (the heatmap is built in the browser from these chunks, in the viewer's timezone); the timeline reveals them one at a time (`shownChunks`) via IntersectionObserver
- `../../data/xbox/beaten.json` — beaten games (win conditions edited in admin → Xbox → Win Conditions, worked out at deploy by `scripts/build-beaten.js`)

## Differences from the Steam page
- IDs are `titleId`, not `appId`
- **No playtime** (OpenXBL has none): no Hours stats or sort. Cards and "Most Recently Played" show gamerscore (`earned / total G`) and last played instead
- Achievement icons are **full URLs** in the data (no hash → URL helper); locked icons are the same image with `grayscale`
- **Images follow RA, not Steam** (Steam uses wide art only because it has no square game art): list row icon (44px), tile icon, modal header (64px), Most Recently Played (56px) and Completions use the square box art `iconUrl`; the wide `heroUrl` is the faded row background, the blurred tile background, the blurred modal and profile header background
- Game lists: same list / tiles views as Steam (`GameListRow` / `GameTile`, `useGameView()`), with gamerscore where Steam shows playtime. The modal is the shared sheet (`assets/sheet.js`)
- **Always wrap Xbox image URLs in `xboxImg(url, width)`** (`utils/helpers.js`). Originals are huge (box art up to 2160², achievement art 1920×1080, avatar 1080²); `xboxImg` asks the image server for ~2× the display width. `images-eds` only accepts widths 64/128/150/200/208/300/424 (others return HTTP 400), so it snaps up to one of those. The full Progress tab went from ~120 MB of images to ~5.5 MB
- Completions: the shared `CompletionsPanel` (`assets/completions.js`), `shape="pt"`: the title's poster (`posterUrl` from the games index, box art when missing), 4 per row, 3 rows in the open box; Latest shows the square box art (`coverShape: 'sq'`), the hero behind and gamerscore. Skeleton until the win conditions and the games index are in. Xbox 360 posters (`devices` has `Xbox360`) are padded black at the bottom of the file (6–9%; measured on all 11): `ext: true` fades the art out above it and fills the space with a blurred, enlarged copy (`.ext` in ui.css). Only 360 titles: modern posters that look dark at the bottom are artwork, not padding. Same `completionItems` / `openGameById` as Steam
- Game links go to xbox.com search (`xboxSearchUrl`) — OpenXBL gives no store product ID
- Profile link: `xboxProfileUrl(gamertag)`. No online status
- 100% label is **Completed** (not Perfect); Beaten is silver like everywhere else
- Each achievement shows its gamerscore (`10G`) in the modal and Activity timeline
- **Xbox 360 titles** (`partial: true`): the data only has unlocked achievements, so `withPlaceholders()` adds one "Locked achievement" row per missing achievement (lock icon, no gamerscore/rarity) in the modal and fills the card's 6-icon preview strip. Placeholders are created in the page, not stored in the data files
- **Sheet extras** (`assets/sheet-extras.js`, root CLAUDE.md "Game sheet"): `SeriesRow` under the header and the list through `SheetList` (How it went with "Completed", unlocks instead of hours; Rarity; left easiest first, placeholders last with no %; unlocked newest first). No Sessions and no header more row: Xbox has no playtime. `rarityLabel` / `rarityBorderColor` in `utils/helpers.js` use the five tiers
- Progress sorts (`utils/constants.js`): Completion, Gamerscore, Last Played
- Progress comes in batches of 40 like Steam's (`assets/batch.js`); with fewer games than that there's no meter

## Colors
- Same section scheme as RA and Steam: **blue `#66c0f4`** for general sections (Most Recently Played, User Stats, Activity), links and filter chips; the tab bar's active icon and underline are Xbox green; **gold `#e5b143`** for achievement sections (Recent unlocks, Completions)
- Overview: Year vs year (`YearVsYear p="xbox"`, no Hours row; root CLAUDE.md "Profile tabs") between User Stats and Completions, hidden while neither this year nor last has an unlock or a finish (the case since 2025: history ends in 2024)
- Overview on ≥1024px: User Stats, Year vs year and Completions in the right rail; Recent unlocks adds the `ovUnlocks` rows (gamerscore, icons through `xboxImg`) from chunk 1, as on RA
- Heatmap: same blue ramp as Steam, gold peak
- Xbox green `#52b043` (`XBOX_GREEN`) only marks Xbox: avatar border here; elsewhere the hub card, activity feed border, Activity-page Xbox filter, changelog section
- Status colors: completed gold, beaten silver `#b8c4ce`, in progress blue

## Series
- `data/xbox/series.json` (hand-made in the admin, Xbox → Series; same shape as RA's: `{ id, name, gameIds, showProgress, coverGameId }`, ids are titleIds). The tab only appears when a series has `SERIES_MIN` (3) of its games in `games/index.json`
- `buildSeries()` → cards (`.scard`, the square title icon, hero art behind, `.smooth` = no pixelated scaling) and `SeriesSheet` (the shared `SheetHead` with status tags and the Games meter; gamerscore · achievements · %, latest unlock from the index's `lastUnlockName`, groups In progress · Completed · Beaten · Not started · No achievements). Beaten = the win-condition games (`beatenGames`). Completed games use `CompletedRow` (`.smast` band: `perfectGames[].completedAt` and the last achievement unlocked, which is not the rarest). Opening a game sets `seriesBack`; `AchievementModal` then shows `.sheet-back`
- **Share** (in the series sheet header once something is started): `ShareButton spec={seriesShare(…)}` (`assets/sheet.js`), the series share cards for the series or the picked sub-series (root CLAUDE.md "Share cards")
- **Sub-series** (`groups` on a series, see Shared Series in the root CLAUDE.md; Final Fantasy and Souls have them): same as the Steam page: `buildSeries()` builds each with `buildSeriesCard()` on its games (no 3-game minimum), plus Other; `SubFold` in the list, `SubChips` / `SubStrip` in the sheet, the picked one kept as `__sub` on the card, so `seriesBack` returns to it
- Same code as the Steam page (keep them in step), RA's version in `profile/ra/app.js`

## Activity tab
Same design as the Activity page, from `assets/activity-ui.js`: `ActivitySummary` (folded by default on phones: the last 14 days' unlocks and games and the 14 days as bars; open: past-year numbers, the 14 days with streak tiles, this page's heatmap), sticky `DayHead`s under the tab bar (`.tl-tabs`), one `RunCard` per run of unlocks in one game (art band, icon, title, time range, trophy count; long runs fold after 4) with `UnlockRow`s. Rows show gamerscore and rarity %; the strip art is the index `heroUrl` (`gameArt`), else the blurred icon. The hooks sit above the early loading / empty returns (React error #310 otherwise)

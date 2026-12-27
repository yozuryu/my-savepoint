# Series — Page Context

**Two designs on one page:** everything below is the current one; the Preview switch (on the hub) picks `preview.js` (fed by `c` in `app.js`). See the root CLAUDE.md, "Preview build".

The shared series page: series across RA, Steam and Xbox (root CLAUDE.md "Shared Series").

## Data
- `../data/hub/series-games.json` for the cards and the series sheet (built by `scripts/build-series.js`)
- A game's own file (`../data/{ra,steam,xbox}/games/{id}.json`) when it's opened
- `?open=<series id>` opens that series' sheet on load (the hub cards link this way)

## Display
- Same pieces as the profile Series tabs (`.scard`, `.slist`, `.ssheet-*`, `.grow` in `assets/ui.css`): search, sort (Name, Most progress, Last played (default), Most games), All / Started / Not started
- **Batches:** 12 cards, then 12 more as you scroll with the meter under them (`assets/batch.js`); back to the first batch on a sort, filter or search change. `SeriesCard` and `SubFold` take a class for the fade of later batches. 37 cards were 5,853px at 450px, now 2,226px. `?open=` finds the series in all cards, not just the shown ones
- Card: cover game's icon (Steam: banner), name, games · platform split (icon + count), started / completed / beaten, %, last activity, bar, icon strip (`.smooth`: mixed sources, no pixelated scaling)
- Sheet: the shared `SheetHead` (cover, name, games and the platform split, status tags, achievements and hours played, %, the Games meter; height animates), then "Latest unlock" (the newest `last` across the series' games, any platform; tapping it opens that game) and groups In progress · Completed · Beaten · Not started · No achievements. Rows show the platform icon, console (RA) or platform, playtime, last played. A row with `sheet` set (built by `build-series.js`: played RA games with a set, Steam / Xbox games with achievements) opens the shared `GameSheet` (`assets/game-sheet.js`, root CLAUDE.md "Game sheet") on this page: one list for all three platforms (icon, name, description, points / gamerscore, rarity, Hardcore, unlock date; All / Unlocked / Locked; Xbox 360's unlisted locked count), a back pill to the series, and "Full details ›" to the profile sheet (`?game=`). The header's points / gamerscore and RA progression come from the game's `pts` / `prog` in `series-games.json`, so it doesn't change when the list loads; the panel height animates (`useAnimatedHeight`). Every row opens it, RA want-to-play games too (header from the want-to-play list, no achievement list). Row styles `.gach*` in `assets/ui.css`
- The `GameSheet` here has the shared sheet extras (How it went, Rarity, Sessions, left / unlocked groups, the header more row; root CLAUDE.md "Game sheet") but not the series row (`seriesRow={false}`): the page is the series
- **Sub-series** (`groups` in `series-games.json`, root CLAUDE.md "Shared Series"): `buildCards` gives a series `subs` (the same `buildCard` on each group's games, plus Other); the list wraps its card in `SubFold`; the sheet takes `__sub` on the opened card (`onScope` sets it), shows `SubChips` under the header and `SubStrip` on All, and scopes header, Latest unlock and games to the sub-series. `?open=<id>&sub=<group id>` opens one; search matches sub-series names
- **Share** (`ShareButton spec={{ kind: 'series', id, sub }}` in the sheet header, once something is started): the series share cards (root CLAUDE.md "Share cards", `assets/share-series.js`), scoped to the sub-series picked
- Xbox images go through `xboxImg()` (copied here, as on every page)
- The bottom nav marks Home active (`assets/mobile-nav.js`): series is reached from the hub

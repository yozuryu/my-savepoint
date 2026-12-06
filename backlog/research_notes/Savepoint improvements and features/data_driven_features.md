# Data-driven features: what the owner's real data supports that Savepoint doesn't show yet

Scope and method. All numbers below were computed with throwaway node scripts over the pipeline output pulled with `npm run data:pull` on 2026-12-06 (data branch commit `643c1746`, "update data (steam) 2026-12-05 17:17 UTC"). "Now" = 2026-12-06 00:00 Asia/Jakarta. Time-of-day and day numbers use Asia/Jakarta (UTC+7, no DST). Unless a line says otherwise, Steam numbers leave out the 4 achievement farms detected by Analytics' rule (10+ unlocks at more than 15 unlocks per hour of lifetime playtime: Slash It, Slash It 2, Slash It Ultimate, Lines X, 926 unlocks between them) and the hidden game `steam:575550`; playtime numbers leave out the two idle games (`ra:45053` Poring Clicker, `steam:346900`). Links are relative to this file (repo root is `../../../`). Data files are gitignored on `main`; they exist locally after `npm run data:pull`.

Data scale at a glance: RA 103 games played (101 with sets), 967 want-to-play games; Steam 1,296 owned, 716 played games with achievements in the index; Xbox 83 titles with achievements, none played since 2024-08-11. Unlock history 4,130 unlocks (2015–2026); playtime log 361 sessions since 2026-03-26.

## Which fields in the data files are fetched but never shown?

### Takeaway
Almost every stored field is already used somewhere; truly unused ones are few and low value (RA achievement `author`, RA `publisher`, RA `imageBoxArt`, Steam `countryCode`, Xbox `accountTier`, RA `contribCount`/`softcorePoints`). The real gaps are fields that are shown per game but never aggregated or surfaced as goals (RA `genre`/`released`, RA achievement `type` = missable / progression, locked achievements' global %), and one dataset the Steam pipeline fetches and then throws away: the 471 owned Steam games never launched.

### Cited Findings
- Grep of every page's code (`index.html`, `assets/`, `profile/`, `activity/`, `analytics/`, `completions/`, `series/`, `memory-card/page.html`) finds no use of `author`, `publisher`, `imageBoxArt`, `countryCode`, `accountTier`, `contribCount` or `softcorePoints` — [profile/ra/utils/transform.js](../../../profile/ra/utils/transform.js), [assets/game-sheet.js](../../../assets/game-sheet.js) (grep run 2026-12-06)
- Fields that are used: `trueRatio`, `totalTruePoints`, `rank`, `totalRanked`, `points7Days`, `points30Days`, `memberSince`, `richPresenceMsg`, `developer`, `genre`, `released`, `displayOrder`, `missable`, `win_condition`, `numAwardedHardcore`, `numDistinctPlayersCasual` (RA); `lastOnline`, `avgPlaytimeMin`, `completionPct`, `playtime2Weeks`, `globalPct`, `winCondGlobalPct`, `lastAchGlobalPct` (Steam); `devices`, `posterUrl`, `gamesStarted` (Xbox) — [profile/ra/utils/transform.js](../../../profile/ra/utils/transform.js), [profile/steam/app.js](../../../profile/steam/app.js), [profile/xbox/app.js](../../../profile/xbox/app.js), [analytics/app.js](../../../analytics/app.js)
- RA `genre` is set on 83 of 103 games in the RA games index (RPG family ≈46: Turn-Based RPG 21, Action RPG 20, others 5) and `released` on 102 (1980s 5, 1990s 26, 2000s 52, 2010s 11, 2020s 8); today they only appear in one game's sheet meta line — [data/ra/games/index.json](../../../data/ra/games/index.json), [profile/ra/CLAUDE.md](../../../profile/ra/CLAUDE.md)
- Analytics' docs say "Not `data/ra/games.json` (5 MB). No genre breakdown for that reason", but that file was replaced by the per-game split: `games/index.json` is 121 KB and carries `genre` — [analytics/CLAUDE.md](../../../analytics/CLAUDE.md) line 11; [data/ra/games/index.json](../../../data/ra/games/index.json) (121,486 bytes); root [CLAUDE.md](../../../CLAUDE.md) "Per-game split"
- RA achievement `type` counts across the 101 sets: 1,538 progression, 114 win_condition, 1,216 missable, 7,719 untyped. Missables are only shown as an orange icon per row and a Missable filter inside one game's sheet — [data/ra/games/](../../../data/ra/games/) `{id}.json`; [profile/ra/app.js](../../../profile/ra/app.js) lines 294, 394, 431
- The Steam pipeline fetches every owned game (`GetOwnedGames`, 1,296) but keeps only `playtime_forever > 0` games for per-game data; unplayed games survive only as the `totalGames` count — [scripts/steam-pipeline.js](../../../scripts/steam-pipeline.js) lines 175–180 and 295–297; [data/steam/profile.json](../../../data/steam/profile.json) `stats.totalGames` 1,296, `gamesWithPlaytime` 825
- The game sheet orders locked achievements by `order` (set order), never by how common they are — [assets/game-sheet.js](../../../assets/game-sheet.js) line 150

### Inferences
- Showing the unused fields directly (author, publisher, country, account tier) would add clutter without a use; none is worth a feature on its own.
- The value is in aggregating fields already loaded: genre/era for RA, missable counts, next progression step, locked-achievement rarity. These need no pipeline change.
- The analytics/CLAUDE.md "no genre breakdown" reason is stale and should be corrected whether or not a genre card is built.

### Gaps
- Whether Steam's `GetOwnedGames` response also carries per-platform playtime (`playtime_windows_forever`, `playtime_deck_forever`, etc.) was not verified against a live response; the pipeline does not store the raw response, so I could not check from the data.
- Steam has no genre or release date in any stored file; adding them needs the store `appdetails` API (not researched here; see the sibling note apis_and_data_sources.md).

## What do the real numbers say about the owner's habits?

### Takeaway
2026 is a busy, RA-led, evening-and-weekend year of short sessions on many games, with lots of starting and little finishing: 94 games tracked since March, 62 of them under an hour; RA median progress on unfinished sets is 5%; beaten outnumbers 100% by far. Xbox has been dormant since August 2024.

### Cited Findings
Platform split
- All-time unlocks 4,130: RA 867, Steam 2,895 (926 of them in the 4 farm games), Xbox 368 — [data/{ra,steam,xbox}/history/](../../../data/ra/history/index.json) `{YYYY}.json`
- Unlocks per year without farms: 2017 569 (Steam), 2023 270 (233 Xbox), 2024 322, 2025 406 (RA 234), 2026 774 (RA 614, Steam 160, Xbox 0) — 2026 is the biggest year on record — [history files](../../../data/ra/history/2026.json)
- Tracked playtime since 2026-03-26 (idle games left out): 231 h, RA 89 h, Steam 143 h — [data/ra/playtime/2026.json](../../../data/ra/playtime/2026.json), [data/steam/playtime/2026.json](../../../data/steam/playtime/2026.json)
- Lifetime: Steam 5,894 h (`totalPlaytimeHrs`), RA 290 h summed over `userTotalPlaytime` (42 h of it Poring Clicker, an idle game) — [data/steam/profile.json](../../../data/steam/profile.json), [data/ra/games/index.json](../../../data/ra/games/index.json)
- RA: 3,587 points, true points 9,789, rank 38,193 of 175,462; every one of the 867 RA unlocks is hardcore — [data/ra/profile.json](../../../data/ra/profile.json), [data/ra/history/](../../../data/ra/history/index.json)
- Xbox: newest `lastPlayedTs` across all titles is 2024-08-11; no Xbox unlocks in 2025 or 2026; sync paused since 2026-10-10 — [data/xbox/games/index.json](../../../data/xbox/games/index.json), root [CLAUDE.md](../../../CLAUDE.md) "Xbox sync is paused"

Sessions and time of day (Asia/Jakarta)
- 344 sessions (idle games left out), median 25 min, p25 13, p75 56, p90 87, longest 239 min (LEGO 2K Drive, 2026-11-14). Lengths: <30 min 191 (56%), 30–60 min 74, 1–2 h 59, 2–4 h 20, 4 h+ 0 — [playtime files](../../../data/steam/playtime/2026.json)
- Minutes by part of day: evening 17–22 44%, afternoon 12–17 24%, night 22–05 18%, morning 05–12 14%; busiest hour 21:00–22:00 (34 h), 01:00–05:00 ≈ 0 — [playtime files](../../../data/ra/playtime/2026.json)
- Hours by start weekday: Sun 61, Mon 11, Tue 21, Wed 15, Thu 22, Fri 27, Sat 75 (weekend 59%) — [playtime files](../../../data/ra/playtime/2026.json)
- Hours per month: Apr 31, May 41, Jun 13, Jul 12, Aug 13, Sep 33, Oct 29, Nov 46 — [playtime files](../../../data/steam/playtime/2026.json)
- 155 days with play since 2026-03-26; 16 of the last 30 days, 50 of the last 90 — [playtime files](../../../data/ra/playtime/2026.json)
- 191 of 344 sessions (56%) had at least one unlock in the same game within ±5 min; 91 of 231 h (39%) were played in sessions with no unlock — [playtime files](../../../data/ra/playtime/2026.json) joined with [history 2026](../../../data/ra/history/2026.json)

Breadth vs depth
- 94 games got tracked playtime since March; 62 of them under 60 min total, 79 under 3 h; the top 5 (LEGO City Undercover 44 h, Octopath Traveler 18 h, Final Fantasy XVI 15 h, LEGO 2K Drive 15 h, 7th Dragon 2020 13 h) hold 46% of the hours — [playtime files](../../../data/steam/playtime/2026.json)
- RA: 89 of 101 sets started, 2 mastered, 6 more beaten (8 Game Beaten awards counting the mastered ones); median progress of the 87 unfinished sets is 5%; by last unlock: <30 days 4, 30–90 8, 90–180 13, 180–365 36, 365+ 26 — [data/ra/games/](../../../data/ra/games/) `{id}.json`, [data/ra/profile.json](../../../data/ra/profile.json) `gameAwardsAndProgress`
- Steam: ~170 started games, 14 perfect (17 incl. farms), 26 beaten incl. perfect (22 beaten-only); the 134 started-unfinished-unbeaten games by last played: <30 days 5, 30–180 7, 180–365 13, 1–3 y 45, 3 y+ 64 — [data/steam/games/index.json](../../../data/steam/games/index.json), [data/steam/beaten.json](../../../data/steam/beaten.json)
- Steam: 541 played games with achievements but zero unlocks (median 4.6 h played); 471 owned games never launched — [data/steam/games/index.json](../../../data/steam/games/index.json), [data/steam/profile.json](../../../data/steam/profile.json)
- Xbox: 40 of 83 titles started, 0 completed, 14 beaten — [data/xbox/games/index.json](../../../data/xbox/games/index.json), [data/xbox/beaten.json](../../../data/xbox/beaten.json)
- Shared series: 36 series, 490 games, 86 started, 16 finished (beaten or 100%) — [data/hub/series-games.json](../../../data/hub/series-games.json)

Completion pace
- Completions per year (both tiers counted; a game beaten and mastered counts twice): 2017 15, 2018 6, 2023 11, 2024 7, 2025 6, 2026 13 (5 top tier, 8 beaten) — [data/ra/profile.json](../../../data/ra/profile.json) `pageAwards`, [data/steam/profile.json](../../../data/steam/profile.json) `perfectGames`, [data/{steam,xbox}/beaten.json](../../../data/steam/beaten.json)
- Days from a game's first unlock to its completion (Steam + RA, n = 49): median 14; 19 within 7 days; 5 took over a year — [data/steam/games/](../../../data/steam/games/) and [data/ra/games/](../../../data/ra/games/) per-game files
- Steam perfect/beaten games' lifetime playtime: median 21.5 h (range 0.7–123.6 h) — [data/steam/beaten.json](../../../data/steam/beaten.json), `perfectGames`

Rarity and history
- Unlock rarity (non-farm, 3,112 with a rate): ≥50% 1,216; 25–50% 1,039; 10–25% 630; 5–10% 183; 1–5% 42; <1% 2. Under 5%: Steam 29, Xbox 15, RA 0 — [history files](../../../data/steam/history/index.json)
- Rarest: Xbox "It Had to be You" 0.6% and "Battle-Scarred Commander" 0.7% (Mar 2024), Steam "A Tale from a Land of Snow" 1.5% (2017), newest rare one Steam "Read the Manual" 2.1% (2026-11-15) — [history files](../../../data/xbox/history/2024.json)
- 913 days with an unlock all time; longest gap 328 days (2021-04-26 → 2022-03-20); busiest day 2017-07-27 with 68 non-farm unlocks — [history files](../../../data/steam/history/2017.json)
- 341 of 366 calendar dates have at least one unlock in a year before 2026 (Dec 1–12 in past years: 2016 7, 2017 4, 2019 1, 2022 5, 2023 25, 2025 1) — [history files](../../../data/ra/history/index.json)

### Inferences
- The habit is "sample widely, finish a few": 2/3 of 2026's tracked games got under an hour, and RA sets sit at 5% median. A feature that rewards finishing what's in rotation fits better than another breadth chart.
- The owner beats far more than they 100% (8 beaten vs 5 top tier in 2026; 22 Steam games beaten but not perfect; 6 RA beaten not mastered), so the biggest "near-completion" pool is post-game cleanup, not games a few achievements from 100%.
- Xbox data has been static for 16 months; Xbox-only features would show stale numbers.
- Playtime data covers only ~8.3 months, so any per-year playtime comparison is not possible until 2027.

### Gaps
- RA session lengths may be undercounted at the start (a run landing within 5 min of a session start drops it, per the playtime rules in root CLAUDE.md); I did not quantify that.
- Steam `lastPlayedTs` for zero-unlock games looks surprisingly recent (only 43 of 541 last played before 2023), which may reflect Steam updating last-played without real play; not investigated.

## Which "goal" or "next up" features would be useful at this data scale?

### Takeaway
The data supports four strong, cheap features (missables-open warning, RA next story step, post-game cleanup list, easy-pickings sort) and two medium ones (milestones with a pace, On this day). Three commonly suggested ideas don't hold up on this data: a cross-platform "almost done" list (≤8 games, mostly stale), a time-to-beat ETA (unreliable early in a game), and anything Xbox-only (dormant).

### Cited Findings
Near-misses on 100%
- RA: no game is 1 achievement from mastery; 3 are within 2 (two homebrew 2048 sets and Inventory Full, two of them already beaten), 5 within 5 — [data/ra/games/](../../../data/ra/games/) `{id}.json`
- Steam: none 1 away, Refunct 8/10 (last played 2017-07-30), KARAKARA 4/7 (2018-12-29), PAW Patrol World 18/21 (2026-05-30); 9 games at 75%+, none at 90%+ — [data/steam/games/index.json](../../../data/steam/games/index.json)
- Xbox: Hellblade: Senua's Sacrifice 13/14 (900/1000 G), last played 2024-05-20 — [data/xbox/games/index.json](../../../data/xbox/games/index.json)
- All three profiles already have a Progress "Nearly there" view (75%+, fewest left first) — [profile/ra/CLAUDE.md](../../../profile/ra/CLAUDE.md), [profile/steam/CLAUDE.md](../../../profile/steam/CLAUDE.md); grep finds it in `profile/xbox/app.js` too

Post-game cleanup (beaten, not 100%)
- RA beaten not mastered (6): ~Homebrew~ 2048 2 left (150 pts), ~Homebrew~ Inventory Full 2 left (15 pts), Tetris (BPS) 15 left (245 pts), Tomba! 2 15 left (325 pts, 1 missable still locked), Donald Duck: Goin' Quackers 19 left (135 pts), Pepsiman 33 left (352 pts) — [data/ra/profile.json](../../../data/ra/profile.json), [data/ra/games/](../../../data/ra/games/)
- Steam beaten not perfect (22), by achievements left: Refunct 2, PAW Patrol World 3, Mary Skelter: Nightmares 4, Bluey 5, Zwei: The Ilvard Insurrection 5, Clair Obscur: Expedition 33 7, Dark Souls II SotFS 8, Bastion 8, Full Metal Furies 9, BattleBlock Theater 11 … Risk of Rain 2 158 — [data/steam/beaten.json](../../../data/steam/beaten.json), [data/steam/games/index.json](../../../data/steam/games/index.json)

RA progression and missables in the games in play
- 11 RA games with an unlock in the last 120 days still have progression achievements locked, e.g. Final Fantasy Crystal Chronicles: Ring of Fates 8/22 progression (next by display order: "Vegetable Terror – Defeat the Angry Flower terrorizing the woods", 29% of players), 7th Dragon 1/9, Star Ocean: Till the End of Time 2/28, .hack//Infection 1/14 — [data/ra/games/](../../../data/ra/games/) `{id}.json` (`type`, `displayOrder`, `numAwardedHardcore`), index `summary.prog/progEarned`
- Missables still locked in those active games: Star Ocean: Till the End of Time 90 of 95, Threads of Fate 44 of 44, FFCC Ring of Fates 14 of 16, 7th Dragon 12 of 13, Tomba! 2 1 of 6; across all 50 started RA sets with missables, 1,054 are still locked — [data/ra/games/](../../../data/ra/games/)

Easy pickings
- 85 locked achievements that 30%+ of players have, in 10 Steam games played in the last 180 days: Risk of Rain Returns 34, Final Fantasy XVI 17, Little Noah: Scion of Paradise 12, Eiyuden Chronicle: Rising 7, Sonic Racing: CrossWorlds 6 — [data/steam/games/](../../../data/steam/games/) `{appId}.json` `globalPct`

Milestones and pace
- Unlock milestones: #1,000 2017-07-23, #2,000 2019-06-01, #3,000 2025-03-01, #4,000 2026-10-10 (RA "First Blood"). Next: #5,000, 870 to go; 195 unlocks in the last 90 days (2.2/day) → about 400 days — [history files](../../../data/ra/history/index.json)
- RA 4,000 points: 413 to go. 708 points in the last 90 days (7.9/day) → ~53 days; but `points30Days` is 61 (2/day) → ~200 days — [data/ra/history/2026.json](../../../data/ra/history/2026.json); contradicted by the slower 30-day pace in [data/ra/profile.json](../../../data/ra/profile.json)
- Steam 6,000 hours: 106 h to go; 92 h of Steam play in the last 90 days → ~104 days — [data/steam/profile.json](../../../data/steam/profile.json), [data/steam/playtime/2026.json](../../../data/steam/playtime/2026.json)

Backlog
- RA want-to-play: 967 games, 829 with a set, 692,136 points; median set 82 achievements, 49 sets with ≤20; 99 already played; 640 in an RA series; by console PS2 177, PSP 169, PS1 157, DS 109, GBA 96 — [data/ra/watchlist.json](../../../data/ra/watchlist.json), [data/ra/series.json](../../../data/ra/series.json)
- Shared series with a finished game and games not started: 10, e.g. Star Ocean (3 finished, 4 of 11 not started), The Legend of Heroes (3, 13 of 26), Shin Megami Tensei (1, 21 of 29), Tales of (1, 6 of 23) — [data/hub/series-games.json](../../../data/hub/series-games.json)
- Steam: 471 owned games never launched are not stored (see question 1) — [scripts/steam-pipeline.js](../../../scripts/steam-pipeline.js)

Time to beat
- A linear estimate (hours so far ÷ share of progression achievements earned) gives FFCC Ring of Fates ≈8 h left at 36%, but Star Ocean: Till the End of Time ≈10 h left at 7% after 0.8 h, and 7th Dragon ≈17 h left at 11% — [data/ra/games/index.json](../../../data/ra/games/index.json) `summary`, `userTotalPlaytime`

Existing pieces to build on
- Streaks (current / best) exist on Activity and the profile Activity tabs (`computeStreak`) — [activity/CLAUDE.md](../../../activity/CLAUDE.md)
- Playing rotation (Playing / On hold / Drifting) exists on the hub and Activity — root [CLAUDE.md](../../../CLAUDE.md) "Playing"; [assets/playing.js](../../../assets/playing.js)
- The bottom nav is fixed at 5 tabs (Home, Profile, Activity, Done, Stats); new features join an existing tab — root [CLAUDE.md](../../../CLAUDE.md) "Bottom navigation"

### Inferences

#### Feature ideas, ranked (data, placement, effort)

| # | Feature | What it shows (from the numbers above) | Files | Data | Where it lives | Effort |
|---|---|---|---|---|---|---|
| 1 | **Missables still open** | On a Playing tile and the RA game sheet header: "90 missables open" for Star Ocean 3, 44 for Threads of Fate, 14 for FFCC RoF, 12 for 7th Dragon. Only for games in rotation, where it can still change something | `ra/games/{id}.json` (`type`), `assets/playing.js` | Already there | Activity › Playing tiles (+ hub Playing), game sheet | S |
| 2 | **Next story step (RA)** | Progression x/y and the next locked progression / win-condition achievement by display order, e.g. FFCC RoF 8/22 · next "Vegetable Terror" (29% of players). 11 RA games qualify today | `ra/games/{id}.json`, index `summary.prog` | Already there (Playing would fetch the RA per-game file, ~24 KB each, as it already does for Steam) | Activity › Playing tiles; game sheet | S–M |
| 3 | **Post-game cleanup** ("Beaten, not 100%") | 28 games: RA 6 + Steam 22, sorted by achievements (and RA points) left: Refunct 2, 2048 2, Inventory Full 2, PAW Patrol 3, Mary Skelter 4 … The real near-completion pool for an owner who beats more than they master | `ra/profile.json` awards, `ra/games/index.json`, `steam/beaten.json`, `steam/games/index.json` | Already there | Done (Completions) as a section or filter under Beaten | M |
| 4 | **Easy pickings sort** | In a game's sheet, sort locked achievements by how many players have them (Steam/Xbox `globalPct`, RA `numAwardedHardcore / numDistinctPlayersCasual`). 85 such achievements at 30%+ sit in 10 recently played Steam games | `steam/games/{appId}.json`, `ra/games/{id}.json` | Already there | Game sheet locked list (a sort option); later an "Easy pickings" strip in Playing | S (sort) / M (cross-game list) |
| 5 | **Next milestone + milestone moments** | RA 4,000 points (413 to go, 2–7 months by pace), Steam 6,000 h (106 h, ~3.5 months), 5,000th unlock (870, ~13 months); plus the dates of #1,000 … #4,000 | `{ra,steam,xbox}/history/*`, profiles | Already there | Stats (Analytics Overview, All time) and/or Memory Card; one line on the hub header at most | S–M |
| 6 | **On this day** | Past years' unlocks on today's date; 341 of 366 dates have some | `{p}/history/{YYYY}.json` (~390 KB all years) | Already there | Activity (Unlocks view), never the hub (phone download size) | M |
| 7 | **Backlog picker (RA)** | From 967 want-to-play: short sets (49 with ≤20 achievements), next in a series you finished an entry of (10 shared series qualify), console filter, a random pick | `ra/watchlist.json`, `ra/series.json`, `hub/series-games.json` | Already there | Profile › RA Watchlist tab (a Pick control), or Activity › Playing "Up next" | M |
| 8 | **Steam never-played shelf** | 471 owned, never launched games for the backlog picker | `steam/games/index.json` or a new small file | **Needs a pipeline change** (keep `playtime_forever == 0` games: id, name, icon, maybe hasAchievements) | Same as #7 | L |
| 9 | **RA genre / era breakdown** | Hours and unlocks by genre (83 of 103 RA games tagged, ~46 RPG) and release decade | `ra/games/index.json` | Already there (RA); Steam needs a store-API pipeline field | Stats › Games tab | S (RA only) / L (with Steam) |
| 10 | **Play vs progress** | Share of sessions / hours with an unlock: 56% of sessions, 39% of hours with none | playtime + history | Already there | Stats › Time › Sessions card (one extra number) | S |
| 11 | **Win-condition gaps (admin)** | 68 started, unfinished Steam games have no win condition; 17 of them 10 h+ (Paladins 293 h, No Man's Sky 22 h, Dark Souls III 11 h …) so Beaten tracking misses them | `steam/win-conditions.json`, `steam/games/index.json` | Already there | Admin › Win Conditions (a "played, not set" filter) | S |

#### Not worth building (on this data)
- **Cross-platform "Almost done" list**: at most 8 games within 3–5 achievements across platforms, most last touched in 2017–2018 or homebrew; the profiles' Nearly there already covers it, and Analytics dropped "almost complete" for the same reason ([analytics/CLAUDE.md](../../../analytics/CLAUDE.md) "Dropped: almost complete").
- **Time-to-beat ETA**: the linear estimate calls Star Ocean: Till the End of Time ~10 h from done at 7% progression, which is implausible for a long JRPG (inference, not checked against HowLongToBeat); progression achievements aren't evenly spaced through a story. If built at all, only past ~30% progression and labelled as a guess.
- **Xbox goals** (Hellblade 1 achievement away): no Xbox play since 2024-08-11 and sync paused.
- **5,000th unlock countdown on the hub**: ~400 days away at today's pace, it would read the same for a year; the RA points and Steam hours milestones move faster.

### Gaps
- Whether RA `displayOrder` follows story order in every set was checked only by eye on a handful of sets (FFCC RoF, 7th Dragon, Star Ocean 3); a set with odd ordering would show the wrong "next step".
- No source for typical game length (HowLongToBeat has no official API), so the ETA critique above is an inference.
- RA rank thresholds (points needed for the next rank band) are not in any stored file, so a "next rank" goal can't be computed.

## What does Analytics already cover, so the ideas don't duplicate it?

### Takeaway
Analytics already covers period recaps, time-of-day / weekday / hour views, session lengths, top games (most played, most days, progress, binged), new games / comebacks / tried-and-dropped, rarity tiers and rarest unlocks, completion funnels, median days to complete, and RA by console. The ideas above avoid those: they are forward-looking (goals, next steps, backlog) rather than descriptive.

### Cited Findings
- Four tabs: Overview (Recap: hours, unlocks, active days, sessions, avg session, RA points, gamerscore, completed, with change; highlights: top game, peak time, favorite day, new games, rarest unlock), Time (daily rhythm clock, peak time, favorite day, weekends, after midnight, busiest day, time-of-day bars, by hour, per weekday, sessions histogram, unlocks by hour punchcard), Games (top game share, games per week, new games, tried and dropped; Top games: most played, most days, progress, binged; New / Comebacks / Dropped), Achievements (rarity tiers, rarest unlocks, completion in period with median days from first unlock, all-time funnels, RA by console) — [analytics/CLAUDE.md](../../../analytics/CLAUDE.md)
- Explicitly dropped: "almost complete" (profiles' Nearly there covers it), "hardest" (playtime per unlock / median rarity), "most unlocks" (rewarded farms), a playtime-by-hour punchcard, a top unlock hours dial — [analytics/CLAUDE.md](../../../analytics/CLAUDE.md) "Metric rules"
- Periods: 30 days, 3 months, 12 months, this year, all time; platform filter; farms / idle / hidden excluded by default — [analytics/CLAUDE.md](../../../analytics/CLAUDE.md)
- The hub's Analytics strip (desktop only) repeats the 30-day hours, unlocks, top part of day and top game — root [CLAUDE.md](../../../CLAUDE.md) "Analytics strip"
- Memory Card already does the yearly look-back (titles, top games, finished games, rarest finds, first / last unlock) — root [CLAUDE.md](../../../CLAUDE.md) "Memory Card"
- Activity has current / best streaks and the 365-day heatmaps; profiles have Nearly there / In progress / Abandoned views — [activity/CLAUDE.md](../../../activity/CLAUDE.md), [profile/ra/CLAUDE.md](../../../profile/ra/CLAUDE.md)

### Inferences
- Time-of-day, weekend share, session length and rarity numbers in question 2 are already visible in Analytics; they justify nothing new on their own and are quoted only as context.
- Genuinely new to Analytics would be: genre/era (#9), play-vs-progress (#10) and milestones (#5). Everything else in the ranked list belongs on Activity (Playing), Done, the game sheet or the RA Watchlist, not Stats.
- "Abandoned" games are already a profile view (RA shows 78 in it per the changelog); a separate abandoned feature would duplicate it.

### Gaps
- I did not open Analytics in a browser to confirm every card renders as documented; coverage is taken from analytics/CLAUDE.md and a grep of analytics/app.js.

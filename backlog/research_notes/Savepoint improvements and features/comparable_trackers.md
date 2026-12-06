# Comparable game and achievement trackers: feature matrix and gaps in Savepoint

Research date: 2026-12-06. Sources are the products' own pages, changelogs and forums where reachable; trueachievements.com and exophase.com returned HTTP 403 to the fetch tool, so their details come from search snippets of their own news pages (TA) or third-party write-ups (Exophase). Search-snippet summaries are marked as such where the claim is thin.

What Savepoint already has (checked in the repo, not from the brief alone): RA missable filter (`profile/ra/app.js:294`), RA RetroPoints ratio (`profile/ra/utils/transform.js:169`), unlock and playtime streaks (`activity/app.js:23`, `assets/activity-ui.js`), rarest unlocks (Analytics, Completions, Memory Card), median session stats (`analytics/app.js:980`), RA want-to-play list (`data/ra/watchlist.json`). No code mentions HowLongToBeat, ratings, journal/notes, goals, difficulty, guides, wishlist or notifications (grep over `assets/ profile/ activity/ analytics/ completions/ series/ index.html scripts/`).

## What do the comparable products offer?

### Takeaway
The products split into three families: achievement hunters (TrueAchievements, PSNProfiles, Exophase, Steam Hunters, AStats, completionist.me, RetroAchievements), backlog/journal loggers (Backloggd, Grouvee, Infinite Backlog, HowLongToBeat), and library launchers (Playnite, GOG Galaxy 2.0); plus platform year-in-review recaps (Steam Replay, RA's annual recap email, TA's "My Year on Xbox", while Microsoft skipped an official 2025 Xbox recap). Savepoint covers the hunter family's stats well; its gaps are mostly from the other two families: time-to-beat estimates, backlog status and priorities, per-game notes/ratings, goals/challenges, and period summaries.

### Cited Findings

**RetroAchievements (website, 2025–2026)**
- Beaten awards: a game is beaten by unlocking every Progression achievement and at least one Win Condition achievement; "Sets are mastered. Games are beaten." Shipped with V5.2, granted retroactively (400,000+ awards); subsets can be mastered but not beaten — [RA forum: Progression Features Are Live](https://retroachievements.org/forums/topic/24464); [RA docs: Progression and Win Condition Guidelines](https://docs.retroachievements.org/guidelines/content/progression-and-win-condition-guidelines.html)
- Hardcore vs "Casual" (the new name for Softcore); Mastery requires Hardcore, a Casual completion gets a badge without the gold border; Hardcore required for leaderboards and most events — [RA docs FAQ](https://docs.retroachievements.org/general/faq.html)
- Set requests: "Request Set" button on a game page, Most Requested Sets page sortable by console; request allowance earned by account age, event badges and point thresholds; no guarantee a set is made — [RA docs FAQ](https://docs.retroachievements.org/general/faq.html)
- RetroPoints (white points): secondary points weighted by rarity, change over time — [RA docs FAQ](https://docs.retroachievements.org/general/faq.html)
- New game page (2025): opened as a beta on 2025.09.24 (mobile tabs, your leaderboard position, sort by original order), Release Candidate on 2025.11.14 (sort leaderboards by your rank); forum users praised the new **median time-to-master** stat and easier access to hubs and subsets — [RAWeb 2025.09.24 forum](https://retroachievements.org/forums/topic/32544?comment=318039); [RAWeb 2025.11.14 forum](https://retroachievements.org/forums/topic/33225)
- 2025.05.30: site remembers "Hide unlocked achievements", home page links to the game you're currently playing — [RAWeb 2025.05.30](https://github.com/RetroAchievements/RAWeb/releases/tag/2025.05.30)
- **Annual Recap** (email): release 2026.11.27 added "show the player's most unique achievement of the year" (the year's unlock with the fewest community unlocks, if earned by 20 or fewer) to the annual recap emails — [RAWeb release 2026.11.27](https://github.com/RetroAchievements/RAWeb/releases/tag/2026.11.27); [PR #5346](https://github.com/RetroAchievements/RAWeb/pull/5346)
- Late-2026 releases are mostly tickets/developer tooling (ticket "signals" quality engine 2026.10.31, ticket filters by core/system 2026.10.9, screenshot uploads opened to all users 2026.09.17) — [RAWeb 2026.10.31](https://github.com/RetroAchievements/RAWeb/releases/tag/2026.10.31); [2026.10.9](https://github.com/RetroAchievements/RAWeb/releases/tag/2026.10.9); [2026.09.17](https://github.com/RetroAchievements/RAWeb/releases/tag/2026.09.17)

**TrueAchievements / TrueSteamAchievements**
- TA Ratio: rarity-weighted score per achievement and per game; TA suggests sorting by Score / TA Ratio to find quick and easy completions — [TA: Find quick and easy completions](https://www.trueachievements.com/n31772/find-quick-and-easy-game-completions-using-trueachievements). Formula not officially documented in what I found (a user blog gives sqrt(owners/unlockers), unconfirmed) — [SciKo's TA blog](https://www.trueachievements.com/gamer/SciKo/blog)
- Completion time estimates: members submit a time band (up to 1 h … 200+ h) after completing; the game page shows the modal band and a chart; main game and each DLC separate — [TA: Estimated Game and DLC Completion Times](https://www.trueachievements.com/n19888/estimated-game-and-dlc-completion-times). 2026 update: estimates for games with unobtainable achievements, plus main story / side missions / 100% estimates — [TA: Completion times for incompletable games](https://www.trueachievements.com/news/completion-time-estimates) (snippet only, 403 on fetch)
- "TA Evolved": one new feature every Friday from 3 July 2026 to year end (25 features). Includes Game and DLC **Difficulty Ratings** (23 Oct 2026), Mythic Achievements with leaderboards, **Targets** tracking and a My Targets tab, Walkthrough bookmarks and a Walkthrough Hub, rebuilt **Gamer Stats** pages with reworked **achievement streaks**, **Period Summary pages** ("what you played and unlocked in any month or year"), multiple **To Do Lists** (up to 10 for Pro), Game/Gamer comparisons, single-game rescans, and the **Wheel of Games** (random pick from your games, points per unlock/completion) — [TA: 20 new features so far](https://www.trueachievements.com/news/ta-evolved-so-far); [TA Evolved event](https://www.trueachievements.com/event/ta-evolved); [Period Summary pages](https://www.trueachievements.com/news/new-period-summary-pages); [Multiple To Do Lists](https://www.trueachievements.com/news/multiple-to-do-lists); [Difficulty Ratings](https://www.trueachievements.com/news/game-difficulty-ratings); [Wheel of Games](https://www.trueachievements.com/news/wheel-of-games) (all snippet-level)
- TrueCompete (user-designed contests) and Personalised Game Recommendations are listed on TA's news page; dates uncertain — [TA Site News](https://www.trueachievements.com/news.aspx)
- "My Year on Xbox 2025": TA's own recap with completionist stats, DLC progression, animated highlight cards — [Windows Report](https://windowsreport.com/no-xbox-year-in-review-2025-yet-use-trueachievements-recap-instead/); [ResetEra thread](https://www.resetera.com/threads/trueachievements-my-year-on-xbox-your-2025-xbox-stats.1377121/)

**Exophase**
- Tracks achievements, trophies and playtime across PSN, Xbox, Steam, GOG, Uplay, EA, Blizzard, Google Play, Epic, Switch, Apple Game Center; automatic updates — [Exophase homepage (search snippet)](https://www.exophase.com/)
- PSN playtime from Sony's servers (PS4+, not PS3/Vita); bundled collections only report a combined time — [Exophase forum: PSN playtime tracking](https://forums.exophase.com/threads/psn-playtime-tracking-now-supported.48075/)
- Could not fetch the site (403); no verified detail on its stats pages, guides or lists.

**PSNProfiles**
- Trophy milestones box on profiles (first trophy, every Nth trophy/platinum, the "1337" trophy) — [PSNProfiles forum: Trophy Milestones](https://forum.psnprofiles.com/topic/589-trophy-milestones/)
- Trophy level beyond Sony's 999 cap; world/country rank — [The Trophy System Explained](https://psnprofiles.com/guide/18274-the-trophy-system-explained)
- Community trophy guides with a staged **Roadmap** section (e.g. Grounded) — [Grounded Trophy Guide](https://psnprofiles.com/guide/20427-grounded-trophy-guide)

**Steam Hunters / AStats / completionist.me** (sources are user threads and listicles, several years old)
- AStats: rarity-scored leaderboards, leaderboards for games/hours/100% count, who earned an achievement and when, guides, moderator-set achievement categories (used to check missables); repeated outages and a restoration — [AStats Steam group](https://steamcommunity.com/groups/AStats); [Alternatives to AStats thread](https://steamcommunity.com/groups/AStats/discussions/0/4295942652150466151/)
- Steam Hunters: leaderboards with cheater filtering, global and friends-only; anyone can tag achievements (collectibles, missables, storyline) — [100% Achievements Group thread](https://steamcommunity.com/groups/100pAG/discussions/1/135514649163139932/)
- completionist.me: personal tracker, no leaderboard; a section of completed games that **got new achievements added**; per-game global completion-time stats (skewed by zero-playtime cheaters) — [same thread](https://steamcommunity.com/groups/100pAG/discussions/1/135514649163139932/); [completionist.me group](https://steamcommunity.com/groups/completionistme)

**HowLongToBeat**
- Per game: Main Story, Main + Extras, Completionist estimates, with polled counts, average, median, rushed and leisure times, per-platform split, DLC and speedruns — [wlistdb: Backloggd vs HLTB](https://wlistdb.com/blog/backloggd-vs-howlongtobeat); [achriom blog](https://www.achriom.com/blog/letterboxd-for-video-games/)
- Free account: backlog, playing/completed/replayed/retired statuses, lists, Steam library import showing estimated hours per owned game and the total hours your backlog represents; log your own times and compare your pace — [wlistdb](https://wlistdb.com/blog/backloggd-vs-howlongtobeat); [protagonistlabs: HLTB alternatives](https://protagonistlabs.app/shelf/howlongtobeat-alternatives/). Conflicting account of whether import is automated — [TwoAverageGamers](https://www.twoaveragegamers.com/howlongtobeat-vs-backloggd/)
- No official public API found (gap; unofficial scrapers exist, e.g. the Playnite plugin below logs in to HLTB).

**Backloggd**
- Letterboxd-style: one **log** per playthrough (own rating, review, platform), a calendar **Journal** of days played grouped into play sessions, statuses Played / Playing / Backlog / Wishlist plus Completed / Mastered / Abandoned with dates, tags filterable in the journal — [Backloggd About](https://backloggd.com/about/); [1.10 Logging Update](https://backloggd.medium.com/1-10-logging-update-8906f4ed3dbc)
- No Steam import and no official app as of a 2026 review — [TwoAverageGamers 2026](https://www.twoaveragegamers.com/best-letterboxd-alternatives-for-gamers-who-track-everything-2026/)

**Grouvee**
- Shelves (Playing, Backlog, Wish List, Played + unlimited custom, stickied), filters, Steam import, CSV export; new iOS app home: "your year so far", what you're playing, wishlist games releasing soon, and **a pick from your backlog when you can't decide** — [App Store listing](https://apps.apple.com/se/app/grouvee-game-backlog-tracker/id6763058986?l=en-GB); [itechguides review 2026](https://www.itechguides.com/best/game-backlog-trackers/grouvee/)
- Grouvee Gold ($19.99/yr): daily Steam sync, badges — [itechguides](https://www.itechguides.com/best/game-backlog-trackers/grouvee/). No backlog goals feature found.

**Infinite Backlog**
- Auto-import from Steam, Xbox, PSN, GOG and (since 1.6.0) RetroAchievements; statuses pre-filled from achievements and playtime — [infinitebacklog.net](https://infinitebacklog.net/); [Release 1.6.0](https://www.patreon.com/infinitebacklog/posts/release-1-6-0-68895378); [Release 1.5.0](https://www.patreon.com/infinitebacklog/posts/release-1-5-0-66704322)
- Status model: Unplayed / Playing / Played, Played split into Unfinished, Beaten, Completed, Continuous; playtime mode per game (manual, synced, or per playthrough); **Play Records** (in-game stats, high scores, collectibles); challenges, profile titles, XP; Patreon tiers add custom tags, bulk edit, a Year in Review; "2.0" rebuild in beta — [TwoAverageGamers: Infinite Backlog vs SavePoint (2026)](https://www.twoaveragegamers.com/infinite-backlog-vs-savepoint-which-one-picks-for-you/)

**Playnite (+ Lacro59 extensions)**
- SuccessStory (achievements in the library plus an achievement statistics screen), GameActivity (playtime per game per date, many statistics, combine a game's time across platforms), HowLongToBeat (HLTB data per game, HLTB login), PlayerActivities (one activity history from achievements, beaten games) — [Lacro59 GitHub](https://github.com/Lacro59); [PlayerActivities repo](https://github.com/Lacro59/playnite-playeractivities-plugin); [Playnite add-ons](https://playnite.link/addons.html)

**GOG Galaxy 2.0**
- Still updated (2.0.97 Beta, 8 Apr 2026); integrations for other stores via community plugins on the open Python API — [GOG Galaxy changelog](https://support.gog.com/hc/en-us/articles/360003936637-GOG-GALAXY-2-0-updates-and-known-issues); [awesome-gog-galaxy](https://github.com/Mixaill/awesome-gog-galaxy) (list not updated in ~3.6 years, so plugin health is unknown). Linux client claims come only from a Baidu wiki — [Baidu](https://baike.baidu.com/en/item/GOG%20Galaxy/5286029) — unverified.

**Steam Replay / Xbox Year in Review**
- Steam Replay 2025 (16 Dec 2025, data to 14 Dec): top games, monthly playtime, longest streak, genres, demos, achievements unlocked, controller vs KB/M share, share of library touched, Steam Deck share, comparison with last year, share image, profile badge; median user: 11 achievements, 4 games, 6-day streak; no offline playtime — [GameSpot](https://www.gamespot.com/articles/steam-replay-2025-is-now-live-letting-players-look-back-at-their-gaming-year/1100-6537030/); [digit.in](https://www.digit.in/news/gaming/steam-replay-2025-will-show-which-pc-games-you-played-this-year.html); [Beebom](https://beebom.com/how-to-get-steam-replay-2025/). No 2026 edition found yet as of 6 Dec 2026.
- Xbox: official recaps existed for 2023 and 2024 (time played, achievements, Gamerscore, genres, busiest month, most-played, Game Pass section); **no official 2025 recap** was released, the link redirected to the Xbox home page — [Windows Report](https://windowsreport.com/no-xbox-year-in-review-2025-yet-use-trueachievements-recap-instead/); [itechguides](https://www.itechguides.com/xbox-year-in-review-what-your-recap-shows-and-when-you-can-access-it/). Conflicting claim of an official 9 Dec 2025 launch — [Red94](https://www.red94.net/news/31622-xbox-wrapped-drops-today-with-your-2025-gaming-stats-here-s-how-to-check-your-ye/) (appears to confuse it with TA's tool).

#### Feature matrix (Y = has it, per the sources above; ? = not verified; Savepoint column from the repo)

| Feature | RA | TA/TSA | Exo | PSNP | SH/AStats/cme | HLTB | Backloggd | Grouvee | Inf. Backlog | Playnite+ext | Steam Replay | **Savepoint** |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Multi-platform achievements | – | Xbox/Steam/PS sites | Y | – | Steam | – | – | – | Y | Y (SuccessStory) | – | **Y (RA, Steam, Xbox)** |
| Playtime log per day | – | ? | Y (playtime) | – | – | own times | journal days | – | Y | Y (GameActivity) | monthly | **Y** |
| Beaten tier | Y (win conditions) | – | ? | – | – | Y (status) | Y | – | Y | Y (PlayerActivities) | – | **Y (hand-picked)** |
| Time-to-beat estimate | median time-to-master | Y (crowd bands) | ? | – | cme (global) | **Y (core)** | – | – | – | Y (HLTB plugin) | – | **No** |
| Difficulty / ratio score | RetroPoints | TA Ratio, difficulty votes | ? | – | Y (rarity scores) | – | – | – | – | – | – | **Partial (RA ratio only)** |
| Backlog statuses / priorities | Want to Play | To Do Lists | ? | – | – | Y | Y | Y (shelves) | Y | Y | – | **Partial (RA want-to-play; Playing groups computed)** |
| Random "what next" pick | – | Wheel of Games | – | – | – | – | – | Y | – | (? Playnite random game) | – | **No** |
| Ratings / reviews / notes | – | reviews | – | – | – | reviews | Y | Y | Y | Y | – | **No** |
| Play journal per playthrough | – | – | – | – | – | Y (times) | Y | – | Y (playthroughs) | – | – | **No (auto sessions only)** |
| Goals / targets / challenges | events | Targets, contests | ? | – | – | – | – | – | challenges, XP | – | – | **No** |
| Guides / walkthrough links | guides (per set) | walkthroughs | ? | Y (roadmaps) | Y | – | – | – | – | – | – | **No** |
| Missable flags | Y (type) | ? | ? | in guides | Y (tags) | – | – | – | – | – | – | **Y (RA only)** |
| Milestones (Nth unlock etc.) | – | ? | ? | Y | – | – | – | – | titles | – | – | **? (Completions has "milestone" code, check)** |
| Period summary (any month/year) | – | Y (Period Summary) | ? | – | – | – | – | year so far | – | – | – | **Partial (30d / all time; yearly Memory Card)** |
| Year in review | Y (email) | Y (My Year on Xbox) | ? | – | – | – | – | Y (year so far) | Y (Patreon) | – | Y | **Y (Memory Card)** |
| "New achievements added to a finished game" | – | ? | ? | ? | Y (cme) | – | – | – | – | – | – | **No** |
| Leaderboards / social | Y | Y | Y | Y | Y | – | Y | Y | Y | – | – | No (by design) |
| Notifications | site messages | ? | ? | ? | – | – | – | – | – | unlock popups (other tools) | – | **No** |

### Inferences
- Savepoint is already ahead of every web tracker found on per-session playtime analytics and on the year recap (story slides, videos, share pictures); Steam Replay and TA's My Year on Xbox are its closest comparisons, and Steam Replay's extra facts (share of library touched, comparison with last year, demos, controller share) are the only recap ideas it lacks that its data could support (library share and year-over-year it can compute; controller and demo data it doesn't have).
- The strongest gaps are the backlog/logger family's features, because Savepoint only knows what APIs report: it cannot express intent ("want to finish this next"), opinion (rating, notes), or time-to-beat.

### Gaps
- Exophase and TrueAchievements pages could not be fetched (403); TA feature details are from search snippets of TA's own news URLs, Exophase's feature set beyond platforms is unverified.
- Steam Hunters / AStats / completionist.me details come from years-old Steam group threads; their 2026 state is unverified.
- Whether RA's Want to Play list has priorities/ordering, and whether RA user pages added new self-stats in 2026, was not verified.
- Whether a 2026 Steam Replay or Xbox recap has been announced: not found as of 6 Dec 2026.
- The `milestone` mention in `completions/app.js:162` is a comment about two separate completion records, not a milestones feature (read only the comment line); not investigated further.

## Which features recur across them?

### Takeaway
Recurring across at least three products: time-to-beat estimates (HLTB, TA, completionist.me, RA's median time-to-master, Playnite plugin), backlog statuses with "what next" help (HLTB, Backloggd, Grouvee, Infinite Backlog, TA To Do Lists, RA Want to Play), per-game rating/review/notes (Backloggd, Grouvee, Infinite Backlog, HLTB, TA), difficulty/ratio scores (TA Ratio + difficulty votes, RA RetroPoints, AStats/Steam Hunters scores), guides with missable warnings (PSNProfiles roadmaps, TA walkthroughs, AStats/Steam Hunters tags, RA missable type), goals/targets/challenges (TA Targets and TrueCompete, Infinite Backlog challenges, RA events), and year-in-review recaps (Steam, RA, TA, Infinite Backlog, Grouvee).

### Cited Findings
- Time to beat: HLTB three estimates with medians and leisure/rushed — [wlistdb](https://wlistdb.com/blog/backloggd-vs-howlongtobeat); TA crowd bands, now main/side/100% — [TA](https://www.trueachievements.com/n19888/estimated-game-and-dlc-completion-times), [TA 2026](https://www.trueachievements.com/news/completion-time-estimates); RA median time-to-master on the new game page — [RA forum](https://retroachievements.org/forums/topic/33225); completionist.me global completion times — [Steam thread](https://steamcommunity.com/groups/100pAG/discussions/1/135514649163139932/); Playnite HLTB plugin — [Lacro59](https://github.com/Lacro59)
- Backlog + "what next": Grouvee backlog pick — [App Store](https://apps.apple.com/se/app/grouvee-game-backlog-tracker/id6763058986?l=en-GB); TA Wheel of Games — [TA](https://www.trueachievements.com/news/wheel-of-games); TA multiple To Do Lists — [TA](https://www.trueachievements.com/news/multiple-to-do-lists); HLTB total hours of your backlog — [protagonistlabs](https://protagonistlabs.app/shelf/howlongtobeat-alternatives/)
- Ratings/journals: Backloggd logs and Journal — [Backloggd About](https://backloggd.com/about/)
- Difficulty: TA difficulty ratings (member votes) — [TA](https://www.trueachievements.com/news/game-difficulty-ratings)
- Goals: TA Targets / My Targets tab — [TA Evolved recap](https://www.trueachievements.com/news/ta-evolved-so-far); Infinite Backlog challenges and XP — [TwoAverageGamers](https://www.twoaveragegamers.com/infinite-backlog-vs-savepoint-which-one-picks-for-you/)
- Milestones: PSNProfiles milestones box — [PSNProfiles forum](https://forum.psnprofiles.com/topic/589-trophy-milestones/)
- Notifications: unlock popups are a desktop-client feature (Achievement Watcher Next, Achievement Scavenger), not a web-tracker feature — [Achievement Watcher Next](https://github.com/Shirowwww/Achievement-Watcher-Next); [Achievement Scavenger](https://github.com/batureren/achievement-scavenger)
- Wishlists: Backloggd, Grouvee (with release-soon reminders on home), HLTB — [Backloggd About](https://backloggd.com/about/); [App Store](https://apps.apple.com/se/app/grouvee-game-backlog-tracker/id6763058986?l=en-GB)

### Inferences — gaps for one person tracking their own play, ranked by fit
1. **Time to beat next to progress** (HLTB / TA / RA median time-to-master). On the game sheet and Playing tiles: "12h of ~25h main story". Strongest recurring gap; needs an external data source (see Q3).
2. **Backlog intent: "Up next" list with order** (TA To Do Lists, HLTB/Backloggd/Grouvee statuses, RA Want to Play). Savepoint infers Playing / On hold / Drifting from activity but has no way to say "I plan to finish X next" or "dropped". A hand-kept `data/hub/up-next.json` edited in the admin fits the existing pattern (like `farm-games.json`, `win-conditions.json`).
3. **Dropped / abandoned status** (Backloggd Abandoned, HLTB Retired, Infinite Backlog Unfinished). Today an abandoned game silently drifts out of Playing; marking it lets Playing and Analytics stop counting it as "in rotation" and lets Memory Card count drops.
4. **Per-game notes and a rating** (Backloggd, Grouvee, Infinite Backlog, HLTB). Single-user: a short note + 1–5 rating stored in a hand-kept file; shown on the game sheet and usable by Memory Card ("best rated of the year").
5. **Period summary for any month/year** (TA Period Summary pages). Savepoint's Analytics has 30 days and all time, Memory Card per year from October; a month picker / "November 2026" summary is a cheap extension of existing data (verify what Analytics periods exist before building).
6. **Targets / goals** (TA Targets, Infinite Backlog challenges): e.g. "finish 12 games in 2026", "master 3 RA sets this month", progress meter on the hub. Purely computed from existing data + a small config file.
7. **"What should I play" pick** (Grouvee backlog pick, TA Wheel of Games): random or weighted pick from Up next / On hold. Small, fun, phone-friendly.
8. **"New achievements added to a finished game"** (completionist.me). Savepoint's pipelines already keep per-game totals; a perfect/mastered game whose total grew (RA set revision, Steam DLC achievements) could be flagged in Completions. Verify against how Savepoint currently shows a perfect game that lost 100%.
9. **Milestones** (PSNProfiles): 1,000th unlock, 100th completion, first RA mastery, with dates; derivable from `history/{YYYY}.json`.
10. **Guide links** (PSNProfiles, TA walkthroughs, AStats/Steam Hunters): a link-out on the game sheet to a guide search per platform (RA's own guide link where the set has one, PSNProfiles-style sites don't cover Steam/RA). Low effort, low value; acceptable since the game sheet is the only place links out are allowed.
11. **Difficulty score beyond rarity** (TA difficulty votes, TA Ratio): Savepoint has rarity and RA's RetroPoints ratio; Steam/Xbox have no ratio equivalent. A per-game "rarity-weighted score" could be computed from stored `r` values, but the value to one user is low.
12. Out of scope by design: leaderboards, friends, contests, social feeds, PlayStation.

## Which fit a single-user static site without a server?

### Takeaway
Almost all the gaps fit Savepoint's existing model (hand-kept JSON on `main`, edited in the local admin; computed in the browser or at deploy). Only time-to-beat needs an outside data source, and that is a pipeline/deploy-time fetch, not a live backend; push notifications are the one feature that genuinely needs a server-side sender.

### Cited Findings
- Savepoint's pattern for hand-kept lists edited in the admin and read by the site: `data/hub/farm-games.json`, `hidden-games.json`, `idle-games.json`, `data/{steam,xbox}/win-conditions.json` (project CLAUDE.md, "Excluded games" and "Beaten games")
- HLTB data: Playnite's HLTB plugin scrapes HLTB and offers an HLTB login — [Lacro59](https://github.com/Lacro59); no official HLTB API found in this research (gap). RA exposes median time-to-master on its game page (2025.11.14), but whether the public API returns it was not verified — [RA forum](https://retroachievements.org/forums/topic/33225)
- Desktop trackers that do real-time unlock popups run locally and poll platform APIs (Steam Web API key, OpenXBL key, RA account) — [Achievement Scavenger](https://github.com/batureren/achievement-scavenger)

### Inferences
| Gap | Static fit | How |
|---|---|---|
| Up next / dropped status | Yes | hand-kept `data/hub/backlog.json`, admin editor, read by Playing and the game sheet |
| Notes + rating | Yes | hand-kept JSON (notes are public on the deployed site; keep that in mind) |
| Goals / targets | Yes | config in `data/hub/config.json` + computed progress |
| Period summary (month/year) | Yes | browser-computed from `playtime/` and `history/` |
| Milestones | Yes | computed from `history/{YYYY}.json` at deploy or in browser |
| Random pick | Yes | browser only |
| New achievements on finished games | Yes | pipeline already rewrites per-game totals; diff at pipeline time |
| Guide links | Yes | URL templates on the game sheet |
| Time to beat (HLTB) | Yes with caveats | fetched by a pipeline or admin step and cached in a JSON file; scraping HLTB is unofficial and fragile (no API found); TA requires scraping too; RA median time-to-master might be in the RA API (unverified) |
| Difficulty score | Yes | computed from stored rarity |
| Push notifications (unlock, "new achievements added", goal reached) | **Needs backend** | Web Push needs a server to send; a GitHub Actions run could send via a push service, but that is a service + keys, not static. Not recommended for a one-person dashboard checked daily |
| Leaderboards / social / contests | Needs backend + other users | out of scope |

## What is new in this space in 2025–2026?

### Takeaway
The 2026 movement is (a) TrueAchievements' weekly "TA Evolved" feature drops (difficulty ratings, period summaries, targets, multiple to-do lists, Mythic achievements), (b) RetroAchievements' React game page with median time-to-master and an annual recap email that now names your rarest unlock, (c) Xbox Mythic achievements, (d) Microsoft skipping its 2025 Xbox recap while Steam Replay continued, and (e) a wave of cross-platform desktop/mobile trackers that include RetroAchievements (Achievement Watcher Next, Achievement Scavenger, Area X, Trophy Hunter, GameTrack).

### Cited Findings
- TA Evolved weekly features from 3 July 2026 — [TA Evolved](https://www.trueachievements.com/event/ta-evolved); [recap](https://www.trueachievements.com/news/ta-evolved-so-far)
- Xbox Mythic Achievements added to TA "the same week they went live on Xbox", with share images and leaderboards — [TA recap](https://www.trueachievements.com/news/ta-evolved-so-far); Area X app added official Xbox Mythic data and a Mythic border — [Area X App Store](https://apps.apple.com/us/app/area-x-ps-trophy-tracker/id1026114544). (Savepoint's backlog parks Mythic until OpenXBL exposes it: `backlog/xbox-mythic.md`.)
- RA annual recap email adds most unique achievement (Nov 2026) — [RAWeb 2026.11.27](https://github.com/RetroAchievements/RAWeb/releases/tag/2026.11.27)
- RA new game page with median time-to-master (2025) — [RA forum](https://retroachievements.org/forums/topic/33225)
- RA renamed Softcore to Casual — [RA docs FAQ](https://docs.retroachievements.org/general/faq.html)
- Infinite Backlog added RA import (1.6.0) and has a 2.0 rebuild in beta — [Release 1.6.0](https://www.patreon.com/infinitebacklog/posts/release-1-6-0-68895378); [TwoAverageGamers](https://www.twoaveragegamers.com/infinite-backlog-vs-savepoint-which-one-picks-for-you/)
- Achievement Watcher Next 3.12.9 (30 Nov 2026), Windows/Linux, covers RA and emulators, unlock popups and overlay — [GitHub](https://github.com/Shirowwww/Achievement-Watcher-Next)
- Achievement Scavenger (2026), Steam/PSN/Xbox/RA overlay with hints, guides, missable warnings, mobile companion; uses OpenXBL like Savepoint — [GitHub](https://github.com/batureren/achievement-scavenger); [site](https://achievementscavenger.batureren.com/)
- No official Xbox Year in Review for 2025 — [Windows Report](https://windowsreport.com/no-xbox-year-in-review-2025-yet-use-trueachievements-recap-instead/)
- Name collision: a third-party comparison is titled "Infinite Backlog vs SavePoint (2026)", so another product called SavePoint exists in the same space — [TwoAverageGamers](https://www.twoaveragegamers.com/infinite-backlog-vs-savepoint-which-one-picks-for-you/)

### Inferences
- Savepoint's backlog item for Mythic achievements may be worth revisiting: TA and Area X show Mythic data is now available to third parties via some route, though whether OpenXBL exposes it was not checked.
- RA's "rarest unlock of the year" recap stat is something Memory Card already does (its `rare` slide), so Savepoint is level with RA there.
- The name collision with another "SavePoint" product matters only if Savepoint's public template is promoted.

### Gaps
- Did not check Reddit threads (r/RetroAchievements, r/patientgamers) for user wishlists; the recurring-feature list rests on product pages, not user demand.
- Did not verify whether the RA web API exposes median time-to-beat/master, or whether OpenXBL now exposes Mythic achievements.
- What the other "SavePoint" product does was not looked at.
- PlayStation Wrap-Up, Nintendo Year in Review and Backloggd/Grouvee year features were not researched in detail.

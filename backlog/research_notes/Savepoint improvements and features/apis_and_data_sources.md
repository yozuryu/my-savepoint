# APIs and data sources for Savepoint (state as of December 2026)

Baseline, checked in the repo (read-only):
- RA: `scripts/ra-pipeline.js:6-15` imports `getUserProfile`, `getUserRecentAchievements`, `getAchievementsEarnedBetween`, `getUserCompletionProgress`, `getUserAwards`, `getUserPoints`, `getGameInfoAndUserProgress`, `getUserRecentlyPlayedGames`, `getUserSummary`, `getUserWantToPlayList`. Package `@retroachievements/api` 2.10.0 installed; npm shows 2.10.0 (2026-02-04) is still the newest release (`npm view`, run 2026-12-06).
- Steam: `scripts/steam-pipeline.js:131-137` calls `ISteamUser/GetPlayerSummaries/v2`, `IPlayerService/GetOwnedGames/v1` (`include_appinfo`, `include_played_free_games`), `IPlayerService/GetRecentlyPlayedGames/v1`, `ISteamUserStats/GetPlayerAchievements/v1`, `GetSchemaForGame/v2`, `GetGlobalAchievementPercentagesForApp/v2`, store `api/appdetails`.
- Xbox: `scripts/xbox-pipeline.js:146-218` calls OpenXBL `/account`, `/achievements` (title list), `/achievements/player/{xuid}/{titleId}`, `/achievements/x360/{xuid}/title/{titleId}`.
- SteamGridDB: `scripts/lib/steamgriddb.js` (base `https://www.steamgriddb.com/api/v2`), admin-only.
- Functions the installed RA package exports but the pipeline does not use (from `node_modules/@retroachievements/api/dist/*.d.ts`): `getAchievementCount`, `getAchievementDistribution`, `getAchievementOfTheWeek`, `getAchievementsEarnedOnDay`, `getAchievementUnlocks`, `getActiveClaims`, `getClaims`, `getComments`, `getConsoleIds`, `getGame`, `getGameExtended`, `getGameHashes`, `getGameList`, `getGameProgression`, `getGameRankAndScore`, `getGameRating`, `getLeaderboardEntries`, `getRecentGameAwards`, `getTopTenUsers`, `getUserClaims`, `getUserCompletedGames`, `getUserGameLeaderboards`, `getUserGameRankAndScore`, `getUserProgress`, `getUserSetRequests`, `getUsersFollowingMe`, `getUsersIFollow`.

## RetroAchievements: endpoints that exist but the pipeline doesn't call

### Takeaway
The RA Web API has ~45 documented endpoints in 9 groups; Savepoint uses 10. The most useful unused ones for a personal dashboard are the user's leaderboard entries per game, per-game rank/score (incl. "latest masters"), game metadata (`getGame`/`getGameExtended`: genre, developer, publisher, release date), unlock distribution (set difficulty), and game hashes; the npm package is current (2.10.0) but has no wrapper for every documented endpoint (no `getGameLeaderboards`, no ticket endpoints).

### Cited Findings
- The official docs list these groups and pages: User (Profile, Unlocks most recent / by range / on date, Game Progress, Completion Progress, Awards, Claims, Game Rank and Score, Points, Specific Games Progress, Recently Played, Summary, Completed Games, Want to Play, Users I Follow, Users Following Me, Set Requests); Game (Summary, Extended Details, Supported Game Files = hashes, Achievement IDs, Unlocks Distribution, High Scores, Progression); Leaderboards (Game Leaderboards, Leaderboard Entries, User Game Leaderboards); System (All Systems, All System Games and Hashes); Achievement (Achievement Unlocks); Comment (Comments); Feed (All Recent Game Awards, Active Claims, Inactive Claims, Top Ten Ranked Users); Event (Achievement of the Week); Ticket (by ID, most ticketed games, most recent, game / developer / achievement ticket stats). Nothing is marked new or deprecated. — [RA API docs index (llms.txt)](https://api-docs.retroachievements.org/llms.txt)
- `API_GetUserGameLeaderboards` (params `i` game, `u` username or ULID, `c` up to 500, `o` offset) returns only leaderboards the user has a score on, each with `Title`, `Description`, `Format`, `RankAsc` and `UserEntry` {`Score`, `FormattedScore`, `Rank`, `DateUpdated`}. — [RA docs: User Game Leaderboards](https://api-docs.retroachievements.org/v1/get-user-game-leaderboards.md)
- Usernames can change on RA (as of 2025); the docs recommend resolving a username to its ULID first and querying by ULID. — [RA docs: User Game Leaderboards](https://api-docs.retroachievements.org/v1/get-user-game-leaderboards.md)
- Auth is an API key in the `y` query parameter; rate limiting is enabled but no number is published; the docs ask clients to cache because "game data is very static", and say higher limits can be requested in the `#coders` channel of the RA Discord. Breaking changes are rare and announced in release notes. Official clients: Node (`RetroAchievements/api-js`) and Kotlin. Missing data can be requested in a GitHub Discussion. — [RA API docs welcome](https://api-docs.retroachievements.org/)
- npm release history of `@retroachievements/api`: 2.6.0 (2025-06-19), 2.7.0 (2025-09-10), 2.8.0 / 2.9.0 (2026-01-10), 2.9.1 (2026-01-13), 2.10.0 (2026-02-04); no release since. — `npm view @retroachievements/api time` (run 2026-12-06)

### Inferences
- Best fits for Savepoint (all keyed, official, same auth as today, so no new secret; all cacheable in the game files the pipeline already writes):
  - **`getUserGameLeaderboards`** per game with unlocks: a "Leaderboards" block in the RA game sheet (rank, formatted score). Only worth calling in the midnight run or when a game's unlocks change; one call per game.
  - **`getUserGameRankAndScore`**: the owner's rank on each game's points ranking (e.g. "#12 of 3,400 masters"). Same cadence.
  - **`getGame` / `getGameExtended`**: genre, developer, publisher, release date for RA games: the static metadata Savepoint has none of today; fetch once per game and cache forever.
  - **`getAchievementDistribution`**: how many players have N achievements of a set; gives a "set difficulty" curve and where the owner sits.
  - **`getGameHashes`**: which ROM hashes are supported; niche (helpful in the admin when picking a hash), not for the site.
  - **`getAchievementOfTheWeek`**: one global call a day; could show "AotW: unlocked / not" on the hub. Low value unless the owner plays it.
  - **`getComments`**: comments on the owner's wall / games / achievements; social, low value for a personal dashboard.
  - `getUsersIFollow` / `getUsersFollowingMe`: friends' activity; scope creep for a single-user site.
  - Claims, set requests, tickets, top ten: developer / community data, not personal stats; skip.
- RA has no published numeric rate limit, so extra per-game calls should stay in the midnight run (as `--refresh-games` already does) rather than the 30-minute runs.
- If the owner ever renames on RA, the pipeline's `RA_USERNAME` calls may keep working only if RA resolves old names; switching to ULID would be more robust (inferred from the docs note, not tested).

### Gaps
- The docs do not publish a numeric RA rate limit; I found no 2025–2026 report of a specific number.
- I did not find an RA changelog listing which endpoints were added in 2025–2026 (the docs mark nothing as new). The leaderboard and ULID support look recent but I can't date them from sources.
- `getGameLeaderboards` (documented as "Game Leaderboards") has no wrapper in package 2.10.0; it would need a raw `call`/fetch. Not verified whether a newer package is planned.

## Steam: wishlist, reviews, badges/level, per-platform playtime, Year in Review

### Takeaway
Steam's `GetOwnedGames` already returns per-platform and Deck playtime (`playtime_windows/mac/linux/deck_forever`), offline playtime (`playtime_disconnected`) and `rtime_last_played` when the key belongs to the requested account, so Savepoint can add a "where I played" split with no new call. The wishlist has an official keyless-or-keyed endpoint (`IWishlistService/GetWishlist`), and Steam's personal Year in Review is reachable through the undocumented `ISaleFeatureService/GetUserYearInReview`, which gives per-month, per-game playtime and sessions back to 2022: the only source of Steam play history before Savepoint's own log (2026-03-25).

### Cited Findings
- `GetOwnedGames` response keys seen in real responses: `appid, content_descriptorids, has_community_visible_stats, has_leaderboards, img_icon_url, name, playtime_2weeks, playtime_deck_forever, playtime_disconnected, playtime_forever, playtime_linux_forever, playtime_mac_forever, playtime_windows_forever, rtime_last_played`. — [nwverse/persona-extensions #1470 / search summary](https://github.com/nwverse/persona-extensions/issues/1470); field meanings (Deck minutes, offline minutes) — [SteamWebAPIs.jl IPlayerService](https://neroblackstone.github.io/SteamWebAPIs.jl/dev/IPlayerService/)
- `rtime_last_played` is a Unix timestamp in seconds, 0 = unknown; reported to be returned only when the API key belongs to the account being queried (other keys get only `appid` and `playtime_forever`). — [Steam Community thread](https://steamcommunity.com/discussions/forum/7/4361249282371665215/?l=english)
- It is undocumented whether `playtime_forever` includes `playtime_disconnected`: one live response (Sept 2026) had 15 min total, 30 min disconnected, 2 min Deck, and Deck offline sessions still went missing. — [willbradshaw/gameplot #30](https://github.com/willbradshaw/gameplot/issues/30)
- `img_logo_url` / `logo_url` are no longer returned (removed from the proto); canonical definition is `CPlayer_GetOwnedGames_Response` in `steammessages_player.steamclient.proto`. — [AuthFailed/steamy-py #21](https://github.com/AuthFailed/steamy-py/issues/21)
- Wishlist: the old `store.steampowered.com/wishlist/.../wishlistdata` stopped working in November 2024; `IWishlistService/GetWishlist/v1?steamid=` returns `response.items` with `appid`, `priority`, `date_added`; also `GetWishlistItemCount` and `GetWishlistSortedFiltered` (paged, sorts, filters, optional item data). Sources disagree on whether a key is needed (one tested keyless on 2026-10-28). A private profile and an empty wishlist both return `{"response":{}}`. — [jpechaves/steam_api #104](https://github.com/jpechaves/steam_api/issues/104), [PR #110](https://github.com/jpechaves/steam_api/pull/110), [Playnite ITAD plugin #64](https://github.com/Lacro59/playnite-isthereanydeal-plugin/issues/64)
- Steam's public (keyless) supported-API list, fetched 2026-12-06, contains `IWishlistService` {`GetWishlist`, `GetWishlistItemCount`, `GetWishlistSortedFiltered`}, `IStoreService` {`GetGamesFollowed`, `GetGamesFollowedCount`, `GetRecommendedTagsForUser`}, `ISteamUserStats` {`GetGlobalAchievementPercentagesForApp`, `GetGlobalStatsForGame`, `GetNumberOfCurrentPlayers`}. Keyed methods (e.g. the rest of IPlayerService) only show with a key, which I did not use. — [GetSupportedAPIList](https://api.steampowered.com/ISteamWebAPIUtil/GetSupportedAPIList/v0001/)
- Year in Review: `ISaleFeatureService/GetUserYearInReview/v1`, Web API key auth, SteamID + year; returns per-month, per-game playtime (seconds) and session counts, sessions per platform, longest streak, first sessions and tag weights; available from 2022 through the last completed year, a year settles on 1 February of the next year; an empty `response` means not yet generated; includes unowned games (Family Sharing, demos, refunds). Not in Valve's documentation and "may close without notice"; field shapes come from community-extracted protobufs. — [thomas-lg-lab/respawn PR #58 (merged 2026-11-25)](https://github.com/thomas-lg-lab/respawn/pull/58)
- A Steam Community guide uses the same method with `force_regenerate` through XPaw's explorer to rebuild a broken review. — [Steam Community guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3138554573)
- The 2025 "Steam Year in Review" Steamworks post is about developer tools (a new Sales Data API, `GetDetailedSales`), not player data. — [Steamworks news](https://store.steampowered.com/news/group/4145017/view/528746884222682052)
- XPaw's explorer lists `IPlayerService`, `ISaleFeatureService` and `IUserReviewsService` interfaces and notes some methods take only API keys and some only access tokens. — [steamapi.xpaw.me](https://steamapi.xpaw.me/)

### Inferences
- **Per-platform / Deck playtime**: zero new requests: the pipeline already gets `GetOwnedGames` with the owner's own key; it just doesn't keep these fields. A Deck / Windows / Linux split per game, and a Deck share in Analytics or Memory Card, is the cheapest new feature on this list. Caveat: the relation of `playtime_disconnected` to `playtime_forever` is unclear, so don't add them together.
- **Year in Review**: one call per year (2022–2025, then once a year after 1 Feb) could backfill Steam play per month for years where the Memory Card currently has unlocks only ("play time exists only from 25 Mar 2026", CLAUDE.md Memory Card). Monthly granularity, not sessions, so it fits Memory Card and Analytics' month views, not the day-based Activity. Store the raw answer once (it's history, it won't change), so the undocumented endpoint disappearing later costs nothing.
- **Wishlist**: one call per midnight run; a Steam "want to play" list to mirror RA's `watchlist.json`, and a source for the shared series of unreleased / unowned games. Needs the profile's wishlist to be public if called keyless.
- **Badges / Steam level** (`IPlayerService/GetBadges`, `GetSteamLevel`): long-standing keyed methods; low value for a stats dashboard (a level number in the Steam header at most).
- **Reviews**: I found no endpoint that lists a user's own reviews; `IUserReviewsService` appears only in community explorers, and the review exports found are per-app (`GetAppReviews`), not per-user. Skip.
- Steam Web API terms and the 100,000 calls/day key limit were not re-verified this session (developer.valvesoftware.com returned 403); Savepoint's usage is far below any limit either way.

### Gaps
- Could not fetch Valve's own docs (403) to confirm `GetBadges` / `GetSteamLevel` / `GetLastPlayedTimes` parameters or key-vs-token requirements; the keyless list doesn't show keyed methods.
- No primary source on whether `GetUserYearInReview` exposes a Deck-specific split (the PR says "sessions per platform" without naming them).
- Not verified whether `GetWishlist` needs a key for the owner's account; the cheap test is one keyed call from the pipeline.
- No 2025–2026 Valve announcement found that changes the player-facing Web API.

## Xbox: OpenXBL reliability and alternatives

### Takeaway
OpenXBL's free tier is still 150 requests/hour, counts every request (including errors and cached responses) against it, and sits on top of Microsoft's own per-user throttling; the same "429 on the very first request" symptom Savepoint saw was reported by another project in Sep 2026 and traced to the hourly quota being used up by a previous run in the same hour. The real alternative is calling Microsoft's Xbox Live services directly with the owner's own OAuth refresh token (`@xboxreplay/xboxlive-auth` in Node, or `xbox-webapi-python`), which also exposes `MinutesPlayed` playtime that Savepoint currently lacks for Xbox.

### Cited Findings
- OpenXBL free tier: 150 requests per hour, no credit card; only the free tier is shown on the home page; "Not affiliated with Microsoft or Xbox"; status page at status.xbl.io. — [xbl.io](https://xbl.io/)
- "Requests exceeding your OpenXBL rate limit will receive a 429 status code. Your limit resets every hour." Every HTTP request counts, including errors and cached responses; check `X-RateLimit-Remaining`. Microsoft's Xbox Live services additionally enforce Fine-Grained Rate Limiting per user per title, with burst (15 s) and sustain (5 min) windows, so aggressive polling can be throttled even within the OpenXBL quota. — [xbl.io getting started / pricing (search summary)](https://xbl.io/getting-started), [xbl.io/pricing](https://xbl.io/pricing)
- unified-achievement-manager #384 (Sep 2026, closed): scheduled syncs failed with `OpenXBL /v2/achievements failed: 429` on the very first request; cause was a large library using up the hourly allowance in one sync so the next sync in that hour failed immediately; retry with backoff couldn't help; fix was fetching only titles whose progress changed. — [GitHub issue #384](https://github.com/TheRealestNwah/unified-achievement-manager/issues/384)
- OpenXBL wraps responses as `{content, code}`; an HTTP 200 with `code: 401` means Xbox Live rejected the linked Microsoft account (fix: sign out and back in at xbl.io), while a bad key is a real HTTP 401. — [kevyman/gamelib-mcp PR #216](https://github.com/kevyman/gamelib-mcp/pull/216)
- An older OpenXBL version reported quota overrun as "ERROR 403: API Rate Limit Exceeded"; usage is visible on the OpenXBL profile page. — [xbox2local README](https://github.com/jdaymude/xbox2local/blob/dev/README.md)
- OpenXBL is run by one person, so availability is outside the user's control. — [platjourney #106](https://github.com/renatoaug/platjourney/issues/106)
- Direct Microsoft route, Node: `@xboxreplay/xboxlive-auth` 5.1.0 (Apache-2.0, zero dependencies, Node 16+); refresh flow `live.refreshAccessToken(refreshToken)` → `xnet.exchangeRpsTicketForUserToken` → `xnet.exchangeTokensForXSTSToken`; the refresh needs the `XboxLive.offline_access` scope; the password `authenticate()` method can't handle 2FA. — [npm @xboxreplay/xboxlive-auth](https://www.npmjs.com/package/@xboxreplay/xboxlive-auth), [Custom Azure app docs](https://github.com/XboxReplay/xboxlive-auth/blob/master/docs/02-Custom_Azure_Application.md), [Methods](https://github.com/XboxReplay/xboxlive-auth/blob/master/docs/05-Methods.md). npm shows 5.1.0 last modified 2025-08-25 (`npm view`, 2026-12-06).
- Direct Microsoft route, Python: `xbox-webapi-python` (OpenXbox) authenticates via the user's Microsoft account with OAuth2 against your own Azure AD app (personal accounts, localhost redirect, client secret) and has Achievements, TitleHub (title history by XUID), UserStats, Profile, Presence, People providers; a maintained fork is `tr4nt0r/python-xbox`. — [OpenXbox/xbox-webapi-python](https://github.com/OpenXbox/xbox-webapi-python), [tr4nt0r/python-xbox](https://github.com/tr4nt0r/python-xbox)
- `xbox-mcp` (built on xbox-webapi) reads `MinutesPlayed` through `userstats/batch` in batches of 50 titles, returns per-title achievements with unlock times, gamerscore and global rarity (360 fallback included), and refreshes tokens automatically, writing rotated refresh tokens back to disk; it defaults to the OpenXbox public client ID. — [VinsentY/xbox-mcp](https://github.com/VinsentY/xbox-mcp)

### Inferences
- Savepoint's own pattern (incremental: 2 calls + changed titles; midnight full refresh ~85 calls) is already the fix #384 landed on. The likelier causes of "429 on the first request even with quota left" are (a) OpenXBL's hourly window not being aligned with the run times, so the midnight run's ~85 calls plus manual / local test runs on the same key exhaust it, or (b) Microsoft's per-user FGRL surfacing as a 429 through OpenXBL. Cheap test: log `X-RateLimit-Remaining` (and any reset header) on every response for a week of runs before deciding anything.
- Direct Microsoft API in GitHub Actions is feasible but has one hard part: Microsoft rotates the refresh token on use, so each run must write the new refresh token somewhere durable (a GitHub secret needs a PAT with secrets write; the `data` branch is public-ish: the deployed site excludes private files, but the repo itself is public, so never commit it). Without that, the stored token dies after its lifetime and someone must log in again. Unverified: the exact refresh-token lifetime for personal Microsoft accounts.
- What the direct route adds beyond reliability: Xbox **playtime** (`MinutesPlayed`), which would let Xbox join Playing and Analytics' hours (both RA+Steam only today because "Xbox has no playtime" per CLAUDE.md).
- Terms: both OpenXBL and the direct route are unofficial for player data; the direct route uses Microsoft's own endpoints with the owner's own account, which is the same thing the Xbox app does. Low risk for a single personal account, but not a documented public API.

### Gaps
- No OpenXBL status history or public incident reports for Oct–Dec 2026 found; status.xbl.io content wasn't retrieved.
- Whether OpenXBL's hour is a fixed clock hour or a rolling window: not stated in the sources found.
- Paid OpenXBL tiers and prices: the pricing page content wasn't returned by the fetch.
- Refresh-token lifetime and rotation rules for Xbox Live personal accounts: not found in a primary source.

## Game metadata: time-to-beat, genres, release dates, covers

### Takeaway
IGDB is the best fit: official, free, Twitch client-credentials (no user login, so it runs fine in Actions), 4 requests/second, and it now has an official `game_time_to_beats` endpoint (HLTB-style hastily / normally / completely) plus genres, release dates and covers. HowLongToBeat has no official API and scraping it is fragile and against its terms; RAWG is usable (20k requests/month, backlink required, no redistribution); PCGamingWiki is open (60/min); SteamSpy and OpenCritic are niche.

### Cited Findings
- IGDB: rate limit 4 requests/second (429 above), up to 8 open requests; auth is a Twitch app's client ID + an app access token from `POST https://id.twitch.tv/oauth2/token?...&grant_type=client_credentials`; user credentials can't be used; the limit is per client ID. — [IGDB API docs](https://api-docs.igdb.com/), [Twitch dev forum](https://discuss.dev.twitch.com/t/igdb-authentication-and-tokens-need-server-app/28394)
- IGDB's V4 (2020) replaced the 50k request cap with the 4/s limit and moved accounts to the Twitch developer portal. — [IGDB V4 announcement](https://medium.com/igdb/igdb-api-v4-is-coming-6ba97874edbc)
- IGDB terms: a third-party guide says free for non-commercial use under the Twitch Developer Service Agreement, commercial use needs a partnership (not checked against the primary terms). — [scraperly IGDB guide](https://scraperly.com/scrape/igdb)
- IGDB time to beat: `POST /v4/game_time_to_beats` with fields `hastily, normally, completely, count, game_id`; values are averages in seconds, 0 = no data; separate endpoint, filter by `game_id`, up to 500 rows per call; the old `games.time_to_beat` field now returns 400. Coverage checked live on 2026-10-25: 9,575 rows (7,776 with a `normally` time) against ~320,000 main games, but 450 of the 500 most-rated main games have one; some figures rest on 1 submission. — [Questarr PR #1063](https://github.com/Doezer/Questarr/pull/1063), [BoardGamesEmpire #923](https://github.com/BoardGamesEmpire/board-games-empire-backend/issues/923)
- HowLongToBeat: no official API (owned by IGN / Ziff Davis); community wrappers call the site's internal `howlongtobeat.com/api`; a Node client extracts a changing key via Puppeteer / token extraction; a 2026-10-24 issue says scraping goes against HLTB's terms and breaks when the site changes; `howlongtobeatpy` 1.0.24 released 2026-09-29 after several 2026 releases (i.e. frequent breakage fixes). — [apis.io HLTB listing](https://apis.io/providers/howlongtobeat/), [HubGames #23](https://github.com/Diego-Mardomingo/HubGames/issues/23), [howlongtobeatpy on PyPI](https://pypi.org/project/howlongtobeatpy/)
- RAWG: free plan up to 20,000 requests/month, active backlink required on every page using the data, no data redistribution; plan card says non-commercial, API terms allow free commercial use under 20k requests / 100k MAU; Business $149/month. — [RAWG apidocs](https://rawg.io/apidocs), [omniplay/rawg on Packagist](https://packagist.org/packages/omniplay/rawg)
- PCGamingWiki: standard MediaWiki API with Cargo `cargoquery` (e.g. `tables=Game&fields=...Developers,Released,Cover_URL`), 60 requests/minute; underscore fields need an alias. — [PCGamingWiki:API](https://www.pcgamingwiki.com/wiki/PCGamingWiki:API)
- SteamSpy: no key, 1 request/s (1 per 60 s for `all`), data refreshed daily, unofficial with no guarantees. — [steamspypi](https://github.com/woctezuma/steamspypi)
- OpenCritic: via RapidAPI; free Basic plan 25 searches/day and 200 requests/day at 4 req/s; $19 and $50 paid tiers. — [OpenCritic on RapidAPI](https://rapidapi.com/opencritic-opencritic-default/api/opencritic-api/pricing)

### Inferences
- **IGDB time-to-beat** is the one metadata feature that changes what Savepoint can say: "you're 14h into a ~20h game", backlog size in hours for the RA want-to-play list and Steam wishlist, Memory Card "longest finished game". Matching games to IGDB ids is the real work: IGDB has external-id tables for Steam app ids (exact match); RA games need a name + platform search, which suits the admin (pick once, store `igdbId` in a hand-kept file on main, like `art.json`). Inferred: the `external_games` Steam mapping exists (not re-verified this session).
- Static metadata belongs in a build-once cache, not the 30-minute runs: fetch on midnight runs only for games without a cached entry; 4/s is plenty for a library of ~800 games.
- HLTB: don't. IGDB's numbers are thinner but official; HLTB scraping in GitHub Actions adds a Puppeteer dependency and breaks several times a year.
- RAWG's backlink-on-every-page rule and no-redistribution clause sit badly with a public static site that publishes the JSON; IGDB covers the same fields.
- PCGamingWiki: only interesting for PC facts (Deck verified, engine, save locations); low priority.
- SteamSpy / OpenCritic: owner counts and critic scores aren't personal stats; skip.

### Gaps
- I did not read IGDB's or Twitch's primary terms; the "non-commercial free" claim is secondary.
- I did not verify IGDB's `external_games` category ids for Steam / Xbox in 2026.
- No measurement of how many of the owner's RA games (retro, often obscure) have an IGDB time-to-beat row.

## PlayStation: psn-api / NPSSO in 2026

### Takeaway
`psn-api` is maintained (2.18.1, Aug 2026) and gives trophies plus real playtime (`getUserPlayedGames`), authenticated by an NPSSO cookie that the README says is equivalent to a password; it calls the PlayStation app's private endpoints, so it's unofficial and fragile, and nothing found says Sony permits it. Feasible in Actions with a stored refresh token, but only if the owner starts playing on PlayStation.

### Cited Findings
- `psn-api` latest 2.18.1 (published 2026-08-15), MIT, zero dependencies, repo `achievements-app/psn-api`. — [npm psn-api](https://www.npmjs.com/package/psn-api), [libraries.io](https://libraries.io/npm/psn-api); `npm view psn-api version` → 2.18.1 (2026-12-06)
- Auth: sign in at playstation.com, then open `https://ca.account.sony.com/api/v1/ssocookie` for a 64-char NPSSO; the README says to treat it like a password; `exchangeNpssoForAccessCode()` then `exchangeRefreshTokenForAuthTokens()` to avoid re-using the NPSSO. — [psn-api README](https://github.com/achievements-app/psn-api)
- A March 2026 write-up captured the NPSSO via a Playwright browser login and exchanged it for a bearer token. — [ps-wen status 2026-03-30](https://github.com/xXJSONDeruloXx/ps-wen/blob/main/docs/status/2026-03-30-npsso-acquisition.md)
- `getUserTitles` (trophy titles, up to 800 per call) hits `m.np.playstation.com/api/trophy/v1/users/me/trophyTitles`; `getUserPlayedGames` hits `.../api/gamelist/v2/users/me/titles` and returns lifetime playtime, play count, first/last played, PS4/PS5/PC category and cover art; one project calls it "Sony's most fragile endpoint". Playtime is keyed by store title id (CUSA/PPSA) and trophies by trophy set id (NPWR), so joining needs a lookup. — [psn-api docs: user trophies](https://psn-api.achievements.app/api-docs/user-trophies), [Project_Daily PR #434](https://github.com/Lasciviens/Project_Daily/pull/434)
- Sony has no official public API; psn-api uses the same endpoints as the PlayStation mobile app. — [psn-api README](https://github.com/achievements-app/psn-api)
- Sony reportedly planned to drop "PSN" branding by September 2026; no source ties that to API changes. — [Wikipedia: PlayStation Network](https://en.wikipedia.org/wiki/PlayStation_Network)

### Inferences
- Shape would mirror Xbox: incremental by trophy title `lastUpdatedDateTime`, per-title trophies only when changed; playtime gives PSN the play-time features Xbox lacks.
- The same token-rotation problem as the direct Xbox route applies in Actions.
- Risk is to the owner's own account (private endpoints, automated access); low for a few calls an hour, but not zero and not documented.

### Gaps
- No primary statement of Sony's ToS on automated access; no 2025–2026 reports of bans for psn-api use found (not searched deeply).
- NPSSO / refresh-token lifetimes not confirmed from a 2026 source.

## Other sources: Discord, Steam Deck, RetroArch, GOG Galaxy

### Takeaway
Little of value here for a GitHub-Actions-plus-static-site setup: these sources are local to a device or give no history, so they would need a local agent pushing data, which Savepoint has avoided so far.

### Cited Findings
- Steam Deck playtime is already in `GetOwnedGames` (`playtime_deck_forever`), so no Deck-side source is needed. — [SteamWebAPIs.jl IPlayerService](https://neroblackstone.github.io/SteamWebAPIs.jl/dev/IPlayerService/), [gameplot #30](https://github.com/willbradshaw/gameplot/issues/30)

### Inferences
- **Discord Rich Presence**: presence is live state only; I found no API that returns a user's past presence history, so it would need a bot logging presence 24/7, outside Actions' run-and-exit model. Skip.
- **RetroArch**: runtime logs and playlists live on the device (local files); they'd add per-core / non-RA playtime but need a sync step from the device (e.g. a script pushing to the repo). RA's own `userTotalPlaytime` already covers RA-hashed games.
- **GOG Galaxy**: its integrated library and playtime live in a local SQLite database on the PC; GOG has no public user-stats web API that I found. Only worth it if the owner plays on GOG.

### Gaps
- No searches were run on Discord, RetroArch or GOG in this session (budget went to the main platforms); the inferences above are unverified and should be checked before any decision.

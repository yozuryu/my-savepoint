# Completions share cards: the timeline, one card per year

**Design by Fable 5.2** · 13 Dec 2026 · Status: **built 13 Dec 2026** (`assets/share-done.js`, `assets/share-done.css`): A · Timeline for story and post, **newest first** (the oldest fold into "+N earlier" at the bottom), B · Months as the wide card only, the Shelf from 4 games, the year row in the sheet plus a share button on each open year. Changes from this design: the medal is not repeated on the "Beaten with" line, "Longest" puts the hours in its label so only the name can be cut, and B's story and post are not offered.

The ask: "a share card for the Completions page, but in timeline style, and it should be possible to choose a share card per year." Today the page has one card, the Shelf (`s16` / `p9` / `w10`): every finished game as a tile, top tier first, all time only. It says how many, not when. These two designs say when, and both take a year. They join the Shelf, they do not replace it.

- **A · Timeline**: the page's phone timeline as a card. A line, a ring where a month starts, the games in date order with their names.
- **B · Months**: the Shelf put in time. Twelve months as an axis, every finished game a tile on its month.

Files:

- Contact sheet: [`samples/sheet.jpg`](samples/sheet.jpg); one file per card: `samples/{a-timeline|b-months}-{set}-{story|post|wide}.jpg` (63 cards)
- The year picker: [`samples/picker.jpg`](samples/picker.jpg) (the share sheet at the phone's 450px, at 2×)
- Source: `completions.html` (`?d=a|b&s=<set>&k=story|post|wide` for one card at real size, `&z=.417` to see it at phone width, no query for the sheet, `?picker=1` for the picker, where the year, format and design buttons work); `node render.cjs [a|b] [set…] [story|post|wide] [sheet] [picker]` writes `data.js` from `data/` and the samples; `node render.cjs check` loads every card and reports anything outside its safe box, any text under the smallest size and any picture that failed with no fallback left (**clean on 13 Dec, 63 cards**)
- Rules kept: story content between y=262 and y=1670, post inside 64px, wide inside 40px; smallest text 22px (uppercase labels on the wide cards 16–18px); one accent per card (gold when the set has a completed game, silver when beaten is the best); blurred backgrounds centred and covering; no SteamGridDB (RA games are their own icon on their own blurred in-game screenshot); Steam `library_hero` above 460px wide, else the banner (`headerUrl` when it moved), falling back to `capsule_616x353`; Xbox through `?w=`; RA titles: tilde tags as badges, a subset on its own gold line under the name; no `color-mix()`; display type in Oxanium
- **Tiers:** completed is ★ in gold; beaten is the medal (Lucide 0.263.1 `Medal`, the page's icon) stroked in silver `#b8c4ce`, drawn as inline SVG at the size of the text beside it, in the counts, the rows, the year lines and the win-condition line. Never a flag. Both are drawn because Oxanium has neither glyph

## The numbers

`render.cjs` repeats `completions/app.js`: RA mastery and hardcore beaten awards, Steam / Xbox `perfectGames` and `beaten.json`, `dedupeCompletions` (a beaten entry goes only when the same game was completed in the same calendar year), hidden games out, years and months in `Asia/Jakarta`. 60 finished games in 10 years:

| Set | What | Finished | ★ | Beaten | Played | Platforms | Shape |
|---|---|---|---|---|---|---|---|
| `y26` | 2026, the running year | 11 | 5 | 6 | 130h | RA 7 · Steam 4 | 5 months, 6 in May |
| `y17` | 2017, the fullest year | 14 | 10 | 4 | 256h | Steam 14 | 8 months, 4 in July |
| `y23` | 2023 | 11 | 0 | 11 | 9h | Xbox 10 · Steam 1 | 7 months |
| `y24` | 2024 | 7 | 2 | 5 | 190h | Steam 3 · Xbox 4 | 6 months |
| `y25` | 2025 | 5 | 0 | 5 | 164h | Steam 4 · RA 1 | 4 months |
| `y19` | 2019, a thin year | 3 | 0 | 3 | 116h | Steam 3 | 3 months |
| `y21` | 2021, one game | 1 | 0 | 1 | 35h | Steam 1 | |
| `all` | All years | 60 | 18 | 42 | 1,402h | Steam 38 · Xbox 14 · RA 8 | 2015–2026, none in 2020 and 2022 |
| `ra` | RA only, all years | 8 | 2 | 6 | 40h | | 2026: 7, 2025: 1 |
| `st` | Steam only, all years | 38 | 16 | 22 | 1,362h | | 10 years |
| `ra26` | RA only, 2026 | 7 | 2 | 5 | 39h | | 3 months, 5 in May |
| `xb` | Xbox only, all years | 14 | 0 | 14 | none | | 2023: 10, 2024: 4 |

Not listed as sets: 2018 (6), 2016 (1), 2015 (1). The brief's counts came from Memory Card (2017: 12); the page's rule gives 14 for 2017, because Memory Card leaves farms out and the Completions page does not. The cards follow the page.

## A · Timeline

Story, post, wide. The header is the year, big, in the accent, with the page's year line beside it (`11 games finished so far`, `★ 5 completed · medal 6 beaten`, `130h played`). Under it the page's timeline: one line down the card, a ring where a month starts, the month in the gutter left of the line (with `6 games` under it when the month has more than one), and the games newest first like the page. Each game has its picture with the tier as an edge (gold or silver, the page's left edge), its name, ★ or the medal, and the date.

The list takes the height the card has left and picks its own zoom:

| Games | Story | Post | Wide |
|---|---|---|---|
| 1 | one card: art across, name, win condition or rarest unlock, hours | same | same |
| 2–4 | a card each (`y19`) | 2–3 cards | 2 cards |
| up to ~6 | rows of three lines: name (two lines), tier · platform, the fact; date and hours on the right (`y25`) | | three lines up to 3 |
| up to ~9 | rows of two lines: name; tier · platform · date · hours (`y24`) | same | two lines up to 5 |
| up to 14 | one line: picture, name, mark, date (`y26`, `y17`) | up to 13 | up to 12 |
| more | the oldest fold into one last line: small covers and `+3 earlier in 2017` | `y17` post | `y17` wide |

**All years** has two forms. Few enough games for rows (`ra`, `xb`): the same rows under year rings instead of month rings. More (`all`, `st`): **one line per year**, which is the page's closed-year line: the year, its ★ and medal counts, and its covers in the page's shapes (a banner for Steam, a square for RA and Xbox), wrapping up to three rows; the hero number becomes the total (`60 games finished since 2015`). So "All years" on a timeline card is the timeline zoomed out one step, the same way the page folds closed years.

Why it is better than the Shelf for a year: names. The Shelf is 60 anonymous tiles; this is a list a friend can read, in the order it happened, and it is the same picture the owner sees on the page.

Weak spots:

- **The wide card is a list, and a list is a poor link preview.** At 11–12 games the rows are 42px with 22px names; it is legible at full size and grey mush in a chat preview. B's wide card is the better wide. Two columns were tried for the wide card and dropped: 140px for a name.
- **RA icons break the whole-multiple rule in small rows.** 96px when the row is 96px or taller, else 48px (half, smooth), and on the wide card's 42px rows the icon is 42px. Only cards and three-line rows show RA pixel art at its real size.
- **Three-line rows cut the fact** ("Beaten with The Creek is b…") because the date column takes room. The win condition is the first thing to drop if this needs simplifying.
- A beaten game in a card or a three-line row shows the medal twice: on its tier line and on its "Beaten with" line (asked for; it reads a little heavy).
- A year with one game (`y21`) is one picture and a lot of quiet. It is honest, and the art carries it, but `library_hero` is cropped by luck when the box is tall.
- 2025's five rows leave about 190px unused at the bottom of the story: rows stop growing at 170px so a banner is not blown up.
- All years on the wide card shows one row of covers per year and `+10` for 2017. The story and post show everything.
- Long names are cut with an ellipsis on one-line rows ("STAR OCEAN - THE LAST HOPE - 4…").

## B · Months

Story, post, wide. The same header. Then the year as an axis with all twelve months on it, the empty ones too, oldest first like a calendar: a ring and a white label where something was finished, a dot and a grey label where nothing was. Every finished game is a square tile on its month with the Shelf's tier border (gold or silver). Story and post: the axis runs down and tiles run right, with the count after them. Wide: the axis runs across the bottom and tiles stack up, the count on top, so the card is a bar chart made of covers. Two facts under it: the busiest month and the longest game (or the rarest finish when the platform has no play time).

Tiles overlap by one step that is the same everywhere on the card, so a longer bar is always more games and nothing hides behind "+N". **All years**: the axis is the years, 2015 to 2026, with 2020 and 2022 as gaps (`b-months-all-wide.jpg` is the best single picture of the set: 14 in 2017, the quiet years, the return in 2023).

Why: it shows the shape of a year at a glance, which neither the Shelf nor A does: the empty months are part of the picture. It is the stronger wide card and link preview.

Weak spots:

- **No names.** It depends on covers being recognised; RA icons at 48px inside small tiles are not.
- **Thin years are mostly axis** (`y19`, `y21`: three tiles and nine grey months). Offer it from about 5 games.
- Steam tiles are the portrait cover cut to a square (the Shelf's rule: `library_600x900`, else the banner), so logos are often cut. Overlapped tiles show about half of each cover.
- Story / post and wide are turned 90° from each other, like the Analytics Week card: they do not look like one design at a glance.
- Newest-first in A, oldest-first in B. Each is the natural order for its form (a feed, a calendar), but the two cards disagree.

## The year picker

See [`samples/picker.jpg`](samples/picker.jpg) or open `completions.html?picker=1`.

**Recommended: a year row in the share sheet, plus a share button on each open year as a shortcut into it.**

1. **Year row in the sheet** (`.shr-yr`, new, above the preview; same chips as the format row): `All years 60 | 2026 11 · 2025 5 · 2024 7 · 2023 11 · 2021 1 · …`, one chip per year that has something under the page's filters, newest first, count in grey, scrolling sideways. About five chips fit at 450px, so the last three years and All years are visible without scrolling. Picking a year redraws the preview and every thumbnail, the Shelf included (its kicker becomes `Finished · 2026`). This is the one place every year can be reached, closed years too, and it costs no room on the page.
2. **A share button on each open year** (28px icon button between the year line and the chevron): opens the same sheet with that year picked. It makes the default right when the owner is looking at a year. It cannot be the only way in: closed years are one tight line of covers with no room for it, and it would put up to ten share buttons on the page if every year were open. The year header is one `<button>` today, so this means splitting it (a button inside a button is invalid).
3. **Defaults:** the header's Share opens on All years (what it shares today); a year's own button opens on that year.

Rejected: only the per-year buttons (closed years unreachable, All years needs a second kind of button); a year `<select>` (one more tap, no counts visible).

In the sheet, Timeline is the first design for a year and for All years; the Shelf stays last. With one or two games the Shelf is one or two tiles: hide it under 4 games.

## Implementation notes

- **What `shareShelf` passes.** Today: `{ kind: 'shelf', label, plat, platName, items: [{ p, id, top, icon }] }`. The timeline needs, per item: `at` (`completedAt`), `name` (the raw RA title, so `share-title.js` can parse tags and subsets; today's `gameName`), `console`, `pt` (`playtime`), the fact as `{ n, r }` (RA `rarest` / `winCondition` from the award; Steam and Xbox beaten `lastAchName` + `lastAchGlobalPct`; a Steam perfect game's rarest comes from `loadRarest`, which only runs for years on screen, so either let `recapArt()` in `share.js` read the game files of the picked year, at most 14, or show the final achievement, which the entry already has), and art that can be exported: RA the real `imageIcon` and `imageIngame` (never `wideUrl` or the `raIcon` pick: SteamGridDB has no CORS), Steam `headerUrl` and `coverUrl`, Xbox the unresized `iconUrl` and `heroUrl`. Pass every item the filters show and let the sheet cut by year: `openShare({ kind: 'recap', recap: shareShelf, year: 2026 })`; the sheet builds the year chips from the items
- **Years and months** must come from `assets/time.js` (`yearOf`, `monthKey`: the viewer's timezone), as the page groups them, or a game finished at 01:00 on 1 January lands in different years on the page and the card
- **The sheet** (`assets/share.js`): a `.shr-yr` row when `recap.kind === 'shelf'`, `st.year` in its state, `subjectOf()` returning the recap cut to that year; `label` and the file name carry the year. Copy link could be `completions/?year=2026` if the page learns to open that year (it has no such parameter today)
- **CSS** in its own stylesheet (`assets/share-timeline.css`), adopted alone in the card's shadow root like `share-period.css`: `.hd`, `.ring`, `.e`, `.col`, `.tile`, `.strip`, `.mo` are short names and `.hd` and the Ring design's classes already exist in `share-cards.css`
- **Layout needs the box height.** Both designs fill a box after the card is in the page (`layoutA` / `layoutB` read `clientHeight`). The designs in `share-cards.js` are strings. Either give a design an `after(root)` hook that `share.js` calls where it calls `fit()` (for the preview, each thumbnail and the export), or replace the measurement with constants: card sizes are fixed and the header and the name row have fixed heights, so the box is the same number for every card of a format
- Suggested ids: Timeline `s26` / `p26` / `w26`, Months `s27` / `p27` / `w27`
- `-webkit-line-clamp`, `text-wrap: balance` and flex gaps are used, as in the existing cards; no `color-mix()`, no `mask`

## Not verified

- No card went through html-to-image. Response headers checked on 13 Dec for one Steam `library_hero`, one Steam `library_600x900`, one RA icon and one Xbox store image (`Access-Control-Allow-Origin: *` on all four; the Xbox host answers a HEAD request with 500, a GET is fine)
- The counts were computed by the page's rules, not compared with the live page on screen
- Phone: judged from downscaled renders and the 450px picker mockup, not on the phone or inside Instagram. The 22–24px lines (dates, the second line of a row) are at the limit there
- No finished RA subset exists in the data, so no sample has a subset line. `&sub=1` renames the first RA game to test the line; looked at for one-line and two-line rows only
- Not rendered: a year with 15 or more games on the story; more than 12 years on B's wide axis (labels switch to `'15`); a month with more than 6 games; an Xbox completed (★) game (there are none); an RA game with the placeholder icon; a Steam game whose banner or cover moved; the picker with the platform filter on
- The Shelf thumbnail in the picker is a stand-in drawn here, not the real `s16` / `p9` / `w10`

## Pick

1. **A · Timeline**, story and post, for every year and for All years. It is what was asked for: the page's timeline, per year.
2. **B · Months, wide**, as the wide card of the set (and of All years), in place of A's wide list. B's story and post from about 5 games, as a second design.
3. **The year row in the share sheet**, with the share button on open years as the shortcut.

Unsure: newest-first (the page) against oldest-first for a finished year, which reads more like a story of that year; it is one `reverse()` in A. And whether B's story and post earn their place beside A, or B should be wide only.

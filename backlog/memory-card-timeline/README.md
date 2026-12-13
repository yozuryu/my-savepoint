# Memory Card: "Seen through" as a timeline

**Status: built 13 Dec 2026**, variant A in `memory-card/page.html` (class names `.tart`, `.tsub`, `.tmeta`, `.tfact` instead of the mockup's `.th`, `.sub`, `.meta`, `.fact`, which the page already uses), with `tags` and the Steam / Xbox beaten win condition added to the recap (`scripts/build-recap.js`) and the medal for beaten everywhere on the page. Owner's ask: "On Memory Card, the completion list should use timeline style."

## Files

- `timeline.html`: the mockup. Loads the real recap from `memory-card/{YYYY}/index.html` and draws only the section, with Memory Card's own tokens and CSS copied from `page.html`. Serve the repo root (`python3 -m http.server 8765`, after `npm run data:pull`) and open `/backlog/memory-card-timeline/timeline.html?y=2017`.
  - `v=a` (default) save log · `v=b` banner cards · `v=tiles` today's tiles, for comparison
  - `order=desc` newest first (default is January to December)
  - `edge=1` adds one **made-up** entry (an RA subset with a Hack tag and a long fact): no finished subset exists in the data yet
  - `still=1` no scroll reveal (screenshots)
- `frame.html`: shows the mockup in an iframe of an exact width (`?w=450&q=y%3D2017`); headless Chrome can't go under 500px.
- `shoot.sh <name> <width> "<query>"`: screenshot into `samples/` (2× pixels).
- `samples/`: `{year}-{variant}-{width}.png`. 450px: 2017, 2019, 2021, 2023, 2026 (A), 2026 with the edge entry, 2017 and 2026 (B), 2017 tiles. Desktop: 2017 A and B, 2026 A (with edge entry) and 2021 at 1280; 2026 A at 800.

## What it looks like (variant A, "save log": recommended)

The section header stays as it is ("Seen through", ★ n, medal n). Under it, one rail down the left in the year's colour.

- **A month** is a glowing square block on the rail (the page's memory-block mark, same as the slot dot in the hero), its name in Oxanium caps, and the count in Silkscreen when it holds more than one game. Only months with a finished game appear. Where months were skipped, the rail turns to dots for a longer stretch, so a quiet spring reads as distance.
- **A game** is a row hanging off the rail. Its **day of the month is a small pixel block on the rail itself**: solid gold for completed, a silver outline for beaten. Reading only the rail already tells the year: when, how often, which tier.
- **The card**: art in its own box on the left (124 × 58, the Steam banner's shape), every word on solid ground to the right: name (two lines, then cut), RA subset on its own gold line with a Subset badge, platform icon + the tier word in its colour (PERFECT / MASTERED / BEATEN) + console, then the fact: ★ rarest or last unlock / a medal for the ending, with its player % on the right in Oxanium (gold under 10%, like Rare finds). Completed cards have a gold edge and a faint gold wash; beaten ones a silver edge. The whole row links out (`g.url`), as the tiles do.
- **Art fallback**: Steam banner; RA / Xbox picked wide art; an RA game with only an icon gets the icon crisp (48px, pixelated) on its blurred screenshot, never the screenshot alone.
- **Order**: January to December. It is a year told from start to end, like the month grid above it. (The recap arrives newest first; `order=desc` shows that for comparison.)
- **Desktop (720px+)**: the rail and months stay; a month's games sit side by side (2 across, 3 from 1100px), each with its day block as a tab on the card's left edge.
- **Motion**: month headers and rows are `.rv` like every section; rows of a month follow each other by 50ms. The rail itself doesn't animate.
- 1 game (2021): one month, one row, 350px with the header. 3 (2019): three months, dotted gaps between. 11–12 (2017, 2023, 2026): 1,430–1,580px at 450px.

## Variant B ("banner cards")

Same rail, but a completed game is a card with the hero art across the top (3.1:1) and the words under it; beaten games stay rows. It gives back the art the tiles had and makes the tier gap obvious. Problems, visible in `2017-b-*.png`: Steam's `library_hero` has no logo and for small games is often nearly empty (VOI is a white dotted field, Hook a blank cream box, Hexcells one blue dot); and a year of 8 completed games is 2,630px on the phone, more than twice the tiles.

## Recommendation

**Variant A.** It holds for 1, 3 and 12 games, the banner always carries the game's logo, and it costs about 28% more height than the tiles (2017 at 450px: 1,578px against 1,237px, mockup chrome included in both). B only if the owner wants art first and accepts the blank heroes and the length.

## Better than the tiles, and what it loses

Better:
- The year has a shape: when things were finished, bursts (May 2026: six in two weeks) and gaps. The tiles were an unordered wall.
- Names sit on solid ground. The tiles put the name over the art with a gradient, the thing rejected in the Shelf round.
- The fact is shown for every game that has one. The tiles showed only a "% rarity" on Steam games and nothing on RA.
- Subsets and tilde tags have a place; today's tile shows neither (the recap has `subset`, the tile ignores it).

Loses:
- Art presence. A 124px banner is not a 200px tile; the section stops being the page's picture wall.
- Compactness: about a quarter longer for a 12-game year.
- The tier tag as a badge on the art; the tier is now the day block, the card edge and the coloured word.

## Weak spots

- **Steam / Xbox beaten rows and Xbox completed rows have no fact** (see notes below), so they are shorter and look plainer than RA beaten rows. 2023 is eleven such rows: a clean list, but the least rich sample.
- **RA picked art** is cropped by the page's existing `heroThumb`: 7th Dragon 2020 and Inventory Full show mostly empty background at this size. Same pictures the tiles use; more noticeable small.
- **Day block alone**: "03" under "April" needs the month header in view. On desktop the block is on the card, not the rail, so the rail there only carries months.
- **Two-digit pixel type** at 10px Silkscreen is small; it is a mark as much as a text. The row's `title` has the full date, which helps nobody on a phone.
- **Player %** has no label ("5.3%"), relying on the ★ / medal and gold-under-10% convention from the app. The fact also means different things: RA completed = rarest unlock, Steam perfect = last unlock, RA beaten = win condition.
- The 2-line name cut hits the longest title ("STAR OCEAN™ - THE LAST HOPE™ - 4K & Full HD…").
- Not looked at on the real phone, only in a 450px iframe in headless Chrome. I did not open the Completions page for a side-by-side (no server was running); the reference was `completions/app.js` (`TimelineGroup`, `YearOpen`).

## Story slide and Shelf pictures: leave them as tiles

Recommendation only, not designed. The `done` slide (450 × 800 and 800 × 420) and the Shelf share style are single frames: a rail with months and rows fits about 5 games tall and 3 wide, where the tile grid fits 8. A picture wants the art wall; the timeline is for scrolling. `tileHtml`, `.done` and `.dn` stay for them.

## Implementation notes for `page.html`

- **Markup**: only `doneHtml` (~line 917) changes: `<div class="done">…tileHtml…</div>` becomes the timeline (`timeline()`, `entry()`, `thumb()` in the mockup are written against the page's own helpers: `img`, `sized`, `esc`, `ICON`, `MONTHS_LONG`). Sort `R.completions` by `day` ascending first.
- **CSS**: add the block marked `NEW` in `timeline.html` (`.tl`, `.tm`, `.tmh`, `.tes`, `.te`, `.td`, `.tc`, `.th`, `.tx`, `.mini-tag`) and its two media rules. Drop the `.vb` rules if B isn't wanted. **Keep `.done` / `.dn`**: the story slide and Shelf use them. The 720px rule `.done { grid-template-columns: repeat(4, 1fr) }` then only matters to the story, which already sets its own columns under `.stage`.
- The new class names don't collide with anything in `page.html` today except to check `.sub` (the mockup uses `.tx .sub`; the page has `.stat .sub`, scoped, fine) and `.meta` / `.fact` (scoped under `.tx`; the page has `.grow .meta`, `.fact .num`: the bare `.fact span { display: block }` rule at line ~128 **will hit `.tx .fact span`**; rename the timeline's to `.tfact` when building).
- `loading="lazy"` as the page's `img()` does; the mockup forces eager for screenshots.
- **Recap fields** (`scripts/build-recap.js`, identical in the template, keep generic):
  - `subset`: already on `gameCard()`. Nothing to do.
  - **`tags` (needed for tilde tags)**: `parseTitle()` returns them (line 55) but the `games` entries (lines 73, 141) and `gameCard()` (line 192) drop them. Two real cases in 2026: `~Homebrew~ 2048` (NES) and `~Homebrew~ Inventory Full`. The mockup reads them from `data/ra/games/index.json` to show the placement; the page can't.
  - **Fact for Steam / Xbox beaten (optional)**: line ~168 has the win-condition achievement in `pick` and pushes no `fact`. Passing its name and global % would give those rows the medal line RA rows have. Xbox completed has no fact either (profile `perfectGames` carries none).
- **Beaten is a medal, never a flag (owner's correction).** No ⚑ anywhere. Oxanium / Figtree / Silkscreen have no medal glyph, so it is an inline SVG: Lucide 0.263.1 `Medal`, as on the Completions page (`MEDAL` in the mockup, `.medal`: silver `#b8c4ce`, sized in `em` to the text beside it). Completed stays ★ in gold. In the mockup: the section header count, the fact line of beaten rows, and the tier tag of the comparison tiles. **The page's existing flags should switch to the same medal when this is built**: `tierTag()` (line 715), the row meta `⚑ Beaten` in `rowHtml` (line 777), the section header count (line 916), and the "⚑ N beaten" chips: the hero stat chip (~line 886) and `tierLine` of the story's `done` slide; grep `⚑` in `page.html` for the rest (share-picture styles included). The path data was typed from memory of Lucide's `medal`: compare it with the package before shipping.
- After building: check the story's `done` slide and the Shelf pictures are untouched, `node scripts/build-recap.js`, look at 2017 / 2019 / 2021 / 2026 at 450px, add the changelog entry.

---

# Round 2: the story slide, its video and the share pictures

**Status: built 13 Dec 2026** in `memory-card/page.html` (`seenRail()`, `railFit()`, CSS `.tls` / `.tr`) and `scripts/render-recap.js` (the style list). Owner's ask: "update video and share card also, if need another design for that". This replaces the last section above ("leave them as tiles"): the tile grid is gone from the page (`tileHtml`, `sTiles`, `.done`, `.dn`).

## What was made

**One component, the rail** (`.tls`): the page's timeline for a frame of fixed size. A row is: the month in pixel type left of the rail (only where the month changes), the day block on the rail (gold filled = completed, silver outline = beaten), then the page's card (art in its own box, the words on solid ground, gold or silver edge). The rail turns to dots where months were skipped. No month header rows: they cost a row each, and that was the room the first round didn't have.

The frame says how much room it has; the rail takes the richest row that fits and lets rows grow to fill the room:

| Row | Height | Shows | Fits (tall slide) | Fits (two rails) |
|---|---|---|---|---|
| big | 86–92 px | name on two lines, tier line (platform, tier word, console), the closing achievement and its player % on a line of its own | up to 5 games | up to 6 |
| mid | 64–70 px | name on two lines; the achievement closes the tier line, the % at the right edge | 6–7 | 7–8 |
| dense | 38–50 px | name on one line, smaller type, the same tier line | 8–12 | 9–12 |

If even dense rows don't fit, the earliest games fold into a "+N earlier" line above the rail. No year needs it (12 is the most), so it is only checked with a made-up year (see Checked by hand).

**Wide frames run two rails side by side**, the year going down the first, then the second (2017: April to July left, July to December right; the month is named again at the top of the second rail). A month axis with tiles was the other option: it shows the shape of the year better, but a 62 px column has no room for a name, and names on art are out. On two rails the art is a little smaller and the console leaves the tier line where the achievement shares it.

Where it is used:

1. **Story slide `done`** (3+ finished games): heading, then the rail. Tall: one rail. Wide (desktop story): two rails. Rows are `.sa`, so they come in one after another by the story's plan (rise, slide, flip…, in order, backwards or shuffled, like every other slide); the rail's line is drawn by the rows themselves, so it grows as they land. Nothing is timed in JS: the film and reduced motion work as for the other slides.
2. **The `rare` slide** when a year has one or two finished games: one big row, or two dense rows, above the rarest finds (tall) or above the bookends (wide).
3. **Video** (`?card=film&s=done`): the same slide at 2.4×. No change to the renderer.
4. **Slide pictures** (`-slide-done.jpg`, `-slide-done-wide.jpg`): the same slide still.
5. **A sixth share style, Timeline** (`&style=timeline`, files `{YYYY}-link-timeline.jpg`, `{YYYY}-story-timeline.jpg`), drawn with CSS `zoom` on the rail so its type is as large as the frame allows:
   - Tall, 4+ games: brand, slot line, the year with "Seen through", ★ n completed and medal n beaten beside it, then one rail down the whole frame, the site line under it.
   - Tall, up to 3 games: the Card's head (year, title, the four numbers), then the counts and the rail, then the year strip. A rail of one row under a short head looked lost in 1,400 px.
   - Wide: brand and slot on one line, the year with the counts and the site, then two rails (one rail for one or two games, drawn large).

## The Shelf decision

**Shelf is the top games only now; finished games have Timeline.** Before, the Shelf was "top games, then finished games until the grid is full". In practice the tall Shelf never showed a finished game (5 tiles, 5 top games) and the wide one showed two of them, with a different caption (★ and a date) than the five tiles before them (rank and hours). So the picture that was meant to carry the finished games carried at most two, without saying which year they closed or with what. Timeline shows all of them with the day, the tier and the achievement. The wide Shelf goes from 7 tiles to 5 (one large, four small), the same as the tall one.

A year without a finished game (2020, 2022) has no Timeline picture: the page falls back to Card for `style=timeline`, the Share sheet leaves the thumbnail out, and `render-recap.js` skips the two files (it reads `finished` from `years.json`). `STYLES` is still in two places: `page.html` and `render-recap.js`.

## Checked by hand

Measured in headless Chrome at the real frame sizes (device metrics over the DevTools pipe, as `render-recap.js` does), top and bottom of the slide's pieces in the frame's own px. Limits: tall slide and film, brand row ends at 134 and the footer starts at 680; wide slide, 34 and 392; tall picture, 262 to 1670; wide picture, 46 to 584.

| Year (games) | Tall slide / film | Wide slide | Tall picture (rail, footer ends 1670) | Wide picture (rail) |
|---|---|---|---|---|
| 2017 (12) | 145–664, dense 40 px | 53–381, dense 44 | 616–1572, dense at zoom 2.04 | 207–578, dense at 1.4 |
| 2026 (11) | 146–663, dense 44 | 53–381, dense 44 | 621–1567, dense | 207–578, dense |
| 2023 (11) | 146–663, dense 44 | 53–381, dense | 614–1560 | 207–578 |
| 2024 (7) | 149–660, mid 70 | 52–382, mid | 620–1568, mid | 206–578, mid |
| 2018 (6) | 183–626, mid 70 | 53–381, big | 659–1529, mid | 206–578, big |
| 2025 (5) | 165–644, big 92 | 53–381, big | 612–1562, big at 2.1 | 206–578, big |
| 2019 (3) | 254–555, big 92 | 101–333, big (2 + 1) | 1039–1452 under the Card's head | 258–527 |
| 2021 (1, on the `rare` slide) | whole slide ends 656 | 52–382 | 1152–1338 under the Card's head | 291–493, one rail at 2.2 |

- No row clips its text in any of them (checked: the words' box against the card's). Names cut with "…" only in dense rows: the longest Steam titles, 1 of 12 in 2017 tall, 2 of 12 wide.
- **Live story at 450 × 800** (opened with Play, stepped to the slide): 2017 runs 112–712, footer at 770. Desktop story (1280 × 720, wide frame): 2026 fits the frame.
- **Video**: all five sections of 2026 rendered (`render-recap.js . 2026`, 311 s); `2026-video-done.mp4` is 10.6 s, 1.0 MB. Frames at 1.2, 2.4, 2.9, 3.3, 3.8 and 9.5 s looked at: cover, cover leaving, rows landing top to bottom, full rail. `samples/r2-2026-video-done-frames.jpg`.
- **Rendered by the real renderer**: 2017, 2021 (pictures), 2026 (pictures and videos), 2020 (no finished game: no Timeline files, 20 pictures instead of 22).
- **Made-up years** (a built page with its recap edited, deleted after): 2 finished games (one an RA subset with a Hack tag) on the `rare` slide, tall ends 661, wide 53–381; 15 games: 12 rows shown under "+3 earlier" in every frame. `samples/r2-madeup-*.jpg`.

## Weak spots

- **Dense rows are small.** In a 12-game year the name is 13 px on the slide (28 px in the 1080-wide video) and about 24 px in the tall picture, where the Card's rows are 33 px. Readable, not generous. A year of 13+ folds its start rather than going smaller.
- **A link preview is seen small.** At thumbnail size the wide Timeline reads as a pattern of gold and silver rows, not as names. It is a picture to open, not the best `og:image`; Card stays the default.
- **The room is a number in the code** (`h: 540`, `560`, `290`, `1040`, `372`…), not measured by the page. Change a heading, a padding or a zoom and the table above has to be measured again. The live story assumes a frame at least about 700 px high for 12 games, as the tiles did.
- **Two rails break the year in the middle of a month** when the count says so (2017: July on both rails). The month is named again, but the eye has to jump.
- **3 games wide** is 2 + 1: the second rail is one row with empty space under it.
- **Big rows with a subset drop the achievement line** (the subset takes it). No finished subset exists in the data; seen only in the made-up year.
- **RA icons on the blurred screenshot** are 48 / 32 / 24 px by row size (RA's icon is 96 px): whole divisions, but the tall film's `zoom: 0.9` and the pictures' zoom scale them again, so they are not pixel-exact there. Same for the page's 48 px.
- **The story's plan may bring rows in backwards or shuffled** (it does that to every slide). A rail growing bottom-up or at random is less "a year told from the start" than top-down. Left alone so the slide plays by the same rules as the others.
- **Not seen on the real phone**, only at 450 px in headless Chrome. Reduced motion was not run on its own: the rail adds no animation of its own (rows are `.sa`, covered by the page's reduced-motion rule and `.story.still`).
- The pictures in `memory-card/share/` for 2017, 2021 and 2026 were rendered before one last 4 px change to the one-game row on the wide `rare` slide; the deploy renders them again.

## Samples (round 2, `samples/r2-*`)

`r2-{year}-slide-tall.jpg`, `-slide-wide.jpg`, `-story-timeline.jpg` (half size), `-link-timeline.jpg` for 2017, 2018, 2019, 2024, 2025, 2026; `r2-2021-*` the one-game year; `r2-2026-story-timeline-full.jpg` the rendered 1080 × 1920 file; `r2-2026-video-done-frames.jpg` and `-frame-9.5s.jpg`; `r2-2017-story-live-450.jpg`, `r2-2026-story-live-desktop.jpg`; `r2-2017-link-shelf.jpg` the Shelf with top games only.

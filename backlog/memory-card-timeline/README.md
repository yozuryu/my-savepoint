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

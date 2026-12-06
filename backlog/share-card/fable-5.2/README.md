# Share cards: the Fable 5.2 set

**Design by Fable 5.2** · 14 Nov 2026 · Status: idea, designed, not built

Forty share images in four groups: ten **stories** (1080 × 1920), ten **posts** (1080 × 1350), ten **wide cards** (1200 × 630) and ten **overlays** (transparent stickers). They sit next to the approved cards (Showcase, Trophy, Dashboard) and the six story stickers in [`../../share-card.md`](../../share-card.md); nothing here replaces those until it's picked.

- Sheet with the first forty: [`samples/sheet.jpg`](samples/sheet.jpg) (not re-rendered since the recap and finish sets were added: `node render-chrome.cjs sheet`)
- One file per design: `samples/{id}-{name}.jpg` (stories, posts, wide cards) and `.png` (overlays, 3×, transparent)
- Source: `cards.html` (every design is one entry of `D`), data from `build-data.cjs`

Every figure in the samples is real, read from the data branch on 14 Nov 2026.

## The designs

### Stories · 1080 × 1920

| | Name | Hero | Use it for |
|---|---|---|---|
| S1 | Poster | The portrait art, edge to edge | A game in progress with tall art (Steam `library_600x900`) |
| S2 | Window number | The percentage, with the art showing through the digits | Any progress; works on blurred art |
| S3 | Plate | A framed cover and three facts | Perfect / mastered |
| S4 | Spotlight | One unlock, lit | A single achievement and its rarity |
| S5 | Receipt | One session as a till receipt | A sitting with 3 to 8 unlocks |
| S6 | Wall | Every badge of the set | RA mastery (badges at 2×) |
| S7 | Road | First unlock, the quarters, the mastery | A finished game with a history |
| S8 | Diptych | Art above, a block of the state colour below | Beaten |
| S9 | Week | Hours of the last 7 days as bars | A weekly recap |
| S10 | Ring | The cover inside its progress ring | Now playing |

### Posts · 1080 × 1350

| | Name | Hero | Use it for |
|---|---|---|---|
| P1 | Cover story | The art as a magazine cover | Perfect / mastered with good wide art |
| P2 | Bento | Six tiles, one of them loud | A game in progress |
| P3 | Trading card | Gold foil frame, screenshot at 3× | RA mastery |
| P4 | One in a hundred | Rarity as a hundred dots | One rare unlock |
| P5 | Ledger | Type and one colour, no art | Any game; the fallback when art is poor |
| P6 | Series | A shared series, one row per game | Series progress across platforms |
| P7 | Month | A month as a calendar | Monthly recap |
| P8 | Rarest five | Five unlocks, one per game | Yearly or all-time brag |
| P9 | Shelf | Every finished game | Completions, gold and silver borders |
| P10 | Year | Three numbers and the months | The profile card |

### Wide · 1200 × 630

The landscape card for a normal feed post (Facebook, X, LinkedIn, Discord) and for a link preview. The layout is two columns or a strip, never a stack: there are only 630px of height.

| | Name | Hero | Use it for |
|---|---|---|---|
| W1 | Split | The tall cover on the left, the percentage on the right | A game in progress with portrait art |
| W2 | Banner | The hero art sharp, facts on a scrim | Perfect / mastered with wide art (Steam `library_hero`) |
| W3 | Wall | Every badge at its native 64px | RA mastery, sets up to 90 badges |
| W4 | Ticket | One unlock, its rarity on the stub | A single achievement with a picture (Xbox) or a badge |
| W5 | Road | First unlock to mastery, left to right | A finished game with a history |
| W6 | Week | The hours, a bar per day | A weekly recap |
| W7 | Series | Every game as a tile in its status colour | A shared series, up to 12 games |
| W8 | Year | Three numbers and the months | The profile card |
| W9 | Session | The count, then the badges at 2× | A sitting with 3 to 5 unlocks |
| W10 | Shelf | Every finished game | Completions, up to 28 icons |

### Overlays · transparent, 3×

| | Name | Size | Use it for |
|---|---|---|---|
| O1 | Ring | 200 × 200 | Progress, cover inside the ring |
| O2 | Toast | 320 × 160 | One unlock, the console pop-up at 2 : 1 |
| O3 | Counter | 210 × 150 | The count and nothing else |
| O4 | Stamp | 200 × 200 | Finished games only; round seal, tilted 9° |
| O5 | Bookmark | 150 × 240 | Progress, hung from the side of the frame |
| O6 | Meter | 320 × 160 | Progress as segments |
| O7 | Session | 320 × 160 | What one sitting added |
| O8 | Gem | 190 × 210 | Unlocks under 10% only |
| O9 | Lower third | 360 × 64 | Video and streams only |
| O10 | Bug | 128 × 64 | The corner mark that stays on screen |

## Recap set (added 6 Dec 2026)

The forty had no card for two of Analytics' periods, and no recap at story size. Seven more, same rules, in `cards.html` with the others (data: `build-recap-data.cjs` → `recap-data.js`); samples in `samples/`.

| | Name | Size | Hero | Use it for |
|---|---|---|---|---|
| S11 · P11 · W11 | Thirty | story · post · wide | The hours of the last 30 days | Analytics' 30 days: a bar per day, a gold cell under the days with unlocks, the change on the 30 days before, the most played games |
| S12 · P12 · W12 | Season | story · post · wide | The hours of 3 months | Analytics' 3 months: a tile per month with its most played game as the picture, hours per week under them |
| S13 | Year | story | Three numbers | P10 and W8 at story size |

- **Thirty replaces Month (P7) for Analytics.** Month is a calendar; the period is a rolling window, so the bars run from the first day to today and the 1st is marked where the month turns (left out when it falls within a week of either end).
- **Season** uses calendar months with the running one included and marked "so far", as Analytics does. A tile's picture is the month's most played game: Steam portrait cover (banner when missing), RA the picked SteamGridDB art, else the icon pixelated. Game names wrap to two lines.
- **Numbers follow Analytics**: farms and hidden games out, idle games' playtime out, local days, sessions split at midnight. Checked against the page on 6 Dec 2026: 30 days = 46h 39m, 49 unlocks, 16 active days, 39 sessions, ▲ 109%.
- The change line (▲ 109%) is white, not green: one accent per card.
- Not designed: 12 months (the Year cards say "2026 so far"; a rolling 12 months needs its own label and bars) and All time. Not verified: on the phone or inside Instagram, like the rest. A month whose top game is an RA game without picked art has only been reasoned about, not rendered: all three months here are Steam.

```sh
node build-recap-data.cjs [YYYY-MM-DD] && node render-chrome.cjs s11 p11 w11 s12 p12 w12 s13   # headless Chrome + the repo's sharp, no Playwright
```

## Finish set (added 6 Dec 2026)

For sharing a finished game from Completions. The forty had seven designs that claim a finish, nearly all for the gold tier (Plate, Wall, Road, Trading card, Cover story, Banner, Stamp) and one for beaten (S8 Diptych, story only). Eight more, each drawn to work in both tiers (silver for beaten, gold for mastered / perfect / completed), in `cards.html` with the others (data: `build-finish-data.cjs` → `finish-data.js`); samples in `samples/`.

| | Name | Size | Hero | Use it for |
|---|---|---|---|---|
| S14 · P13 · W13 | Ending | story · post · wide | The unlock that finished it | Beaten: the win condition that was met. Mastered / perfect: the last achievement of the set. Its picture, name and description, then the game on one line |
| S15 · P14 · W14 | Results | story · post · wide | The state, as a word | Any finished game: Beaten / Mastered / Perfect across the card, the run tallied under it like a results screen. Needs no sharp art |
| P15 · W15 | Diptych | post · wide | The art and a block of the state colour | S8's missing sizes |

- **Ending needs the unlock.** Steam / Xbox beaten: the achievement `beatenBy` returns. RA beaten: the earned `win_condition` achievement (a set without one can't use this card). A full set: the latest unlock.
- **Results rows:** achievements, points (RA), time played (gamerscore on Xbox), first unlock to the finish (days up to two months, then months, then years), the date, and last either "Players who got this far" (beaten: the win condition's share of players) or "Rarest unlock" (full set). The word shrinks to its column (`word()`), so Mastered fits where Beaten does.
- **Samples:** Tales of Vesperia and Clair Obscur (Steam, beaten), 7th Dragon 2020 (RA, mastered, hardcore), Star Ocean The Second Story R (Steam, perfect).
- Not drawn: an Xbox game (completed, or beaten with gamerscore in the time row) and an RA game that is beaten but not mastered. Steam achievement icons are small (S14 shows one at 448px, past the sharp-art rule; fine on RA, where badges are pixel art at whole scales). Not verified on the phone or in Instagram, like the rest.

```sh
node build-finish-data.cjs && node render-chrome.cjs s14 p13 w13 s15 p14 w14 p15 w15
```

## Rules

### 1. One hero

Each card has exactly one thing that is read from across the room: a number, the art or an unlock. Everything else is at most a third of its size. A card that needs two heroes is two cards.

### 2. Type

- **Oxanium** (the wordmark's face) for numerals and small uppercase labels, always with tabular figures.
- **System sans** for game titles and anything read as a sentence. Game names are never uppercased by the card (a store name that is uppercase stays as it is).
- **Monospace** only on the Receipt.
- Titles shrink to fit (`data-fit="max,min,lines"`), then truncate. A title never pushes the hero.
- Smallest text: 22px on a story, post or wide card (about 9px on a phone), 9px on an overlay at 1×.

### 3. Colour

- One accent per card, and it is the state: in progress = platform colour (Steam `#66c0f4`, RA `#e5b143`, Xbox `#52b043`), beaten = silver `#b8c4ce`, mastered / perfect / completed = gold `#e5b143`.
- Base `#080c14`; text `#fff` / `#c6d4df` / `#8f98a0`. No second accent, no gradients between accents.
- Rarity is gold only under 10%.

### 4. Art

- Sharp only when the source is at least as large as the box. Otherwise blurred behind the content, centred, `cover`, bleeding past every edge (no black bars).
- RA icons (96px) and badges (64px) only at whole-number scales, `image-rendering: pixelated`. Screenshots too.
- Xbox images always through a width parameter; widths the CDN refuses return 400 (832 did, 800 works).
- Steam `library_600x900.jpg` is missing for some games: fall back to `header.jpg`. No art at all: P5 Ledger, or the mosaic fallback.
- Text over art sits on a scrim, never directly on the picture.

### 5. Identity

- Avatar, name, crystal mark, "Savepoint", in that order, on one line.
- Stories: directly above the bottom safe band. Posts: the bottom edge. Wide: bottom left, at 24px. Same place on every card of a group, so a row of them reads as one set.
- Overlays: the mark only, or nothing. A sticker sits on the owner's own story; the name is already there.
- "Design by Fable 5.2" is on the sheet and in this folder, never on a card.

### 6. Safe areas and sizes

- Story: all text and the identity between y 250 and y 1670. Art and texture may run under the bands.
- Post: 1080 × 1350, 64px margins. The samples use the full width; a profile grid that crops the sides would cut into them (see Open questions).
- Wide: 1200 × 630, margins 56px at the sides and 48px top and bottom. A 16 : 9 crop of the middle (1120 wide) only touches those margins, so text survives it; a square crop does not, so a wide card is never offered where the feed shows squares.
- Wide cards carry 22px text at the smallest: on a phone feed the card is about 400px wide, a third of its size, so nothing below 22px.
- Stories, posts and wide cards export at 1×; overlays at 3× PNG with their own dark fill (`rgba(8,12,20,.93)`), 1px light border and a soft shadow, so they hold on any footage.

### 7. Overlay shapes

Square, or horizontal and no wider than 2 : 1, as the sticker rule already says. Two exceptions, each with a reason:

- **O5 Bookmark** is portrait (5 : 8). It hangs from the frame edge like a tag; it is not a tower floating mid-screen, which is what the rule was written against.
- **O9 Lower third** is 5.6 : 1. It is for video editors and streams, where a lower third is the convention. Not offered for stories.

If the exceptions aren't wanted, drop both; the other eight follow the rule.

### 8. Which design for which state

- A design that claims a finish (Plate, Wall, Road, Trading card, Stamp, Cover story, Banner) is offered only for mastered / perfect / completed. Diptych for beaten.
- Xbox has no playtime: its cards show gamerscore in that slot.
- Receipt and Session need a session with unlocks; Wall needs the full badge list (RA); Series needs a shared series with 3+ known games.

## Overlay system (second pass)

O1–O10 above are ten separate ideas, each drawn once for one game. This is the same language as a system: six shapes on one chassis, each drawn for every game it can show (39 stickers from the ten sticker games in `../overlay/`: Steam, RA and Xbox; in progress, beaten, completed, mastered, perfect; a long title; a game with no screenshot). Sheet: [`overlays/sheet.jpg`](overlays/sheet.jpg); stickers: `overlays/{shape}-{game}.webp`, transparent, 3×; source: [`overlays.html`](overlays.html).

| Shape | Size | Hero | Offered when |
|---|---|---|---|
| Plate | 320 × 176 | The percentage, beside the art | Always |
| Tile | 220 × 220 | The percentage, on the art | Always |
| Unlock | 300 × ~172 | One badge and its rarity | The game has an unlock |
| Session | 320 × ~196 | `+N` from one sitting | There is a session |
| Finish | 300 × 200 | The state: Beaten, ★ Completed, ★ Mastered, ★ Perfect | Not in progress |
| Wall | 320 × 170–260 | The latest badges | 3 or more unlocks |

**Chassis** (the same in every shape): 18px radius on `#080c14`; the approved state frames (hairline in the platform colour, silver hairline when beaten, 1.5px + glow when finished); a header with the kicker pill on the left (platform icon + platform, red `HC` for RA hardcore, outlined `BEATEN`, solid `★` chip when finished) and the identity pill on the right; Oxanium 800 numerals in the state colour; a 5px progress bar along the bottom edge.

**Rules beyond the set's own:**

- **Nothing cut.** Titles and achievement names wrap to two lines and shrink (`data-fit="lines,min"`) until they fit. No ellipsis anywhere. `render-overlays.cjs` reports any sticker whose content still overflows.
- **Nothing empty.** The Wall shows full rows only (3, 4, 6, 8 or 12 badges); when the game has more unlocks than cells, the last cell counts the rest (`+73`). A shape a game can't fill isn't offered (`CAN`).
- **Nothing under 11px**, about 20px on a 1080 story with the sticker at 60% of its width.
- **Badges at whole scales only:** 42.67 / 64 / 85.33 CSS px, which is 2× / 3× / 4× of RA's 64px at the 3× export; RA badges pixelated.
- **Xbox** shows gamerscore where the others show time played. **Rare** (under 10%) turns the rarity gold and adds the `RARE` chip.
- **Tile** has no room for a state chip and a name at 220px, so its identity is the avatar alone.
- Every shape is inside the shape rule (square to 2 : 1), with no exceptions this time.

**Against the six stickers** (`../overlay/`): this fixes their cut titles, the Shelf's empty dashed slots, the Stub's nearly empty finished state and the small secondary text. Not proven: nothing here has been placed on real footage or a real phone screenshot, and the session shapes have two samples.

```sh
PLAYWRIGHT=/path/to/node_modules/playwright SHARP=/path/to/node_modules/sharp node render-overlays.cjs            # everything
PLAYWRIGHT=/path/to/node_modules/playwright SHARP=/path/to/node_modules/sharp node render-overlays.cjs sheet tile # some
```

## Kept from the existing plan, and what changes

- Kept: transparent 3× stickers with their own fill, the 250px story bands, centred cover backgrounds, whole-number pixel art, the state colours.
- Changed: Oxanium for numerals (the approved cards use the site font throughout); the two overlay exceptions above; identity reduced to the mark on overlays.

## Open questions

- **Not verified:** how Instagram crops a 4 : 5 post in the profile grid today. If the grid shows 3 : 4, it cuts about 34px off each side of a 1080 × 1350 post, inside the 64px margin, but full-bleed art (P1, P6) loses its edges. Check on the phone before building.
- **Not verified:** the samples were judged as rendered files and contact sheets on a desktop, not on the 450px phone or inside Instagram's editor.
- **Not verified:** the wide size. 1200 × 630 (1.91 : 1) is the link-preview size as I remember it; I didn't check Facebook's current documentation, nor how each feed crops an uploaded photo of that shape today. The existing Showcase landscape in the plan uses the same size.
- The wide Showcase in the plan and W1 / W2 overlap; if the set is built, pick one.
- Forty is a menu, not a feature list. A build should ship four to six; my picks are S2, S6, P2, P4, W1, W3, O1, O2.
- Fonts in canvas: Oxanium must be loaded before drawing (`document.fonts.load`), or the first export falls back.

## Rebuilding

```sh
npm run data:pull                      # from the repo root
cd backlog/share-card/fable-5.2
node build-data.cjs                    # data/ → data.js
PLAYWRIGHT=/path/to/node_modules/playwright node render.cjs            # everything
PLAYWRIGHT=/path/to/node_modules/playwright node render.cjs s6 sheet   # some
```

`render.cjs` needs Playwright, Chrome and the network (art and fonts are remote). It prints every image that failed to load.

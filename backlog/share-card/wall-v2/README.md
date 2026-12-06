# Wall v2: three alternatives to the RA badge wall

**Design by Fable 5.2** · 6 Dec 2026 · Status: mockups, not built. Replaces S6 / W3 "Wall" of [`../fable-5.2`](../fable-5.2/README.md) once one is picked.

The Wall draws every badge of the set, locked ones grey, so a game at 10 of 76 is 86% grey. These three keep the badges (the RA-specific asset) but give them a job. Real data, three games: Ring of Fates (in progress, 10/76), 7th Dragon 2020 (mastered, 80/80), Tomba! 2 (beaten, 30/45).

- Sheet: [`samples/sheet.jpg`](samples/sheet.jpg); one file per card: `samples/{a-case|b-path|c-logbook}-{gameId}-{story|wide}.jpg`
- Source: `wall.html` (`?d=a|b|c&g=<id>&k=story|wide` for one card at real size, no query for the sheet); `node render.cjs [a|b|c] [sheet]` writes `data.js` from `data/ra` and the samples
- Model: what `assets/share.js` `loadGame()` already builds, plus `pointsTotal` (sum of `v`) and hardcore before any award (every earned achievement has `dateEarnedHardcore`). B reads `type`, C groups `unl` by local day; both are already on the model
- Rules kept: badges only at 1×, 2×, 3×, 4× of 64px, pixelated; story content between y=262 and y=1670; wide inside 40px; titles through `data-fit`; one accent (RA gold in progress, silver beaten, gold mastered); no SteamGridDB art (the blurred ground is RA's in-game screenshot)

## A · Case

Only what you earned, and one of them as the hero. The top is one unlock at 4× with its name, description, rarity, points and type: the rarest so far in progress, the win condition for a beaten game, the rarest of the set when mastered. Under it the other earned badges, newest first, in the largest whole multiples that hold them all (3× and 2× for a handful, 2× and 1× for 30, 1× for 80, a `+N` tile past 84). The locked rest is not drawn as badges: the set is a meter of one cell per achievement in set order, lit when earned, the win condition with a white edge, next to the count, points and play time. Better than the wall because every badge on the card is in colour and the card says something (which one was hard, how far the set goes) at 10 unlocks as well as at 80. Weak spots: a mastered set is close to the old wall again (on the wide card past 50 badges it is the wall, with the hero as a line of text); the two badge sizes in one block leave a ragged last row; with one or two unlocks the strip is nearly empty and the hero carries the card alone.

## B · Path

The set's progression achievements in order, ending at the win condition, as a road: earned steps in colour joined by an accent line, the next one outlined in white, the rest dimmed locks, the last marked END. Below it the next step by name and description (in progress) or the ending with its date (finished), then tallies by RA's own types: Story, Missable, Other, Points. Better than the wall because the grey badges now mean something (what is still ahead, and how far the ending is), and it uses data only RetroAchievements has: no other platform marks progression, missables and win conditions. It should also be the only one of the three that holds up at zero or one unlock (not rendered: none of the three sample games is that fresh). Weak spots: it needs a typed set; many older sets have no types, and then the path falls back to the whole set in set order, which is the wall with a line through it. Still half grey early in a game. Paths over 112 steps (story) or 50 (wide) show a window around where you are plus the ending. A mastered game shows only its 16 story badges, not the 80 it earned, so it undersells a mastery.

## C · Logbook

The days you played it, newest first, on a rail: date, unlocks and points of the day, and that day's badges (2× with up to five days, 1× in a line of ten beyond that, `+N` past the line). A day with few unlocks names its rarest one beside the badges, so quiet days are not empty rows. Older days fold into one line ("25 more on 8 earlier days, from 14 Jan 2026"). The count and the cell meter sit under the title. Better than the wall because it tells how the game was played (one long Sunday, a month away, then the ending), every badge is earned, and it stays the same card from one day to fifty. Weak spots: text heavy for a share picture, the badges are small on busy sets (1×), a finished game shows only its last 8 days, and it overlaps with Road (first unlock to the finish) for finished games; for a brand-new game it is a single row.

## Pick

**A · Case** as the Wall's replacement: it fixes the exact complaint (no grey badges, the 10 earned ones big), works for all three states and for any set, typed or not, and needs nothing new from the pipeline. **B · Path** is the more original card and the most RA-specific; worth adding as a second design for in-progress and beaten games, shown only when the set has progression types. C is the weakest as a picture; its day rows would do better as a section of a longer recap than as a card.

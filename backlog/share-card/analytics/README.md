# Analytics share cards: five more designs for a period

**Design by Fable 5.2** · 8 Dec 2026 · Status: built 9 Dec 2026, all five (`assets/share-period.js`, `assets/share-period.css`), with two changes: an RA subset goes on its own line under the game's name in rows, and Bands leaves room for that line. They join Thirty / Season / Year (`assets/share-cards.js`), they do not replace them.

Today each Analytics period has one card (Thirty, Season or Year) and All time has none. All three say the same thing, the total, with a different chart. These five say three other things, and every one works for every period: **when** (A · Clock, B · Week), **what** (C · Lead, D · Bands) and **the best of it** (E · Rarest).

- Sheet: [`samples/sheet.jpg`](samples/sheet.jpg); one file per card: `samples/{a-clock|b-week|c-lead|d-bands|e-rarest}-{set}-{story|post|wide}.jpg` (78 cards)
- Source: `analytics.html` (`?d=a|b|c|d|e&s=<set>&k=story|post|wide` for one card at real size, `&z=.417` to see it at phone width, no query for the sheet); `node render.cjs [a…e] [set…] [story|post|wide] [sheet]` writes `data.js` from `data/` and the samples; `node render.cjs check` loads every card and reports anything that leaves its safe box (clean on 8 Dec; names cut with an ellipsis are reported and are fine); `node render.cjs scan` lists every 30-day window (how the edge cases were found)
- Rules kept: story content between y=262 and y=1670, post inside 64px, wide inside 40px; smallest text 22px (uppercase labels on the wide cards 16–18px, as in wall-v2 and series); titles through `data-fit`; one accent per card; no SteamGridDB (RA games are their icon at a whole multiple of 96px, pixelated, on their own blurred in-game screenshot; RA badges at whole multiples of 64px); Steam `library_hero` above 460px wide, else the banner (`headerUrl` when it moved), falling back to `capsule_616x353`; Xbox through `?w=` / `&w=`; RA titles through `titleHtml` (subset in gold, tilde tags as badges)

## The numbers

`render.cjs` repeats `analytics/app.js`: local days and hours in `Asia/Jakarta`, farms (the Steam rule + `farm-games.json`) and hidden games out, idle games' playtime out, a session belongs to the period of its end day, minutes split across local days (games) and local hours (rhythm), peak = the busiest two hours of the 168, wrapping. Run for 8 Dec 2026:

| Set | Period | Played | Sessions | Unlocks | Peak | Favourite day | Weekends | After midnight | Top game |
|---|---|---|---|---|---|---|---|---|---|
| `d30` | 9 Nov → 8 Dec | 36h 48m | 31 | 36 | Sat 10–12 · 17% | Sat 62% | 88% | 1% | LEGO 2K Drive 14h 57m · 41% |
| `m3` | 1 Oct → 8 Dec | 78h 56m | 69 | 144 | Sat 10–12 · 11% | Sat 45% | 77% | 0% | LEGO City Undercover 22h 43m · 29% |
| `yr` | 1 Jan → 8 Dec (playtime since 26 Mar) | 231h 31m | 344 | 774 | Sat 20–22 · 7% | Sat 32% | 58% | 1% | LEGO City Undercover 44h 13m · 19% |
| `all` | all time (same playtime as `yr`) | 231h 31m | 344 | 3,112 | | | | | rarest: It Had to be You 0.6% |
| `thin` | 14 Jun → 13 Jul, a thin month | 9h 34m | 30 | 56 | Mon 21–23 · 20% | Tue 28% | 18% | 2% | Pokémon SoulSilver [Subset] 2h 28m · 26% |
| `one` | 31 Jul → 29 Aug, mostly one game | 11h 58m | 14 | 17 | Sat 20–22 · 22% | Sat 30% | 45% | 0% | OCTOPATH TRAVELER 10h 43m · 90% |
| `ra` | RA only, 1 Oct → 8 Dec | 7h 31m | 19 | 78 | Sun 17–19 · 19% | Sun 38% | 50% | 0% | FF Crystal Chronicles: Ring of Fates 4h 34m · 61% |
| `xb` | Xbox only, all time | none | | 368 | | | | | rarest: It Had to be You 0.6% |

The edge cases are real windows of the same data (`today` moved back), not invented numbers.

## A · Clock (rhythm)

Story, post, wide. The 24 hours as a ring, midnight at the top, each wedge as long as the minutes played in that hour. The part of the day with the most play is in the accent and named in the middle with its share (`Evening · 17–22`, **44%** of 231h 31m). Under it the seven weekdays as bars, the favourite lit with its share, then three facts: peak two hours (`Sat 20–22`), weekends, after midnight.

**Changed from the brief:** the middle of the ring is the part of the day, not the peak window. I drew the peak there first (that render was overwritten, no sample of it is kept): the peak is a weekday's two hours (Sat 10–12), the ring adds up all days, and on 3 months the lit wedges were shorter than the afternoon ones beside them. It read as a mistake. The part of the day is the page's own measure (`DAY_PARTS`, the hub strip's "Mostly evening"), it is always the biggest lit block of the ring, and it is the sentence people actually say about themselves. The peak stays, as a fact, and is the hero of B where it can be seen.

Better than Thirty / Season / Year because it is about habit, not volume: a 9-hour month (`thin`) makes a full card that Thirty would draw as a row of stubs.

Weak spots: two parts can be nearly level (30 days: morning 35%, afternoon 33%) and the card still names one. "0% after midnight" is a fact with nothing to say for this owner; it could be dropped when it is under 2%. The ring is a list of 24 bars bent round: it looks good and is harder to read than straight bars. Typical start (the page's ring has it) is left out: a mark on the ring needed a key.

## B · Week (rhythm)

Story, post, wide. Every hour of the week is a cell, shaded like the page's punchcard (√ of the value, four steps of one hue). The hero is the peak, `Sat 20–22`, and its two cells are outlined in white, so the number and the picture are the same thing. Weekday shares sit beside the rows (above the columns on the story), the favourite in the accent; weekends, after midnight and usual start under it. The day runs 05:00 to 05:00 like the page's parts of the day, so a late night stays one block.

Better than the existing three because it is the only card where a stranger sees the whole habit at once: weekday evenings, the Saturday morning block, the empty nights.

Weak spots: it needs data. 30 days is ~30 sessions in 168 cells: it holds up (`b-week-d30-*`), but a thin month would be spots. The page dropped its playtime punchcard for a reason (the ring and By hour replaced it); this brings it back for the card only. On the story the grid is turned (days across, hours down), so the story and the wide card do not look like the same design at a glance. The busiest two hours are only 7% of a year: the hero is a small share by nature.

## C · Lead (top games)

Story, post, wide. The most played game is the card: its art across the width, its name, hours in the accent and one line (share of play, days, unlocks). Then ranks 2 to 5 (2 to 4 on the wide card) as rows: banner or icon, name, hours, share, and a bar measured against number one. The period's total and game count sit under the label. With one or two other games the rows are double height (`one`).

Better than Thirty's three 72px rows: the games are the subject, the art is at a size where it sells the card, and it uses what the Series Lead card already proved works.

Weak spots: an RA lead is a 384px pixel icon on a blur (`ra`, `thin`), much weaker than a Steam hero. `library_hero` has no logo and crops by luck (LEGO City Undercover is mostly blue wall). On long periods number one is a small share (19% of the year) and the card overstates it. Rows cut long names ("SpongeBob SquarePants: The …", RA subsets). No Xbox: no playtime, so no card.

## D · Bands (top games)

Story, post, wide. The total is the hero; under it the top five as bands of art, each as tall as its share of play, with name, hours, days and the share. The rest is one line (`+5 more games · 2h 32m`).

Better than Thirty because the chart is the pictures: `one` (90 / 9 / <1) shows a month that was one game without a word.

Weak spots, and why I would not build it: text sits on game art, which the Memory Card round already found unreadable; it needs a heavy scrim and still fails on bright art (Eiyuden Chronicle). A band has a floor (116px) so that its text fits, which flattens the proportions it exists to show: 3% and 2% look like a third of 24%. On a year the five bands are 19 / 8 / 7 / 6 / 6 and the honest line is "+89 more games · 126h", more than the picture. A short wide band of `library_hero` is a random slice.

## E · Rarest (finds)

Story, post, wide. The period's rarest unlock is the card: its badge, the percentage big, the tier under it, the name, the game (wide: its description too). Then the next rarest, one per game, and a strip of how the period's unlocks fall across the tiers with the counts written out. Works without playtime, so it is the card for Xbox and for All time.

**One accent:** the tier colour of the rarest unlock (gold under 5%, dark gold under 10%, blue under 25%). The other rows are white with a small square in the accent at that row's tier strength, the same marks as the strip's key. I rendered the rows in their own tier colours first (gold, dark gold, blue, grey on one card): four colours, against the rule.

**One per game:** the page's list is the plain rarest six; Xbox all time was Soul Hackers 2 five times. One per game follows the old P8 "Rarest five". The cost: 30 days loses 5.1% and 19.1% (both LEGO 2K Drive) and shows 23.9%, 25.5% instead.

Better than Thirty / Season / Year: it is the only one with a single thing to point at, and it gives All time and Xbox a card.

Weak spots: it needs something rare. RA 3 months' rarest is 28.9% (`e-rarest-ra-*`): a grey card whose rows reach 64%. **Offer it only when the rarest unlock is under 25%.** A two-line name costs a row. Xbox pictures stop at 424px wide (`images-eds` sizes), so the hero is smaller than a Steam badge's 256px square looks. Old Steam icons are 64px and would be soft at 256px (none in these samples). RA rarity is of casual players, Steam's and Xbox's of owners: the card puts them in one list, as the page does.

## Not verified

- No card went through html-to-image. Response headers checked for one Steam achievement icon, one Xbox achievement picture, one RA badge and one `library_hero` (all `Access-Control-Allow-Origin: *`). The cards use `color-mix()`; whether html-to-image keeps it was not tried
- The numbers were not compared with the live Analytics page on screen, only computed by the same code rules; the page uses the viewer's timezone, which is the owner's here
- Phone: looked at as 450px-wide downscales of the stories and 600px of the wide cards, not on the phone or inside Instagram. The 22–26px lines (game under an unlock, band sub lines, fact labels) are at the limit there
- Not rendered: a period with one game or one rated unlock; 12 months (today it equals This year); a top game with RA's placeholder icon; a Steam game whose banner moved; a completed top game (the `★ completed` mark in C's kicker); a rarest unlock on a 64px Steam icon; a peak that wraps midnight on the Week grid
- All-time rhythm and top games are the playtime since 26 Mar 2026, labelled "Since 26 Mar 2026"; they are the same cards as This year until 2027

## Pick

1. **E · Rarest**, story, post and wide, for every period including All time, and the only card when the platform is Xbox. Offered when the rarest unlock is under 25%.
2. **C · Lead**, story, post and wide, when the period has play time. It is the safe one of the two game cards and reuses the Series Lead's picture rules.
3. **A · Clock**, story, post and wide, when the period has play time. It survives thin periods.
4. **B · Week** as a second rhythm design from 3 months up (or 40+ sessions), wide and post first: the wide card is the best link preview of the set. Its story can wait.

Not D · Bands: it is C with the text moved onto the art.

That gives 30 days three more designs, 3 months and the year four, All time and Xbox their first.

# Series share cards: four designs

**Design by Fable 5.2** · 7 Dec 2026 · Status: built 7 Dec 2026 (all four, `assets/share-series.js`), with three fixes: RA leads show the screenshot alone, Years lines share one picture column, wide text at 22px. Replaces P6 / W7 "Series" of [`../fable-5.2`](../fable-5.2/README.md) once one is picked.

Real data, five series: Star Ocean (11 games, three platforms, 7 started, 1 perfect, 2 more beaten), The Legend of Heroes (26, 5 started, 1 perfect, 2 more beaten, 5 sub-series), Final Fantasy (61, 11 started, nothing finished, 6 sub-series), Borderlands (3, all started, 1 beaten on Xbox) and Mega Man (63, 6 started, D only).

- Sheet: [`samples/sheet.jpg`](samples/sheet.jpg); one file per card: `samples/{a-lead|b-shelf|c-years|d-branches}-{so|loh|ff|bl|mm}-{story|post|wide}.jpg` (30 cards)
- Source: `series.html` (`?d=a|b|c|d&s=so|loh|ff|bl|mm&k=story|post|wide` for one card at real size, no query for the sheet); `node render.cjs [a|b|c|d] [so|loh|…] [sheet]` writes `data.js` from `data/hub/series-games.json` and the samples
- Model: `series-games.json` as the Series page reads it, with the page's own status rule (started = at least one unlock; done = full set; beaten = the flag, when not done). Two things come from each started game's own file: `first` (its first unlock, for C) and RA's in-game screenshot. A build has both: `share.js` already loads game files
- Rules kept: story content between y=262 and y=1670; wide inside 40px; post inside 64px; titles through `data-fit`; smallest text 22px (the uppercase kickers and labels on the wide cards are 16–18px, as in wall-v2; raise them if that is too small); no SteamGridDB anywhere: RA games are their icon at 1×, 2× or 4× of 96px, pixelated, on their own blurred screenshot; Steam is `header.jpg` up to 460px wide and `library_hero.jpg` above that (falling back to `capsule_616x353.jpg`, then the header); Xbox goes through `?w=`
- In a tile or a line the series name is cut from the game's name when at least 8 characters are left ("The Legend of Heroes: Trails in the Sky" → "Trails in the Sky"; "Borderlands 2" stays). ™ and ® are dropped

## What is wrong with P6 and W7

P6 (a row per started game) works for Star Ocean because it was drawn for Star Ocean: seven rows. Final Fantasy has eleven and overflows, Borderlands has three and leaves half the post empty. It has no hero: seven percentages of the same size, four of them between <1% and 6%, so the card reads as a list of games you gave up on. Store names are cut ("STAR OCEAN™ - THE LAST HOPE™ - 4K & Full…"), "Series" sits on the art with no scrim, and it uses three colours (gold, silver, blue) under a rule that allows one.

W7 (every game a tile) gives every game the same weight, which is the wrong picture for almost every series here: 4 of 11 tiles are grey for Star Ocean, 50 of 61 would be for Final Fantasy, and its own note says "up to 12 games" while 12 of the 36 series have more. Steam banners cropped to squares lose their logos.

What they get right and is kept: the series name big, the count line under it, and the meter with one cell per game.

## One accent: the best state reached

Gold when any game of the series is mastered / perfect / completed, silver when the best is beaten, else the site's in-progress blue (a series mixes platforms, so a platform colour would be arbitrary). Everything below the best state is white: in the meter the gold game is a gold cell, beaten games solid white, games in progress a dimmer white filled to their %. The state is also always written out (★ Perfect, Beaten · 40%, 6%), so nothing depends on telling two colours apart. Gold on a series with one perfect game of eleven is a claim about that game, and the count line says "1 perfect" next to it; if that feels like too much, the alternative is gold only for a fully completed series, which no series here would get.

## A · Lead

Story and wide. The game you got furthest in (finished before beaten before the highest %) is the card: its art at 936 × 520, its name, state and percentage. The series is the frame around it: name, counts and the meter above, the other started games as one line of small covers below with their state, then "N not started". With two or three others the covers are double size (Borderlands). An RA lead shows its icon at 4× beside the screenshot at the largest whole multiple that fits (Final Fantasy: The 4 Heroes of Light).

Better than P6 / W7 because it has a hero at any size of series, and the 50 untouched Final Fantasy games cost one line instead of 50 tiles. It is also the only one that looks like a poster in a story.

Weak spots: it is close to a game card with a series footer; someone who wants to show the breadth of a series gets one game. The lead is the furthest game, not the latest, so the card does not change while you play something new until that passes it. An RA lead is two small pixel pictures on a blur, much weaker than a Steam or Xbox one. On the wide card the small covers have no captions. Xbox leads have no play time, so their fact line is shorter (gamerscore would fit there).

## B · Shelf

Post and wide. Every started game is a tile with its art, name, state and bar, in three rows that are always full: up to three games get a whole row each, four to six share rows (the best ones keep a row of their own), and past six the last place holds the other started games as small covers. The untouched games are the dim end of the meter and a count. An RA tile is the icon at 2× on its blurred screenshot.

Better than W7 because only started games are drawn, at a size where the banner is readable, and it fills the card from 3 games to 11. Better than P6 because the art carries it, not seven numbers.

Weak spots: no single hero, the shelf as a whole is the hero, which is the weakest reading of rule 1 among the four. The "more" tile is a different kind of thing from its neighbours and with only two games in it (Star Ocean) it looks half empty. Full-row tiles use `library_hero`, which has no logo and crops unpredictably (Borderlands: The Pre-Sequel). RA tiles are mostly blur. One or two started games gives one or two tall rows and an empty lower half: not rendered, no sample series is that thin.

## C · Years

Story and wide. The big figure is the span, first unlock in the series to the latest activity (2017 → 2026). Under it a row per year, by the year you first unlocked something in each game. Up to four games: big covers with names. Five to seven: a line per game (cover, name, state, platform, hours). More: the fullest years fold into a line of covers that names the best of them ("The 4 Heroes of Light and 2 more"). The wide card runs the years left to right.

Better than P6 / W7 because it says something neither does: how long you have been with the series and in what order, which is what a series is, and it stays honest for a sparse one (Final Fantasy reads as eleven years of dipping in, not as 18% of a list). It needs no finished game to be worth posting.

Weak spots: the year is the first unlock, so a game played for months without an unlock, or bought in 2015 and really played in 2019, sits in the wrong year (Type-0 HD: first unlock 2015, last played 2019). The end of the span is last activity, so the two numbers measure different things. It is the most text of the four. The wide card with one row of covers (Star Ocean, Legend of Heroes) has a quiet lower half, filled only with the counts and the meter. A series played within one year is a single row with no span.

## D · Branches

Post and wide, only for series with sub-series (14 of the 36 in today's data). The hero is one number, games started of games in the series (11/61). Under it a row per sub-series that has something started, most started first: name, the started games' names, its own meter, its count and its best game's art on the right. Sub-series with nothing started are one line of names and sizes.

Better than P6 / W7 because it is the only card that explains a 61-game series: Final Fantasy stops being one long grey meter and becomes Mainline 5/40, Dissidia 2/2, Spinoff 2/7. It is the same split the Series page already shows.

Weak spots: 11/61 as the loudest thing on the card is a number nobody brags about; the percentage of a huge series will always be small. It depends on hand-made groups, and on their names meaning something to a stranger (Erebonia, Liberl, Iselhasa do not). With two live sub-series (Legend of Heroes) the lower third of the post is empty. No art on the wide card when there are more than five rows.

## Not verified

- No card was exported through html-to-image; only the response headers of the Xbox store image and an RA screenshot were checked for CORS (both `*`), and Steam's `library_hero` once. Steam's CDN timed out once from here and Chrome hung on one render (render.cjs now retries after 60 s)
- Nothing was looked at on the phone or inside Instagram
- Not rendered: a series with one or two started games (Resident Evil), a series with nothing started (should not offer a card), an RA lead that is mastered, a series of one year, more than seven live sub-series
- The hours are the series total the site shows, which includes Steam games with play time and no unlocks; those games are not drawn as started. Xbox adds no hours

## Pick

**A · Lead** as the series card, at story and wide. It is the only one of the four with a real hero for every series tested, it turns the sparse case from a weakness into one quiet line, and it uses the best art each platform has. **C · Years** as the second design: it is the one card here that could not be a game card, and it suits exactly the series A undersells (many games touched, none finished). B is a solid post but it is P6 with pictures; build it only if a post size is wanted. D is useful on the Series page's sub-series view and nowhere else; I would not ship it as a share card until someone asks to share a sub-series.

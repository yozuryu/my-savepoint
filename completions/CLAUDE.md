# Completions — Page Context

## Two builds: stable and Preview build
Since 2026-12-25 the page holds two designs at the same address: `app.js` (**stable**, the default) and `preview.js` (the next one). Which one shows is the app-wide **Preview** switch (`gh:profPreview`; the button is on the hub only since 2026-12-27; see the root CLAUDE.md, Preview build).
- Both entry files load; each hands its mount function to `window.cmpBuild(name, mount)` (inline script in `index.html`), which mounts the chosen one into `#root`
- The preview's styles are the `<style id="preview-css">` block, switched off through its `media`; the shared styles are in the block above it. Nothing in it may be needed by the stable build. They cover the whole document, and the game and share sheets hang off `<body>` with short class names of their own: a rule whose class a sheet uses too (`.ln`, `.beat`, `.tx`, `.end`, `.px`) starts with `:where(#root)`, which keeps it off the sheet without adding specificity (2026-12-25: `.end` made the circle in the sheet's How it went oval and low)
- The two files repeat the normalizers, dedupe, hours and share model on purpose: a change to data or rules goes into **both** until one is dropped
- **To ship the preview:** move `preview.js` over `app.js` (mount it plainly), merge its styles into the main block, remove the inline script, and drop "Display: stable" below. **To drop it:** delete `preview.js`, `#preview-css` and the script

## Data Sources
- `../data/ra/profile.json` — awards from `pageAwards.visibleUserAwards` (each game award carries `playtime` in minutes and `imageIngame`, each beaten award `winCondition` `{ name, badge, pct }`, each mastery award `rarest` `{ name, badge, pct }`, all added by the RA pipeline); achievement totals from `gameAwardsAndProgress.results[].maxPossible`
- Rarest achievement of a completed game (`ask` → `loadRarest`: the open years' on the timeline, the picked game's on the stage; `undefined` while loading, `null` when there is none): Steam / Xbox from `../data/{steam,xbox}/games/{id}.json` (lowest `globalPct`, with its icon); RA from the award's `rarest`, falling back to `../data/ra/history/{YYYY}.json` (no icon) for awards written before the field existed
- `../data/steam/profile.json` — `perfectGames` array
- `../data/xbox/profile.json` — `perfectGames` array (100% gamerscore)
- `../data/{steam,xbox}/beaten.json` — beaten games (`loadBeaten()`; win conditions worked out at deploy by `scripts/build-beaten.js`); Xbox entries also carry `posterUrl`, `unlocked` and `gamerscore`

## Normalization
Two normalizers in `app.js`:
- `normalizeRA(awards, showBeaten, totals)` — returns entries with `type: 'mastered'` or `type: 'beaten'`, keyed by `gameId: a.awardData`; `artUrl` is the screenshot (null for RA's `000002.png` placeholder or a missing field), `hardcore` from `awardDataExtra`
- Every entry has `artUrl`: RA screenshot, Steam `header.jpg`, Xbox `heroUrl` (if any). RA entries with wide art (`../data/ra/art.json`) also get `wideUrl` (the banner thumbnail), `wideArt` (hero thumbnail, else the banner) and `heroArt` (the full hero)
- `normalizeSteam(perfectGames)` — returns entries with `type: 'perfect'`
- `normalizeXbox(perfectGames)` — returns entries with `type: 'completed'` (label "Completed"); `normalizeXboxBeaten()` for beaten

## Deduplication
`dedupeCompletions()` runs on the combined RA + Steam + Xbox list, keyed by `platform-gameId`:
- One mastered/perfect entry per game
- A beaten entry is dropped only if the same game was mastered/perfected in the **same calendar year**; different years → both entries shown as separate milestones
- If the mastered/perfect date is unknown, the beaten entry is hidden

## Display: stable (`app.js`)
- Entries grouped by month (`groupByMonth`), then grouped by year for rendering
- **Open years** (the current year to start with; tap a year to toggle; the open set is remembered in `gh:cmpYears` with the year it was saved in, so a new year starts with only itself open): the year line (`★ 5 completed · medal 4 beaten · clock 127h played`; the hours are only the play logged that year (`loadLogged()` reads `../data/{ra,steam}/playtime/{YYYY}.json` from 2026, split by local day), with a `since 26 Mar` pill on its own line when logging began inside the year, none for years before it; lifetime playtime stays on each game's card, the same ★ / medal marks as the closed-year lines, the status chips (★ Mastered / Perfect / Completed, medal Beaten) and the desktop group labels; RA hardcore is the same flame-only chip on cards and rows ("Hardcore" in its tooltip), so the beaten rows keep room for the console; rarity uses the site's five tiers), then
  - phone: a month timeline (ring + line per month) with entries in date order; it folds after the newest whole months that reach 6 games (`foldMonths`, `FOLD_AT`), only when 3+ games would be folded away, with **Show all N · M more months** (`.sx-all`) under the timeline; the rest fades in. 2026's 10 games went from 2,817px to 1,967px at 450px
  - desktop: "Completed" highlights three across, then "Beaten" rows three across
- **Completed** (Mastered / Perfect / Completed) = `Highlight`: art banner (Steam banner uncropped; RA screenshot with the icon over it, or the icon zoomed and blurred when there's no screenshot; Xbox hero with icon), platform chip + Hardcore chip + date on the art, status chip, title, console, then a stats band in the Playing tile style (Achievements / Played, hidden without playtime / Rarest with the achievement icon). Gold left edge
- **Beaten** = `BeatenRow`: compact row using the shared `.grow` styles in `assets/ui.css` (icon or Steam banner, faded art, silver edge), every platform shows the achievement that beat the game: Steam/Xbox the hand-picked win condition with its rarity tier, RA its win condition with the unlock rate in red (hardcore, flame) or grey (softcore, feather)
- **Closed years**: one line each (★ / medal counts in fixed slots + all covers in a sideways-scrolling row, ★ on completed ones), two columns on desktop. Years always render in order: each run of consecutive closed years is one grid between the open ones
- A mastered and a beaten game must never look alike
- `showBeaten` toggle controls whether beaten-only games appear
- Platform filter: All / RA / Steam / Xbox
- Hidden tags filter (Homebrew, Demo, Prototype, Hack tilde tags)
- Mastered/Perfect → gold `#e5b143`. Beaten → `#b8c4ce` silver (badge `#2a3440` / `#c6d4df`).
- **Share:** the header's share button opens the share sheet on All years, each open year's own button (beside its fold chevron, a sibling of the year line's button) on that year; the sheet's year row picks any year. `shareShelf` passes every game the filters show in the shape `assets/share-done.js` reads (see the root CLAUDE.md, Share cards)

## Display: preview (`preview.js`)
Two layouts, switched at 1024px (`useMedia`, only one is mounted): the **timeline** on phones and tablets, the **stage** on desktop. Both open like the rest of the preview build (`assets/preview-kit.js`, `assets/preview.css`): `TitleHead` over the art, three totals (`.cp-nums`: Finished, Completed gold, Beaten silver, rolling; in the header on desktop, under the opening on phones), the filter row, and years as `{ year, items }` newest first (`groupByYear`; a game without a date is left out).
- **Completed and beaten never look alike**: completed games lie wide in gold (phone: `Frame`; stage: `Banner`, 460:215: Steam banner, RA's picked banner or else the icon on its blurred screenshot, Xbox wide art), beaten ones stand tall in silver (`Case`, 2:3: Steam `library_600x900`, Xbox poster, RA icon on blurred art; the cover as it is, no box spine or fold drawn on it, removed 2026-12-26). Never stack or shrink the completed ones: they are the showcase (the owner's call)
- **The achievement worth naming** (`factOf`): the rarest of a completed game, the win condition of a beaten one. On the timeline it is decoration, 8px with a 12px icon (`Ach`, the owner's call); RA rates in red (hardcore, flame) or grey (softcore, feather), others in their rarity colour
- **`Opening`** (timeline only): the newest finish the filters show, as the page's stage (`Stage`): its art and logo, when, playtime, and the achievement as the foot (`.cmp-k`, `.cmp-f`). The same game stands on the timeline as words only (`Slim`), so its art isn't on one screen twice
- **`Title`**: a Steam game's own logo or an RA game's picked one (the kit's `useLogo`; Xbox has none), its name when there is none or it takes over 1.5 s; settled once, a shimmer until then. On the stage and the big panel
- Every game leads to the game sheet: **All achievements** on the stage and the phone's panel (`linkOf`), a second click on the stage's picked cover (`openGame`)

### Timeline (`Timeline`, below 1024px)
- **`Ruler`**: every year since the first as a small bar (gold completed, silver beaten), sticky; lights the year on screen, a tap opens that year and scrolls to it (`want` keeps a tapped year lit when the page ends before it reaches the top). Hidden with one year
- **The spine**: an open year is its number (tap closes it), counts, share button, hours played, then its games newest first, each with a 38px date block (gold / silver). Completed = `Frame`, the full width in a gold frame on its wide art; beaten = `Beat`, a cover and words beside the spine. No game is ever hidden behind a swipe (tried and dropped)
- **The big panel** (`Panel`): a tap opens any game where it stands, one at a time, none at first (the opening is already big): large art, `StageInfo`, All achievements; gold or silver lines. A tap on it folds it. Opening brings the panel up to sit 10px under the years bar (the owner's call), folding leaves the game where it is on screen: `onBig` jumps the scroll at once and every part in sight glides from its old place (`animate`, 340ms, not under reduced motion). The oldest games open as high as the page's end allows; keyboard use keeps its focus
- `Sides` draws a year once to measure, then places it. Beaten games alternate sides within a run, whatever is open, so opening one never moves its neighbours across the spine
- **`FrameArt`**: Steam `library_hero`, RA's picked hero, Xbox's wide art; missing or plain (`isPlain`) → Steam's store banner filling the frame (the owner's call: it has the frame's shape), else the icon over its blurred art. The panel does the same (`ArtLayer` `flat`)
- **Closed years** (`.stop`): the year with its covers, completed on the left, beaten on the right, up to 4 then `+N`. Years without a finish are grey numbers on a dashed line (`.gap`); it ends in "First finish"
- Open years are kept in `gh:cmpYears` with the year they were saved in; until one is opened or closed by hand, the newest year in the list is open

### Stage (`Stage`, from 1024px)
Like a console's home screen: the picked game's art fills it (`StageArt`), its words on the left (`StageInfo`: tier, date, name, playtime / achievements / gamerscore / console, the achievement, All achievements), year tabs, and the year's games along the bottom (`StageRow`). It runs from the top of the page, under the top bar (`--nv`), behind the header and the filter chips, at least `clamp(824px, 100vh - 41px, 927px)` high; the words are anchored to the bottom and the stage grows when they need more, so they never reach the filter chips (they did at 1280 × 800 until 2026-12-27; windows up to 900px high get a smaller logo and tighter gaps). Nothing to show: a short `.stg.none` with one line.
- **Art per platform** (`ArtLayer`): Steam `library_hero` and RA's picked hero (thumbnail first, the full one can be 3.5 MB) fill the stage. Xbox's wide art has the game's logo in it, so the whole picture stands on the right, over a blurred copy, clear of the name. **Soft** mode (box art, or the RA icon at 288px, large over a blur) when there's no wide art or it is plain: `isPlain()` reads the loaded Steam hero on a canvas and counts how much changes in the part the text doesn't cover. Hook, VOI, Hexcells and Tales of Vesperia score under 0.04, the next lowest of 36 is 0.21; the limit is 0.1. RA's picks can't be read (SteamGridDB sends no CORS), so a plain pick stays plain
- The old art stays until the new one has loaded, then fades over (layers in `StageArt`)
- **Year tabs** carry a small bar each (`YearBar`), gold over silver against the busiest year
- **`StageRow`**: under every cover its date and hours on a line (`.lb`), so a year reads without picking. One height for all: as tall as lets the year fit (up to 160px), and when that would be under 136px the row is 150px and slides, cut hard at the column's edge with a round arrow button sitting on that edge (2026, 2017; a full-height dark strip over the last cover looked broken). A click picks, a click on the picked one opens its sheet; ← → Home End move the pick. The row only scrolls when the picked game isn't fully in view, so a second click still lands on it
- `stageName()` drops ®™© and "for Xbox …" from the big title

### Filters and sharing
- Platform: All / RA / Steam / Xbox; `showBeaten` (Beaten chip); hidden tilde tags (Homebrew, Prototype, Hack), off by default
- **Hours played in the year** (`YearHours`): only the play logged that year (`loadLogged()` reads `../data/{ra,steam}/playtime/{YYYY}.json` from 2026, split by local day), `since 26 Mar` when logging began inside it, none for years before; a game's own playtime is its lifetime
- **Share:** the header's button opens the share sheet on All years, the open year's (timeline) or picked year's (stage) on that year. `shareShelf` passes every game the filters show in the shape `assets/share-done.js` reads (see the root CLAUDE.md, Share cards)
- Loading: `TimelineSkeleton` / `StageSkeleton`

## Terminology
- RA Mastered = full 100% achievement completion (hardcore)
- Steam Perfect = 100% achievements unlocked
- Xbox Completed = 100% gamerscore
- Both are the same concept — "Completed" — shown with gold color
- RA Beaten = game story completed without full achievement set — shown with silver color

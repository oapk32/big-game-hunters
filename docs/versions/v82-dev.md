# v82 dev · Living HUD, natural shores, a task for every monster (Claude, 26 Dec 2026)

**Test version.** On GitHub it is `dev.html`; `index.html` stays v74. NET_V 145: everybody in a co-op group needs this file (the ground changed). Save key `biggamehunters.openworld-dev.v1`, old saves continue.

## The user's request

1. The Orangutan's shockwaves deal more damage the further away they hit; in melee they are mild.
2. XP bar, Paragon XP too, as a classic bar below the spells. Mouse over shows what is missing to the next level.
3. No random sharp edges on the map (his picture: swamp shores and deep water).
4. Tasks for every monster. 5. Stats were shown twice: go through all tooltips, menus, crafting, tips.
6. Cooler, slightly animated health and stamina bars (WoW, PoE), more in the middle or adjustable in the settings.
7. Heavy testing, polish everything.

## 1. Elder Orangutan

`FAR_WAVE` in the core: damage of a chest wave × 0.5 within 40 px of him, then evenly up to × 1.7 at 200 px (before the difficulty: 10 → 34; it was a flat 20). About 107 px is the old damage. Waves with `far: 1` only, all other shockwaves are unchanged. The crest grows and starts to glow the further it rolls. Tip and bestiary say so.

## 2. HUD (`frost/99zzzzzy4_vitals.js`, module `VITALS`)

- Settings > Interface > **Health and stamina** (`settings.vlay`): `orbs` beside the spells (default), `bars` above the spells, `corner` box at the left. If the window is too narrow for the choice, it uses the bars.
- Liquid: two layers of drifting noise in seven tones, waves after a change, pale rest of what was just lost, bubbles, glass. The horned skull that holds an orb is drawn in code (original design). Marks = the cost of a roll. Blue film = shield. Below 30 % health the orb beats and the eyes of the skull glow (follows the setting "Low health warning"). Too tired for a roll: the stamina turns grey.
- Second resource (rage, frost spirits, nature, mana, sharpness, souls): bar above the spells, `resOf(p)`.
- **XP bar** below the spells, 20 segments, purple; Paragon silver. Level stands at its left end. The old thin line is gone.
- Mouse over: XP, health, stamina, resource (`tipFor`).
- Bosses and co-op friends use the same bars (`drawBar`).
- Spells, buffs, combos, DPS line and hunt tools now stand in one column / row, no fixed distances any more.
- Cost: about 0.3 ms per picture, 30 pictures a second (15 with low effects).

## 3. Natural edges (core: `buildFine`, `waterAt`; switch: `frost/99zzzzzy5_shores.js`)

- The land height `wv` is one number per tile; every contour followed the grid. Now it is blended with a cubic B-spline and read at a place that wanders with slow noise, kept every 4 px in `FINE`. **Picture and collision read the same numbers.**
- Safety: open floor (below 0.48) can never close, rock (above 0.73) can never open. Measured on all 8 maps: reachable area within 0.4 %, all monsters, bosses, exits and camps reachable, no way closed.
- Shore lines have the same width everywhere (`shoreDist`), deep water fades instead of having a black outline, regions blend (`softCol`), paving has broken edges, snow on rock and the ocean trenches lost their square grid.
- Trees whose shore moved step back on land. Building a map takes about 0.1 to 0.2 s longer.

## 4. Tasks

- Heroic story: new chapter 19, **Hell Centipede**. Who already unlocked Mythical keeps it.
- New third tale **Mythical** (`STORY_M`, `save.storyM`), after the Heroic one: **Sharknight**, then **The Apex** (450 XP + 60 gold, 600 XP + 80 gold). With it every boss has a task; the Widow's Wake belongs to Kajmet's.
- Small monsters and elites: 9 new daily contracts at the board in camp (wolves, bears, spiderlings, bees, the walking dead, Whitemane, sharks, eels, Narwhal), 10 or 20 gold like the others. A kill counts for everybody in the group. Still 3 contracts a day.

## 5. Every number once (`frost/99zzzzzy6_once.js`, module `ONCE`)

- Character panel: tiles for gold, hunts, tasks, champion tokens; one list of stats with totals; champion technique only in its ability; trinket only in the gear; Paragon lists only what is not a plain stat.
- Workbench and bag: the difference stands right behind the number, `+5 armor (−1)`, and one line for what you would lose. Nothing is repeated for an empty slot.
- Smith: `35.7 → 36.8` instead of the list twice. Combine gems: one card per gem, buttons no longer overlap.
- Talents: the numbers now include the physical and magic bonus, like the tooltips (one hit had two different numbers).
- Tooltips: no "base 8 s, −5 % CDR", no repeated names. Character choice: level only once, readable Renown panel and button.

## Tests

New: `q/v82rules.js` (27), `q/mpv82.js` (8). Again: v77–v81 rules, owrules, owstory, owcls, starrules, pgrules, gearrules, searules, setrules, trkrules, trader, oceanrules, huntok, v79menu, textaudit (3610 texts), stuck, bossfight, hordecls, maxcls (all 21 classes with every talent and technique), inn, skins, and the co-op tests mpv77, mpv80, mpv81, mpow, mpowmaps, mpset, mpstar, mpboss, mpocean, mprope, mpmyth, mphorde. `q/statsame.js`: monster, boss and class numbers equal v74; the maps differ on purpose.

## Decided without asking (easy to change)

- The small monsters got daily contracts, not chapters at the mayor.
- The Hell Centipede chapter is now needed to open Mythical for hunters who have not opened it yet.
- Default layout of the HUD is `orbs`.

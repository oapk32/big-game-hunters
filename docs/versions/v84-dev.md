# v84 dev · Crooked Lanes: the witch's hovel, a crooked town, the Colosseum through Varg, shorter Paragon arms (Claude, 26 Dec 2026)

**Test version.** On GitHub it is `dev.html`; `index.html` stays v74. NET_V 147: everybody in a co-op group needs this file (walls of the town, Paragon cap). Save key `biggamehunters.openworld-dev.v1`, old saves continue.

## The user's request

1. The witch's hut does not fit the dark town: redo it.
2. The Colosseum is entered through the gladiator (Varg Ironjaw), not the caravan.
3. The town must not be a perfect square: side corridors, random bumps.
4. Polish, debug, performance, balance the Paragon.
5. Paragon: the way to the big outer stars is too long and one-way. 3-5 stars fewer, or more paths to the side. He never wanted more than 2 big stars, but now a player can afford only 1.

His screenshot showed the star names of v78/v79 (The Debt, Blood Moon, The Restless). Same layout; today they are Boss Soul, Black Sun and Three Elements.

## 1. The witch (`SGA.hut`, `SGA.witchTable` in `frost/99zzzzzy7_siegeart.js`)

A crooked black hovel of planks and roots: moss roof, bent chimney, horned skull over the door, a round green window with a cat, candles, a cage light, a raven. Morwen stands in front of it with her cauldron and a work table. Same place as before, same way in.

## 2. The Colosseum (`frost/99zzzzzy9_gate.js` = `VGATE`)

- Varg's screen starts with a card "The Colosseum": how many of the ten Heroic captures you have, button "To the gate" once the ten are there. It opens the Capture Journal with the line-up; "Enter Colosseum" works from there.
- The caravan map no longer lists it. The journal can still be read anywhere (Bestiary), but outside Varg's screen it says to talk to him. Retrying inside the arena works as before.
- On the way there and back you walk behind Varg with his torch; no wagon.
- Co-op: the host leads, the guest's card says so.

Core: `cjGate` (set by `champAct('colo')`, cleared by `closeBestiary`), checked in `cjBlock()`.

## 3. The town (`frost/99zzzzzy8_siege.js`)

The outline now comes from two lists of tile boxes, `LAND` (ground) and `CUT` (taken away again). The palisade is made along whatever edge comes out, so a new bump is one more box.

- Bumps: tanner's yard in the west, bigger graveyard in the south-west (9 graves, one open), stable yard in the north-east, the south-east corner cut away, a small clearing behind the broken wall in the east with a slain beast.
- Dead ends beside the guild hall (`ALLEY`), house rows stand staggered instead of in line.
- New area names "The Graveyard" and "Inn Row".
- Everybody kept their place.

Added without being asked for: the tanner's yard, the stable yard and the slain beast. They fill the new corners; all of it is decoration.

## 4. Paragon

**Way to an Eclipse** (`frost/99zzzzzs1_tree.js`): the second fork left the arm. It became two side roads that join the arm in its middle from the outer stars of both neighbouring constellations.

| Points | v83 | v84 |
|---|---|---|
| nearest Eclipse | 30 | 25 |
| any Eclipse from any start | 30-39 | 25-34 |
| Eclipse + Great Star | 42-55, 114 of 216 pairs fit in 50 | 32-50, all 216 fit |
| two Eclipses | 57-68, none of 90 fits | 42-58, 27 of 90 fit |
| ways that meet in the middle of an arm | 3 | 5 |

Prices are what you pay when you simply click both stars. With a cleverly shared way, 36 of the 90 pairs of Eclipses fit (`q/pgrules.js`).

- **At most two big stars** (Great Stars and Eclipses counted together) is now a rule: `PGT.BIG = 2`, `bigs()`, `full()`, checked in `path()` and `reach()` (so the host checks it too). The panel counts them, a third one says to give one back first. Before it was only a matter of price, and three Great Stars did fit into 48 points.
- No star was removed, 24 road stars were added at the END of the list (552 → 576). The numbering stayed, so saved builds open. Whoever had an Eclipse keeps it; the 5 stars that are no longer on its way are given back as free points.

**Balance:** measured with `q/stardps.js` (all 21 classes, all talents). Great Stars about +7 % damage each. Eclipses: Black Sun +15-18 %, Boss Soul +14-16 %, Red Eye +13 % on average, Three Elements was +22-24 %.

- **Three Elements**: its weak stacks used up the two places a monster has for burns, poisons and bleeding, so real ones were lost (Pyromancer -9 %). A spark now only keeps an existing effect alive, and a real one pushes a spark out. Numbers: 15 % of your burn per stack (25 before), bonus 14 % (18 before). Now +17 % on average and no class loses damage.
- The Giant gives no damage, on purpose (health and reach). Not changed.

## 5. Performance

Same scenes, same machine without a graphics card, two runs each, one after the other:

| Scene | v83 | v84 |
|---|---|---|
| zombie horde, Necromancer: work per picture | 8.4 / 9.0 ms | 7.8 / 7.2 ms (about -14 %) |
| Red Dragon, Barbarian: work per picture | 9.7 / 9.8 ms | 8.0 / 8.4 ms (about -16 %) |
| pictures over 16 ms in these four runs | 105 | 63 |
| Paragon sky open: processor busy | 74-79 % | 34-39 % |

What changed: sizes of the HUD are read once every 250 ms at the start of a picture (`FRAME_READ`) instead of in the middle of drawing; ground marks are written into a buffer instead of dot by dot; cracks are drawn once (`crackPic`); the text layer does not set the same font again; the tiny end of the impact zoom is skipped; behind the Paragon sky the world is not drawn; the sky itself draws 30 pictures a second while nothing moves.

## Tests

New: `q/v84rules.js`, `q/v84gate.js`, `q/mpv84.js`, `q/stardps.js`, `q/spikes.js`, `q/trace84.js`, `q/skyperf.js`; `q/pgrules.js` rewritten for the cap. Old saves: `q/v83pts.json` holds builds made in v83. Again: v77, v78, v80-v83 rules, pgrules, starrules, gearrules, setrules, owrules, owstory, owcls, trader, inn, varg, stuck, v79menu, textaudit, huntok, trkrules, statsame, and co-op mpv77, mpv80-mpv84, mpow, mpowmaps, mpstar.

The Paragon planner was rebuilt from this version (shorter arms, side roads, two big stars at most).

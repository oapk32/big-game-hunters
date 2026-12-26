# v83 dev · Haven Under Siege: the new town, turrets hit again (Claude, 26 Dec 2026)

**Test version.** On GitHub it is `dev.html`; `index.html` stays v74. NET_V 146: everybody in a co-op group needs this file (the town's walls and obstacles changed). Save key `biggamehunters.openworld-dev.v1`, old saves continue.

## The user's request

1. The Tinker's turrets shoot into the sky in town.
2. Redo most of the town: more packed buildings, more stuff (no need for people), destroyed windows, barricades, mud, maybe an injured citizen, more paving, the square may stay open, the witch's hut in a dark alley, torches everywhere, less happy.

## 1. Turrets (core `aimAt`)

`aimAt` asked for the height of a target and read `vy`. For a long body (Wyrm, Centipede) `eAt()` returns a point whose `vy` is a drawing height; for everything else it returned the monster itself, whose `vy` is its **speed**. So turrets and Rocket Battery aimed at the top edge of the map: at the dummies in the camp, **and on hunts at wolves, bears and most bosses too** (v82: 0 hits in 2.5 s on wolf, bear, Ogre, Werewolf; v83: 5). The rain attacks (Elven Archer) had the same mix-up and got the same fix. No number was changed. The Tinker deals more now simply because the shots land. The public v74 (`index.html`) still has the mistake.

## 2. The town (`frost/99zzzzzy7_siegeart.js` = `SGA` sprites, `frost/99zzzzzy8_siege.js` = `SIEGE` layout, ground, light, life)

`genTown()` and `paintTown()` in the core hand over to `SIEGE.gen()` / `SIEGE.paint()`. The old town is still in the code behind that switch, not used. Everything is placed by fixed lists, no `Math.random`: the same town for every player.

- **Buildings:** 31 houses (9 before) in closed rows, 28 different ones drawn from one table `SGA.H` (width, floors, roof, walls, window states, damage), plus the burnt-out house (v5) and an open smithy behind Grimm (v11). Holes in roofs, patches of planks, a corner torn off, claw marks, soot, boarded doors. Window states: whole, boarded, smashed, closed shutters, slit. At night light falls through whole windows and between the boards.
- **Guild hall** with scars: `hallScars()`.
- **Ground:** uneven cobbles in the streets, slabs on the square, stones break out one by one towards the mud (`mudAt`, about a third of the open ground), puddles, ruts, craters with cracks, claw marks, big prints from the hole in the east wall, a dried blood trail to the wounded, glass under smashed windows, arrows, litter. No lawn inside the walls any more.
- **Siege:** palisade round the town with a hole in the east, two watchtowers, 27 barricades (stakes, sandbags, furniture, overturned carts) at every street mouth with room to pass, a ballista and an alarm bell on the square, skulls at the south gate, a graveyard with one open grave in the south-west.
- **People:** three wounded under a canvas by the guild hall with a healer, three more against walls, a mourner. Townsfolk stayed; plainer clothes, new worried lines. Crows instead of pigeons, no butterflies, garlands, flags, flowers, laundry or rainbow.
- **Morwen** lives at the end of the Crooked Alley between boarded houses: dark even at noon, green lantern with a moon at the mouth, candles, fog. Two ways in: from the south street and by a narrow passage from Varg.
- **Light:** 31 torches, 4 fire baskets, torches at the doors (92 light sources). They burn by day too.
- New small-map colours for the town (roofs, paving, mud). Regions: Witch's Corner is now Crooked Alley, new region Broken Wall at Varg.

Where things are: everybody kept their place (the inn's sign hangs higher, Morwen stands one step north); only the way to Morwen is new.

To change something: `PROPS`, `TORCH`, `BRAZ`, `PEOPLE`, `BACK` in `SIEGE` are plain lists `[sprite, x, y, radius]`; houses stand in `TOWN_BUILD` (tiles). `q/v83rules.js` checks at once whether every place can still be reached.

Narrow streets: in town a barricade can no longer push a hunter into a house (`moveEntity`, `MAP.town` only; hunts are untouched). 12,000 random walkers: nobody stuck.

Cost: the same time per picture as v82 (about 1 ms), building the town is not slower.

## Tests

New: `q/v83rules.js` (40), `q/mpv83.js` (15), `q/towncap.js` (whole town as one picture), `q/townshots.js`, `q/townperf.js`. Again: v77, v78, v80, v81, v82 rules, owrules, owstory, trader, inn, varg, stuck (now with the town), v79menu, textaudit, huntok, trkrules, statsame, and co-op mpv77, mpv80, mpv81, mpv82, mpow, mpowmaps.

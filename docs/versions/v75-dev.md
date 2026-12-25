# v75 dev · Connected World (Claude, 25 Dec 2026)

**Test version.** On GitHub it is `dev.html`, next to the normal game (`index.html` stays v74). NET_V 139: everybody in a co-op group needs this file.

It keeps its own save (`biggamehunters.openworld-dev.v1`). The first start copies the normal save (`swamphunter.mining-test.v1`); nothing is ever written back. **When this becomes the normal version:** set `SAVE_KEY` back to the normal key and decide whether dev progress is thrown away.

## The world

User's drawing: Town → Swamp. Swamp ↔ Jungle, Transylvania, Desert. Transylvania ↔ Cave, Frostfjord. Desert ↔ Volcano, Ocean raft.

User's decisions: every boss waits in its own arena at the same time; everything is open from the start; the trip starts in the Swamp and fast travel to the other camps is bought from the caravan driver (200, 400, 600 … gold); slain bosses return after a few minutes; the party has to gather to travel; difficulty is chosen in town for all maps; the loading screen stays, but faster.

- A road leads from the camp to every exit. The exit is a corridor through the edge of the map: the ground, walls and plants turn into those of the neighbour, with a signpost, a lantern and a marked zone.
- **Zone:** all living hunters stand in it → countdown 3 s (alone 1.5 s) → loading screen → arrival at the matching edge of the next map. Otherwise the message names who is missing. Not during a boss fight. Fallen hunters come along and stand up with 30 % health.
- **Carried over:** health, resources, cooldowns, buffs, potions, ammunition, the falcon, the Necromancer's minions. Boss loot on the ground is collected.
- **The trip** = from leaving town until coming back. For that time every map remembers slain bosses, monsters, ore, kegs and springs, fruit and the explored part of the minimap. Going home (or using fast travel from town) starts a new trip.
- **Bosses:** all at home. Waking one leaves the others asleep; each boss (pair: spiders, gargoyles, Kajmet and his ship) is its own hunt with its own sign, recap and timer: 150 s, Mythical 15–30 s. The timer runs on while you are on another map. Dying does not bring slain bosses back.
- Hell Centipede and Dreadstrider (from Heroic) got their own arenas; they used to stand in the lair of the main boss.
- **Ocean** stays Mythical only: the boat at the Desert's west coast does not leave on other difficulties.
- **Caravan:** world map, difficulty, bosses, paths and ore of every land, fast travel. Bought camps are kept for good. In co-op the host's camps count. The Colosseum is entered from the same screen. The camp's signpost shows the same map without travelling.
- Mayor: "Where" lists the way (Swamp → Transylvania → Cave); the quest tracker names the next land.
- **Loading:** from town 4.1 → 3.3 s, between neighbours 1.9 s (`OW_FAST`, `OW_WALK`).

Health, damage, speed, experience and drops of all monsters and all class stats are identical to v74 (`q/statsame.js`), town and arena too.

## Code

- `frost/99zzzzz_openworld.js`, module `OW`. Links and tile positions: `LINKS`; extra arenas: `EXTRA`; times: `GO_T`, `GO_SOLO`, `BACK_T`; price: `price()`.
- `exits(id)` gives zones and arrival points; `terrain()` runs after `genMap` with the same seed on every client; `paint()` after `renderMap`.
- `gather()` → `cross()` → netEvent `travel` → `pickMap` with `carryOut` / `carryIn`, `remember` / `recall`. `TRIP` = clock, slain bosses, memory, fog. `hunts()` = one win per boss group.
- `updateBossEvents` and `curTarget` do nothing on hunting maps any more. `grpOf(o)` in the core says which bosses belong together.
- Snapshots: `S.ow` = state of the zone. Sleeping bosses take turns on the slow relay (one full row every 4th packet). Measured in a fight with 4–5 bosses on the map: at most 3.8 kB, limit 3.95 kB.
- `solidAt`: the northern 26 px of a map are solid, so the head of a hero stays on the screen in a northern zone.

## Fixed on the way

- **Death Knight, Apocalypse:** with a small monster within reach the strike stopped with an error after the first target: the others were not hit and the fire on the ground did not appear. Old bug, also in v74. It now does what its description says.

## Tests

- `q/owrules.js` 66: links both ways, roads and arrivals on all 8 maps, road never closer than 304 px (sight) to a boss, prices, boss-fight block, carry-over, memory, timers, Mythical, Ocean, real save untouched.
- `q/owstory.js` 21: new hunter, first tasks, tracker, capture, death, one win per boss on every map.
- `q/owcls.js`: all 21 classes cross twice in the middle of their abilities.
- `q/mpow.js` 18, `q/mpowmaps.js` 28: three players, waiting message with names, countdown, fallen hunter, guest at the signpost, wins, same ground and bosses on all screens on all 8 maps, relay size.
- `q/statsame.js`, `q/owperf.js` (a simulation step costs 0.05–0.2 ms with all bosses, a map is built in 0.5–0.8 s instead of 0.35–0.55 s), `q/owmaps.js` and `q/owshot.js` (pictures), `q/owgif.js`.
- Older tests of sets, trinkets, gems, loot, difficulty, trader, sea, skins and co-op ran again; four were adapted to the new travel screen.

## Not decided yet (from v74)

1. Sea sets are about 10 % better than Dragonheart, 20–33 % when fully refined: keep or lower?
2. Delete the free v68 sea pieces from old saves?
3. More attacks against distant players for Magma Golem, Arcane Tortoise, Werewolf?

# v76 dev · The Hunter's Sky (Claude, 25 Dec 2026)

**Test version.** Built on v75 dev, on GitHub it is `dev.html` (`index.html` stays v74). NET_V 140: everybody in a co-op group needs this file. Same dev save as v75 (`biggamehunters.openworld-dev.v1`), the normal save is never written.

## What the user asked for and decided

- The shared stash goes away, materials stay shared. The "Soulbound" list was cluttered: remake it. Destroy a finished item: ask first, give 50 % of the material back, draw the odd ones at random. Retouch the equipment. Every set lists its trinket.
- Paragon: 50 levels at most, old experience scaling, a big tree with PoE as a reference only (own design), six crazy nodes that are hard to reach and cost rare materials.
- Answers: a crazy node is worth **5–10 %, but it does not have to be damage**; normal points are **weaker to equal, never stronger** than an old rank; a crazy node is **paid once and stays unlocked** (per character); the Scourge set gets a **new trinket in the spirit of "Sheen"**.

## Inventory (workbench)

- **Equipped:** hunter in the middle, five slots around him, stats below.
- **Your gear:** icons in rows by slot, with rank, gem and a mark for new pieces. Click = look and compare, double-click = wear. Buttons: Equip / Take off / Destroy.
- **Crafting** makes the item directly for this character. A piece can be owned once per character.
- **Old stash items** turn back into all of their materials once, the first time the workbench opens. A line in the workbench says so.
- **Destroy:** half of the recipe plus half of the ore and souls spent on refining. Odd numbers are drawn at random, on average exactly 50 %. A gem in the item comes back whole, the rank is lost. The dialog shows what can come back.
- **Sets:** five pieces everywhere, the trinket is the fifth. The tab "Heroic trinkets" is gone.

## Trinket of the Centipede (Scourge set)

After an ability, the next basic attack within 6 s also bites: 60 damage (grows with level) + 40 % of that hit, once every 1.5 s. Worth +8.6 % damage in the middle (Corsair trinket: 8.5 %). Cost: 5 souls of the heroic Hell Centipede, a new soul that drops like those of the other heroic bosses. Refining the Scourge pieces still takes the souls you have most of, unchanged.

## Paragon: The Hunter's Sky

- 366 stars in six constellations: Owl, Raven, Fox, Hawk, Bear, Stag. Every class starts in one of them. One point per Paragon level.
- 50 levels, needed experience as before (2500 + 500 per level, 737 500 in total).
- Points can be taken back for free. **All old points are free again**, levels and experience are kept.
- Values against one old rank: star on a road 0.4, small star 0.6, bright star 1.7 at most. The best way through the sky gives 0.9 of an old rank per point.
- Damage only, best way: 10 points +18 %, 20 points +34 % (old: +50 %), 50 points +72 %.
- 54 bright stars, many with a condition: more damage far away, right in front, after a roll, while standing still, against monsters below 35 % health …

### Six Great Stars

16 points to the nearest one, 32 for two, 48 for three. Each costs 1 point, 10 Diamonds, 1000 gold and 2 gems of one map.

| Star | Gems | What it does |
|---|---|---|
| Star Twin | Frostfjord | An ability calls a twin for 4 s (every 12 s). He repeats every hit for 25 %. |
| Wild Hunt | Transylvania | The last small monster you slew hunts with you for 120 s and bites for 7 % of your damage. Its kind leaves you alone until you attack. |
| Comet Step | Cave | Roll through an attack: every monster around you is 45 % slower for 1.6 s, bosses too (every 8 s). |
| Storm Heart | Desert | 8 % of your damage gathers and strikes as lightning every 4 s, two jumps for half. |
| Mountain's Oath | Volcano | Every 12 s a stone circles you, 3 at most. A heavy hit breaks one: 25 % less damage, the stone hits the attacker. |
| Moon Orchard | Jungle | In a fight a flower opens every 8 s. Walking over it heals 4 %. Friends can take it. |

Measured over all 21 classes with all talents against one target (`q/setdps.js`, middle value): Storm Heart +8 %, Star Twin +7 %, Wild Hunt +7 %. Damage of the classes without stars is the same as in v75. The measurement wobbles by up to 10 % for classes with minions.

## Code

- `frost/99zzzzzp_hooks.js` `PROC`: `ability(want, fn)`, `hit(want, fn)`, `direct(opt)`. One place for "after an ability" and "on hit" effects.
- `frost/99zzzzzq_gear.js` `GEAR`: the left half of the workbench, `destroy`, refund.
- `frost/99zzzzzr_scourgetrk.js` `SCTRK`: the Scourge trinket.
- `frost/99zzzzzs1_tree.js` `PGT`: stars, ways, numbers. **Balance here:** `U` (one old rank), `ROAD`, `SMALL`, bright stars in `SEC`. After a change run `q/pgrules.js`, it checks "never stronger than before".
- `frost/99zzzzzs2_sky.js` `SKY`: the screen.
- `frost/99zzzzzs3_stars.js` `STARS`: the Great Stars. **All their numbers are in `N`, prices in `COST`.**
- Saved: `classes[c].pg = { lv, xp, pts }`, `pts` = short text (one bit per star, `PGT.enc/dec`), `save.pgOpen[c]` = unlocked Great Stars. **When stars are added or moved, raise `VER`:** saved points then become free again instead of pointing at the wrong stars.
- Damage of the stars is a share of damage really dealt (`opt.flat`): nothing multiplies it again and it triggers nothing.
- `computeStats`: `pgStatsInto` adds the tree, `S.pgk` holds the Great Stars.

## Tests

- `q/pgrules.js`, `q/gearrules.js` (24), `q/starrules.js` (29), `q/pgmig.js` (old save → dev build), `q/mpstar.js` (13, two players: unlock as a guest, same stats on both screens, twin, ghost, stones and flower visible to the other one, crafting and destroying as a guest).
- `STARS=1 node q/owcls.js`: all 21 classes cross between maps twice with all six Great Stars and the new trinket.
- Older rules, solo and co-op, run again: maps, bosses, sets, trinkets, gems, difficulties, trader, inn.

## Good to know

- Destroying a free v68 sea piece now gives real materials (half of its recipe). See the open question below.
- "From gear and Paragon" in the workbench counts both together.

## Open questions from v74

1. Sea sets are about 10 % ahead of Dragonheart, 20–33 % when fully refined: keep or lower?
2. Take back the free sea pieces handed out in v68?
3. More attacks against distant players for Magma Golem, Arcane Tortoise and Werewolf?

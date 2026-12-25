# v78 dev · The Outer Dark (Claude, 25 Dec 2026)

**Test version.** Built on v77 dev, on GitHub it is `dev.html` (`index.html` stays v74). NET_V 142: everybody in a co-op group needs this file. Same dev save (`biggamehunters.openworld-dev.v1`), the normal save is never written.

## What the user asked for

- No popup for rare finds. A small star in the top right corner instead, on everything that is not common (Diamond, map gems, …).
- Comet Step away, something more interesting in its place.
- Cleaner faces in the dialogs.
- The biggest nodes were too easy to collect (three, and points left). Either one more layer in between, **or** an outside ring with even bigger ones that change how you play. "Just choose one and we will see." Chosen: the **outside ring**.
- "Darker" meant the theme, not the brightness. The current look is fine, nothing changed there.

## The outside ring: six Eclipses

Files: `frost/99zzzzzs1_tree.js` (arms, `ARM`), `frost/99zzzzzs2_sky.js` (looks), `frost/99zzzzzs4_eclipse.js` (rules, module `ECLIPSE`, every number in `N`).

Six arms leave the map between the constellations. Each has two forks: left more for hitting, right more for staying alive. An Eclipse waits at the end.

| | Points |
|---|---|
| Nearest Eclipse | 30 |
| Eclipse + one Great Star | 42 or more, 114 of 216 pairs fit into 50 points |
| Eclipse + two Great Stars | 56, impossible |
| Two Eclipses | 57, impossible |
| Three Great Stars, no Eclipse | 48, as before |

Price, once per class: **1 point, 10 Diamonds, 1000 gold and one gem from each of the two neighbouring maps**. This is the price the user first named for the big nodes. Rare finds are not part of it, they stay for the legendary gear.

| Eclipse | Between | What changes | Gems |
|---|---|---|---|
| **Blood Moon** | Owl and Raven | Q, E and R can be used while they recover, for 3 % of your health per second skipped, at least 5 %. Hitting with the basic attack drinks back 1 % per second. Potions heal half. | Frostfjord, Transylvania |
| **Skull Crown** | Raven and Fox | 10 % less damage. Every slain boss puts a skull into the crown, 3 % damage each: up to 4 from normal bosses, 7 from Heroic, 10 from Mythical ones. Death takes them all. | Transylvania, Cave |
| **The Restless** | Fox and Hawk | Attacking and casting never slow you. Every half second on the move +2 % damage, up to 16 %. Stand still for 0.6 s and it is gone, and you deal 10 % less until you move. | Cave, Desert |
| **The Red Eye** | Hawk and Bear | A red eye opens on the boss and moves every 6 s. 50 % more damage where it opens, 10 % less everywhere else. | Desert, Volcano |
| **The Mirror** | Bear and Stag | No more rolling. The same key raises a mirror for 0.28 s on the spot: a hit in it does nothing, gives the stamina (or mana) back and +25 % damage for 5 s. | Volcano, Jungle |
| **The Debt** | Stag and Owl | A hit takes 40 % at once. The rest with 20 % interest drains over 8 s and can kill. Hitting pays back 2 % of your health per second. While you owe: +12 % damage. | Jungle, Frostfjord |

Aim for the strength: about two Great Stars (15–20 %) when played well, nothing or less when played like before. Measured with `q/setdps.js`, all classes, all talents, a monster that stands still:

- Blood Moon +17 % on average, without anybody hurting you (upper limit). Paladin, Druid and Witch Hunter get most, Wizard and Rogue almost nothing.
- The Restless +14 % at full steps.
- The Red Eye +8 % with the first numbers (45 / 15) and a bot that always aims at it, so it got 50 / 10.
- The other three are plain multipliers, see the table.

Details that matter:

- Blood Moon: which cooldown belongs to a button is read from the skill bar (`ECLIPSE.button`), so new abilities work by themselves. Waits under 1.3 s (kicks of the Fighter) are never bought. The Barbarian's held R and the animal spells of the Druid are handled on their own. No ability heals more than it costs. The price never takes the last 5 % of health.
- Skull Crown: the number is kept in the save (`save.pgSk[class]`), goes to the host in the loadout (`sk`), and survives the way between maps. The two spiders and the two gargoyles count as one boss.
- The Mirror is a roll that goes nowhere. Everything in the game that asks "is he rolling" works, grabs too.
- The debt is the striped part of the health bar. Blood Moon paints the abilities you can afford red.
- Skulls, steps, mirror bonus and debt have icons among the active effects. With the Mirror the roll key shows a mirror.

New small bonuses on the arms: more damage after an ability (`cast`), after a kill (`kill`), less damage taken while standing (`shell`). No path gives more per point than the old paragon ranks (`q/pgrules.js`: at most 0.89). All old stars keep their number, so saved points and planner codes stay valid (`VER` is still `a`).

## Thief of Stars (instead of Comet Step)

Great Star of the Fox. Every 10 s the next hit steals something from the monster for 8 s, in turn:

1. **Claws:** you deal 12 % more, it hits 12 % weaker.
2. **Feet:** you run 15 % faster, it is 15 % slower.
3. **Hide:** you take 12 % less, it takes 12 % more (from everybody).

About +6 % damage and the same in defence. The loot floats behind the hunter. Whoever paid for Comet Step has Thief of Stars.

## Star on what is not common

`MAT_RARE` and `starMat(canvas)` at the end of `frost/99zzzzzt_rares.js`: Diamond, the seven map gems and all 27 rare finds, in the bag, recipes, price tags and lists. The star sits in the top right corner of the tile or tag; where several icons share one box, a smaller one sits on the icon itself. The banner and its sound are gone. The column of light on the ground stays. The banner of the map gems ("Legendary gem! x/7 for the Crown of the Conqueror") is older and still there.

## Faces

`art/talk/kit.py` and `folk.py`: no hatching any more, every tone is one calm shape (`calm()`), eyes with an iris and a light, both at the same height, one unbroken line along the dark edge. Same people, same poses.

## Planner

`planner/build.js` read everything out of the new game. Same page, saved builds and old codes work. Folder and rules as in v77.

## Are the prices fair

`node q/income.js`: at Paragon 32 a hunter has earned about 4600 gold and 30 Diamonds on Heroic, about 5900 gold and 31 Diamonds on Mythical. One Great Star and one Eclipse together cost 1500 gold and 15 Diamonds.

## Open

1. Three Great Stars still fit into 50 points (48). If that is too easy too, the way to a Great Star can get longer.
2. From v77: Kajmet or Draminka as the apex predator of Frostfjord? Which slots get legendary gear first?
3. From v74: sea sets about 10 % ahead of Dragonheart, keep or lower? Take back the free sea pieces from v68? More attacks against distant players for Magma Golem, Arcane Tortoise and Werewolf?

## Tests

New: `q/v78rules.js` (all rules, Blood Moon with all 21 classes), `q/v78cls.js` (Mirror and Restless with all classes and animals), `q/mpv78.js` (a guest with every Eclipse), `q/eclshot.js` (pictures of the sky). `q/pgrules.js` now works out the exact smallest number of points for every combination.
Older rules run again, solo and co-op: all pass.

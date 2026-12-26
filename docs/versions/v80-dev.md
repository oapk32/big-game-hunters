# v80 dev · Black Sun (Claude, 26 Dec 2026)

**Test version.** Built on v79 dev, on GitHub it is `dev.html` (`index.html` stays v74). NET_V 143: everybody in a co-op group needs this file. Same dev save (`biggamehunters.openworld-dev.v1`), the normal save is never written.

## What the user chose

From the list of 20 effects he picked ten and wrote: "up to you to decide what we are going to do with them, if any of em too strong give them downsides aswell (not necessery)". The Red Eye stays. His own changes:

- Echo: the second cast at 50 %.
- Quick Hands: "by SMAAAAALL AMOUNT", for example 0.1 s.
- Three Elements: fire, poison and bleed.
- Meteor Leap: like Kennen's E in League of Legends.
- Second Life: once per 300 s, below 10 % health, 90 % less damage for 10 s.

**Our decision:** five became Eclipses (the outer ring has six places), five became the first legendary gear made of the rare finds of v77. The user did not ask for legendary gear in this step ("i dont remember telling you to create any legendary... just saying. continue though"). So it stays only if he likes it. To take it out: delete `frost/99zzzzzx_legend.js` and the three lines of it in `99zzzz_buffs.js`; the core hooks (`JOKER`, `SHADE`, `TEMPG`) do nothing on their own.

## The outer ring

File `frost/99zzzzzs4_eclipse.js`, module `ECLIPSE`, every number in `N`. Same places, prices and points as in v78. Whoever paid for an old Eclipse owns the one in its place (`HEIR`), saved points stay valid.

| Eclipse | Instead of | What it does |
|---|---|---|
| **Black Sun** | Blood Moon | Rises above the boss for 8 s and swallows 40 % of your damage, then falls with 200 % of that (half on monsters beside the boss). Next one after 8 s. |
| **Trophy Taker** | Skull Crown | Break a part: arm, wing, claw +4 % damage; leg, tail +3 % movement and attack speed; head +4 % critical chance. Three of each. Kept on the way between maps, lost with death or in town. |
| **Three Elements** | The Restless | Hits add fire, poison and bleeding in turn (every 1.2 s at most). All three on one monster explode for 18 % of the damage since the last explosion, every 4 s at most. What gear and other hunters add counts too. |
| **The Red Eye** | – | As before. |
| **Giant** | The Mirror | 30 % bigger, +30 % health, +25 % reach, areas +15 %, 8 % slower. |
| **Boss Soul** | The Debt | R also calls the ghost of the last slain boss. It hits for 18 % of the damage of the last 45 s. 21 ghosts, painted by the painters of the real bosses (`SOULS`). |

Damage is a share of what was really dealt, so it is worth the same to every class. Measured with `q/setdps.js` against a monster that stands still: Black Sun +13 % with an even rhythm and more when the big abilities go into it, Three Elements +20 %, Boss Soul +14 %, The Red Eye as before, Giant 0 % (he lives longer instead).

## Legendary gear

File `frost/99zzzzzx_legend.js`, module `LEGEND`, numbers in `N`. In the workbench under "Legendaries", next to the Crown of the Conqueror.

| Piece | Effect | Made of (1 each, plus 5 Diamonds) |
|---|---|---|
| **Second Voice** (head) | **Echo:** every 3rd ability is cast again at 50 % | Bottled Scream, Frozen Song, Crown Splinter |
| **Coat of the Unburied** (chest) | **Second Life:** a hit that takes you below 10 % health gives 90 % less damage for 10 s, once per 300 s | Gravedigger's Key, Last Breath, Grave Silver |
| **Starfall Treads** (boots) | **Meteor Leap:** the roll becomes a flight of up to 1.1 s that you steer, through monsters, with a shock wave and 25 % faster attacks for 4 s | Cinder Collar, Mountain's Pulse, Undying Ember |
| **Restless …** (weapon, all 21 classes) | **Quick Hands:** every basic attack that hits takes 0.1 s off all abilities, every 0.35 s at most | Hundredth Leg, Golden Fly, Black Venom |
| **Thing From Below** (trinket) | Using an ability calls a tentacle that whips the target four times, every 6 s at most | Eye of the Deep, Broken Oath, Predator's Tooth |

- Stats: 90 % of the best set piece (`KEEP`), Sharknight for physical and Apex for magic classes (`MAG`).
- One at a time. It counts as a piece of the set you wear with it, otherwise it would cost the set bonus and be about 10 % worse than a normal piece.
- Against the full best set, middle of all classes: Echo +5–6 %, Meteor Leap +7 %, Thing From Below +6 %, Quick Hands +2 %, Second Life 0 % (it saves your life instead).
- **Echo** really casts again: a shadow of the hunter (`id~`, not in `world.players`) with half damage uses the same ability, `q/echotest.js` checks it for every ability of every class. Forms, shields, pets, stealth, traps in the ground like portals and the poison flask cannot be doubled, they get half of their cooldown back.
- **Second Life** already counts for the hit itself: what it does below 10 % is cut by 90 %. A really huge hit can still kill.
- **Meteor Leap** is untouchable only at the start, like a normal roll, and costs 6 more stamina.

## Good to know for the next version

- `PROC.ability(want, fn)` now tells the button and the cooldown: `fn(p, 'Q', 'poison')`.
- `ownerOf(id)` in the core finds the owner of an arrow or zone, shadows included. Use it instead of `world.players.find`.
- `TEMPG(p)`: bonuses that come and go, added like gear.

## Planner

Built new from the game: same page, old builds and codes work.

## Tests

New: `q/v80rules.js` (27 rules), `q/mpv80.js` (a guest with every effect, 27 rules), `q/echotest.js`, `q/v80film.js` and `q/v80gif.js` (pictures). `q/setdps.js` knows `B` (the better sea set of a class), a fifth place for the trinket and `FAST=1`. Older rules run again solo and co-op. `q/v78cls.js` and `q/mpv78.js` tested the old Eclipses, they are in `q/old/`.

## Open

1. Keep the legendary gear, or take it out?
2. Giant gives no damage. Is that right?
3. From v78: three Great Stars still fit into 50 points (48).
4. From v77 and v74: Kajmet or Draminka as the apex predator of Frostfjord? Sea sets about 10 % ahead of Dragonheart, keep? Take back the free sea pieces? More attacks against distant players for Magma Golem, Arcane Tortoise and Werewolf?

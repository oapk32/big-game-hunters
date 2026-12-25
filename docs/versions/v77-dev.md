# v77 dev · Dark Tales (Claude, 25 Dec 2026)

**Test version.** Built on v76 dev, on GitHub it is `dev.html` (`index.html` stays v74). NET_V 141: everybody in a co-op group needs this file. Same dev save (`biggamehunters.openworld-dev.v1`), the normal save is never written.

## Decisions of the user (question card)

- **Legendary gear comes in the next version.** This one brings only the drops and the list.
- When it comes: **slightly lower stats than the best normal piece in the slot, but a strong effect** that changes how you play. For ideas: League of Legends runes and items, WoW trinkets and set items, PoE and PoE 2.
- Small monsters on Heroic and Mythical: 10 % of the old experience.
- The Paragon planner is a website only. The game does not load builds from it.

## Experience of small monsters

`DIFF.mobXp` in the core: Normal ×1, Heroic ×0.3 (was ×3), Mythical ×0.5 (was ×5). A wolf gives 10 / 3 / 5. It counts for everything killed by `killMob`: wolves, bears, bees, spiderlings, zombies of the Horde, sharks and the elites (Whitemane, Narwhal). Bosses keep ×3 and ×5. The difficulty table, the Bestiary and the hunt guide say so.

## Rare finds

File `frost/99zzzzzt_rares.js`, module `RARES`. Everything is in its tables: `CH` (chances), `SHARED`, `OWN`. Rolled once per kill by the host, every hunter in the group gets it. Not in the Colosseum, like the map gems. The two spiders and the two gargoyles count half each. They cannot be sold to Brannik.

| | Normal | Heroic | Mythical |
|---|---|---|---|
| Shared | 1 % | 1 % | 5 % |
| Own | 1 % | 3 % | 10 % |

**Shared**

| Material | Who | Bosses |
|---|---|---|
| Predator's Tooth | apex predators, one per map | Swamp Ogre, Hellhound, Great Sand Serpent, Elder Orangutan, Werewolf, Great Red Dragon, Captain Kajmet, The Apex |
| Undying Ember | creatures of fire | Hellhound, Magma Golem, Great Red Dragon, Hell Centipede |
| Crown Splinter | kings and queens | Spider Queen and King, Hive Queen, Vampire Lord, Ice Queen Draminka, Sharknight |
| Living Stone | the old and the stony | Arcane Tortoise, Elder Orangutan, Gargoyle Twins, Magma Golem |
| Black Venom | poisonous beasts | Spider Queen and King, Giant Frog, Dreadstrider, Hell Centipede |
| Grave Silver | the dead and the cursed | Wailing Witch, Vampire Lord, Captain Kajmet, The Grave Horde |

**Own**

| Map | Boss: material |
|---|---|
| Swamp | Swamp Ogre: Swallowed Bell · The Grave Horde: Gravedigger's Key |
| Cave | Spider Queen and King: Wedding Thread · Hellhound: Cinder Collar · Wailing Witch: Bottled Scream |
| Desert | Arcane Tortoise: Oldest Rune · Great Sand Serpent: Hourglass Scale · Dreadstrider: Sleepless Eye |
| Jungle | Giant Frog: Golden Fly · Elder Orangutan: Temple Keystone · Hive Queen: First Honey |
| Transylvania | Werewolf: Silver Bullet · Vampire Lord: Empty Mirror · Gargoyle Twins: Stone Tear |
| Volcano | Great Red Dragon: Last Breath · Magma Golem: Mountain's Pulse · Hell Centipede: Hundredth Leg |
| Frostfjord | Captain Kajmet: Captain's Last Order · Ice Queen Draminka: Frozen Song |
| Ocean Depths | Sharknight: Broken Oath · The Apex: Eye of the Deep |

A thin column of light marks one on the ground, a banner names it with its own line. The Bestiary lists the rare finds of every boss, the bag shows them right after the map gems.

## Prices of the Great Stars

Now **1 point, 5 Diamonds, 500 gold, 1 map gem** (was 10 / 1000 / 2). `STARS.COST` in `frost/99zzzzzs3_stars.js`. `node q/income.js` works the income out from the tables of the game (one trip = every boss and every vein once):

| | Heroic trip | Mythical trip |
|---|---|---|
| Gold | about 350 | about 1000 |
| Diamonds | 2.3 | 5.3 |
| Chance for the gem of one map | 2–4 % | 20–40 % |

The first Great Star needs Paragon 16. On the way there a hunter earns about 1400 gold and 9 Diamonds on Heroic, about 1800 gold and 9 Diamonds on Mythical. So one star costs roughly a third of the gold and half of the Diamonds. The gem stays the rare part: on Mythical a boss comes back after 15–30 s, so staying on one map brings it in about ten boss kills.

## If Paragon gets more levels or stars

1. `PG_MAX_LV` in the core sets the cap, `pgNeed` the experience.
2. New or moved stars: raise `VER` in `99zzzzzs1_tree.js`. Saved points then become free again instead of pointing at the wrong stars. Codes of the planner carry the same letter, so old ones are recognised.
3. Run `q/pgrules.js` (never stronger than the old ranks), `q/starrules.js`, `q/income.js` (are the prices still fair).
4. `node planner/build.js` makes the planner new from the running game, `node planner/test.js` compares both. Publish the page again.
5. More than 50 points reach a fourth Great Star (64 points): check how several of them work together.

## Paragon planner

Folder `planner/`: `template.html` (the page), `build.js` (reads stars, texts, prices and pictures out of the game), `test.js`. The result `planner.html` is one file, in the repository too. Pick a class, tap stars, the order of the points is kept and numbered; the slider shows the build at any Paragon level; bonuses, experience, prices; undo, search, saved builds, a code to share. Works with a mouse and on a phone.

## Dark dialogs

File `frost/99zzzzzu_talk.js`, module `TALK`. The mood is that of Darkest Dungeon (black ink, one light), pictures and words are our own.

- **First meeting** with the Mayor, Grimm, Morwen, the Caravan Master, Varg and Brannik: once per save (`save.met`), then their windows open as before. A narrator line first with the face still dark, then three lines by the person. Space, Enter, E or a click goes on, Escape skips.
- **Everything the Mayor says** is on the same stage: all 35 chapters have new words, rewards and the epilogue too. Targets, places, rewards and buttons are unchanged.
- Portraits: `art/talk/folk.py` draws them (112×120), `pack.py` packs them.

## Santa Wizard

Skin for the Winter Wizard, `sk_wizard_santa`, 1 gold like the others, looks only. File `frost/99zzzzzw_santa.js`. Candy cane for a staff, a sack of presents, idle tricks (belly laugh, the list, tossing a present). His frost bolt is a snowball and his ice block wears a ribbon; all other spells keep their looks.

## Darker tone

File `frost/99zzzzzv_tone.js`, `TONE`: `ink` (middle tones sink, white stays white, so spells keep their glow), `grey` (less colour), `dim`, `edge` (darker corners), `maps` (dark lands get less: Swamp ×0.5, Cave ×0.35 …; night in town too). Texts, damage numbers and the HUD are not touched. A small step on purpose: the user wants to go further together in the next version.

## Tests

- `q/v77rules.js`: dialogs, experience, chances (40 000 rolls), a real drop, Bestiary, bag, prices, tone.
- `q/mpv77.js`: two players: Santa on both screens, a guest in a dialog while the host plays on, rare finds for both, experience of a guest.
- `planner/test.js`: 24 random builds, 336 steps, compared star by star with the game; phone and desktop.
- In `web/test.html` the first meetings are off, `test.html?talk` turns them on.
- Older rules solo and co-op run again.

## Open questions from v74

1. Sea sets are about 10 % ahead of Dragonheart, 20–33 % when fully refined: keep or lower?
2. Take back the free sea pieces handed out in v68?
3. More attacks against distant players for Magma Golem, Arcane Tortoise and Werewolf?

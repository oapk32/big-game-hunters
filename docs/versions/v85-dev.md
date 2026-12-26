# v85 dev · Blood and Ink: comic portraits, prices for starting over, potions and steroids in the Colosseum (Claude, 26 Dec 2026)

**Test version.** On GitHub it is `dev.html`; `index.html` stays v74. NET_V 148: everybody in a co-op group needs this file (steroids are synced). Save key `biggamehunters.openworld-dev.v1`, old saves continue.

## The user's request

1. Change the portraits to the art style of two pictures he sent (noir comic: heavy black ink, flat tones, one hard warm light, cold rim light, smoke).
2. Respec of talents costs 50 gold, respec of Paragon 100 gold.
3. All skins cost 1000 gold.
4. Potions work in the Colosseum.
5. Whoever dies in the Colosseum gets up in the hall on the left. Varg stands there and sells steroids: +15 % damage for 200 gold. Lost on death, otherwise for the whole run. In co-op every hunter loses his own on his own death, even if a teammate survives.

## 1. Portraits

All six: Bramwell Oakes, Grimm, Morwen, the Caravan Master, Varg Ironjaw, Brannik. Same people with the same marks as before (top hat, goggles, straw, blind eye, wolf hood …), new art. The two pictures were a reference for the style only, nobody from them is in the game.

How they are made, folder `art/noir/`:

| File | What |
|---|---|
| `sdf.h`, `folk.h`, `noir.c` | every person is a small 3D sculpture; `noir.c` lights it with one key light and a rim light |
| `ink.py` | turns that into a comic: flat tones, black shadows, hatching, brush lines, a small smoke simulation cut into three tones |
| `cast.py` | colours, smoke and extra brush strokes (scars, wrinkles) for each person |
| `final.py`, `pack.py` | render at 1008×1080, pack as WebP into `frost/99zzzzzt9_noir.js` (about 480 KB together) |

Build: `gcc -O3 -march=native -ffast-math -fopenmp -o noir noir.c -lm`, look at a draft with `python3 cast.py mayor 756 1`, then `python3 final.py mayor && python3 pack.py`. A new face is a new `map` function in `folk.h` plus a line in `cast.py`.

In the game `NOIR[who]` holds the pictures, `TALK.pic(who)` makes the image. It is a bit bigger than before and starts at the left edge of the screen. The old pixel portraits are gone from the game (`art/talk/` still has them).

## 2. Starting over

- **Talents:** "Reset points · 50 gold". The first click asks, the second one pays. Core: `RESPEC`, `talResetUI()`.
- **Paragon:** 100 gold, no matter how many points. That goes for "Take all back" and for a single star (right-click), otherwise the price could be walked around by giving the stars back one by one.
- Points placed since the sky was opened can still be taken back for free, so a wrong click costs nothing. After closing the sky they are fixed.
- Unlocked Great Stars and Eclipses stay unlocked, as before.

## 3. Skins

`SKIN_PRICE = 1000` in `frost/99zzz_skinprice.js`, all 15 skins. Skins that were already bought stay bought.

## 4. Colosseum

- **Potions** work like on every hunt. All texts that said otherwise are changed. There is still no workbench in the Colosseum, so bring them.
- **Varg** (`frost/99zzzzzya_juice.js` = `JUICE`) stands in the Gladiators' Hall as soon as you have died once in this visit. Only the hunter who fell sees him, and he can be talked to while the others are still fighting.
- **Steroids:** `ROID = { dmg: 1.15, price: 200 }`. One line in `damageEnemy`, right beside the White buff, so it counts for hits, spells, poisons, pets and turrets alike. Sign at the buffs.
- **Ends** on death, when the run is won, or when you leave the Colosseum. Bought after a lost run, it goes into the next one. It does not add up.
- **Co-op:** the guest asks the host through the counters (`j`), the host grants it, the guest pays when it arrives. `p.roid` is in `P_KEYS`.

Measured with `q/roiddps.js` (all 21 classes, all talents, 60 s): +16.6 % on average with the usual spread of the simulation; a direct comparison of single hits gives exactly 15 %.

## Tests

New: `q/v85rules.js` (prices, undo, potions, Varg, every way to lose the steroids, portraits), `q/mpv85.js` (two players: guest dies, host dies, everybody dies, next run, home), `q/roiddps.js`. Again: v77, v78, v80-v84 rules, v84gate, pgrules, starrules, gearrules, setrules, owrules, owstory, owcls, trader, inn, varg, v79menu, textaudit, huntok, trkrules, statsame, and co-op mpv77, mpv80-mpv84, mpow, mpowmaps, mpstar.

The Paragon planner did not change (same stars, same rules).

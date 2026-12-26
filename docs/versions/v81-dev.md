# v81 dev · Stormhorn (Claude, 26 Dec 2026)

**Test version.** Built on v80 dev, on GitHub it is `dev.html` (`index.html` stays v74). NET_V 144: everybody in a co-op group needs this file. Same dev save (`biggamehunters.openworld-dev.v1`), the normal save is never written.

From now on the user wants **only the build and pictures**: "You dont have to send me the "hand offs" anymore / neither the patch notes". This project doc and the push to GitHub stay.

## What the user asked for

A "Tauren shaman" skin (three pictures, lightning effects from his folder) with its own wolf, two champion techniques for the Shaman (Wolf, Rift), Paragon locked below level 20, settings and "K" panel brought up to date, legendary recipes harder (at least one more material, two for some), stamina 25 % slower, no jump to the top when selling, no more hand-offs.

## Skin "Stormhorn" (`frost/99zzzzzy2_stormhorn.js`, module `STORMHORN`, id `sk_shaman_bull`, 1 gold)

Tauren belong to Blizzard, so this is our own bull: a shaggy highland bull with a copper coat, a fringe over the eyes, lyre horns with tips of storm glass, a storm-blue tartan (kilt and sash), a bronze shoulder and a great bronze bell on a haft for a hammer. Nothing from the pictures was copied (no wolf-head shoulders, no carved totem log, no braids).

- Body in the normal 28×34 picture (`paintShaman`), horns, arms and shoulder in their own 60×60 buffer (`arms`, drawn by `front`), the maul is one texture turned in 64 steps (`tex`, `maulSprite`).
- Poses from synced fields: carry, drag while running, swing, both arms up for Chain Lightning, wind-up and slam for Rift, stomp for the totem, drink, stun, roll, dead. Idle: snort, ring the bell, flick an ear. Now and then lightning jumps from horn to horn.
- **His wolf** (`paintWolf`): thundercloud fur with glowing cracks, two small glass horns, tartan and bell, own gallop, leap, bite, death. **His totem** (`drawTotem`): a standing stone with two horns.
- `castSpot(p)` in the core says where lightning gathers during a cast; the skin moves it into the bell so his face stays free. `hvCaster` is skipped for the same reason.
- Small portraits get a bigger canvas while he is in the picture, so the horns are not cut.
- Looks only: his stats are the same as without the skin (tested).

## Champion techniques (`frost/99zzzzzy1_shamanchamp.js`, numbers in `SHAMC`)

| | Button | Effect |
|---|---|---|
| **Storm Wolf** `swolf` | E, Wolf Spirit | Every wolf leap calls 3 lightning strikes along its path. Each monster near it is hit once per leap for 25 % of Chain Lightning. |
| **Molten Rift** `mrift` | R, Rift | The Rift stays open for 3 s with lava in it: 50 % of the Rift damage per second (6 burns). Three eruptions at the start, three smaller ones while it burns. |

One champion token each at Varg, one technique per class at a time, as always. Measured with `q/shamandps.js` (real stamina, level 20): Storm Wolf +13–15 % for a hunter who stays a wolf in good gear, +8–10 % for one who changes shape; Molten Rift about +5–7 % if the monster stands in it for all 3 s. Thunderlord is worth about the same in this test (+4–10 %), so the three are close. The dice make single runs differ by ±5 %. Without gear the wolf gains more (+30 %), because his bites are weak then.

Effects from the user's folder, packed by `fx6/pack_st.py` into `99zzzzzy0_stormfx.js`: lightning-strike, thunderclap, lightning-dash, lightning-cast, static-burst, arc-discharge, lava-burst, lava-bubbles. Each strike uses only the first flash of the sheet, so the wolf stays visible.

## The rest

- **Paragon** below level 20: the tab is grey, says "Level 20" and cannot be clicked. `setTalTab('p')` falls back to the talents.
- **Stamina** comes back at 22.5 per second instead of 30 (`STAM_REGEN` in the core). Bonuses multiply it as before.
- **Legendary recipes**, one more rare find each, two for the two strongest: Second Voice + Swallowed Bell; Coat of the Unburied + Silver Bullet; Restless weapon + Hourglass Scale; Starfall Treads + Temple Keystone + Stone Tear; Thing From Below + Captain's Last Order + Oldest Rune. Still 5 diamonds.
- **Lists stay where they are**: the Trader after selling and buying, the skin shop, Varg.
- **"K" panel** (`PANELS` in `frost/99zzzzzy3_panels.js`, replaces `renderSheet`): head line with skin, level, Paragon and eight numbers; talents with the specialization; Paragon with bar, free points, Great Stars, Eclipses and the sum of the small stars; gear with gems, legendary and trinket effects; set count (the legendary counts); abilities with the real numbers and, below level 20, the number of the next level; stats from gear and Paragon; champion technique.
- **Settings**, new: strength of the screen shake, boss introductions on/off (solo), pause when the game loses focus, dialog text speed, buff icons, full screen, dark mood (the look of v77), softer flashes, list of the fixed keys, hunters in the save, reset of all settings.
- **Fixed on the way**: Echo of the host and in solo now repeats the champion version of an ability, as it already did for guests (Thousand Cuts included). A Czech word was left in the numbers of the Shaman.

## Tests

New: `q/v81rules.js` (24 rules), `q/mpv81.js` (a guest Shaman with everything, 13 rules), `q/shamandps.js`, `q/sbsheet.js` (all poses), `q/v81film.js` and `q/v81gif.js`. `CHAMP=1 node q/echotest.js` runs Echo with every champion technique. Older rules run again solo and co-op.

## Open

1. Giant gives no damage. Is that right?
2. From v78: three Great Stars still fit into 50 points (48).
3. From v77 and v74: Kajmet or Draminka as the apex predator of Frostfjord? Sea sets about 10 % ahead of Dragonheart, keep? Take back the free sea pieces? More attacks against distant players for Magma Golem, Arcane Tortoise and Werewolf?

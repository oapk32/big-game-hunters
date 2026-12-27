# v86 dev · Judgement: light instead of the thrown hammer, new difficulty numbers, softer Paragon, and the game as a Windows app (Claude, 27 Dec 2026)

**Test version.** On GitHub it is `dev.html`; `index.html` stays v74. NET_V 149: everybody in a co-op group needs this version. Save key `biggamehunters.openworld-dev.v1`, old saves continue.

## The user's request

1. Paladin: the third hit of the combo no longer throws the hammer, it is an attack of light in the spirit of Judgement from WoW. The dragon skin gets the same.
2. A table of difficulty numbers. Small monsters give ×1 experience everywhere, zombies scale like bosses.
3. Paragon levels get too expensive; soften the curve, but no massive change.
4. Then make the game its own app.

## 1. Judgement

Third hit: the Paladin raises his hammer (Dragon Knight: his sword), a small golden seal opens over the target, a hammer of light falls out of it on the part that was hit, the ground answers with a ring and eight short rays. 0.62 s together, the hit lands after 0.15 s. Kept small on purpose, Justice (Q) stays the big one. Own design, nothing taken from WoW.

**Not a buff.** `judgeStrike()` walks the same line the thrown hammer flew (same start, reach `320 × throwLife`, walls stop it) and calls `damageEnemy` with the same damage, type and part bonus. `q/verdictdps.js` compares v85 and v86 shot by shot: 44 of 44 the same (10 distances and the head, without talents, with the talent on rank 1, rank 2 with Judgement, and with Divine Wings).

What is different by nature: the hit is there after 0.15 s at any distance, the hammer needed up to 0.38 s. If the target dies in between, the light falls on nobody.

- Talent `toss` (id stays, points stay): new name **Verdict**, same numbers: Judgement deals 30 / 60 % more and reaches farther, rank 2 strikes every enemy in its line.
- Synced picture: `world.fx` kind `verdict` (x, y = ground under the part, h = height of the seal). Drawn by `drawVerdictFx`, light at night in the glow list, sound `Sfx.verdict`.
- `p.hammerOut` (already synced) is now the time the weapon is raised.
- The code of the flying hammer (`phammer`) is still there but nothing makes one any more.

## 2. Difficulty

| | Normal | Heroic | Mythical |
|---|---|---|---|
| HP | ×1 | ×2.5 | ×3.5 |
| Body part HP | ×1 | ×2.5 | ×3.5 |
| Damage | ×1 | ×2.5 | ×3 |
| Movement and animation speed | ×1 | ×1.2 | ×1.4 (was 1.5) |
| Attack cooldown recovery | ×1 | ×1.5 (was 1.55) | ×1.7 (was 1.85) |
| Experience, bosses and zombies | ×1 | ×3 | ×5 |
| Experience, small monsters | ×1 | ×1 (was 0.3) | ×1 (was 0.5) |

One place: `DIFF` in the core. Tooltips, Bestiary, guide and the table in the game read it. A monster chooses its experience row with `MOB_DEF[k].xpRow`; the four zombies have `'xp'`, everything else uses `mobXp`. A shambler gives 1.5 / 4.5 / 7.5, before 1.5 / 0.45 / 0.75, so the Grave Horde on Heroic and Mythical gives ten times the zombie experience of v85. Measured on real bosses of all maps (`q/diffrules.js`, `q/diffrules2.js`).

## 3. Paragon

`pgNeed(L) = 2500 + 300 × L` (was `2500 + 500 × L`).

| Level | v85 | v86 |
|---|---|---|
| 1 | 2 500 | 2 500 |
| 10 | 7 000 | 5 200 |
| 25 | 14 500 | 9 700 |
| 50 | 27 000 | 17 200 |
| all 50 | 737 500 | 492 500 |

It never doubled, it grew by 500 per level: the last level cost 11 times the first, now 7 times. Levels a hunter already has stay as they are, only the next ones are cheaper. The planner is rebuilt with the new prices.

## 4. The app

Folder `app/`. Electron, Windows 10/11, 64 bit. The installer needs no administrator, makes a shortcut on the desktop and in the Start menu and can be uninstalled in Windows settings (the save stays).

- **Always the newest version.** At the start it looks at `build.json` on GitHub. If there is a newer `dev.html` it downloads it, checks its SHA-256 and plays it. No internet, no answer within 5 s, a cut or damaged download: it plays the version it has. Never goes back to an older one. So a new game version needs **no new installer**, only the usual push.
- **Same page as in the browser**, on its own address `app://game/`, so saves survive updates. The page is sandboxed: it may only quit, switch full screen and skip an update.
- Main menu: a fifth line **Quit game** (only in the app). F11, Alt+Enter and Settings switch full screen; Esc stays the pause key. The window remembers its size and place.
- A host who minimises the app does not stop the game for the others: a minimised window draws one or two pictures a second and the game steps with the pictures, so `frost/99zzzzzyb_app.js` runs the steps from a clock until the pictures are back. In a browser a hidden tab of the host still stops everybody, as before.
- **Saves:** the app cannot see the save of a browser. Move it once: browser → Settings → Export save, app → Settings → Import save. The app keeps its data in `%APPDATA%\Big Game Hunters`.
- **Not signed.** Windows may show "Windows protected your PC": More info → Run anyway. A signing certificate costs money every year.

### For whoever adds a version

After replacing `dev.html`: `node app/build.js --info build.json` and commit `build.json` together with `dev.html`. Without it the app stays on the old version. The title must be `Big Game Hunters · vNN …`, the number comes from there.

A new installer is needed only when something in `app/` changes: `npm i electron@45.8.2 @electron/packager@20.3.1` in some folder, `apt install nsis`, then `MODS=<that folder> node app/build.js <out>`.

Tests (`PLAYWRIGHT=<path of playwright>`): `app/test/app.js` (start, updates, damaged files, full screen, quit), `app/test/coop.js` (app hosts, browser joins, host minimises).

**What was tested where.** The app code ran under Linux with the same Electron version. The Windows installer was run in Wine: it installs, makes the shortcuts and uninstalls without touching the save. The window of the program could not be seen in Wine 9: any Electron program, even an empty one, ends there when it opens its first window (endless loop around Wine's unfinished `UISettings`). **So nobody has seen it on a real Windows yet**; the first start on the user's PC is that test.

## Added without being asked

The renamed talent (Hammer Toss → Verdict, there is no hammer to toss any more), the line Quit game, the automatic update, the app icon (a horned skull in a red sight, `app/icon.py`).

# Big Game Hunters

Pixel-art co-op monster hunting game. The whole game is one file: **`index.html`**.

## Play
Open `index.html` in a browser. For co-op, every player needs the same version (it is in the browser tab title).

## Test version
`dev.html` is a test version of the next big change (v145: experience with every swing of the pickaxe, bars that fill above your hunter, a reaper; v144: nine flowing cosmetics and a fitting room; v143: Ghost Army for the Necromancer; v140: The Last Machine turns both ways and can run over you, bullets from the sky in Mechland, sets a little weaker than legendaries; v137: the leaderboard is back, with a Paragon page; v136: a weaker Black Sun, one robot set for all hunters, a crash fixed; v135: robot armor, extra mouse buttons, less life steal; v134: The Last Machine, a new Mythical boss; v133: a victory screen for the Colosseum; v132: Mechland, a new land, and a new main menu; v131: a new Transylvania with the Vampire Castle; v130: the bosses drawn anew, a calmer Frostfjord and Ocean; v128: a new Desert and Volcano; v127: Ascension for the Elementalist; v126: two new skins, Earthshaper and Ninja, and a calmer Ocean; v123: the Winter Wizard's Blizzard, Tower damage text, an easier Colosseum with fewer drops; v122: Paragon up to level 100 with hundreds of new stars; v121: Ice Queen and Kajmet are fairer for melee, results in the middle of the screen; v120: a new cave and a new swamp, real light, slides on how to play every hunter, easier shots at small body parts, smarter skeletons; before that: stronger early Mythical bosses, no more chain stuns, a new workbench, a results panel with awards, two champion techniques for the Fighter, a real shockwave for the Barbarian, trips without a pause, a leaderboard in the main menu with renown, bosses, gold and champion tokens, a map that repairs itself after a graphics crash, Captain Kajmet's big frontal slash, the honey of the Hive Queen, temple pillars that stay standing, a serpent that coils around you, a golem that falls apart and one big web of the spiders, talismans with 60 different stats, four styles for the damage numbers, two new champion techniques for the Paladin and the Pyromaniac, a real jungle with see-through trees, three new champion techniques for the Alchemist and the Bard, one orb for the Winter Wizard's mana, monsters that find their way home, a repaired Grave Horde, smoother co-op, dodges and attacks that answer at once for everybody, the Paladin's Judgement, new difficulty numbers, cheaper Paragon levels, the game as a Windows app, comic portraits for everybody in town, potions and Varg's special sauce in the Colosseum, a crooked town under siege, the Colosseum through Varg Ironjaw, shorter ways to the outer Paragon stars, connected maps, the new workbench, the Paragon star map with its outer ring, rare finds, legendary gear, dark dialogs, the Stormhorn skin and two new champion techniques for the Shaman, living health orbs with an experience bar, natural shores, a task for every monster). It keeps its own save: the first start copies your normal one and never changes it. For co-op, everybody opens `dev.html`.

## The Windows app
`app/` turns the test version into its own app: own window, full screen, **Quit game**, and at every start it takes the newest `dev.html` from here by itself. How to build the installer: `docs/versions/v86-dev.md`. Progress from the browser moves with Settings → **Export save** and, in the app, **Import save**.

## Paragon planner
`planner.html` plans builds for the Paragon star map of the test version. Open it in a browser; builds can be saved and shared as a code.

## Get the newest version
GitHub Desktop: pick `big-game-hunters`, then **Fetch origin**, then **Pull origin**. Reload the game tab.

## Go back to an older version
Every version is one commit, and its title starts with the version number (`v21` to now). In GitHub Desktop: **History**, right-click the version, **Checkout commit**. To return, switch back to the `main` branch.

## Rules for whoever adds a version (Claude, Codex, people)
1. Pull first and build on the newest `index.html`.
2. One version = one commit on `main`. Message: `vNN: short title`.
3. Replace `index.html`; do not add `big-game-hunters-vNN.html` copies. Git keeps the old ones.
4. Put the change notes in `docs/versions/vNN.md`.
5. Raise `NET_V` when the multiplayer data changes. After every new `dev.html` run `node app/build.js --info build.json` and commit both, otherwise the app keeps the old version.
6. This repository is public: no passwords, keys or raw asset packs.

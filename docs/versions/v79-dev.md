# v79 dev · Dragon Dusk (Claude, 25 Dec 2026)

**Test version.** Built on v78 dev, on GitHub it is `dev.html` (`index.html` stays v74). NET_V is still 142: v78 and v79 can play together. Only the main menu changed.

## What the user asked for

- The dragon in the background of the main menu was walking in the air. He has to fly.
- The animations in the main menu were clunky.
- He does not like the Eclipses of v78, only **The Red Eye**. He wants a list of 20 effects to choose from. The five others stay in the game until he has chosen, then they get replaced.

## Why the menu was clunky

1. The whole picture was one canvas in art pixels (5 screen pixels each on his screen), so slow things jumped by 5 pixels at a time.
2. The dragon was the standing picture from the Bestiary, pushed across the sky.
3. For every new angle the pointing hand was painted again point by point.
4. Pages never rolled up: the copy of the old page was taken after it was already hidden.

## Now

File `art/menu/scene.js`, put into `web/index.html` by `python3 art/menu/put.py` (between `/*MENU_SCENE*/` and `/*MENU_SCENE_END*/`). Not a frost module, because the menu is in the core before the block.

- Every plane (sky, clouds, mountains, hill with the town, two woods, foreground) is its own small canvas. The browser moves it by single screen pixels. The mouse moves the planes softly.
- **Dragon:** the painter of the real boss in his flying pose, turned into dusk colours with an edge of sunlight (`dusk()`). A few beats, then he glides and sinks, then beats again. A stroke down lifts him. In turn a near one and a small far one, from both sides.
- **Walkers:** Swamp Ogre, Werewolf, Elder Orangutan and Hellhound cross behind the hill one after another and stop now and then. Legs and way belong together (the gait of the game). A pack of four wolves runs over the ridge.
- Town with lit windows and smoke, mist, fireflies, sparks, a shooting star now and then.
- **Hands:** the arm comes towards the eye, the fist holds the end of the rod and covers no button. The pointing hand moves on a spring. Pages roll up and down with one pair of hands.
- Costs about 2–3 ms of script per picture without a graphics card, building the scene about 0.1 s. "Low" effects paint the monsters less often.

## 20 ideas for the Eclipses (user chooses five, The Red Eye keeps its place)

Looked at: keystones of Path of Exile 1 and 2 (1.0 too), League of Legends runes and Arena augments, World of Warcraft corruption effects. Own ideas, nothing copied. This time without nasty downsides.

1. **Broken Constellation:** three stars light up on the boss. Hit them in order and lightning runs through all three.
2. **Shatter:** every fifth hit lands on all body parts at once.
3. **Trophy Taker:** break a body part and its power is yours for the rest of the hunt (arm = damage, leg = speed, head = crit …).
4. **The Opening:** when the boss winds up a big attack, one spot flashes. Hit it in time: the attack breaks and he staggers.
5. **The Bounty:** every 30 s a small task ("break the left arm", "no hit for 10 s"). Each one done makes you stronger for this hunt.
6. **Black Sun:** a black sun above the boss swallows part of your damage for 8 s, then it falls on him.
7. **Falling Stars:** hits call down stars. Every star on the same monster makes the next one stronger.
8. **Dragon Breath:** your damage fills a bar. Full: your next attack breathes fire through everything in front of you.
9. **Thing From Below:** your abilities make tentacles grow next to the boss, they whip him.
10. **Echo:** every third ability is cast a second time by itself.
11. **Quick Hands:** every basic attack shortens all cooldowns a little.
12. **Once More:** once a minute your R is ready again at once.
13. **Fate's Dice:** every ability rolls a die: double, free, healing or giant.
14. **Three Elements:** hits change between fire, frost and lightning. All three on one monster: explosion.
15. **Meteor Leap:** the roll becomes a leap over the attack, the landing is a shock wave.
16. **Burning Trail:** the roll leaves a line of fire that explodes after a second.
17. **Afterimage:** dodge through an attack and your shadow stays. The boss attacks the shadow for 3 s.
18. **Second Life:** once per hunt a deadly hit burns you to embers instead. You rise with half your health.
19. **Giant:** you are 30 % bigger, with more health and a longer reach, a bit slower.
20. **Boss Soul:** the last boss you killed fights for you. Your R also calls his ghost for his biggest attack.

Suggested set next to The Red Eye: 3, 6, 10, 15, 20 (five different ways to play, all with something to see).

## Tests

`q/v79menu.js`: wing beats, gliding, single pixels, gait, one pair of hands while rolling, no button under the hands, five screen sizes, all pages fit. `q/menushot.js`, `q/menufilm.js`, `q/menuroll.js`, `q/menugif.js` make pictures and films. Solo and co-op tests that start from the menu run again.

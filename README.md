# Robo Rally

Robo Rally game created on Claude.

A four-player force-field ball game for the browser. Slide your force field, smash balls back with good timing, and get them into your rivals' goals.

**Play:** https://kchainz.github.io/Robo-Rally/

- **Same screen:** up to 4 players on one keyboard or with controllers, with computer players in the empty seats.
- **TV + phones:** open the game on a TV or laptop, and everyone's phone becomes a controller.
- **Online:** one person hosts, and friends join with the 4-letter code or the QR code. Online play connects browsers directly with [PeerJS](https://peerjs.com) (MIT License), which is bundled into the game.

## How the code is laid out

People play `index.html`, with its songs in `audio/`. **Don't edit `index.html` by hand:** it is put together from the files in `src/`.

| To change | Look in |
| --- | --- |
| Speeds, sizes, odds, volumes | `src/rules/numbers.js` |
| How a match works: hits, goals, power-ups, computer players | `src/rules/` |
| An arena | `src/arenas/` for how it looks, `src/rules/arenas.js` and `src/rules/airport-luggage.js` for what it does |
| The robots: bodies, moods, voices, celebrations | `src/robots/` |
| Cameras | `src/cameras/` |
| Sounds and music | `src/sound/` for the code, `src/sounds/` for the recordings |
| Power-up looks, sparks, explosions | `src/effects/` |
| Menus | `src/menus/`, with their text and buttons in `src/page.html` and their looks in `src/styles/` |
| Online play and phones as controllers | `src/online/` |
| Keyboard, controllers, touch | `src/controls/` |
| The version number | `src/online/connect.js` |

`src/rules.js` and `src/game.js` list the files in the order they are joined. All the files in each list share one space, so they can use each other's names and no name can be used twice. Order matters: a value has to be set in a file before the one that uses it as the page loads. Everything between `function makeGfx(){` and its closing bracket in `src/game.js` is the 3D picture, and only files in that part can use its names.

## Making a new version

1. Change the files in `src/`, and raise the version number.
2. `python3 tools/build.py` writes `index.html`.
3. `node tools/check.js` plays matches on every arena, connects an online match and tries a phone with a TV match. It needs `cd tools && npm install` once, and Playwright with Chromium.
4. `python3 tools/build.py --test OUT.html` writes the test version, which adds the tuning panel from `tools/tune-panel.js`.

Anything merged into `main` goes to the live game, so new versions are played in the test version first.

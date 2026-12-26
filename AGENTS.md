# Corgi Hop

A standalone offline browser game. Run `npm run check` with Node 24 or newer before opening a pull request. This checks types, runs the physics and level tests, and builds `dist/Corgi Hop.html`.

## Code map

- `index.html`, `build.mjs` and `src/game.ts` handle the single-file package, input, menus and fixed-step clock.
- `src/play/` contains the six routes, world rules, double jumps, timed flight, collectible identities and browser saves. `trail.ts` defines the Treat Trail upgrades and counts saved biscuits across levels. `run.ts` applies the upgrades during play. Keep route and collectible IDs stable across cosmetic changes.
- `src/art/` draws the corgi and scenery with scalable curves, highlights and shadows. `powers.ts` draws upgrade badges and effects. `paint.ts` provides shared drawing operations and `layer.ts` caches repeating scenery at the current display resolution. The corgi's animated ears, legs and temporary wings do not affect the 24 by 24 collision box.
- `src/scenes/` draws the title, map, wardrobe, menus and in-game view. `trail.ts` shows all eight upgrades and `stage.ts` shows the next reward and unlock notices.
- The title and pause menus include a two-step Restart Everything flow. Keep its confirmation separate from the first button so a stray click cannot clear a save.
- `src/sound.ts` shares a Web Audio context between effects and the level soundtrack. `src/music.ts` loops and resumes Biscuit Bounce. The MP3 and toy squeak are bundled from `assets/`.
- `.github/workflows/pages.yml` builds the single-file game and deploys it to GitHub Pages after changes land on `main`.
- `tests/` checks music playback, mechanics, route reachability, progress, Treat Trail upgrades, the flight countdown and the visibility of the corgi after a fall. `npm run cover` regenerates the project illustration with the same art as the game.

Keep the game self-contained so opening it from a local file works without a server.

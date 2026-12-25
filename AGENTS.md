# Corgi Hop

A standalone offline browser game. Run `npm run check` with Node 24 or newer before opening a pull request. This checks types, runs the physics and level tests, and builds `dist/Corgi Hop.html`.

## Code map

- `index.html`, `build.mjs` and `src/game.ts` handle the single-file package, input, menus and fixed-step clock.
- `src/play/` contains the six routes, world rules, physics, collectible identities and browser saves. Keep route and collectible IDs stable across cosmetic changes.
- `src/art/` draws the corgi and scenery with scalable curves, highlights and shadows. `paint.ts` provides shared drawing operations and `layer.ts` caches repeating scenery at the current display resolution. The corgi's animated ears and legs do not affect the 24 by 24 collision box.
- `src/scenes/` draws the title, map, wardrobe, menus and in-game view.
- `src/sound.ts` plays effects and the bundled squeak from `assets/`.
- `tests/` checks mechanics, route reachability, progress and the visibility of the corgi after a fall. `npm run cover` regenerates the project illustration with the same art as the game.

Keep the game self-contained so opening it from a local file works without a server.

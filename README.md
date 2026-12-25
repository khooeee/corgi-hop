# Corgi Hop

![A golden corgi jumping in a garden with a cupcake and a tennis ball](assets/cover.png)

Run to the golden doghouse in six illustrated neighborhoods. Follow biscuit trails over gaps, explore high routes for crown cupcakes and look for five lost toys in each level. Only the corgi's square body counts for collisions.

Open **Corgi Hop.html** in a modern browser. The game runs offline. From a source checkout, use Node 24 or newer, run `npm ci` and then `npm run build`. The file appears in `dist/`.

## Controls

| Action | Keyboard |
| --- | --- |
| Run | A and D or left and right |
| Jump | Space or up, hold to jump higher |
| Dig at sparkling soil | S or down |
| Double jump | Jump again with a tennis ball active |
| Dash with a tennis ball | Shift |
| Pause or resume | Escape |
| Restart level | R |
| Toggle sound | M |
| Choose in menus | Arrows and Enter or click |

Touch controls appear on touch devices. Play in landscape for a larger view.

## Finding everything

Each level has three checkpoints and unlimited retries. Open **Levels** to pick any stop. Walking into a tennis ball gives nine seconds of double jumps and dashes. Balls come back after five seconds. Cupcakes unlock the bandana, flower, top hat and crown at 2, 6, 12 and 18 cupcakes.

Your checkpoints, collections and outfit stay in this browser when local storage is available. Use the same file path and browser for the best chance of retaining progress. Replay or restart to go back for missed items. Previously collected items stay collected.

## Development

Run `npm run check` for TypeScript, unit tests and the offline build. Run `npm run cover` to redraw the cover art with the same high-resolution drawing code used in the game. No runtime dependencies or network requests are required.

The game embeds the Fredoka typeface and its SIL Open Font License. The tennis ball uses a short toy squeak generated with Sound, trimmed and converted to mono. The other effects use Web Audio.

# Corgi Hop

![A golden corgi jumping in a garden with a cupcake and a tennis ball](assets/cover.png)

Run to the golden doghouse in six illustrated neighborhoods. Follow biscuit trails over gaps, explore high routes for crown cupcakes and look for five lost toys in each level. Only the corgi's square body counts for collisions.

Open **Corgi Hop.html** in a modern browser. The game runs offline. From a source checkout, use Node 24 or newer, run `npm ci` and then `npm run build`. The file appears in `dist/`.

The game is also published from `main` at `https://khooeee.github.io/corgi-hop/` when GitHub Pages finishes its deployment.

## Controls

| Action | Keyboard |
| --- | --- |
| Run | A and D or left and right |
| Jump | Space, W or up, hold to jump higher |
| Dig at sparkling soil | S or down |
| Double jump | Press jump a second time in midair, once per leap |
| Open or close Treat Trail | U or click the biscuit meter |
| Bolt after 12 biscuits | X to dash in the direction you face |
| Fly with a tennis ball | Up, down and right arrows or W, S and D. Release to hover. |
| Pause or resume | Escape |
| Restart level | R |
| Toggle music | B or the music notes |
| Mute or unmute all sound | M or the speaker |
| Restart everything | Click **Restart Everything**, then confirm a second time |
| Choose in menus | Arrows and Enter or click |

Touch controls appear on touch devices. Play in landscape for a larger view.

## Music

**Biscuit Bounce** is a 96-second instrumental loop with marimba, clarinet, plucked strings and light drums. It starts when you play a level, pauses when you leave the action and picks up where it left off. Tap the notes in the top right to keep just the game effects. Your music preference is saved alongside your progress.

## Treat Trail

Biscuits across all six levels count toward permanent upgrades. The biscuit meter shows your total and the next reward. Open **Treat Trail** from the title screen, the pause menu or the meter to see every upgrade. On a touch screen, tap **Bolt** to dash once it unlocks.

| Biscuits | Upgrade | What you get |
| ---: | --- | --- |
| 5 | Double Jump+ | Press jump a third time before landing. The first two jumps are always available. |
| 12 | Bolt | Dash on the ground or in the air. Watch the timer to see when you can dash again. |
| 25 | XXXXXXXtra Cute | Bigger sparkly eyes, pink cheeks and floating hearts with any outfit. |
| 50 | Treat Magnet | Nearby biscuits fly straight to you. |
| 100 | Bubble Guard | Block one hit from a hazard. Each checkpoint or retry restores the bubble. Watch out for pits! |
| 200 | Super Sniffer | A pointer guides you to nearby toys and cupcakes. Dig for buried toys. |
| 350 | Cloud Paws | Hold the third jump to float down. Release to drop normally. |
| 600 | Rainbow Rush | Leave a rainbow trail and recharge Bolt twice as fast. |

## Finding everything

Each level has three checkpoints and unlimited retries. Open **Levels** to pick any stop. Jump to the tennis ball above the opening lawn to try flying. The corgi grows wings for five seconds. Watch the countdown and steer over a landing spot before the wings disappear. Each ball returns after five seconds once you move clear of it. Cupcakes unlock the bandana, flower, top hat and crown at 2, 6, 12 and 18 cupcakes.

Your checkpoints, collections and outfit stay in this browser when local storage is available. Use the same file path and browser for the best chance of retaining progress. Replay or restart to go back for missed items. Previously collected items stay collected.

**Restart Everything** clears all six levels, biscuit collections, Treat Trail upgrades, outfits and music preferences. The game asks for a second confirmation before it saves the reset.

## Development

Run `npm run check` for TypeScript, unit tests and the offline build. Run `npm run cover` to redraw the cover art with the same high-resolution drawing code used in the game. No runtime dependencies or network requests are required.

The game embeds the Fredoka typeface and its SIL Open Font License. Biscuit Bounce was generated with Sound, trimmed to 48 bars and leveled for playback. The tennis ball uses a short toy squeak generated with Sound, trimmed and converted to mono. The other effects use Web Audio.

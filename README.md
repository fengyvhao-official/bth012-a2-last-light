# Last Light

[Play Last Light on GitHub Pages](https://fengyvhao-official.github.io/bth012-a2-last-light/)

The keeper on Gull Rock has three hearts. Pick up a lens and oil in either order and use them at the lighthouse in the northeast.

I checked and supplied the BTH012 starter, `bth012-a2.zip`. Codex designed, implemented and tested the game.

## Run and test

Use Node 24 from this directory. The course template lists Vitest, ESLint and their supporting tools. This project adds no dependencies. Vite is provided by the template's Vitest installation.

```sh
npm install
npm test
npm run lint
npm start
```

Open the local URL printed by Vite. The public game needs only a static web server. Opening `index.html` as a local file may block ES module imports.

## Controls

| Input | Effect |
| --- | --- |
| Start crossing or Play again | Start a new session with all items in place |
| Arrow keys or W A S D | Step one square, avoiding open sea |
| E | Pick up the item on the current square |
| U | At the beacon, use both parts. Elsewhere, spend a tonic to restore one missing heart |
| Space | Wait one turn without triggering a hazard again |
| Fullscreen | Switch display mode while keeping the current game |

The on-screen controls support taps and clicks. A crab costs one heart on entry. A sandy shoal is safe at low tide. A shoal with a wave costs two hearts. The forecast describes the move you are about to make. It changes after every three accepted moves or waits. Invalid moves and inventory commands take no time.

## Check a crossing

From a fresh start, enter each group in order. The only wait below is one press of the space bar.

1. `W W W D E` picks up the lens on turn four.
2. `S Space D D S S D D D E` waits for low tide, crosses the first shoal and picks up oil on turn thirteen.
3. `A W W D D W W` reaches the beacon on turn twenty with two hearts.
4. `U` lights the beacon. Use Play again and try `D D A D A D` to see the other ending.

A longer route in `test/Game.test.js` starts by collecting the tonic, then collects oil before the lens. It can finish with three hearts.

## Code map

- `src/main.js` connects a new Game to the browser. `src/controls.js` maps input to commands. `src/view.js` renders the current state.
- `src/Game.js` contains the state transitions and the tide generator. `src/World.js` builds fresh locations from the chart and exposes an iterator.
- `src/Location.js` handles entry and pickup. `src/Player.js` tracks health and inventory. `src/Item.js` stores item actions. `src/Hazard.js` applies conditional damage.
- `index.html` defines the screens. `styles.css` provides all layout and motion. The opening illustration in `assets/gull-rock.png` was made with the built-in image generation tool. The remaining original SVG sprites, terrain and lettering use pixel shapes.
- `test/` contains a Vitest suite for each class plus browser tests. `test/browser.js` supplies small DOM doubles. It does not replace browser checks for rendering and interaction.

## GitHub Pages

The [Pages workflow](.github/workflows/static.yml) deploys the static game from `main`. Only `index.html`, `styles.css`, `assets` and `src` go into the site. The [deployment history](https://github.com/fengyvhao-official/bth012-a2-last-light/actions/workflows/static.yml) identifies the revision used for each deployment.

Workflow adapted from [GitHub's static site starter](https://github.com/actions/starter-workflows/blob/main/pages/static.yml) and [Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

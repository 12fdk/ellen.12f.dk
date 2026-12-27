# ellen.12f.dk

Landing page for [Ellen](https://apps.apple.com/app/id6760114432), the peg solitaire game for iPhone.
Visitors can play a real board in the first screen. Astro, plain CSS, GitHub Pages.

```sh
npm install
npm run dev      # http://localhost:4321
npm test         # rules, solutions, daily puzzle, languages
npm run build    # writes dist/
```

| Where | What |
|---|---|
| `design.md` | Colours, type, motion and the rules for the page. Read it before you change how the page looks |
| `src/game/` | Rules, daily puzzle, best results, hole positions. Pure functions with tests |
| `src/client/` | The playable board, the scroll solve and the daily preview |
| `src/i18n/` | One file per language. `en.ts` sets the keys, the others must have the same |
| `src/config.ts` | App Store link and Umami id |
| `tools/render/` | Path tracer that makes the wood pictures (Rust) |
| `tools/pictures.py` | Turns renders and App Store screens into the files in `public/img` |
| `tools/solver/` | Finds the best possible result for each board (Rust) |

**The daily puzzle must stay the same as in the app.** `src/game/daily.ts` copies `DailyChallenge.swift`.
If the app changes how it makes the puzzle, change it here too and make a new `tests/daily.json`.

Tasks are in the GitHub issues. #21 has the plan.

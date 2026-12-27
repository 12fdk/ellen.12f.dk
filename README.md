# ellen.12f.dk

Landing page for [Ellen](https://apps.apple.com/app/id6760114432), the peg solitaire game for iPhone.
Visitors can play a real board in the first screen. 36 languages, each with a front page and 11 guides. Astro, plain CSS, GitHub Pages.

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
| `src/i18n/pages/` | The guides, one file per language |
| `src/i18n/slugs.ts` | Addresses of the guides. **Never change one that is live** |
| `src/components/Guide.astro` | The page for all guides |
| `src/game/facts.ts` | Numbers in the guides that the tests count again |
| `src/config.ts` | App Store link, Umami id, languages of the app, and `updated` |
| `tools/render/` | Path tracer that makes the wood pictures (Rust) |
| `tools/pictures.py` | Turns renders and App Store screens into the files in `public/img` |
| `tools/solver/` | Finds the best possible result for each board (Rust) |

**The daily puzzle must stay the same as in the app.** `src/game/daily.ts` copies `DailyChallenge.swift`.
If the app changes how it makes the puzzle, change it here too and make a new `tests/daily.json`.

## Languages and guides

The app has five languages (`appLanguages`). The other pages say so and show the English app screens.

- **Change a text:** change `en.ts`, then the same key in every language. `npm test` finds missing keys, wrong numbers and lost placeholders. Then set `updated` in `src/config.ts`: the sitemap and the pages show that date.
- **Add a language:** add it to `LANGS` and `TERMS` in `tools/translate.mjs`, run `node tools/translate.mjs <code>`, and **have the draft edited** by somebody who knows the language: the local model turns meanings around. Then `node tools/check-language.mjs <code>`, add it to `src/i18n/index.ts`, add its words to `slugs.ts`, its Apple badge to `public/img`, and run `node tools/share-images.mjs` after a build.
- **Share pictures** need the Noto fonts for languages that Gabarito has no letters for.

## Umami events

Every event also has `lang`. The tracker runs only on `ellen.12f.dk`, not on localhost.

| Event | When | Data |
|---|---|---|
| `app-store-click` | A link to the App Store | `place`: header, hero, result, free, end |
| `game-start` | First jump in a game | `board`, `daily` |
| `game-end` | No jumps left | `board`, `left`, `best` (true = best possible), `daily`, `hints` used |
| `play-again` | Play again after a game | `board`, `daily` |
| `hint` | A hint was shown | `board`, `daily`, `marbles` left |
| `board-pick` | Another board, or today's | `board`, `daily` |
| `section-view` | A section was reached, once per visit to the page | `section` |
| `question-open` | A question was opened | `question`: number from the top |
| `solution-step` | First step in the solution on a guide | `board` |
| `language-change` | Another language was chosen | `to` |

Taps on Safari's own App Store banner can't be measured.

Tasks are in the GitHub issues. #21 has the plan.

import { codes, guides, languages, pathFor } from '../i18n';
import { GUIDES } from '../i18n/slugs';
import { appUrl, site, updated } from '../config';
import { SHAPES, board, count, startCells } from '../game/rules';
import { BEST, solution } from '../game/solutions';
import { TRIANGLE_STARTS } from '../game/facts';

const en = languages.en, g = guides.en;
export const GET = () => new Response(`# Ellen: Marble Peg Solitaire

> ${en.meta.description}

- App Store: ${appUrl}
- Price: free, no ads, no in-app purchases
- Needs: iPhone with iOS 17 or later
- Languages in the app: English, German, Spanish, French, Dutch
- Made by: 12F, Denmark, https://www.12f.dk/
- Updated: ${updated}

## Guides

${GUIDES.map((x) => `- [${g[x].h1}](${site}${pathFor('en', x)}): ${g[x].description}`).join('\n')}

## Boards and the fewest marbles you can end with

Checked with a solver, from the starting holes used in Ellen: the top hole on the triangle, the middle hole on the others.

| Board | Holes | Marbles at the start | Jumps in a perfect game | Fewest marbles left |
|---|---|---|---|---|
${SHAPES.map((s) => `| ${en.shapes[s]} | ${board(s).holes.length} | ${count(startCells(s))} | ${solution(s).length} | ${BEST[s]} |`).join('\n')}

## Triangle with 15 holes: every possible game, counted

| Empty hole at the start | Possible games | End with one marble |
|---|---|---|
${TRIANGLE_STARTS.map((x) => `| ${g.triangle.table[x.start]} | ${x.games} | ${x.wins} |`).join('\n')}

## Why some boards can never end with one marble

${g.impossible.sections[0].text.join(' ')}

## Questions

${en.faq.items.map(({ q, a }) => `### ${q}\n${a}`).join('\n\n')}

## This site in other languages

${codes.map((c) => `- [${languages[c].name}](${site}${pathFor(c)})`).join('\n')}
`);

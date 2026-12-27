import en from '../i18n/en';
import { SHAPES, board } from '../game/rules';
import { BEST } from '../game/solutions';

export const GET = () => new Response(`# Ellen: Marble Peg Solitaire

> ${en.meta.description}

- App Store: https://apps.apple.com/app/id6760114432
- Price: free, no ads, no in-app purchases
- Needs: iPhone with iOS 17 or later
- Languages: English, German, Spanish, French, Dutch
- Made by: 12F, Denmark, https://www.12f.dk

## Boards and the fewest marbles you can end with

Checked with a solver, from the starting holes used in Ellen.

${SHAPES.map((s) => `- ${en.shapes[s]}: ${board(s).holes.length} holes, best possible result ${BEST[s]}`).join('\n')}

## Questions

${en.faq.items.map(({ q, a }) => `### ${q}\n${a}`).join('\n\n')}
`);

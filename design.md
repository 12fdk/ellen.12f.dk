# Design

The page sells one thing: the feeling of a real wooden board, and the wish to leave one marble.
The colours and the wood come from the game (`WoodStyle.swift` and `design.md` in the app repo).

## Colour
| Token | Value | Use |
|---|---|---|
| `--amber` | `#ffc23a` | The page. In the game it is the ring around a selected marble |
| `--walnut` | `#2b1a0f` | Text, buttons, and the two dark sections |
| `--maple` | `#ebd2ae` | The section about the app, and text on walnut |
| `--select` `--target` `--hint` | yellow, green, blue | Rings on the board only, with the same meaning as in the game |

Fields of flat colour, no gradients. The rendered wood is the only texture. No cards, no badges, no labels above headings.

## Type
Gabarito 800 for headings, numbers and names. Figtree for everything else, 18 px. Never below 13 px.
They have Latin letters only: Nunito stands in for Cyrillic and Vietnamese, Rubik for Arabic and Hebrew, and the phone's own font for the rest.
Arabic and Hebrew pages run from right to left. The board never does.

## Pictures
All wood is made by `tools/render`: overhead camera, one soft light from the top left. Never mix in other wood pictures or CSS gradients.
Hole positions are in both `tools/render/src/main.rs` and `src/game/layout.ts`. Change both together.
Phones are the live App Store screens, one set per language of the app. Other languages use the English ones.

## Guides
Same bar, board and end as the front page. The answer to the page's question stands next to the board, in 40 to 60 words.
Dark section: the perfect game, board and list side by side. On a phone a tap in the list brings the board back.
Tables only for real numbers. The three colours on the proof board are for that picture only.

## Motion
- A marble jumps in 380 ms: it lifts, its shadow moves away, it lands. Undo has no jump
- One big moment: the scroll solve. It follows the scroll in both directions
- Nothing else fades or slides in. With reduced motion, every change is instant and the solve section is a still picture

## The board
- Tap, drag (mouse and pen) and arrow keys all work. On touch screens a drag scrolls the page
- The whole cell is the target. A tap that can't do anything shakes and says why
- After a game the App Store button takes the place of the controls

## Words
- "Marble", not "peg", for the thing you move. "Peg solitaire" is the name of the game
- Never promise one marble on every board: see `src/game/solutions.ts`
- No ratings, player numbers or quotes unless they are real
- No trademarks of toy makers or restaurants
- Do not tell where the name Ellen comes from unless the owner asks for it (#19)

// Numbers and names on the guides. tests/guides.test.ts counts the games again and checks them.
import { board, startCells, type Hole, type Shape } from './rules.ts';

/** Triangle: every possible game, for each kind of empty hole at the start. `hole` is one example of the kind. */
export const TRIANGLE_STARTS = [
	{ start: 'side', hole: 3, games: 1149568, wins: 85258 },
	{ start: 'corner', hole: 0, games: 568630, wins: 29760 },
	{ start: 'next', hole: 1, games: 294543, wins: 14880 },
	{ start: 'centre', hole: 4, games: 137846, wins: 1550 },
] as const;

/** Three colours along the diagonals. Three holes in a line always have three different colours. */
export const colour = ([r, c]: Hole) => (r + c) % 3;
export function colourCounts(s: Shape): number[] {
	const n = [0, 0, 0], cells = startCells(s);
	board(s).holes.forEach((h, i) => { n[colour(h)] += cells[i]; });
	return n;
}

/** Country, language of the name, name. */
export const NAMES = [
	['US', 'en', 'Peg solitaire, marble solitaire'], ['GB', 'en', 'Solitaire'], ['FR', 'fr', 'Solitaire'], ['DE', 'de', 'Solitär, Steckhalma'],
	['NL', 'nl', 'Solo noble, solitaire pinnenspel'], ['ES', 'es', 'Senku'], ['BR', 'pt', 'Resta Um'], ['PL', 'pl', 'Samotnik'], ['TR', 'tr', 'Solo Test'],
	['IN', 'en', 'Brainvita'], ['JP', 'ja', 'ペグ・ソリティア'], ['CN', 'zh-Hans', '孔明棋, 独立钻石棋'],
] as const;

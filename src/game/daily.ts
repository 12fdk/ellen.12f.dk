// The daily challenge of the app (DailyChallenge.swift): the date alone decides the puzzle.
// tests/daily.json holds 400 days made by the app's own Swift code.
import { board, startCells, type Cells, type Shape } from './rules.ts';

const ORDER: Shape[] = ['english', 'european', 'triangle', 'diamond', 'plus', 'circle', 'arrow'];
const MASK = (1n << 64n) - 1n;

/** Swift's Int.random(in:using:) on top of the app's linear congruential generator. */
function generator(seed: number) {
	let state = BigInt(seed);
	const next = () => (state = (state * 6364136223846793005n + 1442695040888963407n) & MASK);
	return (bound: number): number => {
		const b = BigInt(bound);
		let m = next() * b;
		if ((m & MASK) < b) {
			const t = ((1n << 64n) - b) % b;
			while ((m & MASK) < t) m = next() * b;
		}
		return Number(m >> 64n);
	};
}

/** From 2027-01-15 the app makes its puzzles in a new way (12fdk/Ellen#197). Until that is copied here,
 *  the page must not say that the puzzles are the same. */
export const sameAsApp = (year: number, month: number, day: number) => year * 10000 + month * 100 + day < 20270115;

export type Daily = { shape: Shape; cells: Cells };

export function daily(year: number, month: number, day: number): Daily {
	const seed = year * 10000 + month * 100 + day;
	const shape = ORDER[seed % ORDER.length];
	const b = board(shape);
	const random = generator(seed);
	const cells = startCells(shape);
	const available = b.holes.map((_, i) => i).filter((i) => i !== b.start);
	for (let n = 4 + random(5); n > 0; n--) cells[available.splice(random(available.length), 1)[0]] = 0;
	return { shape, cells };
}

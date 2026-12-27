// The guides say numbers out loud. Here they are counted again.
import test from 'node:test';
import assert from 'node:assert/strict';
import { SHAPES, apply, board, count, legalMoves, startCells } from '../src/game/rules.ts';
import { BEST, solution } from '../src/game/solutions.ts';
import { TRIANGLE_STARTS, colour, colourCounts } from '../src/game/facts.ts';

/** Every game from here: how many end with 1, 2, 3 ... marbles, and in which holes a single one ends. */
function games(hole: number) {
	const moves = board('triangle').moves.map((m) => [1 << m.from, 1 << m.over, 1 << m.to]);
	const bits = (x: number) => { let n = 0; for (; x; x &= x - 1) n++; return n; };
	const memo = new Map<number, number[]>(), ends = new Set<number>();
	const visit = (p: number): number[] => {
		const known = memo.get(p);
		if (known) return known;
		const sum = Array(16).fill(0);
		let stuck = true;
		for (const [a, b, c] of moves) if (p & a && p & b && !(p & c)) { stuck = false; visit(p ^ a ^ b ^ c).forEach((v, i) => { sum[i] += v; }); }
		if (stuck) { sum[bits(p)] = 1; if (bits(p) === 1) ends.add(Math.log2(p)); }
		memo.set(p, sum);
		return sum;
	};
	return { sum: visit(((1 << 15) - 1) ^ (1 << hole)), ends };
}

test('triangle: number of games and wins', () => {
	for (const s of TRIANGLE_STARTS) {
		const { sum } = games(s.hole);
		assert.equal(sum.reduce((a, b) => a + b), s.games, s.start);
		assert.equal(sum[1], s.wins, s.start);
	}
	const { sum, ends } = games(0);
	assert.equal(sum.findLastIndex((n) => n > 0), 8);
	assert.deepEqual([...ends].map((i) => board('triangle').holes[i].map((x) => x + 1).join()).sort(), ['1,1', '4,1', '4,4', '5,3']);
});

test('colours: every jump uses three colours, and only three boards start with all even', () => {
	for (const s of SHAPES) for (const m of board(s).moves) assert.equal(new Set([m.from, m.over, m.to].map((i) => colour(board(s).holes[i]))).size, 3);
	assert.deepEqual(SHAPES.filter((s) => colourCounts(s).every((n) => n % 2 === 0)), ['european', 'diamond', 'circle']);
	assert.deepEqual(['european', 'diamond', 'circle'].map((s) => colourCounts(s as 'circle')), [[12, 12, 12], [14, 14, 12], [18, 18, 12]]);
});

test('jumps in a perfect game, as written in the guides', () => {
	const jumps = Object.fromEntries(SHAPES.map((s) => [s, solution(s).length]));
	assert.deepEqual(jumps, { triangle: 13, arrow: 25, english: 31, european: 34, diamond: 38, plus: 43, circle: 46 });
	for (const s of SHAPES) assert.equal(count(solution(s).reduce(apply, startCells(s))), BEST[s]);
});

test('diamond: no marble on the 16 edge holes can be jumped over. Arrow: two first jumps', () => {
	const b = board('diamond');
	const edge = b.holes.flatMap(([r, c], i) => (Math.abs(r - 4) + Math.abs(c - 4) === 4 ? [i] : []));
	assert.equal(edge.length, 16);
	assert.ok(b.moves.every((m) => !edge.includes(m.over)));
	assert.equal(legalMoves('arrow', startCells('arrow')).length, 2);
});

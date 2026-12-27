import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SHAPES, apply, bestMove, board, count, legalMoves, startCells } from '../src/game/rules.ts';
import { BEST, solution } from '../src/game/solutions.ts';
import { daily } from '../src/game/daily.ts';

test('boards have the number of holes the App Store text gives', () => {
	const holes = Object.fromEntries(SHAPES.map((s) => [s, board(s).holes.length]));
	assert.deepEqual(holes, { triangle: 15, arrow: 29, english: 33, european: 37, diamond: 41, plus: 45, circle: 49 });
});

test('each stored line is legal, ends in the stated result and leaves no move', () => {
	for (const s of SHAPES) {
		let cells = startCells(s);
		for (const m of solution(s)) {
			assert.ok(legalMoves(s, cells).some((x) => x.from === m.from && x.over === m.over && x.to === m.to), s);
			cells = apply(cells, m);
		}
		assert.equal(count(cells), BEST[s], s);
		assert.equal(legalMoves(s, cells).length, 0, s);
	}
});

test('the English line ends in the middle', () => {
	const last = solution('english').at(-1)!;
	assert.equal(last.to, board('english').start);
});

test('hints win the triangle from the start', () => {
	let cells = startCells('triangle');
	for (let m = bestMove('triangle', cells); m; m = bestMove('triangle', cells)) cells = apply(cells, m);
	assert.equal(count(cells), 1);
});

test('the daily puzzle is the same as in the app for 400 days', () => {
	const days = JSON.parse(readFileSync(new URL('./daily.json', import.meta.url), 'utf8'));
	assert.equal(days.length, 400);
	for (const d of days) {
		const got = daily(Math.floor(d.seed / 10000), Math.floor(d.seed / 100) % 100, d.seed % 100);
		const want = startCells(d.shape);
		for (const [r, c] of d.removed) want[board(d.shape).index.get(`${r},${c}`)!] = 0;
		assert.equal(got.shape, d.shape, String(d.seed));
		assert.deepEqual(got.cells, want, String(d.seed));
	}
});

// The rules of the app (BoardShape.swift, GameState.swift), as pure functions.
// A board is a list of holes in reading order; cells[i] is 1 for a marble, 0 for an empty hole.

export const SHAPES = ['triangle', 'arrow', 'english', 'european', 'diamond', 'plus', 'circle'] as const;
export type Shape = (typeof SHAPES)[number];
export type Hole = [row: number, col: number];
export type Move = { from: number; over: number; to: number };
export type Cells = number[];

export const gridSize = (s: Shape) => (s === 'triangle' ? 5 : s === 'english' || s === 'european' ? 7 : 9);

function isHole(s: Shape, r: number, c: number): boolean {
	switch (s) {
		case 'english': return !((r < 2 || r > 4) && (c < 2 || c > 4));
		case 'european': return r === 0 || r === 6 ? c >= 2 && c <= 4 : r === 1 || r === 5 ? c >= 1 && c <= 5 : true;
		case 'triangle': return c <= r;
		case 'diamond': return Math.abs(r - 4) + Math.abs(c - 4) <= 4;
		case 'plus': return (c >= 3 && c <= 5) || (r >= 3 && r <= 5);
		case 'circle': return (r - 4) ** 2 + (c - 4) ** 2 <= 16;
		case 'arrow': return r === 4 || c <= 4 - Math.abs(r - 4);
	}
}

export type Board = { shape: Shape; holes: Hole[]; index: Map<string, number>; start: number; moves: Move[] };

const cache = new Map<Shape, Board>();
export function board(shape: Shape): Board {
	const known = cache.get(shape);
	if (known) return known;
	const n = gridSize(shape);
	const holes: Hole[] = [];
	for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (isHole(shape, r, c)) holes.push([r, c]);
	const index = new Map(holes.map(([r, c], i) => [`${r},${c}`, i]));
	const at = (r: number, c: number) => index.get(`${r},${c}`);
	const steps = [[-1, 0], [1, 0], [0, -1], [0, 1]];
	if (shape === 'triangle') steps.push([-1, -1], [1, 1]);
	const moves: Move[] = [];
	holes.forEach(([r, c], from) => {
		for (const [dr, dc] of steps) {
			const over = at(r + dr, c + dc);
			const to = at(r + 2 * dr, c + 2 * dc);
			if (over !== undefined && to !== undefined) moves.push({ from, over, to });
		}
	});
	const mid = shape === 'triangle' ? 0 : (n - 1) / 2;
	const made = { shape, holes, index, start: at(mid, mid)!, moves };
	cache.set(shape, made);
	return made;
}

export const startCells = (s: Shape): Cells => board(s).holes.map((_, i) => (i === board(s).start ? 0 : 1));
export const count = (cells: Cells) => cells.reduce((a, b) => a + b, 0);
export const legalMoves = (s: Shape, cells: Cells) => board(s).moves.filter((m) => cells[m.from] && cells[m.over] && !cells[m.to]);
export function apply(cells: Cells, m: Move): Cells {
	const next = cells.slice();
	next[m.from] = 0; next[m.over] = 0; next[m.to] = 1;
	return next;
}

/** Follow every line, up to `limit` positions, and return the first move of the best one found. */
export function bestMove(shape: Shape, cells: Cells, limit = 40000): Move | undefined {
	const first = legalMoves(shape, cells);
	const seen = new Set<string>();
	let best: { left: number; move?: Move } = { left: Infinity, move: first[0] };
	const visit = (now: Cells, root: Move): boolean => {
		const key = now.join('');
		if (seen.has(key) || seen.size > limit) return false;
		seen.add(key);
		const left = count(now);
		if (left < best.left) best = { left, move: root };
		if (left === 1) return true;
		return legalMoves(shape, now).some((m) => visit(apply(now, m), root));
	};
	first.some((m) => visit(apply(cells, m), m));
	return best.move;
}

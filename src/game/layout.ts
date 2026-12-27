// Where the holes are in the rendered pictures. One unit is the distance between two holes.
// The same numbers are in tools/render/src/main.rs (extent, place, BALL_R).
import { board, gridSize, type Cells, type Shape } from './rules.ts';

/** Width of the picture, in units. */
export const span = (s: Shape) => 2 * (s === 'triangle' ? 4 : s === 'diamond' ? 6.5 : s === 'english' || s === 'european' ? 5 : 6);

/** Hole position from the middle of the picture, in units. */
export function place(s: Shape, i: number): [x: number, y: number] {
	const [r, c] = board(s).holes[i];
	if (s === 'triangle') return [c - r / 2, (r - 2) * 0.866 + 0.42];
	const m = (gridSize(s) - 1) / 2;
	return [c - m, r - m];
}

export const boardImage = (base: string, s: Shape) => `${base}img/${s}-empty.avif`;

const pos = (s: Shape, i: number) => { const [x, y] = place(s, i); return `--x:${x.toFixed(3)};--y:${y.toFixed(3)}`; };

export const marbleHtml = (s: Shape, i: number) => `<i class="marble" data-at="${i}" style="${pos(s, i)};--v:${(i * 5) % 6}"><b></b></i>`;

export function boardHtml(base: string, s: Shape, cells: Cells, buttons?: (i: number) => string): string {
	const img = `<img class="wood" src="${boardImage(base, s)}" width="1400" height="1400" alt="" decoding="async"${buttons ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
	const marbles = cells.map((on, i) => (on ? marbleHtml(s, i) : '')).join('');
	const holes = buttons ? cells.map((_, i) => `<button type="button" class="hole" data-hole="${i}" style="${pos(s, i)}" tabindex="${i === 0 ? 0 : -1}" aria-label="${buttons(i)}"></button>`).join('') : '';
	return `${img}<div class="layer" style="--span:${span(s)}"><div class="marbles" aria-hidden="true">${marbles}</div>${holes}</div>`;
}

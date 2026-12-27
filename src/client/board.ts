// A board on the page: the rendered wood, the marbles on top, and how a marble moves.
import { boardHtml, marbleHtml, place } from '../game/layout.ts';
import type { Cells, Move, Shape } from '../game/rules.ts';

export const base = document.documentElement.dataset.base ?? '/';
export const calm = matchMedia('(prefers-reduced-motion: reduce)');

export class BoardView {
	shape!: Shape;
	root: HTMLElement;
	constructor(root: HTMLElement) { this.root = root; }

	draw(shape: Shape, cells: Cells, buttons?: (i: number) => string) {
		this.shape = shape;
		this.root.innerHTML = boardHtml(base, shape, cells, buttons);
	}
	marble(i: number) { return this.root.querySelector<HTMLElement>(`.marble[data-at="${i}"]`); }
	hole(i: number) { return this.root.querySelector<HTMLElement>(`[data-hole="${i}"]`); }

	private put(el: HTMLElement, i: number) {
		const [x, y] = place(this.shape, i);
		el.dataset.at = String(i);
		el.style.setProperty('--x', String(x));
		el.style.setProperty('--y', String(y));
	}

	/** Jump: the marble lifts, lands, and the one below it leaves. A dragged marble is already there, so it only lands. */
	jump(m: Move, dropped = false) {
		const el = this.marble(m.from), gone = this.marble(m.over);
		if (!el || !gone) return;
		const [x0, y0] = place(this.shape, m.from), [x1, y1] = place(this.shape, m.to);
		this.put(el, m.to);
		if (calm.matches) { gone.remove(); return; }
		if (!dropped) {
			const at = (x: number, y: number, lift: number) => ({ '--x': x, '--y': y, '--lift': lift }) as unknown as Keyframe;
			el.classList.add('up');
			el.animate([at(x0, y0, 0), at((x0 + x1) / 2, (y0 + y1) / 2, 1), at(x1, y1, 0)], { duration: 380, easing: 'cubic-bezier(.45,.05,.3,1)' })
				.finished.finally(() => el.classList.remove('up'));
		}
		gone.dataset.at = '';
		gone.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: 0.4 }], { duration: 260, delay: dropped ? 0 : 170, easing: 'ease-in', fill: 'both' })
			.finished.finally(() => gone.remove());
	}

	/** Undo is calm: no jump, the marbles are back where they were. */
	back(m: Move) {
		const el = this.marble(m.to);
		if (el) this.put(el, m.from);
		this.root.querySelector('.marbles')!.insertAdjacentHTML('beforeend', marbleHtml(this.shape, m.over));
		if (!calm.matches) this.marble(m.over)?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
	}
}

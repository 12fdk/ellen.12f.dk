// The scroll plays a perfect game. Every marble's place is worked out from the scroll
// position alone, so it runs backwards as well as forwards.
import { apply, count, startCells, type Cells } from '../game/rules.ts';
import { place } from '../game/layout.ts';
import { solution } from '../game/solutions.ts';
import { BoardView, calm } from './board.ts';
import { text } from './page.ts';

export function solve() {
	const section = document.getElementById('solve')!;
	const number = document.getElementById('solve-count')!, unit = document.getElementById('solve-unit')!;
	const view = new BoardView(document.getElementById('solve-board')!);
	const line = solution('english');
	const states: Cells[] = [startCells('english')];
	for (const m of line) states.push(apply(states.at(-1)!, m));

	let els: Map<number, HTMLElement>[] = [];
	let shown = -1;
	const set = (el: HTMLElement, x: number, y: number, lift: number) => {
		el.style.setProperty('--x', x.toFixed(3)); el.style.setProperty('--y', y.toFixed(3)); el.style.setProperty('--lift', lift.toFixed(3));
	};
	function build() {
		view.draw('english', states[0]);
		// Which element is in which hole after each jump
		els = [new Map(states[0].flatMap((on, i) => (on ? [[i, view.marble(i)!] as const] : [])))];
		for (const m of line) {
			const next = new Map(els.at(-1)!);
			next.set(m.to, next.get(m.from)!); next.delete(m.from); next.delete(m.over);
			els.push(next);
		}
	}
	function settle(k: number) {
		if (k === shown) return;
		shown = k;
		for (const el of els[0].values()) el.style.visibility = 'hidden';
		for (const [i, el] of els[k]) { const [x, y] = place('english', i); set(el, x, y, 0); el.style.visibility = ''; el.style.opacity = '1'; el.classList.remove('up'); }
		const n = count(states[k]);
		number.textContent = String(n);
		unit.textContent = n === 1 ? text.solve.unitOne : text.solve.unit;
	}
	function frame() {
		queued = false;
		const box = section.getBoundingClientRect();
		const run = box.height - innerHeight;
		// A short rest before the first jump and after the last
		const p = Math.min(1, Math.max(0, (-box.top / run - 0.04) / 0.86)) * line.length;
		const k = Math.min(line.length, Math.floor(p));
		settle(k);
		if (k === line.length) return;
		const m = line[k], t = p - k, e = t * t * (3 - 2 * t);
		const [x0, y0] = place('english', m.from), [x1, y1] = place('english', m.to);
		const el = els[k].get(m.from)!;
		set(el, x0 + (x1 - x0) * e, y0 + (y1 - y0) * e, Math.sin(Math.PI * t));
		el.classList.toggle('up', t > 0.02);
		els[k].get(m.over)!.style.opacity = String(1 - Math.min(1, Math.max(0, (t - 0.5) / 0.4)));
	}
	let queued = false;
	const ask = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };

	const setup = () => {
		section.classList.toggle('still', calm.matches);
		build(); shown = -1;
		if (calm.matches) { settle(line.length); removeEventListener('scroll', ask); } else { addEventListener('scroll', ask, { passive: true }); frame(); }
	};
	calm.addEventListener('change', setup);
	addEventListener('resize', () => { if (!calm.matches) ask(); });
	setup();
}

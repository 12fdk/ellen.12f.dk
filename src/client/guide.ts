// The guides: a board to play, and on the board pages the perfect game to step through.
import { apply, startCells, type Cells, type Shape } from '../game/rules.ts';
import { solution } from '../game/solutions.ts';
import { BoardView, calm } from './board.ts';
import { say, text, track } from './page.ts';
import { player } from './player.ts';
import { shared, today, todayText } from './shared.ts';

const { load } = player();
shared();

const day = document.getElementById('daily-text');
if (day) {
	load(today.shape, today.cells, true);
	day.textContent = todayText();
	day.hidden = false;
}

const root = document.getElementById('replay-board');
if (root) {
	const shape = document.getElementById('play-board')!.dataset.shape as Shape;
	const line = solution(shape);
	const states: Cells[] = [startCells(shape)];
	for (const m of line) states.push(apply(states.at(-1)!, m));
	const view = new BoardView(root);
	const back = document.getElementById('replay-back') as HTMLButtonElement, next = document.getElementById('replay-next') as HTMLButtonElement;
	const steps = [...document.querySelectorAll<HTMLButtonElement>('[data-step]')];
	let k = 0, used = false;
	view.draw(shape, states[0]);

	const show = (to: number) => {
		if (!used) { used = true; track('solution-step', { board: shape }); }
		// One forward is a jump that you see. Everything else is just the new position
		if (to === k + 1) view.jump(line[k]);
		else view.draw(shape, states[to]);
		k = to;
		back.disabled = k === 0; next.disabled = k === line.length;
		document.getElementById('replay-at')!.textContent = say(text.at!, { n: k, total: line.length });
		steps.forEach((b, i) => { if (i === k - 1) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
	};
	next.addEventListener('click', () => show(k + 1));
	back.addEventListener('click', () => show(k - 1));
	steps.forEach((b, i) => b.addEventListener('click', () => {
		// From the position before it, so that the jump itself is visible
		if (k !== i) { k = i; view.draw(shape, states[i]); }
		// On a phone the list is below the board, so bring the board back
		const box = root.getBoundingClientRect();
		if (box.bottom < 80 || box.top > innerHeight - 80) root.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });
		show(i + 1);
	}));
}

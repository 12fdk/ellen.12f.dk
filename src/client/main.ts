import { count } from '../game/rules.ts';
import { daily, sameAsApp } from '../game/daily.ts';
import { BoardView } from './board.ts';
import { say, text, track } from './page.ts';
import { player } from './player.ts';
import { solve } from './solve.ts';

const open = player();
solve();

// The visitor's own date, like the app on their phone
const now = new Date();
const today = daily(now.getFullYear(), now.getMonth() + 1, now.getDate());
new BoardView(document.getElementById('daily-board')!).draw(today.shape, today.cells);
document.getElementById('daily-text')!.textContent = say(sameAsApp(now.getFullYear(), now.getMonth() + 1, now.getDate()) ? text.daily.text : text.daily.board, {
	date: new Intl.DateTimeFormat(text.locale, { dateStyle: 'long' }).format(now),
	shape: text.shapes[today.shape],
	n: count(today.cells),
});
document.getElementById('daily-play')!.addEventListener('click', () => {
	track('board-pick', { board: today.shape, daily: true });
	open(today.shape, today.cells, true);
});

document.querySelectorAll<HTMLElement>('[data-store]').forEach((a) => a.addEventListener('click', () => track('app-store-click', { place: a.dataset.store })));

// The language menu closes when you click or press Escape anywhere else
const menu = document.querySelector<HTMLDetailsElement>('.languages')!;
addEventListener('click', (e) => { if (!menu.contains(e.target as Node)) menu.open = false; });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary')!.focus(); } });

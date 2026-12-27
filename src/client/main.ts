import { BoardView } from './board.ts';
import { track } from './page.ts';
import { player } from './player.ts';
import { shared, today, todayText } from './shared.ts';
import { solve } from './solve.ts';

const { open } = player();
solve();
shared();

new BoardView(document.getElementById('daily-board')!).draw(today.shape, today.cells);
document.getElementById('daily-text')!.textContent = todayText();
document.getElementById('daily-play')!.addEventListener('click', () => {
	track('board-pick', { board: today.shape, daily: true });
	open(today.shape, today.cells, true);
});

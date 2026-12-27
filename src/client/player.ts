// The playable board. Same behaviour as the app: tap a marble, tap a hole, tap again to put
// it down, a shake when nothing can happen, undo without a question, three hints.
import { SHAPES, apply, bestMove, count, legalMoves, startCells, board, type Cells, type Move, type Shape } from '../game/rules.ts';
import { place, span } from '../game/layout.ts';
import { BEST, solution } from '../game/solutions.ts';
import { BoardView, calm } from './board.ts';
import { say, text, track } from './page.ts';
import { knock } from './sound.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

export function player() {
	const root = $('play-board');
	const view = new BoardView(root);
	const t = text.play;
	let shape = root.dataset.shape as Shape;
	let first: Cells = startCells(shape);
	let cells: Cells = first;
	let past: Move[] = [];
	let hints = 3;
	let picked = -1;
	let isDaily = false;
	let hintTimer = 0;

	const targets = (i: number) => legalMoves(shape, cells).filter((m) => m.from === i);
	const label = (i: number) => {
		const [r] = board(shape).holes[i];
		const start = board(shape).holes.findIndex(([row]) => row === r);
		const kind = cells[i] ? t.marble : targets(picked).some((m) => m.to === i) ? t.target : t.empty;
		return say(kind, { row: r + 1, hole: i - start + 1 });
	};

	function paint() {
		const can = targets(picked).map((m) => m.to);
		cells.forEach((_, i) => {
			const h = view.hole(i)!;
			h.setAttribute('aria-label', label(i));
			h.classList.toggle('picked', i === picked);
			h.classList.toggle('target', can.includes(i));
			h.classList.toggle('full', !!cells[i]);
			view.marble(i)?.classList.toggle('picked', i === picked);
		});
		const n = count(cells);
		$('left').textContent = n === 1 ? t.leftOne : say(t.left, { n });
		$<HTMLButtonElement>('undo').disabled = !past.length;
		$<HTMLButtonElement>('hint').disabled = !hints || !legalMoves(shape, cells).length;
		$('hints').textContent = String(hints);
		$('hint').setAttribute('aria-label', `${t.hint}, ${say(t.hintsLeft, { n: hints })}`);
	}

	const tell = (s: string) => { $('note').textContent = s; };

	function clearHint() {
		clearTimeout(hintTimer);
		root.querySelectorAll('.hinted').forEach((h) => h.classList.remove('hinted'));
	}

	function load(next: Shape, from: Cells = startCells(next), today = false) {
		clearHint();
		shape = next; first = from; cells = from.slice(); past = []; hints = 3; picked = -1; isDaily = today;
		view.draw(shape, cells, label);
		root.setAttribute('aria-label', say(t.label, { shape: text.shapes[shape] }));
		root.classList.toggle('small-holes', span(shape) > 10);
		$('board-name').textContent = isDaily ? text.daily.title : text.shapes[shape];
		$('result').hidden = true; $('controls').hidden = false;
		tell(t.start);
		paint();
	}

	function finish() {
		const n = count(cells), best = BEST[shape];
		// The best result is known for the standard start only, not for each daily puzzle.
		const verdict = n === 1 || (!isDaily && n <= best) ? t.perfect : isDaily ? text.daily.streak : say(n === best + 1 ? t.close : t.over, { best });
		tell(verdict);
		$('result').hidden = false; $('controls').hidden = true;
		track('game-end', { board: shape, left: n, best: n === 1 || (!isDaily && n <= best), daily: isDaily, hints: 3 - hints });
		if (n === 1) {
			knock(3);
			const last = view.marble(cells.indexOf(1));
			if (!calm.matches) last?.animate([{ '--lift': 0 }, { '--lift': 1.3 }, { '--lift': 0 }, { '--lift': 0.4 }, { '--lift': 0 }] as unknown as Keyframe[], { duration: 900, delay: 380, easing: 'ease-out' });
		}
	}

	function move(m: Move, dropped = false) {
		if (!past.length) track('game-start', { board: shape, daily: isDaily });
		clearHint();
		cells = apply(cells, m); past.push(m); picked = -1;
		view.jump(m, dropped);
		knock(1);
		tell('');
		paint();
		if (!legalMoves(shape, cells).length) finish();
	}

	function shake(i: number, why: string) {
		tell(why);
		knock(0);
		const el = view.marble(i) ?? view.hole(i);
		if (!calm.matches) el?.animate([{ translate: '0' }, { translate: '8%' }, { translate: '-8%' }, { translate: '4%' }, { translate: '0' }], { duration: 200 });
	}

	function tap(i: number) {
		const m = targets(picked).find((x) => x.to === i);
		if (m) return move(m);
		clearHint();
		if (i === picked) { picked = -1; tell(''); }
		else if (!cells[i]) { shake(i, t.blocked); return; }
		else if (!targets(i).length) { shake(i, t.stuck); return; }
		else { picked = i; tell(''); knock(0.4); }
		paint();
	}

	root.addEventListener('click', (e) => {
		const h = (e.target as HTMLElement).closest<HTMLElement>('[data-hole]');
		if (h) { focusHole(Number(h.dataset.hole)); tap(Number(h.dataset.hole)); }
	});

	// Dragging is for the mouse and pen. On touch screens a drag must scroll the page.
	let drag: { i: number; x: number; y: number; el: HTMLElement; unit: number; on: boolean } | null = null;
	root.addEventListener('pointerdown', (e) => {
		const h = (e.target as HTMLElement).closest<HTMLElement>('[data-hole]');
		if (!h || e.pointerType === 'touch' || e.button) return;
		const i = Number(h.dataset.hole);
		const el = view.marble(i);
		if (el && targets(i).length) drag = { i, x: e.clientX, y: e.clientY, el, unit: root.clientWidth / span(shape), on: false };
	});
	addEventListener('pointermove', (e) => {
		if (!drag) return;
		const dx = (e.clientX - drag.x) / drag.unit, dy = (e.clientY - drag.y) / drag.unit;
		if (!drag.on && Math.hypot(dx, dy) < 0.15) return;
		if (!drag.on) { drag.on = true; clearHint(); picked = drag.i; paint(); drag.el.classList.add('held'); }
		const [x, y] = place(shape, drag.i);
		drag.el.style.setProperty('--x', String(x + dx));
		drag.el.style.setProperty('--y', String(y + dy));
	});
	const drop = (e: PointerEvent) => {
		if (!drag) return;
		const d = drag; drag = null;
		if (!d.on) return;
		d.el.classList.remove('held');
		const [x, y] = place(shape, d.i);
		const px = x + (e.clientX - d.x) / d.unit, py = y + (e.clientY - d.y) / d.unit;
		const m = targets(d.i).find((q) => { const [a, b] = place(shape, q.to); return Math.hypot(a - px, b - py) < 0.7; });
		// The click that follows a drag must not pick a marble again.
		const guard = (c: Event) => c.stopPropagation();
		addEventListener('click', guard, { capture: true, once: true });
		setTimeout(() => removeEventListener('click', guard, { capture: true }), 0);
		if (m && e.type === 'pointerup') move(m, true);
		else { d.el.style.setProperty('--x', String(x)); d.el.style.setProperty('--y', String(y)); picked = -1; paint(); }
	};
	addEventListener('pointerup', drop);
	addEventListener('pointercancel', drop);

	function focusHole(i: number) {
		root.querySelectorAll<HTMLElement>('[data-hole]').forEach((h) => { h.tabIndex = Number(h.dataset.hole) === i ? 0 : -1; });
		view.hole(i)?.focus({ preventScroll: true });
	}
	root.addEventListener('keydown', (e) => {
		const dir = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
		const at = Number((e.target as HTMLElement).dataset.hole);
		if (e.key === 'Escape' && picked >= 0) { picked = -1; paint(); return; }
		if (!dir || Number.isNaN(at)) return;
		e.preventDefault();
		const [x, y] = place(shape, at);
		let best = -1, score = Infinity;
		cells.forEach((_, i) => {
			const [a, b] = place(shape, i);
			const along = (a - x) * dir[0] + (b - y) * dir[1], side = Math.abs((a - x) * dir[1]) + Math.abs((b - y) * dir[0]);
			if (along > 0.3 && along + side < score) { score = along + side; best = i; }
		});
		if (best >= 0) focusHole(best);
	});

	$('undo').addEventListener('click', () => {
		const m = past.pop();
		if (!m) return;
		clearHint();
		cells = cells.slice(); cells[m.from] = 1; cells[m.over] = 1; cells[m.to] = 0; picked = -1;
		view.back(m); tell(''); paint();
	});
	const restart = () => load(shape, first, isDaily);
	$('restart').addEventListener('click', restart);
	$('again').addEventListener('click', () => { track('play-again', { board: shape, daily: isDaily }); restart(); focusHole(0); });
	$('hint').addEventListener('click', () => {
		// Follow the known perfect game while the player is on it, else search from here.
		const line = isDaily ? [] : solution(shape);
		const onLine = past.every((m, i) => line[i]?.from === m.from && line[i]?.to === m.to) && line[past.length];
		const m = onLine || bestMove(shape, cells);
		if (!m || !hints) return;
		track('hint', { board: shape, daily: isDaily, marbles: count(cells) });
		hints--; picked = -1; clearHint(); paint();
		view.hole(m.from)!.classList.add('hinted'); view.hole(m.to)!.classList.add('hinted');
		tell(`${label(m.from)} → ${label(m.to)}`);
		hintTimer = window.setTimeout(clearHint, 2600);
	});
	$('sound').addEventListener('click', (e) => {
		const b = e.currentTarget as HTMLElement;
		const on = b.getAttribute('aria-pressed') !== 'true';
		b.setAttribute('aria-pressed', String(on));
		knock.on = on;
		knock(1);
	});

	const open = (s: Shape, from?: Cells, today = false) => {
		load(s, from, today);
		$('play').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });
		focusHole(0);
	};
	document.querySelectorAll<HTMLElement>('[data-pick]').forEach((b) => b.addEventListener('click', () => {
		const s = b.dataset.pick as Shape;
		if (SHAPES.includes(s)) { track('board-pick', { board: s }); open(s); }
	}));
	load(shape);
	return { open, load };
}

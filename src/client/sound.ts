// A small wooden knock, made on the spot. Off until the visitor turns it on.
let ctx: AudioContext | undefined;
export function knock(force: number) {
	if (!knock.on) return;
	ctx ??= new AudioContext();
	const now = ctx.currentTime;
	for (let k = 0; k < Math.max(1, force); k++) {
		const at = now + (force > 1 ? 0.35 + k * 0.13 : 0.02);
		for (const [hz, len, vol] of [[force ? 620 + k * 160 : 190, 0.07, 0.5], [force ? 1480 : 420, 0.025, 0.25]]) {
			const o = ctx.createOscillator(), g = ctx.createGain();
			o.type = 'sine';
			o.frequency.setValueAtTime(hz, at);
			o.frequency.exponentialRampToValueAtTime(hz * 0.6, at + len);
			g.gain.setValueAtTime(vol * Math.min(1, force || 0.6), at);
			g.gain.exponentialRampToValueAtTime(0.001, at + len);
			o.connect(g).connect(ctx.destination);
			o.start(at); o.stop(at + len);
		}
	}
}
knock.on = false;

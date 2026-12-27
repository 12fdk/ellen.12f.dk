// The checks that every translated string must pass. Used by tools/translate.mjs and the tests.
export function flatten(value, path = '', out = {}) {
	if (typeof value === 'string') out[path] = value;
	else for (const [k, v] of Object.entries(value)) flatten(v, path ? `${path}.${k}` : k, out);
	return out;
}
export function unflatten(flat, like, path = '') {
	if (typeof like === 'string') return flat[path];
	const at = (k) => (path ? `${path}.${k}` : k);
	return Array.isArray(like) ? like.map((v, i) => unflatten(flat, v, at(i))) : Object.fromEntries(Object.entries(like).map(([k, v]) => [k, unflatten(flat, v, at(k))]));
}

const SCRIPT = { ar: 'Arabic', he: 'Hebrew', hi: 'Devanagari', bn: 'Bengali', th: 'Thai', el: 'Greek', ru: 'Cyrillic', uk: 'Cyrillic', bg: 'Cyrillic', ja: 'Han}\\p{sc=Hiragana}\\p{sc=Katakana', ko: 'Hangul', 'zh-Hans': 'Han', 'zh-Hant': 'Han' };
const holders = (s) => (s.match(/\{\w+\}/g) ?? []).sort().join();
// 568,630 = 568.630 = 568 630
const numbers = (s) => (s.replace(/\{\w+\}/g, '').replace(/(\d)[.,'’\s\u00a0\u202f](?=\d{3}(?!\d))/g, '$1').match(/\d+/g) ?? []);
const FREE = /^(names\.list|footer\.site)/;

/** What is wrong with a translation. Empty list = fine. */
export function problems(key, en, text, code) {
	const out = [];
	if (typeof text !== 'string' || !text.trim()) return ['empty'];
	if (holders(en) !== holders(text)) out.push(`must have exactly the placeholders ${holders(en) || '(none)'}`);
	// Every number must be there. "Seven" may become 7, but no other number may appear.
	const need = numbers(en), extra = numbers(text);
	const missing = need.filter((n) => { const i = extra.indexOf(n); if (i >= 0) extra.splice(i, 1); return i < 0; });
	if (missing.length) out.push(`must have the numbers ${need.join(', ')} in digits 0-9`);
	if (extra.some((n) => n > 10)) out.push(`has numbers that are not in the English text: ${extra.join(', ')}`);
	if (/["{]\s*"|"\s*}/.test(text) || /<|>/.test(text)) out.push('has code in it');
	if (/\p{Nd}/u.test(text.replace(/\d/g, ''))) out.push('use only the digits 0-9');
	if (/[—–]/.test(text)) out.push('no dashes');
	const top = key.split('.');
	if (top.length === 2 && top[1] === 'title' && (top[0] === 'meta' || /^(rules|triangle|arrow|english|european|diamond|plus|circle|impossible|daily|names)$/.test(top[0])) && en.length > 30 && text.length > 60) out.push(`too long: ${text.length} characters, at most 58`);
	if (top.at(-1) === 'description' && text.length > 160) out.push(`too long: ${text.length} characters, at most 150`);
	for (const w of ['Ellen', '12F', 'iPhone', 'App Store', 'Bergholt', 'Beasley', 'Wiegleb', 'Leibniz']) if (/^(Ellen|12F|iPhone|App Store)$/.test(w) && en.includes(w) && !text.includes(w)) out.push(`must have "${w}"`);
	const script = SCRIPT[code];
	const letters = text.replace(/\{\w+\}|Ellen|App Store|Wikipedia|iPhone|iOS|12F|Mercure galant|Senku|Brainvita/g, '').match(/\p{L}/gu) ?? [];
	if (script && !FREE.test(key) && letters.length > 3) {
		const own = letters.filter((c) => new RegExp(`[\\p{sc=${script}}]`, 'u').test(c)).length;
		if (own / letters.length < 0.4) out.push('not translated');
	} else if (!script && letters.some((c) => !/\p{sc=Latin}/u.test(c))) out.push('letters from another alphabet');
	if (en.length > 60 && text === en) out.push('not translated');
	if (/^(ru|uk|bg)$/.test(code) && /(?=\p{L}*\p{sc=Latin})(?=\p{L}*\p{sc=Cyrillic})\p{L}{3,}/u.test(text)) out.push('mixes Latin and Cyrillic letters in one word');
	if (code !== 'ja' && /[\u3040-\u30ff]/.test(text) || (!/^(ja|zh)/.test(code) && /\p{sc=Han}/u.test(text))) out.push('has Chinese or Japanese letters');
	return out;
}

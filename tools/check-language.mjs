// Checks one or more languages the same way as the tests:  node tools/check-language.mjs da sv
import en from '../src/i18n/en.ts';
import guides from '../src/i18n/pages/en.ts';
import { flatten, problems } from './check-text.mjs';

let bad = 0;
for (const code of process.argv.slice(2)) {
	for (const [source, file] of [[en, `../src/i18n/${code}.ts`], [guides, `../src/i18n/pages/${code}.ts`]]) {
		const a = flatten(source), b = flatten((await import(file)).default);
		const say = (k, why) => { bad++; console.log(`${file.slice(12)} ${k}: ${why}`); };
		for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
			if (/^(lang|name|locale)$/.test(k)) continue;
			if (!(k in a)) say(k, 'is not in English');
			else for (const p of problems(k, a[k], b[k], code)) say(k, `${p}: ${b[k]}`);
		}
	}
}
console.log(bad ? `${bad} problems` : 'all fine');
process.exit(bad ? 1 : 0);

import test from 'node:test';
import assert from 'node:assert/strict';
import { codes, guides, languages, pathFor } from '../src/i18n/index.ts';
import { GUIDES, slug } from '../src/i18n/slugs.ts';
import { flatten, problems } from '../tools/check-text.mjs';

test('there are 36 languages, all with guides', () => {
	assert.equal(codes.length, 36);
	assert.deepEqual(Object.keys(guides), codes);
});

for (const code of codes.filter((c) => c !== 'en')) {
	for (const [name, all] of [['front page', languages], ['guides', guides]] as const) {
		test(`${code} ${name}: same keys, placeholders and numbers as English`, () => {
			const en = flatten(all.en) as Record<string, string>, own = flatten(all[code]) as Record<string, string>;
			assert.deepEqual(Object.keys(own).sort(), Object.keys(en).sort());
			const wrong = Object.keys(en).filter((k) => !/^(lang|name|locale)$/.test(k))
				.flatMap((k) => problems(k, en[k], own[k], code).map((p: string) => `${k}: ${p}: ${own[k]}`));
			assert.deepEqual(wrong, []);
			if (all === languages) assert.equal(own.lang, code);
		});
	}
}

test('every page has its own address, title and description', () => {
	const paths = codes.flatMap((c) => [pathFor(c), ...GUIDES.map((g) => pathFor(c, g))]);
	assert.equal(new Set(paths).size, paths.length);
	for (const c of codes) {
		for (const g of GUIDES) assert.match(slug(c, g), /^[a-z0-9]+(-[a-z0-9]+)*$/);
		for (const k of ['title', 'description'] as const) {
			const all = [languages[c].meta[k], ...GUIDES.map((g) => guides[c][g][k])];
			assert.equal(new Set(all).size, all.length, `${c}: two pages have the same ${k}`);
		}
	}
});

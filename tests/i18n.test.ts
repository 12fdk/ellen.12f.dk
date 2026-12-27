import test from 'node:test';
import assert from 'node:assert/strict';
import { languages } from '../src/i18n/index.ts';

const keys = (value: unknown): string[] =>
	Object.keys(value as object).sort();

function walk(path: string[], en: unknown, other: unknown, lang: string) {
	if (Array.isArray(en)) {
		assert.ok(Array.isArray(other), `${lang}: ${path.join('.')} is not a list`);
		assert.equal(other.length, en.length, `${lang}: ${path.join('.')} has a different length`);
		en.forEach((v, i) => walk([...path, String(i)], v, (other as unknown[])[i], lang));
		return;
	}
	if (en !== null && typeof en === 'object') {
		assert.ok(other !== null && typeof other === 'object' && !Array.isArray(other), `${lang}: ${path.join('.')} is not an object`);
		assert.deepEqual(keys(other), keys(en), `${lang}: ${path.join('.')} has different keys`);
		for (const k of keys(en)) walk([...path, k], (en as Record<string, unknown>)[k], (other as Record<string, unknown>)[k], lang);
		return;
	}
	assert.equal(typeof en, typeof other, `${lang}: ${path.join('.')} has a different type`);
	if (typeof en === 'string') {
		assert.equal(typeof other, 'string', `${lang}: ${path.join('.')} is not a string`);
		const text = other as string;
		assert.ok(text.length > 0, `${lang}: ${path.join('.')} is empty`);
		const ph = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
		assert.deepEqual(ph(text), ph(en), `${lang}: ${path.join('.')} has different placeholders`);
	}
}

const en = languages.en;
const others = Object.entries(languages).filter(([code]) => code !== 'en');
assert.ok(others.length === 4, 'there are four languages besides English');

for (const [code, text] of others) {
	test(`${code} has the same shape and placeholders as English`, () => {
		walk([], en, text, code);
	});
	test(`${code} has short meta text`, () => {
		assert.ok(text.meta.title.length <= 60, `meta.title is ${text.meta.title.length} characters`);
		assert.ok(text.meta.description.length <= 160, `meta.description is ${text.meta.description.length} characters`);
	});
}
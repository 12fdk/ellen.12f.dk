// Makes a first draft of a language with the local qwen and checks every string.
// A draft is NOT ready for the site: qwen turns meanings around now and then. Someone who knows the language must edit it.
//   node tools/translate.mjs da sv        (only makes files that are missing; --force makes them again)
// Needs vLLM: QWEN_URL, default http://host.docker.internal:8000/v1
import { existsSync, writeFileSync } from 'node:fs';
import en from '../src/i18n/en.ts';
import guides from '../src/i18n/pages/en.ts';
import { flatten, unflatten, problems } from './check-text.mjs';

const URL_ = `${process.env.QWEN_URL ?? 'http://host.docker.internal:8000/v1'}/chat/completions`;

// code: [language in English, own name, locale, what the game is called, the word for marble, notes]
const LANGS = {
	de: ['German', 'Deutsch', 'de-DE', 'Solitär Steckspiel', 'Kugel', 'Address the reader as "du".'],
	es: ['Spanish', 'Español', 'es-ES', 'Senku', 'ficha', 'Address the reader as "tú". Neutral Spanish for Spain and Latin America.'],
	fr: ['French', 'Français', 'fr-FR', 'solitaire à billes', 'bille', 'Address the reader as "vous".'],
	nl: ['Dutch', 'Nederlands', 'nl-NL', 'solo noble', 'knikker', 'Address the reader as "je".'],
	da: ['Danish', 'Dansk', 'da-DK', 'kuglesolitaire', 'kugle', 'Address the reader as "du". The board is "brættet", a jump is "et hop", to jump is "at hoppe", a hole is "et hul". Never split compound words.'],
	sv: ['Swedish', 'Svenska', 'sv-SE', 'kulsolitär', 'kula', 'Address the reader as "du". A board is "bräde", a jump is "hopp". Never split compound words.'],
	nb: ['Norwegian Bokmål', 'Norsk', 'nb-NO', 'kulesolitaire', 'kule', 'Address the reader as "du". A board is "brett", a jump is "hopp". Never split compound words, never use Danish spellings.'],
	fi: ['Finnish', 'Suomi', 'fi-FI', 'Peg Solitaire', 'kuula', 'Address the reader informally (sinä). A board is "lauta", a hole is "kolo", a jump is "hyppy".'],
	pt: ['Brazilian Portuguese', 'Português', 'pt-BR', 'Resta Um', 'bolinha', 'Address the reader as "você".'],
	it: ['Italian', 'Italiano', 'it-IT', 'solitario con le biglie', 'biglia', 'Address the reader as "tu". A board is "tavoliere", a hole is "buca", a jump is "salto".'],
	pl: ['Polish', 'Polski', 'pl-PL', 'Samotnik', 'kulka', 'Address the reader informally, without gendered past forms. A board is "plansza", a hole is "pole" or "otwór", a jump is "skok".'],
	cs: ['Czech', 'Čeština', 'cs-CZ', 'Solitér', 'kulička', 'A board is "deska", a hole is "jamka", a jump is "skok".'],
	sk: ['Slovak', 'Slovenčina', 'sk-SK', 'Solitér', 'gulôčka', 'A board is "doska", a hole is "jamka", a jump is "skok". Pure Slovak, no Czech words.'],
	hu: ['Hungarian', 'Magyar', 'hu-HU', 'szoliter', 'golyó', 'Address the reader as "te". A board is "tábla", a hole is "lyuk", a jump is "ugrás".'],
	ro: ['Romanian', 'Română', 'ro-RO', 'solitaire cu bile', 'bilă', 'Address the reader as "tu". A board is "tablă", a hole is "gaură", a jump is "săritură".'],
	hr: ['Croatian', 'Hrvatski', 'hr-HR', 'solitaire s kuglicama', 'kuglica', 'A board is "ploča", a hole is "rupa", a jump is "skok". Pure Croatian, not Serbian.'],
	sl: ['Slovenian', 'Slovenščina', 'sl-SI', 'solitaire s kroglicami', 'kroglica', 'A board is "plošča", a hole is "luknja", a jump is "skok".'],
	bg: ['Bulgarian', 'Български', 'bg-BG', 'солитер с топчета', 'топче', 'A board is "дъска", a hole is "дупка", a jump is "скок".'],
	el: ['Greek', 'Ελληνικά', 'el-GR', 'Peg Solitaire', 'μπίλια', 'A board is "ταμπλό", a hole is "τρύπα", a jump is "άλμα".'],
	tr: ['Turkish', 'Türkçe', 'tr-TR', 'Solo Test', 'bilye', 'Address the reader as "sen". A board is "tahta", a hole is "delik", a jump is "atlama".'],
	ru: ['Russian', 'Русский', 'ru-RU', 'солитер с шариками', 'шарик', 'Address the reader as "вы" in lower case. A board is "доска", a hole is "лунка", a jump is "прыжок".'],
	uk: ['Ukrainian', 'Українська', 'uk-UA', 'солітер з кульками', 'кулька', 'Address the reader as "ви" in lower case. A board is "дошка", a hole is "лунка", a jump is "стрибок". Pure Ukrainian, no Russian words.'],
	ca: ['Catalan', 'Català', 'ca-ES', 'Senku', 'bola', 'Address the reader as "tu". A board is "tauler", a hole is "forat", a jump is "salt".'],
	ja: ['Japanese', '日本語', 'ja-JP', 'ペグソリティア', 'ビー玉', 'Polite です・ます style. A board is 盤, a hole is 穴, a row is 段.'],
	ko: ['Korean', '한국어', 'ko-KR', '페그 솔리테어', '구슬', 'Polite 해요 style. A board is 판 or 보드, a hole is 구멍, a row is 줄.'],
	'zh-Hans': ['Simplified Chinese', '简体中文', 'zh-CN', '孔明棋', '弹珠', 'Mainland usage. A board is 棋盘, a hole is 孔, a jump is 跳. The game is also called 独立钻石棋.'],
	'zh-Hant': ['Traditional Chinese', '繁體中文', 'zh-TW', '孔明棋', '彈珠', 'Taiwan usage. A board is 棋盤, a hole is 洞, a jump is 跳. The game is also called 獨立鑽石棋.'],
	th: ['Thai', 'ไทย', 'th-TH', 'เพ็กโซลิแทร์', 'ลูกแก้ว', 'Friendly and neutral, no ครับ/ค่ะ. A board is กระดาน, a hole is หลุม, a jump is กระโดด.'],
	vi: ['Vietnamese', 'Tiếng Việt', 'vi-VN', 'Peg Solitaire', 'viên bi', 'Address the reader as "bạn". A board is "bàn", a hole is "lỗ", a jump is "bước nhảy".'],
	id: ['Indonesian', 'Bahasa Indonesia', 'id-ID', 'Peg Solitaire', 'kelereng', 'Address the reader as "kamu". A board is "papan", a hole is "lubang", a jump is "lompatan".'],
	ms: ['Malay', 'Bahasa Melayu', 'ms-MY', 'Peg Solitaire', 'guli', 'Address the reader as "anda". A board is "papan", a hole is "lubang", a jump is "lompatan". Malaysian, not Indonesian.'],
	hi: ['Hindi', 'हिन्दी', 'hi-IN', 'पेग सॉलिटेयर', 'कंचा', 'Address the reader as "आप". A board is बोर्ड, a hole is छेद, a jump is छलांग. In India the game is also called ब्रेनवीटा (Brainvita).'],
	bn: ['Bengali', 'বাংলা', 'bn-BD', 'পেগ সলিটেয়ার', 'মার্বেল', 'Address the reader as "আপনি". A board is বোর্ড, a hole is গর্ত, a jump is লাফ. The game is also called ব্রেইনভিটা (Brainvita).'],
	ar: ['Arabic', 'العربية', 'ar', 'سوليتير الكرات', 'كرة', 'Modern Standard Arabic. A board is لوحة, a hole is حفرة, a row is صف, a jump is قفزة.'],
	he: ['Hebrew', 'עברית', 'he-IL', 'סוליטר גולות', 'גולה', 'Address the reader in plural or neutral forms. A board is לוח, a hole is גומה, a row is שורה, a jump is קפיצה.'],
};

// Words that must be the same everywhere: puzzle | streak | the boards (triangle, arrow, English, European, diamond, plus, circle)
const TERMS = {
	de: 'Rätsel|Serie|Dreieck, Pfeil, Englisch, Europäisch, Raute, Plus, Kreis',
	es: 'reto|racha|Triángulo, Flecha, Inglés, Europeo, Rombo, Cruz, Círculo',
	fr: 'énigme|série|Triangle, Flèche, Anglais, Européen, Losange, Plus, Cercle',
	nl: 'puzzel|reeks|Driehoek, Pijl, Engels, Europees, Ruit, Plus, Cirkel',
	da: 'opgave|stime|Trekant, Pil, Engelsk, Europæisk, Rombe, Plus, Cirkel',
	sv: 'pussel|svit|Triangel, Pil, Engelsk, Europeisk, Romb, Plus, Cirkel',
	nb: 'oppgave|rekke|Trekant, Pil, Engelsk, Europeisk, Rombe, Pluss, Sirkel',
	fi: 'pulma|putki|Kolmio, Nuoli, Englantilainen, Eurooppalainen, Vinoneliö, Plus, Ympyrä',
	pt: 'desafio|sequência|Triângulo, Seta, Inglês, Europeu, Losango, Cruz, Círculo',
	it: 'sfida|serie|Triangolo, Freccia, Inglese, Europeo, Rombo, Croce, Cerchio',
	pl: 'zagadka|seria|Trójkąt, Strzałka, Angielska, Europejska, Romb, Plus, Koło',
	cs: 'hádanka|série|Trojúhelník, Šipka, Anglická, Evropská, Kosočtverec, Plus, Kruh',
	sk: 'hádanka|séria|Trojuholník, Šípka, Anglická, Európska, Kosoštvorec, Plus, Kruh',
	hu: 'feladvány|sorozat|Háromszög, Nyíl, Angol, Európai, Rombusz, Plusz, Kör',
	ro: 'provocare|serie|Triunghi, Săgeată, Englezească, Europeană, Romb, Plus, Cerc',
	hr: 'zagonetka|niz|Trokut, Strelica, Engleska, Europska, Romb, Plus, Krug',
	sl: 'uganka|niz|Trikotnik, Puščica, Angleška, Evropska, Romb, Plus, Krog',
	bg: 'задача|серия|Триъгълник, Стрелка, Английска, Европейска, Ромб, Плюс, Кръг',
	el: 'γρίφος|σερί|Τρίγωνο, Βέλος, Αγγλικό, Ευρωπαϊκό, Ρόμβος, Σταυρός, Κύκλος',
	tr: 'bulmaca|seri|Üçgen, Ok, İngiliz, Avrupa, Baklava, Artı, Daire',
	ru: 'задача|серия|Треугольник, Стрела, Английская, Европейская, Ромб, Плюс, Круг',
	uk: 'задача|серія|Трикутник, Стріла, Англійська, Європейська, Ромб, Плюс, Коло',
	ca: 'repte|ratxa|Triangle, Fletxa, Anglès, Europeu, Rombe, Creu, Cercle',
	ja: 'パズル|連続記録|三角形, 矢印, イギリス盤, ヨーロッパ盤, ひし形, プラス, 円形',
	ko: '퍼즐|연속 기록|삼각형, 화살표, 영국식, 유럽식, 마름모, 십자, 원형',
	'zh-Hans': '谜题|连续天数|三角形, 箭头, 英式, 欧式, 菱形, 十字, 圆形',
	'zh-Hant': '謎題|連續天數|三角形, 箭頭, 英式, 歐式, 菱形, 十字, 圓形',
	th: 'ปริศนา|สถิติเล่นต่อเนื่อง|สามเหลี่ยม, ลูกศร, อังกฤษ, ยุโรป, ข้าวหลามตัด, บวก, วงกลม',
	vi: 'câu đố|chuỗi ngày|Tam giác, Mũi tên, Kiểu Anh, Châu Âu, Hình thoi, Dấu cộng, Hình tròn',
	id: 'teka-teki|rentetan|Segitiga, Panah, Inggris, Eropa, Belah ketupat, Plus, Lingkaran',
	ms: 'teka-teki|rentetan|Segi tiga, Anak panah, Inggeris, Eropah, Berlian, Tambah, Bulatan',
	hi: 'पहेली|सिलसिला|त्रिकोण, तीर, इंग्लिश, यूरोपीय, हीरा, प्लस, वृत्त',
	bn: 'ধাঁধা|ধারা|ত্রিভুজ, তীর, ইংলিশ, ইউরোপীয়, হীরা, প্লাস, বৃত্ত',
	ar: 'لغز|سلسلة|المثلث, السهم, الإنجليزية, الأوروبية, المعيّن, الزائد, الدائرة',
	he: 'חידה|רצף|משולש, חץ, אנגלי, אירופי, מעוין, פלוס, עיגול',
};

async function ask(system, user, keys) {
	const properties = Object.fromEntries(keys.map((k) => [k, { type: 'string' }]));
	const r = await fetch(URL_, {
		method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(900_000),
		body: JSON.stringify({
			model: 'qwen', temperature: 0.3, max_tokens: 12000, chat_template_kwargs: { enable_thinking: false },
			response_format: { type: 'json_schema', json_schema: { name: 'texts', schema: { type: 'object', properties, required: keys, additionalProperties: false } } },
			messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
		}),
	});
	if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
	return JSON.parse((await r.json()).choices[0].message.content);
}

const rules = ([lang, , , game, marble, notes], [puzzle, streak, boards]) => `You translate the website of Ellen, a peg solitaire game for iPhone, from English into ${lang}. You are a native ${lang} copywriter who writes for people who have never seen the English text.

- Write natural, simple, correct ${lang}. Translate the meaning, not the words. Short sentences.
- The game is called "${game}". Use that name (inflected when needed) where English says "peg solitaire" or "peg game", also in titles: it is what people search for.
- A marble is "${marble}". Use the same words for marble, hole, board and jump everywhere.
- ${notes}
- A puzzle is "${puzzle}" and a streak is "${streak}". The seven boards (triangle, arrow, English, European, diamond, plus, circle) are called, in this order: ${boards}. Never leave their names in English.
- "Fewest" is the opposite of "most": "Fewest marbles you can leave" is the lowest number. A "solver" is a computer program that we used.
- "Move" and "jump" are different things: a move can be several jumps in a row with one marble.
- Keep {placeholders} exactly as they are. Numbers replace {n} and {best}: choose a wording that is right for every number, for example "Marbles left: {n}", when the noun changes form with the number. {shape} is the name of a board and can't be inflected.
- Write every number that is in digits in digits too (0-9 only). Keep all facts and names of people. "Ellen", "12F", "iPhone", "iOS", "App Store", "Wikipedia" and "Mercure galant" stay as they are.
- Never use a dash as punctuation. No exclamation marks unless English has one.
- Keys that end in "title" directly under a page or "meta" are search titles: at most 58 characters. Keys "description": at most 150 characters, and still a full sentence.
- "shapes" are names of boards on buttons: short, with a capital letter where that is natural.
Answer with JSON that has the same keys and only translated texts.`;

const chunksOf = (flat, size = 3200) => {
	const out = [{}]; let n = 0;
	for (const [k, v] of Object.entries(flat)) {
		if (n > size) { out.push({}); n = 0; }
		out.at(-1)[k] = v; n += v.length;
	}
	return out;
};

async function translate(code, source, glossary) {
	const info = LANGS[code], flat = flatten(source), done = {};
	const system = rules(info, TERMS[code].split('|')) + (glossary ? `\n\nThese texts are already on the site. Use the same words:\n${JSON.stringify(glossary)}` : '');
	for (const part of chunksOf(flat)) {
		let left = part;
		for (let round = 0; round < 6 && Object.keys(left).length; round++) {
			const why = round ? `\n\nYour last answer had these faults. Fix them:\n${Object.keys(left).map((k) => `${k}: ${problems(k, flat[k], done[k], code).join(', ')}. You wrote: ${done[k]}`).join('\n')}` : '';
			Object.assign(done, await ask(system, JSON.stringify(left) + why, Object.keys(left)));
			left = Object.fromEntries(Object.entries(left).filter(([k]) => problems(k, flat[k], done[k], code).length));
		}
	}
	const bad = Object.keys(flat).filter((k) => problems(k, flat[k], done[k], code).length);
	for (const k of bad) console.log(`${code} ${k}: ${problems(k, flat[k], done[k], code).join(', ')}: ${done[k]}`);
	return unflatten(done, source);
}

const write = (file, type, from, value) => writeFileSync(file, `import type { ${type} } from '${from}';\n\nexport default ${JSON.stringify(value, null, '\t').replace(/^(\t*)"(\w+)":/gm, '$1$2:')} satisfies ${type};\n`);

const args = process.argv.slice(2), force = args.includes('--force');
const queue = args.filter((a) => a !== '--force').length ? args.filter((a) => a !== '--force') : Object.keys(LANGS);
async function worker() {
	for (let code; (code = queue.shift());) {
		const t0 = Date.now(), [, name, locale] = LANGS[code];
		const front = `src/i18n/${code}.ts`, below = `src/i18n/pages/${code}.ts`;
		try {
			if (force || !existsSync(front)) {
				const { lang, name: _, locale: __, ...rest } = en;
				write(front, 'Text', './index.ts', { lang: code, name, locale, ...(await translate(code, rest)) });
			}
			if (force || !existsSync(below)) {
				const t = (await import(`../${front}?${Date.now()}`)).default;
				const { shapes, play, rules, boards, solve, daily, faq } = t;
				const glossary = { shapes, play, rules, boards, solve, daily, faq };
				write(below, 'Guides', '../index.ts', await translate(code, guides, glossary));
			}
			console.log(`${code} done in ${Math.round((Date.now() - t0) / 1000)} s`);
		} catch (e) { console.log(`${code} FAILED: ${e.message}`); }
	}
}
// Two at a time: other jobs use the same model
await Promise.all([worker(), worker()]);

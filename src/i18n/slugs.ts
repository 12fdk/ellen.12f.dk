// Addresses of the guides. NEVER change one after it is published: search engines and links use it.
// Languages without Latin letters use the English addresses.
import { SHAPES, type Shape } from '../game/rules.ts';

export const GUIDES = ['rules', ...SHAPES, 'impossible', 'daily', 'names'] as const;
export type Guide = (typeof GUIDES)[number];
export const isBoard = (g: Guide): g is Shape => (SHAPES as readonly string[]).includes(g);

// rules, impossible, daily, names, the word for solution, then the boards in the order of SHAPES
const WORDS: Record<string, string> = {
	en: 'how-to-play|why-not-one-marble|daily-puzzle|history-and-names|solution|triangle|arrow|english|european|diamond|plus|circle',
	de: 'spielregeln|warum-nicht-eine-kugel|taegliches-raetsel|geschichte-und-namen|loesung|dreieck|pfeil|englisch|europaeisch|raute|plus|kreis',
	es: 'como-jugar|por-que-no-una-ficha|reto-diario|historia-y-nombres|solucion|triangulo|flecha|ingles|europeo|rombo|cruz|circulo',
	fr: 'regles-du-jeu|pourquoi-pas-une-bille|defi-du-jour|histoire-et-noms|solution|triangle|fleche|anglais|europeen|losange|plus|cercle',
	nl: 'spelregels|waarom-niet-een-knikker|dagelijkse-puzzel|geschiedenis-en-namen|oplossing|driehoek|pijl|engels|europees|ruit|plus|cirkel',
	da: 'spilleregler|hvorfor-ikke-en-kugle|dagens-opgave|historie-og-navne|loesning|trekant|pil|engelsk|europaeisk|rombe|plus|cirkel',
	sv: 'spelregler|varfor-inte-en-kula|dagens-pussel|historia-och-namn|losning|triangel|pil|engelsk|europeisk|romb|plus|cirkel',
	nb: 'spilleregler|hvorfor-ikke-en-kule|dagens-oppgave|historie-og-navn|losning|trekant|pil|engelsk|europeisk|rombe|pluss|sirkel',
	fi: 'saannot|miksi-ei-yhta-kuulaa|paivan-pulma|historia-ja-nimet|ratkaisu|kolmio|nuoli|englantilainen|eurooppalainen|vinonelio|plus|ympyra',
	pt: 'como-jogar|por-que-nao-uma-bolinha|desafio-diario|historia-e-nomes|solucao|triangulo|seta|ingles|europeu|losango|cruz|circulo',
	it: 'come-si-gioca|perche-non-una-biglia|sfida-del-giorno|storia-e-nomi|soluzione|triangolo|freccia|inglese|europeo|rombo|croce|cerchio',
	pl: 'zasady-gry|dlaczego-nie-jedna-kulka|zagadka-dnia|historia-i-nazwy|rozwiazanie|trojkat|strzalka|angielska|europejska|romb|plus|kolo',
	cs: 'pravidla-hry|proc-ne-jedna-kulicka|denni-hadanka|historie-a-nazvy|reseni|trojuhelnik|sipka|anglicka|evropska|kosoctverec|plus|kruh',
	sk: 'pravidla-hry|preco-nie-jedna-gulocka|denna-hadanka|historia-a-nazvy|riesenie|trojuholnik|sipka|anglicka|europska|kosostvorec|plus|kruh',
	hu: 'jatekszabaly|miert-nem-egy-golyo|napi-feladvany|tortenet-es-nevek|megoldas|haromszog|nyil|angol|europai|rombusz|plusz|kor',
	ro: 'cum-se-joaca|de-ce-nu-o-bila|provocarea-zilei|istorie-si-nume|solutie|triunghi|sageata|englezeasca|europeana|romb|plus|cerc',
	hr: 'pravila-igre|zasto-ne-jedna-kuglica|dnevna-zagonetka|povijest-i-nazivi|rjesenje|trokut|strelica|engleska|europska|romb|plus|krug',
	sl: 'pravila-igre|zakaj-ne-ena-kroglica|dnevna-uganka|zgodovina-in-imena|resitev|trikotnik|puscica|angleska|evropska|romb|plus|krog',
	tr: 'nasil-oynanir|neden-tek-bilye-kalmaz|gunun-bulmacasi|tarihi-ve-adlari|cozum|ucgen|ok|ingiliz|avrupa|baklava|arti|daire',
	ca: 'com-es-juga|per-que-no-una-bola|repte-diari|historia-i-noms|solucio|triangle|fletxa|angles|europeu|rombe|creu|cercle',
	vi: 'cach-choi|vi-sao-khong-con-mot-bi|cau-do-hang-ngay|lich-su-va-ten-goi|loi-giai|tam-giac|mui-ten|kieu-anh|chau-au|hinh-thoi|dau-cong|hinh-tron',
	id: 'cara-bermain|mengapa-tidak-satu-kelereng|teka-teki-harian|sejarah-dan-nama|solusi|segitiga|panah|inggris|eropa|belah-ketupat|plus|lingkaran',
	ms: 'cara-bermain|mengapa-bukan-satu-guli|teka-teki-harian|sejarah-dan-nama|penyelesaian|segi-tiga|anak-panah|inggeris|eropah|berlian|tambah|bulatan',
};

export function slug(code: string, guide: Guide): string {
	const [rules, impossible, daily, names, solution, ...boards] = (WORDS[code] ?? WORDS.en).split('|');
	if (isBoard(guide)) return `${solution}-${boards[SHAPES.indexOf(guide)]}`;
	return { rules, impossible, daily, names }[guide];
}

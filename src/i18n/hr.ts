import type { Text } from './index.ts';

export default {
	lang: "hr",
	name: "Hrvatski",
	locale: "hr-HR",
	meta: {
		title: "Ellen: solitaire s kuglicama za iPhone, igraj i ovdje",
		description: "Igraj solitaire s kuglicama na drvenoj trokutastoj ploči. Ellen za iPhone ima sedam ploča i svaki dan novu zagonetku. Besplatno, bez oglasa, radi i offline.",
		imageAlt: "Ploča za solitaire od orahovine s jednom javorovom kuglicom u sredini"
	},
	nav: {
		rules: "Kako se igra",
		boards: "Ploče",
		daily: "Današnja ploča",
		get: "Preuzmi igru",
		skip: "Preskoči na ploču",
		language: "Jezik"
	},
	badge: "Preuzmi Ellen iz App Storea",
	hero: {
		title: "Neka ostane samo jedna kuglica",
		text: "Ellen je solitaire s kuglicama na sedam drvenih ploča. Isprobaj jednu ovdje, pa preuzmi besplatnu igru za iPhone."
	},
	shapes: {
		triangle: "Trokut",
		arrow: "Strelica",
		english: "Engleska",
		european: "Europska",
		diamond: "Romb",
		plus: "Plus",
		circle: "Krug"
	},
	play: {
		label: "Ploča {shape}, spremna za igru",
		start: "Dodirni kuglicu, a zatim praznu rupu.",
		leftOne: "Ostala je 1 kuglica",
		left: "Preostale kuglice: {n}",
		undo: "Poništi",
		hint: "Pomoć",
		hintsLeft: "Preostale pomoći: {n}",
		restart: "Nova igra",
		sound: "Zvuk",
		marble: "Red {row}, rupa {hole}: kuglica",
		empty: "Red {row}, rupa {hole}: prazno",
		target: "Red {row}, rupa {hole}: prazno, ovdje možeš skočiti",
		stuck: "Ta kuglica nema kamo skočiti.",
		blocked: "Tamo trenutno ne može skočiti nijedna kuglica.",
		perfect: "Savršeno. Na ovoj ploči nitko ne može bolje.",
		close: "Zamalo. Najbolji mogući rezultat ovdje je {best}.",
		over: "Nema više skokova. Najbolji mogući rezultat ovdje je {best}.",
		again: "Igraj ponovno",
		get: "Preuzmi besplatnu igru"
	},
	rules: {
		title: "Kako se igra solitaire s kuglicama",
		steps: [
			{
				title: "Skoči",
				text: "Preskoči susjednu kuglicu u praznu rupu."
			},
			{
				title: "Ukloni",
				text: "Ukloni kuglicu preko koje si skočio."
			},
			{
				title: "Ponavljaj",
				text: "Nastavi dok god neka kuglica može skočiti. Što ih manje ostane, to si bolje igrao."
			}
		]
	},
	boards: {
		title: "Sedam ploča koje treba svladati",
		text: "Na nekim pločama nikad ne može ostati samo jedna kuglica. Provjerili smo ih računalnim programom, pa znaš kako izgleda savršena igra.",
		holes: "Broj rupa: {n}",
		bestOne: "Najmanji mogući broj kuglica: 1",
		best: "Najmanji mogući broj kuglica: {best}",
		play: "Igraj: {shape}"
	},
	solve: {
		title: "Od 32 kuglice do jedne",
		text: "Ovo je savršena igra na engleskoj ploči. Listaj stranicu i prođi kroz 31 skok, unaprijed ili unatrag.",
		still: "Savršena igra na engleskoj ploči traje 31 skok i završava s jednom kuglicom u sredini.",
		unit: "u igri",
		unitOne: "u igri"
	},
	daily: {
		title: "Današnja ploča",
		text: "{date}: ploča {shape}, kuglice: {n}. U aplikaciji je danas ista zagonetka.",
		board: "{date}: ploča {shape}, kuglice: {n}.",
		wait: "Nova zagonetka svaki dan, ista ovdje i u aplikaciji.",
		streak: "Igraj je u aplikaciji i skupljaj dane u nizu.",
		play: "Igraj današnju ploču"
	},
	app: {
		title: "Što donosi aplikacija",
		items: [
			{
				title: "Niz koji vrijedi sačuvati",
				text: "Jedna nova zagonetka dnevno i brojač dana koje si igrao zaredom.",
				alt: "Zaslon dnevnog izazova s brojem kuglica, nizom i gumbom za igru"
			},
			{
				title: "Dokaz da napreduješ",
				text: "Grafovi pokazuju koliko ti kuglica ostaje, iz igre u igru.",
				alt: "Zaslon sa statistikom: najbolji rezultat, graf napretka i ukupni brojevi"
			},
			{
				title: "Ploča koju osjećaš",
				text: "Svaki skok osjetiš kao lagani dodir i čuješ ga.",
				alt: "Zaslon nakon savršene igre s jednom kuglicom"
			}
		],
		free: "Besplatno. Bez oglasa. Bez kupnji u aplikaciji. Radi bez interneta.",
		needs: "Za iPhone s iOS 17 ili novijim."
	},
	names: {
		title: "Možda je znaš pod drugim imenom",
		list: [
			"Solitaire s kuglicama",
			"Peg solitaire",
			"Marble solitaire",
			"Senku",
			"Brainvita",
			"Solo noble",
			"Steckhalma"
		],
		text: "Igra je stara više od 300 godina. Francuski časopis Mercure galant objavio je ploču, pravila i nekoliko zagonetki u kolovozu 1697.",
		source: "Izvor: Wikipedia"
	},
	faq: {
		title: "Pitanja o solitaireu s kuglicama",
		items: [
			{
				q: "Što je solitaire s kuglicama?",
				a: "Solitaire s kuglicama je igra na ploči za jednog igrača. Kuglicama ili klinovima preskačeš druge i uklanjaš one koje preskočiš. Cilj je da ih ostane što manje, najbolje samo jedna."
			},
			{
				q: "Može li na svakoj ploči ostati samo jedna kuglica?",
				a: "Ne. S početnim rupama koje koristi Ellen, jedna kuglica može ostati na engleskoj ploči te na pločama Trokut i Plus. Najbolji mogući rezultat su dvije kuglice na europskoj ploči te na pločama Romb i Krug, a tri na ploči Strelica."
			},
			{
				q: "Koliko skokova ima savršena igra?",
				a: "Na engleskoj ploči treba 31 skok da od 32 kuglice ostane jedna. Na trokutu s 15 rupa treba ih 13. Svaki skok uklanja jednu kuglicu."
			},
			{
				q: "Kako pobijediti u igri trokut s kuglicama?",
				a: "Počni s praznom gornjom rupom i napravi 13 skokova a da ne zapneš. Na ovoj stranici možeš tražiti pomoć: na trokutu ona provjerava sve moguće igre, pa ti pokazuje skok nakon kojeg je najbolji rezultat još uvijek moguć."
			},
			{
				q: "Je li Ellen besplatan?",
				a: "Da. Ellen se preuzima besplatno, nema oglasa ni kupnji u aplikaciji."
			},
			{
				q: "Radi li Ellen bez interneta?",
				a: "Da. Svih sedam ploča i dnevna zagonetka rade bez interneta."
			}
		]
	},
	end: {
		title: "A sad probaj s 32 kuglice",
		text: "Engleska ploča čeka te u aplikaciji, uz još šest drugih i novu zagonetku svaki dan."
	},
	footer: {
		made: "Izradio 12F u Danskoj",
		site: "O tvrtki 12F i podrška"
	}
} satisfies Text;

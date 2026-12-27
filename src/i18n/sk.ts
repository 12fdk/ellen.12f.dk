import type { Text } from './index.ts';

export default {
	lang: "sk",
	name: "Slovenčina",
	locale: "sk-SK",
	meta: {
		title: "Ellen: hra Solitér pre iPhone, zahraj si ju aj tu",
		description: "Zahraj si Solitér s guľôčkami na drevenej trojuholníkovej doske priamo tu. Ellen pre iPhone má sedem dosiek a každý deň nový hlavolam. Zadarmo a bez reklám.",
		imageAlt: "Orechová doska na Solitér s jedinou javorovou guľôčkou v strede"
	},
	nav: {
		rules: "Ako hrať",
		boards: "Dosky",
		daily: "Dnešná doska",
		get: "Stiahnuť",
		skip: "Preskočiť na dosku",
		language: "Jazyk"
	},
	badge: "Stiahnite si Ellen v App Store",
	hero: {
		title: "Nechajte jedinú guľôčku",
		text: "Ellen je Solitér s guľôčkami na siedmich drevených doskách. Jednu si vyskúšajte tu a potom si stiahnite bezplatnú hru pre iPhone."
	},
	shapes: {
		triangle: "Trojuholník",
		arrow: "Šípka",
		english: "Anglická",
		european: "Európska",
		diamond: "Kosoštvorec",
		plus: "Plus",
		circle: "Kruh"
	},
	play: {
		label: "Doska {shape}, pripravená na hru",
		start: "Ťuknite na guľôčku a potom na prázdnu jamku.",
		leftOne: "Zostáva 1 guľôčka",
		left: "Zostávajúce guľôčky: {n}",
		undo: "Späť",
		hint: "Pomôcka",
		hintsLeft: "Zostávajúce pomôcky: {n}",
		restart: "Nová hra",
		sound: "Zvuk",
		marble: "Riadok {row}, jamka {hole}: guľôčka",
		empty: "Riadok {row}, jamka {hole}: prázdna",
		target: "Riadok {row}, jamka {hole}: prázdna, sem môžete skočiť",
		stuck: "Táto guľôčka nemá kam skočiť.",
		blocked: "Teraz tam nemôže skočiť žiadna guľôčka.",
		perfect: "Dokonalé. Na tejto doske sa lepšie hrať nedá.",
		close: "Chýbalo len málo. Najmenší možný počet guľôčok je tu {best}.",
		over: "Ďalšie skoky už nie sú možné. Najmenší možný počet guľôčok je tu {best}.",
		again: "Zahrať znova",
		get: "Stiahnuť hru zadarmo"
	},
	rules: {
		title: "Ako hrať Solitér s guľôčkami",
		steps: [
			{
				title: "Skočte",
				text: "Preskočte guľôčkou susednú guľôčku do prázdnej jamky."
			},
			{
				title: "Odoberte",
				text: "Odoberte guľôčku, ktorú ste preskočili."
			},
			{
				title: "Opakujte",
				text: "Pokračujte, kým sa dá skákať. Čím menej guľôčok zostane, tým lepšie ste hrali."
			}
		]
	},
	boards: {
		title: "Sedem dosiek, ktoré treba pokoriť",
		text: "Na niektorých doskách nikdy nemôže zostať jediná guľôčka. Prehľadali sme ich programom, takže viete, čo je dokonalá hra.",
		holes: "Počet jamiek: {n}",
		bestOne: "Najlepší možný výsledok: 1 guľôčka",
		best: "Najmenší možný počet guľôčok: {best}",
		play: "Hrať: {shape}"
	},
	solve: {
		title: "Z 32 guľôčok na jednu",
		text: "Toto je dokonalá hra na anglickej doske. Posúvaním stránky prejdete jej 31 skokov, dopredu aj dozadu.",
		still: "Dokonalá hra na anglickej doske má 31 skokov a končí sa jednou guľôčkou v strede.",
		unit: "v hre",
		unitOne: "v hre"
	},
	daily: {
		title: "Dnešná doska",
		text: "{date}: doska {shape}, guľôčky: {n}. V aplikácii je dnes rovnaký hlavolam.",
		board: "{date}: doska {shape}, guľôčky: {n}.",
		wait: "Každý deň nový hlavolam, rovnaký tu aj v aplikácii.",
		streak: "Hrajte ho v aplikácii a budujte si sériu.",
		play: "Zahrať dnešnú dosku"
	},
	app: {
		title: "Čo má aplikácia navyše",
		items: [
			{
				title: "Séria, ktorú sa oplatí udržať",
				text: "Každý deň jeden nový hlavolam a počet dní, ktoré ste hrali po sebe.",
				alt: "Obrazovka dennej výzvy s počtom guľôčok, sériou a tlačidlom na spustenie hry"
			},
			{
				title: "Dôkaz, že sa zlepšujete",
				text: "Grafy ukazujú, koľko guľôčok vám zostáva, hra po hre.",
				alt: "Obrazovka štatistík s najlepším výsledkom, grafom pokroku a súhrnmi"
			},
			{
				title: "Doska, ktorú cítite",
				text: "Každý skok pocítite ako jemné ťuknutie a aj ho budete počuť.",
				alt: "Obrazovka po dokonalej hre s jedinou zostávajúcou guľôčkou"
			}
		],
		free: "Zadarmo. Bez reklám. Bez nákupov v aplikácii. Funguje offline.",
		needs: "Pre iPhone s iOS 17 alebo novším."
	},
	names: {
		title: "Možno túto hru poznáte pod iným názvom",
		list: [
			"Solitér",
			"Peg solitaire",
			"Marble solitaire",
			"Senku",
			"Brainvita",
			"Solo noble",
			"Steckhalma"
		],
		text: "Hra má viac než 300 rokov. Francúzsky časopis Mercure galant uverejnil dosku, pravidlá a niekoľko hlavolamov v auguste 1697.",
		source: "Zdroj: Wikipedia"
	},
	faq: {
		title: "Otázky o hre Solitér",
		items: [
			{
				q: "Čo je Solitér s guľôčkami?",
				a: "Solitér je dosková hra pre jedného hráča. Guľôčkami alebo kolíkmi preskakujete iné a tie preskočené odoberáte. Cieľom je, aby ich zostalo čo najmenej, ideálne jediná."
			},
			{
				q: "Dá sa na každej doske skončiť s jednou guľôčkou?",
				a: "Nie. Pri začiatočných jamkách, ktoré používa Ellen, môže jedna guľôčka zostať na anglickej doske a na doskách Trojuholník a Plus. Najlepší možný výsledok sú dve guľôčky na európskej doske a na doskách Kosoštvorec a Kruh a tri na doske Šípka."
			},
			{
				q: "Koľko skokov má dokonalá hra?",
				a: "Na anglickej doske treba 31 skokov, aby z 32 guľôčok zostala jediná. Na trojuholníku s 15 jamkami ich treba 13. Každý skok odstráni jednu guľôčku."
			},
			{
				q: "Ako vyhrať hru trojuholník s kolíkmi?",
				a: "Začnite s prázdnou hornou jamkou a urobte 13 skokov bez toho, aby ste uviazli. Na tejto stránke môžete využiť pomôcky: na trojuholníku zohľadňujú všetky možné hry, takže vám ukážu skok, po ktorom je najlepší výsledok stále možný."
			},
			{
				q: "Je Ellen zadarmo?",
				a: "Áno. Ellen si stiahnete zadarmo, nezobrazuje reklamy a nemá žiadne nákupy v aplikácii."
			},
			{
				q: "Funguje Ellen bez internetu?",
				a: "Áno. Všetkých sedem dosiek aj denný hlavolam fungujú offline."
			}
		]
	},
	end: {
		title: "A teraz skúste 32 guľôčok",
		text: "V aplikácii čaká anglická doska a s ňou šesť ďalších. Každý deň pribudne nový hlavolam."
	},
	footer: {
		made: "Vyrobené v Dánsku spoločnosťou 12F",
		site: "O spoločnosti 12F a podpora"
	}
} satisfies Text;

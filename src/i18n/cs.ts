import type { Text } from './index.ts';

export default {
	lang: "cs",
	name: "Čeština",
	locale: "cs-CZ",
	meta: {
		title: "Ellen: solitér pro iPhone, zahrajte si i online",
		description: "Zahrajte si solitér s kuličkami na dřevěné trojúhelníkové desce. Ellen pro iPhone má 7 desek a každý den novou hádanku. Zdarma, bez reklam, i offline.",
		imageAlt: "Ořechová deska na solitér s jedinou javorovou kuličkou uprostřed"
	},
	nav: {
		rules: "Jak hrát",
		boards: "Desky",
		daily: "Dnešní deska",
		get: "Stáhnout hru",
		skip: "Přejít na desku",
		language: "Jazyk"
	},
	badge: "Stáhnout Ellen v App Store",
	hero: {
		title: "Nechte jen jednu kuličku",
		text: "Ellen je solitér na sedmi dřevěných deskách. Vyzkoušejte si jednu tady a pak si stáhněte bezplatnou hru pro iPhone."
	},
	shapes: {
		triangle: "Trojúhelník",
		arrow: "Šipka",
		english: "Anglická",
		european: "Evropská",
		diamond: "Kosočtverec",
		plus: "Plus",
		circle: "Kruh"
	},
	play: {
		label: "Deska {shape}, připravena ke hře",
		start: "Klepněte na kuličku a pak na prázdnou jamku.",
		leftOne: "Zbývá 1 kulička",
		left: "Zbývající kuličky: {n}",
		undo: "Zpět",
		hint: "Nápověda",
		hintsLeft: "Zbývající nápovědy: {n}",
		restart: "Nová hra",
		sound: "Zvuk",
		marble: "Řada {row}, jamka {hole}: kulička",
		empty: "Řada {row}, jamka {hole}: prázdná",
		target: "Řada {row}, jamka {hole}: prázdná, sem můžete skočit",
		stuck: "Tahle kulička nemá kam skočit.",
		blocked: "Teď tam žádná kulička skočit nemůže.",
		perfect: "Perfektní. Na téhle desce to nikdo nezahraje lépe.",
		close: "Těsně vedle. Nejlepší možný výsledek je tady {best}.",
		over: "Už nelze skočit. Nejlepší možný výsledek je tady {best}.",
		again: "Hrát znovu",
		get: "Stáhnout hru zdarma"
	},
	rules: {
		title: "Jak hrát solitér",
		steps: [
			{
				title: "Skočte",
				text: "Přeskočte kuličkou sousední kuličku do prázdné jamky."
			},
			{
				title: "Seberte",
				text: "Kuličku, kterou jste přeskočili, odeberte z desky."
			},
			{
				title: "Opakujte",
				text: "Hrajte, dokud lze skákat. Čím méně kuliček zůstane, tím lépe jste hráli."
			}
		]
	},
	boards: {
		title: "Sedm desek k pokoření",
		text: "Na některých deskách nelze nikdy skončit s jedinou kuličkou. Prošli jsme je programem, takže víte, co je perfektní partie.",
		holes: "Jamky: {n}",
		bestOne: "Nejméně kuliček na konci: 1",
		best: "Nejméně kuliček na konci: {best}",
		play: "Hrát: {shape}"
	},
	solve: {
		title: "Z 32 kuliček na jednu",
		text: "Tohle je perfektní partie na anglické desce. Posouváním stránky přehrajete jejích 31 skoků, dopředu i zpět.",
		still: "Perfektní partie na anglické desce má 31 skoků a končí jednou kuličkou uprostřed.",
		unit: "na desce",
		unitOne: "kulička na desce"
	},
	daily: {
		title: "Dnešní deska",
		text: "{date}: deska {shape} s {n} kuličkami. V aplikaci dnes najdete stejnou hádanku.",
		board: "{date}: deska {shape} s {n} kuličkami.",
		wait: "Každý den nová hádanka, tady i v aplikaci stejná.",
		streak: "Hrajte v aplikaci a budujte si sérii.",
		play: "Zahrát dnešní desku"
	},
	app: {
		title: "Co přidává aplikace",
		items: [
			{
				title: "Série, kterou stojí za to udržet",
				text: "Jedna nová hádanka denně a počítadlo dní, které jste odehráli v řadě.",
				alt: "Obrazovka denní výzvy s počtem kuliček, sérií a tlačítkem pro hraní"
			},
			{
				title: "Důkaz, že se zlepšujete",
				text: "Grafy ukazují, kolik kuliček vám zůstává, partii po partii.",
				alt: "Obrazovka statistik s nejlepším výsledkem, grafem pokroku a souhrny"
			},
			{
				title: "Deska, kterou cítíte",
				text: "Každý skok ucítíte jako lehké klepnutí a také ho uslyšíte.",
				alt: "Obrazovka po perfektní partii s jedinou kuličkou"
			}
		],
		free: "Zdarma. Bez reklam. Bez nákupů v aplikaci. Funguje offline.",
		needs: "Pro iPhone s iOS 17 nebo novějším."
	},
	names: {
		title: "Možná tu hru znáte pod jiným jménem",
		list: [
			"Solitér",
			"Peg solitaire",
			"Marble solitaire",
			"Senku",
			"Brainvita",
			"Solo noble",
			"Steckhalma"
		],
		text: "Hře je přes 300 let. Francouzský časopis Mercure galant otiskl desku, pravidla a několik hádanek v srpnu 1697.",
		source: "Zdroj: Wikipedia"
	},
	faq: {
		title: "Otázky o solitéru",
		items: [
			{
				q: "Co je solitér?",
				a: "Solitér je desková hra pro jednoho hráče. Kuličkami nebo kolíky se přeskakují sousední a přeskočené se odebírají. Cílem je, aby jich zůstalo co nejméně, ideálně jediný."
			},
			{
				q: "Dá se na každé desce skončit s jednou kuličkou?",
				a: "Ne. S výchozími jamkami, které používá Ellen, mohou s jednou kuličkou skončit desky Anglická, Trojúhelník a Plus. Nejlepší výsledek jsou 2 kuličky na deskách Evropská, Kosočtverec a Kruh a 3 na desce Šipka."
			},
			{
				q: "Kolik skoků má perfektní partie?",
				a: "Na anglické desce je potřeba 31 skoků, aby z 32 kuliček zbyla jedna. Na trojúhelníku s 15 jamkami jich stačí 13. Každý skok odebere jednu kuličku."
			},
			{
				q: "Jak vyhrát solitér na trojúhelníku?",
				a: "Začněte s prázdnou horní jamkou a udělejte 13 skoků, aniž byste se zasekli. Na této stránce můžete využít nápovědu: u trojúhelníku projde všechny možné partie, takže ukáže skok, po kterém je nejlepší výsledek stále dosažitelný."
			},
			{
				q: "Je Ellen zdarma?",
				a: "Ano. Ellen si stáhnete zdarma, nezobrazuje reklamy a nemá žádné nákupy v aplikaci."
			},
			{
				q: "Funguje Ellen bez internetu?",
				a: "Ano. Všech 7 desek i denní hádanka fungují offline."
			}
		]
	},
	end: {
		title: "A teď to zkuste se 32",
		text: "V aplikaci čeká anglická deska, šest dalších a každý den nová hádanka."
	},
	footer: {
		made: "Vyrobeno v Dánsku společností 12F",
		site: "O 12F a podpora"
	}
} satisfies Text;

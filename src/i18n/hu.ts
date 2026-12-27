import type { Text } from './index.ts';

export default {
	lang: "hu",
	name: "Magyar",
	locale: "hu-HU",
	meta: {
		title: "Ellen: szoliter játék iPhone-ra, próbáld ki itt",
		description: "Szoliterezz háromszög alakú fatáblán itt a böngészőben. Az iPhone-os Ellen hét táblát és naponta új feladványt kínál. Ingyenes, reklámmentes, offline is.",
		imageAlt: "Diófa szoliter tábla, a közepén egyetlen juharfa golyóval"
	},
	nav: {
		rules: "Játékszabály",
		boards: "Táblák",
		daily: "Mai tábla",
		get: "Letöltés",
		skip: "Ugrás a táblához",
		language: "Nyelv"
	},
	badge: "Töltsd le az Ellent az App Store-ból",
	hero: {
		title: "Csak egy golyó maradjon",
		text: "Az Ellen golyós szoliter hét fatáblán. Próbáld ki az egyiket itt, aztán töltsd le az ingyenes játékot iPhone-ra."
	},
	shapes: {
		triangle: "Háromszög",
		arrow: "Nyíl",
		english: "Angol",
		european: "Európai",
		diamond: "Rombusz",
		plus: "Plusz",
		circle: "Kör"
	},
	play: {
		label: "{shape} tábla, indulhat a játék",
		start: "Koppints egy golyóra, majd egy üres lyukra.",
		leftOne: "1 golyó maradt",
		left: "Maradt golyók: {n}",
		undo: "Visszavonás",
		hint: "Segítség",
		hintsLeft: "Hátralévő segítségek: {n}",
		restart: "Új játék",
		sound: "Hang",
		marble: "{row}. sor, {hole}. lyuk: golyó",
		empty: "{row}. sor, {hole}. lyuk: üres",
		target: "{row}. sor, {hole}. lyuk: üres, ide ugorhatsz",
		stuck: "Ez a golyó sehova sem tud ugrani.",
		blocked: "Oda most egyik golyó sem tud ugrani.",
		perfect: "Tökéletes. Ezen a táblán ennél jobbat senki sem érhet el.",
		close: "Majdnem. Itt a lehető legjobb eredmény: {best}.",
		over: "Nincs több ugrás. Itt a lehető legjobb eredmény: {best}.",
		again: "Még egyszer",
		get: "Töltsd le az ingyenes játékot"
	},
	rules: {
		title: "Szoliter játékszabály",
		steps: [
			{
				title: "Ugrás",
				text: "Ugord át egy golyóval a szomszédos golyót, és érkezz egy üres lyukba."
			},
			{
				title: "Levétel",
				text: "Vedd le az átugrott golyót."
			},
			{
				title: "Ismétlés",
				text: "Folytasd, amíg van golyó, amelyik ugrani tud. Minél kevesebb marad, annál jobban játszottál."
			}
		]
	},
	boards: {
		title: "Hét tábla, amely kihívás elé állít",
		text: "Van, amelyiken lehetetlen egyetlen golyóval végezni. A táblákat programmal végigvizsgáltuk, így tudod, mi számít tökéletes játéknak.",
		holes: "Lyukak száma: {n}",
		bestOne: "A lehető legjobb: 1 golyó",
		best: "A lehető legjobb: {best} golyó",
		play: "Játék: {shape}"
	},
	solve: {
		title: "32 golyóból egy",
		text: "Ez egy tökéletes játék az angol táblán. Görgess, és lépkedj végig a 31 ugráson előre vagy visszafelé.",
		still: "Az angol táblán a tökéletes játék 31 ugrásból áll, és egyetlen golyóval, középen ér véget.",
		unit: "golyó maradt",
		unitOne: "golyó maradt"
	},
	daily: {
		title: "Mai tábla",
		text: "{date}: {shape} tábla, golyók száma: {n}. Az appban ma ugyanez a feladvány.",
		board: "{date}: {shape} tábla, golyók száma: {n}.",
		wait: "Minden nap új feladvány, ugyanaz itt és az appban.",
		streak: "Játszd az appban, és építs napi sorozatot.",
		play: "Játszd a mai táblát"
	},
	app: {
		title: "Mit tud még az app",
		items: [
			{
				title: "Sorozat, amit érdemes megtartani",
				text: "Naponta egy új feladvány, és az app számolja, hány napja játszol egymás után.",
				alt: "A napi kihívás képernyője a golyók számával, a sorozattal és a játék gombbal"
			},
			{
				title: "Bizonyíték, hogy fejlődsz",
				text: "Diagramok mutatják, játékról játékra hány golyót hagysz a táblán.",
				alt: "A statisztika képernyője a legjobb eredménnyel, a fejlődés diagramjával és az összesítőkkel"
			},
			{
				title: "Tábla, amit érezni is lehet",
				text: "Minden ugrást finom koppanásként érzel, és hallod is.",
				alt: "A képernyő egy tökéletes játék után, egyetlen megmaradt golyóval"
			}
		],
		free: "Ingyenes. Reklámmentes. Appon belüli vásárlás nélkül. Offline is működik.",
		needs: "iPhone-ra, iOS 17 vagy újabb rendszerrel."
	},
	names: {
		title: "Talán más néven ismered",
		list: [
			"Szoliter",
			"Golyószoliter",
			"Senku",
			"Brainvita",
			"Solo noble",
			"Steckhalma",
			"Solitaire à pions"
		],
		text: "A játék több mint 300 éves. A Mercure galant francia magazin 1697 augusztusában nyomtatta le a táblát, a szabályokat és néhány feladványt.",
		source: "Forrás: Wikipedia"
	},
	faq: {
		title: "Kérdések a szoliterről",
		items: [
			{
				q: "Mi a szoliter?",
				a: "A szoliter egyszemélyes táblás játék. A golyókkal vagy pálcikákkal egymást ugrod át, és az átugrottakat leveszed. A cél, hogy a lehető legkevesebb maradjon, ideális esetben egyetlenegy."
			},
			{
				q: "Minden táblán maradhat egyetlen golyó?",
				a: "Nem. Az Ellenben használt kezdőlyukakkal az angol, a Háromszög és a Plusz táblán maradhat egy golyó. Az európai, a Rombusz és a Kör táblán a lehető legjobb eredmény kettő, a Nyíl táblán három."
			},
			{
				q: "Hány ugrásból áll egy tökéletes játék?",
				a: "Az angol táblán 31 ugrás kell, hogy 32 golyóból egy maradjon. A 15 lyukú háromszögön 13. Minden ugrás egy golyót vesz le."
			},
			{
				q: "Hogyan lehet megnyerni a háromszög szolitert?",
				a: "Kezdj üres felső lyukkal, és csinálj meg 13 ugrást elakadás nélkül. Ezen az oldalon kérhetsz segítséget: a háromszögön a segítség minden lehetséges játékot megvizsgál, így olyan ugrást mutat, amely után még elérhető a legjobb eredmény."
			},
			{
				q: "Ingyenes az Ellen?",
				a: "Igen. Az Ellen ingyenesen letölthető, nincs benne reklám és appon belüli vásárlás sem."
			},
			{
				q: "Működik az Ellen internet nélkül?",
				a: "Igen. Mind a hét tábla és a napi feladvány offline is működik."
			}
		]
	},
	end: {
		title: "Most próbáld meg 32 golyóval",
		text: "Az angol tábla az appban vár, hat másikkal és minden nap egy új feladvánnyal együtt."
	},
	footer: {
		made: "Dániában készítette a 12F",
		site: "A 12F-ről és támogatás"
	}
} satisfies Text;

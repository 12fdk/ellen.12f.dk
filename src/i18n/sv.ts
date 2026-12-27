import type { Text } from './index.ts';

export default {
	lang: "sv",
	name: "Svenska",
	locale: "sv-SE",
	meta: {
		title: "Ellen: solitär med kulor för iPhone, spela här",
		description: "Spela solitär med kulor på ett trekantigt träbräde direkt här. Ellen för iPhone har sju bräden och ett nytt pussel varje dag. Gratis, reklamfritt, offline.",
		imageAlt: "Ett solitärbräde i valnöt med en enda kula av lönn kvar i mitten"
	},
	nav: {
		rules: "Regler",
		boards: "Bräden",
		daily: "Dagens bräde",
		get: "Hämta spelet",
		skip: "Gå till brädet",
		language: "Språk"
	},
	badge: "Hämta Ellen i App Store",
	hero: {
		title: "Lämna bara en kula kvar",
		text: "Ellen är solitär med kulor på sju träbräden. Prova ett här och hämta sedan gratisspelet till iPhone."
	},
	shapes: {
		triangle: "Triangel",
		arrow: "Pil",
		english: "Engelskt",
		european: "Europeiskt",
		diamond: "Romb",
		plus: "Plus",
		circle: "Cirkel"
	},
	play: {
		label: "Bräde: {shape}. Redo att spela",
		start: "Tryck på en kula och sedan på ett tomt hål.",
		leftOne: "1 kula kvar",
		left: "Kulor kvar: {n}",
		undo: "Ångra",
		hint: "Tips",
		hintsLeft: "Tips kvar: {n}",
		restart: "Nytt spel",
		sound: "Ljud",
		marble: "Rad {row}, hål {hole}: kula",
		empty: "Rad {row}, hål {hole}: tomt",
		target: "Rad {row}, hål {hole}: tomt, du kan hoppa hit",
		stuck: "Den kulan kan inte hoppa någonstans.",
		blocked: "Ingen kula kan hoppa dit just nu.",
		perfect: "Perfekt. Ingen kan göra det bättre på det här brädet.",
		close: "Så nära. Minsta möjliga antal kulor här är {best}.",
		over: "Inga hopp kvar. Minsta möjliga antal kulor här är {best}.",
		again: "Spela igen",
		get: "Hämta gratisspelet"
	},
	rules: {
		title: "Så spelar du solitär med kulor",
		steps: [
			{
				title: "Hoppa",
				text: "Låt en kula hoppa över grannkulan och ner i ett tomt hål."
			},
			{
				title: "Ta bort",
				text: "Ta bort kulan som du hoppade över."
			},
			{
				title: "Upprepa",
				text: "Fortsätt tills ingen kula kan hoppa. Ju färre kulor som är kvar, desto bättre har du spelat."
			}
		]
	},
	boards: {
		title: "Sju bräden att klara",
		text: "Vissa bräden kan aldrig sluta med en enda kula. Vi har räknat igenom dem med ett datorprogram, så att du vet vad ett perfekt spel är.",
		holes: "Hål: {n}",
		bestOne: "Bästa möjliga: 1 kula",
		best: "Bästa möjliga: {best} kulor",
		play: "Spela: {shape}"
	},
	solve: {
		title: "Från 32 kulor till en",
		text: "Det här är ett perfekt spel på det engelska brädet. Skrolla för att spela upp de 31 hoppen, framåt eller bakåt.",
		still: "Ett perfekt spel på det engelska brädet tar 31 hopp och slutar med en kula i mitten.",
		unit: "kulor kvar",
		unitOne: "kula kvar"
	},
	daily: {
		title: "Dagens bräde",
		text: "{date}: {n} kulor på brädet {shape}. Appen har samma pussel i dag.",
		board: "{date}: {n} kulor på brädet {shape}.",
		wait: "Ett nytt pussel varje dag, samma här som i appen.",
		streak: "Spela det i appen och bygg upp en svit.",
		play: "Spela dagens bräde"
	},
	app: {
		title: "Det här får du i appen",
		items: [
			{
				title: "En svit att hålla vid liv",
				text: "Ett nytt pussel om dagen och en räknare som visar hur många dagar i rad du har spelat.",
				alt: "Skärmen för dagens utmaning med antalet kulor, sviten och en spelknapp"
			},
			{
				title: "Se att du blir bättre",
				text: "Diagram visar hur många kulor du har kvar, spel för spel.",
				alt: "Statistikskärmen med bästa resultat, ett diagram över din utveckling och totalsiffror"
			},
			{
				title: "Ett bräde som du kan känna",
				text: "Du känner varje hopp som en lätt knackning, och du hör det också.",
				alt: "Skärmen efter ett perfekt spel med en kula kvar"
			}
		],
		free: "Gratis. Ingen reklam. Inga köp i appen. Fungerar offline.",
		needs: "För iPhone med iOS 17 eller senare."
	},
	names: {
		title: "Du kanske känner det under ett annat namn",
		list: [
			"Solitär",
			"Solitärspel",
			"Kulsolitär",
			"Peg solitaire",
			"Senku",
			"Brainvita",
			"Solo noble"
		],
		text: "Spelet är över 300 år gammalt. Den franska tidskriften Mercure galant tryckte brädet, reglerna och några pussel i augusti 1697.",
		source: "Källa: Wikipedia"
	},
	faq: {
		title: "Frågor om solitär med kulor",
		items: [
			{
				q: "Vad är solitär med kulor?",
				a: "Solitär är ett brädspel för en person. Du hoppar med kulor eller pinnar över varandra och tar bort dem som du hoppar över. Målet är att ha så få kvar som möjligt, helst bara en."
			},
			{
				q: "Kan alla bräden sluta med en kula?",
				a: "Nej. Med de starthål som Ellen använder kan brädena Engelskt, Triangel och Plus sluta med en kula. Det bästa möjliga resultatet är två kulor på Europeiskt, Romb och Cirkel och tre på Pil."
			},
			{
				q: "Hur många hopp tar ett perfekt spel?",
				a: "På det engelska brädet krävs 31 hopp för att gå från 32 kulor till en. På triangeln med 15 hål krävs det 13. Varje hopp tar bort en kula."
			},
			{
				q: "Hur vinner man trekantssolitären?",
				a: "Börja med det översta hålet tomt och gör 13 hopp utan att köra fast. Här på sidan kan du få tips: på triangeln räknar de igenom alla möjliga spel, så att de visar ett hopp som håller vägen öppen till det bästa resultatet."
			},
			{
				q: "Är Ellen gratis?",
				a: "Ja. Ellen är gratis att ladda ner, visar ingen reklam och har inga köp i appen."
			},
			{
				q: "Fungerar Ellen utan internet?",
				a: "Ja. Alla sju bräden och det dagliga pusslet fungerar offline."
			}
		]
	},
	end: {
		title: "Prova nu med 32 kulor",
		text: "Det engelska brädet väntar i appen, tillsammans med sex andra och ett nytt pussel varje dag."
	},
	footer: {
		made: "Gjort i Danmark av 12F",
		site: "Om 12F och support"
	}
} satisfies Text;

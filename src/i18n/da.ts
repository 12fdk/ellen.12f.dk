import type { Text } from './index.ts';

export default {
	lang: "da",
	name: "Dansk",
	locale: "da-DK",
	meta: {
		title: "Ellen: solitaire med kugler til iPhone, spil her",
		description: "Spil solitaire med kugler på et trekantet træbræt her på siden. Ellen til iPhone har syv brætter og en ny opgave hver dag. Gratis, ingen reklamer, offline.",
		imageAlt: "Et solitairebræt i valnød med en enkelt ahornkugle tilbage i midten"
	},
	nav: {
		rules: "Regler",
		boards: "Brætter",
		daily: "Dagens bræt",
		get: "Hent spillet",
		skip: "Gå til brættet",
		language: "Sprog"
	},
	badge: "Hent Ellen i App Store",
	hero: {
		title: "Slut med kun én kugle",
		text: "Ellen er solitaire med kugler på syv træbrætter. Prøv et af dem her, og hent så det gratis spil til iPhone."
	},
	shapes: {
		triangle: "Trekant",
		arrow: "Pil",
		english: "Engelsk",
		european: "Europæisk",
		diamond: "Rombe",
		plus: "Plus",
		circle: "Cirkel"
	},
	play: {
		label: "Bræt: {shape}. Klar til at spille",
		start: "Tryk på en kugle og derefter på et tomt hul.",
		leftOne: "1 kugle tilbage",
		left: "Kugler tilbage: {n}",
		undo: "Fortryd",
		hint: "Tip",
		hintsLeft: "Tip tilbage: {n}",
		restart: "Nyt spil",
		sound: "Lyd",
		marble: "Række {row}, hul {hole}: kugle",
		empty: "Række {row}, hul {hole}: tomt",
		target: "Række {row}, hul {hole}: tomt, du kan hoppe hertil",
		stuck: "Den kugle kan ikke hoppe nogen steder hen.",
		blocked: "Ingen kugle kan hoppe dertil lige nu.",
		perfect: "Perfekt. Ingen kan gøre det bedre på dette bræt.",
		close: "Så tæt på. Færrest mulige kugler på dette bræt: {best}.",
		over: "Der er ikke flere hop. Færrest mulige kugler på dette bræt: {best}.",
		again: "Spil igen",
		get: "Hent det gratis spil"
	},
	rules: {
		title: "Sådan spiller du solitaire med kugler",
		steps: [
			{
				title: "Hop",
				text: "Lad en kugle hoppe over nabokuglen og ned i et tomt hul."
			},
			{
				title: "Fjern",
				text: "Tag den kugle væk, som du hoppede over."
			},
			{
				title: "Gentag",
				text: "Fortsæt, indtil ingen kugle kan hoppe. Jo færre kugler der er tilbage, jo bedre har du spillet."
			}
		]
	},
	boards: {
		title: "Syv brætter at klare",
		text: "Nogle brætter kan aldrig ende med kun én kugle. Vi har gennemregnet dem med et computerprogram, så du ved, hvad et perfekt spil er.",
		holes: "Huller: {n}",
		bestOne: "Bedst muligt: 1 kugle",
		best: "Bedst muligt: {best} kugler",
		play: "Spil: {shape}"
	},
	solve: {
		title: "Fra 32 kugler til én",
		text: "Her er et perfekt spil på det engelske bræt. Rul for at afspille de 31 hop, frem eller tilbage.",
		still: "Et perfekt spil på det engelske bræt tager 31 hop og ender med én kugle i midten.",
		unit: "kugler tilbage",
		unitOne: "kugle tilbage"
	},
	daily: {
		title: "Dagens bræt",
		text: "{date}: {n} kugler på brættet {shape}. Appen har den samme opgave i dag.",
		board: "{date}: {n} kugler på brættet {shape}.",
		wait: "En ny opgave hver dag, den samme her og i appen.",
		streak: "Spil den i appen, og byg en stime op.",
		play: "Spil dagens bræt"
	},
	app: {
		title: "Det får du ekstra i appen",
		items: [
			{
				title: "En stime at holde i live",
				text: "En ny opgave om dagen og en tæller, der viser, hvor mange dage i træk du har spillet.",
				alt: "Skærmen med dagens udfordring med antallet af kugler, stimen og en spilleknap"
			},
			{
				title: "Se, at du bliver bedre",
				text: "Grafer viser, hvor mange kugler du har tilbage, spil for spil.",
				alt: "Statistikskærmen med bedste resultat, en graf over din udvikling og samlede tal"
			},
			{
				title: "Et bræt, du kan mærke",
				text: "Du mærker hvert hop som et let tryk, og du kan også høre det.",
				alt: "Skærmen efter et perfekt spil med én kugle tilbage"
			}
		],
		free: "Gratis. Ingen reklamer. Ingen køb i appen. Virker offline.",
		needs: "Til iPhone med iOS 17 eller nyere."
	},
	names: {
		title: "Måske kender du det under et andet navn",
		list: [
			"Solitaire",
			"Kuglesolitaire",
			"Solitairespil",
			"Peg solitaire",
			"Senku",
			"Brainvita",
			"Solo noble"
		],
		text: "Spillet er over 300 år gammelt. Det franske blad Mercure galant trykte brættet, reglerne og nogle opgaver i august 1697.",
		source: "Kilde: Wikipedia"
	},
	faq: {
		title: "Spørgsmål om solitaire med kugler",
		items: [
			{
				q: "Hvad er solitaire med kugler?",
				a: "Solitaire er et brætspil for én person. Du lader kugler eller pinde hoppe over hinanden og fjerner dem, du hopper over. Målet er at have så få tilbage som muligt, helst kun én."
			},
			{
				q: "Kan alle brætter ende med én kugle?",
				a: "Nej. Med de starthuller, Ellen bruger, kan brætterne Engelsk, Trekant og Plus ende med én kugle. Det bedste mulige resultat er to kugler på Europæisk, Rombe og Cirkel og tre på Pil."
			},
			{
				q: "Hvor mange hop er der i et perfekt spil?",
				a: "På det engelske bræt skal der 31 hop til at komme fra 32 kugler til én. På trekanten med 15 huller skal der 13 til. Hvert hop fjerner én kugle."
			},
			{
				q: "Hvordan vinder jeg trekantsolitaire?",
				a: "Start med det øverste hul tomt, og lav 13 hop uden at køre fast. Her på siden kan du få tip: På trekanten gennemregner de alle mulige spil, så de viser dig et hop, der holder vejen åben til det bedste resultat."
			},
			{
				q: "Er Ellen gratis?",
				a: "Ja. Ellen er gratis at hente, viser ingen reklamer og har ingen køb i appen."
			},
			{
				q: "Virker Ellen uden internet?",
				a: "Ja. Alle syv brætter og den daglige opgave virker offline."
			}
		]
	},
	end: {
		title: "Prøv nu med 32 kugler",
		text: "Det engelske bræt venter i appen sammen med seks andre og en ny opgave hver dag."
	},
	footer: {
		made: "Lavet i Danmark af 12F",
		site: "Om 12F og support"
	}
} satisfies Text;

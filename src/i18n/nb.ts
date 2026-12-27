import type { Text } from './index.ts';

export default {
	lang: "nb",
	name: "Norsk",
	locale: "nb-NO",
	meta: {
		title: "Ellen: solitaire med kuler for iPhone, spill her",
		description: "Spill solitaire med kuler på et trekantet trebrett rett her. Ellen for iPhone har sju brett og en ny oppgave hver dag. Gratis, uten reklame, virker uten nett.",
		imageAlt: "Et solitairebrett i valnøtt med én kule av lønn igjen i midten"
	},
	nav: {
		rules: "Regler",
		boards: "Brett",
		daily: "Dagens brett",
		get: "Hent spillet",
		skip: "Gå til brettet",
		language: "Språk"
	},
	badge: "Last ned Ellen i App Store",
	hero: {
		title: "La bare én kule stå igjen",
		text: "Ellen er solitaire med kuler på sju trebrett. Prøv et av dem her, og last ned gratisspillet til iPhone."
	},
	shapes: {
		triangle: "Trekant",
		arrow: "Pil",
		english: "Engelsk",
		european: "Europeisk",
		diamond: "Rombe",
		plus: "Pluss",
		circle: "Sirkel"
	},
	play: {
		label: "Brett: {shape}. Klart til å spille",
		start: "Trykk på en kule og deretter på et tomt hull.",
		leftOne: "1 kule igjen",
		left: "Kuler igjen: {n}",
		undo: "Angre",
		hint: "Hint",
		hintsLeft: "Hint igjen: {n}",
		restart: "Nytt spill",
		sound: "Lyd",
		marble: "Rad {row}, hull {hole}: kule",
		empty: "Rad {row}, hull {hole}: tomt",
		target: "Rad {row}, hull {hole}: tomt, du kan hoppe hit",
		stuck: "Den kulen kan ikke hoppe noe sted.",
		blocked: "Ingen kule kan hoppe dit nå.",
		perfect: "Perfekt. Ingen kan gjøre det bedre på dette brettet.",
		close: "Så nære. Færrest mulig kuler på dette brettet: {best}.",
		over: "Ingen flere hopp. Færrest mulig kuler på dette brettet: {best}.",
		again: "Spill igjen",
		get: "Hent gratisspillet"
	},
	rules: {
		title: "Slik spiller du solitaire med kuler",
		steps: [
			{
				title: "Hopp",
				text: "La en kule hoppe over nabokulen og ned i et tomt hull."
			},
			{
				title: "Fjern",
				text: "Ta bort kulen du hoppet over."
			},
			{
				title: "Gjenta",
				text: "Fortsett til ingen kule kan hoppe. Jo færre kuler som står igjen, desto bedre har du spilt."
			}
		]
	},
	boards: {
		title: "Sju brett å mestre",
		text: "Noen brett kan aldri ende med bare én kule. Vi har regnet gjennom dem med et dataprogram, så du vet hva et perfekt spill er.",
		holes: "Hull: {n}",
		bestOne: "Best mulig: 1 kule",
		best: "Best mulig: {best} kuler",
		play: "Spill: {shape}"
	},
	solve: {
		title: "Fra 32 kuler til én",
		text: "Dette er et perfekt spill på det engelske brettet. Rull for å spille av de 31 hoppene, forover eller bakover.",
		still: "Et perfekt spill på det engelske brettet tar 31 hopp og ender med én kule i midten.",
		unit: "kuler igjen",
		unitOne: "kule igjen"
	},
	daily: {
		title: "Dagens brett",
		text: "{date}: {n} kuler på brettet {shape}. Appen har den samme oppgaven i dag.",
		board: "{date}: {n} kuler på brettet {shape}.",
		wait: "En ny oppgave hver dag, den samme her og i appen.",
		streak: "Spill den i appen og bygg opp en rekke.",
		play: "Spill dagens brett"
	},
	app: {
		title: "Dette får du i tillegg i appen",
		items: [
			{
				title: "En rekke å holde i live",
				text: "Én ny oppgave om dagen, og en teller som viser hvor mange dager på rad du har spilt.",
				alt: "Skjermen for dagens utfordring med antall kuler, rekken og en spillknapp"
			},
			{
				title: "Se at du blir bedre",
				text: "Grafer viser hvor mange kuler du har igjen, spill for spill.",
				alt: "Statistikkskjermen med beste resultat, en graf over fremgangen din og totaltall"
			},
			{
				title: "Et brett du kan kjenne",
				text: "Du kjenner hvert hopp som et lett dunk, og du hører det også.",
				alt: "Skjermen etter et perfekt spill med én kule igjen"
			}
		],
		free: "Gratis. Ingen reklame. Ingen kjøp i appen. Virker uten nett.",
		needs: "For iPhone med iOS 17 eller nyere."
	},
	names: {
		title: "Kanskje du kjenner det under et annet navn",
		list: [
			"Solitaire",
			"Eremittspill",
			"Peg solitaire",
			"Marble solitaire",
			"Senku",
			"Brainvita",
			"Solo noble"
		],
		text: "Spillet er over 300 år gammelt. Det franske bladet Mercure galant trykte brettet, reglene og noen oppgaver i august 1697.",
		source: "Kilde: Wikipedia"
	},
	faq: {
		title: "Spørsmål om solitaire med kuler",
		items: [
			{
				q: "Hva er solitaire med kuler?",
				a: "Solitaire er et brettspill for én person. Du hopper med kuler eller pinner over hverandre og fjerner dem du hopper over. Målet er å ha så få igjen som mulig, helst bare én."
			},
			{
				q: "Kan alle brett ende med én kule?",
				a: "Nei. Med starthullene som Ellen bruker, kan brettene Engelsk, Trekant og Pluss ende med én kule. Det best mulige resultatet er to kuler på Europeisk, Rombe og Sirkel og tre på Pil."
			},
			{
				q: "Hvor mange hopp tar et perfekt spill?",
				a: "På det engelske brettet trengs det 31 hopp for å gå fra 32 kuler til én. På trekanten med 15 hull trengs det 13. Hvert hopp fjerner én kule."
			},
			{
				q: "Hvordan vinner jeg trekantsolitaire?",
				a: "Start med det øverste hullet tomt, og gjør 13 hopp uten å kjøre deg fast. Her på siden kan du få hint: På trekanten regner de gjennom alle mulige spill, så de viser deg et hopp som holder veien åpen til det beste resultatet."
			},
			{
				q: "Er Ellen gratis?",
				a: "Ja. Ellen er gratis å laste ned, viser ingen reklame og har ingen kjøp i appen."
			},
			{
				q: "Virker Ellen uten internett?",
				a: "Ja. Alle sju brettene og den daglige oppgaven virker uten nett."
			}
		]
	},
	end: {
		title: "Prøv nå med 32 kuler",
		text: "Det engelske brettet venter i appen, sammen med seks andre og en ny oppgave hver dag."
	},
	footer: {
		made: "Laget i Danmark av 12F",
		site: "Om 12F og brukerstøtte"
	}
} satisfies Text;

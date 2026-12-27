import type { Text } from './index.ts';

export default {
	lang: "fi",
	name: "Suomi",
	locale: "fi-FI",
	meta: {
		title: "Ellen: lautapasianssi iPhonelle, pelaa tässä",
		description: "Pelaa lautapasianssia puisella kolmiolaudalla suoraan tässä. Ellenissä iPhonelle on seitsemän lautaa ja uusi pulma joka päivä. Ilmainen, ei mainoksia.",
		imageAlt: "Pähkinäpuinen lautapasianssi, jossa on jäljellä yksi vaahterakuula keskellä"
	},
	nav: {
		rules: "Säännöt",
		boards: "Laudat",
		daily: "Päivän lauta",
		get: "Hae peli",
		skip: "Siirry pelilautaan",
		language: "Kieli"
	},
	badge: "Lataa Ellen App Storesta",
	hero: {
		title: "Jätä vain yksi kuula",
		text: "Ellen on lautapasianssi, jossa on seitsemän puulautaa. Kokeile yhtä tässä ja lataa sitten ilmainen peli iPhoneen."
	},
	shapes: {
		triangle: "Kolmio",
		arrow: "Nuoli",
		english: "Englantilainen",
		european: "Eurooppalainen",
		diamond: "Vinoneliö",
		plus: "Plus",
		circle: "Ympyrä"
	},
	play: {
		label: "Lauta: {shape}. Valmis pelattavaksi",
		start: "Napauta kuulaa ja sitten tyhjää koloa.",
		leftOne: "1 kuula jäljellä",
		left: "Kuulia jäljellä: {n}",
		undo: "Kumoa",
		hint: "Vihje",
		hintsLeft: "Vihjeitä jäljellä: {n}",
		restart: "Uusi peli",
		sound: "Ääni",
		marble: "Rivi {row}, kolo {hole}: kuula",
		empty: "Rivi {row}, kolo {hole}: tyhjä",
		target: "Rivi {row}, kolo {hole}: tyhjä, voit hypätä tähän",
		stuck: "Tällä kuulalla ei voi hypätä mihinkään.",
		blocked: "Mikään kuula ei voi nyt hypätä tähän.",
		perfect: "Täydellistä. Tällä laudalla kukaan ei pysty parempaan.",
		close: "Hyvin lähellä. Pienin mahdollinen kuulamäärä tällä laudalla: {best}.",
		over: "Hyppyjä ei ole jäljellä. Pienin mahdollinen kuulamäärä tällä laudalla: {best}.",
		again: "Pelaa uudelleen",
		get: "Hae ilmainen peli"
	},
	rules: {
		title: "Näin pelaat lautapasianssia",
		steps: [
			{
				title: "Hyppää",
				text: "Hyppää kuulalla viereisen kuulan yli tyhjään koloon."
			},
			{
				title: "Poista",
				text: "Ota pois kuula, jonka yli hyppäsit."
			},
			{
				title: "Jatka",
				text: "Jatka, kunnes yksikään kuula ei voi hypätä. Mitä vähemmän kuulia jää, sitä paremmin pelasit."
			}
		]
	},
	boards: {
		title: "Seitsemän lautaa voitettavana",
		text: "Joillakin laudoilla ei voi koskaan päätyä yhteen kuulaan. Kävimme ne läpi tietokoneohjelmalla, joten tiedät, millainen on täydellinen peli.",
		holes: "Koloja: {n}",
		bestOne: "Paras tulos: 1 kuula",
		best: "Paras tulos: {best} kuulaa",
		play: "Pelaa: {shape}"
	},
	solve: {
		title: "32 kuulasta yhteen",
		text: "Tämä on täydellinen peli englantilaisella laudalla. Vierittämällä näet sen 31 hyppyä eteenpäin tai taaksepäin.",
		still: "Täydellisessä pelissä englantilaisella laudalla on 31 hyppyä, ja lopuksi keskelle jää yksi kuula.",
		unit: "kuulaa jäljellä",
		unitOne: "kuula jäljellä"
	},
	daily: {
		title: "Päivän lauta",
		text: "{date}: lauta {shape}, kuulia {n}. Sovelluksessa on tänään sama pulma.",
		board: "{date}: lauta {shape}, kuulia {n}.",
		wait: "Uusi pulma joka päivä, sama sekä täällä että sovelluksessa.",
		streak: "Pelaa se sovelluksessa ja kerrytä putkea.",
		play: "Pelaa päivän lauta"
	},
	app: {
		title: "Mitä sovellus tuo lisää",
		items: [
			{
				title: "Putki, jota vaalia",
				text: "Yksi uusi pulma päivässä ja laskuri, joka näyttää, monenako päivänä peräkkäin olet pelannut.",
				alt: "Päivän haasteen näkymä, jossa on kuulien määrä, putki ja pelipainike"
			},
			{
				title: "Näe, että kehityt",
				text: "Kaaviot näyttävät peli peliltä, montako kuulaa sinulle jää.",
				alt: "Tilastonäkymä, jossa on paras tulos, kehityskaavio ja kokonaismäärät"
			},
			{
				title: "Lauta, jonka voi tuntea",
				text: "Tunnet jokaisen hypyn kevyenä napautuksena, ja myös kuulet sen.",
				alt: "Näkymä täydellisen pelin jälkeen, kun jäljellä on yksi kuula"
			}
		],
		free: "Ilmainen. Ei mainoksia. Ei sovelluksen sisäisiä ostoja. Toimii ilman nettiä.",
		needs: "iPhoneen, jossa on iOS 17 tai uudempi."
	},
	names: {
		title: "Saatat tuntea pelin toisella nimellä",
		list: [
			"Lautapasianssi",
			"Erakkopeli",
			"Solitaire",
			"Peg solitaire",
			"Senku",
			"Brainvita",
			"Solo noble"
		],
		text: "Peli on yli 300 vuotta vanha. Ranskalainen Mercure galant -lehti painoi laudan, säännöt ja muutamia pulmia elokuussa 1697.",
		source: "Lähde: Wikipedia"
	},
	faq: {
		title: "Kysymyksiä lautapasianssista",
		items: [
			{
				q: "Mikä on lautapasianssi?",
				a: "Lautapasianssi on yhden pelaajan lautapeli. Kuulilla tai nappuloilla hypätään toisten yli, ja ylitetyt poistetaan. Tavoitteena on jättää mahdollisimman vähän, mieluiten vain yksi."
			},
			{
				q: "Voiko jokaisella laudalla päätyä yhteen kuulaan?",
				a: "Ei. Ellenin aloituskoloilla yhteen kuulaan voi päätyä englantilaisella, kolmio- ja pluslaudalla. Eurooppalaisella, vinoneliö- ja ympyrälaudalla paras tulos on kaksi kuulaa ja nuolilaudalla kolme."
			},
			{
				q: "Montako hyppyä täydellisessä pelissä on?",
				a: "Englantilaisella laudalla 32 kuulasta yhteen tarvitaan 31 hyppyä. Kolmiolaudalla, jossa on 15 koloa, hyppyjä tarvitaan 13. Jokainen hyppy poistaa yhden kuulan."
			},
			{
				q: "Miten voitan kolmiopasianssin?",
				a: "Aloita niin, että ylin kolo on tyhjä, ja tee 13 hyppyä jumiutumatta. Tällä sivulla voit käyttää vihjeitä: kolmiolaudalla ne käyvät läpi kaikki mahdolliset pelit ja näyttävät hypyn, jonka jälkeen paras tulos on yhä mahdollinen."
			},
			{
				q: "Onko Ellen ilmainen?",
				a: "Kyllä. Ellenin voi ladata ilmaiseksi, siinä ei ole mainoksia eikä sovelluksen sisäisiä ostoja."
			},
			{
				q: "Toimiiko Ellen ilman nettiä?",
				a: "Kyllä. Kaikki seitsemän lautaa ja päivän pulma toimivat ilman nettiyhteyttä."
			}
		]
	},
	end: {
		title: "Kokeile nyt 32 kuulalla",
		text: "Englantilainen lauta odottaa sovelluksessa yhdessä kuuden muun kanssa, ja uusi pulma tulee joka päivä."
	},
	footer: {
		made: "12F on tehnyt tämän Tanskassa",
		site: "Tietoa 12F:stä ja tuki"
	}
} satisfies Text;

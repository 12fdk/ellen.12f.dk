import type { Text } from './index.ts';

export default {
	lang: "ca",
	name: "Català",
	locale: "ca-ES",
	meta: {
		title: "Ellen: Senku (solitari) per a iPhone i en línia",
		description: "Juga al Senku, el solitari de boles, en un tauler triangular de fusta. Ellen per a iPhone té set taulers i un repte nou cada dia. Gratis i sense anuncis.",
		imageAlt: "Un tauler de Senku de noguera amb una sola bola d'auró al mig"
	},
	nav: {
		rules: "Com jugar",
		boards: "Taulers",
		daily: "Tauler d'avui",
		get: "Descarrega el joc",
		skip: "Vés al tauler",
		language: "Idioma"
	},
	badge: "Descarrega Ellen a l'App Store",
	hero: {
		title: "Deixa només una bola",
		text: "Ellen és el Senku en set taulers de fusta. Prova'n un aquí i després descarrega el joc gratuït per a iPhone."
	},
	shapes: {
		triangle: "Triangle",
		arrow: "Fletxa",
		english: "Anglès",
		european: "Europeu",
		diamond: "Rombe",
		plus: "Creu",
		circle: "Cercle"
	},
	play: {
		label: "Tauler {shape}, a punt per jugar",
		start: "Toca una bola i després un forat buit.",
		leftOne: "Queda 1 bola",
		left: "Boles que queden: {n}",
		undo: "Desfer",
		hint: "Pista",
		hintsLeft: "Pistes: {n}",
		restart: "Partida nova",
		sound: "So",
		marble: "Fila {row}, forat {hole}: bola",
		empty: "Fila {row}, forat {hole}: buit",
		target: "Fila {row}, forat {hole}: buit, pots saltar aquí",
		stuck: "Aquesta bola no pot saltar enlloc.",
		blocked: "Ara cap bola no pot saltar aquí.",
		perfect: "Perfecte. Ningú no ho pot fer millor en aquest tauler.",
		close: "Gairebé. El millor resultat possible aquí és {best}.",
		over: "Ja no queden salts. El millor resultat possible aquí és {best}.",
		again: "Torna a jugar",
		get: "Descarrega el joc gratuït"
	},
	rules: {
		title: "Com es juga al Senku",
		steps: [
			{
				title: "Salta",
				text: "Passa una bola per damunt de la del costat fins a un forat buit."
			},
			{
				title: "Treu",
				text: "Retira la bola que has saltat."
			},
			{
				title: "Repeteix",
				text: "Continua fins que cap bola no pugui saltar. Com menys en deixis, millor hauràs jugat."
			}
		]
	},
	boards: {
		title: "Set taulers per superar",
		text: "En alguns taulers no es pot acabar mai amb una sola bola. Els hem analitzat amb un programa, així saps quina és la partida perfecta.",
		holes: "Forats: {n}",
		bestOne: "Millor resultat: 1 bola",
		best: "Millor resultat: {best} boles",
		play: "Juga: {shape}"
	},
	solve: {
		title: "De 32 boles a una",
		text: "Aquesta és una partida perfecta al tauler anglès. Desplaça la pàgina per fer-ne els 31 salts, endavant o enrere.",
		still: "Una partida perfecta al tauler anglès té 31 salts i acaba amb una bola al mig.",
		unit: "al tauler",
		unitOne: "al tauler"
	},
	daily: {
		title: "Tauler d'avui",
		text: "{date}: tauler {shape}, boles: {n}. L'app té avui el mateix repte.",
		board: "{date}: tauler {shape}, boles: {n}.",
		wait: "Un repte nou cada dia, el mateix aquí i a l'app.",
		streak: "Juga'l a l'app per mantenir una ratxa.",
		play: "Juga al tauler d'avui"
	},
	app: {
		title: "Què afegeix l'app",
		items: [
			{
				title: "Una ratxa per mantenir",
				text: "Un repte nou cada dia, i un recompte dels dies que has jugat seguits.",
				alt: "La pantalla del repte diari amb el nombre de boles, la ratxa i el botó per jugar"
			},
			{
				title: "La prova que millores",
				text: "Els gràfics mostren quantes boles deixes, partida a partida.",
				alt: "La pantalla d'estadístiques amb el millor resultat, un gràfic de progrés i totals"
			},
			{
				title: "Un tauler que es pot sentir",
				text: "Notes cada salt com un toc suau, i també el sents.",
				alt: "La pantalla després d'una partida perfecta amb una sola bola"
			}
		],
		free: "Gratuït. Sense anuncis. Sense compres dins l'app. Funciona sense connexió.",
		needs: "Per a iPhone amb iOS 17 o superior."
	},
	names: {
		title: "Potser el coneixes amb un altre nom",
		list: [
			"Senku",
			"Solitari",
			"Solitari de boles",
			"Brainvita",
			"Solo noble",
			"Steckhalma",
			"Peg solitaire"
		],
		text: "El joc té més de 300 anys. L'agost de 1697 la revista francesa Mercure galant va publicar el tauler, les regles i alguns reptes.",
		source: "Font: Wikipedia"
	},
	faq: {
		title: "Preguntes sobre el Senku",
		items: [
			{
				q: "Què és el Senku?",
				a: "El Senku, o solitari de boles, és un joc de tauler per a una sola persona. Fas saltar boles o fitxes unes per damunt de les altres i retires les que has saltat. L'objectiu és deixar-ne com menys millor, idealment una."
			},
			{
				q: "Es pot acabar amb una sola bola a tots els taulers?",
				a: "No. Amb els forats inicials que fa servir Ellen, als taulers anglès, triangle i creu es pot acabar amb una bola. El millor resultat possible és de dues a l'europeu, el rombe i el cercle, i de tres a la fletxa."
			},
			{
				q: "Quants salts té una partida perfecta?",
				a: "Al tauler anglès calen 31 salts per passar de 32 boles a una. Al triangle de 15 forats en calen 13. Cada salt treu una bola."
			},
			{
				q: "Com es guanya al Senku triangular?",
				a: "Comença amb el forat de dalt buit i fes 13 salts sense quedar-te encallat. En aquesta pàgina pots fer servir pistes: al triangle tenen en compte totes les partides possibles i t'ensenyen un salt que manté obert el millor resultat."
			},
			{
				q: "Ellen és gratis?",
				a: "Sí. Ellen es pot descarregar gratis, no mostra anuncis i no té compres dins l'app."
			},
			{
				q: "Ellen funciona sense internet?",
				a: "Sí. Els set taulers i el repte diari funcionen sense connexió."
			}
		]
	},
	end: {
		title: "Ara prova-ho amb 32",
		text: "El tauler anglès t'espera a l'app, amb sis taulers més i un repte nou cada dia."
	},
	footer: {
		made: "Fet a Dinamarca per 12F",
		site: "Sobre 12F i assistència"
	}
} satisfies Text;

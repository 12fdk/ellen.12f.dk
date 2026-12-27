import type { Text } from './index.ts';

export default {
	lang: "it",
	name: "Italiano",
	locale: "it-IT",
	meta: {
		title: "Ellen: il solitario con le biglie per iPhone",
		description: "Gioca al solitario con le biglie su un tavoliere di legno. Ellen per iPhone ha 7 tavolieri e una nuova sfida ogni giorno. Gratis, senza pubblicità, offline.",
		imageAlt: "Un tavoliere di noce per il solitario con una sola biglia d'acero al centro"
	},
	nav: {
		rules: "Come si gioca",
		boards: "Tavolieri",
		daily: "Tavoliere di oggi",
		get: "Scarica il gioco",
		skip: "Vai al tavoliere",
		language: "Lingua"
	},
	badge: "Scarica Ellen sull'App Store",
	hero: {
		title: "Lascia una sola biglia",
		text: "Ellen è il solitario con le biglie su sette tavolieri di legno. Provane uno qui, poi scarica il gioco gratuito per iPhone."
	},
	shapes: {
		triangle: "Triangolo",
		arrow: "Freccia",
		english: "Inglese",
		european: "Europeo",
		diamond: "Rombo",
		plus: "Croce",
		circle: "Cerchio"
	},
	play: {
		label: "Tavoliere {shape}, pronto per giocare",
		start: "Tocca una biglia, poi una buca libera.",
		leftOne: "1 biglia rimasta",
		left: "Biglie rimaste: {n}",
		undo: "Annulla",
		hint: "Suggerimento",
		hintsLeft: "Suggerimenti rimasti: {n}",
		restart: "Nuova partita",
		sound: "Suono",
		marble: "Riga {row}, buca {hole}: biglia",
		empty: "Riga {row}, buca {hole}: vuota",
		target: "Riga {row}, buca {hole}: vuota, puoi saltare qui",
		stuck: "Questa biglia non può saltare da nessuna parte.",
		blocked: "Nessuna biglia può saltare lì adesso.",
		perfect: "Perfetto. Su questo tavoliere nessuno può fare di meglio.",
		close: "Ci sei quasi. Il risultato migliore qui è {best}.",
		over: "Non ci sono più salti. Il risultato migliore qui è {best}.",
		again: "Gioca ancora",
		get: "Scarica il gioco gratis"
	},
	rules: {
		title: "Come si gioca al solitario con le biglie",
		steps: [
			{
				title: "Salta",
				text: "Fai saltare una biglia sopra quella accanto, fino a una buca libera."
			},
			{
				title: "Togli",
				text: "Togli la biglia che è stata scavalcata."
			},
			{
				title: "Ripeti",
				text: "Vai avanti finché nessuna biglia può saltare. Meno ne lasci, meglio hai giocato."
			}
		]
	},
	boards: {
		title: "Sette tavolieri da battere",
		text: "Alcuni tavolieri non possono mai finire con una sola biglia. Li abbiamo analizzati con un programma, così sai qual è la partita perfetta.",
		holes: "{n} buche",
		bestOne: "Risultato migliore: 1 biglia",
		best: "Risultato migliore: {best} biglie",
		play: "Gioca: {shape}"
	},
	solve: {
		title: "Da 32 biglie a una sola",
		text: "Questa è una partita perfetta sul tavoliere Inglese. Scorri per vederne i 31 salti, in avanti o indietro.",
		still: "Una partita perfetta sul tavoliere Inglese richiede 31 salti e finisce con una biglia al centro.",
		unit: "biglie rimaste",
		unitOne: "biglia rimasta"
	},
	daily: {
		title: "Tavoliere di oggi",
		text: "{date}: il tavoliere {shape} con {n} biglie. L'app ha la stessa sfida oggi.",
		board: "{date}: il tavoliere {shape} con {n} biglie.",
		wait: "Una nuova sfida ogni giorno, la stessa qui e nell'app.",
		streak: "Gioca nell'app per costruire una serie.",
		play: "Gioca al tavoliere di oggi"
	},
	app: {
		title: "Cosa aggiunge l'app",
		items: [
			{
				title: "Una serie da mantenere",
				text: "Una nuova sfida al giorno e il conto dei giorni di fila in cui hai giocato.",
				alt: "La schermata della sfida giornaliera con il numero di biglie, la serie e un pulsante per giocare"
			},
			{
				title: "La prova che migliori",
				text: "I grafici mostrano quante biglie lasci, partita dopo partita.",
				alt: "La schermata delle statistiche con il miglior risultato, un grafico dei progressi e i totali"
			},
			{
				title: "Un tavoliere che senti",
				text: "Senti ogni salto come un piccolo tocco, e ne senti anche il suono.",
				alt: "La schermata dopo una partita perfetta con una biglia rimasta"
			}
		],
		free: "Gratis. Niente pubblicità. Niente acquisti nell'app. Funziona offline.",
		needs: "Per iPhone con iOS 17 o successivo."
	},
	names: {
		title: "Forse lo conosci con un altro nome",
		list: ["Solitario con le biglie", "Solitario", "Peg solitaire", "Marble solitaire", "Senku", "Brainvita", "Solo noble"],
		text: "Il gioco ha più di 300 anni. La rivista francese Mercure galant pubblicò il tavoliere, le regole e alcune sfide nell'agosto 1697.",
		source: "Fonte: Wikipedia"
	},
	faq: {
		title: "Domande sul solitario con le biglie",
		items: [
			{
				q: "Cos'è il solitario con le biglie?",
				a: "Il solitario con le biglie è un gioco da tavolo per un giocatore. Fai saltare biglie o pioli gli uni sopra gli altri e togli quelli scavalcati. Lo scopo è lasciarne il meno possibile, idealmente uno solo."
			},
			{
				q: "Ogni tavoliere può finire con una sola biglia?",
				a: "No. Con le buche iniziali usate in Ellen, i tavolieri Inglese, Triangolo e Croce possono finire con una sola biglia. Il risultato migliore è di due biglie su Europeo, Rombo e Cerchio, e di tre su Freccia."
			},
			{
				q: "Quanti salti servono per una partita perfetta?",
				a: "Sul tavoliere Inglese servono 31 salti per passare da 32 biglie a una sola. Sul triangolo con 15 buche servono 13. Ogni salto toglie una biglia."
			},
			{
				q: "Come si vince il solitario con le biglie sul Triangolo?",
				a: "Inizia con la buca in cima vuota e fai 13 salti senza bloccarti. In questa pagina puoi usare i suggerimenti: sul Triangolo analizzano ogni partita possibile, così ti mostrano un salto che mantiene aperto il risultato migliore."
			},
			{
				q: "Ellen è gratis?",
				a: "Sì. Ellen si scarica gratis, non mostra pubblicità e non ha acquisti nell'app."
			},
			{
				q: "Ellen funziona senza internet?",
				a: "Sì. Tutti e sette i tavolieri e la sfida quotidiana funzionano anche offline."
			}
		]
	},
	end: {
		title: "Ora provalo con 32",
		text: "Il tavoliere Inglese ti aspetta nell'app, con altri sei e una nuova sfida ogni giorno."
	},
	footer: {
		made: "Fatto in Danimarca da 12F",
		site: "Informazioni su 12F e assistenza"
	}
} satisfies Text;

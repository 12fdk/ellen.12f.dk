import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Soluzione",
		solutionTitle: "Una partita perfetta, salto per salto",
		howToRead: "Conta le righe dall'alto e le buche da sinistra. Tocca un salto per vedere come diventa il tavoliere.",
		step: "Da riga {r1}, buca {h1} a riga {r2}, buca {h2}",
		at: "Salto {n} di {total}",
		next: "Salto successivo",
		back: "Indietro",
		facts: "Il tavoliere in numeri",
		holes: "Buche",
		marbles: "Biglie all'inizio",
		empty: "Buca vuota all'inizio",
		hole: "Riga {row}, buca {hole}",
		best: "Minor numero di biglie che puoi lasciare",
		jumps: "Salti in una partita perfetta",
		board: "Tavoliere",
		questions: "Domande",
		more: "Altro sul solitario con le biglie",
		allBoards: "Soluzioni per tutti e sette i tavolieri",
		updated: "Aggiornato il {date}",
		source: "Fonte: Wikipedia",
		appLanguages: "L'app è in inglese, tedesco, spagnolo, francese e olandese."
	},
	rules: {
		title: "Come si gioca al solitario con le biglie: regole e consigli",
		description: "Le regole del solitario con le biglie in tre mosse, i consigli per lasciare meno biglie e un tavoliere di legno su cui esercitarti qui.",
		name: "Come si gioca",
		h1: "Come si gioca al solitario con le biglie",
		answer: "Il solitario con le biglie è un gioco da tavolo per un giocatore. Fai saltare una biglia sopra quella accanto, fino a una buca libera, e togli la biglia scavalcata. Vai avanti finché nessuna biglia può saltare. Lo scopo è lasciare il minor numero di biglie.",
		sections: [
			{
				title: "Le regole",
				text: [
					"Tutte le buche, tranne una, hanno una biglia. Una biglia può scavalcare solo quella che le sta accanto, e solo se la buca dopo è libera.",
					"Si salta in linea retta, mai girando un angolo. Sui tavolieri a griglia quadrata si salta in su, in giù, a sinistra e a destra. Sul Triangolo si può saltare in tutte e tre le direzioni del tavoliere.",
					"Ogni salto toglie esattamente una biglia. La partita finisce quando nessuna biglia può saltare."
				]
			},
			{
				title: "Consigli per lasciare meno biglie",
				text: [
					"Lavora dal bordo verso il centro. Una biglia sola sul bordo è difficile da recuperare.",
					"Libera gli angoli subito. Una biglia in un angolo non può essere scavalcata, quindi deve uscirne saltando lei stessa.",
					"Finisci una parte del tavoliere prima di passare alla successiva, e pensa due salti in avanti prima di muovere.",
					"Annulla è un buon maestro. Quando ti blocchi, torna all'ultimo punto in cui potevi scegliere."
				]
			},
			{
				title: "Da quale tavoliere iniziare",
				text: [
					"Inizia dal Triangolo. Ha 15 buche e una partita perfetta richiede 13 salti. Poi prova il tavoliere Inglese, quello classico, con 33 buche e 31 salti."
				]
			}
		],
		faq: [
			{
				q: "Nel solitario con le biglie si può saltare in diagonale?",
				a: "Non sui tavolieri a griglia quadrata come quello inglese, dove si salta in su, in giù, a sinistra o a destra. Sul Triangolo puoi saltare lungo i due lati inclinati e lungo le righe."
			},
			{
				q: "Quando hai vinto?",
				a: "Vinci quando resta una sola biglia. Su i tavolieri dove non è possibile, la partita migliore lascia due o tre biglie."
			}
		]
	},
	triangle: {
		title: "Solitario a triangolo: soluzione in 13 salti",
		description: "Come vincere il solitario con le biglie sul Triangolo a 15 buche: tutti e 13 i salti, la buca migliore per iniziare e un tavoliere per provarlo.",
		h1: "Come risolvere il solitario con le biglie sul Triangolo",
		answer: "Con la buca in alto vuota, puoi vincere il solitario con le biglie sul Triangolo a 15 buche in 13 salti. Ogni salto toglie una biglia, così di 14 biglie ne resta una. Segui i 13 salti qui sotto, o prova prima a giocare.",
		sections: [
			{
				title: "Quanto è difficile il Triangolo?",
				text: [
					"Abbiamo contato ogni partita possibile. Con la buca in alto vuota ci sono 568.630 partite diverse, e 29.760 di queste finiscono con una sola biglia: circa 1 su 19.",
					"Nel caso peggiore, partendo da lì, resti bloccato con 8 biglie."
				]
			},
			{
				title: "La buca migliore per iniziare",
				text: [
					"Puoi vincere da ogni buca di partenza, ma alcune sono più generose. Il centro di un lato offre più partite vincenti, circa 1 su 13. Le tre buche al centro del tavoliere sono le più difficili: solo circa 1 partita su 89 finisce con una sola biglia."
				]
			},
			{
				title: "Consigli per il Triangolo",
				text: [
					"I due primi salti possibili sono speculari, quindi non importa quale scegli.",
					"Fai uscire le biglie dai tre angoli. Lì nessuna può essere scavalcata."
				]
			}
		],
		faq: [
			{
				q: "Si può sempre vincere il solitario con le biglie sul Triangolo?",
				a: "Puoi vincere da ogni buca iniziale, ma non da ogni posizione. Un salto sbagliato può rendere impossibile finire con una sola biglia."
			},
			{
				q: "Dove finisce l'ultima biglia?",
				a: "Con la buca in alto vuota all'inizio, l'ultima biglia può finire solo in quattro buche: quella in cima, il centro dell'ultima riga, o una delle due estremità della riga 4."
			}
		],
		table: {
			start: "Buca vuota all'inizio",
			games: "Partite possibili",
			wins: "Finisce con una biglia",
			corner: "Un angolo",
			next: "Accanto a un angolo",
			side: "Il centro di un lato",
			centre: "Una delle tre buche centrali"
		}
	},
	english: {
		title: "Soluzione solitario con le biglie: da 32 a 1",
		description: "La soluzione del solitario con le biglie Inglese a 33 buche: tutti e 31 i salti, da 32 biglie a una al centro. Segui i salti o prova a giocare.",
		h1: "Come risolvere il solitario con le biglie Inglese",
		answer: "Il solitario con le biglie Inglese ha 33 buche e inizia con 32 biglie e una buca vuota al centro. Una partita perfetta richiede 31 salti e finisce con una biglia al centro. Ecco tutti e 31 i salti in ordine.",
		sections: [
			{
				title: "Il tavoliere classico",
				text: [
					"Il tavoliere Inglese è una croce con i bracci larghi tre buche. È il tavoliere a cui pensano quasi tutti quando sentono parlare di solitario con le biglie.",
					"Il tavoliere è uguale da tutti e quattro i lati, quindi i quattro primi salti possibili sono in realtà lo stesso salto."
				]
			},
			{
				title: "Dove può finire l'ultima biglia",
				text: [
					"Con la buca centrale vuota all'inizio, l'ultima biglia può finire solo in cinque buche: il centro, oppure la buca al centro dell'estremità esterna di uno dei quattro bracci."
				]
			},
			{
				title: "Consigli per il tavoliere Inglese",
				text: [
					"Svuota un braccio alla volta e tieni qualche biglia al centro per aiutare le altre.",
					"Una biglia nell'angolo di un braccio non può mai essere scavalcata. Deve uscirne saltando lei stessa, quindi muovila finché ha ancora una vicina da scavalcare."
				]
			}
		],
		faq: [
			{
				q: "Qual è la soluzione più breve?",
				a: "Servono sempre 31 salti. Se più salti consecutivi con la stessa biglia contano come una sola mossa, la soluzione più breve ha 18 mosse. Ernest Bergholt la trovò nel 1912 e John Beasley dimostrò nel 1964 che non ne esiste una più corta."
			},
			{
				q: "Perché servono 31 salti?",
				a: "Ogni salto toglie una biglia. Per passare da 32 biglie a una devi toglierne 31."
			}
		]
	},
	european: {
		title: "Solitario con le biglie Europeo: soluzione, 37 buche",
		description: "La partita migliore sul solitario con le biglie Europeo, a 37 buche: 34 salti che lasciano 2 biglie, e perché lasciarne una sola è impossibile.",
		h1: "Come risolvere il solitario con le biglie Europeo",
		answer: "Il tavoliere Europeo, chiamato anche tavoliere francese, ha 37 buche. Con la buca centrale vuota non puoi mai finire con una sola biglia. Il risultato migliore è di 2 biglie, e servono 34 salti. Ecco tutti i salti, uno alla volta.",
		sections: [
			{
				title: "Quattro buche in più rispetto al tavoliere Inglese",
				text: [
					"Il tavoliere Europeo è la croce Inglese con una buca in più in ciascuno dei quattro angoli interni. Sembra più rotondo e ha più modi di saltare.",
					"Queste quattro buche cambiano anche quello che è possibile. Sul tavoliere Inglese puoi lasciare una biglia. Qui, con la stessa buca vuota al centro, non puoi."
				]
			},
			{
				title: "Perché due biglie sono il risultato migliore",
				text: [
					"Colora le buche lungo le diagonali con tre colori. All'inizio ci sono 12 biglie per ogni colore. Per restare con una sola biglia servirebbero numeri che da lì non si ottengono mai."
				]
			},
			{
				title: "Consigli per il tavoliere Europeo",
				text: [
					"Punta a lasciare due biglie, non una. Così sai quando hai giocato una partita perfetta.",
					"Usa subito le buche negli angoli interni, finché hanno ancora vicine da scavalcare."
				]
			}
		],
		faq: [
			{
				q: "Qual è la differenza tra il tavoliere Inglese e quello Europeo?",
				a: "Il tavoliere Inglese ha 33 buche e il tavoliere Europeo ne ha 37. Le quattro buche in più sono negli angoli interni della croce."
			},
			{
				q: "Due biglie sono un risultato perfetto?",
				a: "Sì. Con la buca centrale vuota all'inizio, sul tavoliere Europeo nessuno può lasciare meno di 2 biglie."
			}
		]
	},
	diamond: {
		title: "Solitario con le biglie sul Rombo: soluzione, 41 buche",
		description: "La partita migliore sul tavoliere Rombo con 41 buche: 38 salti che lasciano 2 biglie. Segui ogni salto o gioca qui.",
		h1: "Come risolvere il solitario con le biglie sul Rombo",
		answer: "Il tavoliere Rombo ha 41 buche e inizia con 40 biglie. Con la buca centrale vuota il risultato migliore è di 2 biglie, dopo 38 salti. Lasciarne una sola è impossibile. Qui sotto trovi ogni salto di una partita perfetta.",
		sections: [
			{
				title: "Un tavoliere con un bordo difficile",
				text: [
					"Il Rombo ha 16 buche lungo il bordo, e nessuna biglia che si trovi in una di queste può essere scavalcata. Ogni biglia sul bordo deve saltare verso l'interno lei stessa, ed è questo che rende difficile il tavoliere."
				]
			},
			{
				title: "Perché due biglie sono il risultato migliore",
				text: [
					"Colora le buche lungo le diagonali con tre colori. All'inizio i colori hanno 14, 14 e 12 biglie. Tutti e tre i numeri sono pari, e da lì è impossibile arrivare a una sola biglia."
				]
			},
			{
				title: "Consigli per il Rombo",
				text: [
					"Porta le biglie dentro dal bordo il prima possibile.",
					"Non svuotare il centro troppo in fretta. Le biglie sul bordo hanno bisogno di qualcosa da scavalcare."
				]
			}
		],
		faq: [
			{
				q: "Si può finire con una sola biglia sul tavoliere Rombo?",
				a: "Non quando la buca centrale è vuota all'inizio. Il risultato migliore è di 2 biglie."
			},
			{
				q: "Quanti salti servono per una partita perfetta sul Rombo?",
				a: "Servono 38 salti per passare da 40 biglie a due."
			}
		]
	},
	plus: {
		title: "Solitario con le biglie sulla Croce: soluzione, 45 buche",
		description: "Come risolvere il solitario con le biglie sul tavoliere Croce con 45 buche: tutti e 43 i salti da 44 biglie a una al centro. Segui la soluzione o gioca qui.",
		h1: "Come risolvere il solitario con le biglie sulla Croce",
		answer: "Il tavoliere Croce ha 45 buche e inizia con 44 biglie. Puoi finire con una sola biglia al centro, e servono 43 salti. Tra i sette tavolieri di Ellen è il più grande su cui si può lasciare una sola biglia.",
		sections: [
			{
				title: "Il tavoliere Inglese con bracci più lunghi",
				text: [
					"La Croce ha la stessa forma del tavoliere Inglese, ma ogni braccio è lungo tre buche invece di due. Sono 12 buche e 12 salti in più.",
					"Il tedesco Johann Christian Wiegleb descrisse un tavoliere con 45 buche nel 1779."
				]
			},
			{
				title: "Consigli per la Croce",
				text: [
					"I bracci lunghi sono il problema. Le biglie alle estremità richiedono due o più salti per arrivare al centro, quindi occupatene presto.",
					"Affronta un braccio alla volta e lascia alcune biglie vicino al centro per i bracci che non hai ancora svuotato."
				]
			}
		],
		faq: [
			{
				q: "Si può finire con una sola biglia sul tavoliere Croce?",
				a: "Sì. Con la buca centrale vuota all'inizio, una partita perfetta finisce con una biglia al centro dopo 43 salti."
			},
			{
				q: "La Croce è più difficile del tavoliere Inglese?",
				a: "È più lunga. Il tavoliere Inglese richiede 31 salti e la Croce 43, quindi ci sono più occasioni di sbagliare."
			}
		]
	},
	circle: {
		title: "Solitario con le biglie sul Cerchio: soluzione, 49 buche",
		description: "La partita migliore sul tavoliere Cerchio con 49 buche: 46 salti che lasciano 2 biglie. Vedi ogni salto o gioca qui.",
		h1: "Come risolvere il solitario con le biglie sul Cerchio",
		answer: "Il tavoliere Cerchio ha 49 buche e inizia con 48 biglie. Con la buca centrale vuota il risultato migliore è di 2 biglie, dopo 46 salti. È il tavoliere più grande di Ellen, con la partita perfetta più lunga.",
		sections: [
			{
				title: "La partita più lunga",
				text: [
					"Una partita perfetta sul Cerchio richiede 46 salti, contro i 31 del tavoliere Inglese. C'è molto spazio al centro, così la prima parte sembra facile. Le ultime dieci biglie decidono la partita."
				]
			},
			{
				title: "Perché due biglie sono il risultato migliore",
				text: [
					"Dai un colore alle buche seguendo le diagonali, in tre colori. All'inizio i colori hanno 18, 18 e 12 biglie. Tutti e tre i numeri sono pari, quindi è impossibile arrivare a una sola biglia."
				]
			},
			{
				title: "Consigli per il Cerchio",
				text: [
					"Quattro buche sporgono: una in alto, una in basso e una su ogni lato. Una biglia lì può solo saltare dritto verso l'interno, quindi portala dentro presto.",
					"Lavora prima sul bordo e tieni le biglie vicine. Due gruppi lontani tra loro raramente si incontrano di nuovo."
				]
			}
		],
		faq: [
			{
				q: "Si può finire con una sola biglia sul tavoliere Cerchio?",
				a: "Non quando la buca centrale è vuota all'inizio. Il risultato migliore è di 2 biglie."
			},
			{
				q: "Quanti salti servono per una partita perfetta sul Cerchio?",
				a: "Servono 46 salti per passare da 48 biglie a due."
			}
		]
	},
	arrow: {
		title: "Solitario con le biglie Freccia: soluzione, 29 buche",
		description: "La partita migliore sul tavoliere Freccia con 29 buche: 25 salti che lasciano 3 biglie. Guarda ogni salto o gioca qui.",
		h1: "Come risolvere il solitario con le biglie sulla Freccia",
		answer: "Il tavoliere Freccia ha 29 buche e inizia con 28 biglie. Il risultato migliore è di 3 biglie, dopo 25 salti. Abbiamo esaminato tutte le posizioni che si possono raggiungere sul tavoliere, e nessuna ha meno di tre biglie.",
		sections: [
			{
				title: "Piccolo, ma non facile",
				text: [
					"La Freccia è il secondo tavoliere più piccolo in Ellen, e l'unico in cui lasciare tre biglie è una partita perfetta.",
					"Una fila di quattro buche sporge verso destra. Le biglie lì possono saltare solo lungo la fila, mai in alto o in basso."
				]
			},
			{
				title: "Consigli per la Freccia",
				text: [
					"Occupati prima della fila. La nostra partita perfetta inizia con un salto dalla fila nella buca vuota.",
					"Ci sono solo due salti iniziali possibili: uno da destra e uno da sinistra.",
					"Attento ai due angoli a punta a sinistra. Lì nessuna biglia può essere scavalcata."
				]
			}
		],
		faq: [
			{
				q: "Si può finire con una sola biglia sul tavoliere Freccia?",
				a: "No. Con la buca iniziale usata in Ellen, il risultato migliore è di tre biglie."
			},
			{
				q: "Come si sa che tre è il risultato migliore?",
				a: "Il nostro programma ha analizzato ogni posizione che può comparire sul tavoliere. Nessuna partita finisce con una o due biglie."
			}
		]
	},
	impossible: {
		title: "Solitario: perché a volte non può restare una sola biglia",
		description: "Una breve dimostrazione con tre colori spiega perché alcuni tavolieri non possono mai finire con una sola biglia. Con il risultato migliore dei 7 tavolieri.",
		name: "Perché una biglia a volte è impossibile",
		h1: "Perché alcuni tavolieri non possono mai finire con una sola biglia",
		answer: "Su alcuni tavolieri del solitario con le biglie una sola biglia alla fine è impossibile, per quanto giochi bene. Dai un colore alle buche seguendo le diagonali, in tre colori. Se tutti e tre i colori iniziano con un numero pari di biglie, non puoi mai finire con una sola.",
		sections: [
			{
				title: "La dimostrazione con tre colori",
				text: [
					"Dai un colore alle buche seguendo le diagonali: rosso, verde, blu, rosso, verde, blu. Così tre buche consecutive in linea hanno sempre tre colori diversi.",
					"Un salto usa tre buche in linea. Due colori perdono una biglia e il terzo ne guadagna una. Quindi a ogni salto tutti e tre i numeri passano insieme da pari a dispari, o da dispari a pari.",
					"Se all'inizio tutti e tre i numeri sono pari, restano sempre tutti pari o tutti dispari. Una sola biglia alla fine vorrebbe dire uno, zero e zero: un numero dispari e due pari. Questo non può mai accadere."
				]
			},
			{
				title: "I sette tavolieri",
				text: [
					"La tabella mostra quante biglie ha ogni colore all'inizio. Sui tavolieri Europeo, Rombo e Cerchio tutti e tre i numeri sono pari, quindi il meglio che si può fare è lasciare due biglie.",
					"La Freccia è un caso a parte. I colori non escludono una sola biglia, ma una ricerca su ogni posizione mostra che il risultato migliore è di tre."
				]
			}
		],
		faq: [
			{
				q: "Quali tavolieri del solitario con le biglie possono finire con una sola biglia?",
				a: "Con le buche iniziali usate in Ellen, i tavolieri Triangolo, Inglese e Croce possono finire con una sola biglia. Europeo, Rombo e Cerchio finiscono al meglio con due, e la Freccia con tre."
			},
			{
				q: "La buca iniziale cambia qualcosa?",
				a: "Sì. Un'altra buca vuota all'inizio cambia il numero di biglie per colore, e questo può cambiare il risultato migliore."
			}
		],
		table: {
			colours: "Biglie per colore",
			best: "Minimo di biglie rimaste"
		}
	},
	daily: {
		title: "Solitario con le biglie: una nuova sfida ogni giorno",
		description: "Gioca la sfida di oggi al solitario con le biglie su un tavoliere di legno, gratis e senza account. Una nuova sfida ogni giorno su uno dei sette tavolieri.",
		name: "Sfida quotidiana",
		h1: "Solitario con le biglie quotidiano",
		answer: "Qui trovi una nuova sfida di solitario con le biglie ogni giorno. La data decide quale dei sette tavolieri ti tocca e quali buche sono vuote. Gioca qui nel browser, gratis e senza account.",
		sections: [
			{
				title: "Come funziona la sfida quotidiana",
				text: [
					"Il tavoliere cambia di giorno in giorno: Triangolo, Freccia, Inglese, Europeo, Rombo, Croce o Cerchio. Alcune biglie sono già state tolte quando inizi, così ogni giorno serve un piano nuovo.",
					"Le regole sono le stesse di sempre. Scavalca una biglia, toglila e lascia il minor numero possibile. Hai tre suggerimenti."
				]
			},
			{
				title: "Costruisci una serie nell'app",
				text: [
					"Anche Ellen per iPhone ha una sfida quotidiana. Conta quanti giorni di fila hai giocato e funziona anche senza internet."
				]
			}
		],
		faq: [
			{
				q: "Quando arriva la nuova sfida?",
				a: "A mezzanotte, ora del posto in cui ti trovi. La pagina usa la data del tuo telefono o computer."
			},
			{
				q: "La sfida quotidiana si paga?",
				a: "No. È gratis qui e nell'app, senza pubblicità."
			}
		]
	},
	names: {
		title: "Storia e nomi del solitario con le biglie nel mondo",
		description: "Senku, Solo noble, Brainvita, Resta Um: un gioco con tanti nomi. Scopri da dove viene il solitario con le biglie e come si chiama in altri paesi.",
		name: "Storia e nomi",
		h1: "La storia e i tanti nomi del solitario con le biglie",
		answer: "Il solitario con le biglie ha più di 300 anni. I primi segni sicuri arrivano dalla Francia nel 1697. Da allora si è diffuso in tutto il mondo e ha un nome diverso quasi in ogni paese.",
		sections: [
			{
				title: "Dalla corte francese al tuo telefono",
				text: [
					"Nell'agosto 1697 la rivista francese Mercure galant pubblicò il tavoliere, le regole e alcune sfide. Un'incisione dello stesso anno mostra la Principessa di Soubise con il gioco accanto.",
					"Nel 1710 il matematico Gottfried Wilhelm Leibniz scrisse del gioco. Nel 1779 Johann Christian Wiegleb descrisse un tavoliere più grande con 45 buche.",
					"Nel 1912 Ernest Bergholt risolse il tavoliere Inglese in 18 mosse. Nel 1964 John Beasley dimostrò che nessuno può fare di meno."
				]
			},
			{
				title: "Il prigioniero della Bastiglia",
				text: [
					"Una storia popolare dice che un prigioniero della Bastiglia a Parigi inventò il gioco per passare il tempo. È una bella storia, ma non ce ne sono prove."
				]
			},
			{
				title: "Come si chiama il gioco",
				text: [
					"La maggior parte dei nomi dice una di due cose: che si gioca da soli, oppure che si gioca con pioli o biglie nelle buche. Ecco alcuni di questi nomi."
				]
			}
		],
		faq: [
			{
				q: "Senku è lo stesso gioco del solitario con le biglie?",
				a: "Sì. Senku è il nome solito in spagnolo. Le regole sono le stesse."
			},
			{
				q: "Il solitario con le biglie è uguale al solitario di carte?",
				a: "No. Condividono il nome perché in entrambi si gioca da soli. Il solitario con le biglie si gioca con pioli o biglie su un tavoliere con le buche."
			}
		],
		table: {
			country: "Paese",
			name: "Nome"
		}
	}
} satisfies Guides;

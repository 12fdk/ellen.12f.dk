import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Løsning",
		solutionTitle: "Et perfekt spill, hopp for hopp",
		howToRead: "Tell radene ovenfra og hullene fra venstre. Trykk på et hopp for å se hvordan brettet ser ut etterpå.",
		step: "Rad {r1}, hull {h1} til rad {r2}, hull {h2}",
		at: "Hopp {n} av {total}",
		next: "Neste hopp",
		back: "Tilbake",
		facts: "Brettet i tall",
		holes: "Hull",
		marbles: "Kuler ved start",
		empty: "Tomt hull ved start",
		hole: "Rad {row}, hull {hole}",
		best: "Færrest mulig kuler igjen",
		jumps: "Hopp i et perfekt spill",
		board: "Brett",
		questions: "Spørsmål",
		more: "Mer om solitaire med kuler",
		allBoards: "Løsninger til alle sju brettene",
		updated: "Oppdatert {date}",
		source: "Kilde: Wikipedia",
		appLanguages: "Selve appen finnes på engelsk, tysk, spansk, fransk og nederlandsk."
	},
	rules: {
		title: "Solitaire med kuler: regler og tips",
		description: "Reglene for solitaire med kuler i tre trinn, tips som hjelper deg å få færre kuler igjen, og et trebrett du kan øve på rett her.",
		name: "Slik spiller du",
		h1: "Slik spiller du solitaire med kuler",
		answer: "Solitaire er et brettspill for én person. La en kule hoppe over nabokulen og ned i et tomt hull, og ta bort kulen du hoppet over. Fortsett til ingen kule kan hoppe. Målet er å ha så få kuler igjen som mulig.",
		sections: [
			{
				title: "Reglene",
				text: [
					"Alle hull unntatt ett har en kule. En kule kan bare hoppe over en kule rett ved siden av, og bare når hullet bak den er tomt.",
					"Du hopper i rett linje, aldri rundt et hjørne. På brett med rutemønster hopper du opp, ned, til venstre og til høyre. På trekanten kan du hoppe i alle de tre retningene på brettet.",
					"Hvert hopp fjerner nøyaktig én kule. Spillet er slutt når ingen kule kan hoppe."
				]
			},
			{
				title: "Tips for å få færre kuler igjen",
				text: [
					"Arbeid fra kanten og inn mot midten. En kule som står alene ute ved kanten, er vanskelig å få med igjen.",
					"Tøm hjørnene tidlig. Ingen kule kan hoppe over en kule i et hjørne, så den må hoppe ut selv.",
					"Gjør deg ferdig med en del av brettet før du begynner på den neste, og tenk to hopp framover før du flytter.",
					"Angreknappen er en god lærer. Når du kjører deg fast, gå tilbake til det siste stedet der du hadde et valg."
				]
			},
			{
				title: "Hvilket brett bør du begynne med?",
				text: [
					"Begynn med trekanten. Den har 15 hull, og et perfekt spill tar 13 hopp. Prøv deretter det klassiske engelske brettet med 33 hull og 31 hopp."
				]
			}
		],
		faq: [
			{
				q: "Kan man hoppe diagonalt i solitaire?",
				a: "Ikke på brett med rutemønster, som det engelske, der du hopper opp, ned, til venstre eller til høyre. På trekanten kan du hoppe langs de to skrå sidene og langs radene."
			},
			{
				q: "Når har man vunnet?",
				a: "Du har vunnet når bare én kule er igjen. På brett der det er umulig, etterlater det beste spillet to eller tre kuler."
			}
		]
	},
	triangle: {
		title: "Trekantsolitaire: løsning med 13 hopp",
		description: "Slik vinner du trekantsolitaire med 15 hull: alle 13 hopp, det beste starthullet og et brett der du kan prøve selv.",
		h1: "Slik løser du trekantsolitaire",
		answer: "Med det øverste hullet tomt kan du vinne trekantsolitaire med 15 hull på 13 hopp. Hvert hopp fjerner én kule, så 14 kuler blir til én. Følg de 13 hoppene nedenfor, eller prøv brettet selv først.",
		sections: [
			{
				title: "Hvor vanskelig er trekanten?",
				text: [
					"Vi har telt alle mulige spill. Med det øverste hullet tomt finnes det 568 630 ulike spill, og 29 760 av dem ender med én kule. Det er omtrent 1 av 19.",
					"Det verste du kan gjøre derfra, er å kjøre deg fast med 8 kuler."
				]
			},
			{
				title: "Det beste starthullet",
				text: [
					"Du kan vinne fra alle starthull, men noen er mye snillere enn andre. Midt på en side gir flest vinnerspill, omtrent 1 av 13. De tre hullene midt på brettet er vanskeligst: Bare omtrent 1 av 89 spill ender med én kule."
				]
			},
			{
				title: "Tips for trekanten",
				text: [
					"De to mulige første hoppene er speilbilder av hverandre, så det spiller ingen rolle hvilket du velger.",
					"Få kulene ut av de tre hjørnene. Der kan ingen kule hoppe over dem."
				]
			}
		],
		faq: [
			{
				q: "Kan man alltid vinne trekantsolitaire?",
				a: "Du kan vinne fra alle starthull, men ikke fra alle stillinger. Ett feil hopp kan gjøre det umulig å ende med én kule."
			},
			{
				q: "Hvor havner den siste kulen?",
				a: "Når det øverste hullet er tomt fra start, kan den siste kulen bare havne i fire hull: det øverste, midten av nederste rad eller en av endene i rad 4."
			}
		],
		table: {
			start: "Tomt hull fra start",
			games: "Mulige spill",
			wins: "Ender med én kule",
			corner: "Et hjørne",
			next: "Ved siden av et hjørne",
			side: "Midt på en side",
			centre: "Ett av de tre midterste hullene"
		}
	},
	english: {
		title: "Solitaire med kuler: løsning fra 32 til 1",
		description: "Løsningen på engelsk solitaire med 33 hull: alle 31 hopp, fra 32 kuler til én i midten. Se dem trinn for trinn, eller spill selv.",
		h1: "Slik løser du engelsk solitaire",
		answer: "Engelsk solitaire har 33 hull og begynner med 32 kuler og et tomt hull i midten. Et perfekt spill tar 31 hopp og ender med én kule i midten. Her er alle 31 hoppene i rekkefølge.",
		sections: [
			{
				title: "Det klassiske brettet",
				text: [
					"Det engelske brettet er et kors der hver arm er tre hull bred. Det er brettet de fleste tenker på når de hører ordet solitaire.",
					"Brettet ser likt ut fra alle fire sider, så de fire mulige første hoppene er egentlig ett og det samme."
				]
			},
			{
				title: "Hvor den siste kulen kan havne",
				text: [
					"Når det midterste hullet er tomt fra start, kan en siste ensom kule bare havne i fem hull: i midten eller i det midterste hullet ytterst på en av de fire armene."
				]
			},
			{
				title: "Tips for det engelske brettet",
				text: [
					"Rydd én arm om gangen, og behold noen få kuler i midten til å hjelpe de andre ut.",
					"En kule i hjørnet av en arm kan aldri bli hoppet over. Den må hoppe ut selv, så flytt den mens den fortsatt har en nabo."
				]
			}
		],
		faq: [
			{
				q: "Hva er den korteste løsningen?",
				a: "Det tar alltid 31 hopp. Hvis flere hopp på rad med samme kule teller som ett trekk, har den korteste løsningen 18 trekk. Ernest Bergholt fant den i 1912, og John Beasley beviste i 1964 at det ikke finnes noen kortere."
			},
			{
				q: "Hvorfor tar det 31 hopp?",
				a: "Hvert hopp fjerner én kule. For å gå fra 32 kuler til én må du fjerne 31."
			}
		]
	},
	european: {
		title: "Europeisk solitaire: løsning for 37 hull",
		description: "Det beste spillet på det europeiske eller franske solitairebrettet med 37 hull: 34 hopp som etterlater to kuler, og hvorfor én er umulig.",
		h1: "Slik løser du europeisk solitaire",
		answer: "Det europeiske brettet, også kalt det franske, har 37 hull. Med det midterste hullet tomt kan du aldri ende med én kule. Det best mulige resultatet er to kuler, og det krever 34 hopp. Her er de, ett om gangen.",
		sections: [
			{
				title: "Fire hull mer enn det engelske brettet",
				text: [
					"Det europeiske brettet er det engelske korset med ett ekstra hull i hvert av de fire indre hjørnene. Det ser rundere ut og gir flere måter å hoppe på.",
					"De fire hullene endrer også hva som er mulig. På det engelske brettet kan du ende med én kule. Her går det ikke, selv om det tomme hullet også er i midten."
				]
			},
			{
				title: "Hvorfor to kuler er det beste resultatet",
				text: [
					"Fargelegg hullene på skrå i tre farger. Fra start er det 12 kuler på hver farge. En siste ensom kule ville kreve tall som aldri kan oppstå derfra."
				]
			},
			{
				title: "Tips for det europeiske brettet",
				text: [
					"Sikt mot to kuler, ikke én. Da vet du når du har spilt perfekt.",
					"Bruk de ekstra hjørnehullene tidlig, mens kulene der fortsatt har naboer å hoppe over."
				]
			}
		],
		faq: [
			{
				q: "Hva er forskjellen på det engelske og det europeiske brettet?",
				a: "Det engelske brettet har 33 hull, og det europeiske har 37. De fire ekstra hullene sitter i de indre hjørnene av korset."
			},
			{
				q: "Er to kuler et perfekt spill?",
				a: "Ja. Når det midterste hullet er tomt fra start, kan ingen ende med færre enn to kuler på det europeiske brettet."
			}
		]
	},
	diamond: {
		title: "Rombesolitaire: løsning for 41 hull",
		description: "Det beste spillet på det rombeformede solitairebrettet med 41 hull: 38 hopp som etterlater to kuler. Følg hvert hopp, eller spill her.",
		h1: "Slik løser du rombesolitaire",
		answer: "Rombebrettet har 41 hull og begynner med 40 kuler. Med det midterste hullet tomt er det best mulige resultatet to kuler etter 38 hopp. Én kule er umulig. Nedenfor ser du hvert hopp i et perfekt spill.",
		sections: [
			{
				title: "Et brett med en vanskelig kant",
				text: [
					"Romben har 16 hull langs kanten, og ingen kule kan noen gang hoppe over en kule som står i ett av dem. Hver kule på kanten må hoppe inn selv, og det er det som gjør brettet vanskelig."
				]
			},
			{
				title: "Hvorfor to kuler er det beste resultatet",
				text: [
					"Fargelegg hullene på skrå i tre farger. Fra start har fargene 14, 14 og 12 kuler. Alle tre tallene er partall, og derfra er det umulig å ende med én kule."
				]
			},
			{
				title: "Tips for romben",
				text: [
					"Få kulene inn fra kanten så tidlig du kan.",
					"Ikke tøm midten for fort. Kulene på kanten trenger noe å hoppe over."
				]
			}
		],
		faq: [
			{
				q: "Kan man ende med én kule på rombebrettet?",
				a: "Ikke når det midterste hullet er tomt fra start. Det best mulige resultatet er to kuler."
			},
			{
				q: "Hvor mange hopp tar et perfekt spill på romben?",
				a: "Det trengs 38 hopp for å gå fra 40 kuler til to."
			}
		]
	},
	plus: {
		title: "Plussolitaire: løsning for 45 hull",
		description: "Slik løser du det plussformede solitairebrettet med 45 hull: alle 43 hopp fra 44 kuler til én i midten. Følg løsningen, eller spill selv.",
		h1: "Slik løser du plussolitaire",
		answer: "Plussbrettet har 45 hull og begynner med 44 kuler. Du kan ende med én kule i midten, og det krever 43 hopp. Det er det største av de sju brettene i Ellen der én kule er mulig.",
		sections: [
			{
				title: "Det engelske brettet med lengre armer",
				text: [
					"Plussbrettet har samme form som det engelske, men hver arm er tre hull lang i stedet for to. Det gir 12 hull mer og 12 hopp mer.",
					"Tyskeren Johann Christian Wiegleb beskrev et brett med 45 hull i 1779."
				]
			},
			{
				title: "Tips for plussbrettet",
				text: [
					"De lange armene er problemet. Kulene ytterst trenger to eller flere hopp for å nå inn til midten, så begynn på dem tidlig.",
					"Ta én arm om gangen, og la det stå igjen kuler nær midten til de armene du ikke har tømt ennå."
				]
			}
		],
		faq: [
			{
				q: "Kan man ende med én kule på plussbrettet?",
				a: "Ja. Med det midterste hullet tomt fra start ender et perfekt spill med én kule i midten etter 43 hopp."
			},
			{
				q: "Er plussbrettet vanskeligere enn det engelske?",
				a: "Det er lengre. Det engelske brettet tar 31 hopp og plussbrettet 43, så det er flere steder du kan gjøre feil."
			}
		]
	},
	circle: {
		title: "Sirkelsolitaire: løsning for 49 hull",
		description: "Det beste spillet på det runde solitairebrettet med 49 hull: 46 hopp som etterlater to kuler. Se hvert hopp, eller spill brettet her.",
		h1: "Slik løser du sirkelsolitaire",
		answer: "Sirkelbrettet har 49 hull og begynner med 48 kuler. Med det midterste hullet tomt er det best mulige resultatet to kuler etter 46 hopp. Det er det største brettet i Ellen og det lengste perfekte spillet.",
		sections: [
			{
				title: "Det lengste spillet",
				text: [
					"Et perfekt spill på sirkelen tar 46 hopp, mot 31 på det engelske brettet. Det er god plass i midten, så den første delen føles lett. De siste 10 kulene avgjør spillet."
				]
			},
			{
				title: "Hvorfor to kuler er det beste resultatet",
				text: [
					"Fargelegg hullene på skrå i tre farger. Fra start har fargene 18, 18 og 12 kuler. Alle tre tallene er partall, og derfra er det umulig å ende med én kule."
				]
			},
			{
				title: "Tips for sirkelen",
				text: [
					"Fire hull stikker ut: ett øverst, ett nederst og ett på hver side. En kule der kan bare hoppe rett inn, så få den inn tidlig.",
					"Arbeid deg rundt langs kanten først, og hold kulene samlet. To grupper langt fra hverandre møtes sjelden igjen."
				]
			}
		],
		faq: [
			{
				q: "Kan man ende med én kule på sirkelbrettet?",
				a: "Ikke når det midterste hullet er tomt fra start. Det best mulige resultatet er to kuler."
			},
			{
				q: "Hvor mange hopp tar et perfekt spill på sirkelen?",
				a: "Det trengs 46 hopp for å gå fra 48 kuler til to."
			}
		]
	},
	arrow: {
		title: "Pilsolitaire: løsning for 29 hull",
		description: "Det beste spillet på det pilformede solitairebrettet med 29 hull: 25 hopp som etterlater tre kuler. Se hvert hopp, eller spill brettet her.",
		h1: "Slik løser du pilsolitaire",
		answer: "Pilbrettet har 29 hull og begynner med 28 kuler. Det best mulige resultatet er tre kuler etter 25 hopp. Vi har søkt gjennom alle stillinger som kan oppstå på brettet, og ingen av dem har færre enn tre kuler.",
		sections: [
			{
				title: "Lite, men ikke lett",
				text: [
					"Pilen er det nest minste brettet i Ellen og det eneste der tre kuler er et perfekt spill.",
					"En enkelt linje med fire hull stikker ut til høyre. Kulene der kan bare hoppe langs linjen, aldri opp eller ned."
				]
			},
			{
				title: "Tips for pilen",
				text: [
					"Ta deg av linjen først. Det perfekte spillet vårt begynner med et hopp fra linjen inn i det tomme hullet.",
					"Det finnes bare to mulige første hopp: ett fra høyre og ett fra venstre.",
					"Se opp for de to spisse hjørnene til venstre. Ingen kule kan hoppe over en kule som står der."
				]
			}
		],
		faq: [
			{
				q: "Kan man ende med én kule på pilbrettet?",
				a: "Nei. Med starthullet som Ellen bruker, er tre kuler det best mulige resultatet."
			},
			{
				q: "Hvordan vet dere at tre er best?",
				a: "Programmet vårt har gått gjennom alle stillinger som kan oppstå på brettet. Ingen spill ender med én eller to kuler."
			}
		]
	},
	impossible: {
		title: "Hvorfor solitaire ikke alltid kan ende med én kule",
		description: "Et kort bevis med tre farger viser hvorfor noen solitairebrett aldri kan ende med én kule. Med det beste resultatet for sju brett.",
		name: "Hvorfor én kule noen ganger er umulig",
		h1: "Hvorfor noen brett aldri kan ende med én kule",
		answer: "På noen solitairebrett er det umulig å ende med én kule, uansett hvor godt du spiller. Fargelegg hullene på skrå i tre farger. Hvis alle tre fargene begynner med et partall kuler, kan du aldri ende med én.",
		sections: [
			{
				title: "Beviset med tre farger",
				text: [
					"Fargelegg hullene på skrå: rød, grønn, blå, rød, grønn, blå. Da har tre hull på linje alltid tre ulike farger.",
					"Et hopp bruker tre hull på linje. To av fargene mister en kule, og den tredje får en. For hvert hopp veksler derfor alle tre tallene mellom partall og oddetall samtidig.",
					"Hvis alle tre tallene er partall fra start, er de alltid enten alle partall eller alle oddetall. Én siste kule ville bety 1, 0 og 0: ett oddetall og to partall. Det kan aldri skje."
				]
			},
			{
				title: "De sju brettene",
				text: [
					"Tabellen viser hvor mange kuler hver farge har fra start. På det europeiske brettet, romben og sirkelen er alle tre tallene partall, så to kuler er det beste du kan oppnå.",
					"Pilen er spesiell. Fargene utelukker ikke én kule, men et søk gjennom alle stillinger viser at tre er det beste resultatet."
				]
			}
		],
		faq: [
			{
				q: "Hvilke solitairebrett kan ende med én kule?",
				a: "Med starthullene som Ellen bruker, kan trekanten, det engelske brettet og plussbrettet ende med én kule. Det europeiske, romben og sirkelen ender i beste fall med to og pilen med tre."
			},
			{
				q: "Har det noe å si hvilket hull som er tomt fra start?",
				a: "Ja. Et annet tomt starthull endrer antall kuler på hver farge, og det kan endre det best mulige resultatet."
			}
		],
		table: {
			colours: "Kuler på hver farge",
			best: "Færrest mulig kuler igjen"
		}
	},
	daily: {
		title: "Dagens solitaire med kuler: ny oppgave hver dag",
		description: "Spill dagens solitaire med kuler på et trebrett, gratis og uten konto. En ny oppgave hver dag på et av sju brett.",
		name: "Dagens oppgave",
		h1: "Dagens solitaire med kuler",
		answer: "Her får du en ny solitaireoppgave hver dag. Datoen avgjør hvilket av de sju brettene du får, og hvilke hull som er tomme. Spill den rett i nettleseren, gratis og uten konto.",
		sections: [
			{
				title: "Slik virker dagens oppgave",
				text: [
					"Brettet skifter fra dag til dag: trekant, pil, engelsk, europeisk, rombe, pluss eller sirkel. Noen kuler er allerede borte når du begynner, så hver dag krever en ny plan.",
					"Reglene er de samme som alltid. Hopp over en kule, ta den bort, og sitt igjen med så få du kan. Du har tre hint."
				]
			},
			{
				title: "Bygg opp en rekke i appen",
				text: [
					"Ellen for iPhone har også en daglig oppgave. Appen teller hvor mange dager på rad du har spilt, og den virker uten internett."
				]
			}
		],
		faq: [
			{
				q: "Når kommer den nye oppgaven?",
				a: "Ved midnatt der du er. Siden bruker datoen på din egen telefon eller datamaskin."
			},
			{
				q: "Koster dagens oppgave noe?",
				a: "Nei. Den er gratis både her og i appen, uten reklame."
			}
		]
	},
	names: {
		title: "Solitaire med kuler: historie og navn",
		description: "Senku, Solo noble, Brainvita, Resta Um: ett spill med mange navn. Les hvor solitaire kommer fra, og hva spillet heter i andre land.",
		name: "Historie og navn",
		h1: "Historien om solitaire og spillets mange navn",
		answer: "Solitaire med kuler er over 300 år gammelt. De første sikre sporene kommer fra Frankrike i 1697. Siden har spillet spredt seg over hele verden, og det har et nytt navn i nesten hvert land.",
		sections: [
			{
				title: "Fra det franske hoffet til telefonen din",
				text: [
					"I august 1697 trykte det franske bladet Mercure galant brettet, reglene og noen oppgaver. Et kobberstikk fra samme år viser prinsessen av Soubise med spillet ved sin side.",
					"I 1710 skrev matematikeren Gottfried Wilhelm Leibniz om spillet. I 1779 beskrev Johann Christian Wiegleb et større brett med 45 hull.",
					"I 1912 løste Ernest Bergholt det engelske brettet på 18 trekk. I 1964 beviste John Beasley at ingen kan klare det på færre."
				]
			},
			{
				title: "Fangen i Bastillen",
				text: [
					"En utbredt historie forteller at en fange i Bastillen i Paris fant opp spillet for å få tiden til å gå. Det er en god historie, men det finnes ingen bevis for den."
				]
			},
			{
				title: "Hva spillet heter",
				text: [
					"De fleste navnene forteller en av to ting: at man spiller alene, eller at man spiller med pinner eller kuler i hull. Her er noen av dem."
				]
			}
		],
		faq: [
			{
				q: "Er Senku det samme som solitaire med kuler?",
				a: "Ja. Senku er det vanlige navnet på spansk. Reglene er de samme."
			},
			{
				q: "Er solitaire det samme som kabal?",
				a: "Nei. På engelsk kalles også kabaler for solitaire, fordi man spiller begge alene. Solitaire med kuler spilles med kuler eller pinner på et brett med hull."
			}
		],
		table: {
			country: "Land",
			name: "Navn"
		}
	}
} satisfies Guides;

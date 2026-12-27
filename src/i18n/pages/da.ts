import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Løsning",
		solutionTitle: "Et perfekt spil, hop for hop",
		howToRead: "Tæl rækkerne oppefra og hullerne fra venstre. Tryk på et hop for at se, hvordan brættet ser ud efter det.",
		step: "Række {r1}, hul {h1} til række {r2}, hul {h2}",
		at: "Hop {n} af {total}",
		next: "Næste hop",
		back: "Tilbage",
		facts: "Brættet i tal",
		holes: "Huller",
		marbles: "Kugler fra start",
		empty: "Tomt hul fra start",
		hole: "Række {row}, hul {hole}",
		best: "Færrest mulige kugler tilbage",
		jumps: "Hop i et perfekt spil",
		board: "Bræt",
		questions: "Spørgsmål",
		more: "Mere om solitaire med kugler",
		allBoards: "Løsninger til alle syv brætter",
		updated: "Opdateret {date}",
		source: "Kilde: Wikipedia",
		appLanguages: "Selve appen findes på engelsk, tysk, spansk, fransk og hollandsk."
	},
	rules: {
		title: "Solitaire med kugler: regler og tips",
		description: "Reglerne til solitaire med kugler i tre trin, tips til at få færre kugler tilbage og et træbræt, du kan øve dig på lige her.",
		name: "Sådan spiller du",
		h1: "Sådan spiller du solitaire med kugler",
		answer: "Solitaire er et brætspil for én person. Lad en kugle hoppe over nabokuglen og ned i et tomt hul, og fjern den kugle, du hoppede over. Fortsæt, indtil ingen kugle kan hoppe. Målet er at have så få kugler tilbage som muligt.",
		sections: [
			{
				title: "Reglerne",
				text: [
					"Der er en kugle i alle huller undtagen ét. En kugle kan kun hoppe over en kugle lige ved siden af, og kun når hullet bag den er tomt.",
					"Du hopper i lige linje, aldrig rundt om et hjørne. På brætter med kvadratisk net hopper du op, ned, til venstre og til højre. På trekanten kan du hoppe i alle brættets tre retninger.",
					"Hvert hop fjerner præcis én kugle. Spillet er slut, når ingen kugle kan hoppe."
				]
			},
			{
				title: "Tips til at få færre kugler tilbage",
				text: [
					"Arbejd fra kanten ind mod midten. En kugle, der står alene ude ved kanten, er svær at få med igen.",
					"Tøm hjørnerne tidligt. Ingen kugle kan hoppe over en kugle i et hjørne, så den må selv hoppe ud.",
					"Gør én del af brættet færdig, før du går i gang med den næste, og tænk to hop frem, før du flytter.",
					"Fortryd-knappen er en god lærer. Kører du fast, så gå tilbage til det sidste sted, hvor du havde et valg."
				]
			},
			{
				title: "Hvilket bræt skal du begynde med?",
				text: [
					"Begynd med trekanten. Den har 15 huller, og et perfekt spil tager 13 hop. Prøv derefter det klassiske engelske bræt med 33 huller og 31 hop."
				]
			}
		],
		faq: [
			{
				q: "Må man hoppe skråt i solitaire?",
				a: "Ikke på brætter med kvadratisk net som det engelske, hvor du hopper op, ned, til venstre eller til højre. På trekanten kan du hoppe langs de to skrå sider og langs rækkerne."
			},
			{
				q: "Hvornår har man vundet?",
				a: "Du har vundet, når der kun er én kugle tilbage. På brætter, hvor det er umuligt, efterlader det bedste spil to eller tre kugler."
			}
		]
	},
	triangle: {
		title: "Trekantsolitaire: løsning med 13 hop",
		description: "Sådan vinder du trekantsolitaire med 15 huller: alle 13 hop, det bedste starthul og et bræt, hvor du selv kan prøve.",
		h1: "Sådan løser du trekantsolitaire",
		answer: "Når det øverste hul er tomt, kan du vinde trekantsolitaire med 15 huller i 13 hop. Hvert hop fjerner én kugle, så 14 kugler bliver til én. Følg de 13 hop herunder, eller prøv selv på brættet først.",
		sections: [
			{
				title: "Hvor svær er trekanten?",
				text: [
					"Vi har talt alle mulige spil. Når det øverste hul er tomt, findes der 568.630 forskellige spil, og 29.760 af dem ender med én kugle. Det er cirka 1 ud af 19.",
					"Det værste, du kan gøre derfra, er at køre fast med 8 kugler."
				]
			},
			{
				title: "Det bedste starthul",
				text: [
					"Du kan vinde uanset, hvilket hul du starter med, men nogle er meget nemmere end andre. Midt på en side giver flest vinderspil, cirka 1 ud af 13. De tre huller midt på brættet er de sværeste: Kun cirka 1 ud af 89 spil ender med én kugle."
				]
			},
			{
				title: "Tips til trekanten",
				text: [
					"De to mulige første hop er spejlbilleder af hinanden, så det er lige meget, hvilket du vælger.",
					"Få kuglerne ud af de tre hjørner. Dér kan ingen kugle hoppe over dem."
				]
			}
		],
		faq: [
			{
				q: "Kan man altid vinde trekantsolitaire?",
				a: "Du kan vinde fra alle starthuller, men ikke fra alle stillinger. Ét forkert hop kan gøre det umuligt at ende med én kugle."
			},
			{
				q: "Hvor ender den sidste kugle?",
				a: "Når det øverste hul er tomt fra start, kan den sidste kugle kun ende i fire huller: det øverste hul, midten af den nederste række eller en af enderne i række 4."
			}
		],
		table: {
			start: "Tomt hul fra start",
			games: "Mulige spil",
			wins: "Ender med én kugle",
			corner: "Et hjørne",
			next: "Ved siden af et hjørne",
			side: "Midt på en side",
			centre: "Et af de tre midterste huller"
		}
	},
	english: {
		title: "Solitaire med kugler: løsning fra 32 til 1",
		description: "Løsningen til engelsk solitaire med 33 huller: alle 31 hop, fra 32 kugler til én i midten. Se dem trin for trin, eller spil selv.",
		h1: "Sådan løser du engelsk solitaire",
		answer: "Engelsk solitaire har 33 huller og begynder med 32 kugler og et tomt hul i midten. Et perfekt spil tager 31 hop og ender med én kugle i midten. Her er alle 31 hop i rækkefølge.",
		sections: [
			{
				title: "Det klassiske bræt",
				text: [
					"Det engelske bræt er et kors, hvor hver arm er tre huller bred. Det er det bræt, de fleste tænker på, når de hører ordet solitaire.",
					"Brættet ser ens ud fra alle fire sider, så de fire mulige første hop er i virkeligheden ét og det samme."
				]
			},
			{
				title: "Hvor den sidste kugle kan ende",
				text: [
					"Når det midterste hul er tomt fra start, kan en sidste enlig kugle kun ende i fem huller: i midten eller i det midterste hul yderst på en af de fire arme."
				]
			},
			{
				title: "Tips til det engelske bræt",
				text: [
					"Ryd én arm ad gangen, og behold nogle få kugler i midten til at hjælpe de andre ud.",
					"En kugle i hjørnet af en arm kan aldrig blive hoppet over. Den må selv hoppe ud, så flyt den, mens den stadig har en nabo."
				]
			}
		],
		faq: [
			{
				q: "Hvad er den korteste løsning?",
				a: "Det tager altid 31 hop. Hvis flere hop i træk med den samme kugle tæller som ét træk, har den korteste løsning 18 træk. Ernest Bergholt fandt den i 1912, og John Beasley beviste i 1964, at der ikke findes en kortere."
			},
			{
				q: "Hvorfor tager det 31 hop?",
				a: "Hvert hop fjerner én kugle. For at komme fra 32 kugler til én skal du fjerne 31."
			}
		]
	},
	european: {
		title: "Europæisk solitaire: løsning til 37 huller",
		description: "Det bedste spil på det europæiske eller franske solitairebræt med 37 huller: 34 hop, der efterlader to kugler, og hvorfor én er umuligt.",
		h1: "Sådan løser du europæisk solitaire",
		answer: "Det europæiske bræt, også kaldet det franske, har 37 huller. Når det midterste hul er tomt fra start, kan du aldrig ende med én kugle. Det bedste mulige resultat er to kugler, og det kræver 34 hop. Her er de, et for et.",
		sections: [
			{
				title: "Fire huller flere end det engelske bræt",
				text: [
					"Det europæiske bræt er det engelske kors med ét ekstra hul i hvert af de fire indre hjørner. Det ser rundere ud og giver flere muligheder for at hoppe.",
					"De fire huller ændrer også, hvad der kan lade sig gøre. På det engelske bræt kan du slutte med én kugle. Her kan du ikke, selv om det tomme hul også er i midten."
				]
			},
			{
				title: "Hvorfor to kugler er det bedste resultat",
				text: [
					"Farv hullerne på skrå i tre farver. Fra start er der 12 kugler på hver farve. En sidste enlig kugle ville kræve tal, som aldrig kan opstå derfra."
				]
			},
			{
				title: "Tips til det europæiske bræt",
				text: [
					"Gå efter to kugler, ikke én. Så ved du, hvornår du har spillet perfekt.",
					"Brug de ekstra hjørnehuller tidligt, mens kuglerne dér stadig har naboer at hoppe over."
				]
			}
		],
		faq: [
			{
				q: "Hvad er forskellen på det engelske og det europæiske bræt?",
				a: "Det engelske bræt har 33 huller, og det europæiske har 37. De fire ekstra huller sidder i korsets indre hjørner."
			},
			{
				q: "Er to kugler et perfekt spil?",
				a: "Ja. Når det midterste hul er tomt fra start, kan ingen slutte med færre end to kugler på det europæiske bræt."
			}
		]
	},
	diamond: {
		title: "Rombesolitaire: løsning til 41 huller",
		description: "Det bedste spil på det rombeformede solitairebræt med 41 huller: 38 hop, der efterlader to kugler. Følg hvert hop, eller spil selv her.",
		h1: "Sådan løser du rombesolitaire",
		answer: "Rombebrættet har 41 huller og begynder med 40 kugler. Når det midterste hul er tomt, er det bedste mulige resultat to kugler efter 38 hop. Én kugle er umuligt. Herunder kan du se hvert hop i et perfekt spil.",
		sections: [
			{
				title: "Et bræt med en svær kant",
				text: [
					"Romben har 16 huller langs kanten, og ingen kugle kan nogensinde hoppe over en kugle, der står i et af dem. Hver kugle på kanten må selv hoppe ind, og det er det, der gør brættet svært."
				]
			},
			{
				title: "Hvorfor to kugler er det bedste resultat",
				text: [
					"Farv hullerne på skrå i tre farver. Fra start har farverne 14, 14 og 12 kugler. Alle tre tal er lige, og derfra er det umuligt at ende med én kugle."
				]
			},
			{
				title: "Tips til romben",
				text: [
					"Få kuglerne ind fra kanten så tidligt, du kan.",
					"Tøm ikke midten for hurtigt. Kuglerne på kanten skal have noget at hoppe over."
				]
			}
		],
		faq: [
			{
				q: "Kan man ende med én kugle på rombebrættet?",
				a: "Ikke når det midterste hul er tomt fra start. Det bedste mulige resultat er to kugler."
			},
			{
				q: "Hvor mange hop er der i et perfekt spil på romben?",
				a: "Der skal 38 hop til at komme fra 40 kugler til to."
			}
		]
	},
	plus: {
		title: "Plussolitaire: løsning til 45 huller",
		description: "Sådan løser du det plusformede solitairebræt med 45 huller: alle 43 hop fra 44 kugler til én i midten. Følg løsningen, eller spil selv.",
		h1: "Sådan løser du plussolitaire",
		answer: "Plusbrættet har 45 huller og begynder med 44 kugler. Du kan ende med én kugle i midten, og det kræver 43 hop. Det er det største af Ellens syv brætter, hvor én kugle er muligt.",
		sections: [
			{
				title: "Det engelske bræt med længere arme",
				text: [
					"Plusbrættet har samme form som det engelske, men hver arm er tre huller lang i stedet for to. Det giver 12 huller mere og 12 hop mere.",
					"Tyskeren Johann Christian Wiegleb beskrev et bræt med 45 huller i 1779."
				]
			},
			{
				title: "Tips til plusbrættet",
				text: [
					"De lange arme er problemet. Kuglerne yderst skal bruge to eller flere hop for at nå ind til midten, så begynd på dem tidligt.",
					"Tag én arm ad gangen, og efterlad kugler tæt på midten til de arme, du ikke har tømt endnu."
				]
			}
		],
		faq: [
			{
				q: "Kan man ende med én kugle på plusbrættet?",
				a: "Ja. Når det midterste hul er tomt fra start, ender et perfekt spil med én kugle i midten efter 43 hop."
			},
			{
				q: "Er plusbrættet sværere end det engelske?",
				a: "Det er længere. Det engelske bræt tager 31 hop og plusbrættet 43, så der er flere steder, hvor du kan lave en fejl."
			}
		]
	},
	circle: {
		title: "Cirkelsolitaire: løsning til 49 huller",
		description: "Det bedste spil på det runde solitairebræt med 49 huller: 46 hop, der efterlader to kugler. Se hvert hop, eller spil brættet her.",
		h1: "Sådan løser du cirkelsolitaire",
		answer: "Cirkelbrættet har 49 huller og begynder med 48 kugler. Når det midterste hul er tomt, er det bedste mulige resultat to kugler efter 46 hop. Det er Ellens største bræt og det længste perfekte spil.",
		sections: [
			{
				title: "Det længste spil",
				text: [
					"Et perfekt spil på cirklen tager 46 hop mod 31 på det engelske bræt. Der er god plads i midten, så den første del føles let. De sidste 10 kugler afgør spillet."
				]
			},
			{
				title: "Hvorfor to kugler er det bedste resultat",
				text: [
					"Farv hullerne på skrå i tre farver. Fra start har farverne 18, 18 og 12 kugler. Alle tre tal er lige, og derfra er det umuligt at ende med én kugle."
				]
			},
			{
				title: "Tips til cirklen",
				text: [
					"Fire huller stikker ud: et øverst, et nederst og et i hver side. En kugle dér kan kun hoppe lige ind, så få den ind tidligt.",
					"Arbejd dig rundt langs kanten først, og hold kuglerne samlet. To grupper langt fra hinanden mødes sjældent igen."
				]
			}
		],
		faq: [
			{
				q: "Kan man ende med én kugle på cirkelbrættet?",
				a: "Ikke når det midterste hul er tomt fra start. Det bedste mulige resultat er to kugler."
			},
			{
				q: "Hvor mange hop er der i et perfekt spil på cirklen?",
				a: "Der skal 46 hop til at komme fra 48 kugler til to."
			}
		]
	},
	arrow: {
		title: "Pilsolitaire: løsning til 29 huller",
		description: "Det bedste spil på det pilformede solitairebræt med 29 huller: 25 hop, der efterlader tre kugler. Se hvert hop, eller spil brættet her.",
		h1: "Sådan løser du pilsolitaire",
		answer: "Pilbrættet har 29 huller og begynder med 28 kugler. Det bedste mulige resultat er tre kugler efter 25 hop. Vi har undersøgt alle stillinger, der kan opstå på brættet, og ingen af dem har færre end tre kugler.",
		sections: [
			{
				title: "Lille, men ikke let",
				text: [
					"Pilen er Ellens næstmindste bræt og det eneste, hvor tre kugler er et perfekt spil.",
					"En enkelt linje med fire huller stikker ud mod højre. Kuglerne dér kan kun hoppe langs linjen, aldrig op eller ned."
				]
			},
			{
				title: "Tips til pilen",
				text: [
					"Tag dig af linjen først. Vores perfekte spil begynder med et hop fra linjen ind i det tomme hul.",
					"Der er kun to mulige første hop: et fra højre og et fra venstre.",
					"Hold øje med de to spidse hjørner til venstre. Ingen kugle kan hoppe over en kugle, der står dér."
				]
			}
		],
		faq: [
			{
				q: "Kan man ende med én kugle på pilbrættet?",
				a: "Nej. Med det starthul, Ellen bruger, er tre kugler det bedste mulige resultat."
			},
			{
				q: "Hvordan ved I, at tre er det bedste?",
				a: "Vores program har gennemgået alle stillinger, der kan opstå på brættet. Intet spil ender med en eller to kugler."
			}
		]
	},
	impossible: {
		title: "Hvorfor solitaire ikke altid kan ende med én kugle",
		description: "Et kort bevis med tre farver viser, hvorfor nogle solitairebrætter aldrig kan ende med én kugle. Med det bedste resultat for syv brætter.",
		name: "Hvorfor én kugle nogle gange er umuligt",
		h1: "Hvorfor nogle brætter aldrig kan ende med én kugle",
		answer: "På nogle solitairebrætter er det umuligt at ende med én kugle, uanset hvor godt du spiller. Farv hullerne på skrå i tre farver. Hvis alle tre farver begynder med et lige antal kugler, kan du aldrig ende med én.",
		sections: [
			{
				title: "Beviset med tre farver",
				text: [
					"Farv hullerne på skrå: rød, grøn, blå, rød, grøn, blå. Så har tre huller på linje altid tre forskellige farver.",
					"Et hop bruger tre huller på linje. To af farverne mister en kugle, og den tredje får en. Ved hvert hop skifter alle tre tal derfor mellem lige og ulige på samme tid.",
					"Hvis alle tre tal er lige fra start, vil de altid enten alle være lige eller alle være ulige. Én sidste kugle ville betyde 1, 0 og 0: et ulige tal og to lige. Det kan aldrig ske."
				]
			},
			{
				title: "De syv brætter",
				text: [
					"Tabellen viser, hvor mange kugler hver farve har fra start. På det europæiske bræt, romben og cirklen er alle tre tal lige, så to kugler er det bedste, du kan opnå.",
					"Pilen er speciel. Farverne udelukker ikke én kugle, men en gennemgang af alle stillinger viser, at tre er det bedste resultat."
				]
			}
		],
		faq: [
			{
				q: "Hvilke solitairebrætter kan ende med én kugle?",
				a: "Med de starthuller, Ellen bruger, kan trekanten, det engelske bræt og plusbrættet ende med én kugle. Det europæiske, romben og cirklen ender i bedste fald med to og pilen med tre."
			},
			{
				q: "Betyder det noget, hvilket hul der er tomt fra start?",
				a: "Ja. Et andet tomt starthul ændrer antallet af kugler på hver farve, og det kan ændre det bedste mulige resultat."
			}
		],
		table: {
			colours: "Kugler på hver farve",
			best: "Færrest mulige kugler tilbage"
		}
	},
	daily: {
		title: "Daglig solitaire med kugler: ny opgave hver dag",
		description: "Spil dagens solitaire med kugler på et træbræt, gratis og uden konto. En ny opgave hver dag på et af syv brætter.",
		name: "Dagens opgave",
		h1: "Daglig solitaire med kugler",
		answer: "Her får du en ny solitaireopgave hver dag. Datoen bestemmer, hvilket af de syv brætter du får, og hvilke huller der er tomme. Spil den direkte i browseren, gratis og uden konto.",
		sections: [
			{
				title: "Sådan virker dagens opgave",
				text: [
					"Brættet skifter fra dag til dag: trekant, pil, engelsk, europæisk, rombe, plus eller cirkel. Nogle kugler er allerede væk, når du starter, så hver dag kræver en ny plan.",
					"Reglerne er de samme som altid. Hop over en kugle, tag den væk, og hav så få tilbage, du kan. Du har tre tip."
				]
			},
			{
				title: "Byg en stime op i appen",
				text: [
					"Ellen til iPhone har også en daglig opgave. Appen tæller, hvor mange dage i træk du har spillet, og den virker uden internet."
				]
			}
		],
		faq: [
			{
				q: "Hvornår kommer den nye opgave?",
				a: "Ved midnat, der hvor du er. Siden bruger datoen på din egen telefon eller computer."
			},
			{
				q: "Koster dagens opgave noget?",
				a: "Nej. Den er gratis både her og i appen, og der er ingen reklamer."
			}
		]
	},
	names: {
		title: "Solitaire med kugler: historie og navne",
		description: "Senku, Solo noble, Brainvita, Resta Um: ét spil med mange navne. Læs, hvor solitaire stammer fra, og hvad det hedder i andre lande.",
		name: "Historie og navne",
		h1: "Historien om solitaire og spillets mange navne",
		answer: "Solitaire med kugler er over 300 år gammelt. De første sikre spor stammer fra Frankrig i 1697. Siden har spillet bredt sig til hele verden, og det har et nyt navn i næsten hvert land.",
		sections: [
			{
				title: "Fra det franske hof til din telefon",
				text: [
					"I august 1697 trykte det franske blad Mercure galant brættet, reglerne og nogle opgaver. Et kobberstik fra samme år viser prinsessen af Soubise med spillet ved sin side.",
					"I 1710 skrev matematikeren Gottfried Wilhelm Leibniz om spillet. I 1779 beskrev Johann Christian Wiegleb et større bræt med 45 huller.",
					"I 1912 løste Ernest Bergholt det engelske bræt i 18 træk. I 1964 beviste John Beasley, at ingen kan gøre det i færre."
				]
			},
			{
				title: "Fangen i Bastillen",
				text: [
					"En udbredt historie fortæller, at en fange i Bastillen i Paris opfandt spillet for at få tiden til at gå. Det er en god historie, men der er intet bevis for den."
				]
			},
			{
				title: "Hvad spillet hedder",
				text: [
					"De fleste navne fortæller en af to ting: at man spiller alene, eller at man spiller med pinde eller kugler i huller. Her er nogle af dem."
				]
			}
		],
		faq: [
			{
				q: "Er Senku det samme som solitaire med kugler?",
				a: "Ja. Senku er det almindelige navn på spansk. Reglerne er de samme."
			},
			{
				q: "Er solitaire det samme som kabale?",
				a: "Nej. På engelsk kaldes kortkabaler også solitaire, fordi man spiller begge dele alene. Solitaire med kugler spilles med kugler eller pinde på et bræt med huller."
			}
		],
		table: {
			country: "Land",
			name: "Navn"
		}
	}
} satisfies Guides;

import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Lösning",
		solutionTitle: "Ett perfekt spel, hopp för hopp",
		howToRead: "Räkna raderna uppifrån och hålen från vänster. Tryck på ett hopp för att se hur brädet ser ut efteråt.",
		step: "Rad {r1}, hål {h1} till rad {r2}, hål {h2}",
		at: "Hopp {n} av {total}",
		next: "Nästa hopp",
		back: "Tillbaka",
		facts: "Brädet i siffror",
		holes: "Hål",
		marbles: "Kulor vid start",
		empty: "Tomt hål vid start",
		hole: "Rad {row}, hål {hole}",
		best: "Minsta antal kulor som kan bli kvar",
		jumps: "Hopp i ett perfekt spel",
		board: "Bräde",
		questions: "Frågor",
		more: "Mer om solitär med kulor",
		allBoards: "Lösningar till alla sju bräden",
		updated: "Uppdaterad {date}",
		source: "Källa: Wikipedia",
		appLanguages: "Själva appen finns på engelska, tyska, spanska, franska och nederländska."
	},
	rules: {
		title: "Solitär med kulor: regler och tips",
		description: "Reglerna för solitär med kulor i tre steg, tips som hjälper dig att få färre kulor kvar och ett träbräde att öva på direkt här.",
		name: "Så spelar du",
		h1: "Så spelar du solitär med kulor",
		answer: "Solitär är ett brädspel för en person. Låt en kula hoppa över grannkulan och ner i ett tomt hål, och ta bort kulan du hoppade över. Fortsätt tills ingen kula kan hoppa. Målet är att ha så få kulor kvar som möjligt.",
		sections: [
			{
				title: "Reglerna",
				text: [
					"Alla hål utom ett har en kula. En kula kan bara hoppa över en kula precis bredvid, och bara när hålet bakom den är tomt.",
					"Du hoppar i rät linje, aldrig runt ett hörn. På bräden med rutmönster hoppar du uppåt, nedåt, åt vänster och åt höger. På triangeln kan du hoppa i brädets alla tre riktningar.",
					"Varje hopp tar bort exakt en kula. Spelet är slut när ingen kula kan hoppa."
				]
			},
			{
				title: "Tips för att få färre kulor kvar",
				text: [
					"Arbeta från kanten in mot mitten. En ensam kula ute vid kanten är svår att få med igen.",
					"Töm hörnen tidigt. Ingen kula kan hoppa över en kula i ett hörn, så den måste själv hoppa ut.",
					"Gör klart en del av brädet innan du börjar på nästa, och tänk två hopp framåt innan du flyttar.",
					"Ångra-knappen är en bra lärare. När du kör fast, gå tillbaka till sista stället där du hade ett val."
				]
			},
			{
				title: "Vilket bräde ska du börja med?",
				text: [
					"Börja med triangeln. Den har 15 hål och ett perfekt spel tar 13 hopp. Prova sedan det klassiska engelska brädet med 33 hål och 31 hopp."
				]
			}
		],
		faq: [
			{
				q: "Får man hoppa diagonalt i solitär?",
				a: "Inte på bräden med rutmönster, som det engelska, där du hoppar uppåt, nedåt, åt vänster eller åt höger. På triangeln kan du hoppa längs de två sneda sidorna och längs raderna."
			},
			{
				q: "När har man vunnit?",
				a: "Du har vunnit när bara en kula är kvar. På bräden där det är omöjligt lämnar det bästa spelet två eller tre kulor."
			}
		]
	},
	triangle: {
		title: "Trekantssolitär: lösning på 13 hopp",
		description: "Så vinner du trekantssolitär med 15 hål: alla 13 hopp, det bästa starthålet och ett bräde där du kan prova själv.",
		h1: "Så löser du trekantssolitär",
		answer: "Med det översta hålet tomt kan du vinna trekantssolitär med 15 hål på 13 hopp. Varje hopp tar bort en kula, så 14 kulor blir en. Följ de 13 hoppen nedan, eller prova brädet själv först.",
		sections: [
			{
				title: "Hur svår är triangeln?",
				text: [
					"Vi har räknat alla möjliga spel. Med det översta hålet tomt finns det 568 630 olika spel, och 29 760 av dem slutar med en kula. Det är ungefär 1 av 19.",
					"Det sämsta du kan göra därifrån är att köra fast med 8 kulor."
				]
			},
			{
				title: "Det bästa starthålet",
				text: [
					"Du kan vinna från alla starthål, men vissa är mycket snällare än andra. Mitten av en sida ger flest vinnande spel, ungefär 1 av 13. De tre hålen i mitten av brädet är svårast: bara ungefär 1 av 89 spel slutar med en kula."
				]
			},
			{
				title: "Tips för triangeln",
				text: [
					"De två möjliga första hoppen är spegelbilder av varandra, så det spelar ingen roll vilket du väljer.",
					"Få ut kulorna ur de tre hörnen. Där kan ingen kula hoppa över dem."
				]
			}
		],
		faq: [
			{
				q: "Kan man alltid vinna trekantssolitär?",
				a: "Du kan vinna från alla starthål, men inte från alla ställningar. Ett enda fel hopp kan göra det omöjligt att sluta med en kula."
			},
			{
				q: "Var hamnar den sista kulan?",
				a: "Med det översta hålet tomt vid start kan den sista kulan bara hamna i fyra hål: det översta, mitten av den nedersta raden eller någon av ändarna på rad 4."
			}
		],
		table: {
			start: "Tomt hål vid start",
			games: "Möjliga spel",
			wins: "Slutar med en kula",
			corner: "Ett hörn",
			next: "Bredvid ett hörn",
			side: "Mitten av en sida",
			centre: "Ett av de tre mittersta hålen"
		}
	},
	english: {
		title: "Solitär lösning: från 32 kulor till 1",
		description: "Lösningen till engelsk solitär med 33 hål: alla 31 hopp, från 32 kulor till en i mitten. Gå igenom dem steg för steg eller spela själv.",
		h1: "Så löser du engelsk solitär",
		answer: "Engelsk solitär har 33 hål och börjar med 32 kulor och ett tomt hål i mitten. Ett perfekt spel tar 31 hopp och slutar med en kula i mitten. Här är alla 31 hopp i ordning.",
		sections: [
			{
				title: "Det klassiska brädet",
				text: [
					"Det engelska brädet är ett kors där varje arm är tre hål bred. Det är brädet de flesta tänker på när de hör ordet solitär.",
					"Brädet ser likadant ut från alla fyra håll, så de fyra möjliga första hoppen är egentligen ett och samma."
				]
			},
			{
				title: "Var den sista kulan kan hamna",
				text: [
					"Med mitthålet tomt vid start kan en sista ensam kula bara hamna i fem hål: i mitten eller i det mittersta hålet längst ut på en av de fyra armarna."
				]
			},
			{
				title: "Tips för det engelska brädet",
				text: [
					"Rensa en arm i taget och behåll några kulor i mitten för att hjälpa de andra ut.",
					"En kula i hörnet av en arm kan aldrig bli överhoppad. Den måste själv hoppa ut, så flytta den medan den fortfarande har en granne."
				]
			}
		],
		faq: [
			{
				q: "Vilken är den kortaste lösningen?",
				a: "Det tar alltid 31 hopp. Om flera hopp i rad med samma kula räknas som ett drag har den kortaste lösningen 18 drag. Ernest Bergholt hittade den 1912, och John Beasley bevisade 1964 att det inte finns någon kortare."
			},
			{
				q: "Varför tar det 31 hopp?",
				a: "Varje hopp tar bort en kula. För att gå från 32 kulor till en måste du ta bort 31."
			}
		]
	},
	european: {
		title: "Europeisk solitär: lösning för 37 hål",
		description: "Det bästa spelet på det europeiska eller franska solitärbrädet med 37 hål: 34 hopp som lämnar två kulor, och varför en är omöjligt.",
		h1: "Så löser du europeisk solitär",
		answer: "Det europeiska brädet, även kallat det franska, har 37 hål. Med mitthålet tomt vid start kan du aldrig sluta med en kula. Det bästa möjliga resultatet är två kulor, och det kräver 34 hopp. Här är de, ett i taget.",
		sections: [
			{
				title: "Fyra hål fler än det engelska brädet",
				text: [
					"Det europeiska brädet är det engelska korset med ett extra hål i vart och ett av de fyra inre hörnen. Det ser rundare ut och ger fler sätt att hoppa.",
					"De fyra hålen ändrar också vad som är möjligt. På det engelska brädet kan du sluta med en kula. Här går det inte, trots att det tomma hålet också är i mitten."
				]
			},
			{
				title: "Varför två kulor är det bästa resultatet",
				text: [
					"Färglägg hålen diagonalt i tre färger. Vid start finns det 12 kulor på varje färg. En sista ensam kula skulle kräva tal som aldrig kan uppstå därifrån."
				]
			},
			{
				title: "Tips för det europeiska brädet",
				text: [
					"Sikta på två kulor, inte en. Då vet du när du har spelat perfekt.",
					"Använd de extra hörnhålen tidigt, medan kulorna där fortfarande har grannar att hoppa över."
				]
			}
		],
		faq: [
			{
				q: "Vad är skillnaden mellan det engelska och det europeiska brädet?",
				a: "Det engelska brädet har 33 hål och det europeiska har 37. De fyra extra hålen sitter i korsets inre hörn."
			},
			{
				q: "Är två kulor ett perfekt spel?",
				a: "Ja. Med mitthålet tomt vid start kan ingen sluta med färre än två kulor på det europeiska brädet."
			}
		]
	},
	diamond: {
		title: "Rombsolitär: lösning för 41 hål",
		description: "Det bästa spelet på det rombformade solitärbrädet med 41 hål: 38 hopp som lämnar två kulor. Följ varje hopp eller spela själv här.",
		h1: "Så löser du rombsolitär",
		answer: "Rombbrädet har 41 hål och börjar med 40 kulor. Med mitthålet tomt är det bästa möjliga resultatet två kulor efter 38 hopp. En kula är omöjligt. Nedan ser du varje hopp i ett perfekt spel.",
		sections: [
			{
				title: "Ett bräde med en svår kant",
				text: [
					"Romben har 16 hål längs kanten, och ingen kula kan någonsin hoppa över en kula som står i något av dem. Varje kula på kanten måste själv hoppa in, och det är det som gör brädet svårt."
				]
			},
			{
				title: "Varför två kulor är det bästa resultatet",
				text: [
					"Färglägg hålen diagonalt i tre färger. Vid start har färgerna 14, 14 och 12 kulor. Alla tre talen är jämna, och därifrån går det inte att sluta med en kula."
				]
			},
			{
				title: "Tips för romben",
				text: [
					"Ta in kulorna från kanten så tidigt du kan.",
					"Töm inte mitten för snabbt. Kulorna på kanten behöver något att hoppa över."
				]
			}
		],
		faq: [
			{
				q: "Kan man sluta med en kula på rombbrädet?",
				a: "Inte när mitthålet är tomt vid start. Det bästa möjliga resultatet är två kulor."
			},
			{
				q: "Hur många hopp tar ett perfekt spel på romben?",
				a: "Det krävs 38 hopp för att gå från 40 kulor till två."
			}
		]
	},
	plus: {
		title: "Plussolitär: lösning för 45 hål",
		description: "Så löser du det plusformade solitärbrädet med 45 hål: alla 43 hopp från 44 kulor till en i mitten. Följ lösningen eller spela själv.",
		h1: "Så löser du plussolitär",
		answer: "Plusbrädet har 45 hål och börjar med 44 kulor. Du kan sluta med en kula i mitten, och det kräver 43 hopp. Det är det största av Ellens sju bräden där en kula är möjligt.",
		sections: [
			{
				title: "Det engelska brädet med längre armar",
				text: [
					"Plusbrädet har samma form som det engelska, men varje arm är tre hål lång i stället för två. Det ger 12 hål till och 12 hopp till.",
					"Tysken Johann Christian Wiegleb beskrev ett bräde med 45 hål år 1779."
				]
			},
			{
				title: "Tips för plusbrädet",
				text: [
					"De långa armarna är problemet. Kulorna längst ut behöver två eller fler hopp för att nå mitten, så börja med dem tidigt.",
					"Ta en arm i taget och lämna kulor nära mitten till de armar som du ännu inte har tömt."
				]
			}
		],
		faq: [
			{
				q: "Kan man sluta med en kula på plusbrädet?",
				a: "Ja. Med mitthålet tomt vid start slutar ett perfekt spel med en kula i mitten efter 43 hopp."
			},
			{
				q: "Är plusbrädet svårare än det engelska?",
				a: "Det är längre. Det engelska brädet tar 31 hopp och plusbrädet 43, så det finns fler ställen där du kan göra fel."
			}
		]
	},
	circle: {
		title: "Cirkelsolitär: lösning för 49 hål",
		description: "Det bästa spelet på det runda solitärbrädet med 49 hål: 46 hopp som lämnar två kulor. Se varje hopp eller spela brädet här.",
		h1: "Så löser du cirkelsolitär",
		answer: "Cirkelbrädet har 49 hål och börjar med 48 kulor. Med mitthålet tomt är det bästa möjliga resultatet två kulor efter 46 hopp. Det är Ellens största bräde och det längsta perfekta spelet.",
		sections: [
			{
				title: "Det längsta spelet",
				text: [
					"Ett perfekt spel på cirkeln tar 46 hopp, mot 31 på det engelska brädet. Det finns gott om plats i mitten, så den första delen känns lätt. De sista 10 kulorna avgör spelet."
				]
			},
			{
				title: "Varför två kulor är det bästa resultatet",
				text: [
					"Färglägg hålen diagonalt i tre färger. Vid start har färgerna 18, 18 och 12 kulor. Alla tre talen är jämna, och därifrån går det inte att sluta med en kula."
				]
			},
			{
				title: "Tips för cirkeln",
				text: [
					"Fyra hål sticker ut: ett upptill, ett nedtill och ett på varje sida. En kula där kan bara hoppa rakt in, så få in den tidigt.",
					"Arbeta dig runt kanten först och håll ihop kulorna. Två grupper långt från varandra möts sällan igen."
				]
			}
		],
		faq: [
			{
				q: "Kan man sluta med en kula på cirkelbrädet?",
				a: "Inte när mitthålet är tomt vid start. Det bästa möjliga resultatet är två kulor."
			},
			{
				q: "Hur många hopp tar ett perfekt spel på cirkeln?",
				a: "Det krävs 46 hopp för att gå från 48 kulor till två."
			}
		]
	},
	arrow: {
		title: "Pilsolitär: lösning för 29 hål",
		description: "Det bästa spelet på det pilformade solitärbrädet med 29 hål: 25 hopp som lämnar tre kulor. Se varje hopp eller spela brädet här.",
		h1: "Så löser du pilsolitär",
		answer: "Pilbrädet har 29 hål och börjar med 28 kulor. Det bästa möjliga resultatet är tre kulor efter 25 hopp. Vi har sökt igenom alla ställningar som kan uppstå på brädet, och ingen av dem har färre än tre kulor.",
		sections: [
			{
				title: "Litet, men inte lätt",
				text: [
					"Pilen är Ellens näst minsta bräde och det enda där tre kulor är ett perfekt spel.",
					"En enda linje med fyra hål sticker ut åt höger. Kulorna där kan bara hoppa längs linjen, aldrig uppåt eller nedåt."
				]
			},
			{
				title: "Tips för pilen",
				text: [
					"Ta hand om linjen först. Vårt perfekta spel börjar med ett hopp från linjen in i det tomma hålet.",
					"Det finns bara två möjliga första hopp: ett från höger och ett från vänster.",
					"Se upp med de två spetsiga hörnen till vänster. Ingen kula kan hoppa över en kula som står där."
				]
			}
		],
		faq: [
			{
				q: "Kan man sluta med en kula på pilbrädet?",
				a: "Nej. Med det starthål som Ellen använder är tre kulor det bästa möjliga resultatet."
			},
			{
				q: "Hur vet ni att tre är bäst?",
				a: "Vårt program har gått igenom alla ställningar som kan uppstå på brädet. Inget spel slutar med en eller två kulor."
			}
		]
	},
	impossible: {
		title: "Varför solitär inte alltid kan sluta med en kula",
		description: "Ett kort bevis med tre färger visar varför vissa solitärbräden aldrig kan sluta med en kula. Med det bästa resultatet för sju bräden.",
		name: "Varför en kula ibland är omöjligt",
		h1: "Varför vissa bräden aldrig kan sluta med en kula",
		answer: "På vissa solitärbräden är det omöjligt att sluta med en kula, hur bra du än spelar. Färglägg hålen diagonalt i tre färger. Om alla tre färgerna börjar med ett jämnt antal kulor kan du aldrig sluta med en.",
		sections: [
			{
				title: "Beviset med tre färger",
				text: [
					"Färglägg hålen diagonalt: rött, grönt, blått, rött, grönt, blått. Då har tre hål i linje alltid tre olika färger.",
					"Ett hopp använder tre hål i linje. Två av färgerna förlorar en kula och den tredje får en. Vid varje hopp växlar därför alla tre talen mellan jämnt och udda på samma gång.",
					"Om alla tre talen är jämna vid start är de alltid antingen alla jämna eller alla udda. En sista kula skulle betyda 1, 0 och 0: ett udda tal och två jämna. Det kan aldrig hända."
				]
			},
			{
				title: "De sju brädena",
				text: [
					"Tabellen visar hur många kulor varje färg har vid start. På det europeiska brädet, romben och cirkeln är alla tre talen jämna, så två kulor är det bästa du kan uppnå.",
					"Pilen är speciell. Färgerna utesluter inte en kula, men en sökning genom alla ställningar visar att tre är det bästa resultatet."
				]
			}
		],
		faq: [
			{
				q: "Vilka solitärbräden kan sluta med en kula?",
				a: "Med de starthål som Ellen använder kan triangeln, det engelska brädet och plusbrädet sluta med en kula. Det europeiska, romben och cirkeln slutar som bäst med två och pilen med tre."
			},
			{
				q: "Spelar det någon roll vilket hål som är tomt vid start?",
				a: "Ja. Ett annat tomt starthål ändrar antalet kulor på varje färg, och det kan ändra det bästa möjliga resultatet."
			}
		],
		table: {
			colours: "Kulor på varje färg",
			best: "Minsta antal kulor som kan bli kvar"
		}
	},
	daily: {
		title: "Dagens solitär med kulor: nytt pussel varje dag",
		description: "Spela dagens solitär med kulor på ett träbräde, gratis och utan konto. Ett nytt pussel varje dag på ett av sju bräden.",
		name: "Dagens pussel",
		h1: "Dagens solitär med kulor",
		answer: "Här får du ett nytt solitärpussel varje dag. Datumet avgör vilket av de sju brädena du får och vilka hål som är tomma. Spela det direkt i webbläsaren, gratis och utan konto.",
		sections: [
			{
				title: "Så fungerar dagens pussel",
				text: [
					"Brädet byts från dag till dag: triangel, pil, engelskt, europeiskt, romb, plus eller cirkel. Några kulor är redan borta när du börjar, så varje dag kräver en ny plan.",
					"Reglerna är desamma som alltid. Hoppa över en kula, ta bort den och få så få kvar som du kan. Du har tre tips."
				]
			},
			{
				title: "Bygg upp en svit i appen",
				text: [
					"Ellen för iPhone har också ett dagligt pussel. Appen räknar hur många dagar i rad du har spelat, och den fungerar utan internet."
				]
			}
		],
		faq: [
			{
				q: "När kommer det nya pusslet?",
				a: "Vid midnatt där du är. Sidan använder datumet på din egen telefon eller dator."
			},
			{
				q: "Kostar dagens pussel något?",
				a: "Nej. Det är gratis både här och i appen, utan reklam."
			}
		]
	},
	names: {
		title: "Solitär med kulor: historia och namn",
		description: "Senku, Solo noble, Brainvita, Resta Um: ett spel med många namn. Läs var solitär kommer ifrån och vad spelet heter i andra länder.",
		name: "Historia och namn",
		h1: "Solitärens historia och spelets många namn",
		answer: "Solitär med kulor är över 300 år gammalt. De första säkra spåren kommer från Frankrike 1697. Sedan dess har spelet spritts över hela världen, och det har ett nytt namn i nästan varje land.",
		sections: [
			{
				title: "Från det franska hovet till din telefon",
				text: [
					"I augusti 1697 tryckte den franska tidskriften Mercure galant brädet, reglerna och några pussel. Ett kopparstick från samma år visar prinsessan av Soubise med spelet bredvid sig.",
					"År 1710 skrev matematikern Gottfried Wilhelm Leibniz om spelet. År 1779 beskrev Johann Christian Wiegleb ett större bräde med 45 hål.",
					"År 1912 löste Ernest Bergholt det engelska brädet på 18 drag. År 1964 bevisade John Beasley att ingen kan göra det på färre."
				]
			},
			{
				title: "Fången i Bastiljen",
				text: [
					"En spridd historia berättar att en fånge i Bastiljen i Paris uppfann spelet för att få tiden att gå. Det är en bra historia, men det finns inga bevis för den."
				]
			},
			{
				title: "Vad spelet kallas",
				text: [
					"De flesta namnen säger en av två saker: att man spelar ensam, eller att man spelar med pinnar eller kulor i hål. Här är några av dem."
				]
			}
		],
		faq: [
			{
				q: "Är Senku samma sak som solitär med kulor?",
				a: "Ja. Senku är det vanliga namnet på spanska. Reglerna är desamma."
			},
			{
				q: "Är solitär samma sak som patiens?",
				a: "Nej. På engelska kallas även patienser för solitaire, eftersom man spelar båda ensam. Solitär med kulor spelas med kulor eller pinnar på ett bräde med hål."
			}
		],
		table: {
			country: "Land",
			name: "Namn"
		}
	}
} satisfies Guides;

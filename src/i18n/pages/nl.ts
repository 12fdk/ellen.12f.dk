import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Oplossing",
		solutionTitle: "Een perfect spel, sprong voor sprong",
		howToRead: "Tel de rijen van bovenaf en de gaten van links. Tik op een sprong om het bord erna te zien.",
		step: "Van rij {r1}, gat {h1} naar rij {r2}, gat {h2}",
		at: "Sprong {n} van {total}",
		next: "Volgende sprong",
		back: "Terug",
		facts: "Het bord in cijfers",
		holes: "Gaten",
		marbles: "Knikkers bij de start",
		empty: "Leeg gat bij de start",
		hole: "Rij {row}, gat {hole}",
		best: "Minste aantal knikkers dat kan overblijven",
		jumps: "Sprongen in een perfect spel",
		board: "Bord",
		questions: "Vragen",
		more: "Meer over het solitaire pinnenspel",
		allBoards: "Oplossingen voor alle zeven borden",
		updated: "Bijgewerkt op {date}",
		source: "Bron: Wikipedia",
		appLanguages: "De app zelf is in het Engels, Duits, Spaans, Frans en Nederlands."
	},
	rules: {
		title: "Solitaire pinnenspel: spelregels en tips",
		description: "De spelregels van het solitaire pinnenspel in drie stappen, tips om minder knikkers over te houden en een houten bord om hier te oefenen.",
		name: "Zo speel je",
		h1: "Zo speel je het solitaire pinnenspel",
		answer: "Het solitaire pinnenspel, ook wel solo noble genoemd, is een bordspel voor één speler. Spring met een knikker over de knikker ernaast in een leeg gat en haal de knikker weg waar je overheen sprong. Ga door tot geen knikker meer kan springen. Het doel is om zo min mogelijk knikkers over te houden.",
		sections: [
			{
				title: "De regels",
				text: [
					"In elk gat ligt een knikker, behalve in één. Een knikker kan alleen over een knikker vlak naast zich springen, en alleen als het gat daarachter leeg is.",
					"Je springt in een rechte lijn, nooit een hoek om. Op borden met een vierkant raster spring je omhoog, omlaag, naar links en naar rechts. Op de driehoek kun je in alle drie de richtingen van het bord springen.",
					"Elke sprong haalt precies één knikker weg. Het spel is voorbij als geen knikker meer kan springen."
				]
			},
			{
				title: "Tips om minder knikkers over te houden",
				text: [
					"Werk van de rand naar het midden. Een knikker die alleen aan de rand ligt, krijg je moeilijk terug.",
					"Maak de hoeken vroeg leeg. Geen knikker kan over een knikker in een hoek springen, dus die moet er zelf uit springen.",
					"Werk één deel van het bord af voordat je aan het volgende begint, en denk twee sprongen vooruit voordat je zet.",
					"De knop Terug is een goede leermeester. Loop je vast, ga dan terug naar het laatste moment waarop je kon kiezen."
				]
			},
			{
				title: "Met welk bord begin je",
				text: [
					"Begin met de driehoek. Die heeft 15 gaten en een perfect spel telt 13 sprongen. Probeer daarna het Engelse bord, de klassieker, met 33 gaten en 31 sprongen."
				]
			}
		],
		faq: [
			{
				q: "Kun je schuin springen bij het solitaire pinnenspel?",
				a: "Niet op borden met een vierkant raster zoals het Engelse bord: daar spring je omhoog, omlaag, naar links of naar rechts. Op de driehoek kun je langs de twee schuine zijden en langs de rijen springen."
			},
			{
				q: "Wanneer heb je gewonnen?",
				a: "Je wint als er één knikker overblijft. Op borden waar dat niet kan, houd je bij het beste spel twee of drie knikkers over."
			}
		]
	},
	triangle: {
		title: "Driehoek pinnenspel: oplossing in 13 sprongen",
		description: "Zo win je het driehoekspel met 15 gaten: alle 13 sprongen, het beste startgat en een bord om het zelf te proberen.",
		h1: "Zo los je het driehoekspel op",
		answer: "Met het bovenste gat leeg kun je het driehoekspel met 15 gaten winnen in 13 sprongen. Elke sprong haalt één knikker weg, dus van 14 knikkers blijft er één over. Volg hieronder de 13 sprongen, of speel het bord eerst zelf.",
		sections: [
			{
				title: "Hoe moeilijk is de driehoek?",
				text: [
					"We hebben alle mogelijke spellen geteld. Met het bovenste gat leeg zijn er 568.630 verschillende spellen, en 29.760 daarvan eindigen met één knikker. Dat is ongeveer 1 op de 19.",
					"Het ergste dat je vanaf daar kan overkomen, is dat je vastloopt met 8 knikkers."
				]
			},
			{
				title: "Het beste startgat",
				text: [
					"Je kunt winnen vanaf elk startgat, maar sommige zijn een stuk gunstiger. Het midden van een zijde geeft de meeste winnende spellen, ongeveer 1 op de 13. De drie gaten in het midden van het bord zijn het moeilijkst: slechts ongeveer 1 op de 89 spellen eindigt met één knikker."
				]
			},
			{
				title: "Tips voor de driehoek",
				text: [
					"De twee mogelijke eerste sprongen zijn elkaars spiegelbeeld, dus het maakt niet uit welke je kiest.",
					"Haal de knikkers uit de drie hoeken. Daar kan geen knikker over ze heen springen."
				]
			}
		],
		faq: [
			{
				q: "Kun je het driehoekspel altijd winnen?",
				a: "Je kunt vanaf elk startgat winnen, maar niet vanuit elke stand. Eén verkeerde sprong kan het onmogelijk maken om met één knikker te eindigen."
			},
			{
				q: "Waar eindigt de laatste knikker?",
				a: "Is bij de start het bovenste gat leeg, dan kan de laatste knikker maar in vier gaten eindigen: het bovenste gat, het midden van de onderste rij of een van de twee uiteinden van rij 4."
			}
		],
		table: {
			start: "Leeg gat bij de start",
			games: "Mogelijke spellen",
			wins: "Eindigen met één knikker",
			corner: "Een hoek",
			next: "Naast een hoek",
			side: "Het midden van een zijde",
			centre: "Een van de drie middelste gaten"
		}
	},
	english: {
		title: "Solitaire oplossing: van 32 knikkers naar 1",
		description: "De oplossing van het solitaire pinnenspel met 33 gaten: alle 31 sprongen, van 32 knikkers naar één in het midden. Bekijk ze of speel zelf.",
		h1: "Zo los je het Engelse solitaire pinnenspel op",
		answer: "Het Engelse solitaire pinnenspel, ook bekend als solo noble, heeft 33 gaten en begint met 32 knikkers en een leeg gat in het midden. Een perfect spel telt 31 sprongen en eindigt met één knikker in het midden. Hier staan alle 31 sprongen op volgorde.",
		sections: [
			{
				title: "Het klassieke bord",
				text: [
					"Het Engelse bord is een kruis met armen van drie gaten breed. Aan dit bord denken de meeste mensen bij het solitaire pinnenspel.",
					"Het bord ziet er van alle vier de kanten hetzelfde uit, dus de vier mogelijke eerste sprongen zijn eigenlijk één en dezelfde."
				]
			},
			{
				title: "Waar de laatste knikker kan eindigen",
				text: [
					"Is het middelste gat bij de start leeg, dan kan een laatste knikker maar in vijf gaten eindigen: in het midden, of in het middelste gat aan het uiteinde van een van de vier armen."
				]
			},
			{
				title: "Tips voor het Engelse bord",
				text: [
					"Maak één arm tegelijk leeg en houd een paar knikkers in het midden om de andere eruit te helpen.",
					"Over een knikker in de hoek van een arm kan nooit gesprongen worden. Die moet er zelf uit springen, dus zet hem zolang hij nog een buur heeft."
				]
			}
		],
		faq: [
			{
				q: "Wat is de kortste oplossing?",
				a: "Er zijn altijd 31 sprongen nodig. Tel je meerdere sprongen achter elkaar met dezelfde knikker als één zet, dan telt de kortste oplossing 18 zetten. Ernest Bergholt vond die in 1912, en John Beasley bewees in 1964 dat er geen kortere bestaat."
			},
			{
				q: "Waarom zijn er 31 sprongen nodig?",
				a: "Elke sprong haalt één knikker weg. Om van 32 knikkers naar één te gaan moet je er 31 weghalen."
			}
		]
	},
	european: {
		title: "Europees solitaire pinnenspel: oplossing, 37 gaten",
		description: "Het beste spel op het Europese of Franse solitairebord met 37 gaten: 34 sprongen tot twee knikkers, en waarom één knikker onmogelijk is.",
		h1: "Zo los je het Europese solitaire pinnenspel op",
		answer: "Het Europese bord, ook wel het Franse bord genoemd, heeft 37 gaten. Met het middelste gat leeg kun je nooit met één knikker eindigen. Het best mogelijke resultaat is twee knikkers, en daarvoor zijn 34 sprongen nodig. Hier zijn ze, één voor één.",
		sections: [
			{
				title: "Vier gaten meer dan het Engelse bord",
				text: [
					"Het Europese bord is het Engelse kruis met een extra gat in elk van de vier binnenhoeken. Het oogt ronder en biedt meer manieren om te springen.",
					"Die vier gaten veranderen ook wat mogelijk is. Op het Engelse bord kun je één knikker overhouden. Hier lukt dat niet, met hetzelfde lege gat in het midden."
				]
			},
			{
				title: "Waarom twee het beste resultaat is",
				text: [
					"Kleur de gaten langs de diagonalen in drie kleuren. Bij de start liggen er 12 knikkers op elke kleur. Voor één laatste knikker zijn aantallen nodig die van daaruit nooit ontstaan."
				]
			},
			{
				title: "Tips voor het Europese bord",
				text: [
					"Mik op twee knikkers, niet op één. Dan weet je wanneer je een perfect spel hebt gespeeld.",
					"Gebruik de extra hoekgaten vroeg, zolang er nog buren zijn om overheen te springen."
				]
			}
		],
		faq: [
			{
				q: "Wat is het verschil tussen het Engelse en het Europese bord?",
				a: "Het Engelse bord heeft 33 gaten en het Europese bord heeft er 37. De vier extra gaten zitten in de binnenhoeken van het kruis."
			},
			{
				q: "Zijn twee knikkers een perfect spel?",
				a: "Ja. Met het middelste gat leeg bij de start kan niemand op het Europese bord minder dan twee knikkers overhouden."
			}
		]
	},
	diamond: {
		title: "Solitaire pinnenspel ruit: oplossing, 41 gaten",
		description: "Het beste spel op het ruitvormige solitairebord met 41 gaten: 38 sprongen tot twee knikkers. Volg elke sprong of speel het bord hier.",
		h1: "Zo los je het solitairebord in ruitvorm op",
		answer: "Het ruitbord heeft 41 gaten en begint met 40 knikkers. Met het middelste gat leeg is het best mogelijke resultaat twee knikkers, na 38 sprongen. Eén knikker is onmogelijk. Hieronder zie je elke sprong van een perfect spel.",
		sections: [
			{
				title: "Een bord met een lastige rand",
				text: [
					"De ruit heeft 16 gaten langs de rand, en over een knikker in zo’n gat kan nooit gesprongen worden. Elke knikker aan de rand moet zelf naar binnen springen, en dat maakt dit bord lastig."
				]
			},
			{
				title: "Waarom twee het beste resultaat is",
				text: [
					"Kleur de gaten langs de diagonalen in drie kleuren. Bij de start hebben de kleuren 14, 14 en 12 knikkers. Alle drie de getallen zijn even, en vanaf daar is één enkele knikker onmogelijk."
				]
			},
			{
				title: "Tips voor de ruit",
				text: [
					"Breng zo vroeg mogelijk knikkers van de rand naar binnen.",
					"Maak het midden niet te snel leeg. De knikkers aan de rand hebben iets nodig om overheen te springen."
				]
			}
		],
		faq: [
			{
				q: "Kun je op het ruitbord met één knikker eindigen?",
				a: "Niet als het middelste gat bij de start leeg is. Het best mogelijke resultaat is twee knikkers."
			},
			{
				q: "Hoeveel sprongen telt een perfect spel op de ruit?",
				a: "Er zijn 38 sprongen nodig om van 40 knikkers naar twee te gaan."
			}
		]
	},
	plus: {
		title: "Solitaire pinnenspel plus: oplossing, 45 gaten",
		description: "Zo los je het solitairebord in plusvorm met 45 gaten op: alle 43 sprongen van 44 knikkers naar één in het midden. Volg ze of speel zelf.",
		h1: "Zo los je het solitairebord in plusvorm op",
		answer: "Het plusbord heeft 45 gaten en begint met 44 knikkers. Je kunt eindigen met één knikker in het midden, en daarvoor zijn 43 sprongen nodig. Het is het grootste van de zeven borden in Ellen waarop één knikker mogelijk is.",
		sections: [
			{
				title: "Het Engelse bord met langere armen",
				text: [
					"De plus heeft dezelfde vorm als het Engelse bord, maar elke arm is drie gaten lang in plaats van twee. Dat geeft 12 gaten en 12 sprongen meer.",
					"De Duitser Johann Christian Wiegleb beschreef in 1779 een bord met 45 gaten."
				]
			},
			{
				title: "Tips voor de plus",
				text: [
					"De lange armen zijn het probleem. Knikkers aan het uiteinde hebben twee of meer sprongen nodig om het midden te bereiken, dus begin er vroeg mee.",
					"Neem één arm tegelijk en laat knikkers bij het midden liggen voor de armen die je nog niet hebt leeggemaakt."
				]
			}
		],
		faq: [
			{
				q: "Kun je op het plusbord met één knikker eindigen?",
				a: "Ja. Met het middelste gat leeg bij de start eindigt een perfect spel met één knikker in het midden na 43 sprongen."
			},
			{
				q: "Is de plus moeilijker dan het Engelse bord?",
				a: "Het duurt langer. Het Engelse bord vraagt 31 sprongen en de plus 43, dus je kunt op meer momenten een fout maken."
			}
		]
	},
	circle: {
		title: "Rond solitaire pinnenspel: oplossing, 49 gaten",
		description: "Het beste spel op het ronde solitairebord met 49 gaten: 46 sprongen tot twee knikkers. Bekijk elke sprong of speel het bord hier.",
		h1: "Zo los je het ronde solitairebord op",
		answer: "Het ronde bord heeft 49 gaten en begint met 48 knikkers. Met het middelste gat leeg is het best mogelijke resultaat twee knikkers, na 46 sprongen. Het is het grootste bord in Ellen, met het langste perfecte spel.",
		sections: [
			{
				title: "Het langste spel",
				text: [
					"Een perfect spel op de cirkel telt 46 sprongen, tegen 31 op het Engelse bord. In het midden is veel ruimte, dus het begin voelt makkelijk. De laatste tien knikkers beslissen het spel."
				]
			},
			{
				title: "Waarom twee het beste resultaat is",
				text: [
					"Kleur de gaten langs de diagonalen in drie kleuren. Aan het begin hebben de kleuren 18, 18 en 12 knikkers. Alle drie de getallen zijn even, dus één enkele knikker is onmogelijk."
				]
			},
			{
				title: "Tips voor de cirkel",
				text: [
					"Vier gaten steken uit: één boven, één onder en één aan elke zijkant. Een knikker daar kan alleen recht naar binnen springen, dus haal hem vroeg binnen.",
					"Werk eerst langs de rand en houd de knikkers bij elkaar. Twee groepen ver van elkaar komen zelden nog samen."
				]
			}
		],
		faq: [
			{
				q: "Kun je op het ronde bord met één knikker eindigen?",
				a: "Niet als het middelste gat bij de start leeg is. Het best mogelijke resultaat is twee knikkers."
			},
			{
				q: "Hoeveel sprongen telt een perfect spel op het ronde bord?",
				a: "Er zijn 46 sprongen nodig om van 48 knikkers naar twee te gaan."
			}
		]
	},
	arrow: {
		title: "Solitaire pinnenspel pijl: oplossing, 29 gaten",
		description: "Het beste spel op het pijlvormige solitairebord met 29 gaten: 25 sprongen tot drie knikkers. Bekijk elke sprong of speel het bord hier.",
		h1: "Zo los je het solitairebord in pijlvorm op",
		answer: "Het pijlbord heeft 29 gaten en begint met 28 knikkers. Het best mogelijke resultaat is drie knikkers, na 25 sprongen. We hebben elke stand doorzocht die op dit bord bereikt kan worden, en geen enkele heeft minder dan drie knikkers.",
		sections: [
			{
				title: "Klein, maar niet makkelijk",
				text: [
					"De pijl is op één na het kleinste bord in Ellen, en het enige waarop drie knikkers een perfect spel zijn.",
					"Rechts steekt een rij van vier gaten uit. Knikkers daar kunnen alleen langs de rij springen, nooit omhoog of omlaag."
				]
			},
			{
				title: "Tips voor de pijl",
				text: [
					"Zorg eerst voor die rij. Ons perfecte spel begint met een sprong vanuit de rij naar het lege gat.",
					"Er zijn maar twee mogelijke eerste sprongen: één van rechts en één van links.",
					"Let op de twee scherpe hoeken links. Over een knikker daar kan niet gesprongen worden."
				]
			}
		],
		faq: [
			{
				q: "Kun je op het pijlbord met één knikker eindigen?",
				a: "Nee. Met het startgat dat Ellen gebruikt, is drie knikkers het best mogelijke resultaat."
			},
			{
				q: "Hoe weet je dat drie het beste is?",
				a: "Ons oplosprogramma heeft elke stand doorgerekend die op dit bord kan voorkomen. Geen enkel spel eindigt met één of twee knikkers."
			}
		]
	},
	impossible: {
		title: "Solitaire: waarom één knikker soms niet kan",
		description: "Een kort bewijs met drie kleuren laat zien waarom sommige solitaireborden nooit met één knikker eindigen. Met het beste resultaat van zeven borden.",
		name: "Waarom één knikker soms onmogelijk is",
		h1: "Waarom sommige borden nooit met één knikker eindigen",
		answer: "Op sommige solitaireborden is één laatste knikker onmogelijk, hoe goed je ook speelt. Kleur de gaten langs de diagonalen in drie kleuren. Liggen er bij de start op alle drie de kleuren een even aantal knikkers, dan kun je nooit met één eindigen.",
		sections: [
			{
				title: "Het bewijs met drie kleuren",
				text: [
					"Kleur de gaten langs de diagonalen: rood, groen, blauw, rood, groen, blauw. Drie gaten op een rij hebben dan altijd drie verschillende kleuren.",
					"Een sprong gebruikt drie gaten op een rij. Twee kleuren verliezen een knikker en de derde krijgt er een bij. Bij elke sprong gaan dus alle drie de aantallen tegelijk van even naar oneven of andersom.",
					"Zijn alle drie de aantallen bij de start even, dan zijn ze altijd alle drie even of alle drie oneven. Eén laatste knikker zou één, nul en nul betekenen: één oneven aantal en twee even. Dat kan nooit."
				]
			},
			{
				title: "De zeven borden",
				text: [
					"De tabel laat zien hoeveel knikkers er bij de start op elke kleur liggen. Op de borden Europees, Ruit en Cirkel zijn alle drie de aantallen even, dus twee knikkers is het beste wat je kunt bereiken.",
					"De pijl is een geval apart. De kleuren sluiten één knikker niet uit, maar een zoektocht door alle standen laat zien dat drie het beste resultaat is."
				]
			}
		],
		faq: [
			{
				q: "Op welke solitaireborden kun je met één knikker eindigen?",
				a: "Met de startgaten die Ellen gebruikt, kunnen de borden Driehoek, Engels en Plus met één knikker eindigen. Europees, Ruit en Cirkel eindigen op zijn best met twee, en Pijl met drie."
			},
			{
				q: "Maakt het startgat uit?",
				a: "Ja. Een ander leeg gat bij de start verandert het aantal knikkers op elke kleur, en daardoor kan het best mogelijke resultaat veranderen."
			}
		],
		table: {
			colours: "Knikkers op elke kleur",
			best: "Minste aantal knikkers dat kan overblijven"
		}
	},
	daily: {
		title: "Solitaire pinnenspel: elke dag een nieuwe puzzel",
		description: "Speel de solitairepuzzel van vandaag op een houten bord, gratis en zonder account. Elke dag een nieuwe puzzel op een van de zeven borden.",
		name: "Dagelijkse puzzel",
		h1: "De dagelijkse solitairepuzzel",
		answer: "Hier staat elke dag een nieuwe puzzel van het solitaire pinnenspel. De datum bepaalt welk van de zeven borden je krijgt en welke gaten leeg zijn. Speel hem hier in je browser, gratis en zonder account.",
		sections: [
			{
				title: "Hoe de dagelijkse puzzel werkt",
				text: [
					"Het bord wisselt van dag tot dag: Driehoek, Pijl, Engels, Europees, Ruit, Plus of Cirkel. Sommige knikkers zijn al weg als je begint, dus elke dag heb je een nieuw plan nodig.",
					"De regels zijn zoals altijd. Spring over een knikker, haal hem weg en houd er zo min mogelijk over. Je hebt drie hints."
				]
			},
			{
				title: "Bouw een reeks op in de app",
				text: [
					"Ellen voor iPhone heeft ook een dagelijkse puzzel. De app telt hoeveel dagen achter elkaar je hebt gespeeld en werkt zonder internet."
				]
			}
		],
		faq: [
			{
				q: "Wanneer komt de nieuwe puzzel?",
				a: "Om middernacht waar jij bent. De pagina gebruikt de datum op je eigen telefoon of computer."
			},
			{
				q: "Kost de dagelijkse puzzel iets?",
				a: "Nee. Hij is gratis, hier en in de app, zonder reclame."
			}
		]
	},
	names: {
		title: "Solitaire pinnenspel: geschiedenis en namen",
		description: "Senku, Solo noble, Brainvita, Resta Um: één spel met veel namen. Lees waar het solitaire pinnenspel vandaan komt en hoe het elders heet.",
		name: "Geschiedenis en namen",
		h1: "De geschiedenis en de vele namen van het pinnenspel",
		answer: "Het solitaire pinnenspel, in Nederland ook solo noble genoemd, is meer dan 300 jaar oud. De eerste zekere sporen komen uit Frankrijk, uit 1697. Sindsdien heeft het zich over de hele wereld verspreid, en in bijna elk land heet het anders.",
		sections: [
			{
				title: "Van het Franse hof naar je telefoon",
				text: [
					"In augustus 1697 publiceerde het Franse tijdschrift Mercure galant het bord, de regels en enkele puzzels. Een gravure uit datzelfde jaar toont de prinses van Soubise met het spel naast haar.",
					"In 1710 schreef de wiskundige Gottfried Wilhelm Leibniz over het spel. In 1779 beschreef Johann Christian Wiegleb een groter bord met 45 gaten.",
					"In 1912 loste Ernest Bergholt het Engelse bord op in 18 zetten. In 1964 bewees John Beasley dat niemand het in minder zetten kan."
				]
			},
			{
				title: "De gevangene in de Bastille",
				text: [
					"Volgens een bekend verhaal bedacht een gevangene in de Bastille in Parijs het spel om de tijd te doden. Een mooi verhaal, maar er is geen bewijs voor."
				]
			},
			{
				title: "Hoe het spel heet",
				text: [
					"De meeste namen zeggen één van twee dingen: dat je alleen speelt, of dat je met pinnen of knikkers in gaten speelt. Hier zijn er een paar."
				]
			}
		],
		faq: [
			{
				q: "Is Senku hetzelfde als het solitaire pinnenspel?",
				a: "Ja. Senku is de gebruikelijke naam in het Spaans. De regels zijn hetzelfde."
			},
			{
				q: "Is het pinnenspel hetzelfde als het kaartspel patience?",
				a: "Nee. Ze heten allebei solitaire omdat je ze alleen speelt. Het solitaire pinnenspel speel je met pinnen of knikkers op een bord met gaten."
			}
		],
		table: {
			country: "Land",
			name: "Naam"
		}
	}
} satisfies Guides;

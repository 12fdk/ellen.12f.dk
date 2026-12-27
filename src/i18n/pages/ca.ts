import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Solució",
		solutionTitle: "Una partida perfecta, salt a salt",
		howToRead: "Compta les files des de dalt i els forats des de l'esquerra. Toca un salt per veure com queda el tauler.",
		step: "De la fila {r1}, forat {h1} a la fila {r2}, forat {h2}",
		at: "Salt {n} de {total}",
		next: "Salt següent",
		back: "Enrere",
		facts: "El tauler en xifres",
		holes: "Forats",
		marbles: "Boles al principi",
		empty: "Forat buit al principi",
		hole: "Fila {row}, forat {hole}",
		best: "Mínim de boles que pots deixar",
		jumps: "Salts en una partida perfecta",
		board: "Tauler",
		questions: "Preguntes",
		more: "Més sobre el Senku",
		allBoards: "Solucions per als set taulers",
		updated: "Actualitzat el {date}",
		source: "Font: Wikipedia",
		appLanguages: "L'app està en anglès, alemany, espanyol, francès i neerlandès."
	},
	rules: {
		title: "Com es juga al Senku: regles i consells",
		description: "Les regles del Senku en tres passos, consells per deixar menys boles i un tauler de fusta per practicar aquí mateix.",
		name: "Com jugar",
		h1: "Com es juga al Senku",
		answer: "El Senku és un joc de tauler per a una sola persona. Fes saltar una bola per damunt de la del costat fins a un forat buit i retira la bola saltada. Continua fins que cap bola no pugui saltar. L'objectiu és deixar-ne com menys millor.",
		sections: [
			{
				title: "Les regles",
				text: [
					"A tots els forats hi ha una bola excepte en un. Una bola només pot saltar per damunt d'una bola que té just al costat, i només si el forat del darrere és buit.",
					"Se salta en línia recta, mai fent cantonada. Als taulers quadrats saltes amunt, avall, a l'esquerra i a la dreta. Al triangle pots saltar en les tres direccions del tauler.",
					"Cada salt treu exactament una bola. La partida acaba quan cap bola no pot saltar."
				]
			},
			{
				title: "Consells per deixar menys boles",
				text: [
					"Treballa de la vora cap al mig. Una bola sola a la vora costa de recuperar.",
					"Buida les cantonades aviat. Cap bola no pot saltar per damunt d'una bola que és en una cantonada, així que n'ha de sortir saltant ella.",
					"Acaba una part del tauler abans de començar la següent, i pensa dos salts per endavant abans de moure.",
					"Desfer és un bon mestre. Quan t'encallis, torna a l'últim punt on podies triar."
				]
			},
			{
				title: "Amb quin tauler començar",
				text: [
					"Comença pel triangle. Té 15 forats, i una partida perfecta té 13 salts. Després prova el tauler anglès, el clàssic, amb 33 forats i 31 salts."
				]
			}
		],
		faq: [
			{
				q: "Es pot saltar en diagonal al Senku?",
				a: "Als taulers quadrats, com l'anglès, no: saltes amunt, avall, a l'esquerra o a la dreta. Al triangle pots saltar seguint els dos costats inclinats i les files."
			},
			{
				q: "Quan has guanyat?",
				a: "Guanyes quan queda una sola bola. Als taulers on això és impossible, la millor partida en deixa dues o tres."
			}
		]
	},
	triangle: {
		title: "Senku triangular: solució en 13 salts",
		description: "Com guanyar al Senku triangular de 15 forats: els 13 salts, el millor forat per començar i un tauler on ho pots provar.",
		h1: "Com es resol el Senku triangular",
		answer: "Amb el forat de dalt buit, pots guanyar al Senku triangular de 15 forats en 13 salts. Cada salt treu 1 bola, així que de 14 boles en queda 1. Segueix els 13 salts de sota o juga primer al tauler.",
		sections: [
			{
				title: "És difícil el triangle?",
				text: [
					"Hem comptat totes les partides possibles. Amb el forat de dalt buit hi ha 568.630 partides diferents, i 29.760 acaben amb 1 bola. Això és aproximadament 1 de cada 19.",
					"El pitjor que pots fer des d'allà és quedar-te encallat amb 8 boles."
				]
			},
			{
				title: "El millor forat per començar",
				text: [
					"Pots guanyar des de qualsevol forat inicial, però alguns són molt més favorables. El mig d'un costat és el que dona més partides guanyadores, aproximadament 1 de cada 13. Els tres forats del centre són els més difícils: només 1 de cada 89 partides, més o menys, acaba amb 1 bola."
				]
			},
			{
				title: "Consells per al triangle",
				text: [
					"Els dos primers salts possibles són simètrics, així que és igual quin triïs.",
					"Treu les boles de les tres cantonades. Allà no se les pot saltar."
				]
			}
		],
		faq: [
			{
				q: "Sempre es pot guanyar al Senku triangular?",
				a: "Pots guanyar des de qualsevol forat inicial, però no des de qualsevol posició. Un sol salt equivocat pot fer impossible acabar amb una bola."
			},
			{
				q: "On acaba l'última bola?",
				a: "Si el forat de dalt és buit al principi, l'última bola només pot acabar en quatre forats: el de dalt, el del mig de la fila de baix o qualsevol dels dos extrems de la fila 4."
			}
		],
		table: {
			start: "Forat buit al principi",
			games: "Partides possibles",
			wins: "Acaben amb 1 bola",
			corner: "Una cantonada",
			next: "Al costat d'una cantonada",
			side: "El mig d'un costat",
			centre: "Un dels 3 forats centrals"
		}
	},
	english: {
		title: "Senku anglès: solució, de 32 boles a 1",
		description: "La solució del Senku anglès de 33 forats: els 31 salts, de 32 boles a una al mig. Segueix-la pas a pas o juga tu mateix.",
		h1: "Com es resol el Senku anglès",
		answer: "El tauler anglès té 33 forats i comença amb 32 boles i el forat del mig buit. Una partida perfecta té 31 salts i acaba amb una bola al mig. Aquí tens els 31 salts per ordre.",
		sections: [
			{
				title: "El tauler clàssic",
				text: [
					"El tauler anglès és una creu amb braços de tres forats d'ample. És el tauler que la majoria de gent s'imagina quan sent parlar del Senku.",
					"El tauler es veu igual des dels quatre costats, així que els quatre primers salts possibles són en realitat el mateix."
				]
			},
			{
				title: "On pot acabar la darrera bola",
				text: [
					"Si el forat del mig és buit al principi, una última bola sola només pot acabar en cinc forats: el del mig o el forat central de l'extrem d'un dels quatre braços."
				]
			},
			{
				title: "Consells per al tauler anglès",
				text: [
					"Buida els braços d'un en un i deixa unes quantes boles al mig per ajudar les altres a sortir.",
					"Una bola a la cantonada d'un braç no es pot saltar mai. N'ha de sortir saltant ella, així que mou-la mentre encara tingui una veïna."
				]
			}
		],
		faq: [
			{
				q: "Quina és la solució més curta?",
				a: "Sempre calen 31 salts. Si diversos salts seguits amb la mateixa bola compten com un sol moviment, la solució més curta té 18 moviments. Ernest Bergholt la va trobar el 1912, i John Beasley va demostrar el 1964 que no n'hi ha cap de més curta."
			},
			{
				q: "Per què calen 31 salts?",
				a: "Cada salt treu una bola. Per passar de 32 boles a una n'has de treure 31."
			}
		]
	},
	european: {
		title: "Senku europeu: solució, 37 forats",
		description: "La millor partida al Senku europeu o francès de 37 forats: 34 salts que deixen dues boles, i per què una és impossible.",
		h1: "Com es resol el Senku europeu",
		answer: "El tauler europeu, també anomenat francès, té 37 forats. Amb el forat del mig buit no pots acabar mai amb una sola bola. El millor resultat possible són dues boles, i calen 34 salts. Aquí els tens, un per un.",
		sections: [
			{
				title: "Quatre forats més que el tauler anglès",
				text: [
					"El tauler europeu és la creu anglesa amb un forat més a cadascun dels quatre angles interiors. Sembla més rodó i ofereix més maneres de saltar.",
					"Aquests quatre forats també canvien el que és possible. Al tauler anglès pots deixar una bola. Aquí, amb el mateix forat buit al mig, no."
				]
			},
			{
				title: "Per què el millor resultat són dues boles",
				text: [
					"Pinta els forats seguint les diagonals amb tres colors. Al principi hi ha 12 boles de cada color. Per acabar amb una sola bola caldrien uns nombres que no surten mai d'aquí."
				]
			},
			{
				title: "Consells per al tauler europeu",
				text: [
					"Proposa't deixar dues boles, no una. Així sabràs quan has fet una partida perfecta.",
					"Fes servir aviat els forats addicionals dels angles, mentre encara tinguin boles al costat per saltar."
				]
			}
		],
		faq: [
			{
				q: "Quina diferència hi ha entre el tauler anglès i el tauler europeu?",
				a: "El tauler anglès té 33 forats i l'europeu en té 37. Els quatre forats de més són als angles interiors de la creu."
			},
			{
				q: "Deixar dues boles és una partida perfecta?",
				a: "Sí. Amb el forat del mig buit al principi, ningú no pot deixar menys de dues boles al tauler europeu."
			}
		]
	},
	diamond: {
		title: "Senku rombe: solució, 41 forats",
		description: "La millor partida al Senku en forma de rombe amb 41 forats: 38 salts que deixen dues boles. Segueix cada salt o juga aquí.",
		h1: "Com es resol el Senku rombe",
		answer: "El tauler rombe té 41 forats i comença amb 40 boles. Amb el forat del mig buit, el millor resultat possible són dues boles, després de 38 salts. Deixar-ne una és impossible. A sota tens cada salt d'una partida perfecta.",
		sections: [
			{
				title: "Un tauler amb una vora difícil",
				text: [
					"El rombe té 16 forats a la vora, i cap bola no pot saltar mai per damunt d'una bola que sigui en un d'ells. Cada bola de la vora ha de saltar cap endins ella mateixa, i això és el que fa difícil aquest tauler."
				]
			},
			{
				title: "Per què el millor resultat són dues boles",
				text: [
					"Pinta els forats seguint les diagonals amb tres colors. Al principi, els colors tenen 14, 14 i 12 boles. Els tres nombres són parells, i des d'aquí és impossible deixar una sola bola."
				]
			},
			{
				title: "Consells per al rombe",
				text: [
					"Porta cap endins les boles de la vora tan aviat com puguis.",
					"No buidis el mig massa de pressa. Les boles de la vora necessiten alguna cosa per saltar."
				]
			}
		],
		faq: [
			{
				q: "Es pot acabar amb una sola bola al tauler rombe?",
				a: "No, si el forat del mig és buit al principi. El millor resultat possible són dues boles."
			},
			{
				q: "Quants salts té una partida perfecta al tauler rombe?",
				a: "Calen 38 salts per passar de 40 boles a dues."
			}
		]
	},
	plus: {
		title: "Senku en creu: solució, 45 forats",
		description: "Com es resol el Senku en creu de 45 forats: els 43 salts, de 44 boles a una al mig. Segueix-los o juga tu mateix.",
		h1: "Com es resol el Senku en creu",
		answer: "El tauler creu té 45 forats i comença amb 44 boles. Pots acabar amb una bola al mig, i calen 43 salts. És el més gran dels set taulers d'Ellen on es pot deixar una sola bola.",
		sections: [
			{
				title: "El tauler anglès amb braços més llargs",
				text: [
					"La creu té la mateixa forma que el tauler anglès, però cada braç fa tres forats de llarg en lloc de dos. Són 12 forats més i 12 salts més.",
					"L'alemany Johann Christian Wiegleb va descriure un tauler de 45 forats el 1779."
				]
			},
			{
				title: "Consells per a la creu",
				text: [
					"Els braços llargs són el problema. Les boles dels extrems necessiten dos salts o més per arribar al mig, així que comença-les a moure d'hora.",
					"Buida els braços d'un en un i deixa boles a prop del mig per als braços que encara no has buidat."
				]
			}
		],
		faq: [
			{
				q: "Es pot acabar amb una sola bola al tauler creu?",
				a: "Sí. Amb el forat del mig buit al principi, una partida perfecta acaba amb una bola al mig després de 43 salts."
			},
			{
				q: "La creu és més difícil que el tauler anglès?",
				a: "És més llarga. El tauler anglès té 31 salts i la creu 43, així que hi ha més ocasions d'equivocar-se."
			}
		]
	},
	circle: {
		title: "Senku circular: solució, 49 forats",
		description: "La millor partida al Senku rodó de 49 forats: 46 salts que deixen dues boles. Mira cada salt o juga aquí.",
		h1: "Com es resol el Senku circular",
		answer: "El tauler cercle té 49 forats i comença amb 48 boles. Amb el forat del mig buit, el millor resultat possible són dues boles, després de 46 salts. És el tauler més gran d'Ellen i la partida perfecta més llarga.",
		sections: [
			{
				title: "La partida més llarga",
				text: [
					"Una partida perfecta al cercle té 46 salts, i al tauler anglès en té 31. Al mig hi ha molt d'espai, així que el començament sembla fàcil. Les deu últimes boles decideixen la partida."
				]
			},
			{
				title: "Per què el millor resultat són dues boles",
				text: [
					"Pinta els forats seguint les diagonals amb tres colors. Al principi, els colors tenen 18, 18 i 12 boles. Els tres nombres són parells, i des d'aquí és impossible acabar amb una sola bola."
				]
			},
			{
				title: "Consells per al cercle",
				text: [
					"Hi ha quatre forats que sobresurten: un a dalt, un a baix i un a cada costat. Una bola que hi sigui només pot saltar recte cap endins, així que fes-la entrar d'hora.",
					"Treballa primer la vora i mantén les boles juntes. Dos grups allunyats rarament es tornen a trobar."
				]
			}
		],
		faq: [
			{
				q: "Es pot acabar amb una sola bola al tauler cercle?",
				a: "No, si el forat del mig és buit al principi. El millor resultat possible són dues boles."
			},
			{
				q: "Quants salts té una partida perfecta al tauler cercle?",
				a: "Calen 46 salts per passar de 48 boles a dues."
			}
		]
	},
	arrow: {
		title: "Senku fletxa: solució, 29 forats",
		description: "La millor partida al Senku en forma de fletxa amb 29 forats: 25 salts que deixen tres boles. Mira cada salt o juga aquí.",
		h1: "Com es resol el Senku fletxa",
		answer: "El tauler fletxa té 29 forats i comença amb 28 boles. El millor resultat possible són tres boles, després de 25 salts. Hem revisat totes les posicions a què pot arribar el tauler, i cap no en té menys de tres.",
		sections: [
			{
				title: "Petit, però gens fàcil",
				text: [
					"La fletxa és el segon tauler més petit d'Ellen, i l'únic on tres boles són una partida perfecta.",
					"A la dreta sobresurt una sola línia de quatre forats. Les boles que hi són només poden saltar seguint la línia, mai amunt ni avall."
				]
			},
			{
				title: "Consells per a la fletxa",
				text: [
					"Ocupa't primer de la línia. La nostra partida perfecta comença amb un salt des de la línia cap al forat buit.",
					"Només hi ha dos primers salts possibles: un des de la dreta i un des de l'esquerra.",
					"Vigila les dues puntes de l'esquerra. Allà no es pot saltar per damunt d'una bola."
				]
			}
		],
		faq: [
			{
				q: "Es pot acabar amb una sola bola al tauler fletxa?",
				a: "No. Amb el forat inicial que fa servir Ellen, el millor resultat possible són tres boles."
			},
			{
				q: "Com se sap que tres és el millor resultat?",
				a: "El nostre programa ha recorregut totes les posicions que es poden donar al tauler. Cap partida no acaba amb una ni amb dues boles."
			}
		]
	},
	impossible: {
		title: "Senku: per què de vegades no pot quedar una bola",
		description: "Una demostració curta amb tres colors explica per què en alguns taulers de Senku no pot quedar mai una sola bola. Amb el millor resultat de set taulers.",
		name: "Per què de vegades una bola és impossible",
		h1: "Per què en alguns taulers no es pot acabar mai amb una bola",
		answer: "En alguns taulers de Senku és impossible que quedi una sola bola, per bé que juguis. Pinta els forats amb tres colors seguint les diagonals. Si tots tres colors comencen amb un nombre parell de boles, no podràs acabar mai amb una.",
		sections: [
			{
				title: "La demostració dels tres colors",
				text: [
					"Pinta els forats seguint les diagonals: vermell, verd, blau, vermell, verd, blau. Ara tres forats qualssevol en línia tenen tres colors diferents.",
					"Un salt fa servir tres forats en línia. Dos colors perden una bola i el tercer en guanya una. Per tant, amb cada salt els tres nombres canvien alhora de parell a senar o a l'inrevés.",
					"Si els tres nombres són parells al principi, sempre són tots parells o tots senars. Una última bola sola voldria dir un, zero i zero: un nombre senar i dos de parells. Això no pot passar mai."
				]
			},
			{
				title: "Els set taulers",
				text: [
					"La taula mostra quantes boles té cada color al principi. Als taulers europeu, rombe i cercle els tres nombres són parells, així que el millor que pots fer és deixar-ne dues.",
					"La fletxa és especial. Els colors no descarten que en quedi una, però la cerca per totes les posicions demostra que el millor resultat són tres."
				]
			}
		],
		faq: [
			{
				q: "En quins taulers de Senku es pot acabar amb una sola bola?",
				a: "Amb els forats inicials que fa servir Ellen, als taulers triangle, anglès i creu es pot acabar amb una bola. A l'europeu, el rombe i el cercle en queden dues com a mínim, i a la fletxa tres."
			},
			{
				q: "Importa quin forat és buit al principi?",
				a: "Sí. Un altre forat buit al principi canvia el nombre de boles de cada color, i això pot canviar el millor resultat possible."
			}
		],
		table: {
			colours: "Boles per color",
			best: "Mínim de boles que pots deixar"
		}
	},
	daily: {
		title: "Senku diari en línia: un repte nou cada dia",
		description: "Juga al repte de Senku d'avui en un tauler de fusta, gratis i sense compte. Cada dia un repte nou en un dels set taulers.",
		name: "Repte diari",
		h1: "Senku diari",
		answer: "Aquí tens un repte de Senku nou cada dia. La data decideix quin dels set taulers et toca i quins forats són buits. Juga aquí mateix al navegador, gratis i sense compte.",
		sections: [
			{
				title: "Com funciona el repte diari",
				text: [
					"El tauler canvia cada dia: triangle, fletxa, anglès, europeu, rombe, creu o cercle. Quan comences ja falten algunes boles, així que cada dia cal un pla nou.",
					"Les regles són les de sempre. Salta per damunt d'una bola, retira-la i deixa'n com menys millor. Tens tres pistes."
				]
			},
			{
				title: "Mantén una ratxa a l'app",
				text: [
					"Ellen per a iPhone també té un repte diari. Compta quants dies seguits hi has jugat i funciona sense internet."
				]
			}
		],
		faq: [
			{
				q: "Quan surt el repte nou?",
				a: "A mitjanit, hora del lloc on siguis. La pàgina fa servir la data del teu telèfon o ordinador."
			},
			{
				q: "El repte diari és de pagament?",
				a: "No. És gratis aquí i a l'app, sense anuncis."
			}
		]
	},
	names: {
		title: "Senku: història i noms del solitari de boles",
		description: "Senku, Solo noble, Brainvita, Resta Um: un joc amb molts noms. Llegeix d'on ve el Senku i com es diu en altres països.",
		name: "Història i noms",
		h1: "La història i els molts noms del Senku",
		answer: "El Senku té més de 300 anys. Les primeres proves segures venen de França, el 1697. Des d'aleshores s'ha estès per tot el món i té un nom diferent a gairebé cada país.",
		sections: [
			{
				title: "De la cort francesa al teu telèfon",
				text: [
					"L'agost de 1697 la revista francesa Mercure galant va publicar el tauler, les regles i alguns reptes. Un gravat del mateix any mostra la princesa de Soubise amb el joc al costat.",
					"El 1710 el matemàtic Gottfried Wilhelm Leibniz va escriure sobre el joc. El 1779 Johann Christian Wiegleb va descriure un tauler més gran de 45 forats.",
					"El 1912 Ernest Bergholt va resoldre el tauler anglès en 18 moviments. El 1964 John Beasley va demostrar que ningú no ho pot fer amb menys."
				]
			},
			{
				title: "El presoner de la Bastilla",
				text: [
					"Una història molt popular diu que un pres de la Bastilla, a París, va inventar el joc per passar el temps. És una bona història, però no n'hi ha cap prova."
				]
			},
			{
				title: "Com es diu el joc",
				text: [
					"La majoria de noms diuen una de dues coses: que hi jugues sol, o que hi jugues amb clavilles o boles dins de forats. Aquí en tens alguns."
				]
			}
		],
		faq: [
			{
				q: "El Senku és el mateix que el solitari de boles?",
				a: "Sí. Senku és el nom habitual en castellà, i les regles són les mateixes."
			},
			{
				q: "El Senku és el mateix que el solitari de cartes?",
				a: "No. Comparteixen nom perquè a tots dos hi juga una sola persona. El Senku es juga amb clavilles o boles en un tauler amb forats."
			}
		],
		table: {
			country: "País",
			name: "Nom"
		}
	}
} satisfies Guides;

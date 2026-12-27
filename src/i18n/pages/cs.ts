import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Řešení",
		solutionTitle: "Perfektní partie, skok po skoku",
		howToRead: "Řady se počítají shora, jamky zleva. Klepněte na skok a uvidíte, jak bude deska vypadat po něm.",
		step: "Z řady {r1}, jamka {h1}, do řady {r2}, jamka {h2}",
		at: "Skok {n} z {total}",
		next: "Další skok",
		back: "Zpět",
		facts: "Deska v číslech",
		holes: "Jamky",
		marbles: "Kuličky na začátku",
		empty: "Prázdná jamka na začátku",
		hole: "Řada {row}, jamka {hole}",
		best: "Nejméně kuliček, které můžete nechat",
		jumps: "Skoky v perfektní partii",
		board: "Deska",
		questions: "Otázky",
		more: "Více o solitéru",
		allBoards: "Řešení všech sedmi desek",
		updated: "Aktualizováno: {date}",
		source: "Zdroj: Wikipedia",
		appLanguages: "Samotná aplikace je v angličtině, němčině, španělštině, francouzštině a nizozemštině."
	},
	rules: {
		title: "Jak hrát solitér: pravidla a tipy",
		description: "Pravidla solitéru ve třech krocích, tipy, jak nechat méně kuliček, a dřevěná deska, na které si je hned můžete vyzkoušet.",
		name: "Jak hrát",
		h1: "Jak hrát solitér",
		answer: "Solitér je desková hra pro jednoho hráče. Přeskočte kuličkou sousední kuličku do prázdné jamky a přeskočenou odeberte. Hrajte, dokud lze skákat. Cílem je, aby kuliček zůstalo co nejméně.",
		sections: [
			{
				title: "Pravidla",
				text: [
					"V každé jamce kromě jedné leží kulička. Kulička může přeskočit jen kuličku hned vedle sebe, a jen když je jamka za ní prázdná.",
					"Skáče se po přímce, nikdy za roh. Na deskách se čtvercovou sítí skáčete nahoru, dolů, doleva a doprava. Na trojúhelníku můžete skákat ve všech třech směrech desky.",
					"Každý skok odebere přesně jednu kuličku. Hra končí, když už žádná kulička nemůže skočit."
				]
			},
			{
				title: "Jak nechat méně kuliček",
				text: [
					"Postupujte od okraje ke středu. Osamělou kuličku na okraji je těžké dostat zpátky.",
					"Rohy vyprázdněte brzy. Kuličku v rohu nelze přeskočit, takže z něj musí vyskočit sama.",
					"Dohrajte jednu část desky, než začnete další, a než táhnete, promyslete si dva skoky dopředu.",
					"Tlačítko Zpět je dobrý učitel. Když uvíznete, vraťte se na poslední místo, kde jste měli na výběr."
				]
			},
			{
				title: "Kterou deskou začít",
				text: [
					"Začněte trojúhelníkem. Má 15 jamek a perfektní partie má 13 skoků. Pak zkuste klasickou anglickou desku s 33 jamkami a 31 skoky."
				]
			}
		],
		faq: [
			{
				q: "Lze v solitéru skákat šikmo?",
				a: "Na deskách se čtvercovou sítí, jako je anglická, ne: tam skáčete nahoru, dolů, doleva nebo doprava. Na trojúhelníku můžete skákat podél obou šikmých stran a podél řad."
			},
			{
				q: "Kdy jste vyhráli?",
				a: "Vyhráli jste, když zbude jediná kulička. Na deskách, kde to nejde, nechá nejlepší partie dvě nebo tři."
			}
		]
	},
	triangle: {
		title: "Trojúhelníkový solitér: řešení ve 13 skocích",
		description: "Jak vyhrát trojúhelníkový solitér s 15 jamkami: všech 13 skoků, nejlepší počáteční jamka a deska, na které si to můžete vyzkoušet.",
		h1: "Jak vyřešit trojúhelníkový solitér",
		answer: "Když začnete s prázdnou horní jamkou, vyhrajete trojúhelníkový solitér s 15 jamkami za 13 skoků. Každý skok odebere jednu kuličku, takže ze 14 zbude jedna. Projděte si 13 skoků níže, nebo si nejprve zahrajte sami.",
		sections: [
			{
				title: "Jak těžký je trojúhelník?",
				text: [
					"Spočítali jsme všechny možné partie. S prázdnou horní jamkou jich je 568 630 a 29 760 z nich končí jednou kuličkou. To je zhruba 1 z 19.",
					"Nejhůř můžete z tohoto začátku dopadnout tak, že uvíznete s 8 kuličkami."
				]
			},
			{
				title: "Nejlepší počáteční jamka",
				text: [
					"Vyhrát lze z každé počáteční jamky, ale některé jsou mnohem vlídnější. Střed strany dává nejvíc vítězných partií, zhruba 1 z 13. Tři jamky uprostřed desky jsou nejtěžší: jednou kuličkou končí jen asi 1 z 89 partií."
				]
			},
			{
				title: "Tipy pro trojúhelník",
				text: [
					"První dva skoky jsou zrcadlovým obrazem, takže nezáleží na tom, který zvolíte.",
					"Dostaňte kuličky ze tří rohů. Tam je žádná kulička nemůže přeskočit."
				]
			}
		],
		faq: [
			{
				q: "Dá se trojúhelníkový solitér vždy vyhrát?",
				a: "Vyhrát lze z každé počáteční jamky, ale ne z každé pozice. Jediný chybný skok může způsobit, že už s jednou kuličkou neskončíte."
			},
			{
				q: "Kde skončí poslední kulička?",
				a: "Je-li na začátku prázdná horní jamka, může poslední kulička skončit jen ve čtyřech jamkách: v horní, uprostřed spodní řady nebo na jednom z obou konců 4. řady."
			}
		],
		table: {
			start: "Prázdná jamka na začátku",
			games: "Možné partie",
			wins: "Končí 1 kuličkou",
			corner: "Roh",
			next: "Vedle rohu",
			side: "Střed strany",
			centre: "Jedna ze tří středových jamek"
		}
	},
	english: {
		title: "Solitér řešení: z 32 kuliček na 1",
		description: "Řešení solitéru na anglické desce s 33 jamkami: všech 31 skoků, z 32 kuliček na 1 uprostřed. Projděte si je krok za krokem, nebo hrajte sami.",
		h1: "Jak vyřešit solitér na anglické desce",
		answer: "Anglický solitér má 33 jamek a začíná se 32 kuličkami a prázdnou jamkou uprostřed. Perfektní partie má 31 skoků a končí jednou kuličkou uprostřed. Tady je všech 31 skoků po pořadě.",
		sections: [
			{
				title: "Klasická deska",
				text: [
					"Anglická deska je kříž s rameny širokými tři jamky. Právě ji si většina lidí představí, když se řekne solitér.",
					"Deska vypadá ze všech čtyř stran stejně, takže čtyři možné první skoky jsou vlastně jeden a tentýž."
				]
			},
			{
				title: "Kde může skončit poslední kulička",
				text: [
					"Je-li na začátku prázdná prostřední jamka, může osamělá poslední kulička skončit jen v pěti jamkách: uprostřed, nebo v prostřední jamce na konci jednoho ze čtyř ramen."
				]
			},
			{
				title: "Tipy pro anglickou desku",
				text: [
					"Vyklízejte rameno po rameni a několik kuliček si nechte uprostřed, aby pomáhaly ostatním.",
					"Kuličku v rohu ramene nelze nikdy přeskočit. Musí vyskočit sama, takže s ní táhněte, dokud má ještě sousedku."
				]
			}
		],
		faq: [
			{
				q: "Jaké je nejkratší řešení?",
				a: "Vždy je potřeba 31 skoků. Pokud se několik skoků toutéž kuličkou za sebou počítá jako jeden tah, má nejkratší řešení 18 tahů. Ernest Bergholt ho našel v roce 1912 a John Beasley v roce 1964 dokázal, že kratší neexistuje."
			},
			{
				q: "Proč je potřeba 31 skoků?",
				a: "Každý skok odebere jednu kuličku. Aby ze 32 kuliček zbyla jedna, musíte jich odebrat 31."
			}
		]
	},
	european: {
		title: "Evropský solitér: řešení, 37 jamek",
		description: "Nejlepší partie na evropské (francouzské) desce s 37 jamkami: 34 skoků, po kterých zbudou 2 kuličky, a proč 1 nejde.",
		h1: "Jak vyřešit solitér na evropské desce",
		answer: "Evropská deska, zvaná také francouzská, má 37 jamek. S prázdnou prostřední jamkou nikdy neskončíte s jednou kuličkou. Nejlepší možný výsledek jsou 2 kuličky a vede k němu 34 skoků. Tady jsou jeden po druhém.",
		sections: [
			{
				title: "O čtyři jamky víc než anglická",
				text: [
					"Evropská deska je anglický kříž s jednou jamkou navíc v každém ze čtyř vnitřních rohů. Vypadá kulatěji a nabízí víc možností skoku.",
					"Tyto čtyři jamky také mění, čeho lze dosáhnout. Na anglické desce můžete nechat jednu kuličku. Tady, se stejnou prázdnou jamkou uprostřed, to nejde."
				]
			},
			{
				title: "Proč jsou 2 kuličky nejlepší výsledek",
				text: [
					"Obarvěte jamky podél úhlopříček třemi barvami. Na začátku je na každé barvě 12 kuliček. Jediná poslední kulička by vyžadovala čísla, ke kterým se odtud nelze dostat."
				]
			},
			{
				title: "Tipy pro evropskou desku",
				text: [
					"Miřte na dvě kuličky, ne na jednu. Pak poznáte, že jste zahráli perfektní partii.",
					"Jamky navíc v rozích využijte brzy, dokud mají jejich kuličky co přeskakovat."
				]
			}
		],
		faq: [
			{
				q: "Jaký je rozdíl mezi anglickou a evropskou deskou?",
				a: "Anglická deska má 33 jamek a evropská 37. Čtyři jamky navíc jsou ve vnitřních rozích kříže."
			},
			{
				q: "Jsou 2 kuličky perfektní partie?",
				a: "Ano. Je-li na začátku prázdná prostřední jamka, na evropské desce nikdo nenechá méně než dvě kuličky."
			}
		]
	},
	diamond: {
		title: "Solitér kosočtverec: řešení, 41 jamek",
		description: "Nejlepší partie na desce ve tvaru kosočtverce se 41 jamkami: 38 skoků a 2 kuličky na konci. Projděte každý skok, nebo si zahrajte tady.",
		h1: "Jak vyřešit solitér na desce Kosočtverec",
		answer: "Deska Kosočtverec má 41 jamek a začíná se 40 kuličkami. S prázdnou prostřední jamkou jsou nejlepším možným výsledkem 2 kuličky po 38 skocích. Jedna kulička není možná. Níže vidíte každý skok perfektní partie.",
		sections: [
			{
				title: "Deska s obtížným okrajem",
				text: [
					"Kosočtverec má podél okraje 16 jamek a kuličku v žádné z nich nelze nikdy přeskočit. Každá kulička z okraje musí sama skočit dovnitř, a právě proto je tahle deska těžká."
				]
			},
			{
				title: "Proč jsou 2 kuličky nejlepší výsledek",
				text: [
					"Obarvěte jamky podél úhlopříček třemi barvami. Na začátku je na barvách 14, 14 a 12 kuliček. Všechna tři čísla jsou sudá, a odtud se k jediné kuličce nedá dostat."
				]
			},
			{
				title: "Tipy pro kosočtverec",
				text: [
					"Kuličky z okraje přivádějte dovnitř co nejdřív.",
					"Nevyprazdňujte střed příliš rychle. Kuličky na okraji potřebují něco, přes co skočit."
				]
			}
		],
		faq: [
			{
				q: "Dá se na desce Kosočtverec skončit s jednou kuličkou?",
				a: "Ne, pokud je na začátku prázdná prostřední jamka. Nejlepší možný výsledek jsou 2 kuličky."
			},
			{
				q: "Kolik skoků má perfektní partie na desce Kosočtverec?",
				a: "Aby ze 40 kuliček zbyly 2, je potřeba 38 skoků."
			}
		]
	},
	plus: {
		title: "Solitér plus: řešení, 45 jamek",
		description: "Jak vyřešit solitér na desce ve tvaru plus se 45 jamkami: všech 43 skoků ze 44 kuliček na 1 uprostřed. Projděte si je, nebo hrajte.",
		h1: "Jak vyřešit solitér na desce Plus",
		answer: "Deska Plus má 45 jamek a začíná se 44 kuličkami. Můžete skončit s jednou kuličkou uprostřed a je k tomu potřeba 43 skoků. Ze sedmi desek v Ellen je to největší, na které lze nechat jedinou kuličku.",
		sections: [
			{
				title: "Anglická deska s delšími rameny",
				text: [
					"Plus má stejný tvar jako anglická deska, ale každé rameno je dlouhé tři jamky místo dvou. To znamená o 12 jamek a o 12 skoků víc.",
					"Němec Johann Christian Wiegleb popsal desku se 45 jamkami v roce 1779."
				]
			},
			{
				title: "Tipy pro desku Plus",
				text: [
					"Potíž je v dlouhých ramenech. Kuličky na jejich konci potřebují dva a více skoků, než se dostanou do středu, takže s nimi začněte brzy.",
					"Vyklízejte vždy jen jedno rameno a u středu si nechte kuličky pro ramena, která ještě prázdná nejsou."
				]
			}
		],
		faq: [
			{
				q: "Dá se na desce Plus skončit s jednou kuličkou?",
				a: "Ano. Je-li na začátku prázdná prostřední jamka, perfektní partie po 43 skocích končí jednou kuličkou uprostřed."
			},
			{
				q: "Je deska Plus těžší než anglická?",
				a: "Je delší. Anglická deska má 31 skoků a Plus 43, takže je víc příležitostí k chybě."
			}
		]
	},
	circle: {
		title: "Kruhový solitér: řešení, 49 jamek",
		description: "Nejlepší partie na kulaté desce se 49 jamkami: 46 skoků a 2 kuličky na konci. Podívejte se na každý skok, nebo si desku zahrajte tady.",
		h1: "Jak vyřešit solitér na desce Kruh",
		answer: "Deska Kruh má 49 jamek a začíná se 48 kuličkami. S prázdnou prostřední jamkou jsou nejlepším možným výsledkem 2 kuličky po 46 skocích. Je to největší deska v Ellen a nejdelší perfektní partie.",
		sections: [
			{
				title: "Nejdelší partie",
				text: [
					"Perfektní partie na kruhu má 46 skoků, na anglické desce jen 31. Uprostřed je hodně místa, takže začátek působí snadně. O partii rozhodne posledních 10 kuliček."
				]
			},
			{
				title: "Proč jsou 2 kuličky nejlepší výsledek",
				text: [
					"Obarvěte jamky podél úhlopříček třemi barvami. Na začátku je na barvách 18, 18 a 12 kuliček. Všechna tři čísla jsou sudá, a odtud se k jediné kuličce nedá dostat."
				]
			},
			{
				title: "Tipy pro kruh",
				text: [
					"Čtyři jamky vyčnívají: jedna nahoře, jedna dole a po jedné na bocích. Kulička z nich může skočit jen rovně dovnitř, takže ji zapojte brzy.",
					"Nejdřív hrajte u okraje a držte kuličky pohromadě. Dvě skupiny daleko od sebe se znovu setkají jen zřídka."
				]
			}
		],
		faq: [
			{
				q: "Dá se na desce Kruh skončit s jednou kuličkou?",
				a: "Ne, pokud je na začátku prázdná prostřední jamka. Nejlepší možný výsledek jsou 2 kuličky."
			},
			{
				q: "Kolik skoků má perfektní partie na desce Kruh?",
				a: "Aby ze 48 kuliček zbyly 2, je potřeba 46 skoků."
			}
		]
	},
	arrow: {
		title: "Solitér šipka: řešení, 29 jamek",
		description: "Nejlepší partie na desce ve tvaru šipky s 29 jamkami: 25 skoků a 3 kuličky na konci. Podívejte se na každý skok, nebo si zahrajte tady.",
		h1: "Jak vyřešit solitér na desce Šipka",
		answer: "Deska Šipka má 29 jamek a začíná se 28 kuličkami. Nejlepší možný výsledek jsou 3 kuličky po 25 skocích. Prošli jsme všechny pozice, které na desce mohou vzniknout, a žádná nemá méně než 3 kuličky.",
		sections: [
			{
				title: "Malá, ale ne snadná",
				text: [
					"Šipka je druhá nejmenší deska v Ellen a jediná, kde jsou 3 kuličky perfektní partie.",
					"Doprava vyčnívá linie čtyř jamek. Kuličky v ní mohou skákat jen podél linie, nikdy nahoru ani dolů."
				]
			},
			{
				title: "Tipy pro šipku",
				text: [
					"Nejdřív se postarejte o tuto linii. Naše perfektní partie začíná skokem z linie do prázdné jamky.",
					"Možné jsou jen dva první skoky: jeden zprava a jeden zleva.",
					"Dávejte pozor na dva ostré rohy vlevo. Kuličku v nich nelze přeskočit."
				]
			}
		],
		faq: [
			{
				q: "Dá se na desce Šipka skončit s jednou kuličkou?",
				a: "Ne. S počáteční jamkou, kterou používá Ellen, jsou nejlepším možným výsledkem 3 kuličky."
			},
			{
				q: "Jak víte, že 3 je nejlepší výsledek?",
				a: "Náš program prošel každou pozici, která může na desce nastat. Žádná partie nekončí jednou ani dvěma kuličkami."
			}
		]
	},
	impossible: {
		title: "Solitér: proč někdy nemůže zbýt jedna kulička",
		description: "Krátký důkaz se třemi barvami ukazuje, proč na některých deskách solitéru nelze nechat 1 kuličku. S nejlepším výsledkem pro 7 desek.",
		name: "Proč jedna kulička někdy není možná",
		h1: "Proč na některých deskách nemůže zbýt jedna kulička",
		answer: "Na některých deskách solitéru jediná poslední kulička není možná, ať hrajete sebelíp. Obarvěte jamky podél úhlopříček třemi barvami. Pokud je na začátku na všech třech barvách sudý počet kuliček, s jednou nikdy neskončíte.",
		sections: [
			{
				title: "Důkaz se třemi barvami",
				text: [
					"Obarvěte jamky podél úhlopříček: červená, zelená, modrá, červená, zelená, modrá. Každé tři jamky za sebou v přímce teď mají tři různé barvy.",
					"Skok zahrnuje tři jamky v přímce. Dvě barvy přijdou o jednu kuličku a třetí jednu získá. S každým skokem se tak všechna tři čísla najednou mění ze sudých na lichá a naopak.",
					"Jsou-li na začátku všechna tři čísla sudá, jsou vždy buď všechna sudá, nebo všechna lichá. Jediná poslední kulička by znamenala jedna, nula a nula: jedno liché a dvě sudá čísla. To se nemůže stát."
				]
			},
			{
				title: "Sedm desek",
				text: [
					"Tabulka ukazuje, kolik kuliček je na začátku na každé barvě. Na deskách Evropská, Kosočtverec a Kruh jsou všechna tři čísla sudá, takže 2 kuličky jsou to nejlepší, čeho lze dosáhnout.",
					"Šipka je zvláštní případ. Barvy jednu kuličku nevylučují, ale prohledání všech pozic ukazuje, že nejlepší výsledek jsou 3."
				]
			}
		],
		faq: [
			{
				q: "Na kterých deskách solitéru může zbýt jedna kulička?",
				a: "S výchozími jamkami, které používá Ellen, jsou to desky Trojúhelník, Anglická a Plus. Na deskách Evropská, Kosočtverec a Kruh zbudou nejméně 2 kuličky a na desce Šipka 3."
			},
			{
				q: "Záleží na počáteční jamce?",
				a: "Ano. Jiná prázdná jamka na začátku změní počet kuliček na jednotlivých barvách, a to může změnit nejlepší možný výsledek."
			}
		],
		table: {
			colours: "Kuličky na každé barvě",
			best: "Nejméně kuliček, které můžete nechat"
		}
	},
	daily: {
		title: "Solitér online: každý den nová hádanka",
		description: "Zahrajte si dnešní hádanku solitéru na dřevěné desce, zdarma a bez účtu. Každý den nová hádanka na jedné ze sedmi desek.",
		name: "Denní hádanka",
		h1: "Solitér na každý den",
		answer: "Každý den tu najdete novou hádanku solitéru. Datum rozhoduje, kterou ze sedmi desek dostanete a které jamky budou prázdné. Zahrajte si přímo v prohlížeči, zdarma a bez účtu.",
		sections: [
			{
				title: "Jak funguje denní hádanka",
				text: [
					"Deska se den ode dne mění: Trojúhelník, Šipka, Anglická, Evropská, Kosočtverec, Plus nebo Kruh. Některé kuličky jsou pryč už na začátku, takže každý den potřebujete nový plán.",
					"Pravidla jsou stejná jako vždy. Přeskočte kuličku, odeberte ji a nechte jich co nejméně. Máte tři nápovědy."
				]
			},
			{
				title: "Budujte si v aplikaci sérii",
				text: [
					"Ellen pro iPhone má denní hádanku také. Počítá, kolik dní v řadě jste hráli, a funguje i bez internetu."
				]
			}
		],
		faq: [
			{
				q: "Kdy přijde nová hádanka?",
				a: "O půlnoci vašeho času. Stránka používá datum z vašeho telefonu nebo počítače."
			},
			{
				q: "Platí se za denní hádanku?",
				a: "Ne. Je zdarma tady i v aplikaci, bez reklam."
			}
		]
	},
	names: {
		title: "Historie solitéru a jeho názvy ve světě",
		description: "Senku, Solo noble, Brainvita, Resta Um: jedna hra, mnoho jmen. Zjistěte, odkud solitér pochází a jak se mu říká v jiných zemích.",
		name: "Historie a názvy",
		h1: "Historie solitéru a jeho mnoho jmen",
		answer: "Solitéru je přes 300 let. První spolehlivé stopy po něm pocházejí z Francie z roku 1697. Od té doby se rozšířil po celém světě a téměř v každé zemi se jmenuje jinak.",
		sections: [
			{
				title: "Od francouzského dvora do vašeho telefonu",
				text: [
					"V srpnu 1697 otiskl francouzský časopis Mercure galant desku, pravidla a několik hádanek. Rytina z téhož roku zobrazuje kněžnu de Soubise s touto hrou po boku.",
					"V roce 1710 o hře psal matematik Gottfried Wilhelm Leibniz. V roce 1779 popsal Johann Christian Wiegleb větší desku se 45 jamkami.",
					"V roce 1912 vyřešil Ernest Bergholt anglickou desku v 18 tazích. V roce 1964 John Beasley dokázal, že na méně tahů to nedokáže nikdo."
				]
			},
			{
				title: "Vězeň v Bastile",
				text: [
					"Oblíbené vyprávění říká, že hru vymyslel vězeň v pařížské Bastile, aby si zkrátil čas. Je to hezký příběh, ale nic ho nedokládá."
				]
			},
			{
				title: "Jak se hře říká",
				text: [
					"Většina názvů říká jednu ze dvou věcí: že se hraje o samotě, nebo že se hraje s kolíky či kuličkami v jamkách. Tady jsou některé z nich."
				]
			}
		],
		faq: [
			{
				q: "Je Senku totéž co solitér?",
				a: "Ano. Senku je obvyklý název ve španělštině. Pravidla jsou stejná."
			},
			{
				q: "Je solitér totéž co karetní pasiáns?",
				a: "Ne. Anglicky se oběma říká solitaire, protože se hrají o samotě. Solitér se hraje s kolíky nebo kuličkami na desce s jamkami."
			}
		],
		table: {
			country: "Země",
			name: "Název"
		}
	}
} satisfies Guides;

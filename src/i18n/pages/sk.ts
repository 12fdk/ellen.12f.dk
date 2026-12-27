import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Riešenie",
		solutionTitle: "Dokonalá hra, skok po skoku",
		howToRead: "Riadky počítajte zhora, jamky zľava. Ťuknite na skok a uvidíte dosku po ňom.",
		step: "Z riadku {r1}, jamky {h1}, do riadku {r2}, jamky {h2}",
		at: "Skok {n} z {total}",
		next: "Ďalší skok",
		back: "Späť",
		facts: "Doska v číslach",
		holes: "Jamky",
		marbles: "Guľôčky na začiatku",
		empty: "Prázdna jamka na začiatku",
		hole: "Riadok {row}, jamka {hole}",
		best: "Najmenej guľôčok, ktoré môžu zostať",
		jumps: "Skoky v dokonalej hre",
		board: "Doska",
		questions: "Otázky",
		more: "Viac o hre Solitér",
		allBoards: "Riešenia všetkých siedmich dosiek",
		updated: "Aktualizované {date}",
		source: "Zdroj: Wikipedia",
		appLanguages: "Samotná aplikácia je v angličtine, nemčine, španielčine, francúzštine a holandčine."
	},
	rules: {
		title: "Ako hrať Solitér s guľôčkami: pravidlá a tipy",
		description: "Pravidlá hry Solitér v troch krokoch, tipy, ako nechať na doske menej guľôčok, a drevená doska, na ktorej si to hneď vyskúšate.",
		name: "Ako hrať",
		h1: "Ako hrať Solitér s guľôčkami",
		answer: "Solitér je dosková hra pre jedného hráča. Preskočte guľôčkou susednú guľôčku do prázdnej jamky a preskočenú odoberte. Pokračujte, kým sa dá skákať. Cieľom je, aby zostalo čo najmenej guľôčok.",
		sections: [
			{
				title: "Pravidlá",
				text: [
					"Guľôčka je v každej jamke okrem jednej. Skákať sa dá len cez guľôčku v tesnom susedstve, a to iba vtedy, keď je jamka za ňou prázdna.",
					"Skáče sa v priamke, nikdy nie za roh. Na štvorcových doskách skáčete hore, dole, doľava a doprava. Na trojuholníku môžete skákať vo všetkých troch smeroch dosky.",
					"Každý skok odstráni presne jednu guľôčku. Hra sa končí, keď už žiadna guľôčka nemôže skočiť."
				]
			},
			{
				title: "Tipy, ako nechať menej guľôčok",
				text: [
					"Postupujte od okraja do stredu. Osamelú guľôčku na okraji je ťažké dostať späť.",
					"Rohy vyprázdnite čo najskôr. Guľôčku v rohu nemožno preskočiť, takže musí sama vyskočiť preč.",
					"Skôr než začnete s ďalšou časťou dosky, dokončite tú predchádzajúcu a pred každým ťahom myslite o dva skoky dopredu.",
					"Tlačidlo Späť je dobrý učiteľ. Keď uviaznete, vráťte sa na posledné miesto, kde ste mali na výber."
				]
			},
			{
				title: "Ktorou doskou začať",
				text: [
					"Začnite trojuholníkom. Má 15 jamiek a dokonalá hra na ňom trvá 13 skokov. Potom skúste klasickú anglickú dosku s 33 jamkami a 31 skokmi."
				]
			}
		],
		faq: [
			{
				q: "Dá sa v Solitére skákať šikmo?",
				a: "Na štvorcových doskách, ako je anglická, nie. Tam skáčete len hore, dole, doľava alebo doprava. Na trojuholníku môžete skákať pozdĺž oboch šikmých strán aj pozdĺž riadkov."
			},
			{
				q: "Kedy je hra vyhraná?",
				a: "Vyhrali ste, keď zostane jediná guľôčka. Na doskách, kde to nie je možné, po najlepšej hre zostanú dve alebo tri guľôčky."
			}
		]
	},
	triangle: {
		title: "Hra trojuholník s kolíkmi: riešenie na 13 skokov",
		description: "Ako vyhrať hru trojuholník s 15 jamkami: všetkých 13 skokov, najlepšia začiatočná jamka a doska, na ktorej si to sami vyskúšate.",
		h1: "Ako vyriešiť hru trojuholník s kolíkmi",
		answer: "S prázdnou hornou jamkou sa hra trojuholník s 15 jamkami dá vyhrať na 13 skokov. Každý skok odstráni jednu guľôčku, takže zo 14 zostane jediná. Prejdite si 13 skokov nižšie alebo si najprv zahrajte.",
		sections: [
			{
				title: "Aký ťažký je trojuholník?",
				text: [
					"Spočítali sme všetky možné hry. S prázdnou hornou jamkou existuje 568 630 rôznych hier a 29 760 z nich sa končí s jednou guľôčkou. To je približne 1 z 19.",
					"V najhoršom prípade z tejto pozície uviaznete s 8 guľôčkami."
				]
			},
			{
				title: "Z ktorej jamky je najlepšie začať",
				text: [
					"Vyhrať sa dá pri každej začiatočnej jamke, ale pri niektorých je to oveľa ľahšie. Stred strany ponúka najviac víťazných hier, približne 1 z 13. Najťažšie sú tri jamky v strede dosky: jednou guľôčkou sa tam končí len asi 1 z 89 hier."
				]
			},
			{
				title: "Tipy na trojuholník",
				text: [
					"Prvé dva možné skoky sú navzájom zrkadlové, takže nezáleží na tom, ktorý si vyberiete.",
					"Dostaňte guľôčky z troch rohov preč. V rohu ich nemožno preskočiť."
				]
			}
		],
		faq: [
			{
				q: "Dá sa hra trojuholník vždy vyhrať?",
				a: "Vyhrať sa dá pri každej začiatočnej jamke, ale nie z každej pozície. Stačí jeden nesprávny skok a jedna guľôčka už zostať nemôže."
			},
			{
				q: "Kde skončí posledná guľôčka?",
				a: "Ak je na začiatku prázdna horná jamka, posledná guľôčka môže skončiť len v štyroch jamkách: v hornej, v strede spodného riadku alebo na niektorom z koncov 4. riadku."
			}
		],
		table: {
			start: "Prázdna jamka na začiatku",
			games: "Možné hry",
			wins: "Končia sa jednou guľôčkou",
			corner: "Roh",
			next: "Vedľa rohu",
			side: "Stred strany",
			centre: "Jedna z troch jamiek v strede"
		}
	},
	english: {
		title: "Solitér s guľôčkami, riešenie: z 32 na 1",
		description: "Riešenie anglického Solitéra s 33 jamkami: všetkých 31 skokov, od 32 guľôčok po jedinú v strede. Prejdite si ich krok za krokom alebo hrajte sami.",
		h1: "Ako vyriešiť anglický Solitér",
		answer: "Anglický Solitér má 33 jamiek a začína sa s 32 guľôčkami a prázdnou jamkou v strede. Dokonalá hra má 31 skokov a končí sa jednou guľôčkou v strede. Tu je všetkých 31 skokov po poradí.",
		sections: [
			{
				title: "Klasická doska",
				text: [
					"Anglická doska má tvar kríža s ramenami širokými tri jamky. Práve ju si väčšina ľudí predstaví, keď počuje slovo Solitér.",
					"Doska vyzerá zo všetkých štyroch strán rovnako, takže štyri možné prvé skoky sú v skutočnosti jeden a ten istý."
				]
			},
			{
				title: "Kde môže skončiť posledná guľôčka",
				text: [
					"Ak je na začiatku prázdna stredná jamka, jediná posledná guľôčka môže skončiť len v piatich jamkách: v strede alebo v prostrednej jamke na vonkajšom konci niektorého zo štyroch ramien."
				]
			},
			{
				title: "Tipy na anglickú dosku",
				text: [
					"Vypratávajte ramená po jednom a v strede si nechajte niekoľko guľôčok, ktoré pomôžu ostatným.",
					"Guľôčku v rohu ramena nemožno nikdy preskočiť. Musí odskočiť sama, preto ňou pohnite, kým má vedľa seba ešte inú guľôčku."
				]
			}
		],
		faq: [
			{
				q: "Aké je najkratšie riešenie?",
				a: "Skokov je vždy 31. Ak sa viac skokov po sebe tou istou guľôčkou počíta ako jeden ťah, najkratšie riešenie má 18 ťahov. Ernest Bergholt ho našiel v roku 1912 a John Beasley v roku 1964 dokázal, že kratšie neexistuje."
			},
			{
				q: "Prečo je skokov práve 31?",
				a: "Každý skok odstráni jednu guľôčku. Aby z 32 guľôčok zostala jedna, treba ich odstrániť 31."
			}
		]
	},
	european: {
		title: "Európsky Solitér s 37 jamkami: riešenie",
		description: "Najlepšia hra na európskej, čiže francúzskej doske s 37 jamkami: 34 skokov, po ktorých zostanú dve guľôčky, a prečo jedna zostať nemôže.",
		h1: "Ako vyriešiť európsky Solitér",
		answer: "Európska doska, nazývaná aj francúzska, má 37 jamiek. S prázdnou strednou jamkou nikdy nemožno skončiť s jednou guľôčkou. Najlepší možný výsledok sú dve guľôčky a treba naň 34 skokov. Tu sú jeden po druhom.",
		sections: [
			{
				title: "O štyri jamky viac ako anglická doska",
				text: [
					"Európska doska je anglický kríž s jednou jamkou navyše v každom zo štyroch vnútorných rohov. Vyzerá okrúhlejšie a ponúka viac možností na skok.",
					"Tie štyri jamky menia aj to, čo je možné. Na anglickej doske môže zostať jedna guľôčka. Tu to s rovnakou prázdnou jamkou v strede nejde."
				]
			},
			{
				title: "Prečo sú dve guľôčky najlepší výsledok",
				text: [
					"Zafarbite jamky pozdĺž uhlopriečok tromi farbami. Na začiatku je na každej farbe 12 guľôčok. Jediná posledná guľôčka by vyžadovala počty, ktoré z tejto pozície nikdy nevzniknú."
				]
			},
			{
				title: "Tipy na európsku dosku",
				text: [
					"Snažte sa o dve guľôčky, nie o jednu. Budete tak vedieť, že ste odohrali dokonalú hru.",
					"Rohové jamky, ktoré má táto doska navyše, využite čo najskôr, kým sú vedľa nich ešte guľôčky, cez ktoré sa dá skákať."
				]
			}
		],
		faq: [
			{
				q: "Aký je rozdiel medzi anglickou a európskou doskou?",
				a: "Anglická doska má 33 jamiek a európska 37. Štyri jamky navyše sú vo vnútorných rohoch kríža."
			},
			{
				q: "Sú dve guľôčky dokonalá hra?",
				a: "Áno. Ak je na začiatku prázdna stredná jamka, na európskej doske nikto nedokáže nechať menej ako dve guľôčky."
			}
		]
	},
	diamond: {
		title: "Solitér kosoštvorec: riešenie dosky so 41 jamkami",
		description: "Najlepšia hra na doske Kosoštvorec so 41 jamkami: 38 skokov, po ktorých zostanú dve guľôčky. Prejdite si každý skok alebo si tu zahrajte.",
		h1: "Ako vyriešiť Solitér na doske Kosoštvorec",
		answer: "Doska Kosoštvorec má 41 jamiek a začína sa so 40 guľôčkami. S prázdnou strednou jamkou sú najlepším možným výsledkom dve guľôčky po 38 skokoch. Jedna zostať nemôže. Nižšie vidíte každý skok dokonalej hry.",
		sections: [
			{
				title: "Doska s ťažkým okrajom",
				text: [
					"Kosoštvorec má po obvode 16 jamiek a guľôčku v ktorejkoľvek z nich nemožno nikdy preskočiť. Každá guľôčka na okraji musí sama skočiť dovnútra, a preto je táto doska taká ťažká."
				]
			},
			{
				title: "Prečo sú dve guľôčky najlepší výsledok",
				text: [
					"Zafarbite jamky pozdĺž uhlopriečok tromi farbami. Na začiatku majú farby 14, 14 a 12 guľôčok. Všetky tri čísla sú párne, a z takej pozície jediná guľôčka zostať nemôže."
				]
			},
			{
				title: "Tipy na kosoštvorec",
				text: [
					"Guľôčky z okraja presúvajte dovnútra čo najskôr.",
					"Nevyprázdňujte stred príliš rýchlo. Guľôčky na okraji potrebujú niečo, čo môžu preskočiť."
				]
			}
		],
		faq: [
			{
				q: "Dá sa na doske Kosoštvorec skončiť s jednou guľôčkou?",
				a: "Nie, ak je na začiatku prázdna stredná jamka. Najlepší možný výsledok sú dve guľôčky."
			},
			{
				q: "Koľko skokov má dokonalá hra na Kosoštvorci?",
				a: "Aby zo 40 guľôčok zostali dve, treba 38 skokov."
			}
		]
	},
	plus: {
		title: "Solitér plus: riešenie dosky so 45 jamkami",
		description: "Ako vyriešiť Solitér na doske Plus so 45 jamkami: všetkých 43 skokov od 44 guľôčok po jedinú v strede. Sledujte ich alebo si zahrajte.",
		h1: "Ako vyriešiť Solitér na doske Plus",
		answer: "Doska Plus má 45 jamiek a začína sa so 44 guľôčkami. Môžete skončiť s jednou guľôčkou v strede a trvá to 43 skokov. Je to najväčšia zo siedmich dosiek v Ellen, na ktorej môže zostať jediná guľôčka.",
		sections: [
			{
				title: "Anglická doska s dlhšími ramenami",
				text: [
					"Plus má rovnaký tvar ako anglická doska, ale každé rameno je dlhé tri jamky namiesto dvoch. To znamená o 12 jamiek a o 12 skokov viac.",
					"Nemec Johann Christian Wiegleb opísal dosku so 45 jamkami v roku 1779."
				]
			},
			{
				title: "Tipy na dosku Plus",
				text: [
					"Problémom sú dlhé ramená. Guľôčky na vonkajších koncoch potrebujú dva alebo viac skokov, aby sa dostali do stredu, preto s nimi začnite včas.",
					"Ramená riešte po jednom a pri strede si nechajte guľôčky pre tie, ktoré ste ešte nevyprázdnili."
				]
			}
		],
		faq: [
			{
				q: "Dá sa na doske Plus skončiť s jednou guľôčkou?",
				a: "Áno. Ak je na začiatku prázdna stredná jamka, dokonalá hra sa po 43 skokoch končí jednou guľôčkou v strede."
			},
			{
				q: "Je Plus ťažší ako Anglická doska?",
				a: "Je dlhší. Na anglickej doske treba 31 skokov a na doske Plus 43, takže príležitostí na chybu je viac."
			}
		]
	},
	circle: {
		title: "Solitér kruh: riešenie dosky so 49 jamkami",
		description: "Najlepšia hra na okrúhlej doske Solitéra so 49 jamkami: 46 skokov, po ktorých zostanú dve guľôčky. Pozrite si každý skok alebo tu hrajte.",
		h1: "Ako vyriešiť Solitér na doske Kruh",
		answer: "Doska Kruh má 49 jamiek a začína sa so 48 guľôčkami. S prázdnou strednou jamkou sú najlepším možným výsledkom dve guľôčky po 46 skokoch. Je to najväčšia doska v Ellen a najdlhšia dokonalá hra.",
		sections: [
			{
				title: "Najdlhšia hra",
				text: [
					"Dokonalá hra na kruhu má 46 skokov, na anglickej doske 31. V strede je veľa miesta, takže začiatok pôsobí ľahko. O hre rozhodne posledných desať guľôčok."
				]
			},
			{
				title: "Prečo sú dve guľôčky najlepší výsledok",
				text: [
					"Zafarbite jamky pozdĺž uhlopriečok tromi farbami. Na začiatku majú farby 18, 18 a 12 guľôčok. Všetky tri čísla sú párne, a z takej pozície jediná guľôčka zostať nemôže."
				]
			},
			{
				title: "Tipy na kruh",
				text: [
					"Štyri jamky vyčnievajú: jedna hore, jedna dole a po jednej na každom boku. Guľôčka v takej jamke môže skočiť len priamo dovnútra, preto ju presuňte včas.",
					"Najprv prejdite okraj dokola a držte guľôčky pokope. Dve skupiny ďaleko od seba sa už zriedka stretnú."
				]
			}
		],
		faq: [
			{
				q: "Dá sa na doske Kruh skončiť s jednou guľôčkou?",
				a: "Nie, ak je na začiatku prázdna stredná jamka. Najlepší možný výsledok sú dve guľôčky."
			},
			{
				q: "Koľko skokov má dokonalá hra na doske Kruh?",
				a: "Aby zo 48 guľôčok zostali dve, treba 46 skokov."
			}
		]
	},
	arrow: {
		title: "Solitér šípka: riešenie dosky s 29 jamkami",
		description: "Najlepšia hra na doske Šípka s 29 jamkami: 25 skokov, po ktorých zostanú tri guľôčky. Pozrite si každý skok alebo si tu zahrajte.",
		h1: "Ako vyriešiť Solitér na doske Šípka",
		answer: "Doska Šípka má 29 jamiek a začína sa s 28 guľôčkami. Najlepší možný výsledok sú tri guľôčky po 25 skokoch. Prehľadali sme každú pozíciu, ktorá môže na doske vzniknúť, a ani v jednej nie je menej ako tri guľôčky.",
		sections: [
			{
				title: "Malá, ale nie ľahká",
				text: [
					"Šípka je druhá najmenšia doska v Ellen a jediná, na ktorej sú tri guľôčky dokonalou hrou.",
					"Doprava vyčnieva jedna línia štyroch jamiek. Guľôčky v nej môžu skákať len pozdĺž línie, nikdy hore ani dole."
				]
			},
			{
				title: "Tipy na šípku",
				text: [
					"Najprv sa postarajte o líniu. Naša dokonalá hra sa začína skokom z línie do prázdnej jamky.",
					"Prvé skoky sú možné len dva: jeden sprava a jeden zľava.",
					"Pozor na dva ostré rohy vľavo. Guľôčku v nich nemožno preskočiť."
				]
			}
		],
		faq: [
			{
				q: "Dá sa na doske Šípka skončiť s jednou guľôčkou?",
				a: "Nie. Pri začiatočnej jamke, ktorú používa Ellen, sú najlepším možným výsledkom tri guľôčky."
			},
			{
				q: "Ako viete, že tri sú najlepší výsledok?",
				a: "Náš program prešiel každú pozíciu, aká môže na doske vzniknúť. Žiadna hra sa nekončí s jednou ani dvoma guľôčkami."
			}
		]
	},
	impossible: {
		title: "Prečo v hre Solitér nemôže vždy zostať jedna guľôčka",
		description: "Krátky dôkaz s tromi farbami ukazuje, prečo na niektorých doskách Solitéra nemôže zostať jediná guľôčka. S najlepšími výsledkami siedmich dosiek.",
		name: "Prečo niekedy jedna guľôčka zostať nemôže",
		h1: "Prečo na niektorých doskách nemôže zostať jedna guľôčka",
		answer: "Na niektorých doskách Solitéra nemôže zostať jediná guľôčka, nech hráte akokoľvek dobre. Zafarbite jamky pozdĺž uhlopriečok tromi farbami. Ak je na začiatku na všetkých troch farbách párny počet guľôčok, s jednou nikdy neskončíte.",
		sections: [
			{
				title: "Dôkaz s tromi farbami",
				text: [
					"Zafarbite jamky pozdĺž uhlopriečok: červená, zelená, modrá, červená, zelená, modrá. Každé tri jamky v priamke majú teraz tri rôzne farby.",
					"Skok využíva tri jamky v priamke. Dve farby prídu o jednu guľôčku a tretia jednu získa. Pri každom skoku sa teda všetky tri čísla naraz zmenia z párnych na nepárne alebo naopak.",
					"Ak sú na začiatku všetky tri čísla párne, budú vždy buď všetky párne, alebo všetky nepárne. Jediná posledná guľôčka by znamenala 1, 0 a 0: jedno nepárne číslo a dve párne. To sa nikdy nemôže stať."
				]
			},
			{
				title: "Sedem dosiek",
				text: [
					"Tabuľka ukazuje, koľko guľôčok je na začiatku na každej farbe. Na európskej doske a na doskách Kosoštvorec a Kruh sú všetky tri čísla párne, takže najlepšie, čo dosiahnete, sú dve guľôčky.",
					"Šípka je výnimka. Farby jednu guľôčku nevylučujú, ale prehľadanie všetkých pozícií ukazuje, že najlepší výsledok sú tri."
				]
			}
		],
		faq: [
			{
				q: "Na ktorých doskách Solitéra môže zostať jedna guľôčka?",
				a: "Pri začiatočných jamkách, ktoré používa Ellen, môže jedna guľôčka zostať na trojuholníku, anglickej doske a doske Plus. Na európskej doske a na doskách Kosoštvorec a Kruh zostanú v najlepšom prípade dve a na šípke tri."
			},
			{
				q: "Záleží na začiatočnej jamke?",
				a: "Áno. Iná prázdna jamka na začiatku zmení počet guľôčok na každej farbe, a tým sa môže zmeniť aj najlepší možný výsledok."
			}
		],
		table: {
			colours: "Guľôčky na jednotlivých farbách",
			best: "Najmenej guľôčok, ktoré môžu zostať"
		}
	},
	daily: {
		title: "Solitér online: každý deň nový hlavolam",
		description: "Zahrajte si dnešný hlavolam Solitér na drevenej doske, zadarmo a bez registrácie. Každý deň nový hlavolam na jednej zo 7 dosiek.",
		name: "Denný hlavolam",
		h1: "Solitér na každý deň",
		answer: "Každý deň tu nájdete nový hlavolam Solitér. Dátum určuje, ktorú zo siedmich dosiek dostanete a ktoré jamky budú prázdne. Zahrajte si priamo v prehliadači, zadarmo a bez účtu.",
		sections: [
			{
				title: "Ako funguje denný hlavolam",
				text: [
					"Doska sa deň čo deň mení: Trojuholník, Šípka, anglická, európska, Kosoštvorec, Plus alebo Kruh. Niektoré guľôčky na začiatku chýbajú, takže každý deň potrebuje nový plán.",
					"Pravidlá sú rovnaké ako vždy. Preskočte guľôčku, odoberte ju a nechajte ich čo najmenej. Máte tri pomôcky."
				]
			},
			{
				title: "Udržte si sériu v aplikácii",
				text: [
					"Denný hlavolam má aj Ellen pre iPhone. Počíta, koľko dní po sebe ste hrali, a funguje bez internetu."
				]
			}
		],
		faq: [
			{
				q: "Kedy pribudne nový hlavolam?",
				a: "O polnoci vášho času. Stránka používa dátum z vášho telefónu alebo počítača."
			},
			{
				q: "Platí sa za denný hlavolam?",
				a: "Nie. Je zadarmo tu aj v aplikácii, bez reklám."
			}
		]
	},
	names: {
		title: "Hra Solitér: história a názvy po celom svete",
		description: "Senku, Solo noble, Brainvita, Resta Um: jedna hra s mnohými menami. Zistite, odkiaľ Solitér s guľôčkami pochádza a ako sa volá inde.",
		name: "História a názvy",
		h1: "História a mnohé názvy hry Solitér",
		answer: "Solitér má viac než 300 rokov. Prvé isté stopy pochádzajú z Francúzska z roku 1697. Odvtedy sa rozšíril po celom svete a takmer v každej krajine má iný názov.",
		sections: [
			{
				title: "Z francúzskeho dvora do vášho telefónu",
				text: [
					"V auguste 1697 uverejnil francúzsky časopis Mercure galant dosku, pravidlá a niekoľko hlavolamov. Rytina z toho istého roku zobrazuje princeznú de Soubise s touto hrou po boku.",
					"V roku 1710 o hre písal matematik Gottfried Wilhelm Leibniz. V roku 1779 opísal Johann Christian Wiegleb väčšiu dosku so 45 jamkami.",
					"V roku 1912 vyriešil Ernest Bergholt anglickú dosku na 18 ťahov. V roku 1964 John Beasley dokázal, že na menej to nedokáže nikto."
				]
			},
			{
				title: "Väzeň v Bastile",
				text: [
					"Podľa obľúbeného príbehu hru vymyslel väzeň v parížskej Bastile, aby si krátil čas. Je to pekný príbeh, ale nič ho nedokazuje."
				]
			},
			{
				title: "Ako sa hra volá",
				text: [
					"Väčšina názvov hovorí jednu z dvoch vecí: že sa hrá osamote alebo že sa hrá s kolíkmi či guľôčkami v jamkách. Tu je niekoľko z nich."
				]
			}
		],
		faq: [
			{
				q: "Je Senku to isté čo Solitér?",
				a: "Áno. Senku je zaužívaný názov v španielčine. Pravidlá sú rovnaké."
			},
			{
				q: "Je to tá istá hra ako kartový solitaire?",
				a: "Nie. Spoločný majú len názov, pretože obe hrá človek sám. Tento Solitér sa hrá s kolíkmi alebo guľôčkami na doske s jamkami."
			}
		],
		table: {
			country: "Krajina",
			name: "Názov"
		}
	}
} satisfies Guides;

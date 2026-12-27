import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Megoldás",
		solutionTitle: "A tökéletes játék, ugrásról ugrásra",
		howToRead: "A sorokat felülről, a lyukakat balról számold. Koppints egy ugrásra, és megnézheted, hogyan áll utána a tábla.",
		step: "Innen: {r1}. sor, {h1}. lyuk; ide: {r2}. sor, {h2}. lyuk",
		at: "{n}. ugrás, összesen {total}",
		next: "Következő ugrás",
		back: "Vissza",
		facts: "A tábla számokban",
		holes: "Lyukak",
		marbles: "Golyók az elején",
		empty: "Üres lyuk az elején",
		hole: "{row}. sor, {hole}. lyuk",
		best: "A legkevesebb golyó, ami maradhat",
		jumps: "Ugrások egy tökéletes játékban",
		board: "Tábla",
		questions: "Kérdések",
		more: "Még több a szoliterről",
		allBoards: "Megoldás mind a hét táblára",
		updated: "Frissítve: {date}",
		source: "Forrás: Wikipedia",
		appLanguages: "Maga az app angol, német, spanyol, francia és holland nyelven érhető el."
	},
	rules: {
		title: "Golyós szoliter: játékszabály és tippek",
		description: "A szoliter szabályai három lépésben, tippek, hogy kevesebb golyó maradjon, és egy fatábla, amelyen itt rögtön gyakorolhatsz.",
		name: "Játékszabály",
		h1: "Szoliter játékszabály: így kell játszani",
		answer: "A szoliter egyszemélyes táblás játék. Ugord át egy golyóval a szomszédos golyót egy üres lyukba érkezve, és vedd le az átugrott golyót. Folytasd, amíg van lehetséges ugrás. A cél, hogy a lehető legkevesebb golyó maradjon.",
		sections: [
			{
				title: "A szabályok",
				text: [
					"Egy kivételével minden lyukban van golyó. Egy golyó csak a közvetlen szomszédját ugorhatja át, és csak akkor, ha a mögötte lévő lyuk üres.",
					"Egyenes vonalban lehet ugrani, sarkon befordulva sosem. A négyzetrácsos táblákon fel, le, balra és jobbra ugorhatsz. A háromszögön a tábla mindhárom irányában.",
					"Minden ugrás pontosan egy golyót vesz le. A játék akkor ér véget, amikor egyetlen golyó sem tud ugrani."
				]
			},
			{
				title: "Tippek, hogy kevesebb golyó maradjon",
				text: [
					"Haladj a szélektől a közép felé. A szélen magára maradt golyót nehéz visszahozni.",
					"Ürítsd ki korán a sarkokat. A sarokban álló golyót nem lehet átugrani, ezért neki magának kell kiugrania.",
					"Előbb fejezd be a tábla egyik részét, csak aztán kezdj a következőbe, és lépés előtt gondolj két ugrással előre.",
					"A visszavonás jó tanítómester. Ha elakadsz, menj vissza oda, ahol utoljára még volt választásod."
				]
			},
			{
				title: "Melyik táblával kezdj",
				text: [
					"Kezdd a háromszöggel. 15 lyuka van, és a tökéletes játék 13 ugrásból áll. Utána próbáld ki az angol táblát, a klasszikust, 33 lyukkal és 31 ugrással."
				]
			}
		],
		faq: [
			{
				q: "Lehet átlósan ugrani a szoliterben?",
				a: "A négyzetrácsos táblákon, például az angolon, nem: ott csak fel, le, balra vagy jobbra ugorhatsz. A háromszögön a két ferde oldallal párhuzamosan és a sorok mentén is ugorhatsz."
			},
			{
				q: "Mikor nyertél?",
				a: "Akkor nyertél, ha egyetlen golyó marad. Ahol ez lehetetlen, ott a legjobb játék végén kettő vagy három golyó marad."
			}
		]
	},
	triangle: {
		title: "Háromszög szoliter megoldás 13 ugrásban",
		description: "Így nyerhető meg a 15 lyukú háromszög szoliter: mind a 13 ugrás, a legjobb kezdőlyuk és egy tábla, amelyen magad is kipróbálhatod.",
		h1: "A háromszög szoliter megoldása",
		answer: "Üres felső lyukkal a 15 lyukú háromszög szoliter 13 ugrással megnyerhető. Minden ugrás egy golyót vesz le, így 14 golyóból egy marad. Kövesd az alábbi 13 ugrást, vagy előbb próbáld meg magad.",
		sections: [
			{
				title: "Mennyire nehéz a háromszög?",
				text: [
					"Megszámoltuk az összes lehetséges játékot. Üres felső lyukkal 568 630 különböző játék van, és ezek közül 29 760 végződik egy golyóval. Ez nagyjából 19 játékból 1.",
					"Innen a legrosszabb, ami történhet, hogy 8 golyóval akadsz el."
				]
			},
			{
				title: "A legjobb kezdőlyuk",
				text: [
					"Minden kezdőlyukból lehet nyerni, de némelyikből sokkal könnyebb. Az egyik oldal közepéről indulva a leggyakoribb a győzelem, nagyjából 13 játékból 1. A tábla közepén lévő három lyuk a legnehezebb: ott csak körülbelül 89 játékból 1 végződik egy golyóval."
				]
			},
			{
				title: "Tippek a háromszöghöz",
				text: [
					"Az első két lehetséges ugrás egymás tükörképe, így mindegy, melyiket választod.",
					"Vidd ki a golyókat a három sarokból. Ott nem lehet átugrani őket."
				]
			}
		],
		faq: [
			{
				q: "Mindig lehet nyerni a háromszög szoliterben?",
				a: "Minden kezdőlyukból meg lehet nyerni, de nem minden állásból. Egyetlen rossz ugrás után már lehetetlen lehet, hogy egy golyó maradjon."
			},
			{
				q: "Hol marad az utolsó golyó?",
				a: "Ha az elején a felső lyuk üres, az utolsó golyó csak négy lyukban lehet: a felsőben, az alsó sor közepén vagy a 4. sor valamelyik végén."
			}
		],
		table: {
			start: "Üres lyuk az elején",
			games: "Lehetséges játékok",
			wins: "Egy golyóval végződik",
			corner: "Sarok",
			next: "Sarok mellett",
			side: "Az egyik oldal közepe",
			centre: "A három középső lyuk egyike"
		}
	},
	english: {
		title: "Angol szoliter megoldás: 32 golyóból 1",
		description: "A 33 lyukú angol szoliter megoldása: mind a 31 ugrás, 32 golyóból egyetlen marad középen. Lépkedj végig rajta, vagy játszd le magad.",
		h1: "Az angol szoliter megoldása",
		answer: "Az angol szoliterben 33 lyuk van, 32 golyóval indul, a középső lyuk pedig üres. A tökéletes játék 31 ugrásból áll, és egy golyóval, középen ér véget. Itt van mind a 31 ugrás sorrendben.",
		sections: [
			{
				title: "A klasszikus tábla",
				text: [
					"Az angol tábla kereszt alakú, a karjai három lyuk szélesek. A legtöbben erre a táblára gondolnak, ha a szoliter szóba kerül.",
					"A tábla mind a négy oldalról egyforma, ezért a négy lehetséges első ugrás valójában ugyanaz."
				]
			},
			{
				title: "Hol maradhat az utolsó golyó",
				text: [
					"Ha az elején a középső lyuk üres, az egyetlen megmaradó golyó csak öt lyukban végezheti: középen, vagy a négy kar valamelyikének külső végén, a középső lyukban."
				]
			},
			{
				title: "Tippek az angol táblához",
				text: [
					"Egyszerre egy kart takaríts le, és tarts néhány golyót középen, hogy segítsenek a többinek.",
					"A kar sarkában álló golyót sosem lehet átugrani. Neki magának kell elugrania, ezért mozdítsd meg, amíg van szomszédja."
				]
			}
		],
		faq: [
			{
				q: "Mi a legrövidebb megoldás?",
				a: "Mindig 31 ugrás kell hozzá. Ha az ugyanazzal a golyóval egymás után tett ugrásokat egy lépésnek számítjuk, a legrövidebb megoldás 18 lépés. Ernest Bergholt 1912-ben találta meg, John Beasley pedig 1964-ben bebizonyította, hogy rövidebb nincs."
			},
			{
				q: "Miért 31 ugrás?",
				a: "Minden ugrás egy golyót vesz le. Ahhoz, hogy 32 golyóból egy maradjon, 31 golyót kell levenni."
			}
		]
	},
	european: {
		title: "Európai szoliter megoldás, 37 lyukas tábla",
		description: "A legjobb játék a 37 lyukú európai, más néven francia szoliter táblán: 34 ugrás, a végén két golyó. Kiderül az is, miért nem maradhat csak egy.",
		h1: "Az európai szoliter megoldása",
		answer: "Az európai, más néven francia táblán 37 lyuk van. Üres középső lyukkal sosem maradhat egyetlen golyó. A lehető legjobb eredmény két golyó, ehhez 34 ugrás kell. Itt vannak egyenként.",
		sections: [
			{
				title: "Négy lyukkal több, mint az angol táblán",
				text: [
					"Az európai tábla az angol kereszt, mind a négy belső sarkában egy-egy további lyukkal. Kerekebbnek látszik, és többféleképpen lehet rajta ugrani.",
					"Ez a négy lyuk azt is megváltoztatja, mi lehetséges. Az angol táblán maradhat egyetlen golyó. Itt, ugyanazzal az üres középső lyukkal, nem."
				]
			},
			{
				title: "Miért két golyó a legjobb eredmény",
				text: [
					"Színezd ki a lyukakat az átlók mentén három színnel. Az elején minden színen 12 golyó van. Egyetlen megmaradó golyóhoz olyan darabszámok kellenének, amelyek innen sosem jönnek ki."
				]
			},
			{
				title: "Tippek az európai táblához",
				text: [
					"Két golyóra törekedj, ne egyre. Így tudni fogod, mikor játszottál tökéleteset.",
					"Használd a plusz saroklyukakat korán, amíg van mellettük átugorható golyó."
				]
			}
		],
		faq: [
			{
				q: "Mi a különbség az angol és az európai tábla között?",
				a: "Az angol táblán 33, az európain 37 lyuk van. A négy további lyuk a kereszt belső sarkaiban található."
			},
			{
				q: "Tökéletes játék, ha két golyó marad?",
				a: "Igen. Ha az elején a középső lyuk üres, az európai táblán senki sem hagyhat kettőnél kevesebb golyót."
			}
		]
	},
	diamond: {
		title: "Rombusz szoliter megoldás, 41 lyukas tábla",
		description: "A legjobb játék a 41 lyukú Rombusz táblán: 38 ugrás, a végén két golyó. Kövesd végig az összes ugrást, vagy játssz itt.",
		h1: "A rombusz szoliter megoldása",
		answer: "A Rombusz táblán 41 lyuk van, és 40 golyóval indul. Üres középső lyukkal a lehető legjobb eredmény két golyó 38 ugrás után. Egyetlen golyó nem maradhat. Lent a tökéletes játék minden ugrását látod.",
		sections: [
			{
				title: "Tábla, amelynek a széle nehéz",
				text: [
					"A Rombusz tábla szélén 16 lyuk van, és az ezekben álló golyókat sosem lehet átugrani. A szélén álló minden golyónak magának kell beugrania, ettől olyan nehéz ez a tábla."
				]
			},
			{
				title: "Miért kettő a legjobb eredmény",
				text: [
					"Színezd ki a lyukakat az átlók mentén három színnel. Az elején a színeken 14, 14 és 12 golyó van. Mindhárom szám páros, és ebből nem maradhat egyetlen golyó."
				]
			},
			{
				title: "Tippek a rombuszhoz",
				text: [
					"Hozd be a golyókat a szélről, amilyen hamar csak tudod.",
					"Ne ürítsd ki túl gyorsan a közepét. A szélen álló golyóknak kell valami, amit átugorhatnak."
				]
			}
		],
		faq: [
			{
				q: "Lehet egyetlen golyóval végezni a Rombusz táblán?",
				a: "Nem, ha az elején a középső lyuk üres. A lehető legjobb eredmény két golyó."
			},
			{
				q: "Hány ugrásból áll a tökéletes játék a Rombusz táblán?",
				a: "38 ugrás kell ahhoz, hogy 40 golyóból kettő maradjon."
			}
		]
	},
	plus: {
		title: "Plusz szoliter megoldás, 45 lyukas tábla",
		description: "A 45 lyukú Plusz tábla megoldása: mind a 43 ugrás, 44 golyóból egyetlen golyó középen. Kövesd végig, vagy játszd le magad.",
		h1: "A Plusz szoliter megoldása",
		answer: "A Plusz táblán 45 lyuk van, és 44 golyóval indul. A végén maradhat egyetlen golyó középen, ehhez 43 ugrás kell. Az Ellen hét táblája közül ez a legnagyobb, ahol ez lehetséges.",
		sections: [
			{
				title: "Az angol tábla, hosszabb karokkal",
				text: [
					"A Plusz alakja olyan, mint az angol tábláé, de minden karja három lyuk hosszú, nem kettő. Ez 12 lyukkal és 12 ugrással több.",
					"A német Johann Christian Wiegleb 1779-ben írt le egy 45 lyukú táblát."
				]
			},
			{
				title: "Tippek a pluszhoz",
				text: [
					"A hosszú karok jelentik a gondot. A külső végükön álló golyóknak legalább két ugrás kell a középig, ezért kezdd velük korán.",
					"Egyszerre egy karral foglalkozz, és hagyj golyókat a közép közelében a még ki nem ürített karokhoz."
				]
			}
		],
		faq: [
			{
				q: "Lehet egyetlen golyóval végezni a Plusz táblán?",
				a: "Igen. Ha az elején a középső lyuk üres, a tökéletes játék 43 ugrás után egy golyóval, középen ér véget."
			},
			{
				q: "Nehezebb a Plusz, mint az angol tábla?",
				a: "Hosszabb. Az angol tábla 31 ugrásból áll, a Plusz 43-ból, így több helyen tudsz hibázni."
			}
		]
	},
	circle: {
		title: "Kör szoliter megoldás, 49 lyukas tábla",
		description: "A legjobb játék a kerek, 49 lyukú szoliter táblán: 46 ugrás, a végén két golyó. Nézd meg az összes ugrást, vagy játssz itt.",
		h1: "A kör szoliter megoldása",
		answer: "A Kör táblán 49 lyuk van, és 48 golyóval indul. Üres középső lyukkal a lehető legjobb eredmény két golyó 46 ugrás után. Ez az Ellen legnagyobb táblája és leghosszabb tökéletes játéka.",
		sections: [
			{
				title: "A leghosszabb játék",
				text: [
					"A Kör táblán a tökéletes játék 46 ugrás, az angolon 31. Középen sok a hely, ezért az eleje könnyűnek tűnik. A játék az utolsó tíz golyón dől el."
				]
			},
			{
				title: "Miért kettő a legjobb eredmény",
				text: [
					"Színezd ki a lyukakat az átlók mentén három színnel. Az elején a színeken 18, 18 és 12 golyó van. Mindhárom szám páros, és ebből nem maradhat egyetlen golyó."
				]
			},
			{
				title: "Tippek a körhöz",
				text: [
					"Négy lyuk kiáll: egy felül, egy alul és egy-egy oldalt. Az ott álló golyó csak egyenesen befelé ugorhat, ezért hozd be korán.",
					"Először a szélek mentén dolgozz, és tartsd együtt a golyókat. Két egymástól távoli csoport ritkán talál újra egymásra."
				]
			}
		],
		faq: [
			{
				q: "Maradhat egyetlen golyó a Kör táblán?",
				a: "Nem, ha az elején a középső lyuk üres. A lehető legjobb eredmény két golyó."
			},
			{
				q: "Hány ugrásból áll a tökéletes játék a Kör táblán?",
				a: "46 ugrás kell ahhoz, hogy 48 golyóból kettő maradjon."
			}
		]
	},
	arrow: {
		title: "Nyíl szoliter megoldás, 29 lyukas tábla",
		description: "A legjobb játék a 29 lyukú Nyíl táblán: 25 ugrás, a végén három golyó. Nézd meg az összes ugrást, vagy játszd le a táblát itt.",
		h1: "A Nyíl szoliter megoldása",
		answer: "A Nyíl táblán 29 lyuk van, és 28 golyóval indul. A lehető legjobb eredmény három golyó 25 ugrás után. A táblán elérhető összes állást átvizsgáltuk, és egyikben sincs három golyónál kevesebb.",
		sections: [
			{
				title: "Kicsi, de nem könnyű",
				text: [
					"A Nyíl az Ellen második legkisebb táblája, és az egyetlen, ahol a három golyó tökéletes játéknak számít.",
					"Jobbra egy négy lyukból álló vonal nyúlik ki. Az itt álló golyók csak a vonal mentén ugorhatnak, fel vagy le soha."
				]
			},
			{
				title: "Tippek a Nyíl táblához",
				text: [
					"Először a kinyúló vonallal törődj. A mi tökéletes játékunk azzal kezdődik, hogy a vonalból egy golyó az üres lyukba ugrik.",
					"Csak két első ugrás lehetséges: egy jobbról és egy balról.",
					"Figyelj a bal oldali két hegyes sarokra. Ott a golyót nem lehet átugrani."
				]
			}
		],
		faq: [
			{
				q: "Maradhat egyetlen golyó a Nyíl táblán?",
				a: "Nem. Az Ellenben használt kezdőlyukkal a három golyó a lehető legjobb eredmény."
			},
			{
				q: "Honnan tudod, hogy három a legjobb?",
				a: "A programunk a táblán előfordulható összes állást végignézte. Egyetlen játék sem végződik egy vagy két golyóval."
			}
		]
	},
	impossible: {
		title: "Miért nem maradhat mindig egy golyó a szoliterben?",
		description: "Rövid bizonyítás három színnel arra, miért nem maradhat egyes szoliter táblákon egyetlen golyó. A hét tábla legjobb eredményeivel.",
		name: "Miért nem maradhat néha egyetlen golyó",
		h1: "Miért nem maradhat egyes táblákon egyetlen golyó",
		answer: "Egyes szoliter táblákon nem maradhat egyetlen golyó, akármilyen jól játszol. Színezd ki a lyukakat az átlók mentén három színnel. Ha az elején mindhárom színen páros számú golyó van, sosem végezhetsz egy golyóval.",
		sections: [
			{
				title: "A bizonyítás három színnel",
				text: [
					"Színezd ki a lyukakat az átlók mentén: piros, zöld, kék, piros, zöld, kék. Így bármely három, egy vonalban lévő lyuk három különböző színű.",
					"Egy ugrás három egy vonalban lévő lyukat érint. Két szín veszít egy golyót, a harmadik nyer egyet. Így minden ugrásnál mindhárom szám egyszerre vált párosról páratlanra vagy fordítva.",
					"Ha az elején mindhárom szám páros, akkor később is mindig mind páros vagy mind páratlan. Egyetlen megmaradó golyónál a számok egy, nulla és nulla lennének: egy páratlan és két páros szám. Ez sosem történhet meg."
				]
			},
			{
				title: "A hét tábla",
				text: [
					"A táblázat mutatja, hány golyó van az elején az egyes színeken. Az európai, a Rombusz és a Kör táblán mindhárom szám páros, ezért két golyó a legjobb, amit elérhetsz.",
					"A Nyíl kivétel. A színek nem zárják ki az egy golyót, de az összes állás átvizsgálása szerint három a legjobb eredmény."
				]
			}
		],
		faq: [
			{
				q: "Melyik szoliter táblákon maradhat egyetlen golyó?",
				a: "Az Ellenben használt kezdőlyukakkal a Háromszög, az angol és a Plusz táblán. Az európai, a Rombusz és a Kör táblán legjobb esetben kettő, a Nyíl táblán három golyó marad."
			},
			{
				q: "Számít, melyik lyuk üres az elején?",
				a: "Igen. Más üres kezdőlyukkal megváltozik a golyók száma az egyes színeken, és ezzel a lehető legjobb eredmény is megváltozhat."
			}
		],
		table: {
			colours: "Golyók színenként",
			best: "A legkevesebb golyó, ami maradhat"
		}
	},
	daily: {
		title: "Szoliter online: minden nap új feladvány",
		description: "Játszd le a mai szoliter feladványt egy fatáblán, ingyen és regisztráció nélkül. Minden nap új feladvány a hét tábla egyikén.",
		name: "Napi feladvány",
		h1: "Napi szoliter",
		answer: "Itt minden nap új szoliter feladvány vár. A dátum dönti el, melyiket kapod a hét tábla közül, és mely lyukak üresek. Játssz itt a böngészőben, ingyen és fiók nélkül.",
		sections: [
			{
				title: "Hogyan működik a napi feladvány",
				text: [
					"A tábla napról napra változik: Háromszög, Nyíl, angol, európai, Rombusz, Plusz vagy Kör. Néhány golyó már az elején hiányzik, ezért minden nap új tervre van szükség.",
					"A szabályok a szokásosak. Ugorj át egy golyót, vedd le, és hagyj minél kevesebbet. Három segítséged van."
				]
			},
			{
				title: "Építs sorozatot az appban",
				text: [
					"Az iPhone-os Ellenben is van napi feladvány. Számolja, hány napja játszol egymás után, és internet nélkül is működik."
				]
			}
		],
		faq: [
			{
				q: "Mikor jön az új feladvány?",
				a: "A helyi idő szerint éjfélkor. Az oldal a telefonod vagy számítógéped dátumát használja."
			},
			{
				q: "Fizetni kell a napi feladványért?",
				a: "Nem. Itt és az appban is ingyenes, reklámok nélkül."
			}
		]
	},
	names: {
		title: "A szoliter játék története és nevei világszerte",
		description: "Senku, Solo noble, Brainvita, Resta Um: egy játék, sok név. Tudd meg, honnan ered a szoliter, és hogyan hívják más országokban.",
		name: "Történet és nevek",
		h1: "A szoliter története és sok neve",
		answer: "A szoliter több mint 300 éves. Az első biztos nyomai 1697-ből, Franciaországból származnak. Azóta az egész világon elterjedt, és szinte minden országban más a neve.",
		sections: [
			{
				title: "A francia udvartól a telefonodig",
				text: [
					"1697 augusztusában a Mercure galant francia folyóirat közölte a táblát, a szabályokat és néhány feladványt. Egy ugyanabból az évből való metszeten Soubise hercegnéje látható, mellette a játékkal.",
					"1710-ben Gottfried Wilhelm Leibniz matematikus írt a játékról. 1779-ben Johann Christian Wiegleb leírt egy nagyobb, 45 lyukú táblát.",
					"1912-ben Ernest Bergholt 18 lépésben oldotta meg az angol táblát. 1964-ben John Beasley bebizonyította, hogy ennél kevesebbel senkinek sem sikerülhet."
				]
			},
			{
				title: "A Bastille foglya",
				text: [
					"Egy népszerű történet szerint a játékot a párizsi Bastille egyik foglya találta ki, hogy teljen az idő. Szép történet, de semmi sem bizonyítja."
				]
			},
			{
				title: "Hogyan hívják a játékot",
				text: [
					"A legtöbb név a két dolog egyikét mondja el: hogy egyedül játsszák, vagy hogy lyukakba illő pálcikákkal, illetve golyókkal játsszák. Íme néhány."
				]
			}
		],
		faq: [
			{
				q: "Ugyanaz a Senku, mint a szoliter?",
				a: "Igen. A Senku a játék szokásos neve spanyolul. A szabályok ugyanazok."
			},
			{
				q: "Ugyanaz a szoliter, mint a Solitaire kártyajáték?",
				a: "Nem. Az angol nevük azért közös (solitaire), mert mindkettőt egyedül játsszák. A szolitert pálcikákkal vagy golyókkal játsszák egy lyukas táblán."
			}
		],
		table: {
			country: "Ország",
			name: "Név"
		}
	}
} satisfies Guides;

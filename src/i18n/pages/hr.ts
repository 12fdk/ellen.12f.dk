import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Rješenje",
		solutionTitle: "Savršena igra, skok po skok",
		howToRead: "Redove broji od vrha, rupe slijeva. Dodirni skok da vidiš ploču nakon njega.",
		step: "Iz reda {r1}, rupa {h1}, u red {r2}, rupa {h2}",
		at: "Skok {n} od {total}",
		next: "Sljedeći skok",
		back: "Natrag",
		facts: "Ploča u brojkama",
		holes: "Rupe",
		marbles: "Kuglice na početku",
		empty: "Prazna rupa na početku",
		hole: "Red {row}, rupa {hole}",
		best: "Najmanje kuglica koje mogu ostati",
		jumps: "Skokovi u savršenoj igri",
		board: "Ploča",
		questions: "Pitanja",
		more: "Više o solitaireu s kuglicama",
		allBoards: "Rješenja za svih sedam ploča",
		updated: "Ažurirano {date}",
		source: "Izvor: Wikipedia",
		appLanguages: "Aplikacija je na engleskom, njemačkom, španjolskom, francuskom i nizozemskom."
	},
	rules: {
		title: "Solitaire s kuglicama: pravila i kako se igra",
		description: "Pravila solitairea s kuglicama u tri koraka, savjeti kako da ti ostane što manje kuglica i drvena ploča na kojoj možeš odmah vježbati.",
		name: "Kako se igra",
		h1: "Kako se igra solitaire s kuglicama",
		answer: "Solitaire s kuglicama je igra na ploči za jednog igrača. Preskoči susjednu kuglicu u praznu rupu i ukloni preskočenu kuglicu. Nastavi dok ijedna kuglica može skočiti. Cilj je da ih ostane što manje.",
		sections: [
			{
				title: "Pravila",
				text: [
					"U svakoj je rupi kuglica, osim u jednoj. Kuglica može preskočiti samo kuglicu tik uz sebe, i to samo ako je rupa iza nje prazna.",
					"Skače se ravno, nikad iza ugla. Na pločama s kvadratnom mrežom skačeš gore, dolje, lijevo i desno. Na trokutu možeš skakati u sva tri smjera ploče.",
					"Svaki skok uklanja točno jednu kuglicu. Igra je gotova kad nijedna kuglica ne može skočiti."
				]
			},
			{
				title: "Savjeti da ti ostane manje kuglica",
				text: [
					"Radi od ruba prema sredini. Kuglicu koja ostane sama na rubu teško je vratiti.",
					"Rano isprazni kutove. Kuglicu u kutu nije moguće preskočiti, pa mora sama iskočiti.",
					"Dovrši jedan dio ploče prije nego što kreneš na sljedeći i prije poteza gledaj dva skoka unaprijed.",
					"Gumb Poništi dobar je učitelj. Kad zapneš, vrati se na zadnje mjesto na kojem si imao izbor."
				]
			},
			{
				title: "S kojom pločom početi",
				text: [
					"Počni s trokutom. Ima 15 rupa, a savršena igra traje 13 skokova. Zatim probaj englesku ploču, klasičnu, s 33 rupe i 31 skokom."
				]
			}
		],
		faq: [
			{
				q: "Može li se u solitaireu s kuglicama skakati dijagonalno?",
				a: "Ne na pločama s kvadratnom mrežom, kao što je engleska, gdje skačeš gore, dolje, lijevo ili desno. Na trokutu možeš skakati duž obiju kosih stranica i po redovima."
			},
			{
				q: "Kad je igra dobivena?",
				a: "Pobijedio si kad ostane jedna kuglica. Na pločama gdje je to nemoguće, najbolja igra ostavlja dvije ili tri kuglice."
			}
		]
	},
	triangle: {
		title: "Trokut s kuglicama: rješenje u 13 skokova",
		description: "Kako pobijediti u igri trokut s 15 rupa: svih 13 skokova, najbolja rupa za početak i ploča na kojoj možeš i sam probati.",
		h1: "Kako riješiti igru trokut s kuglicama",
		answer: "S praznom gornjom rupom igru trokut s 15 rupa možeš dobiti u 13 skokova. Svaki skok uklanja jednu kuglicu, pa od 14 ostane jedna. Prati 13 skokova u nastavku ili najprije zaigraj sam.",
		sections: [
			{
				title: "Koliko je težak trokut?",
				text: [
					"Prebrojali smo svaku moguću igru. S praznom gornjom rupom postoji 568.630 različitih igara, a njih 29.760 završava s jednom kuglicom. To je otprilike 1 od 19.",
					"Najgore što ti se odavde može dogoditi jest da zapneš s 8 kuglica."
				]
			},
			{
				title: "Najbolja rupa za početak",
				text: [
					"Pobijediti možeš iz svake početne rupe, ali iz nekih je puno lakše. Sredina stranice daje najviše dobivenih igara, otprilike 1 od 13. Tri rupe u sredini ploče najteže su: samo otprilike 1 od 89 igara završava s jednom kuglicom."
				]
			},
			{
				title: "Savjeti za trokut",
				text: [
					"Prva dva moguća skoka zrcalna su, pa nije važno koji odabereš.",
					"Izvuci kuglice iz tri kuta. Ondje ih nije moguće preskočiti."
				]
			}
		],
		faq: [
			{
				q: "Može li se trokut uvijek riješiti?",
				a: "Pobijediti možeš iz svake početne rupe, ali ne iz svakog položaja. Dovoljan je jedan pogrešan skok i više ne može ostati samo jedna kuglica."
			},
			{
				q: "Gdje završi posljednja kuglica?",
				a: "Ako je na početku prazna gornja rupa, posljednja kuglica može završiti samo u četiri rupe: u gornjoj, u srednjoj rupi donjeg reda ili na jednom od krajeva 4. reda."
			}
		],
		table: {
			start: "Prazna rupa na početku",
			games: "Moguće igre",
			wins: "Završavaju s jednom kuglicom",
			corner: "Kut",
			next: "Uz kut",
			side: "Sredina stranice",
			centre: "Jedna od tri središnje rupe"
		}
	},
	english: {
		title: "Rješenje za solitaire s kuglicama: od 32 do 1",
		description: "Rješenje za englesku ploču s 33 rupe: 31 skok, od 32 kuglice do jedne u sredini. Prođi ga korak po korak ili odigraj sam.",
		h1: "Kako riješiti englesku ploču",
		answer: "Engleska ploča ima 33 rupe i počinje s 32 kuglice, uz praznu rupu u sredini. Savršena igra traje 31 skok i završava s jednom kuglicom u sredini. Evo ih redom, svih 31.",
		sections: [
			{
				title: "Klasična ploča",
				text: [
					"Engleska ploča je križ s krakovima širokima tri rupe. Na nju većina ljudi pomisli kad čuje za solitaire s kuglicama.",
					"Ploča izgleda isto sa sve četiri strane, pa su četiri moguća prva skoka zapravo jedan te isti."
				]
			},
			{
				title: "Gdje može završiti posljednja kuglica",
				text: [
					"Ako je srednja rupa na početku prazna, posljednja kuglica može završiti samo u pet rupa: u sredini ili u srednjoj rupi na vanjskom kraju jednog od četiri kraka."
				]
			},
			{
				title: "Savjeti za englesku ploču",
				text: [
					"Čisti krak po krak i zadrži nekoliko kuglica u sredini da pomognu ostalima.",
					"Kuglicu u kutu kraka nikad nije moguće preskočiti. Mora sama iskočiti, pa je pomakni dok još ima susjedu."
				]
			}
		],
		faq: [
			{
				q: "Koje je najkraće rješenje?",
				a: "Uvijek treba 31 skok. Ako se više uzastopnih skokova iste kuglice računa kao jedan potez, najkraće rješenje ima 18 poteza. Ernest Bergholt pronašao ga je 1912., a John Beasley dokazao je 1964. da kraće ne postoji."
			},
			{
				q: "Zašto treba 31 skok?",
				a: "Svaki skok uklanja jednu kuglicu. Da bi od 32 kuglice ostala jedna, moraš ukloniti 31."
			}
		]
	},
	european: {
		title: "Europski solitaire s 37 rupa: rješenje",
		description: "Najbolja igra na europskoj ploči od 37 rupa: 34 skoka koji ostavljaju dvije kuglice, i zašto jedna nije moguća.",
		h1: "Kako riješiti europsku ploču",
		answer: "Europska ploča ima 37 rupa. Ako je srednja rupa prazna, nikad ne možeš završiti s jednom kuglicom. Najbolji mogući rezultat su dvije kuglice, a treba 34 skoka. Evo ih, redom.",
		sections: [
			{
				title: "Četiri rupe više nego na engleskoj ploči",
				text: [
					"Europska ploča je engleski križ s po jednom dodatnom rupom u svakom od četiri unutarnja kuta. Izgleda zaobljenije i ima više mogućnosti za skok.",
					"Te četiri rupe mijenjaju i ono što je moguće. Na engleskoj ploči može ostati jedna kuglica. Ovdje, s istom praznom rupom u sredini, ne može."
				]
			},
			{
				title: "Zašto su dvije kuglice najbolji rezultat",
				text: [
					"Oboji rupe po dijagonalama u tri boje. Na početku je na svakoj boji 12 kuglica. Za jednu posljednju kuglicu trebali bi brojevi koji odavde nikad ne nastaju."
				]
			},
			{
				title: "Savjeti za europsku ploču",
				text: [
					"Ciljaj na dvije kuglice, ne na jednu. Tada znaš da si odigrao savršenu igru.",
					"Dodatne rupe u kutovima iskoristi rano, dok još imaju susjedne kuglice koje se mogu preskočiti."
				]
			}
		],
		faq: [
			{
				q: "Koja je razlika između engleske i europske ploče?",
				a: "Engleska ploča ima 33 rupe, a europska 37. Četiri dodatne rupe stoje u unutarnjim kutovima križa."
			},
			{
				q: "Jesu li dvije kuglice savršena igra?",
				a: "Da. Ako je srednja rupa prazna na početku, nitko ne može ostaviti manje od dvije kuglice na europskoj ploči."
			}
		]
	},
	diamond: {
		title: "Solitaire Romb: rješenje za ploču s 41 rupom",
		description: "Najbolja igra na ploči Romb s 41 rupom: 38 skokova i dvije kuglice na kraju. Prati svaki skok ili odigraj ploču ovdje.",
		h1: "Kako riješiti solitaire na ploči Romb",
		answer: "Ploča Romb ima 41 rupu i počinje s 40 kuglica. S praznom srednjom rupom najbolji mogući rezultat su dvije kuglice nakon 38 skokova. Jedna ne može ostati. Dolje vidiš svaki skok savršene igre.",
		sections: [
			{
				title: "Ploča s teškim rubom",
				text: [
					"Romb uz rub ima 16 rupa, a kuglicu u bilo kojoj od njih nikad nije moguće preskočiti. Svaka kuglica s ruba mora sama skočiti unutra, i zato je ova ploča teška."
				]
			},
			{
				title: "Zašto su dvije kuglice najbolji rezultat",
				text: [
					"Oboji rupe po dijagonalama u tri boje. Na početku boje imaju 14, 14 i 12 kuglica. Sva su tri broja parna, a iz toga jedna kuglica ne može ostati."
				]
			},
			{
				title: "Savjeti za romb",
				text: [
					"Kuglice s ruba što prije uvedi prema sredini.",
					"Ne prazni sredinu prebrzo. Kuglicama na rubu treba nešto što mogu preskočiti."
				]
			}
		],
		faq: [
			{
				q: "Može li na ploči Romb ostati samo jedna kuglica?",
				a: "Ne ako je srednja rupa prazna na početku. Najbolji mogući rezultat su dvije kuglice."
			},
			{
				q: "Koliko skokova ima savršena igra na ploči Romb?",
				a: "Treba 38 skokova da od 40 kuglica ostanu dvije."
			}
		]
	},
	plus: {
		title: "Solitaire Plus: rješenje za ploču s 45 rupa",
		description: "Kako riješiti ploču Plus s 45 rupa: svih 43 skoka, od 44 kuglice do jedne u sredini. Prati ih ili sam odigraj ploču.",
		h1: "Kako riješiti solitaire na ploči Plus",
		answer: "Ploča Plus ima 45 rupa i počinje s 44 kuglice. Može ostati jedna kuglica u sredini, a za to treba 43 skoka. To je najveća od sedam ploča u Ellen na kojoj je to moguće.",
		sections: [
			{
				title: "Engleska ploča s dužim krakovima",
				text: [
					"Plus ima isti oblik kao engleska ploča, ali je svaki krak dug tri rupe umjesto dvije. To je 12 rupa i 12 skokova više.",
					"Nijemac Johann Christian Wiegleb opisao je ploču s 45 rupa 1779."
				]
			},
			{
				title: "Savjeti za plus",
				text: [
					"Dugi krakovi su problem. Kuglice na vanjskom kraju trebaju dva ili više skokova da dođu do sredine, pa kreni s njima rano.",
					"Rješavaj krak po krak i blizu sredine ostavi kuglice za krakove koje još nisi ispraznio."
				]
			}
		],
		faq: [
			{
				q: "Može li na ploči Plus ostati samo jedna kuglica?",
				a: "Da. Ako je srednja rupa prazna na početku, savršena igra završava s jednom kuglicom u sredini nakon 43 skoka."
			},
			{
				q: "Je li ploča Plus teža od engleske?",
				a: "Dulja je. Na engleskoj ploči treba 31 skok, a na ploči Plus 43, pa ima više prilika za pogrešku."
			}
		]
	},
	circle: {
		title: "Solitaire Krug: rješenje za ploču s 49 rupa",
		description: "Najbolja igra na okrugloj ploči s 49 rupa: 46 skokova i dvije kuglice na kraju. Pogledaj svaki skok ili odigraj ploču ovdje.",
		h1: "Kako riješiti solitaire na ploči Krug",
		answer: "Ploča Krug ima 49 rupa i počinje s 48 kuglica. S praznom srednjom rupom najbolji mogući rezultat su dvije kuglice nakon 46 skokova. To je najveća ploča u Ellen i najdulja savršena igra.",
		sections: [
			{
				title: "Najdulja igra",
				text: [
					"Savršena igra na ploči Krug ima 46 skokova, a na engleskoj 31. U sredini ima puno prostora, pa se početak čini laganim. Igru odlučuje posljednjih deset kuglica."
				]
			},
			{
				title: "Zašto su dvije kuglice najbolji rezultat",
				text: [
					"Oboji rupe po dijagonalama u tri boje. Na početku boje imaju 18, 18 i 12 kuglica. Sva su tri broja parna, a iz toga jedna kuglica ne može ostati."
				]
			},
			{
				title: "Savjeti za krug",
				text: [
					"Četiri rupe strše: jedna gore, jedna dolje i po jedna sa svake strane. Kuglica ondje može skočiti samo ravno prema unutra, pa je rano uvedi.",
					"Najprije obradi rub i drži kuglice zajedno. Dvije skupine daleko jedna od druge rijetko se opet susretnu."
				]
			}
		],
		faq: [
			{
				q: "Može li na ploči Krug ostati samo jedna kuglica?",
				a: "Ne ako je srednja rupa na početku prazna. Najbolji mogući rezultat su dvije kuglice."
			},
			{
				q: "Koliko skokova ima savršena igra na ploči Krug?",
				a: "Treba 46 skokova da od 48 kuglica ostanu dvije."
			}
		]
	},
	arrow: {
		title: "Solitaire Strelica: rješenje za ploču s 29 rupa",
		description: "Najbolja igra na ploči Strelica s 29 rupa: 25 skokova i tri kuglice na kraju. Pogledaj svaki skok ili odigraj ploču ovdje.",
		h1: "Kako riješiti solitaire na ploči Strelica",
		answer: "Ploča Strelica ima 29 rupa i počinje s 28 kuglica. Najbolji mogući rezultat su tri kuglice nakon 25 skokova. Pregledali smo svaki položaj koji na ploči može nastati i ni u jednom nema manje od tri kuglice.",
		sections: [
			{
				title: "Mala, ali nije laka",
				text: [
					"Strelica je druga najmanja ploča u Ellen i jedina na kojoj su tri kuglice savršena igra.",
					"Udesno strši jedna linija od četiri rupe. Kuglice ondje mogu skakati samo duž te linije, nikad gore ili dolje."
				]
			},
			{
				title: "Savjeti za ploču Strelica",
				text: [
					"Najprije se pobrini za liniju. Naša savršena igra počinje skokom iz linije u praznu rupu.",
					"Postoje samo dva moguća prva skoka: jedan zdesna i jedan slijeva.",
					"Pazi na dva šiljasta kuta s lijeve strane. Ondje kuglicu nije moguće preskočiti."
				]
			}
		],
		faq: [
			{
				q: "Može li na ploči Strelica ostati samo jedna kuglica?",
				a: "Ne. S početnom rupom koju koristi Ellen, tri su kuglice najbolji mogući rezultat."
			},
			{
				q: "Kako znamo da su tri kuglice najbolji rezultat?",
				a: "Naš je program prošao svaki položaj koji na ploči može nastati. Nijedna igra ne završava s jednom ili dvjema kuglicama."
			}
		]
	},
	impossible: {
		title: "Zašto na nekim pločama ne može ostati jedna kuglica",
		description: "Kratak dokaz s tri boje pokazuje zašto na nekim pločama za solitaire ne može ostati samo jedna kuglica. Uz najbolji rezultat za sedam ploča.",
		name: "Zašto jedna kuglica ponekad nije moguća",
		h1: "Zašto na nekim pločama nikad ne može ostati jedna kuglica",
		answer: "Na nekim pločama za solitaire ne može ostati samo jedna kuglica, koliko god dobro igrao. Oboji rupe po dijagonalama u tri boje. Ako sve tri boje na početku imaju paran broj kuglica, nikad ne možeš završiti s jednom.",
		sections: [
			{
				title: "Dokaz s tri boje",
				text: [
					"Oboji rupe po dijagonalama: crveno, zeleno, plavo, crveno, zeleno, plavo. Sada bilo koje tri rupe u istoj liniji imaju tri različite boje.",
					"Skok koristi tri rupe u istoj liniji. Dvije boje gube po jednu kuglicu, a treća dobiva jednu. Zato sa svakim skokom sva tri broja istodobno prelaze iz parnih u neparne ili obrnuto.",
					"Ako su na početku sva tri broja parna, uvijek su ili svi parni ili svi neparni. Jedna posljednja kuglica značila bi jedan, nula i nula: jedan neparan i dva parna broja. To se nikad ne može dogoditi."
				]
			},
			{
				title: "Sedam ploča",
				text: [
					"Tablica pokazuje koliko kuglica svaka boja ima na početku. Na europskoj ploči te na pločama Romb i Krug sva su tri broja parna, pa su dvije kuglice najbolje što možeš postići.",
					"Strelica je poseban slučaj. Boje ne isključuju jednu kuglicu, ali pregled svih položaja pokazuje da su tri najbolji rezultat."
				]
			}
		],
		faq: [
			{
				q: "Na kojim pločama može ostati samo jedna kuglica?",
				a: "S početnim rupama koje koristi Ellen, jedna kuglica može ostati na trokutu, engleskoj ploči i ploči Plus. Na europskoj ploči te na pločama Romb i Krug ostaju u najboljem slučaju dvije, a na ploči Strelica tri kuglice."
			},
			{
				q: "Je li važno koja je rupa prazna na početku?",
				a: "Da. Druga prazna rupa na početku mijenja broj kuglica po bojama, a to može promijeniti najbolji mogući rezultat."
			}
		],
		table: {
			colours: "Kuglice po bojama",
			best: "Najmanje kuglica koje možeš ostaviti"
		}
	},
	daily: {
		title: "Solitaire online: svaki dan nova zagonetka",
		description: "Igraj današnju zagonetku solitairea s kuglicama na drvenoj ploči, besplatno i bez računa. Nova zagonetka svaki dan na jednoj od sedam ploča.",
		name: "Dnevna zagonetka",
		h1: "Dnevni solitaire s kuglicama",
		answer: "Ovdje dobivaš novu zagonetku solitairea s kuglicama svaki dan. Datum odlučuje koju od sedam ploča dobivaš i koje su rupe prazne. Igraj odmah u pregledniku, besplatno i bez računa.",
		sections: [
			{
				title: "Kako radi dnevna zagonetka",
				text: [
					"Ploča se mijenja iz dana u dan: Trokut, Strelica, engleska, europska, Romb, Plus ili Krug. Neke kuglice već na početku nedostaju, pa svaki dan traži novi plan.",
					"Pravila su ista kao i uvijek. Preskoči kuglicu, ukloni je i ostavi ih što manje. Imaš tri pomoći."
				]
			},
			{
				title: "Gradi niz u aplikaciji",
				text: [
					"I Ellen za iPhone ima dnevnu zagonetku. Broji koliko si dana zaredom igrao i radi bez interneta."
				]
			}
		],
		faq: [
			{
				q: "Kada dolazi nova zagonetka?",
				a: "O ponoći tamo gdje si. Stranica koristi datum na tvom telefonu ili računalu."
			},
			{
				q: "Plaća li se dnevna zagonetka?",
				a: "Ne. Besplatna je ovdje i u aplikaciji, bez reklama."
			}
		]
	},
	names: {
		title: "Solitaire s kuglicama: povijest i imena u svijetu",
		description: "Senku, Solo noble, Brainvita, Resta Um: jedna igra s mnogo imena. Pročitaj odakle potječe solitaire s kuglicama i kako se zove drugdje.",
		name: "Povijest i imena",
		h1: "Povijest i mnoga imena solitairea s kuglicama",
		answer: "Solitaire s kuglicama stariji je od 300 godina. Prvi sigurni tragovi potječu iz Francuske iz 1697. Otada se proširio svijetom i gotovo u svakoj zemlji ima drugo ime.",
		sections: [
			{
				title: "Od francuskog dvora do tvog telefona",
				text: [
					"U kolovozu 1697. francuski časopis Mercure galant objavio je ploču, pravila i nekoliko zagonetki. Bakrorez iz iste godine prikazuje princezu de Soubise s tom igrom pokraj sebe.",
					"Godine 1710. matematičar Gottfried Wilhelm Leibniz pisao je o toj igri. Godine 1779. Johann Christian Wiegleb opisao je veću ploču s 45 rupa.",
					"Godine 1912. Ernest Bergholt riješio je englesku ploču u 18 poteza. Godine 1964. John Beasley dokazao je da to nitko ne može u manje poteza."
				]
			},
			{
				title: "Zatvorenik u Bastilji",
				text: [
					"Popularna priča kaže da je zatvorenik u Bastilji u Parizu smislio igru da ubije vrijeme. To je lijepa priča, ali za nju nema dokaza."
				]
			},
			{
				title: "Kako se igra zove",
				text: [
					"Većina imena govori jedno od dvoga: da se igra u samoći ili da se igra klinovima ili kuglicama u rupama. Evo nekih od njih."
				]
			}
		],
		faq: [
			{
				q: "Je li Senku isto što i solitaire s kuglicama?",
				a: "Da. Senku je uobičajen naziv na španjolskom. Pravila su ista."
			},
			{
				q: "Je li solitaire s kuglicama isto što i kartaški solitaire?",
				a: "Ne. Ime dijele zato što se obje igraju u samoći. Solitaire s kuglicama igra se klinovima ili kuglicama na ploči s rupama."
			}
		],
		table: {
			country: "Zemlja",
			name: "Ime"
		}
	}
} satisfies Guides;

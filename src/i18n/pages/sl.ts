import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Rešitev",
		solutionTitle: "Popolna igra, skok za skokom",
		howToRead: "Vrstice štejte od zgoraj, luknje pa z leve. Tapnite skok in si oglejte ploščo po njem.",
		step: "Iz vrstice {r1}, luknje {h1}, v vrstico {r2}, luknjo {h2}",
		at: "Skok {n} od {total}",
		next: "Naslednji skok",
		back: "Nazaj",
		facts: "Plošča v številkah",
		holes: "Luknje",
		marbles: "Kroglice na začetku",
		empty: "Prazna luknja na začetku",
		hole: "Vrstica {row}, luknja {hole}",
		best: "Najmanj kroglic, ki lahko ostanejo",
		jumps: "Skoki v popolni igri",
		board: "Plošča",
		questions: "Vprašanja",
		more: "Več o igri solitaire s kroglicami",
		allBoards: "Rešitve za vseh sedem plošč",
		updated: "Posodobljeno {date}",
		source: "Vir: Wikipedia",
		appLanguages: "Sama aplikacija je na voljo v angleščini, nemščini, španščini, francoščini in nizozemščini."
	},
	rules: {
		title: "Solitaire s kroglicami: pravila igre in namigi",
		description: "Pravila igre solitaire s kroglicami v treh korakih, namigi, da vam ostane manj kroglic, in lesena plošča za vajo kar tukaj.",
		name: "Kako se igra",
		h1: "Kako se igra solitaire s kroglicami",
		answer: "Solitaire s kroglicami je namizna igra za enega igralca. S kroglico skočite čez sosednjo v prazno luknjo in preskočeno kroglico vzemite s plošče. Igrajte, dokler ne more skočiti nobena več. Cilj je, da ostane čim manj kroglic.",
		sections: [
			{
				title: "Pravila",
				text: [
					"Na začetku je v vsaki luknji kroglica, le ena je prazna. Kroglica lahko skoči samo čez tisto tik ob sebi in samo, če je luknja za njo prazna.",
					"Skače se v ravni črti, nikoli okoli vogala. Na ploščah s kvadratno mrežo skačete gor, dol, levo in desno. Na trikotniku lahko skačete po vseh treh smereh plošče.",
					"Vsak skok odstrani natanko eno kroglico. Igre je konec, ko ne more skočiti nobena kroglica več."
				]
			},
			{
				title: "Namigi, da vam ostane manj kroglic",
				text: [
					"Igrajte od roba proti sredini. Osamljeno kroglico na robu je težko spraviti nazaj.",
					"Vogale izpraznite zgodaj. Kroglice v vogalu ni mogoče preskočiti, zato mora iz njega skočiti sama.",
					"Preden začnete nov del plošče, dokončajte prejšnjega, in pred vsako potezo poglejte dva skoka naprej.",
					"Gumb Razveljavi je dober učitelj. Ko obtičite, se vrnite tja, kjer ste nazadnje še imeli izbiro."
				]
			},
			{
				title: "S katero ploščo začeti",
				text: [
					"Začnite s trikotnikom. Ima 15 lukenj, popolna igra pa 13 skokov. Nato se lotite klasične angleške plošče s 33 luknjami in 31 skoki."
				]
			}
		],
		faq: [
			{
				q: "Ali se sme pri igri solitaire s kroglicami skakati diagonalno?",
				a: "Na ploščah s kvadratno mrežo, kot je angleška, ne: tam skačete gor, dol, levo ali desno. Na trikotniku lahko skačete vzdolž obeh poševnih stranic in po vrsticah."
			},
			{
				q: "Kdaj zmagate?",
				a: "Zmagate, ko ostane ena sama kroglica. Na ploščah, kjer to ni mogoče, v najboljši igri ostaneta dve ali ostanejo tri kroglice."
			}
		]
	},
	triangle: {
		title: "Trikotni solitaire: rešitev v 13 skokih",
		description: "Kako rešiti trikotni solitaire s 15 luknjami: vseh 13 skokov, najboljša začetna luknja in plošča, na kateri lahko poskusite sami.",
		h1: "Kako rešiti trikotni solitaire",
		answer: "Če je na začetku prazna zgornja luknja, lahko trikotni solitaire s 15 luknjami rešite v 13 skokih. Vsak skok odstrani eno kroglico, zato od 14 kroglic ostane ena. Sledite 13 skokom spodaj ali pa ploščo najprej preizkusite sami.",
		sections: [
			{
				title: "Kako težak je trikotnik?",
				text: [
					"Prešteli smo vse možne igre. S prazno zgornjo luknjo je različnih iger 568.630 in 29.760 se jih konča z eno kroglico. To je približno 1 od 19.",
					"V najslabšem primeru od tam obtičite z 8 kroglicami."
				]
			},
			{
				title: "Najboljša začetna luknja",
				text: [
					"Zmagati je mogoče pri vsaki začetni luknji, vendar so nekatere precej prijaznejše. Sredina stranice ponuja največ zmagovalnih iger, približno 1 od 13. Najtežje so tri luknje v središču plošče: le približno 1 od 89 iger se konča z eno kroglico."
				]
			},
			{
				title: "Namigi za trikotnik",
				text: [
					"Oba možna prva skoka sta zrcalna, zato je vseeno, katerega izberete.",
					"Kroglice spravite iz vseh treh vogalov. Tam jih ni mogoče preskočiti."
				]
			}
		],
		faq: [
			{
				q: "Ali je trikotni solitaire vedno mogoče rešiti?",
				a: "Zmagati je mogoče pri vsaki začetni luknji, ne pa iz vsakega položaja. Že en napačen skok lahko onemogoči, da bi ostala ena sama kroglica."
			},
			{
				q: "Kje konča zadnja kroglica?",
				a: "Če je na začetku prazna zgornja luknja, lahko zadnja kroglica konča le v štirih luknjah: v zgornji, na sredini spodnje vrstice ali na enem od obeh koncev vrstice 4."
			}
		],
		table: {
			start: "Prazna luknja na začetku",
			games: "Možne igre",
			wins: "Končajo se z eno kroglico",
			corner: "Vogal",
			next: "Ob vogalu",
			side: "Sredina stranice",
			centre: "Ena od treh lukenj v središču"
		}
	},
	english: {
		title: "Solitaire s kroglicami: rešitev od 32 kroglic do 1",
		description: "Rešitev angleške plošče s 33 luknjami: vseh 31 skokov od 32 kroglic do ene na sredini. Sledite jim po korakih ali igrajte sami.",
		h1: "Kako rešiti angleški solitaire s kroglicami",
		answer: "Angleška plošča ima 33 lukenj, na začetku pa 32 kroglic in prazno luknjo na sredini. Popolna igra ima 31 skokov in se konča z eno kroglico na sredini. Tukaj je vseh 31 skokov po vrsti.",
		sections: [
			{
				title: "Klasična plošča",
				text: [
					"Angleška plošča je križ, katerega kraki so široki tri luknje. Prav na to ploščo pomisli večina ljudi, ko slišijo za solitaire s kroglicami.",
					"Plošča je z vseh štirih strani videti enaka, zato so štirje možni prvi skoki v resnici en sam."
				]
			},
			{
				title: "Kje lahko konča zadnja kroglica",
				text: [
					"Če je na začetku prazna srednja luknja, lahko ena sama zadnja kroglica konča le v petih luknjah: na sredini ali v srednji luknji na zunanjem koncu enega od štirih krakov."
				]
			},
			{
				title: "Namigi za angleško ploščo",
				text: [
					"Praznite po en krak naenkrat in na sredini obdržite nekaj kroglic, ki bodo pomagale drugim.",
					"Kroglice v vogalu kraka ni mogoče nikoli preskočiti. Skočiti mora sama, zato jo premaknite, dokler še ima soseda."
				]
			}
		],
		faq: [
			{
				q: "Katera je najkrajša rešitev?",
				a: "Skokov je vedno 31. Če več zaporednih skokov z isto kroglico štejemo za eno potezo, ima najkrajša rešitev 18 potez. Ernest Bergholt jo je našel leta 1912, John Beasley pa je leta 1964 dokazal, da krajše ni."
			},
			{
				q: "Zakaj je potrebnih 31 skokov?",
				a: "Vsak skok odstrani eno kroglico. Da od 32 kroglic pridete do ene, jih morate odstraniti 31."
			}
		]
	},
	european: {
		title: "Evropski solitaire: rešitev plošče s 37 luknjami",
		description: "Najboljša igra na evropski ali francoski plošči s 37 luknjami: 34 skokov, po katerih ostaneta dve kroglici, in zakaj z eno ne gre.",
		h1: "Kako rešiti evropski solitaire s kroglicami",
		answer: "Evropska plošča, imenovana tudi francoska, ima 37 lukenj. S prazno srednjo luknjo nikoli ne morete končati z eno kroglico. Najboljši možni rezultat sta dve kroglici po 34 skokih. Tukaj so vsi, drug za drugim.",
		sections: [
			{
				title: "Štiri luknje več kot na angleški plošči",
				text: [
					"Evropska plošča je angleški križ z dodatno luknjo v vsakem od štirih notranjih vogalov. Videti je bolj okrogla in ponuja več možnosti za skoke.",
					"Te štiri luknje spremenijo tudi to, kaj je mogoče. Na angleški plošči lahko ostane ena sama kroglica. Tukaj z isto prazno luknjo na sredini to ne gre."
				]
			},
			{
				title: "Zakaj sta najboljši rezultat dve kroglici",
				text: [
					"Luknje po diagonalah pobarvajte s tremi barvami. Na začetku je na vsaki barvi 12 kroglic. Za eno samo zadnjo kroglico bi bila potrebna števila, ki jih od tam ni mogoče doseči."
				]
			},
			{
				title: "Namigi za evropsko ploščo",
				text: [
					"Ciljajte na dve kroglici, ne na eno. Tako boste vedeli, kdaj ste odigrali popolno igro.",
					"Dodatne vogalne luknje izkoristite zgodaj, dokler imajo še sosede, čez katere se da skočiti."
				]
			}
		],
		faq: [
			{
				q: "Kakšna je razlika med angleško in evropsko ploščo?",
				a: "Na angleški plošči je 33 lukenj, na evropski pa 37. Dodatne štiri luknje so v notranjih vogalih križa."
			},
			{
				q: "Ali je igra z dvema preostalima kroglicama popolna?",
				a: "Da. Če je na začetku prazna srednja luknja, na evropski plošči nihče ne more končati z manj kot dvema kroglicama."
			}
		]
	},
	diamond: {
		title: "Solitaire romb: rešitev plošče z 41 luknjami",
		description: "Najboljša igra na plošči v obliki romba z 41 luknjami: 38 skokov, po katerih ostaneta dve kroglici. Sledite vsakemu skoku ali igrajte tukaj.",
		h1: "Kako rešiti solitaire na plošči v obliki romba",
		answer: "Plošča v obliki romba ima 41 lukenj in na začetku 40 kroglic. S prazno srednjo luknjo sta najboljši možni rezultat dve kroglici po 38 skokih. Z eno kroglico ni mogoče končati. Spodaj vidite vse skoke popolne igre.",
		sections: [
			{
				title: "Plošča z zahtevnim robom",
				text: [
					"Romb ima ob robu 16 lukenj in kroglice v nobeni od njih ni mogoče nikoli preskočiti. Vsaka kroglica z roba mora sama skočiti v notranjost, in prav zato je ta plošča težka."
				]
			},
			{
				title: "Zakaj sta najboljši rezultat dve kroglici",
				text: [
					"Luknje po diagonalah pobarvajte s tremi barvami. Na začetku je na posameznih barvah 14, 14 in 12 kroglic. Vsa tri števila so soda, zato od tam z eno samo kroglico ni mogoče končati."
				]
			},
			{
				title: "Namigi za romb",
				text: [
					"Kroglice z roba čim prej spravite v notranjost.",
					"Sredine ne izpraznite prehitro. Kroglice na robu potrebujejo nekaj, čez kar lahko skočijo."
				]
			}
		],
		faq: [
			{
				q: "Ali lahko na plošči v obliki romba končate z eno kroglico?",
				a: "Ne, če je na začetku prazna srednja luknja. Najboljši možni rezultat sta dve kroglici."
			},
			{
				q: "Koliko skokov ima popolna igra na rombu?",
				a: "Od 40 kroglic do dveh je potrebnih 38 skokov."
			}
		]
	},
	plus: {
		title: "Solitaire plus: rešitev plošče s 45 luknjami",
		description: "Kako rešiti ploščo v obliki plusa s 45 luknjami: vseh 43 skokov od 44 kroglic do ene na sredini. Sledite jim ali igrajte sami.",
		h1: "Kako rešiti solitaire na plošči v obliki plusa",
		answer: "Plošča Plus ima 45 lukenj in na začetku 44 kroglic. Končate lahko z eno kroglico na sredini, za to pa je potrebnih 43 skokov. To je največja od sedmih plošč v igri Ellen, na kateri je mogoča ena sama kroglica.",
		sections: [
			{
				title: "Angleška plošča z daljšimi kraki",
				text: [
					"Plus ima enako obliko kot angleška plošča, le da je vsak krak dolg tri luknje namesto dveh. To pomeni 12 lukenj več in 12 skokov več.",
					"Nemec Johann Christian Wiegleb je leta 1779 opisal ploščo s 45 luknjami."
				]
			},
			{
				title: "Namigi za ploščo Plus",
				text: [
					"Težava so dolgi kraki. Kroglice na zunanjih koncih potrebujejo do sredine dva skoka ali več, zato se jih lotite zgodaj.",
					"Praznite po en krak naenkrat in blizu sredine pustite kroglice za krake, ki jih še niste izpraznili."
				]
			}
		],
		faq: [
			{
				q: "Ali lahko na plošči Plus končate z eno kroglico?",
				a: "Da. Če je na začetku prazna srednja luknja, se popolna igra po 43 skokih konča z eno kroglico na sredini."
			},
			{
				q: "Ali je plošča Plus težja od angleške?",
				a: "Igra je daljša. Na angleški plošči je 31 skokov, na plošči Plus pa 43, zato je več priložnosti za napako."
			}
		]
	},
	circle: {
		title: "Okrogli solitaire: rešitev plošče z 49 luknjami",
		description: "Najboljša igra na okrogli plošči z 49 luknjami: 46 skokov, po katerih ostaneta dve kroglici. Oglejte si vsak skok ali igrajte tukaj.",
		h1: "Kako rešiti solitaire na okrogli plošči",
		answer: "Okrogla plošča ima 49 lukenj in na začetku 48 kroglic. S prazno srednjo luknjo sta najboljši možni rezultat dve kroglici po 46 skokih. To je največja plošča v igri Ellen z najdaljšo popolno igro.",
		sections: [
			{
				title: "Najdaljša igra",
				text: [
					"Popolna igra na krogu ima 46 skokov, na angleški plošči pa 31. Na sredini je veliko prostora, zato se prvi del zdi lahek. O igri odloči zadnjih deset kroglic."
				]
			},
			{
				title: "Zakaj sta najboljši rezultat dve kroglici",
				text: [
					"Luknje po diagonalah pobarvajte s tremi barvami. Na začetku je na posameznih barvah 18, 18 in 12 kroglic. Vsa tri števila so soda, zato od tam z eno samo kroglico ni mogoče končati."
				]
			},
			{
				title: "Namigi za krog",
				text: [
					"Štiri luknje štrlijo ven: ena zgoraj, ena spodaj in po ena na vsaki strani. Kroglica v njej lahko skoči le naravnost v notranjost, zato jo spravite noter zgodaj.",
					"Najprej obdelajte rob in držite kroglice skupaj. Dve skupini, ki sta daleč narazen, se redko spet srečata."
				]
			}
		],
		faq: [
			{
				q: "Ali lahko na okrogli plošči končate z eno kroglico?",
				a: "Ne, če je na začetku prazna srednja luknja. Najboljši možni rezultat sta dve kroglici."
			},
			{
				q: "Koliko skokov ima popolna igra na okrogli plošči?",
				a: "Od 48 kroglic do dveh je potrebnih 46 skokov."
			}
		]
	},
	arrow: {
		title: "Solitaire puščica: rešitev plošče z 29 luknjami",
		description: "Najboljša igra na plošči v obliki puščice z 29 luknjami: 25 skokov, po katerih ostanejo tri kroglice. Oglejte si vse skoke ali igrajte tukaj.",
		h1: "Kako rešiti solitaire na plošči v obliki puščice",
		answer: "Plošča Puščica ima 29 lukenj in na začetku 28 kroglic. Najboljši možni rezultat so tri kroglice po 25 skokih. Preiskali smo vse položaje, ki jih je na plošči mogoče doseči, in v nobenem ni manj kot treh kroglic.",
		sections: [
			{
				title: "Majhna, a ne lahka",
				text: [
					"Puščica je druga najmanjša plošča v igri Ellen in edina, na kateri so tri kroglice popolna igra.",
					"Na desno štrli ena sama vrsta štirih lukenj. Kroglice v njej lahko skačejo le vzdolž vrste, nikoli gor ali dol."
				]
			},
			{
				title: "Namigi za puščico",
				text: [
					"Najprej poskrbite za to vrsto. Naša popolna igra se začne s skokom iz vrste v prazno luknjo.",
					"Možna prva skoka sta le dva: eden z desne in eden z leve.",
					"Pazite na dva ostra vogala na levi. Kroglice tam ni mogoče preskočiti."
				]
			}
		],
		faq: [
			{
				q: "Ali lahko na plošči Puščica končate z eno kroglico?",
				a: "Ne. Z začetno luknjo, kot je v igri Ellen, so najboljši možni rezultat tri kroglice."
			},
			{
				q: "Kako veste, da so najboljši rezultat tri kroglice?",
				a: "Naš reševalnik je pregledal vse položaje, ki lahko nastanejo na plošči. Nobena igra se ne konča z eno ali dvema kroglicama."
			}
		]
	},
	impossible: {
		title: "Zakaj na nekaterih ploščah ne ostane ena kroglica",
		description: "Kratek dokaz s tremi barvami pokaže, zakaj na nekaterih ploščah za solitaire ne more ostati ena sama kroglica. Z rezultati za sedem plošč.",
		name: "Zakaj ena kroglica včasih ni mogoča",
		h1: "Zakaj na nekaterih ploščah ni mogoče končati z eno kroglico",
		answer: "Na nekaterih ploščah za solitaire s kroglicami ne more ostati ena sama kroglica, pa naj igrate še tako dobro. Luknje po diagonalah pobarvajte s tremi barvami. Če je na vsaki od treh barv na začetku sodo število kroglic, z eno ne morete končati.",
		sections: [
			{
				title: "Dokaz s tremi barvami",
				text: [
					"Luknje po diagonalah pobarvajte: rdeča, zelena, modra, rdeča, zelena, modra. Vsake tri zaporedne luknje v ravni črti imajo zdaj tri različne barve.",
					"Skok zajame tri luknje v ravni črti. Na dveh barvah se število kroglic zmanjša za eno, na tretji pa poveča za eno. Z vsakim skokom se torej vsa tri števila hkrati spremenijo iz sodih v liha ali obratno.",
					"Če so na začetku vsa tri števila soda, so pozneje vedno bodisi vsa soda bodisi vsa liha. Ena zadnja kroglica bi pomenila ena, nič in nič: eno liho in dve sodi števili. To se ne more nikoli zgoditi."
				]
			},
			{
				title: "Vseh sedem plošč",
				text: [
					"Tabela kaže, koliko kroglic je na začetku na vsaki barvi. Na evropski plošči, rombu in krogu so vsa tri števila soda, zato sta najboljši možni rezultat dve kroglici.",
					"Puščica je posebnost. Barve ene kroglice ne izključujejo, pregled vseh položajev pa pokaže, da so najboljši rezultat tri kroglice."
				]
			}
		],
		faq: [
			{
				q: "Na katerih ploščah lahko ostane ena sama kroglica?",
				a: "Z začetnimi luknjami, kot so v igri Ellen, na trikotniku, angleški plošči in plošči Plus. Na evropski plošči, rombu in krogu ostaneta v najboljšem primeru dve kroglici, na puščici pa ostanejo tri."
			},
			{
				q: "Ali je pomembno, katera luknja je na začetku prazna?",
				a: "Da. Druga prazna luknja spremeni število kroglic na vsaki barvi, s tem pa se lahko spremeni tudi najboljši možni rezultat."
			}
		],
		table: {
			colours: "Kroglice na posameznih barvah",
			best: "Najmanj kroglic, ki lahko ostanejo"
		}
	},
	daily: {
		title: "Dnevni solitaire: vsak dan nova uganka",
		description: "Igrajte današnjo uganko solitaire s kroglicami na leseni plošči, brezplačno in brez računa. Vsak dan nova uganka na eni od sedmih plošč.",
		name: "Dnevna uganka",
		h1: "Dnevni solitaire s kroglicami",
		answer: "Tukaj vas vsak dan čaka nova uganka solitaire s kroglicami. Datum določi, katero od sedmih plošč dobite in katere luknje so prazne. Igrajte kar v brskalniku, brezplačno in brez računa.",
		sections: [
			{
				title: "Kako deluje dnevna uganka",
				text: [
					"Plošča se iz dneva v dan spreminja: trikotnik, puščica, angleška, evropska, romb, plus ali krog. Nekaj kroglic na začetku že manjka, zato vsak dan potrebujete nov načrt.",
					"Pravila so enaka kot vedno. Skočite čez kroglico, odstranite jo in poskrbite, da jih ostane čim manj. Na voljo imate tri namige."
				]
			},
			{
				title: "Nizajte dneve v aplikaciji",
				text: [
					"Tudi Ellen za iPhone ima dnevno uganko. Šteje, koliko dni zapored ste igrali, in deluje brez interneta."
				]
			}
		],
		faq: [
			{
				q: "Kdaj se pojavi nova uganka?",
				a: "Ob polnoči po vašem času. Stran uporablja datum v vašem telefonu ali računalniku."
			},
			{
				q: "Ali je dnevna uganka plačljiva?",
				a: "Ne. Tukaj in v aplikaciji je brezplačna in brez oglasov."
			}
		]
	},
	names: {
		title: "Solitaire s kroglicami: zgodovina in imena po svetu",
		description: "Senku, Solo noble, Brainvita, Resta Um: ena igra, veliko imen. Preberite, od kod izvira solitaire s kroglicami in kako se imenuje drugod.",
		name: "Zgodovina in imena",
		h1: "Zgodovina in številna imena igre solitaire s kroglicami",
		answer: "Solitaire s kroglicami je star več kot 300 let. Prvi zanesljivi sledovi so iz Francije iz leta 1697. Od takrat se je igra razširila po svetu in skoraj v vsaki deželi ima drugačno ime.",
		sections: [
			{
				title: "Od francoskega dvora do vašega telefona",
				text: [
					"Avgusta 1697 je francoska revija Mercure galant objavila ploščo, pravila in nekaj ugank. Gravura iz istega leta prikazuje princeso Soubise z igro ob sebi.",
					"Leta 1710 je o igri pisal matematik Gottfried Wilhelm Leibniz. Leta 1779 je Johann Christian Wiegleb opisal večjo ploščo s 45 luknjami.",
					"Leta 1912 je Ernest Bergholt angleško ploščo rešil v 18 potezah. Leta 1964 je John Beasley dokazal, da v manj potezah ne gre."
				]
			},
			{
				title: "Jetnik v Bastilji",
				text: [
					"Priljubljena zgodba pravi, da si je igro za krajšanje časa izmislil jetnik v pariški Bastilji. Zgodba je lepa, vendar zanjo ni nobenega dokaza."
				]
			},
			{
				title: "Kako se igri reče",
				text: [
					"Večina imen pove eno od dveh stvari: da igrate sami ali da igrate s klini ali kroglicami v luknjah. Tukaj je nekaj primerov."
				]
			}
		],
		faq: [
			{
				q: "Ali je Senku isto kot solitaire s kroglicami?",
				a: "Da. Senku je običajno ime v španščini. Pravila so enaka."
			},
			{
				q: "Ali je solitaire s kroglicami isto kot solitaire s kartami?",
				a: "Ne. Skupno ime imata zato, ker ju igrate sami. Solitaire s kroglicami se igra s klini ali kroglicami na plošči z luknjami."
			}
		],
		table: {
			country: "Država",
			name: "Ime"
		}
	}
} satisfies Guides;

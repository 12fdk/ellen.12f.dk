import type { Text } from './index.ts';

export default {
	lang: "sl",
	name: "Slovenščina",
	locale: "sl-SI",
	meta: {
		title: "Ellen: solitaire s kroglicami za iPhone, igrajte tukaj",
		description: "Igrajte solitaire s kroglicami na leseni trikotni plošči kar tukaj. Ellen za iPhone ima sedem plošč in vsak dan novo uganko. Brezplačno, brez oglasov.",
		imageAlt: "Orehova plošča za solitaire z eno samo javorjevo kroglico na sredini"
	},
	nav: {
		rules: "Kako se igra",
		boards: "Plošče",
		daily: "Današnja plošča",
		get: "Prenesi igro",
		skip: "Skoči na ploščo",
		language: "Jezik"
	},
	badge: "Prenesite Ellen iz trgovine App Store",
	hero: {
		title: "Naj ostane ena sama kroglica",
		text: "Ellen je solitaire s kroglicami na sedmih lesenih ploščah. Eno preizkusite tukaj, nato pa si prenesite brezplačno igro za iPhone."
	},
	shapes: {
		triangle: "Trikotnik",
		arrow: "Puščica",
		english: "Angleška",
		european: "Evropska",
		diamond: "Romb",
		plus: "Plus",
		circle: "Krog"
	},
	play: {
		label: "Plošča: {shape}, pripravljena za igro",
		start: "Tapnite kroglico in nato prazno luknjo.",
		leftOne: "Preostala je 1 kroglica",
		left: "Preostale kroglice: {n}",
		undo: "Razveljavi",
		hint: "Namig",
		hintsLeft: "Preostali namigi: {n}",
		restart: "Nova igra",
		sound: "Zvok",
		marble: "Vrstica {row}, luknja {hole}: kroglica",
		empty: "Vrstica {row}, luknja {hole}: prazna",
		target: "Vrstica {row}, luknja {hole}: prazna, sem lahko skočite",
		stuck: "Ta kroglica nima kam skočiti.",
		blocked: "Tja zdaj ne more skočiti nobena kroglica.",
		perfect: "Popolno. Na tej plošči se bolje ne da.",
		close: "Za las. Najboljši možni rezultat tukaj je {best}.",
		over: "Skokov ni več. Najboljši možni rezultat tukaj je {best}.",
		again: "Igraj znova",
		get: "Prenesi brezplačno igro"
	},
	rules: {
		title: "Kako se igra solitaire s kroglicami",
		steps: [
			{
				title: "Skočite",
				text: "S kroglico skočite čez sosednjo v prazno luknjo."
			},
			{
				title: "Odstranite",
				text: "Kroglico, ki ste jo preskočili, vzemite s plošče."
			},
			{
				title: "Ponavljajte",
				text: "Igrajte, dokler ne more skočiti nobena kroglica več. Manj ko jih ostane, bolje ste igrali."
			}
		]
	},
	boards: {
		title: "Sedem plošč, ki čakajo na vas",
		text: "Na nekaterih ploščah ni mogoče končati z eno samo kroglico. Preiskali smo jih z računalniškim reševalnikom, zato veste, kaj na vsaki pomeni popolna igra.",
		holes: "Število lukenj: {n}",
		bestOne: "Najboljši možni rezultat: 1 kroglica",
		best: "Najboljši možni rezultat: {best}",
		play: "Igraj: {shape}"
	},
	solve: {
		title: "Od 32 kroglic do ene same",
		text: "To je popolna igra na angleški plošči. Z drsenjem po strani si oglejte vseh njenih 31 skokov, naprej ali nazaj.",
		still: "Popolna igra na angleški plošči ima 31 skokov in se konča z eno kroglico na sredini.",
		unit: "na plošči",
		unitOne: "na plošči"
	},
	daily: {
		title: "Današnja plošča",
		text: "{date}: plošča »{shape}«, število kroglic: {n}. V aplikaciji je danes ista uganka.",
		board: "{date}: plošča »{shape}«, število kroglic: {n}.",
		wait: "Vsak dan nova uganka, ista tukaj in v aplikaciji.",
		streak: "Igrajte jo v aplikaciji in nizajte dneve.",
		play: "Igraj današnjo ploščo"
	},
	app: {
		title: "Kaj še ponuja aplikacija",
		items: [
			{
				title: "Niz, ki ga ne želite prekiniti",
				text: "Vsak dan ena nova uganka in štetje dni, ko ste igrali zapored.",
				alt: "Zaslon dnevnega izziva s številom kroglic, nizom dni in gumbom za igro"
			},
			{
				title: "Dokaz, da napredujete",
				text: "Grafi iz igre v igro kažejo, koliko kroglic vam ostane.",
				alt: "Zaslon s statistiko: najboljši rezultat, graf napredka in skupne številke"
			},
			{
				title: "Plošča, ki jo začutite",
				text: "Vsak skok začutite kot rahel dotik in ga tudi slišite.",
				alt: "Zaslon po popolni igri z eno preostalo kroglico"
			}
		],
		free: "Brezplačno. Brez oglasov. Brez nakupov v aplikaciji. Deluje brez povezave.",
		needs: "Za iPhone s sistemom iOS 17 ali novejšim."
	},
	names: {
		title: "Morda igro poznate pod drugim imenom",
		list: [
			"Solitaire s kroglicami",
			"Solitaire",
			"Solitaire s klini",
			"Peg solitaire",
			"Senku",
			"Brainvita",
			"Solo noble"
		],
		text: "Igra je stara več kot 300 let. Francoska revija Mercure galant je avgusta 1697 objavila ploščo, pravila in nekaj ugank.",
		source: "Vir: Wikipedia"
	},
	faq: {
		title: "Vprašanja o igri solitaire s kroglicami",
		items: [
			{
				q: "Kaj je solitaire s kroglicami?",
				a: "To je namizna igra za enega igralca. S kroglicami ali klini skačete drug čez drugega in preskočene odstranjujete. Cilj je, da jih ostane čim manj, najbolje ena sama."
			},
			{
				q: "Ali je na vsaki plošči mogoče končati z eno kroglico?",
				a: "Ne. Z začetnimi luknjami, kot so v igri Ellen, je to mogoče na angleški plošči ter na ploščah Trikotnik in Plus. Na evropski plošči, rombu in krogu sta najboljši možni rezultat dve kroglici, na puščici pa tri."
			},
			{
				q: "Koliko skokov ima popolna igra?",
				a: "Na angleški plošči je od 32 kroglic do ene potrebnih 31 skokov. Na trikotniku s 15 luknjami jih je 13. Vsak skok odstrani eno kroglico."
			},
			{
				q: "Kako zmagam pri trikotnem solitairu?",
				a: "Začnite s prazno zgornjo luknjo in naredite 13 skokov, ne da bi obtičali. Na tej strani si lahko pomagate z namigi: na trikotniku preverijo vse možne igre, zato vam pokažejo skok, s katerim najboljši rezultat ostane dosegljiv."
			},
			{
				q: "Ali je Ellen brezplačna?",
				a: "Da. Ellen lahko brezplačno prenesete, nima oglasov in nima nakupov v aplikaciji."
			},
			{
				q: "Ali Ellen deluje brez interneta?",
				a: "Da. Vseh sedem plošč in dnevna uganka delujejo brez povezave."
			}
		]
	},
	end: {
		title: "Zdaj poskusite z 32 kroglicami",
		text: "V aplikaciji vas čaka angleška plošča, poleg nje še šest drugih in vsak dan nova uganka."
	},
	footer: {
		made: "Narejeno na Danskem, izdelal 12F",
		site: "O 12F in podpora"
	}
} satisfies Text;

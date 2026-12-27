import type { Text } from './index.ts';

export default {
	lang: "ro",
	name: "Română",
	locale: "ro-RO",
	meta: {
		title: "Ellen: solitaire cu bile pentru iPhone, joacă și aici",
		description: "Joacă solitaire cu bile pe o tablă de lemn chiar aici. Ellen pentru iPhone are șapte table și un puzzle nou în fiecare zi. Gratuit, fără reclame, offline.",
		imageAlt: "O tablă de solitaire din lemn de nuc, cu o singură bilă de arțar la mijloc"
	},
	nav: {
		rules: "Cum se joacă",
		boards: "Table de joc",
		daily: "Tabla de azi",
		get: "Descarcă",
		skip: "Sari la tablă",
		language: "Limbă"
	},
	badge: "Descarcă Ellen din App Store",
	hero: {
		title: "Lasă o singură bilă",
		text: "Ellen este solitaire cu bile pe șapte table de lemn. Încearcă una aici, apoi descarcă jocul gratuit pentru iPhone."
	},
	shapes: {
		triangle: "Triunghi",
		arrow: "Săgeată",
		english: "Englezească",
		european: "Europeană",
		diamond: "Romb",
		plus: "Plus",
		circle: "Cerc"
	},
	play: {
		label: "Tabla {shape}, pregătită de jucat",
		start: "Atinge o bilă, apoi o gaură goală.",
		leftOne: "1 bilă rămasă",
		left: "Bile rămase: {n}",
		undo: "Anulează",
		hint: "Indiciu",
		hintsLeft: "Indicii rămase: {n}",
		restart: "Joc nou",
		sound: "Sunet",
		marble: "Rândul {row}, gaura {hole}: bilă",
		empty: "Rândul {row}, gaura {hole}: goală",
		target: "Rândul {row}, gaura {hole}: goală, poți sări aici",
		stuck: "Bila aceasta nu are unde să sară.",
		blocked: "Nicio bilă nu poate sări acolo acum.",
		perfect: "Perfect. Nimeni nu poate face mai bine pe această tablă.",
		close: "Aproape. Cel mai bun rezultat posibil aici este {best}.",
		over: "Nu mai sunt sărituri. Cel mai bun rezultat posibil aici este {best}.",
		again: "Joacă din nou",
		get: "Descarcă jocul gratuit"
	},
	rules: {
		title: "Cum se joacă solitaire cu bile",
		steps: [
			{
				title: "Sari",
				text: "Treci cu o bilă peste bila de lângă ea, într-o gaură goală."
			},
			{
				title: "Scoate",
				text: "Scoate bila peste care ai sărit."
			},
			{
				title: "Repită",
				text: "Continuă până când nicio bilă nu mai poate sări. Cu cât rămân mai puține bile, cu atât ai jucat mai bine."
			}
		]
	},
	boards: {
		title: "Șapte table de învins",
		text: "Pe unele table nu poți rămâne niciodată cu o singură bilă. Le-am analizat cu un program, ca să știi cum arată un joc perfect.",
		holes: "Găuri: {n}",
		bestOne: "Cel mai bun rezultat: 1 bilă",
		best: "Minimum de bile rămase: {best}",
		play: "Joacă: {shape}"
	},
	solve: {
		title: "De la 32 de bile la una",
		text: "Acesta este un joc perfect pe tabla englezească. Derulează ca să parcurgi cele 31 de sărituri, înainte sau înapoi.",
		still: "Un joc perfect pe tabla englezească are 31 de sărituri și se termină cu o bilă la mijloc.",
		unit: "în joc",
		unitOne: "în joc"
	},
	daily: {
		title: "Tabla de azi",
		text: "{date}: tabla {shape}, bile: {n}. Aplicația are astăzi același puzzle.",
		board: "{date}: tabla {shape}, bile: {n}.",
		wait: "Un puzzle nou în fiecare zi, același aici și în aplicație.",
		streak: "Joacă în aplicație și adună o serie de zile.",
		play: "Joacă tabla de azi"
	},
	app: {
		title: "Ce aduce în plus aplicația",
		items: [
			{
				title: "O serie pe care s-o păstrezi",
				text: "Un puzzle nou pe zi și numărul de zile la rând în care ai jucat.",
				alt: "Ecranul provocării zilnice, cu numărul de bile, seria și butonul de joc"
			},
			{
				title: "Dovada că progresezi",
				text: "Graficele arată câte bile îți rămân, joc după joc.",
				alt: "Ecranul de statistici, cu cel mai bun rezultat, un grafic al progresului și totaluri"
			},
			{
				title: "O tablă pe care o simți",
				text: "Fiecare săritură se simte ca o atingere ușoară și se și aude.",
				alt: "Ecranul după un joc perfect, cu o singură bilă rămasă"
			}
		],
		free: "Gratuit. Fără reclame. Fără achiziții în aplicație. Funcționează offline.",
		needs: "Pentru iPhone cu iOS 17 sau mai nou."
	},
	names: {
		title: "Poate îl știi sub alt nume",
		list: [
			"Solitaire cu bile",
			"Peg solitaire",
			"Marble solitaire",
			"Senku",
			"Brainvita",
			"Solo noble",
			"Steckhalma"
		],
		text: "Jocul are peste 300 de ani. Revista franceză Mercure galant a publicat tabla, regulile și câteva puzzle-uri în august 1697.",
		source: "Sursă: Wikipedia"
	},
	faq: {
		title: "Întrebări despre solitaire cu bile",
		items: [
			{
				q: "Ce este solitaire cu bile?",
				a: "Solitaire cu bile este un joc de tablă pentru un singur jucător. Sari cu bile sau cu pioni unii peste alții și îi scoți pe cei peste care ai sărit. Scopul este să rămână cât mai puțini, ideal unul singur."
			},
			{
				q: "Se poate rămâne cu o singură bilă pe orice tablă?",
				a: "Nu. Cu găurile de start folosite în Ellen, pe tablele englezească, Triunghi și Plus poți rămâne cu o singură bilă. Cel mai bun rezultat posibil este de două bile pe tablele europeană, Romb și Cerc și de trei pe Săgeată."
			},
			{
				q: "Câte sărituri are un joc perfect?",
				a: "Pe tabla englezească ai nevoie de 31 de sărituri ca să ajungi de la 32 de bile la una. Pe triunghiul cu 15 găuri sunt 13. Fiecare săritură elimină o bilă."
			},
			{
				q: "Cum câștig la jocul triunghi cu bile?",
				a: "Începe cu gaura de sus goală și fă 13 sărituri fără să te blochezi. Pe această pagină poți cere indicii: pe triunghi, ele iau în calcul toate jocurile posibile, așa că îți arată o săritură după care cel mai bun rezultat rămâne posibil."
			},
			{
				q: "Este Ellen gratuit?",
				a: "Da. Ellen se descarcă gratuit, nu afișează reclame și nu are achiziții în aplicație."
			},
			{
				q: "Ellen funcționează fără internet?",
				a: "Da. Toate cele șapte table și puzzle-ul zilnic funcționează offline."
			}
		]
	},
	end: {
		title: "Acum încearcă cu 32",
		text: "Tabla englezească te așteaptă în aplicație, alături de alte șase și de un puzzle nou în fiecare zi."
	},
	footer: {
		made: "Creat în Danemarca de 12F",
		site: "Despre 12F și asistență"
	}
} satisfies Text;

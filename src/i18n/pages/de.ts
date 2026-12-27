import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Lösung",
		solutionTitle: "Ein perfektes Spiel, Sprung für Sprung",
		howToRead: "Zähle die Reihen von oben und die Löcher von links. Tippe einen Sprung an, um das Brett danach zu sehen.",
		step: "Von Reihe {r1}, Loch {h1} nach Reihe {r2}, Loch {h2}",
		at: "Sprung {n} von {total}",
		next: "Nächster Sprung",
		back: "Zurück",
		facts: "Das Brett in Zahlen",
		holes: "Löcher",
		marbles: "Kugeln zu Beginn",
		empty: "Leeres Loch zu Beginn",
		hole: "Reihe {row}, Loch {hole}",
		best: "Wenigste Kugeln, die übrig bleiben können",
		jumps: "Sprünge in einem perfekten Spiel",
		board: "Brett",
		questions: "Fragen",
		more: "Mehr über Solitär Steckspiel",
		allBoards: "Lösungen für alle sieben Bretter",
		updated: "Aktualisiert am {date}",
		source: "Quelle: Wikipedia",
		appLanguages: "Die App gibt es auf Englisch, Deutsch, Spanisch, Französisch und Niederländisch."
	},
	rules: {
		title: "So spielst du Solitär Steckspiel: Regeln und Tipps",
		description: "Die Regeln von Solitär Steckspiel in drei Schritten, Tipps, damit weniger Kugeln übrig bleiben, und ein Holzbrett, auf dem du gleich hier üben kannst.",
		name: "Spielregeln",
		h1: "So spielst du Solitär Steckspiel",
		answer: "Solitär Steckspiel ist ein Brettspiel für eine Person. Springe mit einer Kugel über die Kugel daneben in ein leeres Loch und nimm die übersprungene Kugel weg. Mach weiter, bis keine Kugel mehr springen kann. Ziel ist es, so wenige Kugeln wie möglich übrig zu lassen.",
		sections: [
			{
				title: "Die Regeln",
				text: [
					"In jedem Loch außer einem liegt eine Kugel. Eine Kugel kann nur über eine direkt benachbarte Kugel springen, und nur dann, wenn das Loch dahinter leer ist.",
					"Du springst immer in gerader Linie, nie um die Ecke. Auf Brettern mit quadratischem Raster springst du nach oben, unten, links und rechts. Auf dem Dreieck kannst du in alle drei Richtungen des Bretts springen.",
					"Jeder Sprung entfernt genau eine Kugel. Das Spiel ist vorbei, wenn keine Kugel mehr springen kann."
				]
			},
			{
				title: "Tipps, damit weniger Kugeln übrig bleiben",
				text: [
					"Arbeite dich vom Rand zur Mitte vor. Eine einzelne Kugel am Rand lässt sich nur schwer zurückholen.",
					"Räume die Ecken früh. Über eine Kugel in einer Ecke kann keine andere springen, sie muss also selbst herausspringen.",
					"Räume erst einen Teil des Bretts ab, bevor du den nächsten anfängst, und denke zwei Sprünge voraus, bevor du ziehst.",
					"„Zurück“ ist ein guter Lehrer. Wenn du feststeckst, geh zur letzten Stelle zurück, an der du eine Wahl hattest."
				]
			},
			{
				title: "Mit welchem Brett du anfangen solltest",
				text: [
					"Fang mit dem Dreieck an. Es hat 15 Löcher, und ein perfektes Spiel braucht 13 Sprünge. Probiere danach das englische Brett, den Klassiker, mit 33 Löchern und 31 Sprüngen."
				]
			}
		],
		faq: [
			{
				q: "Kann man beim Solitär Steckspiel diagonal springen?",
				a: "Nicht auf Brettern mit quadratischem Raster wie dem englischen, dort springst du nach oben, unten, links oder rechts. Auf dem Dreieck kannst du entlang der beiden schrägen Seiten und entlang der Reihen springen."
			},
			{
				q: "Wann hast du gewonnen?",
				a: "Du hast gewonnen, wenn eine einzige Kugel übrig ist. Auf Brettern, auf denen das unmöglich ist, lässt das beste Spiel zwei oder drei Kugeln übrig."
			}
		]
	},
	triangle: {
		title: "Dreieck-Steckspiel: Lösung in 13 Sprüngen",
		description: "So gewinnst du das Dreieck-Steckspiel mit 15 Löchern: alle 13 Sprünge, das beste Startloch und ein Brett, auf dem du es selbst versuchen kannst.",
		h1: "So löst du das Dreieck-Steckspiel",
		answer: "Ist das obere Loch leer, kannst du das Dreieck-Steckspiel mit 15 Löchern in 13 Sprüngen gewinnen. Jeder Sprung entfernt eine Kugel, so wird aus 14 Kugeln eine. Folge den 13 Sprüngen unten oder spiele das Brett zuerst selbst.",
		sections: [
			{
				title: "Wie schwer ist das Dreieck?",
				text: [
					"Wir haben jede mögliche Partie durchgezählt. Mit leerem Loch oben gibt es 568.630 verschiedene Partien, und 29.760 davon enden mit einer Kugel. Das ist etwa 1 von 19.",
					"Das Schlechteste, was dir von dort aus passieren kann: Du bleibst mit 8 Kugeln stecken."
				]
			},
			{
				title: "Das beste Startloch",
				text: [
					"Du kannst von jedem Startloch aus gewinnen, aber manche machen es dir viel leichter. Die Mitte einer Seite bringt die meisten Gewinnpartien, etwa 1 von 13. Am schwersten sind die drei Löcher in der Mitte des Bretts: Dort endet nur etwa 1 von 89 Partien mit einer Kugel."
				]
			},
			{
				title: "Tipps fürs Dreieck",
				text: [
					"Die beiden möglichen ersten Sprünge sind spiegelbildlich, es ist also egal, welchen du wählst.",
					"Hol die Kugeln aus den drei Ecken heraus. Dort können sie nicht übersprungen werden."
				]
			}
		],
		faq: [
			{
				q: "Kann man das Dreieck-Steckspiel immer gewinnen?",
				a: "Du kannst von jedem Startloch aus gewinnen, aber nicht aus jeder Stellung. Schon ein falscher Sprung kann es unmöglich machen, mit einer einzigen Kugel zu enden."
			},
			{
				q: "Wo landet die letzte Kugel?",
				a: "Ist zu Beginn das obere Loch leer, kann die letzte Kugel nur in vier Löchern landen: im oberen Loch, in der Mitte der unteren Reihe oder an einem der beiden Enden von Reihe 4."
			}
		],
		table: {
			start: "Leeres Loch zu Beginn",
			games: "Mögliche Partien",
			wins: "Mit einer Kugel am Ende",
			corner: "Eine Ecke",
			next: "Neben einer Ecke",
			side: "Die Mitte einer Seite",
			centre: "Eines der drei mittleren Löcher"
		}
	},
	english: {
		title: "Englisches Solitär lösen: von 32 Kugeln auf 1",
		description: "Die Lösung für englisches Solitär mit 33 Löchern: alle 31 Sprünge, von 32 Kugeln auf eine in der Mitte. Sieh sie Schritt für Schritt oder spiel selbst.",
		h1: "So löst du das englische Solitär Steckspiel",
		answer: "Das englische Solitär Steckspiel hat 33 Löcher und beginnt mit 32 Kugeln und einem leeren Loch in der Mitte. Ein perfektes Spiel braucht 31 Sprünge und endet mit einer Kugel in der Mitte. Hier sind alle 31 Sprünge der Reihe nach.",
		sections: [
			{
				title: "Das klassische Brett",
				text: [
					"Das englische Brett ist ein Kreuz, dessen Arme jeweils drei Löcher breit sind. An dieses Brett denken die meisten, wenn sie Solitär Steckspiel hören.",
					"Das Brett sieht von allen vier Seiten gleich aus, die vier möglichen ersten Sprünge sind also in Wahrheit ein und derselbe."
				]
			},
			{
				title: "Wo die letzte Kugel landen kann",
				text: [
					"Ist das mittlere Loch zu Beginn leer, kann eine einzelne letzte Kugel nur in fünf Löchern landen: in der Mitte oder im mittleren Loch am äußeren Ende eines der vier Arme."
				]
			},
			{
				title: "Tipps für das englische Brett",
				text: [
					"Räume einen Arm nach dem anderen ab und lass ein paar Kugeln in der Mitte, die den anderen heraushelfen.",
					"Eine Kugel in der Ecke eines Arms kann nie übersprungen werden. Sie muss selbst herausspringen, also bewege sie, solange sie noch eine Nachbarkugel hat."
				]
			}
		],
		faq: [
			{
				q: "Was ist die kürzeste Lösung?",
				a: "Es sind immer 31 Sprünge. Zählt man mehrere aufeinanderfolgende Sprünge derselben Kugel als einen Zug, hat die kürzeste Lösung 18 Züge. Ernest Bergholt fand sie 1912, und John Beasley bewies 1964, dass es keine kürzere gibt."
			},
			{
				q: "Warum braucht man 31 Sprünge?",
				a: "Jeder Sprung entfernt eine Kugel. Um von 32 Kugeln auf eine zu kommen, musst du 31 entfernen."
			}
		]
	},
	european: {
		title: "Europäisches Solitär: Lösung, 37 Löcher",
		description: "Das beste Spiel auf dem europäischen oder französischen Solitärbrett mit 37 Löchern: 34 Sprünge bis auf zwei Kugeln, und warum eine unmöglich ist.",
		h1: "So löst du das europäische Solitär Steckspiel",
		answer: "Das europäische Brett, auch französisches Brett genannt, hat 37 Löcher. Ist das mittlere Loch leer, kannst du nie mit nur einer Kugel enden. Das beste Ergebnis sind zwei Kugeln, und dafür braucht es 34 Sprünge. Hier sind sie, einer nach dem anderen.",
		sections: [
			{
				title: "Vier Löcher mehr als beim englischen Brett",
				text: [
					"Das europäische Brett ist das englische Kreuz mit einem zusätzlichen Loch in jeder der vier inneren Ecken. Es wirkt runder und bietet mehr Möglichkeiten zu springen.",
					"Diese vier Löcher ändern auch, was möglich ist. Auf dem englischen Brett kann am Ende eine Kugel übrig bleiben. Hier geht das mit demselben leeren Loch in der Mitte nicht."
				]
			},
			{
				title: "Warum zwei Kugeln das beste Ergebnis sind",
				text: [
					"Färbe die Löcher entlang der Diagonalen in drei Farben. Zu Beginn liegen auf jeder Farbe 12 Kugeln. Für eine einzelne letzte Kugel bräuchte es Zahlen, die von diesem Start aus nie entstehen."
				]
			},
			{
				title: "Tipps für das europäische Brett",
				text: [
					"Nimm dir zwei Kugeln zum Ziel, nicht eine. Dann weißt du, wann dir ein perfektes Spiel gelungen ist.",
					"Nutze die zusätzlichen Ecklöcher früh, solange daneben noch Kugeln zum Überspringen liegen."
				]
			}
		],
		faq: [
			{
				q: "Was unterscheidet das englische vom europäischen Brett?",
				a: "Das englische Brett hat 33 Löcher, das europäische 37. Die vier zusätzlichen Löcher sitzen in den inneren Ecken des Kreuzes."
			},
			{
				q: "Sind zwei Kugeln ein perfektes Spiel?",
				a: "Ja. Ist das mittlere Loch zu Beginn leer, kann auf dem europäischen Brett niemand weniger als zwei Kugeln übrig lassen."
			}
		]
	},
	diamond: {
		title: "Solitär Steckspiel Raute: Lösung, 41 Löcher",
		description: "Das beste Spiel auf dem rautenförmigen Solitärbrett mit 41 Löchern: 38 Sprünge bis auf zwei Kugeln. Folge jedem Sprung oder spiel das Brett hier.",
		h1: "So löst du das Solitär Steckspiel als Raute",
		answer: "Das Rautenbrett hat 41 Löcher und beginnt mit 40 Kugeln. Ist das mittlere Loch leer, sind zwei Kugeln nach 38 Sprüngen das bestmögliche Ergebnis. Eine Kugel ist unmöglich. Unten siehst du jeden Sprung eines perfekten Spiels.",
		sections: [
			{
				title: "Ein Brett mit schwierigem Rand",
				text: [
					"Die Raute hat 16 Löcher am Rand, und eine Kugel, die in einem davon liegt, kann nie übersprungen werden. Jede Randkugel muss selbst nach innen springen, und genau das macht dieses Brett so schwer."
				]
			},
			{
				title: "Warum zwei Kugeln das beste Ergebnis sind",
				text: [
					"Färbe die Löcher entlang der Diagonalen in drei Farben. Zu Beginn liegen auf den Farben 14, 14 und 12 Kugeln. Alle drei Zahlen sind gerade, und von dort aus ist eine einzelne Kugel unmöglich."
				]
			},
			{
				title: "Tipps für die Raute",
				text: [
					"Hol die Kugeln vom Rand so früh wie möglich nach innen.",
					"Räume die Mitte nicht zu schnell leer. Die Kugeln am Rand brauchen etwas, worüber sie springen können."
				]
			}
		],
		faq: [
			{
				q: "Kann auf dem Rautenbrett eine einzige Kugel übrig bleiben?",
				a: "Nicht, wenn das mittlere Loch zu Beginn leer ist. Das beste Ergebnis sind zwei Kugeln."
			},
			{
				q: "Wie viele Sprünge braucht ein perfektes Spiel auf der Raute?",
				a: "Es sind 38 Sprünge, um von 40 Kugeln auf zwei zu kommen."
			}
		]
	},
	plus: {
		title: "Solitär Steckspiel Plus: Lösung, 45 Löcher",
		description: "So löst du das plusförmige Solitärbrett mit 45 Löchern: alle 43 Sprünge von 44 Kugeln auf eine in der Mitte. Folge ihnen oder spiel selbst.",
		h1: "So löst du das Solitär Steckspiel als Plus",
		answer: "Das Plus-Brett hat 45 Löcher und beginnt mit 44 Kugeln. Du kannst mit einer Kugel in der Mitte enden, und dafür braucht es 43 Sprünge. Es ist das größte der sieben Bretter in Ellen, auf dem eine einzige Kugel möglich ist.",
		sections: [
			{
				title: "Das englische Brett mit längeren Armen",
				text: [
					"Das Plus hat dieselbe Form wie das englische Brett, aber jeder Arm ist drei Löcher lang statt zwei. Das macht 12 Löcher und 12 Sprünge mehr.",
					"Der Deutsche Johann Christian Wiegleb beschrieb 1779 ein Brett mit 45 Löchern."
				]
			},
			{
				title: "Tipps für das Plus",
				text: [
					"Die langen Arme sind das Problem. Kugeln am äußeren Ende brauchen zwei oder mehr Sprünge bis zur Mitte, also fang früh mit ihnen an.",
					"Nimm dir einen Arm nach dem anderen vor und lass nahe der Mitte Kugeln für die Arme liegen, die du noch nicht geräumt hast."
				]
			}
		],
		faq: [
			{
				q: "Kann auf dem Plus-Brett eine einzige Kugel übrig bleiben?",
				a: "Ja. Ist das mittlere Loch zu Beginn leer, endet ein perfektes Spiel nach 43 Sprüngen mit einer Kugel in der Mitte."
			},
			{
				q: "Ist das Plus schwerer als das englische Brett?",
				a: "Es ist länger. Das englische Brett braucht 31 Sprünge und das Plus 43, daher gibt es mehr Stellen, an denen man einen Fehler machen kann."
			}
		]
	},
	circle: {
		title: "Rundes Solitär Steckspiel: Lösung, 49 Löcher",
		description: "Das beste Spiel auf dem runden Solitärbrett mit 49 Löchern: 46 Sprünge bis auf zwei Kugeln. Sieh dir jeden Sprung an oder spiel das Brett hier.",
		h1: "So löst du das runde Solitär Steckspiel",
		answer: "Das runde Brett hat 49 Löcher und beginnt mit 48 Kugeln. Ist das mittlere Loch leer, sind zwei Kugeln nach 46 Sprüngen das bestmögliche Ergebnis. Es ist das größte Brett in Ellen mit dem längsten perfekten Spiel.",
		sections: [
			{
				title: "Das längste Spiel",
				text: [
					"Ein perfektes Spiel auf dem Kreis braucht 46 Sprünge, auf dem englischen Brett sind es 31. In der Mitte ist viel Platz, deshalb fühlt sich der erste Teil leicht an. Die letzten zehn Kugeln entscheiden das Spiel."
				]
			},
			{
				title: "Warum zwei Kugeln das beste Ergebnis sind",
				text: [
					"Färbe die Löcher entlang der Diagonalen in drei Farben. Zu Beginn liegen auf den Farben 18, 18 und 12 Kugeln. Alle drei Zahlen sind gerade, und von dort aus ist eine einzelne Kugel unmöglich."
				]
			},
			{
				title: "Tipps für den Kreis",
				text: [
					"Vier Löcher stehen vor: eins oben, eins unten und je eins an den Seiten. Eine Kugel dort kann nur gerade nach innen springen, also hol sie früh herein.",
					"Arbeite zuerst am Rand entlang und halte die Kugeln zusammen. Zwei Gruppen, die weit voneinander entfernt sind, finden selten wieder zueinander."
				]
			}
		],
		faq: [
			{
				q: "Kann auf dem runden Brett eine einzige Kugel übrig bleiben?",
				a: "Nicht, wenn das mittlere Loch zu Beginn leer ist. Das beste Ergebnis sind zwei Kugeln."
			},
			{
				q: "Wie viele Sprünge braucht ein perfektes Spiel auf dem runden Brett?",
				a: "Es sind 46 Sprünge, um von 48 Kugeln auf zwei zu kommen."
			}
		]
	},
	arrow: {
		title: "Solitär Steckspiel Pfeil: Lösung, 29 Löcher",
		description: "Das beste Spiel auf dem pfeilförmigen Solitärbrett mit 29 Löchern: 25 Sprünge bis auf drei Kugeln. Sieh jeden Sprung oder spiel das Brett hier.",
		h1: "So löst du das Solitär Steckspiel als Pfeil",
		answer: "Das Pfeilbrett hat 29 Löcher und beginnt mit 28 Kugeln. Das bestmögliche Ergebnis sind drei Kugeln nach 25 Sprüngen. Wir haben jede Stellung durchsucht, die auf dem Brett erreichbar ist, und keine hat weniger als drei Kugeln.",
		sections: [
			{
				title: "Klein, aber nicht einfach",
				text: [
					"Der Pfeil ist das zweitkleinste Brett in Ellen und das einzige, auf dem drei Kugeln ein perfektes Spiel sind.",
					"Eine einzelne Reihe aus vier Löchern ragt nach rechts heraus. Kugeln dort können nur entlang der Reihe springen, nie nach oben oder unten."
				]
			},
			{
				title: "Tipps für den Pfeil",
				text: [
					"Kümmere dich zuerst um diese Reihe. Unser perfektes Spiel beginnt mit einem Sprung aus der Reihe in das leere Loch.",
					"Es gibt nur zwei mögliche erste Sprünge: einen von rechts und einen von links.",
					"Achte auf die beiden spitzen Ecken links. Eine Kugel dort kann nicht übersprungen werden."
				]
			}
		],
		faq: [
			{
				q: "Kann auf dem Pfeilbrett eine einzige Kugel übrig bleiben?",
				a: "Nein. Mit dem Startloch, das Ellen nutzt, sind drei Kugeln das bestmögliche Ergebnis."
			},
			{
				q: "Woher weiß man, dass drei das Beste ist?",
				a: "Unser Lösungsprogramm hat jede Stellung durchgerechnet, die auf dem Brett vorkommen kann. Keine Partie endet mit einer oder zwei Kugeln."
			}
		]
	},
	impossible: {
		title: "Warum manche Solitärbretter nie mit einer enden",
		description: "Ein kurzer Beweis mit drei Farben zeigt, warum manche Solitärbretter nie mit einer Kugel enden. Mit dem besten Ergebnis für alle sieben Bretter.",
		name: "Warum eine Kugel manchmal unmöglich ist",
		h1: "Warum manche Bretter nie mit einer Kugel enden",
		answer: "Auf manchen Solitärbrettern ist eine einzige letzte Kugel unmöglich, egal wie gut du spielst. Färbe die Löcher entlang der Diagonalen in drei Farben. Liegt zu Beginn auf allen drei Farben eine gerade Zahl von Kugeln, kannst du nie mit einer enden.",
		sections: [
			{
				title: "Der Beweis mit drei Farben",
				text: [
					"Färbe die Löcher entlang der Diagonalen: rot, grün, blau, rot, grün, blau. Dann haben je drei Löcher in einer Linie drei verschiedene Farben.",
					"Ein Sprung nutzt drei Löcher in einer Linie. Zwei der Farben verlieren je eine Kugel, die dritte gewinnt eine. Mit jedem Sprung wechseln also alle drei Zahlen gleichzeitig zwischen gerade und ungerade.",
					"Sind zu Beginn alle drei Zahlen gerade, sind sie immer alle gerade oder alle ungerade. Eine letzte Kugel würde eins, null und null bedeuten: eine ungerade Zahl und zwei gerade. Das kann nie passieren."
				]
			},
			{
				title: "Die sieben Bretter",
				text: [
					"Die Tabelle zeigt, wie viele Kugeln zu Beginn auf jeder Farbe liegen. Beim europäischen, beim rautenförmigen und beim runden Brett sind alle drei Zahlen gerade, deshalb sind zwei Kugeln das Beste, was du erreichen kannst.",
					"Der Pfeil ist ein Sonderfall. Die Farben schließen eine einzelne Kugel nicht aus, aber eine Suche durch alle Stellungen zeigt, dass drei das beste Ergebnis ist."
				]
			}
		],
		faq: [
			{
				q: "Auf welchen Solitärbrettern kann eine einzige Kugel übrig bleiben?",
				a: "Mit den Startlöchern, die Ellen nutzt, können die Bretter Dreieck, Englisch und Plus mit einer Kugel enden. Europäisch, Raute und Kreis enden bestenfalls mit zwei Kugeln, Pfeil mit drei."
			},
			{
				q: "Spielt das Startloch eine Rolle?",
				a: "Ja. Ein anderes leeres Loch zu Beginn ändert die Zahl der Kugeln auf jeder Farbe, und das kann das bestmögliche Ergebnis ändern."
			}
		],
		table: {
			colours: "Kugeln auf jeder Farbe",
			best: "Wenigste Kugeln, die übrig bleiben können"
		}
	},
	daily: {
		title: "Solitär Steckspiel: jeden Tag ein neues Rätsel",
		description: "Spiele das heutige Solitär-Rätsel auf einem Holzbrett, kostenlos und ohne Konto. Jeden Tag ein neues Rätsel auf einem von sieben Brettern.",
		name: "Tägliches Rätsel",
		h1: "Tägliches Solitär Steckspiel",
		answer: "Hier gibt es jeden Tag ein neues Solitär-Rätsel. Das Datum entscheidet, welches der sieben Bretter du bekommst und welche Löcher leer sind. Spiele es direkt hier im Browser, kostenlos und ohne Konto.",
		sections: [
			{
				title: "So funktioniert das tägliche Rätsel",
				text: [
					"Das Brett wechselt von Tag zu Tag: Dreieck, Pfeil, Englisch, Europäisch, Raute, Plus oder Kreis. Einige Kugeln fehlen schon zu Beginn, deshalb braucht jeder Tag einen neuen Plan.",
					"Die Regeln sind wie immer. Springe über eine Kugel, nimm sie weg und lass so wenige wie möglich übrig. Du hast drei Tipps."
				]
			},
			{
				title: "Baue in der App eine Serie auf",
				text: [
					"Auch Ellen für iPhone hat ein tägliches Rätsel. Die App zählt, wie viele Tage in Folge du gespielt hast, und funktioniert ohne Internet."
				]
			}
		],
		faq: [
			{
				q: "Wann kommt das neue Rätsel?",
				a: "Um Mitternacht, dort, wo du bist. Die Seite nutzt das Datum deines Telefons oder Computers."
			},
			{
				q: "Kostet das tägliche Rätsel etwas?",
				a: "Nein. Es ist hier und in der App kostenlos, ohne Werbung."
			}
		]
	},
	names: {
		title: "Solitär Steckspiel: Geschichte und Namen weltweit",
		description: "Senku, Solo noble, Brainvita, Resta Um: ein Spiel mit vielen Namen. Lies, woher Solitär Steckspiel kommt und wie es in anderen Ländern heißt.",
		name: "Geschichte und Namen",
		h1: "Die Geschichte und die vielen Namen des Solitär Steckspiels",
		answer: "Solitär Steckspiel ist mehr als 300 Jahre alt. Die ersten sicheren Spuren stammen aus Frankreich, aus dem Jahr 1697. Seitdem hat es sich über die ganze Welt verbreitet und heißt in fast jedem Land anders.",
		sections: [
			{
				title: "Vom französischen Hof auf dein Telefon",
				text: [
					"Im August 1697 druckte die französische Zeitschrift Mercure galant das Brett, die Regeln und einige Aufgaben ab. Ein Stich aus demselben Jahr zeigt die Prinzessin von Soubise mit dem Spiel neben sich.",
					"1710 schrieb der Mathematiker Gottfried Wilhelm Leibniz über das Spiel. 1779 beschrieb Johann Christian Wiegleb ein größeres Brett mit 45 Löchern.",
					"1912 löste Ernest Bergholt das englische Brett in 18 Zügen. 1964 bewies John Beasley, dass niemand es in weniger Zügen schaffen kann."
				]
			},
			{
				title: "Der Gefangene in der Bastille",
				text: [
					"Eine beliebte Geschichte besagt, dass ein Gefangener in der Bastille in Paris das Spiel erfand, um sich die Zeit zu vertreiben. Eine schöne Geschichte, aber es gibt keinen Beweis dafür."
				]
			},
			{
				title: "Wie das Spiel heißt",
				text: [
					"Die meisten Namen sagen eines von zwei Dingen: dass du allein spielst oder dass du mit Stiften oder Kugeln in Löchern spielst. Hier sind einige davon."
				]
			}
		],
		faq: [
			{
				q: "Ist Senku dasselbe wie Solitär Steckspiel?",
				a: "Ja. Senku ist der übliche Name im Spanischen. Die Regeln sind dieselben."
			},
			{
				q: "Ist Solitär Steckspiel dasselbe wie das Kartenspiel Solitär?",
				a: "Nein. Sie teilen sich den Namen, weil man beide allein spielt. Solitär Steckspiel spielt man mit Stiften oder Kugeln auf einem Brett mit Löchern."
			}
		],
		table: {
			country: "Land",
			name: "Name"
		}
	}
} satisfies Guides;

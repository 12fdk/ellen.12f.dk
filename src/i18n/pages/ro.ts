import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Soluție",
		solutionTitle: "Un joc perfect, săritură cu săritură",
		howToRead: "Numără rândurile de sus și găurile din stânga. Atinge o săritură ca să vezi tabla după ea.",
		step: "De la rândul {r1}, gaura {h1}, la rândul {r2}, gaura {h2}",
		at: "Săritura {n} din {total}",
		next: "Săritura următoare",
		back: "Înapoi",
		facts: "Tabla în cifre",
		holes: "Găuri",
		marbles: "Bile la început",
		empty: "Gaură goală la început",
		hole: "Rândul {row}, gaura {hole}",
		best: "Cele mai puține bile pe care le poți lăsa",
		jumps: "Sărituri într-un joc perfect",
		board: "Tablă",
		questions: "Întrebări",
		more: "Mai multe despre solitaire cu bile",
		allBoards: "Soluții pentru toate cele șapte table",
		updated: "Actualizat {date}",
		source: "Sursă: Wikipedia",
		appLanguages: "Aplicația în sine este în engleză, germană, spaniolă, franceză și neerlandeză."
	},
	rules: {
		title: "Solitaire cu bile: cum se joacă, reguli și sfaturi",
		description: "Regulile jocului solitaire cu bile în trei pași, sfaturi ca să rămâi cu mai puține bile și o tablă de lemn pe care să exersezi chiar aici.",
		name: "Cum se joacă",
		h1: "Cum se joacă solitaire cu bile",
		answer: "Solitaire cu bile este un joc de tablă pentru un singur jucător. Sari cu o bilă peste bila de lângă ea, într-o gaură goală, și scoate bila peste care ai sărit. Continuă până când nicio bilă nu mai poate sări. Scopul este să rămână cât mai puține bile.",
		sections: [
			{
				title: "Regulile",
				text: [
					"Toate găurile au câte o bilă, în afară de una. O bilă poate sări doar peste o bilă aflată imediat lângă ea și doar dacă gaura de dincolo este goală.",
					"Se sare în linie dreaptă, niciodată după colț. Pe tablele cu grilă pătrată sari în sus, în jos, la stânga și la dreapta. Pe Triunghi poți sări în toate cele trei direcții ale tablei.",
					"Fiecare săritură elimină exact o bilă. Jocul se termină când nicio bilă nu mai poate sări."
				]
			},
			{
				title: "Sfaturi ca să rămâi cu mai puține bile",
				text: [
					"Lucrează de la margine spre mijloc. O bilă rămasă singură la margine e greu de adus înapoi.",
					"Golește colțurile devreme. Peste o bilă dintr-un colț nu se poate sări, așa că trebuie să iasă singură de acolo.",
					"Termină o parte a tablei înainte să treci la următoarea și, înainte de fiecare mutare, gândește-te la următoarele două sărituri.",
					"Butonul Anulează este un profesor bun. Când te blochezi, întoarce-te la ultimul loc în care ai avut de ales."
				]
			},
			{
				title: "Cu ce tablă să începi",
				text: [
					"Începe cu Triunghiul. Are 15 găuri, iar un joc perfect are 13 sărituri. Apoi încearcă tabla englezească, cea clasică, cu 33 de găuri și 31 de sărituri."
				]
			}
		],
		faq: [
			{
				q: "Se poate sări pe diagonală la solitaire cu bile?",
				a: "Nu pe tablele cu grilă pătrată, cum e cea englezească, unde sari în sus, în jos, la stânga sau la dreapta. Pe Triunghi poți sări de-a lungul celor două laturi înclinate și de-a lungul rândurilor."
			},
			{
				q: "Când ai câștigat?",
				a: "Câștigi când rămâne o singură bilă. Pe tablele unde asta e imposibil, cel mai bun joc lasă două sau trei bile."
			}
		]
	},
	triangle: {
		title: "Jocul triunghi cu bile: soluția în 13 sărituri",
		description: "Cum câștigi jocul triunghi cu 15 găuri: toate cele 13 sărituri, cea mai bună gaură de start și o tablă pe care poți încerca și tu.",
		h1: "Cum se rezolvă jocul triunghi cu bile",
		answer: "Cu gaura de sus goală, jocul triunghi cu 15 găuri se câștigă în 13 sărituri. Fiecare săritură elimină o bilă, deci din 14 rămâne una. Urmărește cele 13 sărituri de mai jos sau joacă întâi singur.",
		sections: [
			{
				title: "Cât de greu e Triunghiul?",
				text: [
					"Am numărat toate jocurile posibile. Cu gaura de sus goală există 568.630 de jocuri diferite, iar 29.760 dintre ele se termină cu o singură bilă. Adică aproximativ 1 din 19.",
					"În cel mai rău caz, din această poziție te blochezi cu 8 bile."
				]
			},
			{
				title: "Cea mai bună gaură de start",
				text: [
					"Poți câștiga pornind de la orice gaură, dar cu unele e mult mai ușor. Mijlocul unei laturi oferă cele mai multe jocuri câștigătoare, aproximativ 1 din 13. Cele trei găuri din centrul tablei sunt cele mai grele: doar aproximativ 1 din 89 de jocuri se termină cu o singură bilă."
				]
			},
			{
				title: "Sfaturi pentru Triunghi",
				text: [
					"Primele două sărituri posibile sunt în oglindă, așa că nu contează pe care o alegi.",
					"Scoate bilele din cele trei colțuri. Acolo nu se poate sări peste ele."
				]
			}
		],
		faq: [
			{
				q: "Se poate câștiga mereu pe tabla Triunghi?",
				a: "Poți câștiga pornind de la orice gaură, dar nu din orice poziție. O singură săritură greșită poate face imposibil să rămâi cu o singură bilă."
			},
			{
				q: "Unde ajunge ultima bilă?",
				a: "Dacă gaura de sus e goală la început, ultima bilă poate rămâne doar în patru găuri: cea de sus, mijlocul rândului de jos sau unul dintre capetele rândului 4."
			}
		],
		table: {
			start: "Gaură goală la start",
			games: "Jocuri posibile",
			wins: "Se termină cu o bilă",
			corner: "Un colț",
			next: "Lângă un colț",
			side: "Mijlocul unei laturi",
			centre: "Una dintre cele trei găuri din centru"
		}
	},
	english: {
		title: "Solitaire cu bile, soluția: de la 32 la 1",
		description: "Soluția pentru solitaire englezesc cu 33 de găuri: toate cele 31 de sărituri, de la 32 de bile la una în mijloc. Urmărește pașii sau joacă.",
		h1: "Cum se rezolvă solitaire cu bile englezesc",
		answer: "Tabla englezească are 33 de găuri și începe cu 32 de bile și o gaură goală la mijloc. Un joc perfect are 31 de sărituri și se termină cu o bilă la mijloc. Iată toate cele 31 de sărituri, în ordine.",
		sections: [
			{
				title: "Tabla clasică",
				text: [
					"Tabla englezească este o cruce cu brațe late de trei găuri. La ea se gândesc cei mai mulți când aud de solitaire cu bile.",
					"Tabla arată la fel din toate cele patru părți, așa că cele patru prime sărituri posibile sunt de fapt una singură."
				]
			},
			{
				title: "Unde poate ajunge ultima bilă",
				text: [
					"Dacă gaura din mijloc e goală la început, o singură ultimă bilă poate rămâne doar în cinci găuri: în mijloc sau în gaura din mijloc de la capătul unuia dintre cele patru brațe."
				]
			},
			{
				title: "Sfaturi pentru tabla englezească",
				text: [
					"Curăță câte un braț pe rând și păstrează câteva bile în mijloc, ca să le ajute pe celelalte.",
					"Peste o bilă din colțul unui braț nu se poate sări niciodată. Trebuie să sară singură, deci mut-o cât timp mai are o bilă vecină."
				]
			}
		],
		faq: [
			{
				q: "Care e cea mai scurtă soluție?",
				a: "Sunt întotdeauna 31 de sărituri. Dacă mai multe sărituri la rând cu aceeași bilă se numără ca o singură mutare, cea mai scurtă soluție are 18 mutări. Ernest Bergholt a găsit-o în 1912, iar John Beasley a demonstrat în 1964 că nu există una mai scurtă."
			},
			{
				q: "De ce sunt 31 de sărituri?",
				a: "Fiecare săritură elimină o bilă. Ca să ajungi de la 32 de bile la una, trebuie să elimini 31."
			}
		]
	},
	european: {
		title: "Solitaire cu bile european: soluția, 37 de găuri",
		description: "Cel mai bun joc pe tabla europeană cu 37 de găuri: 34 de sărituri care lasă două bile și de ce una singură e imposibilă.",
		h1: "Cum se rezolvă solitaire cu bile pe tabla europeană",
		answer: "Tabla europeană, numită și tabla franceză, are 37 de găuri. Cu gaura din mijloc goală, nu poți ajunge niciodată la o singură bilă. Cel mai bun rezultat posibil e de două bile, iar jocul are 34 de sărituri. Iată-le, una câte una.",
		sections: [
			{
				title: "Cu patru găuri mai multe decât tabla englezească",
				text: [
					"Tabla europeană este crucea englezească cu câte o gaură în plus în fiecare dintre cele patru colțuri interioare. Arată mai rotundă și permite mai multe sărituri.",
					"Cele patru găuri schimbă și ceea ce este posibil. Pe tabla englezească poți rămâne cu o bilă. Aici, cu aceeași gaură goală în mijloc, nu poți."
				]
			},
			{
				title: "De ce două bile sunt cel mai bun rezultat",
				text: [
					"Colorează găurile pe diagonale în trei culori. La început sunt câte 12 bile pe fiecare culoare. Ca să rămână o singură bilă, ar fi nevoie de numere care nu pot apărea din această poziție."
				]
			},
			{
				title: "Sfaturi pentru tabla europeană",
				text: [
					"Țintește două bile, nu una. Așa știi când ai jucat un joc perfect.",
					"Folosește devreme găurile suplimentare din colțuri, cât timp mai au bile vecine peste care poți sări."
				]
			}
		],
		faq: [
			{
				q: "Care e diferența dintre tabla englezească și cea europeană?",
				a: "Tabla englezească are 33 de găuri, iar cea europeană are 37. Cele patru găuri în plus sunt în colțurile interioare ale crucii."
			},
			{
				q: "Două bile rămase înseamnă un joc perfect?",
				a: "Da. Cu gaura din mijloc goală la început, nimeni nu poate lăsa mai puțin de două bile pe tabla europeană."
			}
		]
	},
	diamond: {
		title: "Solitaire cu bile Romb: soluția, 41 de găuri",
		description: "Cel mai bun joc pe tabla Romb cu 41 de găuri: 38 de sărituri care lasă două bile. Urmărește fiecare săritură sau joacă aici.",
		h1: "Cum se rezolvă solitaire cu bile pe Romb",
		answer: "Tabla Romb are 41 de găuri și începe cu 40 de bile. Cu gaura din mijloc goală, cel mai bun rezultat posibil e de două bile, după 38 de sărituri. Cu o singură bilă nu se poate termina. Mai jos vezi fiecare săritură a unui joc perfect.",
		sections: [
			{
				title: "O tablă cu o margine dificilă",
				text: [
					"Tabla Romb are 16 găuri pe margine, iar peste o bilă aflată într-una dintre ele nu se poate sări niciodată. Fiecare bilă de pe margine trebuie să sară singură spre interior, de aceea tabla este atât de grea."
				]
			},
			{
				title: "De ce două bile sunt cel mai bun rezultat",
				text: [
					"Colorează găurile pe diagonale în trei culori. La început culorile au 14, 14 și 12 bile. Toate cele trei numere sunt pare, iar de aici este imposibil să rămână o singură bilă."
				]
			},
			{
				title: "Sfaturi pentru Romb",
				text: [
					"Adu bilele de pe margine spre interior cât mai devreme.",
					"Nu goli mijlocul prea repede. Bilele de pe margine au nevoie de ceva peste care să sară."
				]
			}
		],
		faq: [
			{
				q: "Se poate ajunge la o singură bilă pe tabla Romb?",
				a: "Nu când gaura din mijloc e goală la început. Cel mai bun rezultat posibil e de două bile."
			},
			{
				q: "Câte sărituri are un joc perfect pe Romb?",
				a: "Sunt 38 de sărituri ca să ajungi de la 40 de bile la 2."
			}
		]
	},
	plus: {
		title: "Solitaire cu bile Plus: soluția, 45 de găuri",
		description: "Cum se rezolvă tabla Plus cu 45 de găuri: toate cele 43 de sărituri, de la 44 de bile la una la mijloc. Urmărește-le sau joacă-le.",
		h1: "Cum se rezolvă solitaire cu bile pe Plus",
		answer: "Tabla Plus are 45 de găuri și începe cu 44 de bile. Poți ajunge la o singură bilă la mijloc, și e nevoie de 43 de sărituri. E cea mai mare dintre cele șapte table din Ellen unde o singură bilă e posibilă.",
		sections: [
			{
				title: "Tabla englezească cu brațe mai lungi",
				text: [
					"Plus are aceeași formă ca tabla englezească, dar fiecare braț are lungimea de trei găuri în loc de două. Asta înseamnă 12 găuri și 12 sărituri în plus.",
					"Germanul Johann Christian Wiegleb a descris o tablă cu 45 de găuri în 1779."
				]
			},
			{
				title: "Sfaturi pentru Plus",
				text: [
					"Brațele lungi sunt problema. Bilele de la capete au nevoie de două sau mai multe sărituri ca să ajungă în mijloc, așa că începe devreme cu ele.",
					"Golește câte un braț pe rând și păstrează lângă mijloc bile pentru brațele pe care nu le-ai golit încă."
				]
			}
		],
		faq: [
			{
				q: "Se poate ajunge la o singură bilă pe tabla Plus?",
				a: "Da. Cu gaura din mijloc goală la început, un joc perfect se termină cu o singură bilă la mijloc, după 43 de sărituri."
			},
			{
				q: "Este tabla Plus mai grea decât cea englezească?",
				a: "Este mai lungă. Tabla englezească cere 31 de sărituri, iar Plus 43, deci ai mai multe ocazii să greșești."
			}
		]
	},
	circle: {
		title: "Solitaire cu bile Cerc: soluția, 49 de găuri",
		description: "Cel mai bun joc pe tabla Cerc cu 49 de găuri: 46 de sărituri care lasă două bile. Vezi fiecare săritură sau joacă tabla aici.",
		h1: "Cum se rezolvă solitaire cu bile pe Cerc",
		answer: "Tabla Cerc are 49 de găuri și începe cu 48 de bile. Cu gaura din mijloc goală, cel mai bun rezultat posibil e de două bile, după 46 de sărituri. E cea mai mare tablă din Ellen și cel mai lung joc perfect.",
		sections: [
			{
				title: "Cel mai lung joc",
				text: [
					"Un joc perfect pe Cerc are 46 de sărituri, față de 31 pe tabla englezească. E mult spațiu la mijloc, așa că prima parte pare ușoară. Ultimele zece bile decid jocul."
				]
			},
			{
				title: "De ce două bile sunt cel mai bun rezultat",
				text: [
					"Colorează găurile pe diagonale în trei culori. La început culorile au 18, 18 și 12 bile. Toate cele trei numere sunt pare, iar de aici este imposibil să rămână o singură bilă."
				]
			},
			{
				title: "Sfaturi pentru tabla Cerc",
				text: [
					"Patru găuri ies în afară: una sus, una jos și câte una în fiecare parte. O bilă de acolo poate sări doar drept spre interior, așa că adu-o devreme.",
					"Lucrează mai întâi pe margine și ține bilele împreună. Două grupuri aflate departe unul de altul rareori se mai întâlnesc."
				]
			}
		],
		faq: [
			{
				q: "Se poate termina cu o singură bilă pe tabla Cerc?",
				a: "Nu când gaura din mijloc e goală la început. Cel mai bun rezultat posibil e de două bile."
			},
			{
				q: "Câte sărituri are un joc perfect pe tabla Cerc?",
				a: "Sunt 46 de sărituri ca să ajungi de la 48 de bile la 2."
			}
		]
	},
	arrow: {
		title: "Solitaire cu bile Săgeată: soluția, 29 de găuri",
		description: "Cel mai bun joc pe tabla Săgeată cu 29 de găuri: 25 de sărituri care lasă trei bile. Vezi fiecare săritură sau joacă tabla aici.",
		h1: "Cum se rezolvă solitaire cu bile pe tabla Săgeată",
		answer: "Tabla Săgeată are 29 de găuri și începe cu 28 de bile. Cel mai bun rezultat posibil e de trei bile, după 25 de sărituri. Am verificat toate pozițiile la care se poate ajunge pe tablă și în niciuna nu rămân mai puțin de trei bile.",
		sections: [
			{
				title: "Mică, dar nu ușoară",
				text: [
					"Săgeata este a doua cea mai mică tablă din Ellen și singura pe care trei bile înseamnă un joc perfect.",
					"Spre dreapta iese o linie de patru găuri. Bilele de acolo pot sări doar de-a lungul liniei, niciodată în sus sau în jos."
				]
			},
			{
				title: "Sfaturi pentru tabla Săgeată",
				text: [
					"Mai întâi ocupă-te de linie. Jocul nostru perfect începe cu o săritură de pe linie în gaura goală.",
					"La început sunt posibile doar două sărituri: una de la dreapta și una de la stânga.",
					"Atenție la cele două colțuri ascuțite din stânga. Acolo nu se poate sări peste o bilă."
				]
			}
		],
		faq: [
			{
				q: "Se poate termina cu o singură bilă pe tabla Săgeată?",
				a: "Nu. Cu gaura de start folosită în Ellen, trei bile sunt cel mai bun rezultat posibil."
			},
			{
				q: "De unde știm că trei este cel mai bun rezultat?",
				a: "Programul nostru a verificat toate pozițiile care pot apărea pe tablă. Niciun joc nu se termină cu una sau două bile."
			}
		]
	},
	impossible: {
		title: "De ce pe unele table nu poți rămâne cu o bilă",
		description: "O demonstrație scurtă cu trei culori arată de ce pe unele table de solitaire nu poți rămâne cu o singură bilă. Cu rezultatele pentru șapte table.",
		name: "De ce o singură bilă e uneori imposibilă",
		h1: "De ce pe unele table nu poți rămâne niciodată cu o singură bilă",
		answer: "Pe unele table de solitaire cu bile este imposibil să rămână o singură bilă, oricât de bine ai juca. Colorează găurile pe diagonale în trei culori. Dacă toate cele trei culori au la început un număr par de bile, nu vei rămâne niciodată cu una.",
		sections: [
			{
				title: "Demonstrația cu trei culori",
				text: [
					"Colorează găurile pe diagonale: roșu, verde, albastru, roșu, verde, albastru. Acum orice trei găuri în linie au trei culori diferite.",
					"O săritură folosește trei găuri în linie. Două culori pierd câte o bilă, iar a treia câștigă una. La fiecare săritură, toate cele trei numere trec deci simultan din par în impar sau invers.",
					"Dacă toate cele trei numere sunt pare la început, ele vor fi mereu toate pare sau toate impare. O singură bilă ar însemna unu, zero și zero: un număr impar și două pare. Asta nu se poate întâmpla niciodată."
				]
			},
			{
				title: "Cele șapte table",
				text: [
					"Tabelul arată câte bile are la început fiecare culoare. Pe tablele europeană, Romb și Cerc toate cele trei numere sunt pare, deci două bile sunt tot ce poți obține.",
					"Săgeata e un caz special. Culorile nu exclud o singură bilă, dar o căutare prin fiecare poziție arată că trei este cel mai bun rezultat."
				]
			}
		],
		faq: [
			{
				q: "Pe ce table de solitaire se poate rămâne cu o singură bilă?",
				a: "Cu găurile de start folosite în Ellen, pe Triunghi, pe tabla englezească și pe Plus poți rămâne cu o singură bilă. Pe tablele europeană, Romb și Cerc rămân în cel mai bun caz două, iar pe Săgeată trei."
			},
			{
				q: "Contează gaura de start?",
				a: "Da. O altă gaură goală la început schimbă numărul de bile de pe fiecare culoare, iar asta poate schimba cel mai bun rezultat posibil."
			}
		],
		table: {
			colours: "Bile pe fiecare culoare",
			best: "Cele mai puține bile pe care le poți lăsa"
		}
	},
	daily: {
		title: "Solitaire cu bile online: un puzzle nou în fiecare zi",
		description: "Joacă puzzle-ul de azi de solitaire cu bile pe o tablă de lemn, gratuit și fără cont. Un puzzle nou în fiecare zi, pe una dintre cele șapte table.",
		name: "Puzzle zilnic",
		h1: "Puzzle zilnic de solitaire cu bile",
		answer: "Aici găsești în fiecare zi un puzzle nou de solitaire cu bile. Data decide pe care dintre cele șapte table joci și ce găuri sunt goale. Joacă direct în browser, gratuit și fără cont.",
		sections: [
			{
				title: "Cum funcționează puzzle-ul zilnic",
				text: [
					"Tabla se schimbă de la o zi la alta: Triunghi, Săgeată, Englezească, Europeană, Romb, Plus sau Cerc. Unele bile lipsesc deja de la început, deci în fiecare zi ai nevoie de un plan nou.",
					"Regulile sunt aceleași ca întotdeauna. Sari peste o bilă, ia-o de pe tablă și lasă cât mai puține. Ai trei indicii."
				]
			},
			{
				title: "Păstrează o serie în aplicație",
				text: [
					"Și Ellen pentru iPhone are un puzzle zilnic. Numără câte zile la rând ai jucat și funcționează fără internet."
				]
			}
		],
		faq: [
			{
				q: "Când apare puzzle-ul nou?",
				a: "La miezul nopții, ora ta. Pagina folosește data de pe telefonul sau computerul tău."
			},
			{
				q: "Puzzle-ul zilnic costă ceva?",
				a: "Nu. E gratuit aici și în aplicație, fără reclame."
			}
		]
	},
	names: {
		title: "Solitaire cu bile: istorie și nume în toată lumea",
		description: "Senku, Solo noble, Brainvita, Resta Um: un joc, multe nume. Află de unde vine solitaire cu bile și cum se numește în alte țări.",
		name: "Istorie și nume",
		h1: "Istoria și numeroasele nume ale jocului solitaire cu bile",
		answer: "Solitaire cu bile are peste 300 de ani. Primele urme sigure vin din Franța, din 1697. De atunci s-a răspândit în toată lumea și are alt nume aproape în fiecare țară.",
		sections: [
			{
				title: "De la curtea franceză la telefonul tău",
				text: [
					"În august 1697, revista franceză Mercure galant a publicat tabla, regulile și câteva probleme. O gravură din același an o arată pe prințesa de Soubise cu jocul alături.",
					"În 1710 matematicianul Gottfried Wilhelm Leibniz a scris despre joc. În 1779 Johann Christian Wiegleb a descris o tablă mai mare, cu 45 de găuri.",
					"În 1912 Ernest Bergholt a rezolvat tabla englezească în 18 mutări. În 1964 John Beasley a dovedit că nimeni nu o poate face în mai puține mutări."
				]
			},
			{
				title: "Prizonierul din Bastilia",
				text: [
					"O poveste populară spune că jocul a fost inventat de un prizonier din Bastilia, la Paris, ca să-și treacă timpul. E o poveste frumoasă, dar nu există nicio dovadă."
				]
			},
			{
				title: "Cum se numește jocul",
				text: [
					"Cele mai multe nume spun unul dintre două lucruri: că joci singur sau că joci cu pioni ori bile în găuri. Iată câteva dintre ele."
				]
			}
		],
		faq: [
			{
				q: "Senku este același joc cu solitaire cu bile?",
				a: "Da. Senku este numele obișnuit în spaniolă. Regulile sunt aceleași."
			},
			{
				q: "Este același joc cu solitaire cu cărți?",
				a: "Nu. Au același nume pentru că ambele se joacă de unul singur. Solitaire cu bile se joacă cu bile sau pioni pe o tablă cu găuri."
			}
		],
		table: {
			country: "Țara",
			name: "Nume"
		}
	}
} satisfies Guides;

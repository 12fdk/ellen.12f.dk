import type { Text } from './index.ts';

export default {
	lang: "pl",
	name: "Polski",
	locale: "pl-PL",
	meta: {
		title: "Ellen: samotnik na iPhone'a, zagraj też online",
		description: "Zagraj w samotnika na drewnianej, trójkątnej planszy. Ellen na iPhone'a ma 7 plansz i codziennie nową zagadkę. Za darmo, bez reklam, działa offline.",
		imageAlt: "Orzechowa plansza do samotnika z jedną klonową kulką na środku"
	},
	nav: {
		rules: "Jak grać",
		boards: "Plansze",
		daily: "Plansza dnia",
		get: "Pobierz grę",
		skip: "Przejdź do planszy",
		language: "Język"
	},
	badge: "Pobierz Ellen w App Store",
	hero: {
		title: "Zostaw tylko jedną kulkę",
		text: "Ellen to samotnik na siedmiu drewnianych planszach. Wypróbuj jedną tutaj, a potem pobierz darmową grę na iPhone'a."
	},
	shapes: {
		triangle: "Trójkąt",
		arrow: "Strzałka",
		english: "Angielska",
		european: "Europejska",
		diamond: "Romb",
		plus: "Plus",
		circle: "Koło"
	},
	play: {
		label: "Plansza {shape}, gotowa do gry",
		start: "Dotknij kulki, a potem pustego pola.",
		leftOne: "Została 1 kulka",
		left: "Pozostałe kulki: {n}",
		undo: "Cofnij",
		hint: "Podpowiedź",
		hintsLeft: "Pozostałe podpowiedzi: {n}",
		restart: "Nowa gra",
		sound: "Dźwięk",
		marble: "Rząd {row}, pole {hole}: kulka",
		empty: "Rząd {row}, pole {hole}: puste",
		target: "Rząd {row}, pole {hole}: puste, możesz tu skoczyć",
		stuck: "Ta kulka nie ma dokąd skoczyć.",
		blocked: "Żadna kulka nie może teraz tam skoczyć.",
		perfect: "Idealnie. Na tej planszy nie da się zagrać lepiej.",
		close: "Było blisko. Najlepszy możliwy wynik tutaj to {best}.",
		over: "Nie ma już skoków. Najlepszy możliwy wynik tutaj to {best}.",
		again: "Zagraj jeszcze raz",
		get: "Pobierz darmową grę"
	},
	rules: {
		title: "Jak grać w samotnika",
		steps: [
			{
				title: "Przeskocz",
				text: "Przeskocz kulką przez sąsiednią kulkę na puste pole."
			},
			{
				title: "Zabierz",
				text: "Zdejmij z planszy przeskoczoną kulkę."
			},
			{
				title: "Powtarzaj",
				text: "Graj, dopóki da się skakać. Im mniej kulek zostanie, tym lepsza partia."
			}
		]
	},
	boards: {
		title: "Siedem plansz do pokonania",
		text: "Na niektórych planszach nigdy nie da się skończyć z jedną kulką. Sprawdziliśmy je programem, więc wiesz, co oznacza idealna partia.",
		holes: "Pola: {n}",
		bestOne: "Najmniej kulek na końcu: 1",
		best: "Najmniej kulek na końcu: {best}",
		play: "Graj: {shape}"
	},
	solve: {
		title: "Z 32 kulek do jednej",
		text: "To idealna partia na planszy angielskiej. Przewijaj, aby zobaczyć jej 31 skoków, do przodu lub do tyłu.",
		still: "Idealna partia na planszy angielskiej to 31 skoków i jedna kulka na środku.",
		unit: "na planszy",
		unitOne: "kulka na planszy"
	},
	daily: {
		title: "Plansza dnia",
		text: "{date}: plansza {shape} z {n} kulkami. W aplikacji czeka dziś ta sama zagadka.",
		board: "{date}: plansza {shape} z {n} kulkami.",
		wait: "Codziennie nowa zagadka, ta sama tutaj i w aplikacji.",
		streak: "Graj w aplikacji i buduj serię.",
		play: "Zagraj w planszę dnia"
	},
	app: {
		title: "Co daje aplikacja",
		items: [
			{
				title: "Seria do utrzymania",
				text: "Jedna nowa zagadka dziennie i licznik dni, w które grasz z rzędu.",
				alt: "Ekran codziennego wyzwania z liczbą kulek, serią i przyciskiem gry"
			},
			{
				title: "Dowód, że grasz coraz lepiej",
				text: "Wykresy pokazują, ile kulek zostawiasz, partia po partii.",
				alt: "Ekran statystyk z najlepszym wynikiem, wykresem postępów i sumami"
			},
			{
				title: "Plansza, którą czuć",
				text: "Każdy skok poczujesz jako lekkie stuknięcie i też go usłyszysz.",
				alt: "Ekran po idealnej partii z jedną kulką na planszy"
			}
		],
		free: "Za darmo. Bez reklam. Bez zakupów w aplikacji. Działa offline.",
		needs: "Dla iPhone'a z systemem iOS 17 lub nowszym."
	},
	names: {
		title: "Możesz znać tę grę pod inną nazwą",
		list: [
			"Samotnik",
			"Peg solitaire",
			"Marble solitaire",
			"Senku",
			"Brainvita",
			"Solo noble",
			"Steckhalma"
		],
		text: "Ta gra ma ponad 300 lat. Francuskie czasopismo Mercure galant wydrukowało planszę, zasady i kilka zagadek w sierpniu 1697 roku.",
		source: "Źródło: Wikipedia"
	},
	faq: {
		title: "Pytania o samotnika",
		items: [
			{
				q: "Czym jest samotnik?",
				a: "Samotnik to gra planszowa dla jednej osoby. Skaczesz kulkami lub pionkami przez sąsiednie i zdejmujesz te przeskoczone. Celem jest zostawić ich jak najmniej, najlepiej jedną."
			},
			{
				q: "Czy na każdej planszy można skończyć z jedną kulką?",
				a: "Nie. Przy polach startowych używanych w Ellen jedną kulkę można zostawić na planszach Angielska, Trójkąt i Plus. Najlepszy wynik to 2 kulki na planszach Europejska, Romb i Koło oraz 3 na Strzałce."
			},
			{
				q: "Ile skoków ma idealna partia?",
				a: "Na planszy angielskiej trzeba 31 skoków, aby z 32 kulek została jedna. Na trójkącie z 15 polami wystarczy 13. Każdy skok zdejmuje jedną kulkę."
			},
			{
				q: "Jak wygrać w samotnika na trójkącie?",
				a: "Zacznij z pustym górnym polem i wykonaj 13 skoków, nie dając się zablokować. Na tej stronie masz podpowiedzi: na trójkącie sprawdzają wszystkie możliwe partie, więc pokazują skok, po którym najlepszy wynik nadal jest w zasięgu."
			},
			{
				q: "Czy Ellen jest darmowa?",
				a: "Tak. Ellen pobierzesz za darmo, nie ma w niej reklam ani zakupów w aplikacji."
			},
			{
				q: "Czy Ellen działa bez internetu?",
				a: "Tak. Wszystkie 7 plansz i codzienna zagadka działają offline."
			}
		]
	},
	end: {
		title: "A teraz spróbuj z 32 kulkami",
		text: "W aplikacji czeka plansza angielska, sześć innych i codziennie nowa zagadka."
	},
	footer: {
		made: "Stworzone w Danii przez 12F",
		site: "O 12F i pomoc"
	}
} satisfies Text;

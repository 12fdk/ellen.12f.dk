import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Rozwiązanie",
		solutionTitle: "Idealna partia, skok po skoku",
		howToRead: "Rzędy liczymy od góry, a pola od lewej. Dotknij skoku, aby zobaczyć planszę po jego wykonaniu.",
		step: "Z rzędu {r1}, pole {h1}, do rzędu {r2}, pole {h2}",
		at: "Skok {n} z {total}",
		next: "Następny skok",
		back: "Wstecz",
		facts: "Plansza w liczbach",
		holes: "Pola",
		marbles: "Kulki na starcie",
		empty: "Puste pole na starcie",
		hole: "Rząd {row}, pole {hole}",
		best: "Najmniej kulek, jakie możesz zostawić",
		jumps: "Skoki w idealnej partii",
		board: "Plansza",
		questions: "Pytania",
		more: "Więcej o samotniku",
		allBoards: "Rozwiązania wszystkich siedmiu plansz",
		updated: "Aktualizacja: {date}",
		source: "Źródło: Wikipedia",
		appLanguages: "Sama aplikacja jest po angielsku, niemiecku, hiszpańsku, francusku i niderlandzku."
	},
	rules: {
		title: "Samotnik: zasady gry i wskazówki",
		description: "Zasady samotnika w trzech krokach, wskazówki, jak zostawiać mniej kulek, i drewniana plansza, na której od razu poćwiczysz.",
		name: "Jak grać",
		h1: "Jak grać w samotnika",
		answer: "Samotnik to gra planszowa dla jednej osoby. Przeskocz kulką przez sąsiednią kulkę na puste pole i zdejmij przeskoczoną. Graj, dopóki da się skakać. Celem jest zostawić jak najmniej kulek.",
		sections: [
			{
				title: "Zasady",
				text: [
					"Na każdym polu poza jednym leży kulka. Kulka może przeskoczyć tylko przez kulkę tuż obok i tylko wtedy, gdy pole za nią jest puste.",
					"Skacze się po linii prostej, nigdy z zakrętem. Na planszach z siatką kwadratową skaczesz w górę, w dół, w lewo i w prawo. Na trójkącie możesz skakać we wszystkich trzech kierunkach planszy.",
					"Każdy skok zdejmuje dokładnie jedną kulkę. Gra się kończy, gdy żadna kulka nie może skoczyć."
				]
			},
			{
				title: "Jak zostawiać mniej kulek",
				text: [
					"Graj od brzegu ku środkowi. Samotną kulkę na brzegu trudno odzyskać.",
					"Wcześnie opróżniaj rogi. Przez kulkę w rogu nie da się przeskoczyć, więc musi sama stamtąd wyskoczyć.",
					"Dokończ jedną część planszy, zanim zaczniesz następną, i przed ruchem myśl dwa skoki naprzód.",
					"Cofanie to dobry nauczyciel. Gdy utkniesz, wróć do ostatniego miejsca, w którym był wybór."
				]
			},
			{
				title: "Od której planszy zacząć",
				text: [
					"Zacznij od trójkąta. Ma 15 pól, a idealna partia to 13 skoków. Potem spróbuj klasycznej planszy angielskiej z 33 polami i 31 skokami."
				]
			}
		],
		faq: [
			{
				q: "Czy w samotniku można skakać po skosie?",
				a: "Nie na planszach z siatką kwadratową, takich jak angielska: tam skaczesz w górę, w dół, w lewo lub w prawo. Na trójkącie możesz skakać wzdłuż obu ukośnych boków i wzdłuż rzędów."
			},
			{
				q: "Kiedy się wygrywa?",
				a: "Wygrywasz, gdy zostaje jedna kulka. Na planszach, gdzie to niemożliwe, najlepsza partia zostawia dwie lub trzy."
			}
		]
	},
	triangle: {
		title: "Samotnik trójkątny: rozwiązanie w 13 skokach",
		description: "Jak wygrać w samotnika na trójkącie z 15 polami: wszystkie 13 skoków, najlepsze pole na start i plansza, na której możesz spróbować.",
		h1: "Jak rozwiązać samotnika na trójkącie",
		answer: "Zaczynając z pustym górnym polem, możesz wygrać w samotnika na trójkącie z 15 polami w 13 skokach. Każdy skok zdejmuje jedną kulkę, więc z 14 zostaje jedna. Prześledź 13 skoków poniżej albo najpierw zagraj sam.",
		sections: [
			{
				title: "Jak trudny jest trójkąt?",
				text: [
					"Policzyliśmy wszystkie możliwe partie. Przy pustym górnym polu jest ich 568 630, a 29 760 z nich kończy się jedną kulką. To mniej więcej 1 na 19.",
					"Najgorsze, co może cię spotkać przy tym starcie, to zablokowanie się z 8 kulkami."
				]
			},
			{
				title: "Najlepsze pole na start",
				text: [
					"Wygrać można przy każdym polu startowym, ale niektóre są dużo łaskawsze. Środek boku daje najwięcej wygranych partii, około 1 na 13. Trzy pola pośrodku planszy są najtrudniejsze: tylko około 1 na 89 partii kończy się jedną kulką."
				]
			},
			{
				title: "Wskazówki do trójkąta",
				text: [
					"Dwa pierwsze skoki są swoim lustrzanym odbiciem, więc nie ma znaczenia, który wybierzesz.",
					"Wyprowadź kulki z trzech rogów. Tam żadna kulka nie może ich przeskoczyć."
				]
			}
		],
		faq: [
			{
				q: "Czy samotnika na trójkącie zawsze da się wygrać?",
				a: "Da się wygrać przy każdym polu startowym, ale nie z każdej pozycji. Jeden zły skok może sprawić, że nie zostanie już tylko jedna kulka."
			},
			{
				q: "Gdzie kończy ostatnia kulka?",
				a: "Jeśli na starcie puste jest górne pole, ostatnia kulka może skończyć tylko na czterech polach: na górnym, na środku dolnego rzędu albo na jednym z dwóch końców rzędu 4."
			}
		],
		table: {
			start: "Puste pole na starcie",
			games: "Możliwe partie",
			wins: "Kończy się 1 kulką",
			corner: "Róg",
			next: "Obok rogu",
			side: "Środek boku",
			centre: "Jedno z trzech pól w środku"
		}
	},
	english: {
		title: "Samotnik rozwiązanie: z 32 kulek do 1",
		description: "Rozwiązanie samotnika na planszy angielskiej z 33 polami: wszystkie 31 skoków, od 32 kulek do 1 na środku. Śledź je krok po kroku albo zagraj sam.",
		h1: "Jak rozwiązać samotnika na planszy angielskiej",
		answer: "Samotnik angielski ma 33 pola, a na starcie 32 kulki i puste pole na środku. Idealna partia to 31 skoków i jedna kulka na środku. Oto wszystkie 31 skoków po kolei.",
		sections: [
			{
				title: "Klasyczna plansza",
				text: [
					"Plansza angielska to krzyż o ramionach szerokości trzech pól. To o niej myśli większość ludzi, słysząc słowo samotnik.",
					"Plansza wygląda tak samo z czterech stron, więc cztery możliwe pierwsze skoki to w istocie jeden i ten sam."
				]
			},
			{
				title: "Gdzie może skończyć ostatnia kulka",
				text: [
					"Jeśli na starcie puste jest środkowe pole, samotna ostatnia kulka może skończyć tylko na pięciu polach: na środku albo na środkowym polu na końcu jednego z czterech ramion."
				]
			},
			{
				title: "Wskazówki do planszy angielskiej",
				text: [
					"Czyść po jednym ramieniu i trzymaj kilka kulek na środku, aby pomagały pozostałym.",
					"Przez kulkę w rogu ramienia nigdy nie da się przeskoczyć. Musi sama wyskoczyć, więc rusz ją, dopóki ma jeszcze sąsiadkę."
				]
			}
		],
		faq: [
			{
				q: "Jakie jest najkrótsze rozwiązanie?",
				a: "Zawsze potrzeba 31 skoków. Jeśli kilka skoków z rzędu tą samą kulką liczyć jako jeden ruch, najkrótsze rozwiązanie ma 18 ruchów. Ernest Bergholt znalazł je w 1912 roku, a John Beasley udowodnił w 1964 roku, że krótszego nie ma."
			},
			{
				q: "Dlaczego potrzeba 31 skoków?",
				a: "Każdy skok zdejmuje jedną kulkę. Aby z 32 kulek została jedna, trzeba zdjąć 31."
			}
		]
	},
	european: {
		title: "Samotnik europejski: rozwiązanie, 37 pól",
		description: "Najlepsza partia na europejskiej (francuskiej) planszy z 37 polami: 34 skoki, po których zostają 2 kulki, i dlaczego 1 jest niemożliwa.",
		h1: "Jak rozwiązać samotnika na planszy europejskiej",
		answer: "Plansza europejska, zwana też francuską, ma 37 pól. Przy pustym środku nigdy nie skończysz z jedną kulką. Najlepszy możliwy wynik to 2 kulki i potrzeba do niego 34 skoków. Oto one, jeden po drugim.",
		sections: [
			{
				title: "Cztery pola więcej niż w angielskiej",
				text: [
					"Plansza europejska to angielski krzyż z jednym dodatkowym polem w każdym z czterech wewnętrznych rogów. Wygląda na bardziej okrągłą i daje więcej możliwości skoku.",
					"Te cztery pola zmieniają też to, co jest osiągalne. Na planszy angielskiej możesz zostawić jedną kulkę. Tutaj, przy tym samym pustym polu na środku, nie."
				]
			},
			{
				title: "Dlaczego 2 kulki to najlepszy wynik",
				text: [
					"Pokoloruj pola wzdłuż przekątnych trzema kolorami. Na starcie na każdym kolorze leży 12 kulek. Jedna ostatnia kulka wymagałaby liczb, których z tego miejsca nie da się uzyskać."
				]
			},
			{
				title: "Wskazówki do planszy europejskiej",
				text: [
					"Celuj w dwie kulki, nie w jedną. Wtedy wiesz, że partia była idealna.",
					"Wcześnie wykorzystaj dodatkowe pola w rogach, dopóki ich kulki mają przez co skakać."
				]
			}
		],
		faq: [
			{
				q: "Czym różni się plansza angielska od europejskiej?",
				a: "Plansza angielska ma 33 pola, a europejska 37. Cztery dodatkowe pola leżą w wewnętrznych rogach krzyża."
			},
			{
				q: "Czy 2 kulki to idealna partia?",
				a: "Tak. Gdy na starcie puste jest środkowe pole, na planszy europejskiej nikt nie zostawi mniej niż dwóch kulek."
			}
		]
	},
	diamond: {
		title: "Samotnik romb: rozwiązanie, 41 pól",
		description: "Najlepsza partia na planszy w kształcie rombu z 41 polami: 38 skoków i 2 kulki na końcu. Prześledź każdy skok albo zagraj tutaj.",
		h1: "Jak rozwiązać samotnika na planszy Romb",
		answer: "Plansza Romb ma 41 pól i 40 kulek na starcie. Przy pustym środku najlepszy możliwy wynik to 2 kulki po 38 skokach. Jedna kulka jest niemożliwa. Poniżej widzisz każdy skok idealnej partii.",
		sections: [
			{
				title: "Plansza z trudnym brzegiem",
				text: [
					"Romb ma wzdłuż brzegu 16 pól, a przez kulkę leżącą na którymś z nich nigdy nie da się przeskoczyć. Każda kulka z brzegu musi sama wskoczyć do środka, i właśnie dlatego ta plansza jest trudna."
				]
			},
			{
				title: "Dlaczego 2 kulki to najlepszy wynik",
				text: [
					"Pokoloruj pola wzdłuż przekątnych trzema kolorami. Na starcie na kolorach leży 14, 14 i 12 kulek. Wszystkie trzy liczby są parzyste, a wtedy jedna kulka jest niemożliwa."
				]
			},
			{
				title: "Wskazówki do rombu",
				text: [
					"Jak najwcześniej wprowadzaj kulki z brzegu do środka.",
					"Nie opróżniaj środka zbyt szybko. Kulki z brzegu potrzebują czegoś, przez co mogą skoczyć."
				]
			}
		],
		faq: [
			{
				q: "Czy na planszy Romb można skończyć z jedną kulką?",
				a: "Nie, jeśli na starcie puste jest środkowe pole. Najlepszy możliwy wynik to 2 kulki."
			},
			{
				q: "Ile skoków ma idealna partia na planszy Romb?",
				a: "Potrzeba 38 skoków, aby z 40 kulek zostały 2."
			}
		]
	},
	plus: {
		title: "Samotnik na planszy Plus: rozwiązanie, 45 pól",
		description: "Jak rozwiązać samotnika na planszy w kształcie plusa z 45 polami: wszystkie 43 skoki od 44 kulek do 1 na środku. Śledź je albo zagraj.",
		h1: "Jak rozwiązać samotnika na planszy Plus",
		answer: "Plansza Plus ma 45 pól i 44 kulki na starcie. Można skończyć z jedną kulką na środku i potrzeba do tego 43 skoków. To największa z siedmiu plansz w Ellen, na której jedna kulka jest możliwa.",
		sections: [
			{
				title: "Plansza angielska z dłuższymi ramionami",
				text: [
					"Plus ma taki sam kształt jak plansza angielska, ale każde ramię ma długość trzech pól zamiast dwóch. To 12 pól i 12 skoków więcej.",
					"Niemiec Johann Christian Wiegleb opisał planszę z 45 polami w 1779 roku."
				]
			},
			{
				title: "Wskazówki do planszy Plus",
				text: [
					"Problemem są długie ramiona. Kulki z ich końców potrzebują dwóch lub więcej skoków, aby dotrzeć do środka, więc zajmij się nimi wcześnie.",
					"Opróżniaj po jednym ramieniu i zostawiaj kulki blisko środka dla ramion, które jeszcze czekają."
				]
			}
		],
		faq: [
			{
				q: "Czy na planszy Plus można skończyć z jedną kulką?",
				a: "Tak. Gdy na starcie puste jest środkowe pole, idealna partia po 43 skokach kończy się jedną kulką na środku."
			},
			{
				q: "Czy plansza Plus jest trudniejsza od angielskiej?",
				a: "Jest dłuższa. Plansza angielska wymaga 31 skoków, a Plus 43, więc łatwiej gdzieś popełnić błąd."
			}
		]
	},
	circle: {
		title: "Samotnik okrągły: rozwiązanie, 49 pól",
		description: "Najlepsza partia na okrągłej planszy z 49 polami: 46 skoków i 2 kulki na końcu. Zobacz każdy skok albo zagraj na tej planszy tutaj.",
		h1: "Jak rozwiązać samotnika na planszy Koło",
		answer: "Plansza Koło ma 49 pól i 48 kulek na starcie. Przy pustym środku najlepszy możliwy wynik to 2 kulki po 46 skokach. To największa plansza w Ellen i najdłuższa idealna partia.",
		sections: [
			{
				title: "Najdłuższa partia",
				text: [
					"Idealna partia na kole to 46 skoków, a na planszy angielskiej 31. Pośrodku jest dużo miejsca, więc początek wydaje się łatwy. O wyniku decyduje ostatnie 10 kulek."
				]
			},
			{
				title: "Dlaczego 2 kulki to najlepszy wynik",
				text: [
					"Pokoloruj pola wzdłuż przekątnych trzema kolorami. Na starcie na kolorach leży 18, 18 i 12 kulek. Wszystkie trzy liczby są parzyste, a wtedy jedna kulka jest niemożliwa."
				]
			},
			{
				title: "Wskazówki do koła",
				text: [
					"Wystają cztery pola: jedno u góry, jedno na dole i po jednym z boków. Kulka stamtąd może skoczyć tylko prosto do środka, więc wprowadź ją wcześnie.",
					"Najpierw graj przy brzegu i trzymaj kulki razem. Dwie grupy daleko od siebie rzadko się znów spotykają."
				]
			}
		],
		faq: [
			{
				q: "Czy na planszy Koło można skończyć z jedną kulką?",
				a: "Nie, jeśli na starcie puste jest środkowe pole. Najlepszy możliwy wynik to 2 kulki."
			},
			{
				q: "Ile skoków ma idealna partia na planszy Koło?",
				a: "Potrzeba 46 skoków, aby z 48 kulek zostały 2."
			}
		]
	},
	arrow: {
		title: "Samotnik strzałka: rozwiązanie, 29 pól",
		description: "Najlepsza partia na planszy w kształcie strzałki z 29 polami: 25 skoków i 3 kulki na końcu. Zobacz każdy skok albo zagraj tutaj.",
		h1: "Jak rozwiązać samotnika na planszy Strzałka",
		answer: "Plansza Strzałka ma 29 pól i 28 kulek na starcie. Najlepszy możliwy wynik to 3 kulki po 25 skokach. Sprawdziliśmy wszystkie pozycje, do jakich można dojść na tej planszy, i w żadnej nie ma mniej niż 3 kulek.",
		sections: [
			{
				title: "Mała, ale niełatwa",
				text: [
					"Strzałka to druga najmniejsza plansza w Ellen i jedyna, na której 3 kulki oznaczają idealną partię.",
					"W prawo wystaje linia czterech pól. Kulki na niej mogą skakać tylko wzdłuż linii, nigdy w górę ani w dół."
				]
			},
			{
				title: "Wskazówki do strzałki",
				text: [
					"Najpierw zadbaj o tę linię. Nasza idealna partia zaczyna się skokiem z linii na puste pole.",
					"Możliwe są tylko dwa pierwsze skoki: jeden z prawej i jeden z lewej.",
					"Uważaj na dwa ostre rogi po lewej. Tam przez kulkę nie da się przeskoczyć."
				]
			}
		],
		faq: [
			{
				q: "Czy na planszy Strzałka można skończyć z jedną kulką?",
				a: "Nie. Przy polu startowym używanym w Ellen najlepszy możliwy wynik to 3 kulki."
			},
			{
				q: "Skąd wiadomo, że 3 to najlepszy wynik?",
				a: "Nasz program sprawdził każdą pozycję, jaka może powstać na tej planszy. Żadna partia nie kończy się jedną ani dwiema kulkami."
			}
		]
	},
	impossible: {
		title: "Samotnik: dlaczego czasem nie zostanie jedna kulka",
		description: "Krótki dowód z trzema kolorami pokazuje, dlaczego na niektórych planszach nie da się zostawić 1 kulki. Z najlepszym wynikiem dla 7 plansz.",
		name: "Dlaczego jedna kulka bywa niemożliwa",
		h1: "Dlaczego na niektórych planszach nie zostanie jedna kulka",
		answer: "Na niektórych planszach do samotnika jedna ostatnia kulka jest niemożliwa, choćby grać najlepiej na świecie. Pokoloruj pola wzdłuż przekątnych trzema kolorami. Jeśli na wszystkich trzech leży na starcie parzysta liczba kulek, nigdy nie skończysz z jedną.",
		sections: [
			{
				title: "Dowód z trzema kolorami",
				text: [
					"Pokoloruj pola wzdłuż przekątnych: czerwony, zielony, niebieski, czerwony, zielony, niebieski. Każde trzy kolejne pola w linii mają teraz trzy różne kolory.",
					"Skok obejmuje trzy pola w linii. Dwa kolory tracą po jednej kulce, a trzeci jedną zyskuje. Dlatego przy każdym skoku wszystkie trzy liczby naraz zmieniają się z parzystych na nieparzyste lub odwrotnie.",
					"Jeśli na starcie wszystkie trzy liczby są parzyste, to zawsze są albo wszystkie parzyste, albo wszystkie nieparzyste. Jedna ostatnia kulka oznaczałaby jeden, zero i zero: jedną liczbę nieparzystą i dwie parzyste. To nie może się zdarzyć."
				]
			},
			{
				title: "Siedem plansz",
				text: [
					"Tabela pokazuje, ile kulek leży na starcie na każdym kolorze. Na planszach Europejska, Romb i Koło wszystkie trzy liczby są parzyste, więc 2 kulki to najlepsze, co można osiągnąć.",
					"Strzałka jest wyjątkiem. Kolory nie wykluczają jednej kulki, ale przeszukanie wszystkich pozycji pokazuje, że najlepszy wynik to 3."
				]
			}
		],
		faq: [
			{
				q: "Na których planszach może zostać jedna kulka?",
				a: "Przy polach startowych używanych w Ellen są to Trójkąt, Angielska i Plus. Na planszach Europejska, Romb i Koło zostają co najmniej 2 kulki, a na Strzałce 3."
			},
			{
				q: "Czy pole startowe ma znaczenie?",
				a: "Tak. Inne puste pole na starcie zmienia liczbę kulek na każdym kolorze, a to może zmienić najlepszy możliwy wynik."
			}
		],
		table: {
			colours: "Kulki na każdym kolorze",
			best: "Najmniej kulek, jakie możesz zostawić"
		}
	},
	daily: {
		title: "Samotnik online: codziennie nowa zagadka",
		description: "Zagraj w dzisiejszą zagadkę samotnika na drewnianej planszy, za darmo i bez konta. Codziennie nowa zagadka na jednej z siedmiu plansz.",
		name: "Zagadka dnia",
		h1: "Samotnik na każdy dzień",
		answer: "Codziennie czeka tu nowa zagadka samotnika. Data decyduje, którą z siedmiu plansz dostaniesz i które pola będą puste. Zagraj od razu w przeglądarce, za darmo i bez konta.",
		sections: [
			{
				title: "Jak działa zagadka dnia",
				text: [
					"Plansza zmienia się z dnia na dzień: Trójkąt, Strzałka, Angielska, Europejska, Romb, Plus albo Koło. Część kulek jest zdjęta już na starcie, więc każdy dzień wymaga nowego planu.",
					"Zasady są te same co zawsze. Przeskocz kulkę, zdejmij ją i zostaw jak najmniej kulek. Masz trzy podpowiedzi."
				]
			},
			{
				title: "Buduj serię w aplikacji",
				text: [
					"Ellen na iPhone'a też ma codzienną zagadkę. Liczy, ile dni z rzędu grasz, i działa bez internetu."
				]
			}
		],
		faq: [
			{
				q: "Kiedy pojawia się nowa zagadka?",
				a: "O północy twojego czasu. Strona korzysta z daty na twoim telefonie lub komputerze."
			},
			{
				q: "Czy zagadka dnia coś kosztuje?",
				a: "Nie. Jest darmowa tutaj i w aplikacji, bez reklam."
			}
		]
	},
	names: {
		title: "Samotnik: historia gry i jej nazwy na świecie",
		description: "Senku, Solo noble, Brainvita, Resta Um: jedna gra, wiele nazw. Zobacz, skąd pochodzi samotnik i jak nazywa się w innych krajach.",
		name: "Historia i nazwy",
		h1: "Historia samotnika i jego liczne nazwy",
		answer: "Samotnik ma ponad 300 lat. Pierwsze pewne ślady tej gry pochodzą z Francji z 1697 roku. Od tego czasu rozeszła się po całym świecie i niemal w każdym kraju nazywa się inaczej.",
		sections: [
			{
				title: "Od francuskiego dworu do twojego telefonu",
				text: [
					"W sierpniu 1697 roku francuskie czasopismo Mercure galant wydrukowało planszę, zasady i kilka zagadek. Rycina z tego samego roku przedstawia księżnę de Soubise z tą grą u boku.",
					"W 1710 roku o grze pisał matematyk Gottfried Wilhelm Leibniz. W 1779 roku Johann Christian Wiegleb opisał większą planszę z 45 polami.",
					"W 1912 roku Ernest Bergholt rozwiązał planszę angielską w 18 ruchach. W 1964 roku John Beasley udowodnił, że nie da się tego zrobić w mniejszej liczbie."
				]
			},
			{
				title: "Więzień z Bastylii",
				text: [
					"Popularna opowieść mówi, że grę wymyślił więzień Bastylii w Paryżu, aby zabić czas. To ładna historia, ale nie ma na nią żadnych dowodów."
				]
			},
			{
				title: "Jak nazywa się ta gra",
				text: [
					"Większość nazw mówi jedną z dwóch rzeczy: że gra się samemu albo że gra się pionkami lub kulkami umieszczanymi w polach. Oto niektóre z nich."
				]
			}
		],
		faq: [
			{
				q: "Czy Senku to to samo co samotnik?",
				a: "Tak. Senku to zwyczajowa nazwa po hiszpańsku. Zasady są takie same."
			},
			{
				q: "Czy samotnik to to samo co karciany pasjans?",
				a: "Nie. Po angielsku obie gry nazywają się solitaire, bo gra się w nie w pojedynkę. W samotnika gra się pionkami lub kulkami na planszy z polami."
			}
		],
		table: {
			country: "Kraj",
			name: "Nazwa"
		}
	}
} satisfies Guides;

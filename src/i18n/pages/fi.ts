import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Ratkaisu",
		solutionTitle: "Täydellinen peli hyppy hypyltä",
		howToRead: "Laske rivit ylhäältä ja kolot vasemmalta. Napauta hyppyä, niin näet laudan sen jälkeen.",
		step: "Rivi {r1}, kolo {h1} → rivi {r2}, kolo {h2}",
		at: "Hyppy {n}/{total}",
		next: "Seuraava hyppy",
		back: "Edellinen",
		facts: "Lauta numeroina",
		holes: "Koloja",
		marbles: "Kuulia alussa",
		empty: "Tyhjä kolo alussa",
		hole: "Rivi {row}, kolo {hole}",
		best: "Vähimmillään jääviä kuulia",
		jumps: "Hyppyjä täydellisessä pelissä",
		board: "Lauta",
		questions: "Kysymyksiä",
		more: "Lisää lautapasianssista",
		allBoards: "Ratkaisut kaikkiin seitsemään lautaan",
		updated: "Päivitetty {date}",
		source: "Lähde: Wikipedia",
		appLanguages: "Itse sovellus on englannin-, saksan-, espanjan-, ranskan- ja hollanninkielinen."
	},
	rules: {
		title: "Lautapasianssin säännöt ja vinkit",
		description: "Lautapasianssin säännöt kolmessa vaiheessa, vinkit, joilla saat jäämään vähemmän kuulia, ja puulauta, jolla voit harjoitella tässä.",
		name: "Näin pelataan",
		h1: "Näin pelaat lautapasianssia",
		answer: "Lautapasianssi on yhden pelaajan lautapeli. Hyppää kuulalla viereisen kuulan yli tyhjään koloon ja poista kuula, jonka yli hyppäsit. Jatka, kunnes yksikään kuula ei voi hypätä. Tavoitteena on, että kuulia jää mahdollisimman vähän.",
		sections: [
			{
				title: "Säännöt",
				text: [
					"Kaikissa koloissa yhtä lukuun ottamatta on kuula. Kuulalla voi hypätä vain aivan vieressä olevan kuulan yli, ja vain kun sen takana oleva kolo on tyhjä.",
					"Hypätään suoraan, ei koskaan kulman ympäri. Ruutulaudoilla hypätään ylös, alas, vasemmalle ja oikealle. Kolmiolaudalla voi hypätä kaikkiin kolmeen suuntaan.",
					"Jokainen hyppy poistaa täsmälleen yhden kuulan. Peli päättyy, kun yksikään kuula ei voi hypätä."
				]
			},
			{
				title: "Näin saat jäämään vähemmän kuulia",
				text: [
					"Etene reunoilta kohti keskustaa. Yksin reunalle jäänyttä kuulaa on vaikea saada takaisin peliin.",
					"Tyhjennä nurkat aikaisin. Nurkassa olevan kuulan yli ei voi hypätä, joten sen täytyy hypätä itse pois.",
					"Tee yksi laudan osa valmiiksi ennen seuraavaa, ja mieti kaksi hyppyä eteenpäin ennen kuin siirrät.",
					"Kumoa-painike on hyvä opettaja. Kun jumiudut, palaa viimeiseen kohtaan, jossa sinulla oli vaihtoehtoja."
				]
			},
			{
				title: "Millä laudalla kannattaa aloittaa?",
				text: [
					"Aloita kolmiosta. Siinä on 15 koloa, ja täydellisessä pelissä on 13 hyppyä. Kokeile sitten klassista englantilaista lautaa, jossa on 33 koloa ja 31 hyppyä."
				]
			}
		],
		faq: [
			{
				q: "Saako lautapasianssissa hypätä vinosti?",
				a: "Ei ruutulaudoilla, kuten englantilaisella, joilla hypätään ylös, alas, vasemmalle tai oikealle. Kolmiolaudalla voi hypätä kahden vinon sivun suuntaisesti ja rivejä pitkin."
			},
			{
				q: "Milloin peli on voitettu?",
				a: "Olet voittanut, kun jäljellä on yksi kuula. Laudoilla, joilla se on mahdotonta, parhaasta pelistä jää kaksi tai kolme kuulaa."
			}
		]
	},
	triangle: {
		title: "Kolmiopasianssi: ratkaisu 13 hypyllä",
		description: "Näin voitat 15 kolon kolmiopasianssin: kaikki 13 hyppyä, paras aloituskolo ja lauta, jolla voit kokeilla itse.",
		h1: "Näin ratkaiset kolmiopasianssin",
		answer: "Kun ylin kolo on tyhjä, 15 kolon kolmiopasianssin voi voittaa 13 hypyllä. Jokainen hyppy poistaa yhden kuulan, joten 14 kuulasta jää yksi. Seuraa alla olevia 13 hyppyä tai kokeile ensin itse.",
		sections: [
			{
				title: "Kuinka vaikea kolmio on?",
				text: [
					"Laskimme kaikki mahdolliset pelit. Kun ylin kolo on tyhjä, erilaisia pelejä on 568 630, ja niistä 29 760 päättyy yhteen kuulaan. Se on noin 1 peli 19:stä.",
					"Huonoimmassa tapauksessa jumiudut niin, että jäljellä on 8 kuulaa."
				]
			},
			{
				title: "Paras aloituskolo",
				text: [
					"Voit voittaa mistä tahansa aloituskolosta, mutta toiset ovat paljon armollisempia kuin toiset. Sivun keskeltä voittavia pelejä on eniten, noin 1 peli 13:sta. Laudan keskellä olevat kolme koloa ovat vaikeimmat: vain noin 1 peli 89:stä päättyy yhteen kuulaan."
				]
			},
			{
				title: "Vinkit kolmioon",
				text: [
					"Kaksi mahdollista ensimmäistä hyppyä ovat toistensa peilikuvia, joten ei ole väliä, kumman valitset.",
					"Siirrä kuulat pois kolmesta nurkasta. Siellä niiden yli ei voi hypätä."
				]
			}
		],
		faq: [
			{
				q: "Voiko kolmiopasianssin aina voittaa?",
				a: "Voit voittaa mistä tahansa aloituskolosta, mutta et mistä tahansa tilanteesta. Yksikin väärä hyppy voi tehdä yhteen kuulaan pääsemisen mahdottomaksi."
			},
			{
				q: "Mihin viimeinen kuula jää?",
				a: "Kun ylin kolo on tyhjä alussa, viimeinen kuula voi jäädä vain neljään koloon: ylimpään, alimman rivin keskelle tai rivin 4 jompaankumpaan päähän."
			}
		],
		table: {
			start: "Tyhjä kolo alussa",
			games: "Mahdollisia pelejä",
			wins: "Päättyy yhteen kuulaan",
			corner: "Nurkka",
			next: "Nurkan vieressä",
			side: "Sivun keskellä",
			centre: "Yksi kolmesta keskikolosta"
		}
	},
	english: {
		title: "Lautapasianssin ratkaisu: 32 kuulasta 1",
		description: "Englantilaisen 33 kolon lautapasianssin ratkaisu: kaikki 31 hyppyä, 32 kuulasta yhteen keskellä. Käy ne läpi tai pelaa itse.",
		h1: "Näin ratkaiset englantilaisen lautapasianssin",
		answer: "Englantilaisessa lautapasianssissa on 33 koloa, ja alussa on 32 kuulaa ja tyhjä kolo keskellä. Täydellisessä pelissä on 31 hyppyä, ja lopuksi keskelle jää yksi kuula. Tässä ovat kaikki 31 hyppyä järjestyksessä.",
		sections: [
			{
				title: "Klassinen lauta",
				text: [
					"Englantilainen lauta on risti, jonka jokainen sakara on kolmen kolon levyinen. Useimmat ajattelevat juuri tätä lautaa, kun puhutaan lautapasianssista.",
					"Lauta näyttää samalta joka suunnasta, joten neljä mahdollista ensimmäistä hyppyä ovat oikeastaan yksi ja sama."
				]
			},
			{
				title: "Mihin viimeinen kuula voi jäädä",
				text: [
					"Kun keskikolo on tyhjä alussa, viimeinen yksinäinen kuula voi jäädä vain viiteen koloon: keskelle tai jonkin neljän sakaran uloimman rivin keskikoloon."
				]
			},
			{
				title: "Vinkit englantilaiseen lautaan",
				text: [
					"Tyhjennä yksi sakara kerrallaan ja jätä keskelle muutama kuula auttamaan muita ulos.",
					"Sakaran nurkassa olevan kuulan yli ei voi koskaan hypätä. Sen täytyy hypätä itse pois, joten siirrä se, kun sillä on vielä naapuri."
				]
			}
		],
		faq: [
			{
				q: "Mikä on lyhin ratkaisu?",
				a: "Hyppyjä on aina 31. Jos samalla kuulalla peräkkäin tehdyt hypyt lasketaan yhdeksi siirroksi, lyhimmässä ratkaisussa on 18 siirtoa. Ernest Bergholt löysi sen vuonna 1912, ja John Beasley todisti vuonna 1964, ettei lyhyempää ole."
			},
			{
				q: "Miksi hyppyjä tarvitaan 31?",
				a: "Jokainen hyppy poistaa yhden kuulan. Jotta 32 kuulasta jäisi yksi, niitä on poistettava 31."
			}
		]
	},
	european: {
		title: "Eurooppalainen lautapasianssi: ratkaisu, 37 koloa",
		description: "Eurooppalaisen eli ranskalaisen 37 kolon laudan paras peli: 34 hyppyä, joista jää kaksi kuulaa, ja miksi yhteen ei pääse.",
		h1: "Näin ratkaiset eurooppalaisen lautapasianssin",
		answer: "Eurooppalaisella eli ranskalaisella laudalla on 37 koloa. Kun keskikolo on tyhjä, yhteen kuulaan ei voi koskaan päästä. Paras mahdollinen tulos on kaksi kuulaa, ja siihen tarvitaan 34 hyppyä. Tässä ne ovat yksi kerrallaan.",
		sections: [
			{
				title: "Neljä koloa enemmän kuin englantilaisella laudalla",
				text: [
					"Eurooppalainen lauta on englantilainen risti, jonka jokaisessa neljässä sisänurkassa on yksi lisäkolo. Se näyttää pyöreämmältä, ja siinä voi hypätä useammalla tavalla.",
					"Nuo neljä koloa muuttavat myös sen, mikä on mahdollista. Englantilaisella laudalla voi päätyä yhteen kuulaan. Tällä laudalla ei voi, vaikka tyhjä kolo on samassa kohdassa keskellä."
				]
			},
			{
				title: "Miksi kaksi kuulaa on paras tulos",
				text: [
					"Väritä kolot vinoriveittäin kolmella värillä. Alussa kullakin värillä on 12 kuulaa. Yksi viimeinen kuula vaatisi lukuja, joihin siitä tilanteesta ei voi koskaan päästä."
				]
			},
			{
				title: "Vinkit eurooppalaiseen lautaan",
				text: [
					"Tähtää kahteen kuulaan, älä yhteen. Silloin tiedät, milloin olet pelannut täydellisen pelin.",
					"Käytä ylimääräiset nurkkakolot aikaisin, kun niissä olevilla kuulilla on vielä naapureita, joiden yli hypätä."
				]
			}
		],
		faq: [
			{
				q: "Mitä eroa on englantilaisella ja eurooppalaisella laudalla?",
				a: "Englantilaisella laudalla on 33 koloa ja eurooppalaisella 37. Neljä lisäkoloa ovat ristin sisänurkissa."
			},
			{
				q: "Onko kaksi kuulaa täydellinen peli?",
				a: "Kyllä. Kun keskikolo on tyhjä alussa, kukaan ei voi päästä eurooppalaisella laudalla alle kahden kuulan."
			}
		]
	},
	diamond: {
		title: "Vinoneliöpasianssi: ratkaisu, 41 koloa",
		description: "Paras peli 41 kolon vinoneliölaudalla: 38 hyppyä, joista jää kaksi kuulaa. Seuraa jokaista hyppyä tai pelaa itse tässä.",
		h1: "Näin ratkaiset vinoneliöpasianssin",
		answer: "Vinoneliölaudalla on 41 koloa ja alussa 40 kuulaa. Kun keskikolo on tyhjä, paras mahdollinen tulos on kaksi kuulaa 38 hypyn jälkeen. Yhteen kuulaan ei pääse. Alla näet täydellisen pelin jokaisen hypyn.",
		sections: [
			{
				title: "Lauta, jonka reuna on hankala",
				text: [
					"Vinoneliön reunalla on 16 koloa, eikä yhdessäkään niistä olevan kuulan yli voi koskaan hypätä. Jokaisen reunakuulan täytyy hypätä itse sisään, ja siksi lauta on vaikea."
				]
			},
			{
				title: "Miksi kaksi kuulaa on paras tulos",
				text: [
					"Väritä kolot vinoriveittäin kolmella värillä. Alussa väreillä on 14, 14 ja 12 kuulaa. Kaikki kolme lukua ovat parillisia, eikä siitä voi päästä yhteen kuulaan."
				]
			},
			{
				title: "Vinkit vinoneliöön",
				text: [
					"Tuo kuulat reunalta sisään niin aikaisin kuin voit.",
					"Älä tyhjennä keskustaa liian nopeasti. Reunan kuulat tarvitsevat jotain, minkä yli hypätä."
				]
			}
		],
		faq: [
			{
				q: "Voiko vinoneliölaudalla päätyä yhteen kuulaan?",
				a: "Ei, kun keskikolo on tyhjä alussa. Paras mahdollinen tulos on kaksi kuulaa."
			},
			{
				q: "Montako hyppyä täydellisessä vinoneliöpelissä on?",
				a: "40 kuulasta kahteen tarvitaan 38 hyppyä."
			}
		]
	},
	plus: {
		title: "Pluspasianssi: ratkaisu, 45 koloa",
		description: "Näin ratkaiset 45 kolon pluslaudan: kaikki 43 hyppyä 44 kuulasta yhteen keskellä. Seuraa ratkaisua tai pelaa itse.",
		h1: "Näin ratkaiset pluspasianssin",
		answer: "Pluslaudalla on 45 koloa ja alussa 44 kuulaa. Voit päätyä yhteen kuulaan keskellä, ja siihen tarvitaan 43 hyppyä. Se on suurin Ellenin seitsemästä laudasta, jolla yhteen kuulaan voi päästä.",
		sections: [
			{
				title: "Englantilainen lauta pidemmillä sakaroilla",
				text: [
					"Pluslaudalla on sama muoto kuin englantilaisella, mutta jokainen sakara on kolmen kolon pituinen kahden sijaan. Siitä tulee 12 koloa ja 12 hyppyä lisää.",
					"Saksalainen Johann Christian Wiegleb kuvaili 45 kolon laudan vuonna 1779."
				]
			},
			{
				title: "Vinkit pluslautaan",
				text: [
					"Pitkät sakarat ovat ongelma. Uloimmat kuulat tarvitsevat vähintään kaksi hyppyä päästäkseen keskelle, joten aloita niistä aikaisin.",
					"Ota yksi sakara kerrallaan ja jätä keskustan lähelle kuulia niitä sakaroita varten, joita et ole vielä tyhjentänyt."
				]
			}
		],
		faq: [
			{
				q: "Voiko pluslaudalla päätyä yhteen kuulaan?",
				a: "Kyllä. Kun keskikolo on tyhjä alussa, täydellisen pelin lopuksi keskelle jää 43 hypyn jälkeen yksi kuula."
			},
			{
				q: "Onko pluslauta vaikeampi kuin englantilainen?",
				a: "Se on pidempi. Englantilaisella laudalla on 31 hyppyä ja pluslaudalla 43, joten virheen paikkoja on enemmän."
			}
		]
	},
	circle: {
		title: "Ympyräpasianssi: ratkaisu, 49 koloa",
		description: "Paras peli pyöreällä 49 kolon laudalla: 46 hyppyä, joista jää kaksi kuulaa. Katso jokainen hyppy tai pelaa lautaa tässä.",
		h1: "Näin ratkaiset ympyräpasianssin",
		answer: "Ympyrälaudalla on 49 koloa ja alussa 48 kuulaa. Kun keskikolo on tyhjä, paras mahdollinen tulos on kaksi kuulaa 46 hypyn jälkeen. Se on Ellenin suurin lauta ja pisin täydellinen peli.",
		sections: [
			{
				title: "Pisin peli",
				text: [
					"Täydellisessä ympyräpelissä on 46 hyppyä, englantilaisella laudalla 31. Keskellä on paljon tilaa, joten alku tuntuu helpolta. Viimeiset 10 kuulaa ratkaisevat pelin."
				]
			},
			{
				title: "Miksi kaksi kuulaa on paras tulos",
				text: [
					"Väritä kolot vinoriveittäin kolmella värillä. Alussa väreillä on 18, 18 ja 12 kuulaa. Kaikki kolme lukua ovat parillisia, eikä siitä voi päästä yhteen kuulaan."
				]
			},
			{
				title: "Vinkit ympyrään",
				text: [
					"Neljä koloa törröttää ulos: yksi ylhäällä, yksi alhaalla ja yksi kummallakin sivulla. Sieltä kuula voi hypätä vain suoraan sisään, joten tuo se sisään aikaisin.",
					"Kierrä ensin reunaa pitkin ja pidä kuulat yhdessä. Kaksi kaukana toisistaan olevaa ryhmää kohtaa harvoin uudelleen."
				]
			}
		],
		faq: [
			{
				q: "Voiko ympyrälaudalla päätyä yhteen kuulaan?",
				a: "Ei, kun keskikolo on tyhjä alussa. Paras mahdollinen tulos on kaksi kuulaa."
			},
			{
				q: "Montako hyppyä täydellisessä ympyräpelissä on?",
				a: "48 kuulasta kahteen tarvitaan 46 hyppyä."
			}
		]
	},
	arrow: {
		title: "Nuolipasianssi: ratkaisu, 29 koloa",
		description: "Paras peli 29 kolon nuolilaudalla: 25 hyppyä, joista jää kolme kuulaa. Katso jokainen hyppy tai pelaa lautaa tässä.",
		h1: "Näin ratkaiset nuolipasianssin",
		answer: "Nuolilaudalla on 29 koloa ja alussa 28 kuulaa. Paras mahdollinen tulos on kolme kuulaa 25 hypyn jälkeen. Kävimme läpi kaikki tilanteet, joihin laudalla voi päätyä, eikä yhdessäkään ole alle kolmea kuulaa.",
		sections: [
			{
				title: "Pieni, mutta ei helppo",
				text: [
					"Nuoli on Ellenin toiseksi pienin lauta ja ainoa, jolla kolme kuulaa on täydellinen peli.",
					"Yksittäinen neljän kolon rivi työntyy oikealle. Siellä olevat kuulat voivat hypätä vain riviä pitkin, eivät koskaan ylös tai alas."
				]
			},
			{
				title: "Vinkit nuoleen",
				text: [
					"Hoida rivi ensin. Täydellinen pelimme alkaa hypyllä riviltä tyhjään koloon.",
					"Mahdollisia ensimmäisiä hyppyjä on vain kaksi: yksi oikealta ja yksi vasemmalta.",
					"Varo kahta terävää nurkkaa vasemmalla. Siellä olevan kuulan yli ei voi hypätä."
				]
			}
		],
		faq: [
			{
				q: "Voiko nuolilaudalla päätyä yhteen kuulaan?",
				a: "Ei. Ellenin käyttämällä aloituskololla paras mahdollinen tulos on kolme kuulaa."
			},
			{
				q: "Mistä tiedätte, että kolme on paras?",
				a: "Ratkaisuohjelmamme kävi läpi kaikki tilanteet, joita laudalle voi syntyä. Yksikään peli ei pääty yhteen tai kahteen kuulaan."
			}
		]
	},
	impossible: {
		title: "Miksi aina ei voi päästä yhteen kuulaan",
		description: "Lyhyt kolmen värin todistus näyttää, miksi joillakin lautapasianssin laudoilla ei voi päätyä yhteen kuulaan. Mukana seitsemän lautaa.",
		name: "Miksi yksi kuula on joskus mahdoton",
		h1: "Miksi joillakin laudoilla ei voi koskaan päätyä yhteen kuulaan",
		answer: "Joillakin laudoilla yhteen kuulaan on mahdoton päästä, pelasit kuinka hyvin tahansa. Väritä kolot vinoriveittäin kolmella värillä. Jos kaikilla kolmella värillä on alussa parillinen määrä kuulia, et voi koskaan päätyä yhteen.",
		sections: [
			{
				title: "Kolmen värin todistus",
				text: [
					"Väritä kolot vinoriveittäin: punainen, vihreä, sininen, punainen, vihreä, sininen. Nyt kolme peräkkäistä koloa samalla suoralla ovat aina eriväriset.",
					"Hyppy käyttää kolme koloa samalta suoralta. Kaksi väriä menettää yhden kuulan ja kolmas saa yhden. Siksi jokaisella hypyllä kaikki kolme lukua vaihtuvat yhtä aikaa parillisen ja parittoman välillä.",
					"Jos kaikki kolme lukua ovat alussa parillisia, ne ovat aina joko kaikki parillisia tai kaikki parittomia. Yksi viimeinen kuula tarkoittaisi lukuja 1, 0 ja 0: yksi pariton ja kaksi parillista. Niin ei voi koskaan käydä."
				]
			},
			{
				title: "Seitsemän lautaa",
				text: [
					"Taulukko näyttää, montako kuulaa kullakin värillä on alussa. Eurooppalaisella, vinoneliö- ja ympyrälaudalla kaikki kolme lukua ovat parillisia, joten kaksi kuulaa on parasta, mihin voi päästä.",
					"Nuoli on erikoistapaus. Värit eivät sulje pois yhtä kuulaa, mutta kaikkien tilanteiden läpikäynti osoittaa, että kolme on paras tulos."
				]
			}
		],
		faq: [
			{
				q: "Millä laudoilla voi päätyä yhteen kuulaan?",
				a: "Ellenin aloituskoloilla kolmiolaudalla, englantilaisella ja pluslaudalla voi päätyä yhteen kuulaan. Eurooppalaisella, vinoneliö- ja ympyrälaudalla jää parhaimmillaan kaksi ja nuolilaudalla kolme."
			},
			{
				q: "Onko aloituskololla väliä?",
				a: "Kyllä. Jos alussa tyhjä kolo on eri paikassa, kunkin värin kuulamäärä muuttuu, ja se voi muuttaa parasta mahdollista tulosta."
			}
		],
		table: {
			colours: "Kuulia kullakin värillä",
			best: "Vähimmillään jääviä kuulia"
		}
	},
	daily: {
		title: "Päivän lautapasianssi: uusi pulma joka päivä",
		description: "Pelaa päivän lautapasianssia puulaudalla ilmaiseksi ja ilman tiliä. Uusi pulma joka päivä yhdellä seitsemästä laudasta.",
		name: "Päivän pulma",
		h1: "Päivän lautapasianssi",
		answer: "Täällä on uusi lautapasianssipulma joka päivä. Päivämäärä ratkaisee, minkä seitsemästä laudasta saat ja mitkä kolot ovat tyhjiä. Pelaa suoraan selaimessa, ilmaiseksi ja ilman tiliä.",
		sections: [
			{
				title: "Näin päivän pulma toimii",
				text: [
					"Lauta vaihtuu päivästä toiseen: kolmio, nuoli, englantilainen, eurooppalainen, vinoneliö, plus tai ympyrä. Osa kuulista on jo poissa, kun aloitat, joten joka päivä tarvitaan uusi suunnitelma.",
					"Säännöt ovat samat kuin aina. Hyppää kuulan yli, ota se pois ja jätä jäljelle niin vähän kuin pystyt. Saat kolme vihjettä."
				]
			},
			{
				title: "Kerrytä putkea sovelluksessa",
				text: [
					"Myös iPhonen Ellenissä on päivän pulma. Sovellus laskee, monenako päivänä peräkkäin olet pelannut, ja se toimii ilman nettiä."
				]
			}
		],
		faq: [
			{
				q: "Milloin uusi pulma ilmestyy?",
				a: "Keskiyöllä siellä, missä olet. Sivu käyttää oman puhelimesi tai tietokoneesi päivämäärää."
			},
			{
				q: "Maksaako päivän pulma jotain?",
				a: "Ei. Se on ilmainen sekä täällä että sovelluksessa, eikä siinä ole mainoksia."
			}
		]
	},
	names: {
		title: "Lautapasianssin historia ja nimet maailmalla",
		description: "Senku, Solo noble, Brainvita, Resta Um: yksi peli, monta nimeä. Lue, mistä lautapasianssi on peräisin ja miksi sitä kutsutaan muualla.",
		name: "Historia ja nimet",
		h1: "Lautapasianssin historia ja monet nimet",
		answer: "Lautapasianssi on yli 300 vuotta vanha peli. Ensimmäiset varmat jäljet siitä ovat Ranskasta vuodelta 1697. Sittemmin peli on levinnyt ympäri maailmaa, ja sillä on eri nimi melkein joka maassa.",
		sections: [
			{
				title: "Ranskan hovista puhelimeesi",
				text: [
					"Elokuussa 1697 ranskalainen Mercure galant -lehti painoi laudan, säännöt ja muutamia pulmia. Samalta vuodelta peräisin oleva kaiverrus esittää Soubisen prinsessan peli vierellään.",
					"Vuonna 1710 matemaatikko Gottfried Wilhelm Leibniz kirjoitti pelistä. Vuonna 1779 Johann Christian Wiegleb kuvaili suuremman, 45 kolon laudan.",
					"Vuonna 1912 Ernest Bergholt ratkaisi englantilaisen laudan 18 siirrolla. Vuonna 1964 John Beasley todisti, ettei kukaan voi tehdä sitä vähemmillä."
				]
			},
			{
				title: "Bastiljin vanki",
				text: [
					"Suositun tarinan mukaan Pariisin Bastiljiin teljetty vanki keksi pelin ajan kuluksi. Tarina on hyvä, mutta siitä ei ole todisteita."
				]
			},
			{
				title: "Miksi peliä kutsutaan",
				text: [
					"Useimmat nimet kertovat toisen kahdesta asiasta: että peliä pelataan yksin, tai että sitä pelataan tapeilla tai kuulilla koloissa. Tässä muutamia niistä."
				]
			}
		],
		faq: [
			{
				q: "Onko Senku sama peli kuin lautapasianssi?",
				a: "Kyllä. Senku on tavallinen nimi espanjaksi. Säännöt ovat samat."
			},
			{
				q: "Onko lautapasianssi sama kuin korttipasianssi?",
				a: "Ei. Nimi on samankaltainen, koska molempia pelataan yksin. Lautapasianssia pelataan kuulilla tai tapeilla laudalla, jossa on koloja."
			}
		],
		table: {
			country: "Maa",
			name: "Nimi"
		}
	}
} satisfies Guides;

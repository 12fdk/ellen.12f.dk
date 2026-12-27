import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Çözüm",
		solutionTitle: "Adım adım mükemmel oyun",
		howToRead: "Sıraları üstten, delikleri soldan say. Bir atlamaya dokunarak tahtanın sonraki halini gör.",
		step: "{r1}. sıra, {h1}. delikten {r2}. sıra, {h2}. deliğe",
		at: "{total} atlamadan {n}. atlama",
		next: "Sonraki atlama",
		back: "Geri",
		facts: "Tahta rakamlarla",
		holes: "Delikler",
		marbles: "Başlangıçtaki bilyeler",
		empty: "Başlangıçtaki boş delik",
		hole: "{row}. sıra, {hole}. delik",
		best: "Bırakabileceğin en az bilye",
		jumps: "Mükemmel oyundaki atlama sayısı",
		board: "Tahta",
		questions: "Sorular",
		more: "Solo Test hakkında daha fazla",
		allBoards: "7 tahtanın tamamının çözümleri",
		updated: "Güncellendi: {date}",
		source: "Kaynak: Wikipedia",
		appLanguages: "Uygulamanın kendisi İngilizce, Almanca, İspanyolca, Fransızca ve Hollandaca dillerindedir."
	},
	rules: {
		title: "Solo Test nasıl oynanır: kurallar ve ipuçları",
		description: "3 adımda Solo Test kuralları, daha az bilye bırakmana yarayan ipuçları ve hemen burada alıştırma yapabileceğin ahşap bir tahta.",
		name: "Nasıl oynanır",
		h1: "Solo Test nasıl oynanır",
		answer: "Solo Test 1 kişilik bir tahta oyunudur. Bir bilyeyi yanındaki bilyenin üzerinden boş deliğe taşı ve üzerinden atladığın bilyeyi al. Hiçbir bilye atlayamayana kadar devam et. Amaç olabildiğince az bilye bırakmaktır.",
		sections: [
			{
				title: "Kurallar",
				text: [
					"Bir tanesi hariç her delikte bir bilye var. Bir bilye yalnızca hemen yanındaki bir bilyenin üzerinden atlayabilir ve o bilyenin arkasındaki delik boş olmalıdır.",
					"Düz bir çizgide atlarsın, asla köşe dönerek atlayamazsın. Kare tahtalarda yukarı, aşağı, sağa ve sola atlarsın. Üçgen tahtada 3 yönün hepsinde atlayabilirsin.",
					"Her atlamada tam olarak 1 bilye tahtadan alınır. Hiçbir bilye atlayamadığında oyun biter."
				]
			},
			{
				title: "Daha az bilye bırakmak için ipuçları",
				text: [
					"Kenardan ortaya doğru oyna. Kenarda tek başına kalan bir bilyeyi geri getirmek zordur.",
					"Köşeleri erken boşalt. Bir köşedeki bilyenin üzerinden hiçbir bilye atlayamaz, bu yüzden o bilyenin kendisi atlayıp çıkmalıdır.",
					"Tahtanın bir bölümünü bitirmeden diğerine başlama ve hamle yapmadan önce 2 atlama sonrasını düşün.",
					"Geri al düğmesi iyi bir öğretmendir. Sıkıştığında, seçim hakkının olduğu son noktaya geri dön."
				]
			},
			{
				title: "Hangi tahtayla başlamalı",
				text: [
					"Üçgen tahtayla başla. 15 deliği var ve mükemmel oyun 13 atlama sürer. Sonra klasik tahta olan, 33 delikli ve 31 atlamalı İngiliz tahtasını dene."
				]
			}
		],
		faq: [
			{
				q: "Solo Test'te çapraz atlamak mümkün mü?",
				a: "İngiliz gibi kare tahtalarda mümkün değil, orada yukarı, aşağı, sağa ya da sola atlarsın. Üçgen tahtada 2 eğik kenar boyunca ve sıralar boyunca atlayabilirsin."
			},
			{
				q: "Ne zaman kazanmış olursun?",
				a: "1 bilye kaldığında kazanırsın. Bunun mümkün olmadığı tahtalarda en iyi oyun 2 ya da 3 bilye bırakır."
			}
		]
	},
	triangle: {
		title: "Üçgen Solo Test: 13 atlamada çözüm",
		description: "15 delikli Üçgen Solo Test nasıl kazanılır: 13 atlamanın tamamı, başlamak için en iyi delik ve kendin deneyebileceğin bir tahta.",
		h1: "Üçgen Solo Test nasıl çözülür",
		answer: "Üstteki delik boşken, 15 delikli Üçgen Solo Test'i 13 atlamada kazanabilirsin. Her atlamada 1 bilye tahtadan alınır, böylece 14 bilye 1 bilyeye iner. Aşağıdaki 13 atlamayı takip et ya da önce tahtada oyna.",
		sections: [
			{
				title: "Üçgen ne kadar zor?",
				text: [
					"Her olası oyunu saydık. Üstteki delik boşken 568.630 farklı oyun var ve bunların 29.760 tanesi 1 bilye ile bitiyor. Bu yaklaşık 19'da 1 demek.",
					"Oradan başlayınca en kötü ihtimalle 8 bilye ile sıkışıp kalırsın."
				]
			},
			{
				title: "Başlamak için en iyi delik",
				text: [
					"Her başlangıç deliğinden kazanabilirsin ama bazıları çok daha kolaydır. Bir kenarın ortası en çok kazanma imkânı verir, yaklaşık 13 oyundan 1'i. Tahtanın ortasındaki 3 delik ise en zordur: yalnızca yaklaşık 89 oyundan 1'i 1 bilye ile biter."
				]
			},
			{
				title: "Üçgen için ipuçları",
				text: [
					"İlk 2 atlama birbirinin aynasıdır, yani hangisini seçtiğinin önemi yoktur.",
					"3 köşedeki bilyeleri tahtadan çıkar. Oradayken üzerlerinden atlanamaz."
				]
			}
		],
		faq: [
			{
				q: "Üçgen Solo Test her zaman kazanılır mı?",
				a: "Her başlangıç deliğinden kazanabilirsin ama her konumdan kazanamazsın. 1 yanlış atlama, 1 bilye ile bitirmeyi imkânsız yapabilir."
			},
			{
				q: "Son bilye hangi delikte biter?",
				a: "Tepedeki deliği boş bırakarak başlarsan son bilye sadece 4 delikte biter: üst delik, alt sıranın ortası ya da 4. sıranın iki ucundan biri."
			}
		],
		table: {
			start: "Başlangıçtaki boş delik",
			games: "Olası oyunlar",
			wins: "1 bilye ile bitirme",
			corner: "Bir köşe",
			next: "Köşenin yanı",
			side: "Bir kenarın ortası",
			centre: "3 merkez delikten biri"
		}
	},
	english: {
		title: "Solo Test çözümü: 32 bilyeden 1 bilyeye",
		description: "33 delikli İngiliz Solo Test çözümü: 31 atlama, 32 bilyeden ortada 1 bilyeye. Adım adım izle ya da kendin oyna.",
		h1: "İngiliz Solo Test nasıl çözülür",
		answer: "İngiliz tahtasında 33 delik vardır; oyun ortadaki delik boşken 32 bilye ile başlar. Mükemmel bir oyun 31 atlama sürer ve ortada 1 bilye ile biter. İşte sırasıyla 31 atlama.",
		sections: [
			{
				title: "Klasik tahta",
				text: [
					"İngiliz tahta, kolları 3 delik genişliğinde olan bir haçtır. Solo Test denince çoğu insanın aklına gelen tahtadır.",
					"Tahta 4 taraftan da aynı görünür, yani 4 olası ilk atlama aslında aynıdır."
				]
			},
			{
				title: "Son bilye nerede biter",
				text: [
					"Ortadaki delik boş başlarsa son bilye sadece 5 delikte biter: orta delik ya da 4 kolun birinin uç kısmındaki orta delik."
				]
			},
			{
				title: "İngiliz tahtası için ipuçları",
				text: [
					"Kolları teker teker boşalt ve diğerlerine yardım edecek birkaç bilyeyi ortada tut.",
					"Bir kolun köşesindeki bilye üzerinden asla atlanamaz. Kendisi atlayarak çıkmalıdır, o yüzden henüz komşusu varken oynat."
				]
			}
		],
		faq: [
			{
				q: "En kısa çözüm nedir?",
				a: "Her zaman 31 atlama sürer. Aynı bilyeyle arka arkaya yapılan birkaç atlama 1 hamle sayılırsa en kısa çözüm 18 hamledir. Ernest Bergholt 1912'de buldu, John Beasley 1964'te daha kısa bir çözümün olmadığını kanıtladı."
			},
			{
				q: "Neden 31 atlama sürer?",
				a: "Her atlama 1 bilyeyi tahtadan alır. 32 bilyeden 1 bilyeye inmek için 31 bilyeyi alman gerekir."
			}
		]
	},
	european: {
		title: "Avrupa Solo Test çözümü: 37 delik",
		description: "37 delikli Avrupa tahtasında en iyi oyun: 2 bilye bırakan 34 atlama ve neden 1 bilyenin imkânsız olduğu.",
		h1: "Avrupa Solo Test nasıl çözülür",
		answer: "Avrupa tahtası, Fransız tahtası da denir, 37 deliklidir. Ortadaki delik boş başlarsa 1 bilye ile bitiremezsin. En iyi sonuç 2 bilyedir ve 34 atlama sürer. İşte sırasıyla.",
		sections: [
			{
				title: "İngiliz tahtasından 4 delik fazla",
				text: [
					"Avrupa tahtası, İngiliz haçının 4 iç köşesinin her birine 1 delik eklenmiş halidir. Daha yuvarlak görünür ve atlamak için daha çok yol vardır.",
					"Bu 4 delik ayrıca olanakları da değiştirir. İngiliz tahtasında 1 bilye bırakabilirsin. Burada ise aynı orta delik boşken bırakamazsın."
				]
			},
			{
				title: "Neden en iyi sonuç 2 bilye",
				text: [
					"Delikleri köşegenler boyunca 3 renge boya. Başlangıçta her renkte 12 bilye vardır. Sonda tek bilye kalması için gereken sayılara bu başlangıçtan asla ulaşılamaz."
				]
			},
			{
				title: "Avrupa tahtası için ipuçları",
				text: [
					"1 bilye değil, 2 bilye hedefle. Böylece mükemmel oynadığını bilirsin.",
					"Fazladan köşe deliklerini erkenden, üzerinden atlayacak komşu bilyeler varken kullan."
				]
			}
		],
		faq: [
			{
				q: "İngiliz ve Avrupa tahtası arasındaki fark nedir?",
				a: "İngiliz tahtasında 33 delik, Avrupa tahtasında 37 delik var. Dört fazladan delik, haçın iç köşelerinde durur."
			},
			{
				q: "2 bilye mükemmel bir oyun mu?",
				a: "Evet. Başlangıçta orta delik boş olursa, Avrupa tahtasında kimse 2 bilyeden daha azını bırakamaz."
			}
		]
	},
	diamond: {
		title: "Baklava Solo Test: çözüm, 41 delik",
		description: "41 delikli Baklava Solo Test tahtasında en iyi oyun: 2 bilye bırakan 38 atlama. Her atlamayı izle ya da burada oyna.",
		h1: "Baklava Solo Test nasıl çözülür",
		answer: "Baklava tahtasında 41 delik var ve 40 bilye ile başlar. Orta delik boşken en iyi sonuç 38 atlama sonunda 2 bilyedir. 1 bilye imkânsızdır. Aşağıda mükemmel bir oyunun her atlamasını görürsün.",
		sections: [
			{
				title: "Zor bir kenarı olan tahta",
				text: [
					"Baklava tahtasının kenarında 16 delik var ve bu deliklerdeki bilyelerin üzerinden asla atlanamaz. Kenardaki her bilye kendisi içeri atlamak zorundadır. Bu tahtayı zor yapan da budur."
				]
			},
			{
				title: "Neden en iyi sonuç 2 bilye",
				text: [
					"Delikleri köşegenler boyunca 3 renge boya. Başlangıçta renklerde 14, 14 ve 12 bilye var. 3 sayı da çift olduğu için tek bir bilye bırakmak imkânsızdır."
				]
			},
			{
				title: "Baklava için ipuçları",
				text: [
					"Kenardaki bilyeleri mümkün olduğunca erken içeri al.",
					"Ortayı çok erken boşaltma. Kenardaki bilyelerin üzerinden atlayacağı bilyeler gerekir."
				]
			}
		],
		faq: [
			{
				q: "Baklava tahtasında 1 bilye ile bitirebilir misin?",
				a: "Başlangıçta orta delik boşken hayır. En iyi sonuç 2 bilyedir."
			},
			{
				q: "Baklava tahtasında mükemmel oyun kaç atlama sürer?",
				a: "40 bilyeden 2 bilyeye 38 atlama gerekir."
			}
		]
	},
	plus: {
		title: "Artı Solo Test: çözüm, 45 delik",
		description: "45 delikli Artı Solo Test tahtası nasıl çözülür: 44 bilyeden ortada 1 bilyeye 43 atlama. İzle ya da burada oyna.",
		h1: "Artı Solo Test nasıl çözülür",
		answer: "Artı tahtasında 45 delik var ve 44 bilye ile başlar. Ortada 1 bilye ile bitirebilirsin, 43 atlama sürer. Ellen'deki 7 tahtanın arasında 1 bilye ile bitirilebilen en büyük tahtadır.",
		sections: [
			{
				title: "Daha uzun kolları olan İngiliz tahtası",
				text: [
					"Artı tahtası İngiliz tahtası ile aynı şekildedir, ama her kolun uzunluğu 2 değil 3 deliktir. Bu da 12 delik ve 12 atlama daha demektir.",
					"Alman Johann Christian Wiegleb 1779'da 45 delikli bir tahtayı anlattı."
				]
			},
			{
				title: "Artı için ipuçları",
				text: [
					"Uzun kollar sorun çıkarır. Uçtaki bilyelerin ortaya gelmesi için 2 ya da daha çok atlama gerekir, o yüzden onlarla erken başla.",
					"Kolları teker teker bitir ve henüz boşaltmadığın kollar için ortaya yakın bilyeler bırak."
				]
			}
		],
		faq: [
			{
				q: "Artı tahtasında 1 bilye ile bitirebilir misin?",
				a: "Evet. Başlangıçta orta delik boşken mükemmel bir oyun 43 atlamadan sonra ortada 1 bilye ile biter."
			},
			{
				q: "Artı tahtası İngiliz tahtasından daha zor mu?",
				a: "Daha uzun. İngiliz tahtası 31 atlama sürerken Artı 43 atlama sürer, yani yanılacak daha çok yer var."
			}
		]
	},
	circle: {
		title: "Daire Solo Test: çözüm, 49 delik",
		description: "49 delikli Daire Solo Test tahtasında en iyi oyun: 2 bilye bırakan 46 atlama. Her atlamayı gör ya da burada oyna.",
		h1: "Daire Solo Test nasıl çözülür",
		answer: "Daire tahtasında 49 delik var ve 48 bilye ile başlar. Orta delik boşken en iyi sonuç 46 atlama sonunda 2 bilyedir. Ellen'deki en büyük tahta ve en uzun mükemmel oyun budur.",
		sections: [
			{
				title: "En uzun oyun",
				text: [
					"Daire tahtasında mükemmel bir oyun 46 atlama sürer, İngiliz tahtasında 31 atlama sürer. Ortada çok yer olduğu için ilk kısım kolay gelir. Oyunu son 10 bilye belirler."
				]
			},
			{
				title: "Neden en iyi sonuç 2",
				text: [
					"Delikleri köşegen boyunca 3 renge boya. Başlangıçta renkler sırasıyla 18, 18 ve 12 bilye içerir. 3 sayı da çift, bu yüzden tek bilye bırakmak imkânsız."
				]
			},
			{
				title: "Daire tahtası için ipuçları",
				text: [
					"4 delik dışarı taşar: biri üstte, biri altta, birer tane de yanlarda. Buradaki bilye sadece düz içeri atlayabilir, o yüzden erken içeri al.",
					"Önce kenarı temizle ve bilyeleri bir arada tut. Birbirinden uzak 2 grup nadiren buluşur."
				]
			}
		],
		faq: [
			{
				q: "Daire tahtasında 1 bilye ile bitirebilir misin?",
				a: "Başlangıçta ortadaki delik boşsa hayır. En iyi sonuç 2 bilyedir."
			},
			{
				q: "Daire tahtasında mükemmel oyun kaç atlama sürer?",
				a: "48 bilyeden 2 bilyeye inmek 46 atlama sürer."
			}
		]
	},
	arrow: {
		title: "Ok Solo Test: çözüm, 29 delik",
		description: "29 delikli Ok tahtasında en iyi oyun: 3 bilye bırakan 25 atlama. Her atlamayı gör veya burada oyna.",
		h1: "Ok Solo Test nasıl çözülür",
		answer: "Ok tahtasında 29 delik ve 28 bilye var. En iyi sonuç 25 atlama sonrası 3 bilye. Tahtada oluşabilecek her konumu inceledik; hiçbirinde 3 bilyeden az kalmıyor.",
		sections: [
			{
				title: "Küçük ama kolay değil",
				text: [
					"Ok, Ellen'deki 2. en küçük tahta ve 3 bilyenin mükemmel oyun olduğu tek tahta.",
					"Sağda 4 delikli tek bir sıra dışarı uzanır. Buradaki bilyeler sadece sıra boyunca atlayabilir, yukarı veya aşağı asla atlayamaz."
				]
			},
			{
				title: "Ok tahtası için ipuçları",
				text: [
					"Önce sıraya dikkat et. Mükemmel oyunumuz sıradan boş deliğe yapılan bir atlama ile başlıyor.",
					"Sadece 2 olası ilk atlama var: 1 sağdan, 1 soldan.",
					"Soldaki 2 keskin köşeye dikkat et. Buradaki hiçbir bilye diğerinin üzerinden atlayamaz."
				]
			}
		],
		faq: [
			{
				q: "Ok tahtasında 1 bilye ile bitirebilir misin?",
				a: "Hayır. Ellen'deki başlangıç deliğiyle en iyi sonuç 3 bilyedir."
			},
			{
				q: "3'ün neden en iyi sonuç olduğunu nereden biliyorsun?",
				a: "Çözücümüz tahtada çıkabilecek her konumu inceledi. Hiçbir oyun 1 veya 2 bilye ile bitmiyor."
			}
		]
	},
	impossible: {
		title: "Neden bazı Solo Test tahtaları 1 bilye ile bitmez",
		description: "3 renkle kısa bir ispat, bazı Solo Test tahtalarının neden 1 bilye ile bitmeyeceğini gösterir. 7 tahtanın en iyi sonuçları.",
		name: "1 bilye bazen neden imkânsız",
		h1: "Bazı tahtalar neden 1 bilye ile bitemez",
		answer: "Bazı Solo Test tahtalarında ne kadar iyi oynarsan oyna 1 bilye bırakmak imkânsızdır. Delikleri köşegen boyunca 3 renge boya. 3 renk de çift sayıda bilye ile başlıyorsa 1 bilye ile bitiremezsin.",
		sections: [
			{
				title: "3 renkle ispat",
				text: [
					"Delikleri köşegen boyunca boya: kırmızı, yeşil, mavi, kırmızı, yeşil, mavi. Bir sıradaki her 3 delik artık 3 farklı renkte.",
					"Bir atlama bir sıradaki 3 deliği kullanır. 2 renk 1 bilye kaybeder, 3. renk 1 bilye kazanır. Yani her atlamada 3 sayı aynı anda çiftten teke ya da tekten çifte döner.",
					"Başlangıçta 3 sayı da çiftse hep 3'ü birden çift veya 3'ü birden tek kalır. Son 1 bilye 1, 0 ve 0 demek: 1 tek ve 2 çift. Bu hiç olmaz."
				]
			},
			{
				title: "7 tahta",
				text: [
					"Tablo her renkte başlangıçta kaç bilye olduğunu gösterir. Avrupa, Baklava ve Daire tahtalarında 3 sayı da çift, bu yüzden en iyi sonuç 2 bilyedir.",
					"Ok özel. Renkler 1 bilyeyi elemiyor ama her konumun incelenmesi 3'ün en iyi sonuç olduğunu gösteriyor."
				]
			}
		],
		faq: [
			{
				q: "Hangi Solo Test tahtaları 1 bilye ile biter?",
				a: "Ellen'deki başlangıç delikleriyle Üçgen, İngiliz ve Artı tahtaları 1 bilye ile biter. Avrupa, Baklava ve Daire tahtalarında en iyi sonuç 2, Ok tahtasında 3 bilyedir."
			},
			{
				q: "Başlangıç deliği önemli mi?",
				a: "Evet. Başlangıçta başka bir deliğin boş olması her renkteki bilye sayısını değiştirir ve bu da en iyi sonucu etkileyebilir."
			}
		],
		table: {
			colours: "Her renkteki bilye",
			best: "Bırakabileceğin en az bilye"
		}
	},
	daily: {
		title: "Günlük Solo Test: her gün yeni bir bulmaca",
		description: "Bugünün Solo Test bulmacasını ahşap bir tahtada oyna, ücretsiz ve hesapsız. 7 tahtadan birinde her gün yeni bir bulmaca.",
		name: "Günlük bulmaca",
		h1: "Günlük Solo Test",
		answer: "Burada her gün yeni bir Solo Test bulmacası var. Tarih, 7 tahtadan hangisinin geleceğini ve hangi deliklerin boş olacağını belirler. Tarayıcıda, ücretsiz ve hesapsız oyna.",
		sections: [
			{
				title: "Günlük bulmaca nasıl işliyor",
				text: [
					"Tahta her gün değişir: Üçgen, Ok, İngiliz, Avrupa, Baklava, Artı ya da Daire. Oyun başlarken bazı bilyeler çoktan gitmiş olur, bu yüzden her gün yeni bir plan gerekir.",
					"Kurallar her zamanki gibi. Bir bilyenin üzerinden atla, onu tahtadan al ve olabildiğince az bilye bırak. 3 ipucun var."
				]
			},
			{
				title: "Uygulamada seri yap",
				text: [
					"iPhone için Ellen'de de günlük bulmaca var. Arka arkaya kaç gün oynadığını sayar ve internet olmadan çalışır."
				]
			}
		],
		faq: [
			{
				q: "Yeni bulmaca ne zaman geliyor?",
				a: "Senin saat diliminde gece yarısı. Sayfa, kendi telefonundaki ya da bilgisayarındaki tarihi kullanır."
			},
			{
				q: "Günlük bulmacanın bir ücreti var mı?",
				a: "Hayır. Burada da uygulamada da ücretsiz ve reklamsız."
			}
		]
	},
	names: {
		title: "Solo Test'in tarihi ve dünyadaki adları",
		description: "Senku, Solo noble, Brainvita, Resta Um: bir oyun, birçok ad. Solo Test'in nereden geldiğini ve diğer ülkelerde nasıl adlandırıldığını oku.",
		name: "Tarih ve adlar",
		h1: "Solo Test'in tarihi ve birçok adı",
		answer: "Solo Test 300 yıldan eski bir oyun. İlk kesin izleri 1697'de Fransa'dan gelir. O zamandan beri dünyaya yayıldı ve neredeyse her ülkede farklı bir adı var.",
		sections: [
			{
				title: "Fransız sarayından telefonuna",
				text: [
					"Ağustos 1697'de Fransız dergisi Mercure galant tahtayı, kuralları ve bazı bulmacaları yayımladı. Aynı yıldan bir gravür, oyunun yanında oturan Soubise Prensesi'ni gösterir.",
					"1710'da matematikçi Gottfried Wilhelm Leibniz bu oyun hakkında yazdı. 1779'da Johann Christian Wiegleb 45 delikli daha büyük bir tahtayı anlattı.",
					"1912'de Ernest Bergholt İngiliz tahtasını 18 hamlede çözdü. 1964'te John Beasley kimsenin bundan daha az hamleyle yapamayacağını kanıtladı."
				]
			},
			{
				title: "Bastille'deki mahkum",
				text: [
					"Yaygın bir anlatıya göre Paris'teki Bastille'de bir mahkum vakit geçirmek için bu oyunu icat etti. Güzel bir hikaye ama kanıtı yok."
				]
			},
			{
				title: "Oyunun adı ne",
				text: [
					"Adların çoğu 2 şeyden birini söyler: ya oyunun tek başına oynandığını ya da deliklerdeki pim veya bilyelerle oynandığını. İşte birkaçı."
				]
			}
		],
		faq: [
			{
				q: "Senku ile Solo Test aynı mı?",
				a: "Evet. Senku, İspanyolcada kullanılan addır. Kurallar aynı."
			},
			{
				q: "Solo Test, kart oyunu solitaire ile aynı mı?",
				a: "Hayır. İkisi de tek başına oynandığı için aynı adı paylaşıyor. Solo Test, delikli bir tahtada pimlerle ya da bilyelerle oynanır."
			}
		],
		table: {
			country: "Ülke",
			name: "Ad"
		}
	}
} satisfies Guides;

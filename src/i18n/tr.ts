import type { Text } from './index.ts';

export default {
	lang: "tr",
	name: "Türkçe",
	locale: "tr-TR",
	meta: {
		title: "Ellen: iPhone için Solo Test oyunu, burada oyna",
		description: "Ahşap üçgen tahtada hemen Solo Test oyna. iPhone için Ellen'de 7 tahta ve her gün yeni bir bulmaca var. Ücretsiz, reklamsız ve çevrimdışı.",
		imageAlt: "Ortasında tek bir akçaağaç bilye kalmış ceviz Solo Test tahtası"
	},
	nav: {
		rules: "Nasıl oynanır",
		boards: "Tahtalar",
		daily: "Bugünün tahtası",
		get: "Oyunu indir",
		skip: "Tahtaya geç",
		language: "Dil"
	},
	badge: "Ellen'i App Store'dan indir",
	hero: {
		title: "Sadece 1 bilye bırak",
		text: "Ellen, 7 ahşap tahtada oynanan bir Solo Test oyunu. Birini burada dene, sonra iPhone için ücretsiz oyunu indir."
	},
	shapes: {
		triangle: "Üçgen",
		arrow: "Ok",
		english: "İngiliz",
		european: "Avrupa",
		diamond: "Baklava",
		plus: "Artı",
		circle: "Daire"
	},
	play: {
		label: "{shape} tahtası, oynamaya hazır",
		start: "Bir bilyeye, sonra boş bir deliğe dokun.",
		leftOne: "1 bilye kaldı",
		left: "{n} bilye kaldı",
		undo: "Geri al",
		hint: "İpucu",
		hintsLeft: "{n} ipucu kaldı",
		restart: "Yeni oyun",
		sound: "Ses",
		marble: "{row}. sıra, {hole}. delik: bilye",
		empty: "{row}. sıra, {hole}. delik: boş",
		target: "{row}. sıra, {hole}. delik: boş, buraya atlayabilirsin",
		stuck: "Bu bilyenin atlayacağı yer yok.",
		blocked: "Şu anda hiçbir bilye oraya atlayamaz.",
		perfect: "Mükemmel. Bu tahtada kimse senden daha iyisini yapamaz.",
		close: "Neredeyse oldu. Buradaki en iyi sonuç {best}.",
		over: "Yapılacak atlama kalmadı. Buradaki en iyi sonuç {best}.",
		again: "Tekrar oyna",
		get: "Ücretsiz oyunu indir"
	},
	rules: {
		title: "Solo Test nasıl oynanır",
		steps: [
			{
				title: "Atla",
				text: "Bir bilyeyi yanındaki bilyenin üzerinden boş deliğe taşı."
			},
			{
				title: "Al",
				text: "Üzerinden atladığın bilyeyi tahtadan al."
			},
			{
				title: "Tekrarla",
				text: "Hiçbir bilye atlayamayana kadar devam et. Ne kadar az bilye kalırsa o kadar iyi oynamışsın demektir."
			}
		]
	},
	boards: {
		title: "Seni bekleyen 7 tahta",
		text: "Bazı tahtalar asla tek bilye ile bitmez. Onları bir çözücü programla taradık, böylece mükemmel oyunun ne olduğunu bilirsin.",
		holes: "{n} delik",
		bestOne: "En iyi sonuç: 1 bilye",
		best: "En iyi sonuç: {best} bilye",
		play: "{shape} tahtasında oyna"
	},
	solve: {
		title: "32 bilyeden 1 bilyeye",
		text: "Bu, İngiliz tahtasında mükemmel bir oyun. 31 atlamayı ileri ya da geri oynatmak için sayfayı kaydır.",
		still: "İngiliz tahtasında mükemmel oyun 31 atlama sürer ve ortada 1 bilye ile biter.",
		unit: "bilye kaldı",
		unitOne: "bilye kaldı"
	},
	daily: {
		title: "Bugünün tahtası",
		text: "{date}: {n} bilyeli {shape} tahtası. Uygulamada bugün de aynı bulmaca var.",
		board: "{date}: {n} bilyeli {shape} tahtası.",
		wait: "Her gün yeni bir bulmaca, burada da uygulamada da aynı.",
		streak: "Seri yapmak için uygulamada oyna.",
		play: "Bugünün tahtasında oyna"
	},
	app: {
		title: "Uygulamada fazladan neler var",
		items: [
			{
				title: "Bozmak istemeyeceğin bir seri",
				text: "Her gün 1 yeni bulmaca ve üst üste oynadığın günlerin sayısı.",
				alt: "Bilye sayısını, seriyi ve bir oyna düğmesini gösteren günlük meydan okuma ekranı"
			},
			{
				title: "Geliştiğinin kanıtı",
				text: "Grafikler her oyunda kaç bilye bıraktığını gösterir.",
				alt: "En iyi sonucu, ilerleme grafiğini ve toplamları gösteren istatistik ekranı"
			},
			{
				title: "Hissedebileceğin bir tahta",
				text: "Her atlamayı hafif bir dokunuşla hissedersin ve duyarsın da.",
				alt: "1 bilye kalan mükemmel oyundan sonraki ekran"
			}
		],
		free: "Ücretsiz. Reklamsız. Uygulama içi satın alma yok. Çevrimdışı çalışır.",
		needs: "iOS 17 veya sonraki sürümü kullanan iPhone için."
	},
	names: {
		title: "Başka bir adla da biliyor olabilirsin",
		list: [
			"Solo Test",
			"Peg solitaire",
			"Senku",
			"Brainvita",
			"Solo noble",
			"Steckhalma",
			"Solitaire à pions"
		],
		text: "Bu oyun 300 yıldan eski. Fransız Mercure galant dergisi tahtayı, kuralları ve bazı bulmacaları Ağustos 1697'de yayımladı.",
		source: "Kaynak: Wikipedia"
	},
	faq: {
		title: "Solo Test hakkında sorular",
		items: [
			{
				q: "Solo Test nedir?",
				a: "Solo Test, 1 kişilik bir tahta oyunudur. Bilyeleri ya da pimleri birbirinin üzerinden atlatır, üzerinden atlananları tahtadan alırsın. Amaç olabildiğince az bilye bırakmaktır; ideali tek bilyedir."
			},
			{
				q: "Her tahta 1 bilye ile biter mi?",
				a: "Hayır. Ellen'deki başlangıç delikleriyle İngiliz, Üçgen ve Artı tahtaları 1 bilye ile biter. Avrupa, Baklava ve Daire tahtalarında en iyi sonuç 2, Ok tahtasında 3 bilyedir."
			},
			{
				q: "Mükemmel bir oyun kaç atlama sürer?",
				a: "İngiliz tahtasında 32 bilyeden 1 bilyeye 31 atlama gerekir. 15 delikli üçgen tahtada 13 atlama yeter. Her atlama 1 bilyeyi tahtadan alır."
			},
			{
				q: "Üçgen Solo Test tahtasını nasıl kazanırım?",
				a: "Tepedeki deliği boş bırakarak başla ve sıkışmadan 13 atlama yap. Bu sayfada ipuçları kullanabilirsin: üçgen tahtada ipuçları her olası oyunu inceler ve en iyi sonucu mümkün kılan bir atlama gösterir."
			},
			{
				q: "Ellen ücretsiz mi?",
				a: "Evet. Ellen'i indirmek ücretsizdir; reklam göstermez ve uygulama içi satın alma yoktur."
			},
			{
				q: "Ellen internet olmadan çalışır mı?",
				a: "Evet. 7 tahtanın tamamı ve günlük bulmaca çevrimdışı çalışır."
			}
		]
	},
	end: {
		title: "Şimdi 32 bilyeyle dene",
		text: "İngiliz tahtası uygulamada seni bekliyor, 6 tahta daha ve her gün yeni bir bulmaca var."
	},
	footer: {
		made: "Danimarka'da 12F tarafından yapıldı",
		site: "12F hakkında ve destek"
	}
} satisfies Text;

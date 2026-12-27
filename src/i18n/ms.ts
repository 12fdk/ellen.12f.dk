import type { Text } from './index.ts';

export default {
	lang: "ms",
	name: "Bahasa Melayu",
	locale: "ms-MY",
	meta: {
		title: "Ellen: solitaire guli (peg solitaire) untuk iPhone",
		description: "Main solitaire guli pada papan kayu segi tiga di sini. Ellen untuk iPhone ada 7 papan dan teka-teki baharu setiap hari. Percuma, tanpa iklan.",
		imageAlt: "Papan peg solitaire kayu walnut dengan satu guli maple tinggal di tengah"
	},
	nav: {
		rules: "Cara main",
		boards: "Papan",
		daily: "Papan hari ini",
		get: "Muat turun",
		skip: "Langkau ke papan",
		language: "Bahasa"
	},
	badge: "Muat turun Ellen di App Store",
	hero: {
		title: "Tinggalkan satu guli sahaja",
		text: "Ellen ialah permainan solitaire guli dengan 7 papan kayu. Cuba di sini, kemudian muat turun permainan percuma untuk iPhone."
	},
	shapes: {
		triangle: "Segi tiga",
		arrow: "Anak panah",
		english: "Inggeris",
		european: "Eropah",
		diamond: "Berlian",
		plus: "Plus",
		circle: "Bulatan"
	},
	play: {
		label: "Papan {shape}, sedia untuk dimain",
		start: "Ketuk sebiji guli, kemudian lubang kosong.",
		leftOne: "Tinggal 1 guli",
		left: "Tinggal {n} guli",
		undo: "Buat asal",
		hint: "Petunjuk",
		hintsLeft: "Tinggal {n} petunjuk",
		restart: "Permainan baharu",
		sound: "Bunyi",
		marble: "Baris {row}, lubang {hole}: guli",
		empty: "Baris {row}, lubang {hole}: kosong",
		target: "Baris {row}, lubang {hole}: kosong, anda boleh melompat ke sini",
		stuck: "Guli itu tiada tempat untuk melompat.",
		blocked: "Tiada guli boleh melompat ke sana sekarang.",
		perfect: "Sempurna. Tiada sesiapa boleh buat lebih baik pada papan ini.",
		close: "Hampir sahaja. Keputusan terbaik di sini ialah {best}.",
		over: "Tiada lompatan tinggal. Keputusan terbaik di sini ialah {best}.",
		again: "Main semula",
		get: "Muat turun percuma"
	},
	rules: {
		title: "Cara main solitaire guli",
		steps: [
			{
				title: "Lompat",
				text: "Lompatkan guli melepasi guli di sebelahnya, ke lubang kosong."
			},
			{
				title: "Buang",
				text: "Buang guli yang baru dilompati."
			},
			{
				title: "Ulang",
				text: "Teruskan sehingga tiada lagi guli yang boleh melompat. Semakin sedikit yang tinggal, semakin baik permainan anda."
			}
		]
	},
	boards: {
		title: "7 papan untuk dicabar",
		text: "Sebahagian papan tidak boleh berakhir dengan satu guli. Kami sudah menelitinya dengan program penyelesai, jadi anda tahu bagaimana rupanya permainan yang sempurna.",
		holes: "{n} lubang",
		bestOne: "Keputusan terbaik: 1 guli",
		best: "Keputusan terbaik: {best} guli",
		play: "Main papan {shape}"
	},
	solve: {
		title: "Daripada 32 guli ke satu guli",
		text: "Ini permainan sempurna pada papan Inggeris. Tatal untuk memainkan 31 lompatannya, ke depan atau ke belakang.",
		still: "Permainan sempurna pada papan Inggeris memerlukan 31 lompatan dan berakhir dengan satu guli di tengah.",
		unit: "guli tinggal",
		unitOne: "guli tinggal"
	},
	daily: {
		title: "Papan hari ini",
		text: "{date}: papan {shape} dengan {n} guli. Aplikasi ada teka-teki yang sama hari ini.",
		board: "{date}: papan {shape} dengan {n} guli.",
		wait: "Teka-teki baharu setiap hari, sama di sini dan dalam aplikasi.",
		streak: "Main dalam aplikasi untuk membina rentetan.",
		play: "Main papan hari ini"
	},
	app: {
		title: "Apa lagi yang ada dalam aplikasi",
		items: [
			{
				title: "Rentetan untuk dikekalkan",
				text: "Satu teka-teki baharu sehari, dan kiraan hari anda bermain berturut-turut.",
				alt: "Skrin cabaran harian dengan bilangan guli, rentetan dan butang main"
			},
			{
				title: "Bukti anda semakin baik",
				text: "Carta menunjukkan bilangan guli yang anda tinggal, permainan demi permainan.",
				alt: "Skrin statistik dengan keputusan terbaik, carta kemajuan dan jumlah"
			},
			{
				title: "Papan yang boleh dirasai",
				text: "Anda rasa setiap lompatan sebagai ketukan ringan, dan anda juga mendengarnya.",
				alt: "Skrin selepas permainan sempurna dengan satu guli tinggal"
			}
		],
		free: "Percuma. Tiada iklan. Tiada pembelian dalam aplikasi. Boleh guna di luar talian.",
		needs: "Untuk iPhone dengan iOS 17 atau lebih baru."
	},
	names: {
		title: "Mungkin anda kenali dengan nama lain",
		list: [
			"Solitaire guli",
			"Peg Solitaire",
			"Marble solitaire",
			"Senku",
			"Brainvita",
			"Solo noble",
			"Steckhalma"
		],
		text: "Permainan ini lebih 300 tahun. Majalah Perancis Mercure galant mencetak papan, peraturan dan beberapa teka-tekinya pada Ogos 1697.",
		source: "Sumber: Wikipedia"
	},
	faq: {
		title: "Soalan tentang solitaire guli",
		items: [
			{
				q: "Apakah solitaire guli (peg solitaire)?",
				a: "Solitaire guli, atau peg solitaire, ialah permainan papan untuk seorang pemain. Anda melompatkan guli atau pin melepasi satu sama lain dan membuang yang dilompati. Matlamatnya ialah meninggalkan yang paling sedikit, sebaiknya satu."
			},
			{
				q: "Bolehkah setiap papan berakhir dengan satu guli?",
				a: "Tidak. Dengan lubang permulaan yang digunakan dalam Ellen, papan Inggeris, Segi tiga dan Plus boleh berakhir dengan satu guli. Keputusan terbaik ialah dua pada papan Eropah, Berlian dan Bulatan, dan tiga pada Anak panah."
			},
			{
				q: "Berapa lompatan untuk permainan sempurna?",
				a: "Pada papan Inggeris, 31 lompatan diperlukan untuk turun daripada 32 guli ke satu. Pada segi tiga dengan 15 lubang, 13 lompatan. Setiap lompatan membuang satu guli."
			},
			{
				q: "Bagaimana cara menang solitaire guli segi tiga?",
				a: "Mulakan dengan lubang paling atas kosong dan buat 13 lompatan tanpa tersekat. Di halaman ini anda boleh gunakan petunjuk: untuk segi tiga, petunjuk meneliti setiap permainan yang boleh berlaku, jadi ia menunjukkan lompatan yang mengekalkan hasil terbaik."
			},
			{
				q: "Adakah Ellen percuma?",
				a: "Ya. Ellen percuma untuk dimuat turun, tiada iklan dan tiada pembelian dalam aplikasi."
			},
			{
				q: "Adakah Ellen berfungsi tanpa internet?",
				a: "Ya. Kesemua 7 papan dan teka-teki harian berfungsi tanpa sambungan internet."
			}
		]
	},
	end: {
		title: "Cuba sekarang dengan 32 guli",
		text: "Papan Inggeris menanti anda dalam aplikasi, bersama 6 papan lagi dan teka-teki baharu setiap hari."
	},
	footer: {
		made: "Dibuat di Denmark oleh 12F",
		site: "Maklumat tentang 12F dan sokongan"
	}
} satisfies Text;

import type { Text } from './index.ts';

export default {
	lang: "id",
	name: "Bahasa Indonesia",
	locale: "id-ID",
	meta: {
		title: "Ellen: solitaire kelereng (peg solitaire) di iPhone",
		description: "Main solitaire kelereng di papan kayu segitiga, langsung di sini. Ellen untuk iPhone punya 7 papan dan teka-teki baru setiap hari. Gratis, tanpa iklan.",
		imageAlt: "Papan peg solitaire dari kayu walnut dengan satu kelereng maple tersisa di tengah"
	},
	nav: {
		rules: "Cara main",
		boards: "Papan",
		daily: "Papan hari ini",
		get: "Unduh",
		skip: "Lewati ke papan",
		language: "Bahasa"
	},
	badge: "Unduh Ellen di App Store",
	hero: {
		title: "Sisakan satu kelereng saja",
		text: "Ellen adalah game solitaire kelereng dengan 7 papan kayu. Coba satu di sini, lalu unduh gamenya gratis untuk iPhone."
	},
	shapes: {
		triangle: "Segitiga",
		arrow: "Panah",
		english: "Inggris",
		european: "Eropa",
		diamond: "Belah ketupat",
		plus: "Plus",
		circle: "Lingkaran"
	},
	play: {
		label: "Papan {shape}, siap dimainkan",
		start: "Ketuk sebuah kelereng, lalu lubang yang kosong.",
		leftOne: "Sisa 1 kelereng",
		left: "Sisa kelereng: {n}",
		undo: "Urungkan",
		hint: "Petunjuk",
		hintsLeft: "Sisa petunjuk: {n}",
		restart: "Game baru",
		sound: "Suara",
		marble: "Baris {row}, lubang {hole}: ada kelereng",
		empty: "Baris {row}, lubang {hole}: kosong",
		target: "Baris {row}, lubang {hole}: kosong, kamu bisa lompat ke sini",
		stuck: "Kelereng itu tidak punya arah untuk melompat.",
		blocked: "Tidak ada kelereng yang bisa melompat ke sana sekarang.",
		perfect: "Sempurna. Hasil di papan ini tidak bisa lebih baik lagi.",
		close: "Nyaris. Hasil terbaik di papan ini adalah {best}.",
		over: "Tidak ada lompatan lagi. Hasil terbaik di papan ini adalah {best}.",
		again: "Main lagi",
		get: "Unduh gratis"
	},
	rules: {
		title: "Cara main solitaire kelereng",
		steps: [
			{
				title: "Lompat",
				text: "Lompatkan satu kelereng melewati kelereng di sebelahnya ke lubang yang kosong."
			},
			{
				title: "Ambil",
				text: "Ambil kelereng yang baru saja dilompati."
			},
			{
				title: "Ulangi",
				text: "Lanjutkan sampai tidak ada kelereng yang bisa melompat. Semakin sedikit yang tersisa, semakin baik permainanmu."
			}
		]
	},
	boards: {
		title: "7 papan untuk ditaklukkan",
		text: "Di sebagian papan, mustahil menyisakan hanya satu kelereng. Kami sudah menelusurinya dengan program pencari solusi, jadi kamu tahu seperti apa permainan yang sempurna.",
		holes: "{n} lubang",
		bestOne: "Hasil terbaik: 1 kelereng",
		best: "Hasil terbaik: {best} kelereng",
		play: "Main papan {shape}"
	},
	solve: {
		title: "Dari 32 kelereng jadi satu",
		text: "Ini permainan sempurna di papan Inggris. Gulir untuk memutar 31 lompatannya, maju atau mundur.",
		still: "Permainan sempurna di papan Inggris butuh 31 lompatan dan berakhir dengan satu kelereng di tengah.",
		unit: "kelereng tersisa",
		unitOne: "kelereng tersisa"
	},
	daily: {
		title: "Papan hari ini",
		text: "{date}: papan {shape} dengan {n} kelereng. Aplikasinya punya teka-teki yang sama hari ini.",
		board: "{date}: papan {shape} dengan {n} kelereng.",
		wait: "Teka-teki baru setiap hari, sama di sini dan di aplikasi.",
		streak: "Main di aplikasi untuk membangun streak.",
		play: "Main papan hari ini"
	},
	app: {
		title: "Yang ada di aplikasi",
		items: [
			{
				title: "Streak yang perlu dijaga",
				text: "Satu teka-teki baru setiap hari, plus hitungan berapa hari berturut-turut kamu bermain.",
				alt: "Layar tantangan harian dengan jumlah kelereng, streak, dan tombol main"
			},
			{
				title: "Bukti kamu makin jago",
				text: "Grafik menunjukkan berapa kelereng yang tersisa, game demi game.",
				alt: "Layar statistik dengan hasil terbaik, grafik kemajuan, dan total"
			},
			{
				title: "Papan yang bisa kamu rasakan",
				text: "Setiap lompatan terasa seperti ketukan ringan, dan juga terdengar.",
				alt: "Layar setelah permainan sempurna dengan satu kelereng tersisa"
			}
		],
		free: "Gratis. Tanpa iklan. Tanpa pembelian dalam aplikasi. Bisa offline.",
		needs: "Untuk iPhone dengan iOS 17 atau yang lebih baru."
	},
	names: {
		title: "Mungkin kamu mengenalnya dengan nama lain",
		list: [
			"Solitaire kelereng",
			"Peg Solitaire",
			"Brain Vita",
			"Marble solitaire",
			"Senku",
			"Solo noble",
			"Steckhalma"
		],
		text: "Game ini sudah lebih dari 300 tahun. Majalah Prancis Mercure galant mencetak papan, aturan, dan beberapa teka-tekinya pada Agustus 1697.",
		source: "Sumber: Wikipedia"
	},
	faq: {
		title: "Pertanyaan tentang solitaire kelereng",
		items: [
			{
				q: "Apa itu solitaire kelereng (peg solitaire)?",
				a: "Solitaire kelereng, atau peg solitaire, adalah permainan papan untuk satu orang. Kamu melompatkan kelereng atau pasak melewati yang lain, lalu mengambil yang dilompati. Tujuannya menyisakan sesedikit mungkin, idealnya satu."
			},
			{
				q: "Apakah semua papan bisa berakhir dengan satu kelereng?",
				a: "Tidak. Dengan susunan lubang awal yang dipakai Ellen, papan Inggris, Segitiga, dan Plus bisa berakhir dengan satu kelereng. Hasil terbaik di papan Eropa, Belah ketupat, dan Lingkaran adalah dua, dan di papan Panah adalah tiga."
			},
			{
				q: "Berapa lompatan untuk permainan sempurna?",
				a: "Di papan Inggris butuh 31 lompatan untuk mengubah 32 kelereng menjadi satu. Di papan segitiga dengan 15 lubang butuh 13 lompatan. Setiap lompatan mengambil satu kelereng."
			},
			{
				q: "Bagaimana cara menang solitaire kelereng segitiga?",
				a: "Mulai dengan lubang teratas yang kosong dan lakukan 13 lompatan tanpa menemui jalan buntu. Di halaman ini kamu bisa pakai petunjuk: di papan Segitiga, petunjuk memeriksa semua kemungkinan permainan, lalu menunjukkan lompatan yang masih membuka jalan ke hasil terbaik."
			},
			{
				q: "Apakah Ellen gratis?",
				a: "Ya. Ellen gratis diunduh, tanpa iklan dan tanpa pembelian dalam aplikasi."
			},
			{
				q: "Apakah Ellen bisa dipakai tanpa internet?",
				a: "Ya. Ketujuh papan dan teka-teki harian bisa dipakai tanpa internet."
			}
		]
	},
	end: {
		title: "Sekarang coba dengan 32 kelereng",
		text: "Papan Inggris sudah menanti di aplikasi, ditambah 6 papan lain dan teka-teki baru setiap hari."
	},
	footer: {
		made: "Dibuat di Denmark oleh 12F",
		site: "Tentang 12F dan dukungan"
	}
} satisfies Text;

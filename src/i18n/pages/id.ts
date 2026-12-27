import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Solusi",
		solutionTitle: "Permainan sempurna, lompatan demi lompatan",
		howToRead: "Hitung baris dari atas dan lubang dari kiri. Ketuk satu lompatan untuk melihat papan setelahnya.",
		step: "Baris {r1}, lubang {h1} ke baris {r2}, lubang {h2}",
		at: "Lompatan {n} dari {total}",
		next: "Lompatan berikutnya",
		back: "Kembali",
		facts: "Papan ini dalam angka",
		holes: "Lubang",
		marbles: "Jumlah kelereng di awal",
		empty: "Lubang kosong di awal",
		hole: "Baris {row}, lubang {hole}",
		best: "Sisa kelereng paling sedikit",
		jumps: "Jumlah lompatan dalam permainan sempurna",
		board: "Papan",
		questions: "Pertanyaan",
		more: "Lebih banyak tentang solitaire kelereng",
		allBoards: "Solusi untuk ketujuh papan",
		updated: "Diperbarui {date}",
		source: "Sumber: Wikipedia",
		appLanguages: "Aplikasinya sendiri tersedia dalam bahasa Inggris, Jerman, Spanyol, Prancis, dan Belanda."
	},
	rules: {
		title: "Cara main peg solitaire (solitaire kelereng) dan tipsnya",
		description: "Aturan solitaire kelereng dalam tiga langkah, tips agar kelereng yang tersisa lebih sedikit, dan papan kayu untuk berlatih di sini.",
		name: "Cara main",
		h1: "Cara main solitaire kelereng",
		answer: "Solitaire kelereng (peg solitaire) adalah game papan untuk satu pemain. Lompatkan sebuah kelereng melewati kelereng di sebelahnya ke lubang kosong, lalu ambil kelereng yang dilompati. Lanjutkan sampai tidak ada kelereng yang bisa melompat. Tujuannya menyisakan sesedikit mungkin kelereng.",
		sections: [
			{
				title: "Aturannya",
				text: [
					"Semua lubang terisi kelereng kecuali satu. Kelereng hanya bisa melompati kelereng yang persis di sebelahnya, dan hanya jika lubang di belakang kelereng itu kosong.",
					"Kamu melompat dalam garis lurus, tidak pernah berbelok. Di papan persegi kamu melompat ke atas, bawah, kiri, dan kanan. Di papan Segitiga kamu bisa melompat sepanjang tiga arah papan.",
					"Setiap lompatan mengambil tepat satu kelereng. Permainan berakhir saat tidak ada kelereng yang bisa melompat."
				]
			},
			{
				title: "Tips agar kelereng yang tersisa lebih sedikit",
				text: [
					"Kerjakan dari tepi menuju tengah. Kelereng yang sendirian di tepi sulit dibawa kembali.",
					"Kosongkan sudut lebih awal. Tidak ada kelereng yang bisa melompati kelereng di sudut, jadi kelereng itu harus melompat keluar sendiri.",
					"Selesaikan satu bagian papan sebelum mulai bagian berikutnya, dan lihat dua lompatan ke depan sebelum melangkah.",
					"Tombol Urungkan adalah guru yang bagus. Saat buntu, kembali ke titik terakhir ketika kamu masih punya pilihan lain."
				]
			},
			{
				title: "Sebaiknya mulai dari papan mana",
				text: [
					"Mulai dari papan Segitiga. Papan ini punya 15 lubang, dan permainan sempurna butuh 13 lompatan. Setelah itu coba papan Inggris, papan klasik dengan 33 lubang dan 31 lompatan."
				]
			}
		],
		faq: [
			{
				q: "Bolehkah melompat diagonal di solitaire kelereng?",
				a: "Di papan persegi seperti papan Inggris tidak boleh: kamu hanya melompat ke atas, bawah, kiri, atau kanan. Di papan Segitiga kamu bisa melompat sepanjang dua sisi miring dan sepanjang baris."
			},
			{
				q: "Kapan dianggap menang?",
				a: "Kamu menang kalau tersisa satu kelereng. Di papan yang tidak bisa berakhir dengan satu kelereng, hasil terbaiknya menyisakan dua atau tiga kelereng."
			}
		]
	},
	triangle: {
		title: "Solitaire kelereng segitiga: solusi 13 lompatan",
		description: "Cara menang di papan Segitiga dengan 15 lubang: 13 lompatan lengkapnya, lubang terbaik untuk mulai, dan papan untuk mencobanya sendiri.",
		h1: "Cara menyelesaikan solitaire kelereng segitiga",
		answer: "Dengan lubang teratas kosong, kamu bisa menang di papan Segitiga dengan 15 lubang dalam 13 lompatan. Setiap lompatan mengambil satu kelereng, jadi 14 kelereng jadi satu. Ikuti 13 lompatan di bawah, atau mainkan papannya dulu.",
		sections: [
			{
				title: "Seberapa sulit papan Segitiga?",
				text: [
					"Kami menghitung setiap kemungkinan permainan. Dengan lubang teratas kosong, ada 568.630 permainan berbeda, dan 29.760 di antaranya berakhir dengan 1 kelereng. Artinya sekitar 1 dari 19.",
					"Hasil terburuk dari situ adalah buntu dengan 8 kelereng."
				]
			},
			{
				title: "Lubang terbaik untuk mulai",
				text: [
					"Kamu bisa menang dari lubang mana pun, tapi beberapa lebih mudah. Lubang di tengah sisi memberi kemenangan terbanyak, sekitar 1 dari 13 permainan. Tiga lubang di tengah papan paling sulit: hanya sekitar 1 dari 89 permainan yang berakhir dengan 1 kelereng."
				]
			},
			{
				title: "Tips untuk papan Segitiga",
				text: [
					"Dua pilihan lompatan pertama adalah cerminan satu sama lain, jadi pilih yang mana saja.",
					"Keluarkan kelereng dari tiga sudut. Di sana, tidak ada kelereng lain yang bisa melompatinya."
				]
			}
		],
		faq: [
			{
				q: "Apakah kamu selalu bisa menang di papan Segitiga?",
				a: "Kamu bisa menang dari setiap lubang awal, tapi tidak dari setiap posisi. Satu lompatan yang salah saja bisa membuatmu mustahil berakhir dengan satu kelereng."
			},
			{
				q: "Di lubang mana kelereng terakhir berakhir?",
				a: "Dengan lubang teratas kosong di awal, kelereng terakhir hanya bisa berakhir di 4 lubang: lubang teratas, tengah baris bawah, atau salah satu ujung baris 4."
			}
		],
		table: {
			start: "Lubang kosong di awal",
			games: "Kemungkinan permainan",
			wins: "Berakhir dengan satu kelereng",
			corner: "Sebuah sudut",
			next: "Di sebelah sudut",
			side: "Tengah sebuah sisi",
			centre: "Salah satu dari tiga lubang tengah"
		}
	},
	english: {
		title: "Solusi peg solitaire: dari 32 kelereng jadi 1",
		description: "Solusi solitaire kelereng papan Inggris dengan 33 lubang: 31 lompatan, dari 32 kelereng jadi satu di tengah. Ikuti langkahnya atau mainkan sendiri.",
		h1: "Cara menyelesaikan solitaire kelereng papan Inggris",
		answer: "Solitaire kelereng (peg solitaire) papan Inggris punya 33 lubang dan dimulai dengan 32 kelereng serta satu lubang kosong di tengah. Permainan sempurna butuh 31 lompatan dan berakhir dengan satu kelereng di tengah. Berikut 31 lompatannya secara berurutan.",
		sections: [
			{
				title: "Papan klasik",
				text: [
					"Papan Inggris berbentuk salib dengan tiga lubang di setiap lengannya. Inilah papan yang dibayangkan kebanyakan orang saat mendengar solitaire kelereng.",
					"Papan ini terlihat sama dari keempat sisi, jadi empat lompatan pertama yang mungkin sebenarnya sama saja."
				]
			},
			{
				title: "Di mana kelereng terakhir bisa berakhir",
				text: [
					"Dengan lubang tengah kosong di awal, kelereng terakhir hanya bisa berakhir di lima lubang: lubang tengah, atau lubang bagian tengah di ujung luar salah satu dari empat lengan."
				]
			},
			{
				title: "Tips untuk papan Inggris",
				text: [
					"Bersihkan lengan satu per satu, dan simpan beberapa kelereng di tengah untuk membantu yang lain.",
					"Kelereng di sudut lengan tidak pernah bisa dilompati. Kelereng itu harus melompat keluar sendiri, jadi lompatkan selagi masih ada tetangga yang bisa dilompati."
				]
			}
		],
		faq: [
			{
				q: "Apa solusi terpendeknya?",
				a: "Selalu butuh 31 lompatan. Jika beberapa lompatan berurutan dengan kelereng yang sama dihitung sebagai satu langkah, solusi terpendeknya punya 18 langkah. Ernest Bergholt menemukannya pada 1912, dan John Beasley membuktikan pada 1964 bahwa tidak ada yang lebih pendek."
			},
			{
				q: "Kenapa butuh 31 lompatan?",
				a: "Setiap lompatan mengambil satu kelereng. Dari 32 kelereng jadi satu, kamu harus mengambil 31."
			}
		]
	},
	european: {
		title: "Peg solitaire papan Eropa: solusi, 37 lubang",
		description: "Permainan terbaik di papan Eropa atau papan Prancis dengan 37 lubang: 34 lompatan yang menyisakan dua kelereng, dan kenapa satu tidak mungkin.",
		h1: "Cara menyelesaikan solitaire kelereng papan Eropa",
		answer: "Papan Eropa, juga disebut papan Prancis, punya 37 lubang. Dengan lubang tengah kosong, kamu tidak pernah bisa berakhir dengan satu kelereng. Hasil terbaiknya adalah dua kelereng, dan butuh 34 lompatan. Berikut lompatannya satu per satu.",
		sections: [
			{
				title: "Empat lubang lebih banyak dari papan Inggris",
				text: [
					"Papan Eropa adalah salib papan Inggris dengan satu lubang tambahan di keempat sudut dalamnya. Bentuknya lebih membulat dan punya lebih banyak cara untuk melompat.",
					"Empat lubang itu juga mengubah apa yang mungkin. Di papan Inggris kamu bisa menyisakan satu kelereng. Di sini, dengan lubang tengah yang sama-sama kosong, itu tidak mungkin."
				]
			},
			{
				title: "Kenapa dua adalah hasil terbaik",
				text: [
					"Warnai lubang di sepanjang diagonal dengan tiga warna. Di awal ada 12 kelereng di setiap warna. Untuk menyisakan satu kelereng saja, ketiga angka itu harus menjadi kombinasi yang tidak akan pernah muncul dari posisi awal ini."
				]
			},
			{
				title: "Tips untuk papan Eropa",
				text: [
					"Targetkan dua kelereng, bukan satu. Dengan begitu kamu tahu kapan permainanmu sempurna.",
					"Pakai lubang sudut tambahan sejak awal, selagi masih ada tetangga yang bisa dilompati."
				]
			}
		],
		faq: [
			{
				q: "Apa bedanya papan Inggris dan papan Eropa?",
				a: "Papan Inggris punya 33 lubang dan papan Eropa punya 37. Empat lubang tambahan berada di sudut dalam bentuk salib."
			},
			{
				q: "Apakah dua kelereng termasuk permainan sempurna?",
				a: "Ya. Dengan lubang tengah kosong di awal, tidak ada yang bisa menyisakan kurang dari dua kelereng di papan Eropa."
			}
		]
	},
	diamond: {
		title: "Peg solitaire Belah ketupat: solusi, 41 lubang",
		description: "Permainan terbaik di papan solitaire kelereng Belah ketupat dengan 41 lubang: 38 lompatan yang menyisakan dua kelereng. Lihat lompatannya atau mainkan.",
		h1: "Cara menyelesaikan solitaire kelereng Belah ketupat",
		answer: "Papan Belah ketupat punya 41 lubang dan dimulai dengan 40 kelereng. Dengan lubang tengah kosong, hasil terbaik yang mungkin adalah dua kelereng setelah 38 lompatan. Satu kelereng tidak mungkin. Di bawah ini kamu bisa melihat setiap lompatan dari permainan sempurna.",
		sections: [
			{
				title: "Papan dengan tepi yang sulit",
				text: [
					"Belah ketupat punya 16 lubang di tepiannya, dan tidak ada kelereng yang bisa melompati kelereng di lubang tersebut. Setiap kelereng di tepi harus melompat masuk sendiri, dan itulah yang membuat papan ini sulit."
				]
			},
			{
				title: "Kenapa dua adalah hasil terbaik",
				text: [
					"Warnai lubang di sepanjang diagonal dengan tiga warna. Di awal, warna-warna itu punya 14, 14, dan 12 kelereng. Ketiganya bilangan genap, jadi menyisakan satu kelereng tidak mungkin."
				]
			},
			{
				title: "Tips untuk papan Belah ketupat",
				text: [
					"Bawa kelereng dari tepi sedini mungkin.",
					"Jangan kosongkan bagian tengah terlalu cepat. Kelereng di tepi butuh sesuatu untuk dilompati."
				]
			}
		],
		faq: [
			{
				q: "Bisakah berakhir dengan satu kelereng di papan Belah ketupat?",
				a: "Tidak bisa jika lubang tengah kosong di awal. Hasil terbaik yang mungkin adalah dua kelereng."
			},
			{
				q: "Berapa lompatan untuk permainan sempurna di papan Belah ketupat?",
				a: "Butuh 38 lompatan untuk mengubah 40 kelereng menjadi dua."
			}
		]
	},
	plus: {
		title: "Peg solitaire Plus: solusi, 45 lubang",
		description: "Cara menyelesaikan papan solitaire kelereng berbentuk Plus dengan 45 lubang: 43 lompatan lengkap dari 44 kelereng jadi satu di tengah. Ikuti atau mainkan.",
		h1: "Cara menyelesaikan solitaire kelereng Plus",
		answer: "Papan Plus punya 45 lubang dan dimulai dengan 44 kelereng. Kamu bisa berakhir dengan satu kelereng di tengah, dan butuh 43 lompatan. Ini papan terbesar dari 7 papan di Ellen yang bisa berakhir dengan satu kelereng.",
		sections: [
			{
				title: "Papan Inggris dengan lengan yang lebih panjang",
				text: [
					"Plus punya bentuk yang sama dengan papan Inggris, tapi setiap lengan panjangnya tiga lubang, bukan dua. Itu memberi 12 lubang tambahan dan 12 lompatan tambahan.",
					"Johann Christian Wiegleb dari Jerman sudah menjelaskan papan dengan 45 lubang pada tahun 1779."
				]
			},
			{
				title: "Tips untuk papan Plus",
				text: [
					"Lengan yang panjang adalah masalahnya. Kelereng di ujung luar butuh dua lompatan atau lebih untuk mencapai tengah, jadi garap bagian itu lebih awal.",
					"Bereskan lengan satu per satu, dan sisakan kelereng di dekat tengah untuk lengan yang belum kamu kosongkan."
				]
			}
		],
		faq: [
			{
				q: "Bisakah berakhir dengan satu kelereng di papan Plus?",
				a: "Ya. Dengan lubang tengah kosong di awal, permainan sempurna berakhir dengan satu kelereng di tengah setelah 43 lompatan."
			},
			{
				q: "Apakah papan Plus lebih sulit dari papan Inggris?",
				a: "Papan Plus lebih panjang. Papan Inggris butuh 31 lompatan dan Plus butuh 43, jadi peluang untuk salah langkah lebih banyak."
			}
		]
	},
	circle: {
		title: "Peg solitaire Lingkaran: solusi, 49 lubang",
		description: "Permainan terbaik di papan solitaire kelereng Lingkaran dengan 49 lubang: 46 lompatan yang menyisakan dua kelereng. Lihat setiap lompatan atau mainkan di sini.",
		h1: "Cara menyelesaikan solitaire kelereng Lingkaran",
		answer: "Papan Lingkaran punya 49 lubang dan dimulai dengan 48 kelereng. Dengan lubang tengah kosong, hasil terbaik yang mungkin adalah dua kelereng setelah 46 lompatan. Ini papan terbesar di Ellen dan permainan sempurna terpanjang.",
		sections: [
			{
				title: "Permainan terpanjang",
				text: [
					"Permainan sempurna di papan Lingkaran butuh 46 lompatan, dibandingkan 31 di papan Inggris. Ada banyak ruang di tengah, jadi bagian awal terasa mudah. 10 kelereng terakhir yang menentukan permainan."
				]
			},
			{
				title: "Kenapa dua adalah hasil terbaik",
				text: [
					"Warnai lubang di sepanjang diagonal dengan tiga warna. Di awal, warna-warna itu punya 18, 18, dan 12 kelereng. Ketiga angkanya genap, jadi satu kelereng mustahil tercapai."
				]
			},
			{
				title: "Tips untuk papan Lingkaran",
				text: [
					"Ada empat lubang yang menonjol: satu di atas, satu di bawah, dan satu di setiap sisi. Kelereng di situ hanya bisa melompat lurus masuk, jadi bawa masuk sedini mungkin.",
					"Kosongkan bagian tepi dulu, dan jaga kelereng tetap berdekatan. Dua kelompok yang jauh jarang bertemu lagi."
				]
			}
		],
		faq: [
			{
				q: "Bisakah papan Lingkaran berakhir dengan satu kelereng?",
				a: "Tidak, kalau lubang tengah kosong di awal. Hasil terbaik yang mungkin adalah dua kelereng."
			},
			{
				q: "Berapa lompatan untuk permainan sempurna di papan Lingkaran?",
				a: "Butuh 46 lompatan untuk mengubah 48 kelereng menjadi dua."
			}
		]
	},
	arrow: {
		title: "Peg solitaire papan Panah: solusi, 29 lubang",
		description: "Permainan terbaik di papan solitaire kelereng Panah dengan 29 lubang: 25 lompatan yang menyisakan tiga kelereng. Lihat setiap lompatan atau mainkan di sini.",
		h1: "Cara menyelesaikan solitaire kelereng papan Panah",
		answer: "Papan Panah punya 29 lubang dan dimulai dengan 28 kelereng. Hasil terbaik yang mungkin adalah tiga kelereng, setelah 25 lompatan. Kami menelusuri setiap posisi yang bisa dicapai papan ini, dan tidak ada yang menyisakan kurang dari tiga kelereng.",
		sections: [
			{
				title: "Kecil, tapi tidak mudah",
				text: [
					"Panah adalah papan terkecil kedua di Ellen, dan satu-satunya papan yang hasil sempurnanya adalah tiga kelereng.",
					"Ada satu deretan empat lubang yang menonjol ke kanan. Kelereng di situ hanya bisa melompat sepanjang deretan itu, tidak ke atas atau ke bawah."
				]
			},
			{
				title: "Tips untuk papan Panah",
				text: [
					"Urus deretan itu dulu. Permainan sempurna kami dimulai dengan lompatan dari deretan itu ke lubang yang kosong.",
					"Hanya ada dua lompatan pertama yang mungkin: satu dari kanan dan satu dari kiri.",
					"Perhatikan dua sudut lancip di sebelah kiri. Tidak ada kelereng yang bisa melompati kelereng yang ada di situ."
				]
			}
		],
		faq: [
			{
				q: "Bisakah papan Panah berakhir dengan satu kelereng?",
				a: "Tidak. Dengan lubang awal yang dipakai Ellen, tiga kelereng adalah hasil terbaik yang mungkin."
			},
			{
				q: "Dari mana kamu tahu kalau tiga adalah hasil terbaik?",
				a: "Program pencari solusi kami menelusuri setiap posisi yang bisa muncul di papan ini. Tidak ada permainan yang berakhir dengan satu atau dua kelereng."
			}
		]
	},
	impossible: {
		title: "Peg solitaire: kenapa ada papan tak bisa sisa satu",
		description: "Bukti singkat dengan tiga warna yang menunjukkan kenapa beberapa papan solitaire kelereng tidak pernah berakhir dengan satu kelereng. Plus hasil terbaiknya.",
		name: "Kenapa satu kelereng kadang mustahil",
		h1: "Kenapa beberapa papan tidak pernah berakhir dengan satu kelereng",
		answer: "Di beberapa papan solitaire kelereng, satu kelereng terakhir mustahil tercapai, sehebat apa pun permainanmu. Warnai lubang dengan tiga warna di sepanjang diagonal. Kalau ketiga warna di awal punya jumlah kelereng genap, kamu tidak akan pernah berakhir dengan satu.",
		sections: [
			{
				title: "Bukti dengan tiga warna",
				text: [
					"Warnai lubang di sepanjang diagonal: merah, hijau, biru, merah, hijau, biru. Setiap tiga lubang dalam satu garis lurus sekarang punya tiga warna berbeda.",
					"Satu lompatan memakai tiga lubang dalam satu garis lurus. Dua warna kehilangan satu kelereng dan warna ke-3 menambah satu. Jadi setiap lompatan, ketiga angka berubah dari genap ke ganjil atau sebaliknya secara bersamaan.",
					"Kalau ketiga angka genap di awal, ketiganya selalu genap atau selalu ganjil. Satu kelereng terakhir berarti 1, 0, dan 0: satu angka ganjil dan dua angka genap. Itu tidak pernah terjadi."
				]
			},
			{
				title: "Ketujuh papan",
				text: [
					"Tabel ini menunjukkan jumlah kelereng tiap warna di awal. Di papan Eropa, Belah ketupat, dan Lingkaran, ketiga angkanya genap, jadi dua kelereng adalah hasil terbaik.",
					"Papan Panah istimewa. Warna-warnanya tidak menyingkirkan kemungkinan satu kelereng, tapi penelusuran setiap posisi menunjukkan bahwa tiga adalah hasil terbaik."
				]
			}
		],
		faq: [
			{
				q: "Papan solitaire kelereng mana yang bisa berakhir dengan satu kelereng?",
				a: "Dengan susunan lubang awal yang dipakai Ellen, papan Segitiga, Inggris, dan Plus bisa berakhir dengan satu kelereng. Papan Eropa, Belah ketupat, dan Lingkaran paling baik menyisakan dua, dan papan Panah tiga."
			},
			{
				q: "Apakah lubang kosong di awal berpengaruh?",
				a: "Ya. Lubang kosong yang berbeda di awal mengubah jumlah kelereng pada setiap warna, dan itu bisa mengubah hasil terbaik yang mungkin dicapai."
			}
		],
		table: {
			colours: "Kelereng di setiap warna",
			best: "Kelereng paling sedikit yang bisa disisakan"
		}
	},
	daily: {
		title: "Solitaire kelereng harian: teka-teki baru",
		description: "Main teka-teki solitaire kelereng hari ini di papan kayu, gratis tanpa akun. Teka-teki baru setiap hari di salah satu dari 7 papan.",
		name: "Teka-teki harian",
		h1: "Solitaire kelereng harian",
		answer: "Di sini ada teka-teki solitaire kelereng baru setiap hari. Tanggal menentukan papan mana dari 7 papan yang kamu dapat dan lubang mana yang kosong. Mainkan langsung di browser, gratis tanpa akun.",
		sections: [
			{
				title: "Cara kerja teka-teki harian",
				text: [
					"Papannya berganti setiap hari: Segitiga, Panah, Inggris, Eropa, Belah ketupat, Plus, atau Lingkaran. Sebagian kelereng sudah hilang saat kamu mulai, jadi setiap hari butuh strategi baru.",
					"Aturannya sama seperti biasa. Lompati kelereng, ambil kelereng yang dilompati, dan sisakan sesedikit mungkin. Kamu punya tiga petunjuk."
				]
			},
			{
				title: "Jaga streak di aplikasi",
				text: [
					"Ellen untuk iPhone juga punya teka-teki harian. Aplikasi ini menghitung berapa hari berturut-turut kamu bermain, dan bisa dipakai tanpa internet."
				]
			}
		],
		faq: [
			{
				q: "Kapan teka-teki baru muncul?",
				a: "Tengah malam menurut waktu di tempatmu. Halaman ini memakai tanggal di ponsel atau komputermu."
			},
			{
				q: "Apakah teka-teki harian berbayar?",
				a: "Tidak. Gratis di sini dan di aplikasi, tanpa iklan."
			}
		]
	},
	names: {
		title: "Sejarah peg solitaire dan namanya di berbagai negara",
		description: "Senku, Solo noble, Brainvita, Resta Um: satu game dengan banyak nama. Baca dari mana solitaire kelereng berasal dan apa namanya di negara lain.",
		name: "Sejarah dan nama",
		h1: "Sejarah dan berbagai nama solitaire kelereng",
		answer: "Solitaire kelereng, atau peg solitaire, sudah berusia lebih dari 300 tahun. Bukti pasti pertamanya berasal dari Prancis pada 1697. Sejak itu game ini menyebar ke seluruh dunia, dan punya nama berbeda di hampir setiap negara.",
		sections: [
			{
				title: "Dari istana Prancis ke ponselmu",
				text: [
					"Pada Agustus 1697, majalah Prancis Mercure galant mencetak papan, aturan, dan beberapa teka-teki. Sebuah ukiran dari tahun yang sama menunjukkan Putri Soubise bersama game ini.",
					"Pada 1710, matematikawan Gottfried Wilhelm Leibniz menulis tentang game ini. Pada 1779, Johann Christian Wiegleb mendeskripsikan papan yang lebih besar dengan 45 lubang.",
					"Pada 1912, Ernest Bergholt menyelesaikan papan Inggris dalam 18 langkah. Pada 1964, John Beasley membuktikan bahwa tidak mungkin selesai dengan langkah yang lebih sedikit."
				]
			},
			{
				title: "Tahanan di Bastille",
				text: [
					"Ada cerita populer bahwa seorang tahanan di penjara Bastille di Paris menciptakan game ini untuk mengisi waktu. Cerita yang menarik, tapi tidak ada bukti yang mendukung."
				]
			},
			{
				title: "Sebutan untuk game ini",
				text: [
					"Sebagian besar nama menyatakan salah satu dari dua hal: bahwa kamu bermain sendiri, atau bahwa kamu bermain dengan pasak atau kelereng di lubang. Berikut beberapa contohnya."
				]
			}
		],
		faq: [
			{
				q: "Apakah Senku sama dengan solitaire kelereng?",
				a: "Ya. Senku adalah nama yang umum dipakai dalam bahasa Spanyol. Aturannya sama."
			},
			{
				q: "Apakah solitaire kelereng sama dengan game kartu solitaire?",
				a: "Tidak. Keduanya punya nama yang sama karena kamu bermain sendiri. Solitaire kelereng dimainkan dengan pasak atau kelereng di papan berlubang."
			}
		],
		table: {
			country: "Negara",
			name: "Nama"
		}
	}
} satisfies Guides;

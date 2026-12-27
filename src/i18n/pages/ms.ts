import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Penyelesaian",
		solutionTitle: "Permainan sempurna, lompatan demi lompatan",
		howToRead: "Kira baris dari atas dan lubang dari kiri. Ketuk satu lompatan untuk melihat papan selepasnya.",
		step: "Baris {r1}, lubang {h1} ke baris {r2}, lubang {h2}",
		at: "Lompatan {n} daripada {total}",
		next: "Lompatan seterusnya",
		back: "Kembali",
		facts: "Papan ini dalam nombor",
		holes: "Lubang",
		marbles: "Guli pada permulaan",
		empty: "Lubang kosong pada permulaan",
		hole: "Baris {row}, lubang {hole}",
		best: "Bilangan guli paling sedikit yang boleh anda tinggal",
		jumps: "Lompatan dalam permainan sempurna",
		board: "Papan",
		questions: "Soalan",
		more: "Lagi tentang solitaire guli",
		allBoards: "Penyelesaian untuk 7 papan",
		updated: "Dikemas kini pada {date}",
		source: "Sumber: Wikipedia",
		appLanguages: "Aplikasi ini ada dalam bahasa Inggeris, Jerman, Sepanyol, Perancis dan Belanda."
	},
	rules: {
		title: "Cara main peg solitaire (solitaire guli) dan petuanya",
		description: "Peraturan solitaire guli dalam tiga langkah, petua untuk meninggalkan lebih sedikit guli, dan papan untuk anda cuba di sini.",
		name: "Cara main",
		h1: "Cara main solitaire guli",
		answer: "Solitaire guli (peg solitaire) ialah permainan papan untuk seorang pemain. Lompatkan sebiji guli melepasi guli di sebelahnya ke lubang kosong, kemudian buang guli yang dilompati. Teruskan sehingga tiada guli boleh melompat. Matlamatnya ialah meninggalkan guli yang paling sedikit.",
		sections: [
			{
				title: "Peraturan",
				text: [
					"Setiap lubang ada guli kecuali satu. Guli hanya boleh melompat melepasi guli yang betul di sebelahnya, dan hanya apabila lubang di seberang guli itu kosong.",
					"Lompatan mesti dalam garis lurus, tidak boleh membelok. Pada papan segi empat, anda melompat ke atas, bawah, kiri dan kanan. Pada papan Segi tiga, anda boleh melompat mengikut tiga arah papan.",
					"Setiap lompatan membuang tepat satu guli. Permainan tamat apabila tiada guli boleh melompat."
				]
			},
			{
				title: "Petua untuk meninggalkan lebih sedikit guli",
				text: [
					"Mula dari tepi menuju ke tengah. Guli yang bersendirian di tepi sukar dibawa balik.",
					"Kosongkan bucu lebih awal. Tiada guli boleh melompat melepasi guli di bucu, jadi guli itu mesti melompat keluar sendiri.",
					"Selesaikan satu bahagian papan sebelum mula bahagian seterusnya, dan lihat dua lompatan ke depan sebelum anda bergerak.",
					"Butang Buat asal ialah guru yang baik. Apabila anda tersekat, kembali ke kedudukan terakhir semasa anda masih ada pilihan lain."
				]
			},
			{
				title: "Papan mana untuk mula",
				text: [
					"Mula dengan Segi tiga. Ia ada 15 lubang, dan permainan sempurna memerlukan 13 lompatan. Kemudian cuba papan Inggeris, papan klasik, dengan 33 lubang dan 31 lompatan."
				]
			}
		],
		faq: [
			{
				q: "Bolehkah anda melompat secara pepenjuru dalam solitaire guli?",
				a: "Tidak boleh pada papan segi empat seperti papan Inggeris. Di situ anda hanya melompat ke atas, bawah, kiri atau kanan. Pada papan Segi tiga, anda boleh melompat mengikut dua sisi senget dan mengikut baris."
			},
			{
				q: "Bilakah anda dikira menang?",
				a: "Anda menang apabila satu guli tinggal. Pada papan yang tidak boleh berakhir dengan satu guli, permainan terbaik meninggalkan dua atau tiga guli."
			}
		]
	},
	triangle: {
		title: "Solitaire guli segi tiga: penyelesaian 13 lompatan",
		description: "Cara menang papan Segi tiga dengan 15 lubang: semua 13 lompatan, lubang terbaik untuk mula, dan papan untuk anda cuba sendiri.",
		h1: "Cara menyelesaikan papan Segi tiga",
		answer: "Dengan lubang paling atas kosong, anda boleh menang papan Segi tiga dengan 15 lubang dalam 13 lompatan. Setiap lompatan membuang satu guli, jadi 14 guli menjadi satu. Ikuti 13 lompatan di bawah, atau mainkan papan itu dahulu.",
		sections: [
			{
				title: "Sesukar mana papan Segi tiga?",
				text: [
					"Kami mengira setiap permainan yang boleh berlaku. Dengan lubang paling atas kosong, ada 568,630 permainan berbeza, dan 29,760 berakhir dengan 1 guli. Ini kira-kira 1 dalam 19.",
					"Keputusan terburuk dari situ ialah tersekat dengan 8 guli."
				]
			},
			{
				title: "Lubang terbaik untuk mula",
				text: [
					"Anda boleh menang dari setiap lubang permulaan, tetapi ada yang lebih mudah. Tengah sesuatu sisi memberi paling banyak permainan menang, kira-kira 1 dalam 13. Tiga lubang di tengah papan paling sukar: hanya kira-kira 1 dalam 89 permainan berakhir dengan 1 guli."
				]
			},
			{
				title: "Petua untuk Segi tiga",
				text: [
					"Dua pilihan lompatan pertama ialah cerminan antara satu sama lain, jadi pilih mana-mana satu pun boleh.",
					"Keluarkan guli dari tiga bucu. Tiada guli boleh melompat melepasi guli di sana."
				]
			}
		],
		faq: [
			{
				q: "Bolehkah anda sentiasa menang solitaire guli segi tiga?",
				a: "Anda boleh menang dari setiap lubang permulaan, tetapi bukan dari setiap kedudukan. Satu lompatan yang salah boleh membuatkan mustahil untuk berakhir dengan satu guli."
			},
			{
				q: "Di lubang manakah guli terakhir berakhir?",
				a: "Dengan lubang paling atas kosong pada permulaan, guli terakhir hanya boleh berakhir dalam 4 lubang: lubang paling atas, tengah baris bawah, atau salah satu hujung baris 4."
			}
		],
		table: {
			start: "Lubang kosong pada permulaan",
			games: "Permainan yang boleh berlaku",
			wins: "Berakhir dengan satu guli",
			corner: "Satu bucu",
			next: "Bersebelahan bucu",
			side: "Tengah sisi",
			centre: "Satu daripada tiga lubang tengah"
		}
	},
	english: {
		title: "Penyelesaian peg solitaire: 32 guli ke 1",
		description: "Penyelesaian solitaire guli papan Inggeris dengan 33 lubang: semua 31 lompatan, dari 32 guli ke satu di tengah. Ikut langkah demi langkah atau mainkan sendiri.",
		h1: "Cara menyelesaikan solitaire guli papan Inggeris",
		answer: "Solitaire guli (peg solitaire) papan Inggeris mempunyai 33 lubang dan bermula dengan 32 guli serta satu lubang kosong di tengah. Permainan sempurna memerlukan 31 lompatan dan berakhir dengan satu guli di tengah. Ini semua 31 lompatan mengikut susunan.",
		sections: [
			{
				title: "Papan klasik",
				text: [
					"Papan Inggeris berbentuk salib dengan tiga lubang pada setiap lengan. Inilah papan yang terbayang oleh kebanyakan orang apabila mendengar solitaire guli.",
					"Papan ini kelihatan sama dari semua empat sisi, jadi empat lompatan pertama yang boleh dibuat sebenarnya adalah sama."
				]
			},
			{
				title: "Di manakah guli terakhir boleh berakhir",
				text: [
					"Dengan lubang tengah kosong pada permulaan, guli terakhir hanya boleh berakhir dalam lima lubang: tengah, atau lubang tengah di hujung luar salah satu daripada empat lengan."
				]
			},
			{
				title: "Petua untuk papan Inggeris",
				text: [
					"Kosongkan satu lengan pada satu masa, dan kekalkan beberapa guli di tengah untuk membantu yang lain.",
					"Tiada guli boleh melompat melepasi guli di bucu lengan. Guli itu mesti melompat keluar sendiri, jadi gerakkannya selagi masih ada guli di sebelahnya untuk dilompati."
				]
			}
		],
		faq: [
			{
				q: "Apakah penyelesaian terpendek?",
				a: "Sentiasa memerlukan 31 lompatan. Jika beberapa lompatan berturut-turut dengan guli yang sama dikira sebagai satu gerakan, penyelesaian terpendek ada 18 gerakan. Ernest Bergholt menemukannya pada 1912, dan John Beasley membuktikan pada 1964 bahawa tiada yang lebih pendek."
			},
			{
				q: "Mengapa memerlukan 31 lompatan?",
				a: "Setiap lompatan membuang satu guli. Untuk turun daripada 32 guli ke satu, anda mesti membuang 31."
			}
		]
	},
	european: {
		title: "Peg solitaire Eropah: penyelesaian, 37 lubang",
		description: "Permainan terbaik pada papan solitaire guli Eropah dengan 37 lubang: 34 lompatan yang meninggalkan dua guli, dan mengapa satu guli mustahil.",
		h1: "Cara menyelesaikan solitaire guli Eropah",
		answer: "Papan Eropah, juga dipanggil papan Perancis, mempunyai 37 lubang. Dengan lubang tengah kosong, anda tidak boleh berakhir dengan satu guli. Keputusan terbaik ialah dua guli, dan memerlukan 34 lompatan. Ini semua, satu demi satu.",
		sections: [
			{
				title: "Empat lubang lebih daripada papan Inggeris",
				text: [
					"Papan Eropah ialah salib Inggeris dengan satu lubang tambahan di setiap satu daripada empat bucu dalam. Ia kelihatan lebih bulat dan ada lebih banyak cara untuk melompat.",
					"Empat lubang itu juga mengubah apa yang boleh dilakukan. Pada papan Inggeris, anda boleh meninggalkan satu guli. Di sini, dengan lubang tengah kosong yang sama, tidak boleh."
				]
			},
			{
				title: "Mengapa dua guli ialah keputusan terbaik",
				text: [
					"Warnakan lubang di sepanjang pepenjuru dengan tiga warna. Pada permulaan, ada 12 guli pada setiap warna. Untuk tinggal satu guli sahaja, ketiga-tiga nombor itu perlu menjadi gabungan yang tidak mungkin terhasil dari permulaan ini."
				]
			},
			{
				title: "Petua untuk papan Eropah",
				text: [
					"Sasarkan dua guli, bukan satu. Dengan itu anda tahu apabila anda telah bermain permainan sempurna.",
					"Guna lubang bucu tambahan lebih awal, selagi masih ada guli di sebelahnya untuk dilompati."
				]
			}
		],
		faq: [
			{
				q: "Apakah perbezaan antara papan Inggeris dan papan Eropah?",
				a: "Papan Inggeris ada 33 lubang dan papan Eropah ada 37. Empat lubang tambahan berada di bucu dalam salib."
			},
			{
				q: "Adakah dua guli permainan sempurna?",
				a: "Ya. Dengan lubang tengah kosong pada permulaan, tiada sesiapa boleh meninggalkan kurang daripada dua guli pada papan Eropah."
			}
		]
	},
	diamond: {
		title: "Peg solitaire papan Berlian: penyelesaian, 41 lubang",
		description: "Permainan terbaik pada papan solitaire guli Berlian dengan 41 lubang: 38 lompatan yang meninggalkan dua guli. Ikuti setiap lompatan atau main di sini.",
		h1: "Cara menyelesaikan solitaire guli papan Berlian",
		answer: "Papan Berlian ada 41 lubang dan bermula dengan 40 guli. Dengan lubang tengah kosong, keputusan terbaik yang boleh dicapai ialah dua guli, selepas 38 lompatan. Satu guli mustahil. Di bawah anda boleh lihat setiap lompatan permainan sempurna.",
		sections: [
			{
				title: "Papan dengan tepi yang sukar",
				text: [
					"Papan Berlian ada 16 lubang di tepi, dan tiada guli boleh melompat melepasi guli yang berada di lubang-lubang itu. Setiap guli di tepi mesti melompat masuk sendiri, dan itulah yang menjadikan papan ini sukar."
				]
			},
			{
				title: "Mengapa dua guli ialah keputusan terbaik",
				text: [
					"Warnakan lubang di sepanjang pepenjuru dengan tiga warna. Pada permulaan, warna itu ada 14, 14 dan 12 guli. Ketiga-tiga nombor itu genap, jadi satu guli mustahil."
				]
			},
			{
				title: "Petua untuk papan Berlian",
				text: [
					"Bawa masuk guli dari tepi seawal yang boleh.",
					"Jangan kosongkan tengah terlalu cepat. Guli di tepi perlukan sesuatu untuk dilompati."
				]
			}
		],
		faq: [
			{
				q: "Bolehkah berakhir dengan satu guli pada papan Berlian?",
				a: "Tidak apabila lubang tengah kosong pada permulaan. Keputusan terbaik yang boleh dicapai ialah dua guli."
			},
			{
				q: "Berapa lompatan untuk permainan sempurna pada papan Berlian?",
				a: "Ia memerlukan 38 lompatan untuk turun daripada 40 guli ke dua."
			}
		]
	},
	plus: {
		title: "Peg solitaire papan Plus: penyelesaian, 45 lubang",
		description: "Cara menyelesaikan papan solitaire guli berbentuk plus dengan 45 lubang: semua 43 lompatan daripada 44 guli ke satu di tengah. Ikuti atau main.",
		h1: "Cara menyelesaikan solitaire guli papan Plus",
		answer: "Papan Plus ada 45 lubang dan bermula dengan 44 guli. Anda boleh berakhir dengan satu guli di tengah, dan ia memerlukan 43 lompatan. Ini papan terbesar dalam Ellen yang boleh berakhir dengan satu guli.",
		sections: [
			{
				title: "Papan Inggeris dengan lengan yang lebih panjang",
				text: [
					"Papan Plus ada bentuk yang sama dengan papan Inggeris, tetapi setiap lengan tiga lubang panjang dan bukan dua. Ini memberi 12 lubang tambahan dan 12 lompatan tambahan.",
					"Johann Christian Wiegleb dari Jerman menerangkan papan dengan 45 lubang pada tahun 1779."
				]
			},
			{
				title: "Petua untuk papan Plus",
				text: [
					"Lengan yang panjang itu masalahnya. Guli di hujung luar perlukan dua atau lebih lompatan untuk sampai ke tengah, jadi mulakan dengannya lebih awal.",
					"Ambil satu lengan setiap kali, dan tinggalkan guli berhampiran tengah untuk lengan yang belum dikosongkan."
				]
			}
		],
		faq: [
			{
				q: "Bolehkah berakhir dengan satu guli pada papan Plus?",
				a: "Ya. Dengan lubang tengah kosong pada permulaan, permainan sempurna berakhir dengan satu guli di tengah selepas 43 lompatan."
			},
			{
				q: "Adakah papan Plus lebih sukar daripada papan Inggeris?",
				a: "Ia lebih panjang. Papan Inggeris memerlukan 31 lompatan dan papan Plus 43, jadi lebih banyak peluang untuk tersilap."
			}
		]
	},
	circle: {
		title: "Peg solitaire papan Bulatan: penyelesaian, 49 lubang",
		description: "Permainan terbaik pada papan solitaire guli bulat dengan 49 lubang: 46 lompatan yang meninggalkan dua guli. Lihat setiap lompatan atau main di sini.",
		h1: "Cara menyelesaikan solitaire guli papan Bulatan",
		answer: "Papan Bulatan ada 49 lubang dan bermula dengan 48 guli. Dengan lubang tengah kosong, keputusan terbaik yang boleh dicapai ialah dua guli, selepas 46 lompatan. Ini papan terbesar dalam Ellen dan permainan sempurna yang terpanjang.",
		sections: [
			{
				title: "Permainan terpanjang",
				text: [
					"Permainan sempurna pada papan Bulatan memerlukan 46 lompatan, berbanding 31 pada papan Inggeris. Ada banyak ruang di tengah, jadi bahagian pertama terasa mudah. 10 guli terakhir yang menentukan permainan."
				]
			},
			{
				title: "Mengapa dua guli ialah keputusan terbaik",
				text: [
					"Warnakan lubang di sepanjang pepenjuru dengan tiga warna. Pada permulaan, warna-warna itu ada 18, 18 dan 12 guli. Ketiga-tiga nombor itu genap, jadi mustahil untuk berbaki satu guli sahaja."
				]
			},
			{
				title: "Petua untuk papan Bulatan",
				text: [
					"Ada empat lubang yang terjulur: satu di atas, satu di bawah dan satu di setiap sisi. Guli di situ hanya boleh melompat masuk secara terus, jadi bawa masuk awal-awal.",
					"Kemas tepi papan dahulu dan kekalkan guli berhampiran antara satu sama lain. Dua kumpulan yang jauh jarang bertemu semula."
				]
			}
		],
		faq: [
			{
				q: "Bolehkah papan Bulatan berakhir dengan satu guli?",
				a: "Tidak jika lubang tengah kosong pada permulaan. Keputusan terbaik ialah dua guli."
			},
			{
				q: "Berapa lompatan untuk permainan sempurna pada papan Bulatan?",
				a: "Ia memerlukan 46 lompatan untuk turun daripada 48 guli ke dua guli."
			}
		]
	},
	arrow: {
		title: "Peg solitaire Anak panah: penyelesaian, 29 lubang",
		description: "Permainan terbaik pada papan solitaire guli Anak panah dengan 29 lubang: 25 lompatan meninggalkan tiga guli. Lihat atau mainkan di sini.",
		h1: "Cara menyelesaikan solitaire guli Anak panah",
		answer: "Papan Anak panah ada 29 lubang dan bermula dengan 28 guli. Keputusan terbaik ialah tiga guli, selepas 25 lompatan. Kami meneliti setiap kedudukan yang boleh dicapai oleh papan ini, dan tiada satu pun berbaki kurang daripada tiga guli.",
		sections: [
			{
				title: "Kecil, tetapi tidak mudah",
				text: [
					"Anak panah ialah papan kedua terkecil dalam Ellen, dan satu-satunya yang tiga guli dianggap permainan sempurna.",
					"Satu deretan empat lubang terjulur ke kanan. Guli di situ hanya boleh melompat di sepanjang deretan itu, bukan ke atas atau ke bawah."
				]
			},
			{
				title: "Petua untuk papan Anak panah",
				text: [
					"Jaga deretan itu dahulu. Permainan sempurna kami bermula dengan lompatan dari deretan itu ke lubang kosong.",
					"Hanya ada dua lompatan pertama yang mungkin: satu dari kanan dan satu dari kiri.",
					"Perhatikan dua bucu tajam di sebelah kiri. Tiada guli boleh melompat melepasi guli di situ."
				]
			}
		],
		faq: [
			{
				q: "Bolehkah papan Anak panah berakhir dengan satu guli?",
				a: "Tidak. Dengan lubang permulaan yang digunakan dalam Ellen, tiga guli ialah keputusan terbaik."
			},
			{
				q: "Bagaimana anda tahu bahawa tiga guli ialah keputusan terbaik?",
				a: "Program penyelesai kami meneliti setiap kedudukan yang boleh berlaku pada papan ini. Tiada permainan berakhir dengan satu atau dua guli."
			}
		]
	},
	impossible: {
		title: "Peg solitaire: mengapa ada papan tak boleh tinggal satu",
		description: "Bukti ringkas dengan tiga warna menunjukkan mengapa sesetengah papan solitaire guli tidak boleh berakhir dengan satu guli. Keputusan terbaik untuk 7 papan.",
		name: "Mengapa satu guli kadangkala mustahil",
		h1: "Mengapa sesetengah papan tidak boleh berakhir dengan satu guli",
		answer: "Pada sesetengah papan solitaire guli, satu guli terakhir mustahil, tidak kira betapa baiknya anda bermain. Warnakan lubang dengan tiga warna di sepanjang pepenjuru. Jika ketiga-tiga warna bermula dengan nombor guli genap, anda tidak boleh berakhir dengan satu guli.",
		sections: [
			{
				title: "Bukti dengan tiga warna",
				text: [
					"Warnakan lubang di sepanjang pepenjuru: merah, hijau, biru, merah, hijau, biru. Tiga lubang dalam satu garis lurus kini mempunyai tiga warna berbeza.",
					"Satu lompatan menggunakan tiga lubang dalam satu garis lurus. Dua warna kehilangan satu guli dan warna ke-3 menambah satu guli. Jadi dengan setiap lompatan, ketiga-tiga nombor bertukar antara genap dan ganjil serentak.",
					"Jika ketiga-tiga nombor genap pada permulaan, sentiasa semuanya genap atau semuanya ganjil. Satu guli terakhir bermakna 1, 0 dan 0: satu nombor ganjil dan dua nombor genap. Itu mustahil."
				]
			},
			{
				title: "Ketujuh-tujuh papan",
				text: [
					"Jadual itu menunjukkan bilangan guli setiap warna pada permulaan. Pada papan Eropah, Berlian dan Bulatan, ketiga-tiga nombor genap, jadi dua guli ialah keputusan terbaik.",
					"Papan Anak panah istimewa. Warna tidak menolak kemungkinan satu guli, tetapi pencarian setiap kedudukan menunjukkan tiga guli ialah keputusan terbaik."
				]
			}
		],
		faq: [
			{
				q: "Papan solitaire guli mana yang boleh berakhir dengan satu guli?",
				a: "Dengan lubang permulaan yang digunakan dalam Ellen, papan Segi tiga, Inggeris dan Plus boleh berakhir dengan satu guli. Papan Eropah, Berlian dan Bulatan paling baik berakhir dengan dua guli, dan Anak panah dengan tiga."
			},
			{
				q: "Adakah lubang permulaan itu penting?",
				a: "Ya. Lubang kosong yang lain pada permulaan menukar bilangan guli pada setiap warna, dan itu boleh menukar keputusan terbaik yang boleh dicapai."
			}
		],
		table: {
			colours: "Guli pada setiap warna",
			best: "Guli paling sedikit yang boleh tinggal"
		}
	},
	daily: {
		title: "Peg solitaire harian: teka-teki baharu setiap hari",
		description: "Main teka-teki solitaire guli hari ini pada papan kayu, percuma dan tanpa akaun. Teka-teki baharu setiap hari pada salah satu daripada 7 papan.",
		name: "Teka-teki harian",
		h1: "Solitaire guli harian",
		answer: "Di sini ada teka-teki solitaire guli baharu setiap hari. Tarikh menentukan papan mana daripada 7 papan yang anda dapat dan lubang mana yang kosong. Main terus di sini dalam pelayar, percuma dan tanpa akaun.",
		sections: [
			{
				title: "Bagaimana teka-teki harian berfungsi",
				text: [
					"Papan bertukar dari hari ke hari: Segi tiga, Anak panah, Inggeris, Eropah, Berlian, Plus atau Bulatan. Sebahagian guli sudah tiada apabila anda mula, jadi setiap hari perlukan rancangan yang baharu.",
					"Peraturannya sama seperti biasa. Lompat melepasi guli, buang guli itu, dan tinggalkan yang paling sedikit. Anda ada tiga petunjuk."
				]
			},
			{
				title: "Bina rentetan dalam aplikasi",
				text: [
					"Ellen untuk iPhone juga ada teka-teki harian. Aplikasi mengira berapa hari berturut-turut anda bermain, dan ia berfungsi tanpa internet."
				]
			}
		],
		faq: [
			{
				q: "Bilakah teka-teki baharu muncul?",
				a: "Pada waktu tengah malam di tempat anda. Halaman ini menggunakan tarikh pada telefon atau komputer anda sendiri."
			},
			{
				q: "Adakah teka-teki harian berbayar?",
				a: "Tidak. Ia percuma di sini dan dalam aplikasi, tanpa iklan."
			}
		]
	},
	names: {
		title: "Sejarah peg solitaire dan namanya di seluruh dunia",
		description: "Senku, Solo noble, Brainvita, Resta Um: satu permainan dengan banyak nama. Baca dari mana solitaire guli datang dan apa namanya di negara lain.",
		name: "Sejarah dan nama",
		h1: "Sejarah dan pelbagai nama solitaire guli",
		answer: "Solitaire guli, atau peg solitaire, lebih 300 tahun umurnya. Bukti pertama yang pasti berasal dari Perancis pada 1697. Sejak itu ia tersebar ke seluruh dunia, dan ada nama yang berbeza di hampir setiap negara.",
		sections: [
			{
				title: "Dari istana Perancis ke telefon anda",
				text: [
					"Pada Ogos 1697 majalah Perancis Mercure galant mencetak papan, peraturan dan beberapa teka-teki. Satu ukiran dari tahun yang sama menunjukkan Puteri Soubise dengan permainan di sisinya.",
					"Pada 1710 ahli matematik Gottfried Wilhelm Leibniz menulis tentang permainan ini. Pada 1779 Johann Christian Wiegleb menerangkan papan yang lebih besar dengan 45 lubang.",
					"Pada 1912 Ernest Bergholt menyelesaikan papan Inggeris dalam 18 gerakan. Pada 1964 John Beasley membuktikan tiada sesiapa boleh melakukannya dengan gerakan yang lebih sedikit."
				]
			},
			{
				title: "Tahanan di Bastille",
				text: [
					"Satu cerita popular kata seorang tahanan di Bastille di Paris mencipta permainan ini untuk membunuh masa. Ia cerita yang baik, tetapi tiada bukti."
				]
			},
			{
				title: "Apa nama permainan ini",
				text: [
					"Kebanyakan nama menyebut salah satu daripada dua perkara: bahawa anda bermain sendirian, atau bahawa anda bermain dengan pin atau guli dalam lubang. Ini antaranya."
				]
			}
		],
		faq: [
			{
				q: "Adakah Senku sama dengan solitaire guli?",
				a: "Ya. Senku ialah nama biasa dalam bahasa Sepanyol. Peraturannya sama."
			},
			{
				q: "Adakah solitaire guli sama dengan permainan kad solitaire?",
				a: "Tidak. Kedua-duanya berkongsi nama kerana anda bermain sendirian. Solitaire guli dimainkan dengan pin atau guli pada papan berlubang."
			}
		],
		table: {
			country: "Negara",
			name: "Nama"
		}
	}
} satisfies Guides;

import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Lời giải",
		solutionTitle: "Một ván hoàn hảo, từng bước nhảy",
		howToRead: "Đếm hàng từ trên xuống và đếm lỗ từ trái sang. Chạm vào một bước nhảy để xem bàn sau bước đó.",
		step: "Hàng {r1}, lỗ {h1} đến hàng {r2}, lỗ {h2}",
		at: "Bước nhảy {n}/{total}",
		next: "Bước nhảy tiếp",
		back: "Lùi lại",
		facts: "Thông số của bàn",
		holes: "Số lỗ",
		marbles: "Số viên bi lúc bắt đầu",
		empty: "Lỗ trống lúc bắt đầu",
		hole: "Hàng {row}, lỗ {hole}",
		best: "Số viên bi ít nhất bạn có thể để lại",
		jumps: "Số bước nhảy trong một ván hoàn hảo",
		board: "Bàn",
		questions: "Câu hỏi",
		more: "Tìm hiểu thêm về cờ Khổng Minh",
		allBoards: "Lời giải cho cả 7 loại bàn",
		updated: "Cập nhật {date}",
		source: "Nguồn: Wikipedia",
		appLanguages: "Ứng dụng có tiếng Anh, Đức, Tây Ban Nha, Pháp và Hà Lan."
	},
	rules: {
		title: "Cách chơi cờ Khổng Minh: luật và mẹo",
		description: "Luật cờ Khổng Minh trong ba bước, mẹo giúp bạn để lại ít viên bi hơn, và một bàn gỗ để tập ngay tại đây.",
		name: "Cách chơi",
		h1: "Cách chơi cờ Khổng Minh",
		answer: "Cờ Khổng Minh (peg solitaire) là trò chơi bàn cờ cho một người. Bạn cho một viên bi nhảy qua viên kế bên sang lỗ trống, rồi lấy viên bị nhảy qua ra khỏi bàn. Làm tiếp cho đến khi không viên bi nào nhảy được nữa. Mục tiêu là để lại càng ít viên bi càng tốt.",
		sections: [
			{
				title: "Luật chơi",
				text: [
					"Mọi lỗ đều có một viên bi, trừ một lỗ. Viên bi chỉ nhảy qua được viên bi nằm ngay kế bên, và chỉ khi lỗ phía sau viên đó trống.",
					"Bạn nhảy theo đường thẳng, không nhảy vòng qua góc. Trên các bàn vuông, bạn nhảy lên, xuống, trái và phải. Trên bàn Tam giác, bạn nhảy theo cả ba hướng của bàn.",
					"Mỗi bước nhảy lấy đi đúng một viên bi. Ván đấu kết thúc khi không viên bi nào nhảy được nữa."
				]
			},
			{
				title: "Mẹo giúp bạn để lại ít viên bi hơn",
				text: [
					"Chơi từ viền bàn vào giữa. Viên bi nằm lẻ loi trên viền rất khó đưa trở lại.",
					"Dọn các góc sớm. Không viên bi nào nhảy qua được viên bi ở góc, nên nó phải tự nhảy ra.",
					"Xong một phần của bàn rồi mới bắt đầu phần kế tiếp, và hãy nhìn trước hai bước nhảy trước khi đi.",
					"Nút hoàn tác là người thầy hay. Khi bị kẹt, hãy quay lại chỗ gần nhất mà bạn còn có nhiều lựa chọn."
				]
			},
			{
				title: "Nên bắt đầu với bàn nào",
				text: [
					"Hãy bắt đầu với bàn Tam giác. Bàn này có 15 lỗ và một ván hoàn hảo cần 13 bước nhảy. Sau đó hãy thử bàn Kiểu Anh, bàn kinh điển, với 33 lỗ và 31 bước nhảy."
				]
			}
		],
		faq: [
			{
				q: "Trong cờ Khổng Minh có nhảy chéo được không?",
				a: "Không, trên các bàn vuông như bàn Kiểu Anh, bạn chỉ nhảy lên, xuống, trái hoặc phải. Trên bàn Tam giác, bạn nhảy theo hai cạnh nghiêng và theo các hàng."
			},
			{
				q: "Khi nào thì bạn thắng?",
				a: "Bạn thắng khi còn một viên bi. Ở những bàn không thể làm được điều đó, ván tốt nhất chỉ để lại hai hoặc ba viên bi."
			}
		]
	},
	triangle: {
		title: "Cờ Khổng Minh tam giác: cách giải 13 bước nhảy",
		description: "Cách thắng bàn Tam giác 15 lỗ: toàn bộ 13 bước nhảy, lỗ tốt nhất để bắt đầu và một bàn để bạn tự thử.",
		h1: "Cách giải cờ Khổng Minh bàn Tam giác",
		answer: "Với lỗ trên cùng trống, bạn có thể thắng bàn Tam giác 15 lỗ chỉ với 13 bước nhảy. Mỗi bước nhảy lấy đi một viên bi, nên 14 viên bi còn một viên. Hãy theo 13 bước nhảy bên dưới, hoặc tự chơi thử trước.",
		sections: [
			{
				title: "Bàn Tam giác khó đến đâu?",
				text: [
					"Chúng tôi đã đếm mọi ván có thể. Với lỗ trên cùng trống, có 568.630 ván khác nhau, và 29.760 ván kết thúc với 1 viên bi. Tỉ lệ khoảng 1 trên 19.",
					"Trường hợp tệ nhất từ thế đó là bạn bị kẹt khi còn 8 viên bi."
				]
			},
			{
				title: "Lỗ tốt nhất để bắt đầu",
				text: [
					"Bạn có thể thắng từ mọi lỗ bắt đầu, nhưng có những lỗ dễ hơn nhiều. Lỗ chính giữa mỗi cạnh cho nhiều ván thắng nhất, khoảng 1 trên 13. Ba lỗ ở giữa bàn là khó nhất: chỉ khoảng 1 trên 89 ván kết thúc với 1 viên bi."
				]
			},
			{
				title: "Mẹo cho bàn Tam giác",
				text: [
					"Hai bước nhảy đầu tiên đối xứng nhau như qua gương, nên bạn chọn bước nào cũng được.",
					"Đưa các viên bi ra khỏi ba góc. Khi chúng còn nằm ở đó, không viên nào nhảy qua được."
				]
			}
		],
		faq: [
			{
				q: "Bàn Tam giác có luôn thắng được không?",
				a: "Bạn có thể thắng từ mọi lỗ bắt đầu, nhưng không phải từ mọi thế cờ. Chỉ một bước nhảy sai cũng có thể khiến ván đấu không còn cách nào kết thúc với một viên bi."
			},
			{
				q: "Viên bi cuối cùng nằm ở đâu?",
				a: "Nếu để trống lỗ trên cùng lúc bắt đầu, viên bi cuối cùng chỉ có thể nằm ở 4 lỗ: lỗ trên cùng, giữa hàng dưới cùng, hoặc một trong hai đầu của hàng 4."
			}
		],
		table: {
			start: "Lỗ trống lúc bắt đầu",
			games: "Số ván có thể",
			wins: "Kết thúc với một viên bi",
			corner: "Một góc",
			next: "Kế bên góc",
			side: "Giữa một cạnh",
			centre: "Một trong ba lỗ ở giữa"
		}
	},
	english: {
		title: "Cách giải cờ Khổng Minh: từ 32 viên bi còn 1",
		description: "Cách giải cờ Khổng Minh bàn Kiểu Anh với 33 lỗ: toàn bộ 31 bước nhảy, từ 32 viên bi xuống còn một viên ở giữa. Xem từng bước hoặc tự chơi.",
		h1: "Cách giải cờ Khổng Minh bàn Kiểu Anh",
		answer: "Bàn Kiểu Anh có 33 lỗ, bắt đầu với 32 viên bi và một lỗ trống ở giữa. Một ván hoàn hảo cần 31 bước nhảy và kết thúc với một viên bi ở giữa. Dưới đây là toàn bộ 31 bước nhảy theo thứ tự.",
		sections: [
			{
				title: "Bàn cờ kinh điển",
				text: [
					"Bàn Kiểu Anh là hình chữ thập, mỗi nhánh rộng ba lỗ. Đây là bàn mà hầu hết mọi người nghĩ đến khi nghe nói đến cờ Khổng Minh.",
					"Bàn này nhìn giống nhau từ cả bốn phía, nên bốn bước nhảy đầu tiên có thể đi thực chất chỉ là một."
				]
			},
			{
				title: "Viên bi cuối cùng có thể nằm ở đâu",
				text: [
					"Nếu để trống lỗ giữa lúc bắt đầu, viên bi cuối cùng chỉ có thể nằm ở năm lỗ: lỗ giữa, hoặc lỗ giữa ở đầu ngoài của một trong bốn nhánh."
				]
			},
			{
				title: "Mẹo cho bàn Kiểu Anh",
				text: [
					"Dọn từng nhánh một, và giữ lại vài viên bi ở giữa để giúp các viên khác.",
					"Không viên nào nhảy qua được viên bi ở góc đầu nhánh. Nó phải tự nhảy ra, nên hãy di chuyển nó khi bên cạnh vẫn còn viên để nhảy qua."
				]
			}
		],
		faq: [
			{
				q: "Cách giải ngắn nhất là gì?",
				a: "Luôn luôn cần 31 bước nhảy. Nếu nhiều bước nhảy liên tiếp của cùng một viên bi được tính là một nước, thì cách giải ngắn nhất có 18 nước. Ernest Bergholt tìm ra điều này năm 1912, và John Beasley đã chứng minh năm 1964 rằng không có cách nào ngắn hơn."
			},
			{
				q: "Vì sao cần 31 bước nhảy?",
				a: "Mỗi bước nhảy lấy đi một viên bi. Muốn đi từ 32 viên bi xuống còn một viên thì phải lấy đi 31 viên."
			}
		]
	},
	european: {
		title: "Cờ Khổng Minh bàn Châu Âu: lời giải, 37 lỗ",
		description: "Ván hay nhất trên bàn cờ Khổng Minh Châu Âu với 37 lỗ: 34 bước nhảy để lại hai viên bi, và vì sao còn một viên là không thể.",
		h1: "Cách giải cờ Khổng Minh bàn Châu Âu",
		answer: "Bàn Châu Âu, còn gọi là bàn kiểu Pháp, có 37 lỗ. Với lỗ trống ở giữa, bạn không bao giờ kết thúc được với một viên bi. Kết quả tốt nhất có thể là hai viên bi, và cần 34 bước nhảy. Dưới đây là từng bước một.",
		sections: [
			{
				title: "Nhiều hơn bàn Kiểu Anh bốn lỗ",
				text: [
					"Bàn Châu Âu là hình chữ thập của bàn Kiểu Anh, thêm một lỗ ở mỗi góc trong số bốn góc trong. Bàn trông tròn hơn và có nhiều cách nhảy hơn.",
					"Bốn lỗ đó cũng làm thay đổi những gì có thể làm. Trên bàn Kiểu Anh, bạn có thể để lại một viên bi. Còn ở đây, cũng để trống lỗ giữa như thế thì không thể."
				]
			},
			{
				title: "Vì sao hai viên là kết quả tốt nhất",
				text: [
					"Tô các lỗ bằng ba màu theo đường chéo. Lúc bắt đầu, mỗi màu có 12 viên bi. Muốn chỉ còn một viên, ba con số này phải đổi thành một bộ số không bao giờ xuất hiện được từ thế cờ đó."
				]
			},
			{
				title: "Mẹo cho bàn Châu Âu",
				text: [
					"Hãy nhắm đến hai viên bi, đừng nhắm đến một viên. Như vậy bạn sẽ biết khi nào mình đã chơi một ván hoàn hảo.",
					"Hãy dùng các lỗ ở góc sớm, khi chúng vẫn còn viên kế bên để nhảy qua."
				]
			}
		],
		faq: [
			{
				q: "Bàn Kiểu Anh và bàn Châu Âu khác nhau thế nào?",
				a: "Bàn Kiểu Anh có 33 lỗ còn bàn Châu Âu có 37. Bốn lỗ thêm nằm ở các góc trong của hình chữ thập."
			},
			{
				q: "Còn lại hai viên bi có phải là ván hoàn hảo không?",
				a: "Có. Với lỗ ở giữa trống lúc bắt đầu, không ai có thể để lại ít hơn hai viên bi trên bàn Châu Âu."
			}
		]
	},
	diamond: {
		title: "Cờ Khổng Minh bàn Hình thoi: lời giải, 41 lỗ",
		description: "Ván hay nhất trên bàn cờ Khổng Minh Hình thoi 41 lỗ: 38 bước nhảy, còn lại hai viên bi. Xem từng bước nhảy hoặc chơi luôn tại đây.",
		h1: "Cách giải cờ Khổng Minh bàn Hình thoi",
		answer: "Bàn Hình thoi có 41 lỗ và bắt đầu với 40 viên bi. Với lỗ ở giữa trống, kết quả tốt nhất có thể là hai viên bi sau 38 bước nhảy. Còn một viên là điều không thể. Dưới đây là từng bước nhảy của một ván hoàn hảo.",
		sections: [
			{
				title: "Viền bàn khó chơi",
				text: [
					"Bàn Hình thoi có 16 lỗ dọc theo viền, và không viên bi nào nhảy qua được viên bi nằm ở một trong các lỗ đó. Mỗi viên bi ở viền phải tự nhảy vào trong, đó là lý do bàn này khó."
				]
			},
			{
				title: "Vì sao hai viên là kết quả tốt nhất",
				text: [
					"Tô màu các lỗ dọc theo đường chéo thành ba màu. Lúc đầu, ba màu có 14, 14 và 12 viên bi. Cả ba số đều là số chẵn, nên không thể còn một viên bi."
				]
			},
			{
				title: "Mẹo cho bàn Hình thoi",
				text: [
					"Hãy đưa các viên bi ở viền vào trong càng sớm càng tốt.",
					"Đừng dọn trống phần giữa quá nhanh. Các viên bi ở viền cần có viên để nhảy qua."
				]
			}
		],
		faq: [
			{
				q: "Bàn Hình thoi có thể kết thúc với một viên bi không?",
				a: "Không, nếu lỗ ở giữa trống lúc bắt đầu. Kết quả tốt nhất có thể là hai viên bi."
			},
			{
				q: "Một ván hoàn hảo trên bàn Hình thoi cần bao nhiêu bước nhảy?",
				a: "Cần 38 bước nhảy để đi từ 40 viên bi xuống còn hai viên."
			}
		]
	},
	plus: {
		title: "Cờ Khổng Minh bàn Dấu cộng: lời giải, 45 lỗ",
		description: "Cách giải bàn cờ Khổng Minh hình dấu cộng với 45 lỗ: toàn bộ 43 bước nhảy, từ 44 viên bi xuống còn một viên ở giữa. Xem hoặc chơi luôn.",
		h1: "Cách giải cờ Khổng Minh bàn Dấu cộng",
		answer: "Bàn Dấu cộng có 45 lỗ và bắt đầu với 44 viên bi. Bạn có thể kết thúc với một viên bi ở giữa, cần 43 bước nhảy. Đây là bàn lớn nhất trong 7 bàn của Ellen mà vẫn có thể kết thúc với một viên bi.",
		sections: [
			{
				title: "Bàn Kiểu Anh với các nhánh dài hơn",
				text: [
					"Bàn Dấu cộng có cùng hình dạng với bàn Kiểu Anh, nhưng mỗi nhánh dài ba lỗ thay vì hai. Nhờ vậy có thêm 12 lỗ và thêm 12 bước nhảy.",
					"Johann Christian Wiegleb, người Đức, đã mô tả một bàn với 45 lỗ vào năm 1779."
				]
			},
			{
				title: "Mẹo cho bàn Dấu cộng",
				text: [
					"Các nhánh dài là vấn đề. Những viên bi ở đầu ngoài cùng cần ít nhất hai bước nhảy để tới giữa, nên hãy xử lý chúng trước.",
					"Hãy dọn từng nhánh một, và giữ lại vài viên bi gần giữa cho những nhánh bạn chưa dọn."
				]
			}
		],
		faq: [
			{
				q: "Bàn Dấu cộng có thể kết thúc với một viên bi không?",
				a: "Có. Với lỗ ở giữa trống lúc bắt đầu, một ván hoàn hảo kết thúc với một viên bi ở giữa sau 43 bước nhảy."
			},
			{
				q: "Bàn Dấu cộng có khó hơn bàn Kiểu Anh không?",
				a: "Bàn này dài hơn. Bàn Kiểu Anh cần 31 bước nhảy còn bàn Dấu cộng cần 43, nên có nhiều chỗ để đi sai hơn."
			}
		]
	},
	circle: {
		title: "Cờ Khổng Minh bàn Hình tròn: lời giải, 49 lỗ",
		description: "Ván hay nhất trên bàn cờ Khổng Minh Hình tròn 49 lỗ: 46 bước nhảy, còn lại hai viên bi. Xem từng bước nhảy hoặc chơi bàn này tại đây.",
		h1: "Cách giải cờ Khổng Minh bàn Hình tròn",
		answer: "Bàn Hình tròn có 49 lỗ và bắt đầu với 48 viên bi. Với lỗ ở giữa trống, kết quả tốt nhất có thể là hai viên bi sau 46 bước nhảy. Đây là bàn lớn nhất trong Ellen và là ván hoàn hảo dài nhất.",
		sections: [
			{
				title: "Ván chơi dài nhất",
				text: [
					"Một ván hoàn hảo trên bàn Hình tròn cần 46 bước nhảy, so với 31 bước trên bàn Kiểu Anh. Phần giữa có nhiều chỗ trống nên giai đoạn đầu khá dễ. 10 viên bi cuối cùng mới quyết định ván chơi."
				]
			},
			{
				title: "Vì sao hai viên là kết quả tốt nhất",
				text: [
					"Tô màu các lỗ dọc theo đường chéo thành ba màu. Lúc bắt đầu, ba màu có lần lượt 18, 18 và 12 viên bi. Cả ba số này đều là số chẵn, nên không thể kết thúc với một viên bi."
				]
			},
			{
				title: "Mẹo cho bàn Hình tròn",
				text: [
					"Có bốn lỗ nhô ra: một lỗ ở trên, một lỗ ở dưới và một lỗ ở mỗi bên. Viên bi ở đó chỉ có thể nhảy thẳng vào trong, nên hãy đưa nó vào sớm.",
					"Trước tiên hãy dọn quanh viền, và giữ các viên bi ở gần nhau. Hai nhóm viên bi xa nhau rất ít khi gặp lại."
				]
			}
		],
		faq: [
			{
				q: "Bàn Hình tròn có thể kết thúc với một viên bi không?",
				a: "Không, khi lỗ ở giữa trống lúc bắt đầu. Kết quả tốt nhất có thể là hai viên bi."
			},
			{
				q: "Một ván hoàn hảo trên bàn Hình tròn cần bao nhiêu bước nhảy?",
				a: "Cần 46 bước nhảy để đi từ 48 viên bi xuống còn hai viên."
			}
		]
	},
	arrow: {
		title: "Cờ Khổng Minh bàn Mũi tên: lời giải, 29 lỗ",
		description: "Ván hay nhất trên bàn cờ Khổng Minh Mũi tên 29 lỗ: 25 bước nhảy, còn lại ba viên bi. Xem từng bước nhảy hoặc chơi ngay trên bàn này.",
		h1: "Cách giải cờ Khổng Minh bàn Mũi tên",
		answer: "Bàn Mũi tên có 29 lỗ và bắt đầu với 28 viên bi. Kết quả tốt nhất có thể là ba viên bi, sau 25 bước nhảy. Chúng tôi đã dò mọi thế cờ mà bàn có thể đạt tới, và không thế cờ nào có ít hơn ba viên bi.",
		sections: [
			{
				title: "Nhỏ nhưng không dễ",
				text: [
					"Bàn Mũi tên là bàn nhỏ thứ hai trong Ellen, và là bàn duy nhất mà ba viên bi là một ván hoàn hảo.",
					"Một dãy bốn lỗ nhô ra bên phải. Viên bi ở đó chỉ có thể nhảy dọc theo dãy này, không lên hay xuống được."
				]
			},
			{
				title: "Mẹo cho bàn Mũi tên",
				text: [
					"Hãy lo cho dãy lỗ đó trước. Ván hoàn hảo của chúng tôi bắt đầu bằng một bước nhảy từ dãy này vào lỗ trống.",
					"Chỉ có hai bước nhảy đầu tiên có thể xảy ra: một bước từ bên phải và một bước từ bên trái.",
					"Hãy để ý hai góc nhọn bên trái. Không viên bi nào có thể nhảy qua viên bi ở đó."
				]
			}
		],
		faq: [
			{
				q: "Bàn Mũi tên có thể kết thúc với một viên bi không?",
				a: "Không. Với lỗ bắt đầu mà Ellen dùng, ba viên bi là kết quả tốt nhất có thể."
			},
			{
				q: "Làm sao biết được rằng ba viên là tốt nhất?",
				a: "Chương trình giải của chúng tôi đã đi qua mọi thế cờ có thể xuất hiện trên bàn. Không ván nào kết thúc với một hay hai viên bi."
			}
		]
	},
	impossible: {
		title: "Cờ Khổng Minh: vì sao có bàn không thể còn 1 bi",
		description: "Một chứng minh ngắn với ba màu cho thấy vì sao một số bàn cờ Khổng Minh không bao giờ kết thúc với một viên bi. Kèm kết quả tốt nhất của 7 bàn.",
		name: "Vì sao đôi khi không thể còn một viên bi",
		h1: "Vì sao một số bàn không bao giờ kết thúc với một viên bi",
		answer: "Trên một số bàn cờ Khổng Minh, một viên bi cuối cùng là bất khả thi, dù bạn chơi giỏi đến đâu. Hãy tô màu các lỗ thành ba màu dọc theo đường chéo. Nếu cả ba màu đều bắt đầu với số viên bi chẵn, bạn không bao giờ kết thúc với một viên được.",
		sections: [
			{
				title: "Phép chứng minh với ba màu",
				text: [
					"Tô màu các lỗ dọc theo đường chéo: đỏ, lục, lam, đỏ, lục, lam. Khi đó ba lỗ liền nhau trên một đường thẳng luôn có ba màu khác nhau.",
					"Một bước nhảy dùng ba lỗ trên cùng một đường thẳng. Hai màu mất đi một viên bi và màu còn lại được thêm một viên. Vì vậy mỗi bước nhảy đều làm cả ba số đổi giữa chẵn và lẻ cùng lúc.",
					"Nếu cả ba số đều chẵn lúc bắt đầu, thì chúng luôn cùng chẵn hoặc cùng lẻ. Nếu chỉ còn một viên bi thì ba số phải là 1, 0 và 0: một số lẻ và hai số chẵn. Điều đó không bao giờ xảy ra được."
				]
			},
			{
				title: "7 loại bàn",
				text: [
					"Bảng dưới đây cho thấy mỗi màu có bao nhiêu viên bi lúc bắt đầu. Trên các bàn Châu Âu, Hình thoi và Hình tròn, cả ba số đều chẵn, nên hai viên bi là kết quả tốt nhất bạn có thể đạt được.",
					"Bàn Mũi tên thì đặc biệt. Các màu không loại trừ khả năng có một viên bi, nhưng việc dò qua mọi thế cờ cho thấy ba viên là kết quả tốt nhất."
				]
			}
		],
		faq: [
			{
				q: "Những loại bàn cờ Khổng Minh nào có thể kết thúc với một viên bi?",
				a: "Với các lỗ bắt đầu mà Ellen dùng, bàn Tam giác, Kiểu Anh và Dấu cộng có thể kết thúc với một viên bi. Bàn Châu Âu, Hình thoi và Hình tròn tốt nhất là hai viên, còn bàn Mũi tên là ba viên."
			},
			{
				q: "Lỗ trống lúc bắt đầu có quan trọng không?",
				a: "Có. Chọn một lỗ trống khác lúc bắt đầu sẽ đổi số viên bi trên mỗi màu, và thế là kết quả tốt nhất cũng có thể đổi theo."
			}
		],
		table: {
			colours: "Số viên bi trên mỗi màu",
			best: "Số viên bi còn lại ít nhất"
		}
	},
	daily: {
		title: "Cờ Khổng Minh mỗi ngày: câu đố mới",
		description: "Chơi câu đố cờ Khổng Minh hôm nay trên bàn gỗ, miễn phí, không cần tài khoản. Mỗi ngày một câu đố mới trên một trong 7 loại bàn.",
		name: "Câu đố mỗi ngày",
		h1: "Cờ Khổng Minh mỗi ngày",
		answer: "Mỗi ngày có một câu đố cờ Khổng Minh mới. Ngày tháng quyết định bạn được bàn nào trong 7 loại bàn và những lỗ nào trống. Chơi ngay trên trình duyệt, miễn phí, không cần tài khoản.",
		sections: [
			{
				title: "Câu đố mỗi ngày hoạt động thế nào",
				text: [
					"Bàn đổi theo từng ngày: Tam giác, Mũi tên, Kiểu Anh, Châu Âu, Hình thoi, Dấu cộng hoặc Hình tròn. Một số viên bi đã bị bỏ sẵn khi bạn bắt đầu, nên ngày nào cũng cần một kế hoạch mới.",
					"Luật vẫn như mọi khi. Nhảy qua viên bi, bỏ viên đó đi, và để lại càng ít viên càng tốt. Bạn có ba lượt gợi ý."
				]
			},
			{
				title: "Giữ chuỗi ngày trong ứng dụng",
				text: [
					"Ellen cho iPhone cũng có câu đố mỗi ngày. Ứng dụng đếm số ngày liên tiếp bạn đã chơi, và không cần mạng vẫn dùng được."
				]
			}
		],
		faq: [
			{
				q: "Khi nào có câu đố mới?",
				a: "Vào lúc nửa đêm ở nơi bạn. Trang này dùng ngày trên chính điện thoại hoặc máy tính của bạn."
			},
			{
				q: "Câu đố mỗi ngày có mất tiền không?",
				a: "Không. Miễn phí ở đây và trong ứng dụng, không có quảng cáo."
			}
		]
	},
	names: {
		title: "Lịch sử cờ Khổng Minh và tên gọi trên thế giới",
		description: "Senku, Solo noble, Brainvita, Resta Um: một trò chơi, nhiều tên gọi. Xem cờ Khổng Minh có từ đâu và được gọi thế nào ở các nước khác.",
		name: "Lịch sử và tên gọi",
		h1: "Lịch sử và nhiều tên gọi của cờ Khổng Minh",
		answer: "Cờ Khổng Minh (peg solitaire) đã hơn 300 năm tuổi. Bằng chứng chắc chắn đầu tiên về nó là ở Pháp năm 1697. Từ đó trò chơi lan ra khắp thế giới, và ở gần như mỗi nước lại có một tên riêng.",
		sections: [
			{
				title: "Từ cung điện Pháp đến điện thoại của bạn",
				text: [
					"Tháng 8 năm 1697, tạp chí Pháp Mercure galant đã in bàn cờ, luật chơi và một số câu đố. Một bức tranh khắc cùng năm đó vẽ Công chúa Soubise bên cạnh trò chơi này.",
					"Năm 1710, nhà toán học Gottfried Wilhelm Leibniz viết về trò chơi này. Năm 1779, Johann Christian Wiegleb mô tả một bàn lớn hơn với 45 lỗ.",
					"Năm 1912, Ernest Bergholt giải được bàn Kiểu Anh trong 18 nước. Năm 1964, John Beasley chứng minh rằng không ai có thể giải bằng ít nước hơn."
				]
			},
			{
				title: "Người tù ở Bastille",
				text: [
					"Một câu chuyện phổ biến kể rằng một người tù ở Bastille ở Paris đã phát minh trò chơi này để giết thời gian. Chuyện nghe hay, nhưng không có bằng chứng nào."
				]
			},
			{
				title: "Trò chơi được gọi là gì",
				text: [
					"Phần lớn các tên gọi nói về một trong hai điều: bạn chơi một mình, hoặc bạn chơi với chốt hay viên bi trong các lỗ. Đây là một số tên."
				]
			}
		],
		faq: [
			{
				q: "Senku có phải là cờ Khổng Minh không?",
				a: "Có. Senku là tên thường dùng trong tiếng Tây Ban Nha. Luật chơi giống hệt."
			},
			{
				q: "Cờ Khổng Minh có phải là trò xếp bài Solitaire không?",
				a: "Không. Hai trò cùng tên vì đều chơi một mình. Cờ Khổng Minh chơi với chốt hoặc viên bi trên bàn có lỗ."
			}
		],
		table: {
			country: "Quốc gia",
			name: "Tên gọi"
		}
	}
} satisfies Guides;

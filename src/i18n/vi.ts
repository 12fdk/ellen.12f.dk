import type { Text } from './index.ts';

export default {
	lang: "vi",
	name: "Tiếng Việt",
	locale: "vi-VN",
	meta: {
		title: "Ellen: chơi cờ Khổng Minh trên iPhone và tại đây",
		description: "Chơi cờ Khổng Minh trên bàn gỗ tam giác ngay tại đây. Ellen cho iPhone có 7 bàn cờ và câu đố mới mỗi ngày. Miễn phí, không quảng cáo, chơi ngoại tuyến.",
		imageAlt: "Bàn cờ Khổng Minh bằng gỗ óc chó, còn một viên bi gỗ phong ở giữa"
	},
	nav: {
		rules: "Cách chơi",
		boards: "Các bàn cờ",
		daily: "Bàn hôm nay",
		get: "Tải game",
		skip: "Tới bàn chơi",
		language: "Ngôn ngữ"
	},
	badge: "Tải Ellen trên App Store",
	hero: {
		title: "Chỉ để lại một viên bi",
		text: "Ellen là trò cờ Khổng Minh trên 7 bàn gỗ. Chơi thử tại đây, rồi tải game miễn phí cho iPhone."
	},
	shapes: {
		triangle: "Tam giác",
		arrow: "Mũi tên",
		english: "Kiểu Anh",
		european: "Châu Âu",
		diamond: "Hình thoi",
		plus: "Dấu cộng",
		circle: "Hình tròn"
	},
	play: {
		label: "Bàn {shape}, sẵn sàng chơi",
		start: "Chạm vào một viên bi, rồi chạm vào một lỗ trống.",
		leftOne: "Còn 1 viên bi",
		left: "Còn {n} viên bi",
		undo: "Hoàn tác",
		hint: "Gợi ý",
		hintsLeft: "Còn {n} lượt gợi ý",
		restart: "Chơi lại",
		sound: "Âm thanh",
		marble: "Hàng {row}, lỗ {hole}: có bi",
		empty: "Hàng {row}, lỗ {hole}: trống",
		target: "Hàng {row}, lỗ {hole}: trống, bạn có thể nhảy vào đây",
		stuck: "Viên bi này không có chỗ nào để nhảy.",
		blocked: "Hiện tại không viên bi nào nhảy tới đó được.",
		perfect: "Hoàn hảo. Trên bàn này không ai làm được tốt hơn.",
		close: "Suýt được rồi. Kết quả tốt nhất ở đây là {best} viên bi.",
		over: "Hết bước nhảy. Kết quả tốt nhất ở đây là {best} viên bi.",
		again: "Chơi lại",
		get: "Tải game miễn phí"
	},
	rules: {
		title: "Cách chơi cờ Khổng Minh",
		steps: [
			{
				title: "Nhảy",
				text: "Cho một viên bi nhảy qua viên kế bên sang lỗ trống."
			},
			{
				title: "Lấy ra",
				text: "Lấy viên bi vừa bị nhảy qua ra khỏi bàn."
			},
			{
				title: "Lặp lại",
				text: "Làm tiếp cho đến khi không viên bi nào nhảy được nữa. Bạn để lại càng ít viên thì càng giỏi."
			}
		]
	},
	boards: {
		title: "7 bàn cờ để thử sức",
		text: "Có những bàn không bao giờ kết thúc được với một viên bi. Chúng tôi đã dùng chương trình giải để dò hết, nên bạn biết thế nào là một ván hoàn hảo.",
		holes: "{n} lỗ",
		bestOne: "Tốt nhất có thể: 1 viên bi",
		best: "Tốt nhất có thể: {best} viên bi",
		play: "Chơi bàn {shape}"
	},
	solve: {
		title: "Từ 32 viên bi xuống còn một",
		text: "Đây là một ván hoàn hảo trên bàn Kiểu Anh. Cuộn trang để xem 31 bước nhảy, tiến hoặc lùi.",
		still: "Một ván hoàn hảo trên bàn Kiểu Anh cần 31 bước nhảy và kết thúc với một viên bi ở giữa.",
		unit: "viên bi còn lại",
		unitOne: "viên bi còn lại"
	},
	daily: {
		title: "Bàn hôm nay",
		text: "{date}: bàn {shape} với {n} viên bi. Ứng dụng cũng có cùng câu đố hôm nay.",
		board: "{date}: bàn {shape} với {n} viên bi.",
		wait: "Mỗi ngày một câu đố mới, giống nhau ở đây và trong ứng dụng.",
		streak: "Chơi trong ứng dụng để tạo chuỗi ngày.",
		play: "Chơi bàn hôm nay"
	},
	app: {
		title: "Ứng dụng có thêm gì",
		items: [
			{
				title: "Chuỗi ngày để duy trì",
				text: "Mỗi ngày một câu đố mới, kèm số ngày bạn đã chơi liên tiếp.",
				alt: "Màn hình thử thách mỗi ngày với số viên bi, chuỗi ngày và nút chơi"
			},
			{
				title: "Bằng chứng bạn tiến bộ",
				text: "Biểu đồ cho thấy bạn để lại bao nhiêu viên bi qua từng ván.",
				alt: "Màn hình thống kê với kết quả tốt nhất, biểu đồ tiến bộ và tổng số"
			},
			{
				title: "Bàn chơi bạn cảm nhận được",
				text: "Mỗi bước nhảy là một cái rung nhẹ dưới tay, kèm theo âm thanh.",
				alt: "Màn hình sau một ván hoàn hảo, còn lại một viên bi"
			}
		],
		free: "Miễn phí. Không quảng cáo. Không mua trong ứng dụng. Chơi ngoại tuyến được.",
		needs: "Dành cho iPhone chạy iOS 17 trở lên."
	},
	names: {
		title: "Có thể bạn biết đến nó với tên khác",
		list: [
			"Cờ Khổng Minh",
			"Peg solitaire",
			"Marble solitaire",
			"Senku",
			"Brainvita",
			"Solo noble",
			"Steckhalma"
		],
		text: "Trò này có tuổi đời hơn 300 năm. Tạp chí Pháp Mercure galant đã in bàn, luật và vài câu đố vào tháng 8 năm 1697.",
		source: "Nguồn: Wikipedia"
	},
	faq: {
		title: "Câu hỏi về cờ Khổng Minh",
		items: [
			{
				q: "Cờ Khổng Minh là gì?",
				a: "Cờ Khổng Minh (peg solitaire) là trò chơi trên bàn cờ dành cho một người. Bạn cho bi hoặc chốt nhảy qua nhau và lấy ra quân vừa bị nhảy qua. Mục tiêu là để lại càng ít càng tốt, lý tưởng nhất là chỉ một."
			},
			{
				q: "Bàn nào cũng có thể kết thúc với một viên bi không?",
				a: "Không. Với lỗ trống ban đầu mà Ellen dùng, bàn Kiểu Anh, Tam giác và Dấu cộng có thể kết thúc với một viên bi. Kết quả tốt nhất là hai viên ở bàn Châu Âu, Hình thoi và Hình tròn, và ba viên ở bàn Mũi tên."
			},
			{
				q: "Một ván hoàn hảo cần bao nhiêu bước nhảy?",
				a: "Trên bàn Kiểu Anh cần 31 bước nhảy để đi từ 32 viên bi xuống còn một. Trên bàn tam giác 15 lỗ cần 13 bước. Mỗi bước nhảy lấy đi một viên bi."
			},
			{
				q: "Làm sao thắng cờ Khổng Minh bàn Tam giác?",
				a: "Để trống lỗ trên cùng lúc bắt đầu rồi đi đủ 13 bước nhảy mà không bị kẹt. Trên trang này bạn có thể dùng gợi ý: với bàn Tam giác, gợi ý xét mọi ván có thể xảy ra, nên chỉ cho bạn bước nhảy vẫn giữ được kết quả tốt nhất."
			},
			{
				q: "Ellen có miễn phí không?",
				a: "Có. Ellen tải miễn phí, không có quảng cáo và không có mua hàng trong ứng dụng."
			},
			{
				q: "Ellen có dùng được khi không có mạng không?",
				a: "Có. Cả 7 bàn và câu đố mỗi ngày đều hoạt động khi không cần mạng."
			}
		]
	},
	end: {
		title: "Giờ hãy thử với 32 viên bi",
		text: "Bàn Kiểu Anh đang chờ trong ứng dụng, cùng 6 bàn nữa và một câu đố mới mỗi ngày."
	},
	footer: {
		made: "Sản phẩm của 12F, làm tại Đan Mạch",
		site: "Về 12F và hỗ trợ"
	}
} satisfies Text;

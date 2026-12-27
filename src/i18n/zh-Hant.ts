import type { Text } from './index.ts';

export default {
	lang: "zh-Hant",
	name: "繁體中文",
	locale: "zh-TW",
	meta: {
		title: "Ellen：iPhone 孔明棋（獨立鑽石棋），線上試玩",
		description: "線上玩木製三角形孔明棋。Ellen 是 iPhone 上的孔明棋遊戲，有 7 種棋盤，每天一道新謎題。免費、無廣告、可離線玩。",
		imageAlt: "胡桃木孔明棋棋盤，正中央剩下 1 顆楓木彈珠"
	},
	nav: {
		rules: "玩法",
		boards: "棋盤",
		daily: "今日謎題",
		get: "下載",
		skip: "跳到棋盤",
		language: "語言"
	},
	badge: "立即前往 App Store 下載免費遊戲 Ellen",
	hero: {
		title: "讓棋盤只剩 1 顆彈珠",
		text: "Ellen 是一款有 7 種木製棋盤的孔明棋遊戲。先在這裡試玩，再下載免費的 iPhone 版。"
	},
	shapes: {
		triangle: "三角形",
		arrow: "箭頭",
		english: "英式",
		european: "歐式",
		diamond: "菱形",
		plus: "十字",
		circle: "圓形"
	},
	play: {
		label: "{shape}棋盤，可以開始玩了",
		start: "點 1 顆彈珠，再點 1 個空洞。",
		leftOne: "剩下 1 顆彈珠",
		left: "剩下 {n} 顆彈珠",
		undo: "復原",
		hint: "提示",
		hintsLeft: "還有 {n} 次提示",
		restart: "新的一局",
		sound: "音效",
		marble: "第 {row} 排第 {hole} 洞：有彈珠",
		empty: "第 {row} 排第 {hole} 洞：空的",
		target: "第 {row} 排第 {hole} 洞：空的，可以跳過來",
		stuck: "這顆彈珠沒有地方可以跳。",
		blocked: "現在沒有彈珠可以跳到那裡。",
		perfect: "完美。這個棋盤沒有人能做得更好了。",
		close: "差一點。這個棋盤最多只能剩下 {best} 顆彈珠。",
		over: "沒有可以跳的彈珠了。這個棋盤最多只能剩下 {best} 顆彈珠。",
		again: "再玩一次",
		get: "下載免費遊戲"
	},
	rules: {
		title: "孔明棋玩法",
		steps: [
			{
				title: "跳",
				text: "讓彈珠越過旁邊那顆，跳進空洞。"
			},
			{
				title: "移除",
				text: "把被越過的那顆彈珠拿掉。"
			},
			{
				title: "繼續",
				text: "一直玩到沒有彈珠可以跳為止。剩下的越少，代表玩得越好。"
			}
		]
	},
	boards: {
		title: "7 種棋盤等你破解",
		text: "有些棋盤不可能只剩 1 顆彈珠。我們用電腦程式分析過所有棋盤，所以你知道什麼才是完美的一局。",
		holes: "{n} 個洞",
		bestOne: "最少可剩：1 顆彈珠",
		best: "最少可剩：{best} 顆彈珠",
		play: "玩{shape}棋盤"
	},
	solve: {
		title: "從 32 顆彈珠到 1 顆",
		text: "這是英式棋盤的一場完美對局。往下捲動就能看完這 31 跳，可以往前看，也可以往回看。",
		still: "英式棋盤的完美對局要跳 31 次，最後正中央剩下 1 顆彈珠。",
		unit: "顆彈珠",
		unitOne: "顆彈珠"
	},
	daily: {
		title: "今日謎題",
		text: "{date}：{shape}棋盤，{n} 顆彈珠。App 今天也是同一道謎題。",
		board: "{date}：{shape}棋盤，{n} 顆彈珠。",
		wait: "每天 1 道新謎題，網頁和 App 都是同一道。",
		streak: "在 App 裡玩，就能累積連續天數。",
		play: "玩今日謎題"
	},
	app: {
		title: "App 還多了哪些",
		items: [
			{
				title: "累積連續天數",
				text: "每天 1 道新謎題，還會記錄你連續玩了幾天。",
				alt: "每日挑戰畫面，有彈珠數、連續天數和開始按鈕"
			},
			{
				title: "看得見你的進步",
				text: "圖表會顯示每一局剩下幾顆彈珠。",
				alt: "統計畫面，有最佳成績、進度圖和總計"
			},
			{
				title: "有手感的棋盤",
				text: "每一次跳，都會輕輕震一下，也聽得到聲音。",
				alt: "完美過關、只剩 1 顆彈珠後的畫面"
			}
		],
		free: "免費。沒有廣告。沒有內購。可離線玩。",
		needs: "適用 iPhone，需 iOS 17 以上版本。"
	},
	names: {
		title: "你可能聽過它的其他名稱",
		list: [
			"孔明棋",
			"獨立鑽石棋",
			"單身貴族",
			"Senku",
			"Brainvita",
			"Solo noble",
			"Peg solitaire"
		],
		text: "這個遊戲已經超過 300 年的歷史。1697 年 8 月，法國雜誌 Mercure galant 就刊登過棋盤、規則和幾道謎題。",
		source: "來源：維基百科"
	},
	faq: {
		title: "關於孔明棋的常見問題",
		items: [
			{
				q: "什麼是孔明棋？",
				a: "孔明棋是 1 個人玩的棋盤遊戲。讓彈珠或棋子越過相鄰的另一顆，再把被越過的那顆拿掉。目標是剩下越少越好，最好是 1 顆。"
			},
			{
				q: "是不是每種棋盤都能只剩 1 顆彈珠？",
				a: "不是。在 Ellen 使用的起始空洞下，英式、三角形和十字棋盤可以只剩 1 顆彈珠。歐式、菱形和圓形棋盤最少剩 2 顆，箭頭棋盤最少剩 3 顆。"
			},
			{
				q: "完美的一局要跳幾次？",
				a: "英式棋盤從 32 顆彈珠到剩下 1 顆，要跳 31 次。15 個洞的三角形棋盤要跳 13 次。每跳 1 次就拿掉 1 顆彈珠。"
			},
			{
				q: "三角形孔明棋要怎麼贏？",
				a: "先把最上面的洞空著，然後跳 13 次，不要卡住。在這個頁面上你可以使用提示：三角形孔明棋的提示會看完每一種可能的走法，所以它顯示的那一跳，一定保得住最好的結果。"
			},
			{
				q: "Ellen 是免費的嗎？",
				a: "是的。Ellen 可以免費下載，沒有廣告，也沒有程式內購買。"
			},
			{
				q: "Ellen 沒有網路也能玩嗎？",
				a: "可以。7 種棋盤和每日謎題都可以離線玩。"
			}
		]
	},
	end: {
		title: "現在就用 32 顆來玩吧",
		text: "英式棋盤在 App 裡等你，還有 6 種棋盤，以及每天一道新謎題。"
	},
	footer: {
		made: "12F 於丹麥製作",
		site: "關於 12F 與支援"
	}
} satisfies Text;

import type { Text } from './index.ts';

export default {
	lang: "zh-Hans",
	name: "简体中文",
	locale: "zh-CN",
	meta: {
		title: "Ellen：iPhone 孔明棋（独立钻石棋），在线试玩",
		description: "在这里用木质三角形棋盘玩孔明棋。iPhone 应用 Ellen 有 7 种棋盘，每天一道新谜题。免费、无广告、可离线玩。",
		imageAlt: "一块胡桃木孔明棋棋盘，中间只剩一颗枫木弹珠"
	},
	nav: {
		rules: "玩法",
		boards: "棋盘",
		daily: "今日谜题",
		get: "获取",
		skip: "跳到棋盘",
		language: "语言"
	},
	badge: "立即前往 App Store 下载免费游戏 Ellen",
	hero: {
		title: "只留一颗弹珠",
		text: "Ellen 是一款孔明棋游戏，有 7 种木质棋盘。先在这里试一局，再下载免费的 iPhone 版。"
	},
	shapes: {
		triangle: "三角形",
		arrow: "箭头",
		english: "英式",
		european: "欧式",
		diamond: "菱形",
		plus: "十字",
		circle: "圆形"
	},
	play: {
		label: "{shape}棋盘，可以开始了",
		start: "点一颗弹珠，再点一个空孔。",
		leftOne: "剩 1 颗弹珠",
		left: "剩 {n} 颗弹珠",
		undo: "撤销",
		hint: "提示",
		hintsLeft: "还剩 {n} 次提示",
		restart: "重新开始",
		sound: "声音",
		marble: "第 {row} 行第 {hole} 孔：有弹珠",
		empty: "第 {row} 行第 {hole} 孔：空",
		target: "第 {row} 行第 {hole} 孔：空，可以跳到这里",
		stuck: "这颗弹珠没有地方可跳。",
		blocked: "现在没有弹珠能跳到这里。",
		perfect: "完美。在这个棋盘上没有人能做得更好。",
		close: "就差一点。这个棋盘最好能剩 {best} 颗。",
		over: "没有可以跳的弹珠了。这个棋盘最好能剩 {best} 颗。",
		again: "再玩一局",
		get: "下载免费游戏"
	},
	rules: {
		title: "孔明棋怎么玩",
		steps: [
			{
				title: "跳",
				text: "让一颗弹珠跳过旁边的弹珠，落进空孔。"
			},
			{
				title: "拿走",
				text: "把被跳过的那颗弹珠拿走。"
			},
			{
				title: "继续",
				text: "一直跳到没有弹珠能跳为止。剩下的越少，这局玩得越好。"
			}
		]
	},
	boards: {
		title: "7 种棋盘等你破解",
		text: "有些棋盘不可能只剩一颗弹珠。我们用程序把每种棋盘都算过了，所以你知道怎样才算完美一局。",
		holes: "{n} 个孔",
		bestOne: "最好结果：剩 1 颗弹珠",
		best: "最好结果：剩 {best} 颗弹珠",
		play: "玩{shape}"
	},
	solve: {
		title: "从 32 颗到 1 颗",
		text: "这是英式棋盘上的一局完美棋局。往下滚动，就能看它的全部 31 跳，可以正着看，也可以倒着看。",
		still: "英式棋盘的完美一局要跳 31 次，最后中间只剩 1 颗弹珠。",
		unit: "颗弹珠",
		unitOne: "颗弹珠"
	},
	daily: {
		title: "今日谜题",
		text: "{date}：{shape}棋盘，{n} 颗弹珠。App 里今天也是这一题。",
		board: "{date}：{shape}棋盘，{n} 颗弹珠。",
		wait: "每天一道新谜题，网页和 App 上是同一题。",
		streak: "在 App 里玩，就能积累连续天数。",
		play: "玩今日谜题"
	},
	app: {
		title: "App 里还有什么",
		items: [
			{
				title: "连续天数",
				text: "每天一道新谜题，还会记下你连续玩了多少天。",
				alt: "每日挑战页面，显示弹珠数、连续天数和一个开始按钮"
			},
			{
				title: "进步看得见",
				text: "图表会显示每一局剩下多少颗弹珠。",
				alt: "统计页面，显示最好成绩、进度图表和总计数据"
			},
			{
				title: "有手感的棋盘",
				text: "每跳一次都能感到轻轻的振动，还能听到声音。",
				alt: "完美一局之后的页面，只剩一颗弹珠"
			}
		],
		free: "免费。没有广告，没有内购，可以离线玩。",
		needs: "适用于 iOS 17 或更新版本的 iPhone。"
	},
	names: {
		title: "你可能听过它的其他名字",
		list: [
			"孔明棋",
			"独立钻石棋",
			"单身贵族",
			"Senku",
			"Brainvita",
			"Solo noble",
			"Peg solitaire"
		],
		text: "这个棋已经有 300 多年历史。1697 年 8 月，法国杂志 Mercure galant 刊登了棋盘、规则和几道谜题。",
		source: "来源：维基百科"
	},
	faq: {
		title: "关于孔明棋的问题",
		items: [
			{
				q: "孔明棋是什么？",
				a: "孔明棋是单人棋盘游戏。让弹珠或棋子跳过相邻的一颗，再把被跳过的那颗拿走。目标是剩下的越少越好，最好只剩 1 颗。"
			},
			{
				q: "每种棋盘都能只剩 1 颗吗？",
				a: "不能。按 Ellen 采用的开局孔位，英式、三角形和十字棋盘可以只剩 1 颗。欧式、菱形和圆形棋盘最好剩 2 颗，箭头棋盘最好剩 3 颗。"
			},
			{
				q: "完美一局要跳多少次？",
				a: "英式棋盘从 32 颗到 1 颗要跳 31 次。15 个孔的三角形棋盘要跳 13 次。每跳一次就拿走一颗弹珠。"
			},
			{
				q: "三角形孔明棋怎么玩才能赢？",
				a: "开局时让最上面的孔空着，连续跳 13 次，中途不能卡住。在这个页面上你可以用提示：三角形棋盘会把每一种可能的走法都算一遍，所以它给出的那一跳能保住最好的结果。"
			},
			{
				q: "Ellen 是免费的吗？",
				a: "是的。Ellen 免费下载，没有广告，也没有内购。"
			},
			{
				q: "Ellen 没有网络能用吗？",
				a: "能。全部 7 种棋盘和每日谜题都可以离线玩。"
			}
		]
	},
	end: {
		title: "现在试试 32 颗弹珠",
		text: "英式棋盘已经在 App 里等你了，另外还有 6 种棋盘，以及每天一道新谜题。"
	},
	footer: {
		made: "由 12F 在丹麦制作",
		site: "关于 12F 与帮助"
	}
} satisfies Text;

import type { Text } from './index.ts';

export default {
	lang: "pt",
	name: "Português",
	locale: "pt-BR",
	meta: {
		title: "Ellen: Resta Um para iPhone, jogue online",
		description: "Jogue Resta Um em um tabuleiro triangular de madeira. Ellen para iPhone tem 7 tabuleiros e um desafio novo por dia. Grátis, sem anúncios, funciona offline.",
		imageAlt: "Tabuleiro de Resta Um de nogueira com uma única bolinha de bordo no centro"
	},
	nav: {
		rules: "Como jogar",
		boards: "Tabuleiros",
		daily: "Tabuleiro de hoje",
		get: "Baixar o jogo",
		skip: "Ir para o tabuleiro",
		language: "Idioma"
	},
	badge: "Baixe Ellen na App Store",
	hero: {
		title: "Deixe só uma bolinha",
		text: "Ellen é o Resta Um em sete tabuleiros de madeira. Teste um aqui e depois baixe o jogo grátis para iPhone."
	},
	shapes: {
		triangle: "Triângulo",
		arrow: "Seta",
		english: "Inglês",
		european: "Europeu",
		diamond: "Losango",
		plus: "Cruz",
		circle: "Círculo"
	},
	play: {
		label: "Tabuleiro {shape}, pronto para jogar",
		start: "Toque em uma bolinha e depois em um buraco vazio.",
		leftOne: "1 bolinha restante",
		left: "{n} bolinhas restantes",
		undo: "Desfazer",
		hint: "Dica",
		hintsLeft: "Dicas restantes: {n}",
		restart: "Novo jogo",
		sound: "Som",
		marble: "Linha {row}, buraco {hole}: bolinha",
		empty: "Linha {row}, buraco {hole}: vazio",
		target: "Linha {row}, buraco {hole}: vazio, você pode pular aqui",
		stuck: "Essa bolinha não tem para onde pular.",
		blocked: "Nenhuma bolinha pode pular para aí agora.",
		perfect: "Perfeito. Ninguém consegue fazer melhor neste tabuleiro.",
		close: "Quase lá. O melhor resultado possível aqui é {best}.",
		over: "Não há mais pulos. O melhor resultado possível aqui é {best}.",
		again: "Jogar de novo",
		get: "Baixe o jogo grátis"
	},
	rules: {
		title: "Como jogar Resta Um",
		steps: [
			{
				title: "Pular",
				text: "Pule com uma bolinha por cima da vizinha até um buraco vazio."
			},
			{
				title: "Tirar",
				text: "Tire a bolinha que você pulou."
			},
			{
				title: "Repetir",
				text: "Continue até que nenhuma bolinha consiga pular. Quanto menos bolinhas sobrarem, melhor você jogou."
			}
		]
	},
	boards: {
		title: "Sete tabuleiros para vencer",
		text: "Alguns tabuleiros nunca terminam com uma só bolinha. Analisamos todos com um programa, para você saber o que é uma partida perfeita.",
		holes: "{n} buracos",
		bestOne: "Melhor possível: 1 bolinha",
		best: "Melhor possível: {best} bolinhas",
		play: "Jogar {shape}"
	},
	solve: {
		title: "De 32 bolinhas a uma",
		text: "Esta é uma partida perfeita no tabuleiro Inglês. Role a página para ver os 31 pulos, para frente ou para trás.",
		still: "Uma partida perfeita no tabuleiro Inglês tem 31 pulos e termina com uma bolinha no centro.",
		unit: "bolinhas restantes",
		unitOne: "bolinha restante"
	},
	daily: {
		title: "Tabuleiro de hoje",
		text: "{date}: o tabuleiro {shape} com {n} bolinhas. O app tem o mesmo desafio hoje.",
		board: "{date}: o tabuleiro {shape} com {n} bolinhas.",
		wait: "Um desafio novo por dia, o mesmo aqui e no app.",
		streak: "Jogue no app para criar uma sequência.",
		play: "Jogar o tabuleiro de hoje"
	},
	app: {
		title: "O que o app oferece",
		items: [
			{
				title: "Uma sequência para manter",
				text: "Um desafio novo por dia e a contagem de dias jogados seguidos.",
				alt: "A tela do desafio diário com o número de bolinhas, a sequência e um botão de jogar"
			},
			{
				title: "Prova de que você melhora",
				text: "Os gráficos mostram quantas bolinhas você deixa, jogo por jogo.",
				alt: "A tela de estatísticas com o melhor resultado, um gráfico de progresso e os totais"
			},
			{
				title: "Um tabuleiro que você sente",
				text: "Você sente cada pulo como um toque leve, e também ouve.",
				alt: "A tela depois de uma partida perfeita, com uma bolinha restante"
			}
		],
		free: "Grátis. Sem anúncios. Sem compras no app. Funciona offline.",
		needs: "Para iPhone com iOS 17 ou posterior."
	},
	names: {
		title: "Você pode conhecer por outro nome",
		list: ["Resta Um", "Solitário", "Peg solitaire", "Marble solitaire", "Senku", "Brainvita", "Solo noble"],
		text: "O jogo tem mais de 300 anos. A revista francesa Mercure galant publicou o tabuleiro, as regras e alguns desafios em agosto de 1697.",
		source: "Fonte: Wikipedia"
	},
	faq: {
		title: "Perguntas sobre Resta Um",
		items: [
			{
				q: "O que é Resta Um?",
				a: "Resta Um é um jogo de tabuleiro para uma pessoa. Você pula com bolinhas ou pinos uns sobre os outros e retira os que foram pulados. O objetivo é deixar o mínimo possível, de preferência um só."
			},
			{
				q: "Todo tabuleiro pode terminar com uma só bolinha?",
				a: "Não. Com os buracos iniciais usados no Ellen, os tabuleiros Inglês, Triângulo e Cruz podem terminar com uma bolinha. O melhor resultado possível é de duas no Europeu, no Losango e no Círculo, e de três na Seta."
			},
			{
				q: "Quantos pulos tem uma partida perfeita?",
				a: "No tabuleiro Inglês são 31 pulos para ir de 32 bolinhas a uma. No triângulo com 15 buracos são 13. Cada pulo tira uma bolinha."
			},
			{
				q: "Como ganhar o Resta Um triangular?",
				a: "Comece com o buraco de cima vazio e faça 13 pulos sem travar. Nesta página você pode usar dicas: no Triângulo, elas analisam todas as partidas possíveis, então mostram um pulo que mantém o melhor resultado ao alcance."
			},
			{
				q: "O Ellen é grátis?",
				a: "Sim. O Ellen é grátis para baixar, não tem anúncios e não tem compras dentro do app."
			},
			{
				q: "O Ellen funciona sem internet?",
				a: "Sim. Os sete tabuleiros e o desafio diário funcionam offline."
			}
		]
	},
	end: {
		title: "Agora tente com 32",
		text: "O tabuleiro Inglês está esperando no app, com mais seis e um desafio novo todo dia."
	},
	footer: {
		made: "Feito na Dinamarca pela 12F",
		site: "Sobre a 12F e suporte"
	}
} satisfies Text;

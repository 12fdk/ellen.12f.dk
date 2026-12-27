import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Solução",
		solutionTitle: "Uma partida perfeita, pulo a pulo",
		howToRead: "Conte as linhas de cima para baixo e os buracos da esquerda para a direita. Toque em um pulo para ver o tabuleiro depois dele.",
		step: "Linha {r1}, buraco {h1} para a linha {r2}, buraco {h2}",
		at: "Pulo {n} de {total}",
		next: "Próximo pulo",
		back: "Voltar",
		facts: "O tabuleiro em números",
		holes: "Buracos",
		marbles: "Bolinhas no início",
		empty: "Buraco vazio no início",
		hole: "Linha {row}, buraco {hole}",
		best: "Menos bolinhas que você pode deixar",
		jumps: "Pulos em uma partida perfeita",
		board: "Tabuleiro",
		questions: "Perguntas",
		more: "Mais sobre Resta Um",
		allBoards: "Soluções para os sete tabuleiros",
		updated: "Atualizado em {date}",
		source: "Fonte: Wikipedia",
		appLanguages: "O app em si está em inglês, alemão, espanhol, francês e neerlandês."
	},
	rules: {
		title: "Como jogar Resta Um: regras e dicas",
		description: "As regras do Resta Um em três passos, dicas para deixar menos bolinhas e um tabuleiro de madeira para praticar aqui mesmo.",
		name: "Como jogar",
		h1: "Como jogar Resta Um",
		answer: "Resta Um é um jogo de tabuleiro para uma pessoa. Pule com uma bolinha por cima da vizinha até um buraco vazio e tire a bolinha que foi pulada. Continue até que nenhuma bolinha consiga pular. O objetivo é deixar o mínimo de bolinhas.",
		sections: [
			{
				title: "As regras",
				text: [
					"Todos os buracos têm uma bolinha, menos um. Uma bolinha só pode pular por cima de outra que esteja logo ao lado, e só se o buraco atrás dela estiver vazio.",
					"Você pula em linha reta, nunca em volta de um canto. Nos tabuleiros quadrados você pula para cima, para baixo, para a esquerda e para a direita. No triângulo você pode pular nas três direções do tabuleiro.",
					"Cada pulo tira exatamente uma bolinha. O jogo acaba quando nenhuma bolinha consegue pular."
				]
			},
			{
				title: "Dicas para deixar menos bolinhas",
				text: [
					"Trabalhe da borda para o centro. Uma bolinha sozinha na borda é difícil de trazer de volta.",
					"Esvazie os cantos cedo. Nenhuma bolinha pode pular por cima de uma bolinha que está no canto, então ela mesma precisa sair de lá pulando.",
					"Termine uma parte do tabuleiro antes de começar a próxima, e pense dois pulos à frente antes de mover.",
					"Desfazer é um bom professor. Quando travar, volte até o último lugar onde você tinha uma escolha."
				]
			},
			{
				title: "Por qual tabuleiro começar",
				text: [
					"Comece pelo triângulo. Ele tem 15 buracos, e uma partida perfeita tem 13 pulos. Depois tente o tabuleiro Inglês, o clássico, com 33 buracos e 31 pulos."
				]
			}
		],
		faq: [
			{
				q: "Dá para pular na diagonal no Resta Um?",
				a: "Não nos tabuleiros quadrados, como o Inglês, onde você pula para cima, para baixo, para a esquerda ou para a direita. No triângulo você pode pular na direção dos dois lados inclinados e ao longo das linhas."
			},
			{
				q: "Quando você vence?",
				a: "Você vence quando sobra uma só bolinha. Nos tabuleiros onde isso é impossível, a melhor partida deixa duas ou três bolinhas."
			}
		]
	},
	triangle: {
		title: "Resta Um triangular: solução em 13 pulos",
		description: "Como ganhar o Resta Um triangular de 15 buracos: os 13 pulos, o melhor buraco para começar e um tabuleiro para você tentar.",
		h1: "Como resolver o Resta Um triangular",
		answer: "Com o buraco de cima vazio, você pode ganhar o Resta Um triangular de 15 buracos com 13 pulos. Cada pulo tira uma bolinha, então de 14 bolinhas sobra uma. Siga os 13 pulos abaixo, ou jogue primeiro no tabuleiro.",
		sections: [
			{
				title: "Qual é a dificuldade do triângulo?",
				text: [
					"Contamos todas as partidas possíveis. Com o buraco de cima vazio, existem 568.630 partidas diferentes, e 29.760 delas terminam com uma bolinha. Isso é cerca de 1 em cada 19.",
					"O pior que pode acontecer a partir daí é travar com 8 bolinhas."
				]
			},
			{
				title: "O melhor buraco para começar",
				text: [
					"Você pode vencer a partir de qualquer buraco inicial, mas alguns são muito mais favoráveis. O meio de um lado dá mais partidas vencedoras, cerca de 1 em cada 13. Os três buracos no centro do tabuleiro são os mais difíceis: só cerca de 1 em cada 89 partidas termina com uma bolinha."
				]
			},
			{
				title: "Dicas para o triângulo",
				text: [
					"Os dois primeiros pulos são o espelho um do outro, então não importa qual você escolhe.",
					"Tire as bolinhas dos três cantos. Lá, nenhuma outra bolinha pode pular por cima delas."
				]
			}
		],
		faq: [
			{
				q: "Dá para sempre vencer no tabuleiro Triângulo?",
				a: "Você pode vencer começando de qualquer buraco, mas não de qualquer posição. Um pulo errado pode tornar impossível terminar com uma só bolinha."
			},
			{
				q: "Onde a última bolinha termina?",
				a: "Com o buraco de cima vazio no início, a última bolinha pode terminar em apenas quatro buracos: o buraco de cima, o meio da linha de baixo, ou qualquer uma das duas pontas da linha 4."
			}
		],
		table: {
			start: "Buraco vazio no início",
			games: "Partidas possíveis",
			wins: "Terminam com 1 bolinha",
			corner: "Um canto",
			next: "Ao lado de um canto",
			side: "O meio de um lado",
			centre: "Um dos três buracos centrais"
		}
	},
	english: {
		title: "Solução do Resta Um: de 32 bolinhas para 1",
		description: "A solução do Resta Um no tabuleiro Inglês com 33 buracos: os 31 pulos, de 32 bolinhas para 1 no centro. Veja passo a passo ou jogue você mesmo.",
		h1: "Como resolver o Resta Um no tabuleiro Inglês",
		answer: "O Resta Um no tabuleiro Inglês tem 33 buracos e começa com 32 bolinhas e um buraco vazio no centro. Uma partida perfeita tem 31 pulos e termina com uma bolinha no centro. Aqui estão os 31 pulos em ordem.",
		sections: [
			{
				title: "O tabuleiro clássico",
				text: [
					"O tabuleiro Inglês é uma cruz com braços de três buracos de largura. É o tabuleiro em que a maioria das pessoas pensa quando ouve falar em Resta Um.",
					"O tabuleiro é igual visto dos quatro lados, então os quatro primeiros pulos possíveis são, na verdade, um só."
				]
			},
			{
				title: "Onde a última bolinha pode terminar",
				text: [
					"Com o buraco central vazio no início, uma última bolinha solitária pode terminar em apenas cinco buracos: o centro, ou o buraco do meio na ponta de um dos quatro braços."
				]
			},
			{
				title: "Dicas para o tabuleiro Inglês",
				text: [
					"Limpe um braço por vez e mantenha algumas bolinhas no centro para ajudar as outras.",
					"Uma bolinha no canto de um braço nunca pode ser pulada. Ela mesma precisa sair pulando, então mova-a enquanto ainda tem uma vizinha ao lado."
				]
			}
		],
		faq: [
			{
				q: "Qual é a solução mais curta?",
				a: "Sempre são 31 pulos. Se vários pulos seguidos com a mesma bolinha contam como uma jogada, a solução mais curta tem 18 jogadas. Ernest Bergholt a encontrou em 1912, e John Beasley provou em 1964 que não existe uma mais curta."
			},
			{
				q: "Por que são 31 pulos?",
				a: "Cada pulo tira uma bolinha. Para ir de 32 bolinhas a uma, você precisa tirar 31."
			}
		]
	},
	european: {
		title: "Resta Um no tabuleiro Europeu: solução, 37 buracos",
		description: "A melhor partida no tabuleiro Europeu com 37 buracos: 34 pulos que deixam 2 bolinhas, e por que deixar só 1 é impossível.",
		h1: "Como resolver o Resta Um no tabuleiro Europeu",
		answer: "O tabuleiro Europeu, também chamado de tabuleiro Francês, tem 37 buracos. Com o buraco central vazio, você nunca consegue terminar com uma só bolinha. O melhor resultado possível são duas bolinhas, e para isso são necessários 34 pulos. Aqui estão eles, um por um.",
		sections: [
			{
				title: "Quatro buracos a mais que o tabuleiro Inglês",
				text: [
					"O tabuleiro Europeu é a cruz do tabuleiro Inglês com um buraco extra em cada um dos quatro cantos internos. Ele parece mais redondo e tem mais opções de pulo.",
					"Esses quatro buracos também mudam o que é possível. No tabuleiro Inglês você pode deixar uma só bolinha. Aqui, com o mesmo buraco vazio no centro, não pode."
				]
			},
			{
				title: "Por que duas bolinhas é o melhor resultado",
				text: [
					"Pinte os buracos ao longo das diagonais com três cores. No início, há 12 bolinhas em cada cor. Para sobrar uma única bolinha, seria preciso chegar a números que nunca aparecem a partir daí."
				]
			},
			{
				title: "Dicas para o tabuleiro Europeu",
				text: [
					"Mire em duas bolinhas, não em uma. Assim você sabe quando jogou uma partida perfeita.",
					"Use os buracos extras dos cantos logo no início, enquanto eles ainda têm bolinhas vizinhas para pular."
				]
			}
		],
		faq: [
			{
				q: "Qual é a diferença entre o tabuleiro Inglês e o Europeu?",
				a: "O tabuleiro Inglês tem 33 buracos e o Europeu tem 37. Os quatro buracos extras ficam nos cantos internos da cruz."
			},
			{
				q: "Terminar com 2 bolinhas é uma partida perfeita?",
				a: "Sim. Com o buraco do meio vazio no início, ninguém consegue deixar menos de duas bolinhas no tabuleiro Europeu."
			}
		]
	},
	diamond: {
		title: "Resta Um no Losango: solução, 41 buracos",
		description: "A melhor partida no tabuleiro Losango de Resta Um com 41 buracos: 38 pulos que deixam 2 bolinhas. Siga cada pulo ou jogue aqui.",
		h1: "Como resolver o Resta Um no Losango",
		answer: "O tabuleiro Losango tem 41 buracos e começa com 40 bolinhas. Com o buraco do meio vazio, o melhor resultado possível são duas bolinhas, depois de 38 pulos. Deixar só uma é impossível. Abaixo você vê cada pulo de uma partida perfeita.",
		sections: [
			{
				title: "Um tabuleiro com borda difícil",
				text: [
					"O Losango tem 16 buracos na borda, e nenhuma bolinha pode pular por cima de uma bolinha que esteja em um deles. Cada bolinha da borda precisa ela mesma pular para dentro, e isso é o que torna o tabuleiro difícil."
				]
			},
			{
				title: "Por que duas bolinhas é o melhor resultado",
				text: [
					"Pinte os buracos das diagonais com três cores. No início, as cores têm 14, 14 e 12 bolinhas. Os três números são pares, e a partir daí é impossível deixar uma só."
				]
			},
			{
				title: "Dicas para o Losango",
				text: [
					"Traga bolinhas da borda o mais cedo possível.",
					"Não esvazie o meio rápido demais. As bolinhas da borda precisam ter por cima de quem pular."
				]
			}
		],
		faq: [
			{
				q: "Dá para terminar com uma só bolinha no tabuleiro Losango?",
				a: "Não quando o buraco do meio está vazio no início. O melhor resultado possível são duas bolinhas."
			},
			{
				q: "Quantos pulos tem uma partida perfeita no Losango?",
				a: "São 38 pulos para ir de 40 bolinhas a duas."
			}
		]
	},
	plus: {
		title: "Resta Um na Cruz: solução, 45 buracos",
		description: "Como vencer o tabuleiro Cruz de Resta Um com 45 buracos: todos os 43 pulos de 44 bolinhas para 1 no meio. Siga ou jogue.",
		h1: "Como resolver o Resta Um na Cruz",
		answer: "O tabuleiro Cruz tem 45 buracos e começa com 44 bolinhas. Dá para terminar com uma bolinha no meio, e para isso são necessários 43 pulos. É o maior dos sete tabuleiros do Ellen em que isso é possível.",
		sections: [
			{
				title: "O tabuleiro Inglês com braços mais longos",
				text: [
					"A Cruz tem a mesma forma do tabuleiro Inglês, mas cada braço tem três buracos de comprimento em vez de dois. Isso dá 12 buracos e 12 pulos a mais.",
					"O alemão Johann Christian Wiegleb descreveu um tabuleiro com 45 buracos em 1779."
				]
			},
			{
				title: "Dicas para a Cruz",
				text: [
					"Os braços longos são o problema. As bolinhas da ponta precisam de dois ou mais pulos para chegar ao meio, então comece por elas cedo.",
					"Esvazie um braço de cada vez, e deixe bolinhas perto do meio para os braços que ainda não esvaziou."
				]
			}
		],
		faq: [
			{
				q: "Dá para terminar com uma só bolinha no tabuleiro Cruz?",
				a: "Sim. Com o buraco do meio vazio no início, uma partida perfeita termina com uma bolinha no meio depois de 43 pulos."
			},
			{
				q: "A Cruz é mais difícil que o tabuleiro Inglês?",
				a: "É mais longa. O tabuleiro Inglês pede 31 pulos e a Cruz pede 43, então há mais chances de errar."
			}
		]
	},
	circle: {
		title: "Resta Um no Círculo: solução, 49 buracos",
		description: "A melhor partida no tabuleiro Círculo de Resta Um com 49 buracos: 46 pulos que deixam 2 bolinhas. Veja cada pulo ou jogue aqui.",
		h1: "Como vencer o Resta Um no Círculo",
		answer: "O tabuleiro Círculo tem 49 buracos e começa com 48 bolinhas. Com o buraco do meio vazio, o melhor resultado possível são duas bolinhas, depois de 46 pulos. É o maior tabuleiro do Ellen e a partida perfeita mais longa.",
		sections: [
			{
				title: "A partida mais longa",
				text: [
					"Uma partida perfeita no Círculo tem 46 pulos, contra 31 no tabuleiro Inglês. Há muito espaço no meio, então a primeira parte parece fácil. As últimas dez bolinhas decidem o jogo."
				]
			},
			{
				title: "Por que duas bolinhas é o melhor resultado",
				text: [
					"Pinte os buracos ao longo das diagonais com três cores. No início, as cores têm 18, 18 e 12 bolinhas. Os três números são pares, e a partir daí é impossível deixar uma só."
				]
			},
			{
				title: "Dicas para o Círculo",
				text: [
					"Quatro buracos ficam salientes: um em cima, um embaixo e um de cada lado. Uma bolinha ali só pode pular direto para dentro, então traga-a logo.",
					"Trabalhe primeiro na borda e mantenha as bolinhas juntas. Dois grupos distantes um do outro raramente se encontram de novo."
				]
			}
		],
		faq: [
			{
				q: "Dá para terminar com uma só bolinha no tabuleiro Círculo?",
				a: "Não quando o buraco do meio está vazio no início. O melhor resultado possível são duas bolinhas."
			},
			{
				q: "Quantos pulos tem uma partida perfeita no tabuleiro Círculo?",
				a: "São 46 pulos para ir de 48 bolinhas a duas."
			}
		]
	},
	arrow: {
		title: "Resta Um no tabuleiro Seta: solução, 29 buracos",
		description: "A melhor partida no tabuleiro Seta com 29 buracos: 25 pulos que deixam 3 bolinhas. Veja cada pulo ou jogue aqui.",
		h1: "Como resolver o Resta Um no tabuleiro Seta",
		answer: "O tabuleiro Seta tem 29 buracos e começa com 28 bolinhas. O melhor resultado possível são três bolinhas, depois de 25 pulos. Verificamos todas as posições que o tabuleiro pode alcançar, e nenhuma delas tem menos de três bolinhas.",
		sections: [
			{
				title: "Pequeno, mas nada fácil",
				text: [
					"A Seta é o segundo menor tabuleiro do Ellen, e o único em que terminar com três bolinhas é uma partida perfeita.",
					"Uma fileira de quatro buracos avança para a direita. As bolinhas ali só podem pular ao longo dela, nunca para cima ou para baixo."
				]
			},
			{
				title: "Dicas para a Seta",
				text: [
					"Cuide primeiro da fileira. Nossa partida perfeita começa com um pulo da fileira para o buraco vazio.",
					"Só há dois primeiros pulos possíveis: um vindo da direita e outro da esquerda.",
					"Fique de olho nos dois cantos pontudos à esquerda. Nenhuma bolinha pode pular por cima de uma bolinha que esteja ali."
				]
			}
		],
		faq: [
			{
				q: "Dá para terminar com uma só bolinha no tabuleiro Seta?",
				a: "Não. Com o buraco inicial usado no Ellen, o melhor resultado possível são três bolinhas."
			},
			{
				q: "Como vocês sabem que três é o melhor?",
				a: "Nosso programa passou por todas as posições que podem surgir no tabuleiro. Nenhuma partida termina com uma ou duas bolinhas."
			}
		]
	},
	impossible: {
		title: "Resta Um: por que nem sempre dá para deixar só 1",
		description: "Uma prova curta com três cores mostra por que alguns tabuleiros nunca terminam com uma só bolinha. Veja o melhor resultado dos sete tabuleiros.",
		name: "Por que às vezes não dá para deixar só uma",
		h1: "Por que alguns tabuleiros nunca terminam com uma só bolinha",
		answer: "Em alguns tabuleiros, é impossível terminar com uma só bolinha, por melhor que você jogue. Pinte os buracos com três cores ao longo das diagonais. Se as três cores começam com um número par de bolinhas, você nunca vai terminar com uma só.",
		sections: [
			{
				title: "A prova com três cores",
				text: [
					"Pinte os buracos ao longo das diagonais: vermelho, verde, azul, vermelho, verde, azul. Agora, quaisquer três buracos em linha têm três cores diferentes.",
					"Um pulo usa três buracos em linha. Duas cores perdem uma bolinha e a terceira ganha uma. Assim, a cada pulo, os três números mudam entre par e ímpar ao mesmo tempo.",
					"Se os três números são pares no início, eles serão sempre todos pares ou todos ímpares. Uma única bolinha no final significaria um, zero e zero: um número ímpar e dois pares. Isso nunca pode acontecer."
				]
			},
			{
				title: "Os sete tabuleiros",
				text: [
					"A tabela mostra quantas bolinhas cada cor tem no início. Nos tabuleiros Europeu, Losango e Círculo, os três números são pares, então o melhor que dá para fazer é deixar duas bolinhas.",
					"A Seta é um caso especial. As cores não descartam uma só bolinha, mas uma busca em todas as posições mostra que o melhor resultado são três."
				]
			}
		],
		faq: [
			{
				q: "Quais tabuleiros de Resta Um podem terminar com uma só bolinha?",
				a: "Com os buracos iniciais usados no Ellen, os tabuleiros Triângulo, Inglês e Cruz podem terminar com uma bolinha. O melhor resultado possível é de duas no Europeu, no Losango e no Círculo, e de três na Seta."
			},
			{
				q: "O buraco inicial faz diferença?",
				a: "Sim. Outro buraco vazio no início muda a quantidade de bolinhas em cada cor, e isso pode mudar o melhor resultado possível."
			}
		],
		table: {
			colours: "Bolinhas em cada cor",
			best: "Menos bolinhas que você pode deixar"
		}
	},
	daily: {
		title: "Resta Um diário: um desafio novo por dia",
		description: "Jogue o desafio diário de Resta Um em um tabuleiro de madeira, grátis e sem conta. Um desafio novo por dia em um dos sete tabuleiros.",
		name: "Desafio diário",
		h1: "Resta Um diário",
		answer: "Aqui tem um desafio novo de Resta Um todo dia. A data decide qual dos sete tabuleiros você recebe e quais buracos ficam vazios. Jogue aqui mesmo no navegador, grátis e sem conta.",
		sections: [
			{
				title: "Como funciona o desafio diário",
				text: [
					"O tabuleiro muda a cada dia: Triângulo, Seta, Inglês, Europeu, Losango, Cruz ou Círculo. Algumas bolinhas já estão fora do tabuleiro quando você começa, então cada dia pede um plano novo.",
					"As regras são as de sempre. Pule por cima de uma bolinha, tire-a e deixe o mínimo possível. Você tem 3 dicas."
				]
			},
			{
				title: "Mantenha uma sequência no app",
				text: [
					"O Ellen para iPhone também tem um desafio diário. Ele conta quantos dias seguidos você jogou, e funciona sem internet."
				]
			}
		],
		faq: [
			{
				q: "Quando chega o desafio novo?",
				a: "À meia-noite do seu fuso horário. A página usa a data do seu próprio celular ou computador."
			},
			{
				q: "O desafio diário é pago?",
				a: "Não. É grátis aqui e no app, sem anúncios."
			}
		]
	},
	names: {
		title: "História e nomes do Resta Um ao redor do mundo",
		description: "Senku, Solo noble, Brainvita, Resta Um: um jogo com muitos nomes. Veja de onde vem o Resta Um e como se chama em outros países.",
		name: "História e nomes",
		h1: "A história e os muitos nomes do Resta Um",
		answer: "O Resta Um tem mais de 300 anos. Os primeiros registros seguros vêm da França, em 1697. Desde então ele se espalhou pelo mundo e tem um nome diferente em quase cada país.",
		sections: [
			{
				title: "Da corte francesa ao seu celular",
				text: [
					"Em agosto de 1697 a revista francesa Mercure galant publicou o tabuleiro, as regras e alguns desafios. Uma gravura do mesmo ano mostra a Princesa de Soubise com o jogo ao seu lado.",
					"Em 1710 o matemático Gottfried Wilhelm Leibniz escreveu sobre o jogo. Em 1779 Johann Christian Wiegleb descreveu um tabuleiro maior, com 45 buracos.",
					"Em 1912 Ernest Bergholt resolveu o tabuleiro Inglês em 18 jogadas. Em 1964 John Beasley provou que ninguém consegue fazer em menos."
				]
			},
			{
				title: "O prisioneiro da Bastilha",
				text: [
					"Uma história popular diz que um prisioneiro na Bastilha, em Paris, inventou o jogo para passar o tempo. É uma boa história, mas não há prova disso."
				]
			},
			{
				title: "Como o jogo é chamado",
				text: [
					"A maioria dos nomes diz uma de duas coisas: que você joga sozinho, ou que você joga com pinos ou bolinhas em buracos. Aqui estão alguns deles."
				]
			}
		],
		faq: [
			{
				q: "Senku é o mesmo que Resta Um?",
				a: "Sim. Senku é o nome comum em espanhol. As regras são as mesmas."
			},
			{
				q: "Resta Um é o mesmo que o jogo de cartas paciência (solitaire)?",
				a: "Não. Em inglês os dois se chamam solitaire porque se joga sozinho. O Resta Um é jogado com pinos ou bolinhas em um tabuleiro com buracos."
			}
		],
		table: {
			country: "País",
			name: "Nome"
		}
	}
} satisfies Guides;

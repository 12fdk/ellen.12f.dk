import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Solution",
		solutionTitle: "Une partie parfaite, saut par saut",
		howToRead: "Comptez les rangs à partir du haut et les trous à partir de la gauche. Touchez un saut pour voir le plateau après ce saut.",
		step: "Du rang {r1}, trou {h1}, au rang {r2}, trou {h2}",
		at: "Saut {n} sur {total}",
		next: "Saut suivant",
		back: "Retour",
		facts: "Le plateau en chiffres",
		holes: "Trous",
		marbles: "Billes au départ",
		empty: "Trou vide au départ",
		hole: "Rang {row}, trou {hole}",
		best: "Le moins de billes qu’on puisse laisser",
		jumps: "Sauts dans une partie parfaite",
		board: "Plateau",
		questions: "Questions",
		more: "En savoir plus sur le solitaire à billes",
		allBoards: "Solutions pour les sept plateaux",
		updated: "Mis à jour le {date}",
		source: "Source\u00a0: Wikipédia",
		appLanguages: "L’application est disponible en anglais, allemand, espagnol, français et néerlandais."
	},
	rules: {
		title: "Comment jouer au solitaire à billes\u00a0: règles et conseils",
		description: "Les règles du solitaire à billes en trois étapes, des conseils pour laisser moins de billes et un plateau en bois pour vous entraîner ici même.",
		name: "Comment jouer",
		h1: "Comment jouer au solitaire à billes",
		answer: "Le solitaire à billes est un jeu de plateau pour un seul joueur. Faites sauter une bille par-dessus celle d’à côté, dans un trou vide, et retirez la bille que vous avez sautée. Continuez jusqu’à ce qu’aucune bille ne puisse sauter. Le but est d’en laisser le moins possible.",
		sections: [
			{
				title: "Les règles",
				text: [
					"Chaque trou contient une bille, sauf un. Une bille ne peut sauter que par-dessus une bille juste à côté, et seulement si le trou derrière cette bille est vide.",
					"On saute en ligne droite, jamais en tournant à angle droit. Sur les plateaux quadrillés, on saute vers le haut, le bas, la gauche ou la droite. Sur le triangle, on peut sauter dans les trois directions du plateau.",
					"Chaque saut retire exactement une bille. La partie est finie quand aucune bille ne peut sauter."
				]
			},
			{
				title: "Conseils pour laisser moins de billes",
				text: [
					"Travaillez du bord vers le centre. Une bille isolée sur le bord est difficile à ramener.",
					"Videz les coins tôt. Aucune bille ne peut sauter par-dessus une bille placée dans un coin\u00a0: c’est donc à elle d’en sortir en sautant.",
					"Terminez une partie du plateau avant de passer à la suivante, et prévoyez deux sauts à l’avance avant de jouer.",
					"Le bouton Annuler est un bon professeur. Quand vous êtes bloqué, revenez au dernier moment où vous aviez le choix."
				]
			},
			{
				title: "Quel plateau choisir pour commencer",
				text: [
					"Commencez par le triangle. Il a 15 trous, et une partie parfaite compte 13 sauts. Essayez ensuite le plateau anglais, le classique, avec 33 trous et 31 sauts."
				]
			}
		],
		faq: [
			{
				q: "Peut-on sauter en diagonale au solitaire à billes\u00a0?",
				a: "Pas sur les plateaux quadrillés comme le plateau anglais, où l’on saute vers le haut, le bas, la gauche ou la droite. Sur le triangle, on peut sauter le long des deux côtés inclinés et le long des rangs."
			},
			{
				q: "Quand a-t-on gagné\u00a0?",
				a: "Vous gagnez quand il ne reste qu’une seule bille. Sur les plateaux où c’est impossible, la meilleure partie en laisse deux ou trois."
			}
		]
	},
	triangle: {
		title: "Solitaire triangulaire\u00a0: solution en 13 sauts",
		description: "Comment gagner au solitaire triangulaire à 15 trous\u00a0: les 13 sauts, le meilleur trou de départ, et un plateau pour vous entraîner.",
		h1: "Comment résoudre le solitaire triangulaire",
		answer: "Avec le trou du haut vide, vous pouvez gagner au solitaire triangulaire à 15 trous en 13 sauts. Chaque saut retire une bille, et les 14 billes finissent par n’en faire qu’une. Suivez les 13 sauts ci-dessous, ou jouez d’abord sur le plateau.",
		sections: [
			{
				title: "Le triangle est-il difficile\u00a0?",
				text: [
					"Nous avons compté toutes les parties possibles. Avec le trou du haut vide, il y a 568 630 parties différentes, et 29 760 d’entre elles finissent avec une seule bille. Soit environ 1 sur 19.",
					"Le pire qui puisse vous arriver depuis ce départ est de rester bloqué avec 8 billes."
				]
			},
			{
				title: "Le meilleur trou de départ",
				text: [
					"On peut gagner à partir de n’importe quel trou de départ, mais certains sont bien plus cléments. Le milieu d’un côté donne le plus de parties gagnantes, environ 1 sur 13. Les trois trous au centre du plateau sont les plus difficiles\u00a0: seule 1 partie sur 89 environ finit avec une seule bille."
				]
			},
			{
				title: "Conseils pour le triangle",
				text: [
					"Les deux premiers sauts possibles sont symétriques\u00a0: peu importe lequel vous choisissez.",
					"Sortez les billes des trois coins. Là, aucune bille ne peut sauter par-dessus elles."
				]
			}
		],
		faq: [
			{
				q: "Peut-on toujours gagner au solitaire triangulaire\u00a0?",
				a: "On peut gagner à partir de chaque trou de départ, mais pas depuis n’importe quelle position. Un seul mauvais saut peut rendre impossible de finir avec une seule bille."
			},
			{
				q: "Où finit la dernière bille\u00a0?",
				a: "Si le trou du haut est vide au départ, la dernière bille ne peut finir que dans quatre trous\u00a0: celui du haut, le milieu du rang du bas, ou l’une des deux extrémités du rang 4."
			}
		],
		table: {
			start: "Trou vide au départ",
			games: "Parties possibles",
			wins: "Finissent avec une bille",
			corner: "Un coin",
			next: "À côté d’un coin",
			side: "Le milieu d’un côté",
			centre: "Un des trois trous du centre"
		}
	},
	english: {
		title: "Solitaire anglais\u00a0: la solution, de 32 billes à 1",
		description: "La solution du solitaire à billes anglais à 33 trous\u00a0: les 31 sauts, de 32 billes à une au centre. Suivez-les pas à pas ou jouez vous-même.",
		h1: "Comment résoudre le solitaire à billes anglais",
		answer: "Le solitaire à billes anglais a 33 trous et commence avec 32 billes et un trou vide au centre. Une partie parfaite compte 31 sauts et finit avec une bille au centre. Voici les 31 sauts, dans l’ordre.",
		sections: [
			{
				title: "Le plateau classique",
				text: [
					"Le plateau anglais est une croix dont chaque bras a trois trous de large. C’est à lui que la plupart des gens pensent quand on parle de solitaire à billes.",
					"Le plateau est identique vu des quatre côtés\u00a0: les quatre premiers sauts possibles sont donc un seul et même saut."
				]
			},
			{
				title: "Où peut finir la dernière bille",
				text: [
					"Si le trou du centre est vide au départ, une dernière bille seule ne peut finir que dans cinq trous\u00a0: le centre, ou le trou du milieu au bout de l’un des quatre bras."
				]
			},
			{
				title: "Conseils pour le plateau anglais",
				text: [
					"Videz un bras à la fois, et gardez quelques billes au centre pour aider les autres à sortir.",
					"Aucune bille ne peut jamais sauter par-dessus une bille placée dans le coin d’un bras. C’est à elle d’en sortir en sautant, alors jouez-la tant qu’elle a encore une voisine."
				]
			}
		],
		faq: [
			{
				q: "Quelle est la solution la plus courte\u00a0?",
				a: "Il faut toujours 31 sauts. Si plusieurs sauts d’affilée avec la même bille comptent pour un seul coup, la solution la plus courte compte 18 coups. Ernest Bergholt l’a trouvée en 1912, et John Beasley a démontré en 1964 qu’il n’en existe pas de plus courte."
			},
			{
				q: "Pourquoi faut-il 31 sauts\u00a0?",
				a: "Chaque saut retire une bille. Pour passer de 32 billes à une, il faut en retirer 31."
			}
		]
	},
	european: {
		title: "Solitaire européen (français)\u00a0: solution, 37 trous",
		description: "La meilleure partie de solitaire européen, ou français, à 37 trous\u00a0: 34 sauts qui laissent deux billes, et pourquoi une seule est impossible.",
		h1: "Comment résoudre le solitaire à billes européen",
		answer: "Le plateau européen, aussi appelé plateau français, a 37 trous. Avec le trou du centre vide, vous ne pouvez jamais finir avec une seule bille. Le meilleur résultat possible est de deux billes, et il faut 34 sauts. Les voici, un par un.",
		sections: [
			{
				title: "Quatre trous de plus que le plateau anglais",
				text: [
					"Le plateau européen est la croix anglaise avec un trou de plus dans chacun des quatre coins intérieurs. Il paraît plus rond et offre plus de façons de sauter.",
					"Ces quatre trous changent aussi ce qui est possible. Sur le plateau anglais, on peut laisser une seule bille. Ici, avec le même trou vide au centre, on ne peut pas."
				]
			},
			{
				title: "Pourquoi deux billes est le meilleur résultat",
				text: [
					"Coloriez les trous en suivant les diagonales avec trois couleurs. Au départ, chaque couleur compte 12 billes. Pour finir avec une seule bille, il faudrait des nombres qui n’apparaissent jamais à partir de là."
				]
			},
			{
				title: "Conseils pour le plateau européen",
				text: [
					"Visez deux billes, pas une. Vous saurez ainsi que vous avez réussi une partie parfaite.",
					"Utilisez tôt les trous supplémentaires des coins, tant qu’ils ont encore des voisines par-dessus lesquelles sauter."
				]
			}
		],
		faq: [
			{
				q: "Quelle est la différence entre le plateau anglais et le plateau européen\u00a0?",
				a: "Le plateau anglais a 33 trous et le plateau européen en a 37. Les quatre trous supplémentaires se trouvent dans les coins intérieurs de la croix."
			},
			{
				q: "Finir avec deux billes, est-ce une partie parfaite\u00a0?",
				a: "Oui. Avec le trou du centre vide au départ, personne ne peut laisser moins de deux billes sur le plateau européen."
			}
		]
	},
	diamond: {
		title: "Solitaire en losange\u00a0: solution, 41 trous",
		description: "La meilleure partie de solitaire sur le plateau en losange à 41 trous\u00a0: 38 sauts qui laissent deux billes. Suivez chaque saut ou jouez ici.",
		h1: "Comment résoudre le solitaire en losange",
		answer: "Le plateau en losange a 41 trous et commence avec 40 billes. Avec le trou du centre vide, le meilleur résultat possible est de deux billes, après 38 sauts. Une seule bille est impossible. Voici ci-dessous chaque saut d’une partie parfaite.",
		sections: [
			{
				title: "Un plateau avec un bord difficile",
				text: [
					"Le losange a 16 trous sur son bord, et aucune bille ne peut jamais sauter par-dessus une bille qui occupe l’un d’eux. Chaque bille du bord doit donc sauter elle-même vers l’intérieur, et c’est ce qui rend ce plateau difficile."
				]
			},
			{
				title: "Pourquoi deux billes est le meilleur résultat",
				text: [
					"Coloriez les trous en suivant les diagonales avec trois couleurs. Au départ, les couleurs comptent 14, 14 et 12 billes. Les trois nombres sont pairs, et à partir de là une seule bille est impossible."
				]
			},
			{
				title: "Conseils pour le losange",
				text: [
					"Ramenez les billes du bord vers l’intérieur dès que possible.",
					"Ne videz pas le centre trop vite. Les billes du bord ont besoin de quelque chose par-dessus quoi sauter."
				]
			}
		],
		faq: [
			{
				q: "Peut-on finir avec une seule bille sur le plateau en losange\u00a0?",
				a: "Non, pas quand le trou du centre est vide au départ. Le meilleur résultat possible est de deux billes."
			},
			{
				q: "Combien de sauts compte une partie parfaite sur le losange\u00a0?",
				a: "Il faut 38 sauts pour passer de 40 billes à deux."
			}
		]
	},
	plus: {
		title: "Solitaire en forme de plus\u00a0: solution, 45 trous",
		description: "Comment résoudre le solitaire Plus à 45 trous\u00a0: les 43 sauts pour passer de 44 billes à une au centre. Suivez-les ou jouez vous-même.",
		h1: "Comment résoudre le solitaire sur le plateau Plus",
		answer: "Le plateau Plus a 45 trous et commence avec 44 billes. Vous pouvez finir avec une seule bille au centre, en 43 sauts. C’est le plus grand des sept plateaux d’Ellen où une seule bille est possible.",
		sections: [
			{
				title: "Le plateau anglais aux bras plus longs",
				text: [
					"Le plateau Plus a la même forme que le plateau anglais, mais chaque bras compte trois trous de long au lieu de deux. Cela fait 12 trous et 12 sauts de plus.",
					"L’Allemand Johann Christian Wiegleb a décrit un plateau à 45 trous en 1779."
				]
			},
			{
				title: "Conseils pour le plateau Plus",
				text: [
					"Les longs bras sont le problème. Les billes du bout ont besoin de deux sauts ou plus pour atteindre le centre, alors occupez-vous d’elles tôt.",
					"Traitez un bras à la fois, et laissez des billes près du centre pour les bras que vous n’avez pas encore vidés."
				]
			}
		],
		faq: [
			{
				q: "Peut-on finir avec une seule bille sur le plateau Plus\u00a0?",
				a: "Oui. Avec le trou du centre vide au départ, une partie parfaite se termine par une seule bille au centre après 43 sauts."
			},
			{
				q: "Le plateau Plus est-il plus difficile que le plateau anglais\u00a0?",
				a: "Il est plus long. Le plateau anglais demande 31 sauts et le Plus 43, il y a donc plus d’occasions de se tromper."
			}
		]
	},
	circle: {
		title: "Solitaire rond\u00a0: solution du plateau à 49 trous",
		description: "La meilleure partie de solitaire sur le plateau rond à 49 trous\u00a0: 46 sauts qui laissent deux billes. Voyez chaque saut ou jouez ici.",
		h1: "Comment résoudre le solitaire rond",
		answer: "Le plateau Cercle a 49 trous et commence avec 48 billes. Avec le trou du centre vide, le meilleur résultat possible est de deux billes, après 46 sauts. C’est le plus grand plateau d’Ellen et la partie parfaite la plus longue.",
		sections: [
			{
				title: "La partie la plus longue",
				text: [
					"Une partie parfaite sur le cercle compte 46 sauts, contre 31 sur le plateau anglais. Il y a beaucoup de place au centre, le début semble donc facile. Les dix dernières billes décident de la partie."
				]
			},
			{
				title: "Pourquoi deux billes est le meilleur résultat",
				text: [
					"Coloriez les trous en suivant les diagonales avec trois couleurs. Au départ, les couleurs comptent 18, 18 et 12 billes. Les trois nombres sont pairs, et à partir de là une seule bille est impossible."
				]
			},
			{
				title: "Conseils pour le plateau Cercle",
				text: [
					"Quatre trous dépassent\u00a0: un en haut, un en bas et un de chaque côté. Une bille qui s’y trouve ne peut sauter que tout droit vers l’intérieur, alors faites-la rentrer tôt.",
					"Travaillez d’abord le long du bord et gardez les billes groupées. Deux groupes éloignés se rejoignent rarement."
				]
			}
		],
		faq: [
			{
				q: "Peut-on finir avec une seule bille sur le plateau Cercle\u00a0?",
				a: "Non, pas quand le trou du centre est vide au départ. Le meilleur résultat possible est de deux billes."
			},
			{
				q: "Combien de sauts compte une partie parfaite sur le plateau Cercle\u00a0?",
				a: "Il faut 46 sauts pour passer de 48 billes à deux."
			}
		]
	},
	arrow: {
		title: "Solitaire Flèche\u00a0: solution du plateau à 29 trous",
		description: "La meilleure partie de solitaire sur le plateau en flèche à 29 trous\u00a0: 25 sauts qui laissent trois billes. Voyez chaque saut ou jouez ici.",
		h1: "Comment résoudre le solitaire Flèche",
		answer: "Le plateau Flèche a 29 trous et commence avec 28 billes. Le meilleur résultat possible est de trois billes, après 25 sauts. Nous avons examiné toutes les positions qu’on peut atteindre sur ce plateau, et aucune ne compte moins de trois billes.",
		sections: [
			{
				title: "Petit, mais pas facile",
				text: [
					"La Flèche est le deuxième plus petit plateau d’Ellen, et le seul où finir avec trois billes est une partie parfaite.",
					"Une ligne de quatre trous dépasse à droite. Les billes qui s’y trouvent ne peuvent sauter que le long de cette ligne, jamais vers le haut ni vers le bas."
				]
			},
			{
				title: "Conseils pour le plateau Flèche",
				text: [
					"Occupez-vous d’abord de cette ligne. Notre partie parfaite commence par un saut depuis la ligne vers le trou vide.",
					"Il n’y a que deux premiers sauts possibles\u00a0: l’un par la droite et l’autre par la gauche.",
					"Méfiez-vous des deux coins pointus à gauche. Aucune bille ne peut sauter par-dessus une bille qui s’y trouve."
				]
			}
		],
		faq: [
			{
				q: "Peut-on finir avec une seule bille sur le plateau Flèche\u00a0?",
				a: "Non. Avec le trou de départ utilisé dans Ellen, trois billes est le meilleur résultat possible."
			},
			{
				q: "Comment sait-on que trois est le mieux\u00a0?",
				a: "Notre programme a parcouru toutes les positions qui peuvent se présenter sur ce plateau. Aucune partie ne se termine avec une ou deux billes."
			}
		]
	},
	impossible: {
		title: "Solitaire\u00a0: pourquoi parfois impossible d’en laisser une",
		description: "Une courte preuve avec trois couleurs montre pourquoi certains plateaux de solitaire ne finissent jamais à une bille. Avec le score des sept plateaux.",
		name: "Pourquoi une seule bille est parfois impossible",
		h1: "Pourquoi certains plateaux ne peuvent jamais finir avec une seule bille",
		answer: "Sur certains plateaux de solitaire à billes, il est impossible de finir avec une seule bille, aussi bien que vous jouiez. Coloriez les trous avec trois couleurs en suivant les diagonales. Si les trois couleurs commencent avec un nombre pair de billes, vous ne finirez jamais avec une seule.",
		sections: [
			{
				title: "La preuve avec trois couleurs",
				text: [
					"Coloriez les trous en suivant les diagonales\u00a0: rouge, vert, bleu, rouge, vert, bleu. Trois trous alignés ont alors toujours trois couleurs différentes.",
					"Un saut utilise trois trous alignés. Deux des couleurs perdent une bille et la troisième en gagne une. À chaque saut, les trois nombres passent donc en même temps de pair à impair ou l’inverse.",
					"Si les trois nombres sont pairs au départ, ils restent toujours tous pairs ou tous impairs. Une dernière bille donnerait un, zéro et zéro\u00a0: un nombre impair et deux pairs. Cela ne peut jamais arriver."
				]
			},
			{
				title: "Les sept plateaux",
				text: [
					"Le tableau indique combien de billes chaque couleur compte au départ. Sur les plateaux Européen, Losange et Cercle, les trois nombres sont pairs\u00a0: deux billes est donc le mieux que vous puissiez faire.",
					"La Flèche est un cas à part. Les couleurs n’excluent pas une seule bille, mais l’examen de toutes les positions montre que trois est le meilleur résultat."
				]
			}
		],
		faq: [
			{
				q: "Quels plateaux de solitaire à billes peuvent finir avec une seule bille\u00a0?",
				a: "Avec les trous de départ utilisés dans Ellen, les plateaux Triangle, Anglais et Plus peuvent finir avec une seule bille. Les plateaux Européen, Losange et Cercle finissent au mieux avec deux, et le plateau Flèche avec trois."
			},
			{
				q: "Le trou de départ a-t-il une importance\u00a0?",
				a: "Oui. Un autre trou vide au départ change le nombre de billes sur chaque couleur, ce qui peut modifier le meilleur résultat possible."
			}
		],
		table: {
			colours: "Billes sur chaque couleur",
			best: "Le moins de billes qu’on puisse laisser"
		}
	},
	daily: {
		title: "Solitaire à billes\u00a0: une énigme par jour",
		description: "Jouez à l’énigme de solitaire à billes du jour sur un plateau en bois, gratuitement et sans compte. Chaque jour, une nouvelle sur l’un des sept plateaux.",
		name: "Énigme du jour",
		h1: "Solitaire à billes du jour",
		answer: "Voici chaque jour une nouvelle énigme de solitaire à billes. La date désigne l’un des sept plateaux et les trous vides. Jouez ici même dans votre navigateur, gratuitement et sans compte.",
		sections: [
			{
				title: "Comment fonctionne l’énigme du jour",
				text: [
					"Le plateau change chaque jour\u00a0: Triangle, Flèche, Anglais, Européen, Losange, Plus ou Cercle. Certaines billes ont déjà disparu quand vous commencez, chaque jour demande donc un nouveau plan.",
					"Les règles sont les mêmes que d’habitude. Sautez par-dessus une bille, retirez-la et laissez-en le moins possible. Vous avez trois indices."
				]
			},
			{
				title: "Gardez une série dans l’application",
				text: [
					"Ellen pour iPhone propose aussi une énigme du jour. Elle compte le nombre de jours d’affilée où vous avez joué, et elle fonctionne sans internet."
				]
			}
		],
		faq: [
			{
				q: "Quand arrive la nouvelle énigme\u00a0?",
				a: "À minuit, heure de chez vous. La page utilise la date de votre téléphone ou de votre ordinateur."
			},
			{
				q: "L’énigme du jour est-elle payante\u00a0?",
				a: "Non. Elle est gratuite ici et dans l’application, sans publicité."
			}
		]
	},
	names: {
		title: "Solitaire à billes\u00a0: histoire et noms dans le monde",
		description: "Senku, Solo noble, Brainvita, Resta Um\u00a0: un seul jeu, de nombreux noms. Découvrez l’origine du solitaire à billes et ses noms dans les autres pays.",
		name: "Histoire et noms",
		h1: "L’histoire et les nombreux noms du solitaire à billes",
		answer: "Le solitaire à billes a plus de 300 ans. Les premières traces sûres viennent de France, en 1697. Depuis, il s’est répandu dans le monde entier et porte un nom différent dans presque chaque pays.",
		sections: [
			{
				title: "De la cour française à votre téléphone",
				text: [
					"En août 1697, la revue française Mercure galant publie le plateau, les règles et quelques problèmes. Une gravure de la même année montre la princesse de Soubise avec le jeu à côté d’elle.",
					"En 1710, le mathématicien Gottfried Wilhelm Leibniz écrit sur ce jeu. En 1779, Johann Christian Wiegleb décrit un plateau plus grand, à 45 trous.",
					"En 1912, Ernest Bergholt résout le plateau anglais en 18 coups. En 1964, John Beasley prouve que personne ne peut le faire en moins."
				]
			},
			{
				title: "Le prisonnier de la Bastille",
				text: [
					"Une histoire populaire raconte qu’un prisonnier de la Bastille, à Paris, aurait inventé le jeu pour passer le temps. C’est une belle histoire, mais rien ne la prouve."
				]
			},
			{
				title: "Comment s’appelle le jeu",
				text: [
					"La plupart des noms disent l’une de ces deux choses\u00a0: qu’on joue seul, ou qu’on joue avec des pions ou des billes dans des trous. En voici quelques-uns."
				]
			}
		],
		faq: [
			{
				q: "Senku, est-ce la même chose que le solitaire à billes\u00a0?",
				a: "Oui. Senku est le nom habituel en espagnol. Les règles sont les mêmes."
			},
			{
				q: "Le solitaire à billes, est-ce le même jeu que le solitaire aux cartes\u00a0?",
				a: "Non. Ils partagent un nom parce qu’on joue seul aux deux. Le solitaire à billes se joue avec des pions ou des billes sur un plateau à trous."
			}
		],
		table: {
			country: "Pays",
			name: "Nom"
		}
	}
} satisfies Guides;

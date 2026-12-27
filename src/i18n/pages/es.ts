import type { Guides } from '../index.ts';

export default {
	ui: {
		solution: "Solución",
		solutionTitle: "Una partida perfecta, salto a salto",
		howToRead: "Cuenta las filas desde arriba y los huecos desde la izquierda. Toca un salto para ver el tablero después de él.",
		step: "De la fila {r1}, hueco {h1}, a la fila {r2}, hueco {h2}",
		at: "Salto {n} de {total}",
		next: "Siguiente salto",
		back: "Atrás",
		facts: "El tablero en números",
		holes: "Huecos",
		marbles: "Fichas al empezar",
		empty: "Hueco vacío al empezar",
		hole: "Fila {row}, hueco {hole}",
		best: "Menos fichas que puedes dejar",
		jumps: "Saltos en una partida perfecta",
		board: "Tablero",
		questions: "Preguntas",
		more: "Más sobre el senku",
		allBoards: "Soluciones para los siete tableros",
		updated: "Actualizado el {date}",
		source: "Fuente: Wikipedia",
		appLanguages: "La app está en inglés, alemán, español, francés y neerlandés."
	},
	rules: {
		title: "Cómo se juega al senku: reglas y consejos",
		description: "Las reglas del senku en tres pasos, consejos para dejar menos fichas y un tablero de madera para practicar aquí mismo.",
		name: "Cómo se juega",
		h1: "Cómo se juega al senku",
		answer: "El senku es un juego de mesa para un solo jugador. Haz saltar una ficha por encima de la de al lado hasta un hueco vacío y quita la ficha que has saltado. Sigue hasta que ninguna ficha pueda saltar. El objetivo es dejar las menos fichas posibles.",
		sections: [
			{
				title: "Las reglas",
				text: [
					"Todos los huecos tienen una ficha menos uno. Una ficha solo puede saltar por encima de otra que esté justo a su lado, y solo si el hueco que hay detrás está vacío.",
					"Se salta en línea recta, nunca doblando una esquina. En los tableros de cuadrícula se salta hacia arriba, hacia abajo, a la izquierda y a la derecha. En el triángulo puedes saltar en las tres direcciones del tablero.",
					"Cada salto quita exactamente una ficha. La partida termina cuando ninguna ficha puede saltar."
				]
			},
			{
				title: "Consejos para dejar menos fichas",
				text: [
					"Trabaja desde el borde hacia el centro. Una ficha sola en el borde es difícil de recuperar.",
					"Vacía las esquinas pronto. Ninguna ficha puede saltar por encima de una ficha que está en una esquina, así que esa ficha tiene que salir saltando ella misma.",
					"Termina una parte del tablero antes de empezar la siguiente, y piensa dos saltos por adelantado antes de mover.",
					"Deshacer es un buen maestro. Cuando te atasques, vuelve al último punto en el que podías elegir."
				]
			},
			{
				title: "Con qué tablero empezar",
				text: [
					"Empieza por el triángulo. Tiene 15 huecos, y una partida perfecta lleva 13 saltos. Después prueba el tablero inglés, el clásico, con 33 huecos y 31 saltos."
				]
			}
		],
		faq: [
			{
				q: "¿Se puede saltar en diagonal en el senku?",
				a: "No en los tableros de cuadrícula como el inglés, donde se salta hacia arriba, hacia abajo, a la izquierda o a la derecha. En el triángulo puedes saltar a lo largo de los dos lados inclinados y de las filas."
			},
			{
				q: "¿Cuándo has ganado?",
				a: "Ganas cuando queda una sola ficha. En los tableros donde eso es imposible, la mejor partida deja dos o tres fichas."
			}
		]
	},
	triangle: {
		title: "Senku triangular: solución en 13 saltos",
		description: "Cómo ganar al senku triangular de 15 huecos: los 13 saltos, el mejor hueco para empezar y un tablero para probarlo tú mismo.",
		h1: "Cómo resolver el senku triangular",
		answer: "Con el hueco de arriba vacío, puedes ganar al senku triangular de 15 huecos en 13 saltos. Cada salto quita una ficha, así que 14 fichas se convierten en una. Sigue los 13 saltos de abajo, o juega primero en el tablero.",
		sections: [
			{
				title: "¿Es difícil el triángulo?",
				text: [
					"Hemos contado todas las partidas posibles. Con el hueco de arriba vacío hay 568.630 partidas distintas, y 29.760 de ellas acaban con una sola ficha. Es aproximadamente 1 de cada 19.",
					"Lo peor que te puede pasar desde ahí es atascarte con 8 fichas."
				]
			},
			{
				title: "El mejor hueco para empezar",
				text: [
					"Puedes ganar desde cualquier hueco inicial, pero algunos te lo ponen mucho más fácil. El centro de un lado es el que más partidas ganadoras da, aproximadamente 1 de cada 13. Los tres huecos del centro del tablero son los más difíciles: solo alrededor de 1 de cada 89 partidas acaba con una sola ficha."
				]
			},
			{
				title: "Consejos para el triángulo",
				text: [
					"Los dos primeros saltos posibles son simétricos, así que da igual cuál elijas.",
					"Saca las fichas de las tres esquinas. Allí ninguna ficha puede saltar por encima de ellas."
				]
			}
		],
		faq: [
			{
				q: "¿Siempre se puede ganar al senku triangular?",
				a: "Puedes ganar desde cualquier hueco inicial, pero no desde cualquier posición. Un solo salto equivocado puede hacer imposible acabar con una sola ficha."
			},
			{
				q: "¿Dónde acaba la última ficha?",
				a: "Si al empezar está vacío el hueco de arriba, la última ficha solo puede acabar en cuatro huecos: el de arriba, el centro de la fila de abajo o cualquiera de los dos extremos de la fila 4."
			}
		],
		table: {
			start: "Hueco vacío al empezar",
			games: "Partidas posibles",
			wins: "Acaban con una ficha",
			corner: "Una esquina",
			next: "Junto a una esquina",
			side: "El centro de un lado",
			centre: "Uno de los tres huecos centrales"
		}
	},
	english: {
		title: "Solución del senku inglés: de 32 fichas a 1",
		description: "La solución del senku inglés de 33 huecos: los 31 saltos, de 32 fichas a una en el centro. Síguelos paso a paso o juega tú.",
		h1: "Cómo resolver el senku inglés",
		answer: "El senku inglés tiene 33 huecos y empieza con 32 fichas y un hueco vacío en el centro. Una partida perfecta necesita 31 saltos y acaba con una ficha en el centro. Aquí están los 31 saltos en orden.",
		sections: [
			{
				title: "El tablero clásico",
				text: [
					"El tablero inglés es una cruz con brazos de tres huecos de ancho. Es el tablero que casi todo el mundo se imagina al oír senku.",
					"El tablero se ve igual desde los cuatro lados, así que los cuatro primeros saltos posibles son en realidad el mismo."
				]
			},
			{
				title: "Dónde puede acabar la última ficha",
				text: [
					"Con el hueco central vacío al empezar, la última ficha solo puede acabar en cinco huecos: el centro o el hueco del medio en el extremo de uno de los cuatro brazos."
				]
			},
			{
				title: "Consejos para el tablero inglés",
				text: [
					"Vacía un brazo a la vez y deja unas fichas en el centro para ayudar a las demás.",
					"Ninguna ficha puede saltar nunca por encima de una ficha que está en la esquina de un brazo. Tiene que salir saltando ella, así que muévela mientras todavía tenga una ficha al lado."
				]
			}
		],
		faq: [
			{
				q: "¿Cuál es la solución más corta?",
				a: "Siempre hacen falta 31 saltos. Si varios saltos seguidos con la misma ficha cuentan como un solo movimiento, la solución más corta tiene 18 movimientos. Ernest Bergholt la encontró en 1912, y John Beasley demostró en 1964 que no existe otra más corta."
			},
			{
				q: "¿Por qué hacen falta 31 saltos?",
				a: "Cada salto quita una ficha. Para pasar de 32 fichas a una hay que quitar 31."
			}
		]
	},
	european: {
		title: "Solución del senku europeo: 37 huecos",
		description: "La mejor partida en el tablero europeo o francés de 37 huecos: 34 saltos que dejan dos fichas, y por qué una sola es imposible.",
		h1: "Cómo resolver el senku europeo",
		answer: "El tablero europeo, también llamado francés, tiene 37 huecos. Con el hueco central vacío nunca puedes acabar con una sola ficha. El mejor resultado posible son dos fichas, y hacen falta 34 saltos. Aquí están, uno por uno.",
		sections: [
			{
				title: "Cuatro huecos más que el tablero inglés",
				text: [
					"El tablero europeo es la cruz inglesa con un hueco más en cada una de las cuatro esquinas interiores. Parece más redondeado y ofrece más formas de saltar.",
					"Esos cuatro huecos también cambian lo que es posible. En el tablero inglés puedes dejar una sola ficha. Aquí, con el mismo hueco vacío en el centro, no."
				]
			},
			{
				title: "Por qué dos fichas es el mejor resultado",
				text: [
					"Colorea los huecos siguiendo las diagonales con tres colores. Al empezar hay 12 fichas en cada color. Para acabar con una sola ficha harían falta unas cantidades que nunca se dan partiendo de ahí."
				]
			},
			{
				title: "Consejos para el tablero europeo",
				text: [
					"Ponte como meta dos fichas, no una. Así sabrás cuándo has jugado una partida perfecta.",
					"Usa pronto los huecos extra de las esquinas, mientras aún tengan al lado fichas por encima de las que saltar."
				]
			}
		],
		faq: [
			{
				q: "¿Cuál es la diferencia entre el tablero inglés y el europeo?",
				a: "El tablero inglés tiene 33 huecos y el europeo, 37. Los cuatro huecos de más están en las esquinas interiores de la cruz."
			},
			{
				q: "¿Dos fichas es una partida perfecta?",
				a: "Sí. Con el hueco central vacío al empezar, nadie puede dejar menos de dos fichas en el tablero europeo."
			}
		]
	},
	diamond: {
		title: "Senku en rombo: solución, 41 huecos",
		description: "La mejor partida en el tablero de senku en rombo de 41 huecos: 38 saltos que dejan dos fichas. Sigue cada salto o juega aquí.",
		h1: "Cómo resolver el senku en rombo",
		answer: "El tablero en rombo tiene 41 huecos y empieza con 40 fichas. Con el hueco central vacío, el mejor resultado posible son dos fichas, tras 38 saltos. Una sola ficha es imposible. Abajo tienes todos los saltos de una partida perfecta.",
		sections: [
			{
				title: "Un tablero con un borde difícil",
				text: [
					"El rombo tiene 16 huecos en el borde, y ninguna ficha puede saltar nunca por encima de una que esté en uno de ellos. Cada ficha del borde tiene que saltar ella misma hacia dentro, y eso es lo que hace difícil este tablero."
				]
			},
			{
				title: "Por qué dos fichas es el mejor resultado",
				text: [
					"Colorea los huecos siguiendo las diagonales con tres colores. Al empezar, los colores tienen 14, 14 y 12 fichas. Las tres cantidades son pares, y partiendo de ahí es imposible dejar una sola ficha."
				]
			},
			{
				title: "Consejos para el rombo",
				text: [
					"Saca fichas del borde lo antes que puedas.",
					"No vacíes el centro demasiado rápido. Las fichas del borde necesitan algo por encima de lo que saltar."
				]
			}
		],
		faq: [
			{
				q: "¿Se puede acabar con una sola ficha en el tablero de rombo?",
				a: "No, si el hueco central está vacío al empezar. El mejor resultado posible son dos fichas."
			},
			{
				q: "¿Cuántos saltos tiene una partida perfecta en el rombo?",
				a: "Hacen falta 38 saltos para pasar de 40 fichas a dos."
			}
		]
	},
	plus: {
		title: "Senku Más, en forma de cruz: solución, 45 huecos",
		description: "Cómo resolver el senku en forma de cruz de 45 huecos, el tablero Más: los 43 saltos de 44 fichas a una en el centro. Síguelos o juega.",
		h1: "Cómo resolver el senku en el tablero Más",
		answer: "El tablero Más tiene 45 huecos y empieza con 44 fichas. Puedes acabar con una sola ficha en el centro, y hacen falta 43 saltos. Es el mayor de los siete tableros de Ellen en los que es posible dejar una sola ficha.",
		sections: [
			{
				title: "El tablero inglés con brazos más largos",
				text: [
					"El tablero Más tiene la misma forma que el inglés, pero cada brazo mide tres huecos de largo en lugar de dos. Eso supone 12 huecos y 12 saltos más.",
					"El alemán Johann Christian Wiegleb describió un tablero de 45 huecos en 1779."
				]
			},
			{
				title: "Consejos para el tablero Más",
				text: [
					"El problema son los brazos largos. Las fichas de las puntas necesitan dos o más saltos para llegar al centro, así que empieza pronto con ellas.",
					"Ocúpate de un brazo cada vez, y reserva fichas cerca del centro para los brazos que aún no has vaciado."
				]
			}
		],
		faq: [
			{
				q: "¿Se puede acabar con una sola ficha en el tablero Más?",
				a: "Sí. Con el hueco central vacío al empezar, una partida perfecta acaba con una ficha en el centro tras 43 saltos."
			},
			{
				q: "¿El tablero Más es más difícil que el inglés?",
				a: "Es más largo. El tablero inglés requiere 31 saltos y el Más, 43, así que hay más ocasiones de equivocarse."
			}
		]
	},
	circle: {
		title: "Senku en círculo: solución, 49 huecos",
		description: "La mejor partida en el tablero redondo de senku de 49 huecos: 46 saltos que dejan dos fichas. Mira cada salto o juega aquí.",
		h1: "Cómo resolver el senku en círculo",
		answer: "El tablero Círculo tiene 49 huecos y empieza con 48 fichas. Con el hueco central vacío, el mejor resultado posible son dos fichas, tras 46 saltos. Es el tablero más grande de Ellen y el de la partida perfecta más larga.",
		sections: [
			{
				title: "La partida más larga",
				text: [
					"Una partida perfecta en el círculo tiene 46 saltos, frente a los 31 del tablero inglés. Hay mucho espacio en el centro, así que la primera parte parece fácil. Las diez últimas fichas deciden la partida."
				]
			},
			{
				title: "Por qué dos fichas es el mejor resultado",
				text: [
					"Colorea los huecos siguiendo las diagonales con tres colores. Al empezar, los colores tienen 18, 18 y 12 fichas. Las tres cantidades son pares, y partiendo de ahí es imposible dejar una sola ficha."
				]
			},
			{
				title: "Consejos para el tablero Círculo",
				text: [
					"Cuatro huecos sobresalen: uno arriba, uno abajo y uno a cada lado. Una ficha ahí solo puede saltar en línea recta hacia dentro, así que métela pronto.",
					"Trabaja primero en el borde y mantén las fichas juntas. Dos grupos lejos uno del otro rara vez se vuelven a encontrar."
				]
			}
		],
		faq: [
			{
				q: "¿Se puede acabar con una sola ficha en el tablero Círculo?",
				a: "No, si el hueco central está vacío al empezar. El mejor resultado posible son dos fichas."
			},
			{
				q: "¿Cuántos saltos tiene una partida perfecta en el tablero Círculo?",
				a: "Hacen falta 46 saltos para pasar de 48 fichas a dos."
			}
		]
	},
	arrow: {
		title: "Senku Flecha: solución, 29 huecos",
		description: "La mejor partida en el tablero de senku en forma de flecha, de 29 huecos: 25 saltos que dejan tres fichas. Mira cada salto o juega aquí.",
		h1: "Cómo resolver el senku en el tablero Flecha",
		answer: "El tablero Flecha tiene 29 huecos y empieza con 28 fichas. El mejor resultado posible son tres fichas, tras 25 saltos. Hemos examinado todas las posiciones que se pueden alcanzar en el tablero, y ninguna tiene menos de tres fichas.",
		sections: [
			{
				title: "Pequeño, pero no fácil",
				text: [
					"La Flecha es el segundo tablero más pequeño de Ellen y el único en el que tres fichas es una partida perfecta.",
					"Una fila de cuatro huecos sobresale por la derecha. Las fichas que están ahí solo pueden saltar a lo largo de la fila, nunca hacia arriba ni hacia abajo."
				]
			},
			{
				title: "Consejos para el tablero Flecha",
				text: [
					"Ocúpate primero de esa fila. Nuestra partida perfecta empieza con un salto desde la fila al hueco vacío.",
					"Solo hay dos primeros saltos posibles: uno desde la derecha y otro desde la izquierda.",
					"Cuidado con las dos esquinas en punta de la izquierda. Allí ninguna ficha puede saltar por encima de otra."
				]
			}
		],
		faq: [
			{
				q: "¿Se puede acabar con una sola ficha en el tablero Flecha?",
				a: "No. Con el hueco inicial que usa Ellen, tres fichas es el mejor resultado posible."
			},
			{
				q: "¿Cómo se sabe que tres es lo mejor?",
				a: "Nuestro programa ha recorrido todas las posiciones que pueden darse en el tablero. Ninguna partida termina con una o dos fichas."
			}
		]
	},
	impossible: {
		title: "Por qué en algunos tableros de senku no queda una sola",
		description: "Una demostración breve con tres colores explica por qué en algunos tableros de senku nunca queda una sola ficha. Con el mejor resultado de los siete.",
		name: "Por qué a veces es imposible dejar una sola ficha",
		h1: "Por qué en algunos tableros nunca puede quedar una sola ficha",
		answer: "En algunos tableros de senku es imposible dejar una sola ficha, por muy bien que juegues. Colorea los huecos con tres colores siguiendo las diagonales. Si los tres colores empiezan con un número par de fichas, nunca podrás acabar con una.",
		sections: [
			{
				title: "La demostración con tres colores",
				text: [
					"Colorea los huecos siguiendo las diagonales: rojo, verde, azul, rojo, verde, azul. Así, tres huecos seguidos en línea tienen siempre tres colores distintos.",
					"Un salto usa tres huecos en línea. Dos de los colores pierden una ficha y el tercero gana una. Por eso, con cada salto las tres cantidades cambian a la vez de par a impar o al revés.",
					"Si las tres cantidades son pares al empezar, siempre son las tres pares o las tres impares. Una sola ficha final significaría uno, cero y cero: una cantidad impar y dos pares. Eso no puede ocurrir nunca."
				]
			},
			{
				title: "Los siete tableros",
				text: [
					"La tabla muestra cuántas fichas tiene cada color al empezar. En los tableros Europeo, Rombo y Círculo las tres cantidades son pares, así que dos fichas es lo mejor que puedes lograr.",
					"La Flecha es un caso especial. Los colores no descartan una sola ficha, pero la búsqueda en todas las posiciones muestra que tres es el mejor resultado."
				]
			}
		],
		faq: [
			{
				q: "¿En qué tableros de senku puede quedar una sola ficha?",
				a: "Con los huecos iniciales que usa Ellen, los tableros Triángulo, Inglés y Más pueden acabar con una sola ficha. En Europeo, Rombo y Círculo lo mejor son dos, y en Flecha, tres."
			},
			{
				q: "¿Importa el hueco vacío inicial?",
				a: "Sí. Si al empezar el hueco vacío es otro, cambia el número de fichas de cada color, y eso puede cambiar el mejor resultado posible."
			}
		],
		table: {
			colours: "Fichas por color",
			best: "Menos fichas que puedes dejar"
		}
	},
	daily: {
		title: "Senku diario: un puzle nuevo cada día",
		description: "Juega al puzle de senku de hoy en un tablero de madera, gratis y sin cuenta. Cada día hay uno nuevo en uno de los siete tableros.",
		name: "Puzle diario",
		h1: "Senku diario",
		answer: "Aquí tienes cada día un puzle nuevo de senku. La fecha decide cuál de los siete tableros te toca y qué huecos están vacíos. Juégalo aquí mismo en el navegador, gratis y sin cuenta.",
		sections: [
			{
				title: "Cómo funciona el puzle diario",
				text: [
					"El tablero cambia de un día a otro: Triángulo, Flecha, Inglés, Europeo, Rombo, Más o Círculo. Al empezar ya faltan algunas fichas, así que cada día necesitas un plan nuevo.",
					"Las reglas son las de siempre. Salta por encima de una ficha, quítala y deja las menos posibles. Tienes tres pistas."
				]
			},
			{
				title: "Mantén una racha en la app",
				text: [
					"Ellen para iPhone también tiene un puzle diario. La app cuenta cuántos días seguidos has jugado y funciona sin internet."
				]
			}
		],
		faq: [
			{
				q: "¿Cuándo sale el puzle nuevo?",
				a: "A medianoche, estés donde estés. La página usa la fecha de tu teléfono o de tu ordenador."
			},
			{
				q: "¿El puzle diario cuesta algo?",
				a: "No. Es gratis aquí y en la app, sin anuncios."
			}
		]
	},
	names: {
		title: "Historia y nombres del senku en el mundo",
		description: "Senku, Solo noble, Brainvita, Resta Um: un juego con muchos nombres. Lee de dónde viene el senku y cómo se llama en otros países.",
		name: "Historia y nombres",
		h1: "La historia y los muchos nombres del senku",
		answer: "El senku tiene más de 300 años. Los primeros indicios seguros son de Francia, en 1697. Desde entonces se ha extendido por todo el mundo y tiene un nombre distinto en casi cada país.",
		sections: [
			{
				title: "De la corte francesa a tu teléfono",
				text: [
					"En agosto de 1697 la revista francesa Mercure galant publicó el tablero, las reglas y algunos puzles. Un grabado del mismo año muestra a la princesa de Soubise con el juego a su lado.",
					"En 1710 el matemático Gottfried Wilhelm Leibniz escribió sobre el juego. En 1779 Johann Christian Wiegleb describió un tablero más grande, con 45 huecos.",
					"En 1912 Ernest Bergholt resolvió el tablero inglés en 18 movimientos. En 1964 John Beasley demostró que nadie puede hacerlo en menos."
				]
			},
			{
				title: "El preso de la Bastilla",
				text: [
					"Según una historia muy conocida, un preso de la Bastilla, en París, inventó el juego para pasar el rato. Es una buena historia, pero no hay ninguna prueba."
				]
			},
			{
				title: "Cómo se llama el juego",
				text: [
					"La mayoría de los nombres dicen una de dos cosas: que se juega solo, o que se juega con fichas o canicas en huecos. Aquí tienes algunos."
				]
			}
		],
		faq: [
			{
				q: "¿El senku es lo mismo que el solitario de fichas?",
				a: "Sí. Senku es el nombre habitual en español, y solitario de fichas es otra forma de llamarlo. Las reglas son las mismas."
			},
			{
				q: "¿El senku es lo mismo que el solitario de naipes?",
				a: "No. Comparten el nombre de solitario porque a los dos se juega solo. El senku se juega con fichas o canicas sobre un tablero con huecos."
			}
		],
		table: {
			country: "País",
			name: "Nombre"
		}
	}
} satisfies Guides;

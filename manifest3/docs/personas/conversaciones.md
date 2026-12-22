---
titulo: Conversaciones
resumen: Cómo se habla con cualquiera: hilos, respuestas, qué ideas tiene cada persona y qué recuerda de lo que ya le has dicho.
estado: hecho
actualizado: 2026-12-22
codigo: [src/dialogo.js, src/conversaciones.js, src/ficha-dialogo.js, src/dialogo.css, src/charlas-cabeza.js, src/charlas-barrio.js, src/charlas-trabajo.js, src/charlas-calle.js, src/charlas-comunes.js, src/charlas-miedos.js]
skills: [ampliar-conversaciones]
---
# Conversaciones

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Personas](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [Cómo se ve](#cómo-se-ve)
- [Cómo avanza](#cómo-avanza)
- [Qué provoca](#qué-provoca)
- [De qué hablan](#de-qué-hablan)
- [Cómo se usa desde otra parte](#cómo-se-usa-desde-otra-parte)
- [Límites](#límites)
- [Cómo se añade otra](#cómo-se-añade-otra)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué es

Hablar con alguien abre una conversación con varios hilos. Quien juega elige qué contestar y cada respuesta lleva a un sitio distinto. El tiempo se para mientras dura.

## Cómo se ve

| Elemento | Qué es |
|---|---|
| Bocadillo blanco con la punta hacia la foto | Lo que dice esa persona, y nada más |
| Línea en cursiva | Lo que se ve: un gesto o una situación. Nadie lo dice |
| «Tú» | Lo que acabas de contestar |
| Botones oscuros | Lo que puedes contestar ahora |

La misma presentación sirve para quien duda, quien mira desde la acera, la capitana y la persona infiltrada. Se deja con la × o con Escape. En un móvil tumbado, las respuestas van en columnas.

## Cómo avanza

1. La primera frase ofrece dos o tres hilos.
2. Dentro de un hilo, una segunda respuesta decide cómo termina. La otra salida ya no se ve en esa partida: es lo que hace que cada charla sea de quien la tiene.
3. Al acabar un hilo se ofrecen los que quedan y despedirse.
4. Al volver, la persona saluda de otra manera y solo salen los hilos pendientes. Lo dicho se recuerda en `p.dicho`, también de una misión a otra.
5. Cuando no queda nada nuevo, contesta con un bocadillo en la calle, sin ventana.

## Qué provoca

Empezar a hablar sube el activismo y baja el miedo, y solo cuenta otra vez pasados unos segundos. Algunas respuestas añaden calma, valor o activismo. Las confidencias destapan los recortes de su historia en la [ficha](../interfaz/ficha.md).

## De qué hablan

Cada persona del reparto tiene su conversación, escrita desde su oficio, su miedo y su motivo. El resto de la mani usa las de `src/charlas-comunes.js`, según su motivo, y habla de su propio miedo con `src/charlas-miedos.js`. Las criaturas tienen las suyas.

El fondo común es la alienación y cómo puede liberarse una persona. Se apoya en dos autores, con palabras propias:

| Idea | De dónde viene | Quién la lleva, por ejemplo |
|---|---|---|
| Se puede vivir con comodidad y sin libertad | Marcuse, «El hombre unidimensional» | Mónica, Carlos, Vera |
| Hay necesidades que no son nuestras | Marcuse | Samir, la gente que lucha por el trabajo |
| La técnica ya permitiría trabajar mucho menos | Marcuse | Leo, Ana, Miguel |
| El lenguaje oficial borra el conflicto | Marcuse | Luis, Vicente, María |
| El arte guarda la forma de una vida que aún no existe | Marcuse | Olga, Pepa |
| Para ser alguien hay que romper el mundo que protege | Hesse, «Demian» | Mónica, Carlos, Consuelo |
| Dentro de cada persona hay muchas, y falta reír y bailar | Hesse, «El lobo estepario» | Juan, Paco, Yara |
| Vivir no se enseña: se escucha y se va a mirar | Hesse, «Siddhartha» | Ángel, Consuelo |
| Una escuela que solo exige rompe a quien aprende | Hesse, «Bajo las ruedas» | Nil, Vicente |

Las obras se nombran pocas veces y siempre como resumen de quien habla, nunca como cita literal. Los personajes no dan la razón a un solo bando: hay dudas, contradicciones y cuidado por quien está enfrente.

También hay información real: la huelga minera asturiana de 1962 la cuenta Francisco, el artículo 21 de la Constitución lo explica Nadia, y los derechos de una persona detenida, Noa.

## Cómo se usa desde otra parte

- **En la calle:** `hacer('conversar', id)`. Devuelve `false` si esa persona no quiere o no puede, y entonces lo dice en la calle. Quién quiere hablar lo decide el [trato](trato.md).
- **Fuera de la partida:** `src/dialogo.js` no conoce la simulación. `empezar` crea el diálogo, `vista` dice quién habla, qué dice y qué se puede contestar, y `responder` avanza. Cada nodo puede tener otra voz con `quien`. `dialogoHtml`, en `src/ficha-dialogo.js`, lo pinta.

## Límites

- Las respuestas valen para cualquiera a quien se lleve; todavía no cambian según quién habla, salvo cuando esa persona sale nombrada.
- A quien se intenta sumar desde la acera se le sigue convenciendo con uno de los tres motivos, sin más hilos.

`tests/dialogo.test.js` comprueba que no hay hilos rotos, que las frases son cortas y que toda conversación termina.

## Cómo se añade otra

Con la skill [ampliar conversaciones](../../../.claude/skills/ampliar-conversaciones/SKILL.md).

## Relacionado

- [Reparto](reparto.md): identidad, miedo y motivo de cada persona.
- [Trato](trato.md): por qué alguien no quiere hablar.
- [Interfaz en capturas](../arte/galeria/interfaz.md)

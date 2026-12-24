---
titulo: Conversaciones
resumen: Cómo se habla con cualquiera: hilos, respuestas, qué ideas tiene cada persona y qué recuerda de lo que ya le has dicho.
estado: hecho
actualizado: 2026-12-23
codigo: [src/dialogo.js, src/conversaciones.js, src/ficha-dialogo.js, src/dialogo.css, src/charlas-cabeza.js, src/charlas-barrio.js, src/charlas-trabajo.js, src/charlas-calle.js, src/charlas-comunes.js, src/charlas-acera.js, qa/charla.mjs, src/charlas-miedos.js]
skills: [ampliar-conversaciones]
---
# Conversaciones

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Personas](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [Cómo se ve](#cómo-se-ve)
- [Mientras se habla](#mientras-se-habla)
- [Con quien mira desde la acera](#con-quien-mira-desde-la-acera)
- [Cómo avanza](#cómo-avanza)
- [Qué provoca](#qué-provoca)
- [De qué hablan](#de-qué-hablan)
- [Cómo se usa desde otra parte](#cómo-se-usa-desde-otra-parte)
- [Límites](#límites)
- [Cómo se añade otra](#cómo-se-añade-otra)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué es

Hablar con alguien abre una conversación con varios hilos. Quien juega elige qué contestar y cada respuesta lleva a un sitio distinto. El tiempo no se para: la mani sigue andando mientras se habla.

## Cómo se ve

Un panel en la parte alta de la pantalla, con la cara de quien habla arriba y la tuya junto a lo que puedes contestar. La calle queda libre debajo.

| Elemento | Qué es |
|---|---|
| Bocadillo blanco con la punta hacia la foto | Lo que dice esa persona, y nada más |
| Línea en cursiva | Lo que se ve: un gesto o una situación. Nadie lo dice |
| «Tú» | Lo que acabas de contestar |
| Botones oscuros | Lo que puedes contestar ahora, también con los números del teclado |

La misma presentación sirve para quien duda, quien mira desde la acera, quien conduce, la capitana y la persona infiltrada. Mientras se habla se recoge la pancarta de arriba, para dejar más calle a la vista. En un móvil en vertical el panel ocupa el sitio del objetivo y del mapa; tumbado, las respuestas van en columnas y el mapa se queda.

## Mientras se habla

- **Se puede hacer todo lo demás:** caminar, pedir, cantar o abrir el mapa.
- **La otra persona te acompaña.** Si no te mueves, camina a tu lado con la mani, también por la acera. Con la capitana o con alguien al volante es tu personaje quien se queda parado.
- **Si te alejas, se corta.** A partir de `CORTE` metros, en `src/nucleo.js`, la conversación se queda a medias y se avisa. También se corta al pasar a manejar a otra persona, al hablar con alguien más o si detienen o hieren a una de las dos.
- **Quien duda no se marcha** mientras le escuchas.
- **Se deja** con la × o con Escape. Pinchar la calle no la cierra: sirve para caminar.

Un cruce de la ruta sí para el tiempo. Al contestarlo, la conversación sigue donde estaba.

## Con quien mira desde la acera

Primero dice algo que da una pista de lo que le mueve y se le contesta con uno de los tres motivos. Si se acierta, se suma. Si no, cuenta por qué no viene, con las conversaciones de `src/charlas-acera.js`: cada hilo le acerca un poco y se le puede convencer hablando. Si se suma en mitad de la charla, la charla sigue.

## Cómo avanza

1. La primera frase ofrece dos o tres hilos.
2. Dentro de un hilo, una segunda respuesta decide cómo termina. La otra salida ya no se ve en esa partida: es lo que hace que cada charla sea de quien la tiene.
3. Al acabar un hilo se ofrecen los que quedan y despedirse.
4. Al volver, la persona saluda de otra manera y solo salen los hilos pendientes. Lo dicho se recuerda en `p.dicho`, también de una misión a otra.
5. Cuando no queda nada nuevo, contesta con un bocadillo en la calle, sin ventana.

## Qué provoca

Empezar a hablar sube el activismo y baja el miedo, y solo cuenta otra vez pasados unos segundos. Algunas respuestas añaden calma, valor o activismo, y en la acera, apoyo a la mani. Las confidencias destapan los recortes de su historia en la [ficha](../interfaz/ficha.md).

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

Quien va a la sala de [la imprenta](../historia/la-imprenta.md) lo cuenta primero, con las conversaciones `sala-…` de `src/charlas-imprenta.js`. Al agotarlas sale su conversación de siempre. Adela, que solo habla de eso, tiene ahí la suya.

## Cómo se usa desde otra parte

- **En la calle:** `hacer('conversar', id)`. La conversación abierta está en `s.charla`, que vale `null` cuando no hay ninguna. `hablando(s, id)`, en `src/nucleo.js`, dice si alguien está en ella. Devuelve `false` si esa persona no quiere o no puede, y entonces lo dice en la calle. Quién quiere hablar lo decide el [trato](trato.md).
- **Fuera de la partida:** `src/dialogo.js` no conoce la simulación. `empezar` crea el diálogo, `vista` dice quién habla, qué dice y qué se puede contestar, y `responder` avanza. Cada nodo puede tener otra voz con `quien`. En la calle lo pinta `charlaHtml`, en `src/ficha-dialogo.js`; una asamblea usa `bocadillo` y pone sus propios botones.

## Límites

- Las respuestas valen para cualquiera a quien se lleve; todavía no cambian según quién habla, salvo cuando esa persona sale nombrada.
- Con quien conduce solo se elige un motivo, sin más hilos.
- En un móvil en vertical no se ven el objetivo ni el mapa mientras se habla. Los avisos sí.

`tests/dialogo.test.js` comprueba que no hay hilos rotos, que las frases son cortas, que toda conversación termina, que la mani sigue y que alejarse la corta. `node qa/charla.mjs <carpeta>` lo prueba en la pantalla, en cinco tamaños.

## Cómo se añade otra

Con la skill [ampliar conversaciones](../../../.claude/skills/ampliar-conversaciones/SKILL.md).

## Relacionado

- [Reparto](reparto.md): identidad, miedo y motivo de cada persona.
- [Trato](trato.md): por qué alguien no quiere hablar.
- [Interfaz en capturas](../arte/galeria/interfaz.md)

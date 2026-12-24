---
titulo: Asambleas
resumen: Lo que se cuenta entre una mani y la siguiente: días que pasan, asamblea, qué falló y qué se decide.
estado: en-curso
actualizado: 2026-12-24
codigo: [src/asambleas.js, src/asamblea.js, src/asamblea.css, src/escenario.js, src/lugares.js, tests/asambleas.test.js, tests/paridad.test.js, qa/asambleas.mjs]
skills: [ampliar-asambleas]
---
# Asambleas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Historia](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [De «Cuatro gatos» a «La víspera»](#de-cuatro-gatos-a-la-víspera)
- [Las decisiones](#las-decisiones)
- [Cómo se ve y se maneja](#cómo-se-ve-y-se-maneja)
- [Cómo funciona](#cómo-funciona)
- [Cómo se añade otra](#cómo-se-añade-otra)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Entre una mani y la siguiente se cuenta lo que ha pasado en esos días y se asiste a la asamblea que la prepara. De momento existe la que va de «Cuatro gatos» a «La víspera». Las tres últimas de la progresión ocurren el mismo día, el del cierre, y pasan de una a otra sin contar nada.

## Qué es

Es una parte de historia en la que se toman decisiones. Sirve para cuatro cosas:

- **Que pase el tiempo.** Una hoja de calendario dice el día y se arranca al cambiar de fecha.
- **Revisar la anterior.** En la asamblea se apunta en una pizarra qué falló.
- **Entender la siguiente.** En la otra mitad se apunta qué se hará, y se oye por qué la gente cree que esta vez puede salir.
- **Decidir.** Lo que se elige trae más o menos gente a la mani siguiente.

## De «Cuatro gatos» a «La víspera»

| Día | Dónde | Qué pasa |
|---|---|---|
| Domingo 3 | Portal de Eli | Vuelve sola con la pancarta |
| Lunes 4 | Librería y casa de Eli | Mónica llama y pregunta cuándo es la siguiente |
| Jueves 7 | Imprenta San Telmo | Aparece el aviso de cierre para el jueves 21 |
| Del viernes 8 al martes 12 | La calle | Puerta a puerta para llamar a la asamblea |
| Miércoles 13 | Taller de la imprenta | La asamblea |
| Miércoles 20 | El solar | Llega la gente que han traído las decisiones |

La silla vacía es la de quien falta por llegar, y la ocupa Yara. Son las once personas que salen seguro en «La víspera», seis de ellas mujeres.

Lola limpia en el Ayuntamiento y sabe qué despachos se quedan vacíos y a qué hora. Pepa vendía entradas en el cine y sabe hacer que la gente se pare ante un cartel. Santiago pidió [paridad](../vision/pilares.md#paridad). Suposición: que sean ellas dos, en lugar de Vicente y Manuel, que salen en manis posteriores.

## Las decisiones

Hay cinco momentos en los que contesta Eli, con cuatro respuestas cada uno. Tres cambian la mani siguiente:

| Decisión | 100 % | 75 % | 50 % | 25 % |
|---|---|---|---|---|
| Cómo llamar a la gente | Puerta a puerta | En el trabajo | Carteles | Mensaje al grupo |
| Qué contar | A quién le pasará después | Quién se va a la calle | «No al cierre» | Las siglas del sindicato |
| Qué hacer con el miedo | Ir a buscarles y volver en grupo | Turnos de cuidados | Quedar antes | Decir que no pasa nada |

- Cada una suma cuatro, tres, dos o una persona. Ninguna deja de sumar. El refuerzo va de 3 a 12, así que a «La víspera» van entre 14 y 23 personas.
- El porcentaje no se ve antes de elegir. Justo después sale un sello con el acierto, lo que suma y cuánta gente habrá. La decisión queda escrita en la pizarra.
- Las respuestas no van ordenadas de mejor a peor, y el orden cambia en cada decisión.
- Lo que se deja sin decidir al saltar cuenta como un 50 %. También es lo que vale empezar la mani desde la lista de misiones.

Las otras dos son para pensar qué se le diría a alguien: «¿Y si es que la gente ya no se mueve por nada?» y «¿Y si volvemos a ser diez?». Solo cambian la contestación.

Suposición: cuánta gente suma cada acierto lo ha propuesto quien lo ha escrito. Santiago pidió los porcentajes y que siempre sumara algo.

Suposición: las fechas y lo que ocurre cada día los ha propuesto quien lo ha escrito, y Santiago tiene que revisarlos. También que las ocho de la tarde y el Ministerio de Trabajo salgan de la asamblea.

## Cómo se ve y se maneja

Empieza al pulsar «Lo que pasó después» tras «Cuatro gatos», y al terminar abre la misión siguiente.

| Pantalla | Reparto |
|---|---|
| Ordenador | La escena ocupa todo y el texto va abajo |
| Pantalla muy ancha y móvil tumbado | Escena a la izquierda y texto a la derecha |
| Móvil en vertical | Escena arriba y texto abajo, con los botones junto al pulgar |

- «Seguir» avanza, y «Saltar» va directo a la mani siguiente. Con teclado sirven Intro, los números de las respuestas y Escape.
- La escena se centra en quien habla, con un corte brusco. En el taller le cae la luz de la lámpara y se levanta de la silla.
- Las caras siguen la conversación. Con una duda, la gente se asusta; con un acierto del 75 o el 100 %, se alegra, y con uno del 25 %, se preocupa. Quien habla mueve la boca, y todo el mundo parpadea y mira a los lados. El retrato del texto lleva la misma cara.
- Si se deja a medias, «Continuar» vuelve al mismo día. La asamblea empieza otra vez desde su primera frase.

## Cómo funciona

- `ASAMBLEAS`, en `asambleas.js`, guarda las escenas de cada una con el nombre de la misión a la que sigue.
- La charla se convierte en una conversación del [sistema de conversaciones](../personas/conversaciones.md), con varias voces.
- `lugares.js` dibuja los fondos y la pizarra. `escenario.js` coloca a la gente encima y `asamblea.js` lleva la pantalla.
- El refuerzo viaja en `carry.refuerzo`, con la misión a la que va. `newGame` lo suma al bloque marcado con `refuerza` o, si no hay, al último activo. El valor por defecto es el campo `refuerzo` del nivel.
- `tono` es la cara de un turno. La lleva quien habla y también el resto, salvo que `animo` diga otra. Si no hay ninguno, decide el acierto. En las escenas sin charla, `animo` se pone en cada persona.
- La postura `silla`, en `figura.js`, es la de quien está sentado.

`node qa/asambleas.mjs prueba.html` recorre todas en seis tamaños de pantalla y comprueba que el texto cabe, que los botones son grandes, que se retoma y que se salta. Con una carpeta detrás guarda una captura de cada paso.

## Cómo se añade otra

Los pasos están en la skill [ampliar-asambleas](../../../.claude/skills/ampliar-asambleas/SKILL.md).

## Relacionado

- [Capítulos](capitulos.md)
- [Misiones por grupo](misiones/misiones-por-grupo.md)
- [Conversaciones](../personas/conversaciones.md)
- [Capturas de historia](../arte/galeria/historia.md)

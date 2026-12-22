---
titulo: Asambleas
resumen: Lo que se cuenta entre una mani y la siguiente: días que pasan, asamblea, qué falló y qué se decide.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/asambleas.js, src/asamblea.js, src/asamblea.css, src/escenario.js, src/lugares.js, tests/asambleas.test.js, qa/asambleas.mjs]
skills: [ampliar-asambleas]
---
# Asambleas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Historia](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [De «Cuatro gatos» a «La víspera»](#de-cuatro-gatos-a-la-víspera)
- [Cómo se ve y se maneja](#cómo-se-ve-y-se-maneja)
- [Cómo funciona](#cómo-funciona)
- [Cómo se añade otra](#cómo-se-añade-otra)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Entre una mani y la siguiente se cuenta lo que ha pasado en esos días y se asiste a la asamblea que la prepara. De momento existe la que va de «Cuatro gatos» a «La víspera». Las demás manis de la progresión siguen pasando de una a otra sin contar nada.

## Qué es

Es una parte de historia, sin nada que ganar ni que perder. Sirve para tres cosas:

- **Que pase el tiempo.** Una hoja de calendario dice el día y se arranca al cambiar de fecha.
- **Revisar la anterior.** En la asamblea se apunta en una pizarra qué falló.
- **Entender la siguiente.** En la otra mitad se apunta qué se hará, y se oye por qué la gente cree que esta vez puede salir.

Quien juega mira y, un par de veces, elige qué contesta Eli. Cambia la respuesta que recibe, no lo que ocurre después.

## De «Cuatro gatos» a «La víspera»

| Día | Dónde | Qué pasa |
|---|---|---|
| Domingo 3 | Portal de Eli | Vuelve sola con la pancarta |
| Lunes 4 | Librería y casa de Eli | Mónica llama y pregunta cuándo es la siguiente |
| Jueves 7 | Imprenta San Telmo | Aparece el aviso de cierre para el jueves 21 |
| Del viernes 8 al martes 12 | La calle | Puerta a puerta para llamar a la asamblea |
| Miércoles 13 | Taller de la imprenta | La asamblea |
| Miércoles 20 | El solar | Llegan cuarenta personas |

El paso de 10 a 40 personas tiene una cuenta: las diez de la primera mani se comprometen a llamar a tres puertas cada una. La silla vacía es la de quien falta por llegar, y la ocupa Yara.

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
- Si se deja a medias, «Continuar» vuelve al mismo día. La asamblea empieza otra vez desde su primera frase.

## Cómo funciona

- `ASAMBLEAS`, en `asambleas.js`, guarda las escenas de cada una con el nombre de la misión a la que sigue.
- La charla se convierte en una conversación del [sistema de conversaciones](../personas/conversaciones.md), con varias voces.
- `lugares.js` dibuja los fondos y la pizarra. `escenario.js` coloca a la gente encima y `asamblea.js` lleva la pantalla.
- La postura `silla`, en `figura.js`, es la de quien está sentado.

`node qa/asambleas.mjs prueba.html` recorre todas en seis tamaños de pantalla y comprueba que el texto cabe, que los botones son grandes, que se retoma y que se salta. Con una carpeta detrás guarda una captura de cada paso.

## Cómo se añade otra

Los pasos están en la skill [ampliar-asambleas](../../../.claude/skills/ampliar-asambleas/SKILL.md).

## Relacionado

- [Capítulos](capitulos.md)
- [Misiones por grupo](misiones/misiones-por-grupo.md)
- [Conversaciones](../personas/conversaciones.md)
- [Capturas de historia](../arte/galeria/historia.md)

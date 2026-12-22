---
titulo: Aprender a jugar
resumen: Cómo se enseña cada control en su momento: la guía de cada objetivo, la flecha, el botón resaltado y las piezas que se van abriendo.
estado: hecho
actualizado: 2026-12-22
codigo: [src/guia.js, src/pantalla.js, src/style.css]
skills: [ampliar-misiones, mobile-friendly]
---
# Aprender a jugar

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Qué se ve](#qué-se-ve)
- [Qué se abre y cuándo](#qué-se-abre-y-cuándo)
- [Cómo funciona](#cómo-funciona)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Durante las cinco misiones de la progresión, la pantalla enseña cada control cuando hace falta por primera vez y no antes.

## Qué se ve

- **El panel del objetivo**, que parpadea en amarillo: doce segundos al empezar la mani y tres con cada objetivo nuevo. El tiempo no corre con un panel abierto. Quien pide menos movimiento lo ve en amarillo, sin parpadeo.
- **La frase del gesto**, bajo el objetivo. Dice qué pulsar con ratón o qué tocar con el dedo.
- **Una flecha amarilla** sobre la persona a la que hay que ir. Si está fuera de la pantalla, señala hacia su lado.
- **El botón que toca**, en amarillo y moviéndose a saltitos. Si está dentro de un panel cerrado, se resalta antes el que lo abre.

## Qué se abre y cuándo

| Misión | Al llegar al objetivo | Aparece |
|---|---|---|
| Cuatro gatos | Pide a tu gente que eche a andar | «Pedir», solo con «¡Vamos!» |
| | Camina con los demás | «Volver con…» |
| | Haced el recorrido entero | La velocidad |
| | Bailad igual | Las acciones de cada persona |
| La víspera | Pon la mani en marcha | Energía y miedo |
| | Pide a tu gente que venga contigo | Con quién viene cada persona y lo que se le pide a su grupo |
| | Que toda la mani cante lo mismo | Las consignas |
| Papel y cola | Pega dos carteles | Lo que lleva cada persona, el móvil y los avisos de redes |
| El compás | Abre el mapa | El mapa |
| La fila azul | Sube al micro del camión | Los demás gritos: parad, corred, sentaos y ruido |

Lo que se abre sigue abierto en las misiones siguientes. En las misiones fuera de la progresión, en el editor y en compañía está todo desde el principio.

## Cómo funciona

Todo está en `src/guia.js`. `GUIAS` tiene la frase, el botón y la persona de cada objetivo. `ABRE` dice en qué objetivo se presenta cada pieza. `guia(s)` y `abierto(s,pieza)` son lo que lee `src/pantalla.js`, que dibuja la flecha y esconde lo cerrado. Las teclas de lo que está cerrado tampoco responden.

El DNI no se cierra nunca: se abre desde la primera mani.

Una pieza que no aparece en `ABRE` se ve siempre.

## Relacionado

- [Misiones por grupo](../historia/misiones/misiones-por-grupo.md)
- [Pantalla de juego](pantalla.md)
- [Capturas de la progresión](../arte/galeria/progresion.md)

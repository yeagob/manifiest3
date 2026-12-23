---
titulo: Consignas y gritos
resumen: Cómo se pide algo a la mani: qué grito provoca qué, hasta dónde llega la voz y cómo se contagia una consigna.
estado: hecho
actualizado: 2026-12-23
codigo: [src/gritos.js, src/nucleo.js]
skills: [ampliar-acciones]
---
# Consignas y gritos

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Manifestación](INDICE.md)

**Contenido**

- [Hasta dónde llega](#hasta-dónde-llega)
- [Qué provoca cada grito](#qué-provoca-cada-grito)
- [Quién se atreve a cantar](#quién-se-atreve-a-cantar)
- [Cómo se contagia una consigna](#cómo-se-contagia-una-consigna)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

A la mani no se le dan órdenes con un cursor: se le grita. Un grito sale de una persona, avanza en onda y mueve a cada bloque que lo oye.

## Hasta dónde llega

La voz llega más lejos con más activismo y valor, con un megáfono y desde la cabeza. Desde el micro del camión la oye toda la mani. Lo calcula `voice`, en `nucleo.js`.

## Qué provoca cada grito

| Grito | Efecto |
|---|---|
| ¡Vamos! | El bloque echa a andar. En la cabeza, arranca toda la mani |
| ¡Parad! | Se detiene quien lo oye |
| ¡Corred! | Unos segundos a la carrera, que cansan |
| ¡Sentaos! | El bloque se sienta. Protege en una carga y baja la tensión |
| ¡Ruido! | Cacerolas, silbatos y palmas durante un rato |
| Consigna | El bloque canta la frase elegida |

## Quién se atreve a cantar

Al principio cantan pocas personas: las de más activismo. En «Cuatro gatos», unas cuatro de diez. Quien se maneja canta siempre.

Mientras se canta algo que se ha pedido, sube el ánimo de quien está cerca del grupo que se lleva. De lejos sube menos. Al llegar a `ATREVE`, esa persona empieza a cantar. Repetir consignas calienta a la mani poco a poco, y el aviso dice cuántas personas cantan. La barra «Activismo» del DNI incluye ese ánimo, que no se guarda para la mani siguiente.

El ánimo es `p.brio`, y cuántas personas cantan en un bloque, `b.coro`, que también usa el sonido. Cuanta más gente canta, antes se convence quien escucha desde la acera en «Cuatro gatos».

## Cómo se contagia una consigna

Los bloques que lleva quien juega no cantan si no se les pide. En la mani final, y en los bloques que van solos, cada uno canta por su cuenta. Un bloque puede copiar la frase del vecino; es más fácil si la frase es común a todos, si se ha lanzado a propósito, si hay buen ambiente y si hay una batucada cerca. Cuando tres de cada cuatro personas cantan lo mismo, la mani va a una sola voz.

La consigna de la cabeza es siempre el lema de la pancarta.

En una mani creada, los [cánticos grabados](../editor/canticos.md) los puede cantar cualquier bloque.

## Relacionado

- [Bloques](bloques.md)
- [Acciones de calle](../acciones/acciones-de-calle.md)

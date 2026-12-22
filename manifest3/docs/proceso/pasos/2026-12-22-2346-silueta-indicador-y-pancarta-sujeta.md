---
titulo: Silueta, indicador y pancarta sujeta
resumen: Se ve siempre a quien se lleva y la pancarta de cabeza deja de flotar.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Silueta, indicador y pancarta sujeta

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Proceso](../INDICE.md) › [Pasos](INDICE.md)

**Contenido**

- [Qué se buscaba](#qué-se-buscaba)
- [Cómo se hizo](#cómo-se-hizo)
- [Qué cambió y por qué](#qué-cambió-y-por-qué)
- [Imágenes](#imágenes)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué se buscaba

Santiago pidió saber siempre a quién lleva, aunque tenga gente por delante, con un indicador elegante, quizá de papel, más grande y visible que la flecha anterior. También pidió que la pancarta de cabeza la llevaran al menos dos personas, una a cada lado.

## Cómo se hizo

`src/gl.js` pinta a la persona aparte y la pega encima con un borde de papel. `src/escena.js` tensa la tela entre las manos de dos personas. Las capturas `a-quien-llevas` salen de `node qa/webgl/capturas.mjs a-quien-llevas`. Las dos de la pancarta son de una compilación de prueba que junta este cambio con la parte de la simulación que elige a esas dos personas, todavía sin terminar ese día.

## Qué cambió y por qué

Antes, un borde crema y una flecha pequeña quedaban tapados por la gente. Ahora la silueta la atraviesa y el indicador es un papel rojo doblado. La tela flotaba delante de la cabecera; ahora tiene un palo en cada extremo. En la primera vuelta el texto salió del revés al ir más adelantada la persona de la acera, y se corrigió para que se lea siempre de izquierda a derecha.

## Imágenes

<!-- imagenes:inicio -->

4 imágenes, por orden.

| | | |
|---|---|---|
| [![pancarta-de-lado](../imagenes/2026-12-22-2346-silueta-indicador-y-pancarta-sujeta/pancarta-de-lado.jpg)](../imagenes/2026-12-22-2346-silueta-indicador-y-pancarta-sujeta/pancarta-de-lado.jpg)<br>pancarta-de-lado, 23:47 | [![pancarta-de-frente](../imagenes/2026-12-22-2346-silueta-indicador-y-pancarta-sujeta/pancarta-de-frente.jpg)](../imagenes/2026-12-22-2346-silueta-indicador-y-pancarta-sujeta/pancarta-de-frente.jpg)<br>pancarta-de-frente, 23:47 | [![zonas-a-quien-llevas](../imagenes/2026-12-22-2346-silueta-indicador-y-pancarta-sujeta/zonas-a-quien-llevas.jpg)](../imagenes/2026-12-22-2346-silueta-indicador-y-pancarta-sujeta/zonas-a-quien-llevas.jpg)<br>zonas-a-quien-llevas, 23:47 |
| [![movil-a-quien-llevas](../imagenes/2026-12-22-2346-silueta-indicador-y-pancarta-sujeta/movil-a-quien-llevas.jpg)](../imagenes/2026-12-22-2346-silueta-indicador-y-pancarta-sujeta/movil-a-quien-llevas.jpg)<br>movil-a-quien-llevas, 23:47 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

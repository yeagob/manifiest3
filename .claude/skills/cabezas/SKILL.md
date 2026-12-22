---
name: cabezas
description: Cómo ampliar el generador de cabezas de Manifiest con caras, ojos, bocas, narices, peinados, barbas, gafas o sombreros. Úsala antes de tocar cabezas.js.
---

# Cabezas

Cómo funciona: `manifest3/docs/arte/personajes/cabezas.md`.

## Añadir una pieza

1. En `src/cabezas.js`, dibuja la pieza en su familia: `FACE`, `HAIR`, `HATS`, o la función de `partes`. Va en blanco y gris si se tiñe.
2. Cara y sombrero se cuentan solos. Un peinado se añade también a `HAIRS` y a las listas de `cabeza`. En ojos, bocas, gritos y narices, sube `EYES`, `MOUTHS`, `SHOUTS` o `NOSES`. En barbas y gafas, sube el número en `cabeza` y en `trazos`, de `src/atlas.js`.
3. Un sombrero sale solo si algún tipo lo tiene en `hats`, en `src/vestuario.js`.
4. Desde `manifest3`, ejecuta `node qa/arte.mjs cabezas` y mira que encaje con caras, peinados y gafas distintos.

## Añadir una mirada

Añade una línea a `MIRADAS`: `h` es la abertura, `gi` la inclinación, `ir` el tamaño del iris, `dx` y `dy` hacia dónde mira, `pa` el párpado, `fin` los ojos cerrados y `cj` las cejas. Suma dos a `EYES`, porque cada mirada sale dos veces, y mírala con `node qa/arte.mjs ojos`.

## De frente y de espaldas

Un peinado nuevo necesita su contorno en `MASA` y su flequillo en `FLECO`, y un sombrero, su `COPA`, en `src/vistas.js`. Compruébalo con `node qa/arte.mjs cabezas-vistas`.

## Reglas

- El azar sale del identificador de la persona, nunca de `Math.random`.
- Cambiar el número de piezas de una familia cambia la cabeza de quienes no tienen nombre propio.
- El bloque tapado y los agentes con casco no entran en la variedad.
- Cada tanda de láminas se archiva nada más generarla, también las pruebas, como dice «Archivo de iteraciones» en la skill `documentacion`.

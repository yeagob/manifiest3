---
name: cabezas
description: Cómo ampliar el generador de cabezas de Manifiest con caras, ojos, bocas, narices, peinados, barbas, gafas o sombreros. Úsala antes de tocar cabezas.js.
---

# Cabezas

Cómo funciona: `manifest3/docs/arte/personajes/cabezas.md`.

## Añadir una pieza

1. En `src/cabezas.js`, dibuja la pieza en su familia: `FACE`, `HAIR`, `HATS`, o la función de `partes`. Va en blanco y gris si se tiñe.
2. Cara y sombrero se cuentan solos. Un peinado se añade también a `HAIRS` y a las listas de `cabeza`. En bocas y narices, sube `MOUTHS` o `NOSES`. En barbas y gafas, sube el número en `cabeza` y en `trazos`, de `src/atlas.js`.
3. Un sombrero sale solo si algún tipo lo tiene en `hats`, en `src/vestuario.js`.
4. Desde `manifest3`, ejecuta `node qa/arte.mjs cabezas` y mira que encaje con caras, peinados y gafas distintos.

## Añadir una mirada

Añade una línea a `MIRADAS`: `h` es la abertura, `gi` la inclinación, `ir` el tamaño del iris, `dx` y `dy` hacia dónde mira, `pa` el párpado, `rie` que sonríe al cerrarse, `gui` que cierra un solo ojo y `cj` las cejas. Ninguna mirada se define cerrada: el parpadeo la cierra solo.

Cada mirada sale cinco veces. Suma cinco a `EYES` y uno a `CIERRES`, y cambia el 20 de `papelOjos`, `cierreDe` y `cierre` por el número nuevo de miradas. Compruébala con `node qa/arte.mjs ojos` y `node qa/arte.mjs parpadeo`.

## Añadir un color

- **Iris o papel:** añádelo a `IRIS` o `PAPELES`. No hay que tocar nada más.
- **Labios:** añádelo a `LABIOS`, sube `MOUTHS` y cambia el 24 de `labio`. Su grito y su papel salen solos. Míralo con `node qa/arte.mjs bocas`.

## Fijar la cabeza de alguien

Añade su identificador a `PROPIAS` con las piezas que cambian. Si lleva `ojos` y `boca`, el papel, el cierre y el grito salen solos. Una pieza que solo use esa persona no va en `FACE` ni en `HAIRS`, para no cambiar la cabeza de los demás.

## De frente y de espaldas

Un peinado nuevo necesita su contorno en `MASA` y su flequillo en `FLECO`, y un sombrero, su `COPA`, en `src/vistas.js`. Compruébalo con `node qa/arte.mjs cabezas-vistas`.

## Reglas

- El azar sale del identificador de la persona, nunca de `Math.random`.
- Cambiar el número de piezas de una familia cambia la cabeza de quienes no tienen nombre propio.
- El bloque tapado y los agentes con casco no entran en la variedad.
- Cada tanda de láminas se archiva nada más generarla, también las pruebas, como dice «Archivo de iteraciones» en la skill `documentacion`.

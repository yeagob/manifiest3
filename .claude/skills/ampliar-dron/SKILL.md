---
name: ampliar-dron
description: Cómo añadir o cambiar un filtro de las fotos del dron, una toma o un momento del vídeo de la mani, o una clase de pieza de la Biblioteca de Manifiest. Úsala al tocar src/filtros.js, src/vuelo.js, src/cinta.js, src/dron.js, src/video.js, src/album.js o src/vitrina.js, y al crear un suceso que merezca salir en el vídeo.
---

# Ampliar el dron, el vídeo y la biblioteca

Lee antes el documento de lo que vayas a tocar: `manifest3/docs/interfaz/dron.md`, `manifest3/docs/historia/video-de-la-mani.md` o `manifest3/docs/interfaz/biblioteca.md`.

## Añadir un filtro

1. Añade su línea a `FILTROS`, en `src/filtros.js`: `id` sin tildes, `name` dentro de `tr` y `css`, una lista de pares como `['contrast',1.2]`.
2. En `css` solo valen las funciones que están en `MATRIZ`: `grayscale`, `sepia`, `saturate`, `contrast` y `brightness`. Otra necesita su matriz, porque la foto se calcula a mano para que salga igual en los navegadores sin filtros de lienzo.
3. Opcional: `capas`, con modo de fusión, color y opacidad; `trama`, el color de los puntos; `sombra`, de 0 a 1, en las esquinas.
4. Haz una foto y compárala con lo que se veía al volar: tienen que coincidir.

## Añadir una toma del vídeo

1. Añade su línea a `TOMAS`, en `src/vuelo.js`. Cada valor va de principio a fin del plano: `lejos` en metros, `ang` en radianes desde el eje de la calle y `sube` en metros sobre los ojos.
2. Nunca cenital: con `sube` muy alto y `lejos` corto las personas, que son recortes planos, dejan de verse.
3. Ponla en `TOMA` o en `guion`, en `src/cinta.js`, para que se use.
4. Mírala en vertical, con diez personas y con miles.

## Añadir un momento que el vídeo quiera conservar

Añade su línea a `SUCESOS`, en `src/cinta.js`: el interés, de 1 a 9, y una función que devuelve dónde ocurre, `{x, y}`, o nada. Van de mayor a menor interés. A partir de 5 la cámara va a ese punto.

## Añadir una clase a la biblioteca

1. Añádela a `CLASES`, en `src/album.js`, y su texto de vacío a `VACIO`, en `src/vitrina.js`.
2. Llama a `guardar` desde `src/main.js` con esa clase. Con un `id` fijo, la segunda vez sustituye a la primera.

## Órdenes nuevas del juego

El vídeo repite la partida con las mismas órdenes. Una orden que cambie `s` tiene que pasar por `hacer`, en `src/main.js`, y usar `rnd(s)`, nunca `Math.random`. Si no cambia nada de la partida, añádela a `MUDAS`, en `src/cinta.js`.

## Comprobar

Desde `manifest3`:

    node --test tests/cinta.test.js
    node build.mjs prueba.html
    node qa/dron.mjs <carpeta> pc prueba.html directo
    node qa/dron.mjs <carpeta> vert prueba.html gatos

Los textos siguen la skill `localizacion` y las capturas, la skill `documentacion`.

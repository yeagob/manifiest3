---
name: ampliar-calle
description: Cómo añadir o cambiar lo que llena la calle de Manifiest detrás de la mani, como árboles, farolas, bocas de incendios, coches aparcados, zonas en obras, contenedores y perros. Úsala al tocar src/ornato.js, src/seccion.js o src/estorbos.js, al colocar objetos en levels.js y siempre que se pidan más elementos en la calle.
---

# Ampliar la calle

Lee antes `manifest3/docs/mundo/calle-ancha.md`.

## Reglas

- Todo va detrás de la calzada. Delante de la mani no se pone nada.
- Elementos sencillos: silueta clara y dos o tres colores.
- Nada tapa un muro libre, un edificio con nombre ni un cruce.
- Ninguna altura se escribe a mano: usa `ACERA`, `APARCA` y `JUNTO`, de `src/seccion.js`.

## Añadir un elemento que solo adorna

1. Dibújalo. Si es plano, con `add` en `src/marcas.js`, y añade su nombre a `ADORNO`, en `src/giro.js`, para que salga a pie y desde el dron. Si tiene volumen, sigue la skill `ampliar-maquetas` y ponlo como `objeto`.
2. Colócalo en `ornato`, en `src/ornato.js`, con `pon(nombre, x, y)`. Usa `libre` para respetar cruces, muros y obras.
3. No uses `Math.random`: la semilla hace que cada calle salga siempre igual.

## Añadir algo que se usa

Va en `objects`, en `src/levels.js`. Una zona en obras se pone con `zona(x)`. Deja 15 metros entre contenedores y ninguno en un cruce. Las acciones siguen la skill `ampliar-acciones`.

## Comprobar

Desde `manifest3`:

    node --test tests/seccion.test.js tests/estorbos.test.js tests/mobiliario.test.js
    node qa/webgl/calle.mjs <carpeta>

Las capturas y los textos siguen las skills `documentacion` y `localizacion`.

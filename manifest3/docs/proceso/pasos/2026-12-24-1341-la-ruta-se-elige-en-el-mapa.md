---
titulo: La ruta se elige en el mapa
resumen: En los cruces, los botones grandes dejan paso al mapa: se pulsa la propia ruta.
estado: hecho
actualizado: 2026-12-24
codigo: []
skills: []
---
# La ruta se elige en el mapa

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

Que en un cruce se pudiera pulsar la propia ruta, en vez de los botones grandes que había debajo de un esquema.

## Cómo se hizo

El plano lo dibuja `src/cruce.js` con las calles de `src/plano.js`. Las imágenes salen de `node qa/cruce.mjs` en los cuatro tamaños, sobre la mani final.

## Qué cambió y por qué

- El esquema de líneas pasa a ser el plano real, encuadrado en el tramo que se decide.
- Cada ruta lleva su letrero y la marcada se rodea de amarillo, para que se vea sin leer.
- La explicación reserva siempre el mismo hueco, para que el plano no se mueva al pasar de una ruta a otra.

## Imágenes

<!-- imagenes:inicio -->

5 imágenes, por orden.

| | | |
|---|---|---|
| [![pc-cruce1](../imagenes/2026-12-24-1341-la-ruta-se-elige-en-el-mapa/pc-cruce1.jpg)](../imagenes/2026-12-24-1341-la-ruta-se-elige-en-el-mapa/pc-cruce1.jpg)<br>pc-cruce1, 09:47 | [![vert-cruce2-elegida](../imagenes/2026-12-24-1341-la-ruta-se-elige-en-el-mapa/vert-cruce2-elegida.jpg)](../imagenes/2026-12-24-1341-la-ruta-se-elige-en-el-mapa/vert-cruce2-elegida.jpg)<br>vert-cruce2-elegida, 09:48 | [![pc-cruce2-elegida](../imagenes/2026-12-24-1341-la-ruta-se-elige-en-el-mapa/pc-cruce2-elegida.jpg)](../imagenes/2026-12-24-1341-la-ruta-se-elige-en-el-mapa/pc-cruce2-elegida.jpg)<br>pc-cruce2-elegida, 09:48 |
| [![hor-cruce2-elegida](../imagenes/2026-12-24-1341-la-ruta-se-elige-en-el-mapa/hor-cruce2-elegida.jpg)](../imagenes/2026-12-24-1341-la-ruta-se-elige-en-el-mapa/hor-cruce2-elegida.jpg)<br>hor-cruce2-elegida, 09:48 | [![mini-cruce2-elegida](../imagenes/2026-12-24-1341-la-ruta-se-elige-en-el-mapa/mini-cruce2-elegida.jpg)](../imagenes/2026-12-24-1341-la-ruta-se-elige-en-el-mapa/mini-cruce2-elegida.jpg)<br>mini-cruce2-elegida, 09:48 |  |

<!-- imagenes:fin -->

## Relacionado

- [Elegir la ruta](../../interfaz/elegir-ruta.md)
- [Iteraciones](../iteraciones.md)

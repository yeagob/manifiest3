---
titulo: Iconos de estado y calles reales en la pantalla
resumen: La pantalla con los iconos de lo que hace cada persona y la ruta sobre las calles de Valencia.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Iconos de estado y calles reales en la pantalla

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

Que al seleccionar a alguien se viera en pequeño qué está haciendo, y que el mapa enseñara calles de verdad. Santiago pidió las dos cosas el 22 de diciembre de 2026.

## Cómo se hizo

- `qa/tamanos.mjs` guardó la pantalla en los cinco tamaños: `pc`, `vert`, `hor`, `mini` y `tab`.
- Las de `est-` son la misión «Papel y cola», con Manuel bailando y alguien con bandera seleccionado.
- Las de `plano-` son la mani final, con el mapa pequeño (`-1`) y ampliado (`-2`). Se tomaron en una copia de prueba que ponía la ruta de Valencia por su cuenta. Después se comprobó que el juego también la enseña.
- La lámina de iconos dibuja cada entrada de `ESTADOS` en grande y a su tamaño real.

## Qué cambió y por qué

- El mapa pasó de una línea esquemática a un plano. El hueco pequeño creció y los colores de la leyenda se igualaron con los del plano.
- En la primera vuelta del plano los laterales vacíos se veían del color de la tarjeta. Ahora llevan el del papel del mapa.
- El botón del DNI se centró cuando va solo, y los botones de abajo se separan según lo que mide la tarjeta, porque los iconos la hacían más alta y la pisaban.
- Los nombres de las calles siguen leyéndose mal.

La primera vuelta del plano y las primeras pruebas de los iconos se sobrescribieron antes de existir este archivo, así que no están.

## Imágenes

<!-- imagenes:inicio -->

57 imágenes, por orden.

| | | |
|---|---|---|
| [![est-v](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/est-v.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/est-v.jpg)<br>est-v, 18:16 | [![est-h](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/est-h.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/est-h.jpg)<br>est-h, 18:16 | [![est-pc](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/est-pc.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/est-pc.jpg)<br>est-pc, 18:16 |
| [![vert-menu](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-menu.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-menu.jpg)<br>vert-menu, 18:20 | [![tab-menu](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-menu.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-menu.jpg)<br>tab-menu, 18:20 | [![mini-menu](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-menu.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-menu.jpg)<br>mini-menu, 18:20 |
| [![hor-menu](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-menu.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-menu.jpg)<br>hor-menu, 18:20 | [![pc-menu](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-menu.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-menu.jpg)<br>pc-menu, 18:20 | [![vert-lema](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-lema.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-lema.jpg)<br>vert-lema, 18:20 |
| [![hor-lema](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-lema.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-lema.jpg)<br>hor-lema, 18:20 | [![pc-lema](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-lema.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-lema.jpg)<br>pc-lema, 18:20 | [![tab-lema](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-lema.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-lema.jpg)<br>tab-lema, 18:20 |
| [![mini-lema](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-lema.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-lema.jpg)<br>mini-lema, 18:20 | [![vert-cabeza](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-cabeza.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-cabeza.jpg)<br>vert-cabeza, 18:20 | [![vert-pedir](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-pedir.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-pedir.jpg)<br>vert-pedir, 18:20 |
| [![hor-cabeza](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-cabeza.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-cabeza.jpg)<br>hor-cabeza, 18:20 | [![pc-cabeza](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-cabeza.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-cabeza.jpg)<br>pc-cabeza, 18:20 | [![tab-cabeza](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-cabeza.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-cabeza.jpg)<br>tab-cabeza, 18:20 |
| [![mini-cabeza](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-cabeza.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-cabeza.jpg)<br>mini-cabeza, 18:20 | [![hor-pedir](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-pedir.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-pedir.jpg)<br>hor-pedir, 18:20 | [![pc-pedir](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-pedir.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-pedir.jpg)<br>pc-pedir, 18:20 |
| [![tab-pedir](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-pedir.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-pedir.jpg)<br>tab-pedir, 18:20 | [![mini-pedir](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-pedir.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-pedir.jpg)<br>mini-pedir, 18:20 | [![vert-mapa](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-mapa.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-mapa.jpg)<br>vert-mapa, 18:20 |
| [![pc-mapa](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-mapa.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-mapa.jpg)<br>pc-mapa, 18:20 | [![hor-mapa](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-mapa.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-mapa.jpg)<br>hor-mapa, 18:20 | [![mini-mapa](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-mapa.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-mapa.jpg)<br>mini-mapa, 18:20 |
| [![tab-mapa](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-mapa.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-mapa.jpg)<br>tab-mapa, 18:20 | [![vert-papel](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-papel.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-papel.jpg)<br>vert-papel, 18:20 | [![pc-papel](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-papel.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-papel.jpg)<br>pc-papel, 18:20 |
| [![hor-papel](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-papel.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-papel.jpg)<br>hor-papel, 18:20 | [![vert-ficha](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-ficha.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-ficha.jpg)<br>vert-ficha, 18:20 | [![pc-ficha](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-ficha.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-ficha.jpg)<br>pc-ficha, 18:20 |
| [![hor-ficha](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-ficha.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-ficha.jpg)<br>hor-ficha, 18:20 | [![mini-papel](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-papel.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-papel.jpg)<br>mini-papel, 18:20 | [![vert-dni](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-dni.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-dni.jpg)<br>vert-dni, 18:20 |
| [![pc-dni](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-dni.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-dni.jpg)<br>pc-dni, 18:20 | [![hor-dni](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-dni.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-dni.jpg)<br>hor-dni, 18:20 | [![mini-ficha](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-ficha.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-ficha.jpg)<br>mini-ficha, 18:20 |
| [![tab-papel](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-papel.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-papel.jpg)<br>tab-papel, 18:20 | [![vert-etiqueta](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-etiqueta.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/vert-etiqueta.jpg)<br>vert-etiqueta, 18:20 | [![pc-etiqueta](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-etiqueta.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/pc-etiqueta.jpg)<br>pc-etiqueta, 18:20 |
| [![hor-etiqueta](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-etiqueta.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/hor-etiqueta.jpg)<br>hor-etiqueta, 18:20 | [![mini-dni](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-dni.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-dni.jpg)<br>mini-dni, 18:20 | [![tab-ficha](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-ficha.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-ficha.jpg)<br>tab-ficha, 18:20 |
| [![tab-dni](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-dni.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-dni.jpg)<br>tab-dni, 18:20 | [![mini-etiqueta](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-etiqueta.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/mini-etiqueta.jpg)<br>mini-etiqueta, 18:20 | [![tab-etiqueta](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-etiqueta.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/tab-etiqueta.jpg)<br>tab-etiqueta, 18:20 |
| [![plano-pc-1](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-pc-1.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-pc-1.jpg)<br>plano-pc-1, 18:21 | [![plano-h-1](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-h-1.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-h-1.jpg)<br>plano-h-1, 18:21 | [![plano-v-1](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-v-1.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-v-1.jpg)<br>plano-v-1, 18:21 |
| [![plano-m-1](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-m-1.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-m-1.jpg)<br>plano-m-1, 18:21 | [![plano-pc-2](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-pc-2.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-pc-2.jpg)<br>plano-pc-2, 18:21 | [![plano-h-2](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-h-2.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-h-2.jpg)<br>plano-h-2, 18:21 |
| [![plano-m-2](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-m-2.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-m-2.jpg)<br>plano-m-2, 18:21 | [![plano-v-2](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-v-2.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/plano-v-2.jpg)<br>plano-v-2, 18:21 | [![lamina](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/lamina.jpg)](../imagenes/2026-12-22-1824-iconos-de-estado-y-calles-reales-en-la-pantalla/lamina.jpg)<br>lamina, 18:21 |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

---
titulo: Dar arrastrando
resumen: Dar un objeto arrastrándolo hasta alguien, con confirmación y sin menú intermedio.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Dar arrastrando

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

Santiago pidió que dar algo fuera arrastrarlo del inventario a alguien de su gente, con una confirmación y sin un menú propio.

## Cómo se hizo

El gesto es `src/arrastrar.js`. Se probó en una copia del juego, fuera del proyecto, con `node qa/inventario.mjs <carpeta> arrastrar`, que arrastra con el ratón en 1280×760 y con el dedo en 390×844 y 844×390.

## Qué cambió y por qué

En la primera vuelta, el objeto arrastrado tapaba la cara de quien iba a recibirlo y, en móvil vertical, los botones de acción pisaban la fila «Viene con». Esas imágenes no se guardaron: la segunda vuelta las sobrescribió antes de existir el archivo. En la segunda, el objeto y su texto van por encima del dedo, y los botones de acción se esconden mientras se arrastra en vertical. La cinta roja sin texto sobre papel que salía en la primera vuelta era la calle sin terminar de cargar; ahora la prueba espera seis segundos.

## Imágenes

<!-- imagenes:inicio -->

29 imágenes, por orden.

| | | |
|---|---|---|
| [![inventario-pc](../imagenes/2026-12-22-1815-dar-arrastrando/inventario-pc.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/inventario-pc.jpg)<br>inventario-pc, 13:18 | [![inventario-vertical](../imagenes/2026-12-22-1815-dar-arrastrando/inventario-vertical.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/inventario-vertical.jpg)<br>inventario-vertical, 13:18 | [![arrastrar-pc](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-pc.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-pc.jpg)<br>arrastrar-pc, 13:18 |
| [![arrastrar-horizontal](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-horizontal.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-horizontal.jpg)<br>arrastrar-horizontal, 13:18 | [![arrastrar-vertical](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-vertical.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-vertical.jpg)<br>arrastrar-vertical, 13:18 | [![confirmar-pc](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-pc.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-pc.jpg)<br>confirmar-pc, 13:18 |
| [![confirmar-horizontal](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-horizontal.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-horizontal.jpg)<br>confirmar-horizontal, 13:18 | [![confirmar-vertical](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-vertical.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-vertical.jpg)<br>confirmar-vertical, 13:18 | [![arrastrar-calle-pc](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-pc.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-pc.jpg)<br>arrastrar-calle-pc, 13:18 |
| [![arrastrar-calle-vertical](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-vertical.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-vertical.jpg)<br>arrastrar-calle-vertical, 13:18 | [![arrastrar-calle-horizontal](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-horizontal.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-horizontal.jpg)<br>arrastrar-calle-horizontal, 13:18 | [![arrastrar-horizontal-2](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-horizontal-2.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-horizontal-2.jpg)<br>arrastrar-horizontal-2, 18:17 |
| [![arrastrar-vertical-2](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-vertical-2.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-vertical-2.jpg)<br>arrastrar-vertical-2, 18:17 | [![confirmar-horizontal-2](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-horizontal-2.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-horizontal-2.jpg)<br>confirmar-horizontal-2, 18:17 | [![confirmar-vertical-2](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-vertical-2.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-vertical-2.jpg)<br>confirmar-vertical-2, 18:17 |
| [![arrastrar-pc-2](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-pc-2.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-pc-2.jpg)<br>arrastrar-pc-2, 18:17 | [![confirmar-pc-2](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-pc-2.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-pc-2.jpg)<br>confirmar-pc-2, 18:17 | [![arrastrar-calle-horizontal-2](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-horizontal-2.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-horizontal-2.jpg)<br>arrastrar-calle-horizontal-2, 18:17 |
| [![arrastrar-calle-vertical-2](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-vertical-2.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-vertical-2.jpg)<br>arrastrar-calle-vertical-2, 18:17 | [![arrastrar-calle-pc-2](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-pc-2.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-pc-2.jpg)<br>arrastrar-calle-pc-2, 18:17 | [![arrastrar-pc-3](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-pc-3.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-pc-3.jpg)<br>arrastrar-pc-3, 18:23 |
| [![confirmar-pc-3](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-pc-3.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-pc-3.jpg)<br>confirmar-pc-3, 18:23 | [![arrastrar-horizontal-3](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-horizontal-3.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-horizontal-3.jpg)<br>arrastrar-horizontal-3, 18:23 | [![arrastrar-vertical-3](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-vertical-3.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-vertical-3.jpg)<br>arrastrar-vertical-3, 18:23 |
| [![confirmar-horizontal-3](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-horizontal-3.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-horizontal-3.jpg)<br>confirmar-horizontal-3, 18:23 | [![confirmar-vertical-3](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-vertical-3.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/confirmar-vertical-3.jpg)<br>confirmar-vertical-3, 18:23 | [![arrastrar-calle-pc-3](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-pc-3.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-pc-3.jpg)<br>arrastrar-calle-pc-3, 18:23 |
| [![arrastrar-calle-horizontal-3](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-horizontal-3.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-horizontal-3.jpg)<br>arrastrar-calle-horizontal-3, 18:24 | [![arrastrar-calle-vertical-3](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-vertical-3.jpg)](../imagenes/2026-12-22-1815-dar-arrastrando/arrastrar-calle-vertical-3.jpg)<br>arrastrar-calle-vertical-3, 18:24 |  |

<!-- imagenes:fin -->

## Relacionado

- [Objetos](../../acciones/inventario/objetos.md)
- [Iteraciones](../iteraciones.md)

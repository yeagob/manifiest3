---
titulo: El editor alrededor del mapa
resumen: El mapa de la ciudad pasa a ser el centro del editor, con la mani dibujada encima, la calle debajo y una sola ficha a la vez.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# El editor alrededor del mapa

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

Santiago probó el editor y no entendía lo que estaba haciendo: había demasiadas secciones y no encontró el mapa, que estaba detrás de un botón. Pidió un editor más visual, con la ruta sobre un mapa como lo más importante, más respuesta a cada cambio y una vista previa.

## Cómo se hizo

El mapa de la ciudad ocupa el centro y la mani se dibuja encima. Debajo se ve la calle con el mismo dibujo del juego. Las siete pestañas se sustituyen por una sola ficha, que cambia según lo que se toque. Las capturas salen de `node qa/editor.mjs` y `node qa/creada.mjs`.

## Qué cambió y por qué

- Toda mani nueva empieza ya en una ruta real, para que el mapa se vea desde el primer momento.
- En las primeras capturas, la pancarta pequeña heredaba el tamaño de la del juego y tapaba media pantalla. Se le cambió el nombre.
- Las caras de los grupos se tapaban entre sí en el mapa. Ahora se separan y se ponen hacia el centro.
- El aviso de la herramienta tapaba la salida de la ruta. Ahora va debajo del mapa.

## Imágenes

<!-- imagenes:inicio -->

18 imágenes, por orden.

| | | |
|---|---|---|
| [![editor-mesa](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-mesa.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-mesa.jpg)<br>editor-mesa, 00:06 | [![editor-grupo](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-grupo.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-grupo.jpg)<br>editor-grupo, 00:06 | [![editor-tramo](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-tramo.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-tramo.jpg)<br>editor-tramo, 00:06 |
| [![editor-bloque](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-bloque.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-bloque.jpg)<br>editor-bloque, 00:06 | [![editor-gente](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-gente.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-gente.jpg)<br>editor-gente, 00:06 | [![editor-calle](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-calle.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-calle.jpg)<br>editor-calle, 00:06 |
| [![editor-policia](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-policia.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-policia.jpg)<br>editor-policia, 00:06 | [![editor-ruta](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-ruta.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-ruta.jpg)<br>editor-ruta, 00:06 | [![editor-madrid](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-madrid.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-madrid.jpg)<br>editor-madrid, 00:06 |
| [![editor-biblioteca](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-biblioteca.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-biblioteca.jpg)<br>editor-biblioteca, 00:06 | [![editor-campana](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-campana.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-campana.jpg)<br>editor-campana, 00:06 | [![editor-diez-mil](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-diez-mil.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-diez-mil.jpg)<br>editor-diez-mil, 00:06 |
| [![editor-movil-mapa](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-movil-mapa.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-movil-mapa.jpg)<br>editor-movil-mapa, 00:06 | [![editor-movil-calle](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-movil-calle.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-movil-calle.jpg)<br>editor-movil-calle, 00:06 | [![editor-movil-ruta](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-movil-ruta.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-movil-ruta.jpg)<br>editor-movil-ruta, 00:06 |
| [![editor-movil-tumbado](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-movil-tumbado.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-movil-tumbado.jpg)<br>editor-movil-tumbado, 00:06 | [![editor-jugando](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-jugando.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-jugando.jpg)<br>editor-jugando, 00:07 | [![editor-jugando-ruta-real](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-jugando-ruta-real.jpg)](../imagenes/2026-12-22-2351-el-editor-alrededor-del-mapa/editor-jugando-ruta-real.jpg)<br>editor-jugando-ruta-real, 00:07 |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

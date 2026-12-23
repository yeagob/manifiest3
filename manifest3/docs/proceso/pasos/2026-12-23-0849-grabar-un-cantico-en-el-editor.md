---
titulo: Grabar un cántico en el editor
resumen: La ficha donde se graba la voz y se escucha con poca, mucha y toda la gente, en ordenador y en móvil.
estado: hecho
actualizado: 2026-12-23
codigo: []
skills: []
---
# Grabar un cántico en el editor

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

Santiago pidió poder grabar un cántico en el editor y oírlo como si lo cantara una multitud, con tres niveles de gente.

## Cómo se hizo

`node qa/canticos.mjs prueba.html pc` y `node qa/canticos.mjs prueba.html movil` recorren la ficha en Chrome con un micrófono simulado, que oye una voz sintética, y hacen las capturas.

## Qué cambió y por qué

La ficha es nueva. Usa los mismos controles que el resto del editor y añade una barra que se mueve con la voz, para saber que el micrófono oye.

## Imágenes

<!-- imagenes:inicio -->

4 imágenes, por orden.

| | | |
|---|---|---|
| [![editor-movil-grabar](../imagenes/2026-12-23-0849-grabar-un-cantico-en-el-editor/editor-movil-grabar.jpg)](../imagenes/2026-12-23-0849-grabar-un-cantico-en-el-editor/editor-movil-grabar.jpg)<br>editor-movil-grabar, 08:48 | [![editor-grabar](../imagenes/2026-12-23-0849-grabar-un-cantico-en-el-editor/editor-grabar.jpg)](../imagenes/2026-12-23-0849-grabar-un-cantico-en-el-editor/editor-grabar.jpg)<br>editor-grabar, 08:48 | [![editor-movil-cantico](../imagenes/2026-12-23-0849-grabar-un-cantico-en-el-editor/editor-movil-cantico.jpg)](../imagenes/2026-12-23-0849-grabar-un-cantico-en-el-editor/editor-movil-cantico.jpg)<br>editor-movil-cantico, 08:49 |
| [![editor-cantico](../imagenes/2026-12-23-0849-grabar-un-cantico-en-el-editor/editor-cantico.jpg)](../imagenes/2026-12-23-0849-grabar-un-cantico-en-el-editor/editor-cantico.jpg)<br>editor-cantico, 08:49 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

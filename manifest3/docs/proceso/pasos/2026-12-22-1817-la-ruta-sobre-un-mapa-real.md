---
titulo: La ruta sobre un mapa real
resumen: La pestaña Ruta del editor con el plano de València, en ordenador y en móvil.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# La ruta sobre un mapa real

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

Que la ruta de una mani creada se marque sobre las calles de una ciudad real, como pidió Santiago el 22 de diciembre de 2026.

## Cómo se hizo

El plano es `crearPlano`, de `src/plano.js`, montado en la pestaña «Ruta». `qa/editor.mjs` toca dos puntos, pide desvíos y guarda las capturas. `qa/creada.mjs` marca otra ruta desde el juego montado y la juega.

## Qué cambió y por qué

En la primera vuelta un aviso de otra prueba tapaba el plano y los nombres largos de las calles se cortaban en la tira de arriba. En la segunda se quita el aviso y la letra se ajusta al hueco. En la tercera desaparece un marco doble alrededor del plano. Después se acortaron los botones del plano, para que en móvil ocupen tres filas en vez de cuatro.

## Imágenes

<!-- imagenes:inicio -->

18 imágenes, por orden.

| | | |
|---|---|---|
| [![editor-ruta](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-ruta.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-ruta.jpg)<br>editor-ruta, 18:16 | [![editor-ruta-real](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-ruta-real.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-ruta-real.jpg)<br>editor-ruta-real, 18:16 | [![editor-movil-ruta-real](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-movil-ruta-real.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-movil-ruta-real.jpg)<br>editor-movil-ruta-real, 18:16 |
| [![editor-grupos](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-grupos.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-grupos.jpg)<br>editor-grupos, 18:17 | [![editor-ruta-real-2](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-ruta-real-2.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-ruta-real-2.jpg)<br>editor-ruta-real-2, 18:17 | [![editor-movil-ruta-real-2](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-movil-ruta-real-2.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-movil-ruta-real-2.jpg)<br>editor-movil-ruta-real-2, 18:17 |
| [![editor-jugando](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando.jpg)<br>editor-jugando, 18:17 | [![editor-jugando-2](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando-2.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando-2.jpg)<br>editor-jugando-2, 18:19 | [![editor-jugando-ruta-real](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando-ruta-real.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando-ruta-real.jpg)<br>editor-jugando-ruta-real, 18:20 |
| [![editor-ruta-real-3](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-ruta-real-3.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-ruta-real-3.jpg)<br>editor-ruta-real-3, 18:20 | [![editor-movil-ruta-real-3](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-movil-ruta-real-3.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-movil-ruta-real-3.jpg)<br>editor-movil-ruta-real-3, 18:20 | [![editor-jugando-3](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando-3.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando-3.jpg)<br>editor-jugando-3, 18:21 |
| [![editor-jugando-ruta-real-2](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando-ruta-real-2.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando-ruta-real-2.jpg)<br>editor-jugando-ruta-real-2, 18:21 | [![editor-ruta-real-4](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-ruta-real-4.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-ruta-real-4.jpg)<br>editor-ruta-real-4, 18:28 | [![editor-movil-ruta-real-4](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-movil-ruta-real-4.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-movil-ruta-real-4.jpg)<br>editor-movil-ruta-real-4, 18:28 |
| [![editor-jugando-4](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando-4.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando-4.jpg)<br>editor-jugando-4, 18:28 | [![editor-diez-mil](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-diez-mil.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-diez-mil.jpg)<br>editor-diez-mil, 18:28 | [![editor-jugando-ruta-real-3](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando-ruta-real-3.jpg)](../imagenes/2026-12-22-1817-la-ruta-sobre-un-mapa-real/editor-jugando-ruta-real-3.jpg)<br>editor-jugando-ruta-real-3, 18:28 |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

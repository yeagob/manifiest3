---
titulo: Dron, biblioteca y vídeo de la mani
resumen: El dron con filtros, la biblioteca de portadas y fotos, y el vídeo aéreo que resume cada mani.
estado: hecho
actualizado: 2026-12-24
codigo: []
skills: []
---
# Dron, biblioteca y vídeo de la mani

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

Santiago pidió un modo foto con dron y filtros, una biblioteca con las portadas y las fotos, y un vídeo al final de cada mani: un dron que la sigue en diagonal, a baja altura, para que se vean bien las personas.

## Cómo se hizo

Con `node qa/dron.mjs <carpeta> pc|vert prueba.html <misión>`, que vuela, dispara con cada filtro, abre la biblioteca y ve el vídeo. El vídeo no es una grabación: el juego repite los momentos guardados y los dibuja otra vez con la cámara del dron.

## Qué cambió y por qué

Las primeras tomas en vertical enseñaban demasiado suelo y se parecían entre sí. Ahora la cámara mira algo más arriba en las pantallas altas, se aleja un poco y cambia de acera en cada plano. Esas primeras pruebas no se guardaron. Está explicado en [Vídeo de la mani](../../historia/video-de-la-mani.md) y [Dron](../../interfaz/dron.md).

## Imágenes

<!-- imagenes:inicio -->

10 imágenes, por orden.

| | | |
|---|---|---|
| [![dron-volar](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-volar.jpg)](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-volar.jpg)<br>dron-volar, 14:15 | [![dron-volar-movil](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-volar-movil.jpg)](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-volar-movil.jpg)<br>dron-volar-movil, 14:15 | [![dron-filtro-tinta-roja](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-filtro-tinta-roja.jpg)](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-filtro-tinta-roja.jpg)<br>dron-filtro-tinta-roja, 14:15 |
| [![dron-filtro-diario-movil](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-filtro-diario-movil.jpg)](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-filtro-diario-movil.jpg)<br>dron-filtro-diario-movil, 14:15 | [![dron-biblioteca](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-biblioteca.jpg)](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-biblioteca.jpg)<br>dron-biblioteca, 14:15 | [![dron-biblioteca-foto-movil](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-biblioteca-foto-movil.jpg)](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-biblioteca-foto-movil.jpg)<br>dron-biblioteca-foto-movil, 14:15 |
| [![dron-video](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-video.jpg)](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-video.jpg)<br>dron-video, 14:15 | [![dron-video-movil](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-video-movil.jpg)](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-video-movil.jpg)<br>dron-video-movil, 14:15 | [![dron-video-final](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-video-final.jpg)](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-video-final.jpg)<br>dron-video-final, 14:15 |
| [![dron-ver-el-video-movil](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-ver-el-video-movil.jpg)](../imagenes/2026-12-24-1414-dron-biblioteca-y-video-de-la-mani/dron-ver-el-video-movil.jpg)<br>dron-ver-el-video-movil, 14:15 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

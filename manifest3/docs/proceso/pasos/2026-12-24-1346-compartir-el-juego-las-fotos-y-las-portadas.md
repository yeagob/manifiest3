---
titulo: Compartir el juego, las fotos y las portadas
resumen: Iconos de la portada, botón de compartir en las fotos y el periódico, y las imágenes que se envían.
estado: hecho
actualizado: 2026-12-24
codigo: []
skills: []
---
# Compartir el juego, las fotos y las portadas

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

Santiago pidió un icono de compartir y otro de GitHub en la pantalla principal, y poder enviar las fotos del móvil y las portadas del periódico con un enlace al juego.

## Cómo se hizo

Con `node qa/compartir.mjs <carpeta> prueba.html`, que recorre en Chrome la portada, la cámara, el teléfono y el periódico en cuatro tamaños. Las dos imágenes que se envían se dibujan en un lienzo, en `src/compartir.js`.

## Qué cambió y por qué

Los iconos van arriba a la derecha, donde no tapan ni el título ni los botones. La foto y la portada llevan la dirección del juego dentro de la imagen, para que no se pierda si la aplicación descarta el texto. Tras hacer una foto, el botón que la sube a las redes inventadas pasa a llamarse «Publicar», porque «Compartir» es ahora enviarla fuera. Está explicado en [Compartir fuera del juego](../../interfaz/compartir.md).

## Imágenes

<!-- imagenes:inicio -->

Este paso no guarda imágenes.

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

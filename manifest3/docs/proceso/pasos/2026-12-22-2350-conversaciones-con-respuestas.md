---
titulo: Conversaciones con respuestas
resumen: La ventana de diálogo separa lo que se dice de lo que se cuenta y deja elegir qué contestar.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Conversaciones con respuestas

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

Que se distinga de un vistazo lo que dice una persona de lo que se cuenta sobre ella, y poder contestarle. Santiago veía una introducción enorme y no sabía qué se le estaba diciendo.

## Cómo se hizo

Se compila con `node build.mjs prueba.html` y se abre «Cuatro gatos» en Chrome a 1440×850, 390×844 y 844×390, los dos últimos a doble densidad. Se centra la mirada en Mónica, se abre su conversación con la orden `conversar` y se elige el hilo del libro y «Entenderme». Los estilos están en `src/dialogo.css`.

## Qué cambió y por qué

La ventana pasó del centro al borde inferior, para que se siga viendo la calle. La frase tiene su propio bocadillo blanco, el gesto va en cursiva y sin comillas, y se conserva a la vista lo último que se ha contestado. Las respuestas en horizontal pasaron a columnas porque en 390 píxeles de alto no cabían en lista.

## Imágenes

<!-- imagenes:inicio -->

4 imágenes, por orden.

| | | |
|---|---|---|
| [![interfaz-conversacion](../imagenes/2026-12-22-2350-conversaciones-con-respuestas/interfaz-conversacion.jpg)](../imagenes/2026-12-22-2350-conversaciones-con-respuestas/interfaz-conversacion.jpg)<br>interfaz-conversacion, 23:50 | [![interfaz-conversacion-respuesta](../imagenes/2026-12-22-2350-conversaciones-con-respuestas/interfaz-conversacion-respuesta.jpg)](../imagenes/2026-12-22-2350-conversaciones-con-respuestas/interfaz-conversacion-respuesta.jpg)<br>interfaz-conversacion-respuesta, 23:50 | [![movil-conversacion-vertical](../imagenes/2026-12-22-2350-conversaciones-con-respuestas/movil-conversacion-vertical.jpg)](../imagenes/2026-12-22-2350-conversaciones-con-respuestas/movil-conversacion-vertical.jpg)<br>movil-conversacion-vertical, 23:50 |
| [![movil-conversacion-horizontal](../imagenes/2026-12-22-2350-conversaciones-con-respuestas/movil-conversacion-horizontal.jpg)](../imagenes/2026-12-22-2350-conversaciones-con-respuestas/movil-conversacion-horizontal.jpg)<br>movil-conversacion-horizontal, 23:50 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

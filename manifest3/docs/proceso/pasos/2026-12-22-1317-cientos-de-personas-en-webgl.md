---
titulo: Cientos de personas en WebGL
resumen: La calle con más de trescientas personas a la vez, la línea de policía y la vista de 360 grados.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Cientos de personas en WebGL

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

Enseñar la mani llena, a distintas alturas del recorrido, y la vista que se tiene al hacer una foto.

## Cómo se hizo

El dibujo pasó a WebGL: todos los recortes salen de una misma textura y se envían juntos a la tarjeta gráfica. Las fachadas se cargan y descargan por zonas. Se tomaron con `node qa/webgl/capturas.mjs`, a 1600×900 y doble resolución; las de móvil, a 844×390 y triple.

## Qué cambió y por qué

Santiago pidió diez veces más gente en pantalla y poder recorrer una mani de miles de personas. Aquí se cuentan más de trescientas sesenta en pantalla. Por el camino se corrigieron el exceso de cielo, las consignas demasiado grandes, las costuras del suelo y las fachadas en dientes de sierra de la vista 360.

## Imágenes

<!-- imagenes:inicio -->

9 imágenes, por orden.

| | | |
|---|---|---|
| [![ma](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/ma.jpg)](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/ma.jpg)<br>ma, 13:14 | [![zonas-cabeza-en-marcha](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/zonas-cabeza-en-marcha.jpg)](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/zonas-cabeza-en-marcha.jpg)<br>zonas-cabeza-en-marcha, 13:14 | [![zonas-cientos-de-personas](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/zonas-cientos-de-personas.jpg)](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/zonas-cientos-de-personas.jpg)<br>zonas-cientos-de-personas, 13:14 |
| [![movil-mani-grande](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/movil-mani-grande.jpg)](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/movil-mani-grande.jpg)<br>movil-mani-grande, 13:14 | [![policia-linea-y-furgon](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/policia-linea-y-furgon.jpg)](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/policia-linea-y-furgon.jpg)<br>policia-linea-y-furgon, 13:14 | [![zonas-cola](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/zonas-cola.jpg)](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/zonas-cola.jpg)<br>zonas-cola, 13:14 |
| [![zonas-mitad-de-la-mani](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/zonas-mitad-de-la-mani.jpg)](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/zonas-mitad-de-la-mani.jpg)<br>zonas-mitad-de-la-mani, 13:14 | [![prensa-vista-360](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/prensa-vista-360.jpg)](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/prensa-vista-360.jpg)<br>prensa-vista-360, 13:14 | [![prensa-vista-360-selfie](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/prensa-vista-360-selfie.jpg)](../imagenes/2026-12-22-1317-cientos-de-personas-en-webgl/prensa-vista-360-selfie.jpg)<br>prensa-vista-360-selfie, 13:14 |

<!-- imagenes:fin -->

## Relacionado

- [Dibujo en WebGL](../../tecnica/dibujo-webgl.md)
- [Capturas de zonas](../../arte/galeria/zonas.md)
- [Iteraciones](../iteraciones.md)

---
titulo: Vehículos y contenedores de cartón en 3D
resumen: Coche, patrulla, furgón, camión del altavoz y contenedores pasan de recortes planos a maquetas de cartón.
estado: hecho
actualizado: 2026-12-25
codigo: []
skills: []
---
# Vehículos y contenedores de cartón en 3D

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

Los coches giraban hacia la cámara en el dron y en primera persona. Santiago pidió todos los vehículos y los contenedores en 3D, de cartón, simples pero reconocibles, mezclados con los objetos planos.

## Cómo se hizo

`node qa/webgl/maquetas.mjs`, en Chrome, coloca a mano los coches, dos vehículos de policía y dos contenedores ante la imprenta y los captura desde la calle, desde el dron, a pie y en un móvil.

## Qué cambió y por qué

- Cada vehículo es una caja plegada con recortes pegados en cada cara. La gente sigue plana.
- Las ruedas del lado lejano se veían a través de la carrocería. Ahora cada pieza sabe cuál la tapa.
- Las luces de policía salen del techo de la maqueta y alumbran el suelo a su alrededor.

## Imágenes

<!-- imagenes:inicio -->

4 imágenes, por orden.

| | | |
|---|---|---|
| [![maquetas-calle](../imagenes/2026-12-25-0906-vehiculos-y-contenedores-de-carton-en-3d/maquetas-calle.jpg)](../imagenes/2026-12-25-0906-vehiculos-y-contenedores-de-carton-en-3d/maquetas-calle.jpg)<br>maquetas-calle, 09:04 | [![maquetas-dron](../imagenes/2026-12-25-0906-vehiculos-y-contenedores-de-carton-en-3d/maquetas-dron.jpg)](../imagenes/2026-12-25-0906-vehiculos-y-contenedores-de-carton-en-3d/maquetas-dron.jpg)<br>maquetas-dron, 09:04 | [![maquetas-a-pie](../imagenes/2026-12-25-0906-vehiculos-y-contenedores-de-carton-en-3d/maquetas-a-pie.jpg)](../imagenes/2026-12-25-0906-vehiculos-y-contenedores-de-carton-en-3d/maquetas-a-pie.jpg)<br>maquetas-a-pie, 09:04 |
| [![maquetas-movil](../imagenes/2026-12-25-0906-vehiculos-y-contenedores-de-carton-en-3d/maquetas-movil.jpg)](../imagenes/2026-12-25-0906-vehiculos-y-contenedores-de-carton-en-3d/maquetas-movil.jpg)<br>maquetas-movil, 09:04 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

---
titulo: Dos niveles de policía y vehículos con la mani
resumen: Agentes de diario con gorra, antidisturbios con armadura de placas y coches delante y detrás de la mani.
estado: hecho
actualizado: 2026-12-25
codigo: []
skills: []
---
# Dos niveles de policía y vehículos con la mani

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

Santiago pidió dos niveles de policía: agentes normales con coches normales y antidisturbios con «armaduras de Terminator». También uno o varios coches de policía avanzando delante de la mani y vehículos detrás.

## Cómo se hizo

Las láminas salen de `node qa/arte.mjs policia` y `antidisturbios`. Las escenas, de `node qa/webgl/luces.mjs`: en `dos-niveles` los agentes están colocados a mano; las dos de la comitiva son como sale en la partida. La flota en 3D sale de `node qa/webgl/maquetas.mjs`, con los casos `flota-*`. La ficha de agentes es de `node qa/turno.mjs pc`.

## Qué cambió y por qué

- Los agentes de diario enseñan la cara y las manos y llevan gorra. Así se ve que son personas.
- Los antidisturbios miden más, son más anchos y no tienen cara. Las placas grises van en capas sobre la tela oscura.
- Las armas quedaban tapadas por la figura siguiente de la lámina y se separaron las figuras.
- La sombra lavanda de las prendas ensuciaba las placas y se quitó.
- Las primeras capturas tienen los vehículos planos. Después se pasaron a cartón en 3D la moto, los furgones antidisturbios y de detenidos, la ambulancia, el taxi y el reparto.

## Imágenes

<!-- imagenes:inicio -->

14 imágenes, por orden.

| | | |
|---|---|---|
| [![personajes-policia-2](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/personajes-policia-2.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/personajes-policia-2.jpg)<br>personajes-policia-2, 09:07 | [![personajes-antidisturbios](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/personajes-antidisturbios.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/personajes-antidisturbios.jpg)<br>personajes-antidisturbios, 09:07 | [![policia-dos-niveles](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-dos-niveles.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-dos-niveles.jpg)<br>policia-dos-niveles, 09:07 |
| [![policia-comitiva-delante](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-comitiva-delante.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-comitiva-delante.jpg)<br>policia-comitiva-delante, 09:07 | [![policia-comitiva-detras](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-comitiva-detras.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-comitiva-detras.jpg)<br>policia-comitiva-detras, 09:07 | [![policia-turno-agentes](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-turno-agentes.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-turno-agentes.jpg)<br>policia-turno-agentes, 09:07 |
| [![policia-dos-niveles-2](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-dos-niveles-2.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-dos-niveles-2.jpg)<br>policia-dos-niveles-2, 09:13 | [![policia-comitiva-delante-2](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-comitiva-delante-2.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-comitiva-delante-2.jpg)<br>policia-comitiva-delante-2, 09:13 | [![policia-comitiva-detras-2](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-comitiva-detras-2.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-comitiva-detras-2.jpg)<br>policia-comitiva-detras-2, 09:13 |
| [![policia-luces](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-luces.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/policia-luces.jpg)<br>policia-luces, 09:13 | [![maquetas-flota-a-pie](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/maquetas-flota-a-pie.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/maquetas-flota-a-pie.jpg)<br>maquetas-flota-a-pie, 09:13 | [![maquetas-flota-calle](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/maquetas-flota-calle.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/maquetas-flota-calle.jpg)<br>maquetas-flota-calle, 09:13 |
| [![maquetas-flota-detras](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/maquetas-flota-detras.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/maquetas-flota-detras.jpg)<br>maquetas-flota-detras, 09:13 | [![maquetas-flota-dron](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/maquetas-flota-dron.jpg)](../imagenes/2026-12-25-0907-dos-niveles-de-policia-y-vehiculos-con-la-mani/maquetas-flota-dron.jpg)<br>maquetas-flota-dron, 09:13 |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

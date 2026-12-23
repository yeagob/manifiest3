---
titulo: Barra de cinco botones
resumen: La barra de abajo con «Pedir», lo fijado y lo último que se ha hecho, e «Interactuar» al pinchar en alguien o en algo.
estado: hecho
actualizado: 2026-12-23
codigo: []
skills: []
---
# Barra de cinco botones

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

Santiago vio demasiadas acciones en las capturas de los contenedores. Pidió cinco botones como mucho, con «Pedir» siempre, lo último que se ha hecho y lo que se fija, e «Interactuar» solo al pinchar en alguien o en algo.

## Cómo se hizo

Desde `manifest3`, con `node build.mjs prueba.html`, `node qa/fijadas.mjs <pc|vert> <carpeta>` y `node qa/mobiliario.mjs vert <carpeta>`. La imagen junta cuatro capturas: la barra en ordenador con una orden fijada, el comienzo de una mani en móvil, una orden fijada dejando el dedo y un contenedor elegido.

## Qué cambió y por qué

Antes la barra enseñaba «Hablar», las órdenes fijadas y las acciones de la persona a la vez. Ahora se reparte en cuatro sitios y lo del contenedor sale encima de él. Se vio que la gente puede tapar un contenedor, y por eso sus acciones están también en «Pedir». Las pasadas anteriores del guion se sobrescribieron sin archivar.

## Imágenes

<!-- imagenes:inicio -->

1 imagen.

| | | |
|---|---|---|
| [![barra-de-cinco](../imagenes/2026-12-23-1710-barra-de-cinco-botones/barra-de-cinco.jpg)](../imagenes/2026-12-23-1710-barra-de-cinco-botones/barra-de-cinco.jpg)<br>barra-de-cinco, 17:10 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

---
titulo: Paneles, DNI y cambio de persona
resumen: El DNI y la ficha en un panel, el objetivo que destaca y el aviso de a quién se maneja.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Paneles, DNI y cambio de persona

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

Que se vea dónde está el objetivo al empezar, que el DNI y la ficha sean lo mismo y que se entienda qué pasa al elegir a otra persona. Lo pidió Santiago tras jugar «Cuatro gatos».

## Cómo se hizo

`qa/paneles.mjs` guardó el objetivo destacado, la etiqueta, el DNI y el aviso de cambio en cuatro tamaños. `qa/tamanos.mjs` guardó el recorrido general en cinco. Las dos pruebas usaron una compilación propia, `prueba.html`, sin tocar el juego publicado.

## Qué cambió y por qué

- El documento de identidad encabeza la ficha, y sus botones quedan fijos abajo.
- «Llevar» pasa a «Manejar a…» con el nombre, y un aviso confirma el cambio.
- El panel del objetivo parpadea en amarillo al empezar.
- En la primera vuelta, los iconos de estado de la tarjeta salían en rojo oscuro sobre negro y el DNI desbordaba en móvil. Se corrigió. Esas imágenes se sobrescribieron y no están.

## Imágenes

<!-- imagenes:inicio -->

66 imágenes, por orden.

| | | |
|---|---|---|
| [![pc-menu](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-menu.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-menu.jpg)<br>pc-menu, 23:46 | [![pc-lema](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-lema.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-lema.jpg)<br>pc-lema, 23:46 | [![pc-cabeza](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-cabeza.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-cabeza.jpg)<br>pc-cabeza, 23:47 |
| [![pc-pedir](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-pedir.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-pedir.jpg)<br>pc-pedir, 23:47 | [![pc-mapa](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-mapa.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-mapa.jpg)<br>pc-mapa, 23:47 | [![pc-papel](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-papel.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-papel.jpg)<br>pc-papel, 23:47 |
| [![pc-ficha](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-ficha.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-ficha.jpg)<br>pc-ficha, 23:47 | [![pc-dni-2](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-dni-2.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-dni-2.jpg)<br>pc-dni-2, 23:47 | [![pc-etiqueta-2](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-etiqueta-2.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-etiqueta-2.jpg)<br>pc-etiqueta-2, 23:47 |
| [![pc-aviso](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-aviso.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-aviso.jpg)<br>pc-aviso, 23:47 | [![vert-menu](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-menu.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-menu.jpg)<br>vert-menu, 23:47 | [![vert-lema](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-lema.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-lema.jpg)<br>vert-lema, 23:47 |
| [![vert-cabeza](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-cabeza.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-cabeza.jpg)<br>vert-cabeza, 23:47 | [![vert-pedir](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-pedir.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-pedir.jpg)<br>vert-pedir, 23:47 | [![vert-mapa](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-mapa.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-mapa.jpg)<br>vert-mapa, 23:47 |
| [![vert-papel](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-papel.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-papel.jpg)<br>vert-papel, 23:47 | [![vert-ficha](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-ficha.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-ficha.jpg)<br>vert-ficha, 23:47 | [![vert-dni-2](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-dni-2.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-dni-2.jpg)<br>vert-dni-2, 23:47 |
| [![vert-etiqueta-2](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-etiqueta-2.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-etiqueta-2.jpg)<br>vert-etiqueta-2, 23:47 | [![vert-aviso](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-aviso.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-aviso.jpg)<br>vert-aviso, 23:47 | [![hor-menu](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-menu.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-menu.jpg)<br>hor-menu, 23:47 |
| [![hor-lema](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-lema.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-lema.jpg)<br>hor-lema, 23:47 | [![hor-cabeza](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-cabeza.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-cabeza.jpg)<br>hor-cabeza, 23:47 | [![hor-pedir](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-pedir.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-pedir.jpg)<br>hor-pedir, 23:47 |
| [![hor-mapa](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-mapa.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-mapa.jpg)<br>hor-mapa, 23:47 | [![hor-papel](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-papel.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-papel.jpg)<br>hor-papel, 23:47 | [![hor-ficha](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-ficha.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-ficha.jpg)<br>hor-ficha, 23:47 |
| [![hor-dni-2](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-dni-2.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-dni-2.jpg)<br>hor-dni-2, 23:47 | [![hor-etiqueta-2](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-etiqueta-2.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-etiqueta-2.jpg)<br>hor-etiqueta-2, 23:47 | [![hor-aviso](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-aviso.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-aviso.jpg)<br>hor-aviso, 23:47 |
| [![mini-menu](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-menu.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-menu.jpg)<br>mini-menu, 23:47 | [![mini-lema](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-lema.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-lema.jpg)<br>mini-lema, 23:48 | [![mini-cabeza](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-cabeza.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-cabeza.jpg)<br>mini-cabeza, 23:48 |
| [![mini-pedir](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-pedir.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-pedir.jpg)<br>mini-pedir, 23:48 | [![mini-mapa](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-mapa.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-mapa.jpg)<br>mini-mapa, 23:48 | [![mini-papel](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-papel.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-papel.jpg)<br>mini-papel, 23:48 |
| [![mini-ficha](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-ficha.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-ficha.jpg)<br>mini-ficha, 23:48 | [![mini-dni-2](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-dni-2.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-dni-2.jpg)<br>mini-dni-2, 23:48 | [![mini-etiqueta-2](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-etiqueta-2.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-etiqueta-2.jpg)<br>mini-etiqueta-2, 23:48 |
| [![mini-aviso](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-aviso.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-aviso.jpg)<br>mini-aviso, 23:48 | [![tab-menu](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-menu.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-menu.jpg)<br>tab-menu, 23:48 | [![tab-lema](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-lema.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-lema.jpg)<br>tab-lema, 23:48 |
| [![tab-cabeza](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-cabeza.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-cabeza.jpg)<br>tab-cabeza, 23:48 | [![tab-pedir](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-pedir.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-pedir.jpg)<br>tab-pedir, 23:48 | [![tab-mapa](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-mapa.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-mapa.jpg)<br>tab-mapa, 23:48 |
| [![tab-papel](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-papel.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-papel.jpg)<br>tab-papel, 23:48 | [![tab-ficha](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-ficha.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-ficha.jpg)<br>tab-ficha, 23:48 | [![tab-dni](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-dni.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-dni.jpg)<br>tab-dni, 23:48 |
| [![tab-etiqueta](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-etiqueta.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-etiqueta.jpg)<br>tab-etiqueta, 23:48 | [![tab-aviso](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-aviso.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/tab-aviso.jpg)<br>tab-aviso, 23:48 | [![pc-destaca](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-destaca.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-destaca.jpg)<br>pc-destaca, 23:49 |
| [![pc-etiqueta](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-etiqueta.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-etiqueta.jpg)<br>pc-etiqueta, 23:49 | [![pc-dni](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-dni.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-dni.jpg)<br>pc-dni, 23:49 | [![pc-relevo](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-relevo.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/pc-relevo.jpg)<br>pc-relevo, 23:50 |
| [![vert-destaca](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-destaca.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-destaca.jpg)<br>vert-destaca, 23:50 | [![vert-etiqueta](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-etiqueta.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-etiqueta.jpg)<br>vert-etiqueta, 23:50 | [![vert-dni](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-dni.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-dni.jpg)<br>vert-dni, 23:50 |
| [![vert-relevo](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-relevo.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/vert-relevo.jpg)<br>vert-relevo, 23:50 | [![hor-destaca](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-destaca.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-destaca.jpg)<br>hor-destaca, 23:50 | [![hor-etiqueta](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-etiqueta.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-etiqueta.jpg)<br>hor-etiqueta, 23:50 |
| [![hor-dni](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-dni.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-dni.jpg)<br>hor-dni, 23:50 | [![hor-relevo](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-relevo.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/hor-relevo.jpg)<br>hor-relevo, 23:50 | [![mini-destaca](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-destaca.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-destaca.jpg)<br>mini-destaca, 23:51 |
| [![mini-etiqueta](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-etiqueta.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-etiqueta.jpg)<br>mini-etiqueta, 23:51 | [![mini-dni](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-dni.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-dni.jpg)<br>mini-dni, 23:51 | [![mini-relevo](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-relevo.jpg)](../imagenes/2026-12-22-2351-paneles-dni-y-cambio-de-persona/mini-relevo.jpg)<br>mini-relevo, 23:51 |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

---
titulo: Armas de la policía
resumen: Apuntar y disparar pelotas de goma y gases desde el modo policía, en ordenador y en móvil.
estado: hecho
actualizado: 2026-12-25
codigo: []
skills: []
---
# Armas de la policía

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

Que quien manda a la policía pueda disparar pelotas de goma y gases a donde quiera, con ratón y con el dedo, como pidió Santiago.

## Cómo se hizo

Con `node qa/armas.mjs <pc|vert|hor> <carpeta>`. La misión no trae armas de fuego porque la mani es pequeña, así que la prueba se las da al equipo de Ruiz.

## Qué cambió y por qué

- La diana es la misma que se usa para lanzar piedras, para no aprender dos formas de apuntar.
- Al apuntar desaparecen las demás órdenes, porque en móvil tapaban la calle.
- La nube de gas aún no se dibuja en estas imágenes: la añade el trabajo de las partículas.

## Imágenes

<!-- imagenes:inicio -->

11 imágenes, por orden.

| | | |
|---|---|---|
| [![pc-2-apunta](../imagenes/2026-12-25-0835-armas-de-la-policia/pc-2-apunta.jpg)](../imagenes/2026-12-25-0835-armas-de-la-policia/pc-2-apunta.jpg)<br>pc-2-apunta, 08:37 | [![pc-3-gas](../imagenes/2026-12-25-0835-armas-de-la-policia/pc-3-gas.jpg)](../imagenes/2026-12-25-0835-armas-de-la-policia/pc-3-gas.jpg)<br>pc-3-gas, 08:37 | [![pc-4-equipo](../imagenes/2026-12-25-0835-armas-de-la-policia/pc-4-equipo.jpg)](../imagenes/2026-12-25-0835-armas-de-la-policia/pc-4-equipo.jpg)<br>pc-4-equipo, 08:37 |
| [![hor-1-ordenes](../imagenes/2026-12-25-0835-armas-de-la-policia/hor-1-ordenes.jpg)](../imagenes/2026-12-25-0835-armas-de-la-policia/hor-1-ordenes.jpg)<br>hor-1-ordenes, 08:37 | [![hor-2-apunta](../imagenes/2026-12-25-0835-armas-de-la-policia/hor-2-apunta.jpg)](../imagenes/2026-12-25-0835-armas-de-la-policia/hor-2-apunta.jpg)<br>hor-2-apunta, 08:37 | [![vert-1-ordenes](../imagenes/2026-12-25-0835-armas-de-la-policia/vert-1-ordenes.jpg)](../imagenes/2026-12-25-0835-armas-de-la-policia/vert-1-ordenes.jpg)<br>vert-1-ordenes, 08:37 |
| [![vert-2-apunta](../imagenes/2026-12-25-0835-armas-de-la-policia/vert-2-apunta.jpg)](../imagenes/2026-12-25-0835-armas-de-la-policia/vert-2-apunta.jpg)<br>vert-2-apunta, 08:37 | [![vert-3-gas](../imagenes/2026-12-25-0835-armas-de-la-policia/vert-3-gas.jpg)](../imagenes/2026-12-25-0835-armas-de-la-policia/vert-3-gas.jpg)<br>vert-3-gas, 08:37 | [![vert-4-equipo](../imagenes/2026-12-25-0835-armas-de-la-policia/vert-4-equipo.jpg)](../imagenes/2026-12-25-0835-armas-de-la-policia/vert-4-equipo.jpg)<br>vert-4-equipo, 08:37 |
| [![hor-3-gas](../imagenes/2026-12-25-0835-armas-de-la-policia/hor-3-gas.jpg)](../imagenes/2026-12-25-0835-armas-de-la-policia/hor-3-gas.jpg)<br>hor-3-gas, 08:37 | [![hor-4-equipo](../imagenes/2026-12-25-0835-armas-de-la-policia/hor-4-equipo.jpg)](../imagenes/2026-12-25-0835-armas-de-la-policia/hor-4-equipo.jpg)<br>hor-4-equipo, 08:37 |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

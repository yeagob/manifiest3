---
titulo: Dar objetos y cambiar de persona en primera persona
resumen: El inventario a mano en la vista y el paneo de cámara al pasar de una persona a otra.
estado: hecho
actualizado: 2026-12-23
codigo: []
skills: []
---
# Dar objetos y cambiar de persona en primera persona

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

Santiago pidió tener el inventario a mano en primera persona y, al cambiar de persona, seguir en la vista «con un paneo de cámara guapo».

## Cómo se hizo

Con `node qa/ojos.mjs <carpeta>`. El paneo son fotogramas de la misma prueba. Está en `vuela`, en `src/ojos.js`.

## Qué cambió y por qué

«Manejar» devolvía antes a la calle. La cámara sube durante el paneo para no atravesar a la gente. En el móvil más pequeño los paneles tapaban las caras, y por eso la mirada se ajusta ahora al hueco libre.

## Imágenes

<!-- imagenes:inicio -->

13 imágenes, por orden.

| | | |
|---|---|---|
| [![dando-escritorio](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/dando-escritorio.jpg)](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/dando-escritorio.jpg)<br>dando-escritorio, 08:41 | [![dando-vertical](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/dando-vertical.jpg)](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/dando-vertical.jpg)<br>dando-vertical, 08:41 | [![dando-mini](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/dando-mini.jpg)](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/dando-mini.jpg)<br>dando-mini, 08:41 |
| [![dado-vertical](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/dado-vertical.jpg)](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/dado-vertical.jpg)<br>dado-vertical, 08:41 | [![confirmar-escritorio](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/confirmar-escritorio.jpg)](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/confirmar-escritorio.jpg)<br>confirmar-escritorio, 08:41 | [![vuelo0-horizontal](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/vuelo0-horizontal.jpg)](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/vuelo0-horizontal.jpg)<br>vuelo0-horizontal, 08:41 |
| [![vuelo1-horizontal](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/vuelo1-horizontal.jpg)](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/vuelo1-horizontal.jpg)<br>vuelo1-horizontal, 08:41 | [![vuelo2-horizontal](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/vuelo2-horizontal.jpg)](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/vuelo2-horizontal.jpg)<br>vuelo2-horizontal, 08:41 | [![vuelo3-horizontal](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/vuelo3-horizontal.jpg)](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/vuelo3-horizontal.jpg)<br>vuelo3-horizontal, 08:41 |
| [![vuelo4-horizontal](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/vuelo4-horizontal.jpg)](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/vuelo4-horizontal.jpg)<br>vuelo4-horizontal, 08:41 | [![cambiada-horizontal](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/cambiada-horizontal.jpg)](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/cambiada-horizontal.jpg)<br>cambiada-horizontal, 08:41 | [![habla-lleva](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/habla-lleva.jpg)](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/habla-lleva.jpg)<br>habla-lleva, 08:41 |
| [![paneo](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/paneo.jpg)](../imagenes/2026-12-23-0841-dar-objetos-y-cambiar-de-persona-en-primera-persona/paneo.jpg)<br>paneo, 08:41 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

---
titulo: Mirar alrededor en primera persona
resumen: La vista para elegir con quién hablar y la prueba de jugar todo el rato en primera persona.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Mirar alrededor en primera persona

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

Que se sepa con quién se habla. La E hablaba con quien estuviera más cerca, sin decir quién era. También, saber si convendría jugar todo el rato en primera persona.

## Cómo se hizo

Con la vista de 360 grados de la cámara de fotos y una capa encima para elegir, en `src/ojos.js`. Las capturas de la vista salen de `node qa/ojos.mjs <carpeta>`.

Las cuatro de «todo en primera persona» son una prueba: un guion suelto, que no se ha guardado, dejaba `v.giro` puesto con la partida en marcha en «El compás».

## Qué cambió y por qué

La persona elegida quedaba a veces detrás de otras. Ahora se dibuja delante. Los nombres se pisaban y ahora se apilan.

La prueba de jugar siempre así se descartó como recomendación. El porqué está en [Primera persona](../../interfaz/primera-persona.md#por-qué-no-se-juega-siempre-así).

## Imágenes

<!-- imagenes:inicio -->

11 imágenes, por orden.

| | | |
|---|---|---|
| [![interfaz-primera-persona](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/interfaz-primera-persona.jpg)](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/interfaz-primera-persona.jpg)<br>interfaz-primera-persona, 23:49 | [![interfaz-primera-persona-grupo](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/interfaz-primera-persona-grupo.jpg)](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/interfaz-primera-persona-grupo.jpg)<br>interfaz-primera-persona-grupo, 23:49 | [![movil-primera-persona](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/movil-primera-persona.jpg)](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/movil-primera-persona.jpg)<br>movil-primera-persona, 23:49 |
| [![movil-primera-persona-horizontal](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/movil-primera-persona-horizontal.jpg)](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/movil-primera-persona-horizontal.jpg)<br>movil-primera-persona-horizontal, 23:49 | [![todo-en-primera-persona-tercera](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/todo-en-primera-persona-tercera.jpg)](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/todo-en-primera-persona-tercera.jpg)<br>todo-en-primera-persona-tercera, 23:49 | [![todo-en-primera-persona-adelante](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/todo-en-primera-persona-adelante.jpg)](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/todo-en-primera-persona-adelante.jpg)<br>todo-en-primera-persona-adelante, 23:49 |
| [![todo-en-primera-persona-caminando](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/todo-en-primera-persona-caminando.jpg)](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/todo-en-primera-persona-caminando.jpg)<br>todo-en-primera-persona-caminando, 23:49 | [![todo-en-primera-persona-la-mani-viene](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/todo-en-primera-persona-la-mani-viene.jpg)](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/todo-en-primera-persona-la-mani-viene.jpg)<br>todo-en-primera-persona-la-mani-viene, 23:49 | [![interfaz-primera-persona-grupo-2](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/interfaz-primera-persona-grupo-2.jpg)](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/interfaz-primera-persona-grupo-2.jpg)<br>interfaz-primera-persona-grupo-2, 23:55 |
| [![movil-primera-persona-2](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/movil-primera-persona-2.jpg)](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/movil-primera-persona-2.jpg)<br>movil-primera-persona-2, 23:55 | [![movil-primera-persona-horizontal-2](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/movil-primera-persona-horizontal-2.jpg)](../imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/movil-primera-persona-horizontal-2.jpg)<br>movil-primera-persona-horizontal-2, 23:55 |  |

<!-- imagenes:fin -->

## Relacionado

- [Primera persona](../../interfaz/primera-persona.md)

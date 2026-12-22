---
titulo: El recorrido de ciudad en las primeras misiones
resumen: Cada misión sigue calles reales con nombres de San Telmo, y el plano se ve desde Cuatro gatos.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# El recorrido de ciudad en las primeras misiones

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

Santiago jugó las primeras misiones y el mapa era una línea recta. Tenía que verse como el recorrido de una ciudad.

## Cómo se hizo

Cada misión tiene sus puntos en `MAPAS`, en `src/ciudades.js`. Los nombres salen de `src/nombres.js`. Las capturas se hacen con `node qa/mapas.mjs misiones`, que en «Cuatro gatos» salta al paso en que se abre el mapa.

## Qué cambió y por qué

El plano ya existía para la mani final, y ahora lo llevan todas. Los nombres reales se cambiaron por otros de San Telmo hasta que Santiago decida. El edificio del Ajuntament se quitó del camino, porque la Casa de la Vila tiene que ser solo el final.

El mapa estaba escondido hasta la cuarta misión. Las capturas de «Cuatro gatos» se hicieron abriéndolo ya en esa misión, un cambio que entra con la issue 6.

## Imágenes

<!-- imagenes:inicio -->

5 imágenes, por orden.

| | | |
|---|---|---|
| [![mapas-jugando-gatos](../imagenes/2026-12-22-2347-el-recorrido-de-ciudad-en-las-primeras-misiones/mapas-jugando-gatos.jpg)](../imagenes/2026-12-22-2347-el-recorrido-de-ciudad-en-las-primeras-misiones/mapas-jugando-gatos.jpg)<br>mapas-jugando-gatos, 23:45 | [![mapas-mapa-gatos](../imagenes/2026-12-22-2347-el-recorrido-de-ciudad-en-las-primeras-misiones/mapas-mapa-gatos.jpg)](../imagenes/2026-12-22-2347-el-recorrido-de-ciudad-en-las-primeras-misiones/mapas-mapa-gatos.jpg)<br>mapas-mapa-gatos, 23:46 | [![mapas-mapa-gatos-movil](../imagenes/2026-12-22-2347-el-recorrido-de-ciudad-en-las-primeras-misiones/mapas-mapa-gatos-movil.jpg)](../imagenes/2026-12-22-2347-el-recorrido-de-ciudad-en-las-primeras-misiones/mapas-mapa-gatos-movil.jpg)<br>mapas-mapa-gatos-movil, 23:46 |
| [![mapas-jugando-compas](../imagenes/2026-12-22-2347-el-recorrido-de-ciudad-en-las-primeras-misiones/mapas-jugando-compas.jpg)](../imagenes/2026-12-22-2347-el-recorrido-de-ciudad-en-las-primeras-misiones/mapas-jugando-compas.jpg)<br>mapas-jugando-compas, 23:47 | [![mapas-mapa-compas](../imagenes/2026-12-22-2347-el-recorrido-de-ciudad-en-las-primeras-misiones/mapas-mapa-compas.jpg)](../imagenes/2026-12-22-2347-el-recorrido-de-ciudad-en-las-primeras-misiones/mapas-mapa-compas.jpg)<br>mapas-mapa-compas, 23:47 |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

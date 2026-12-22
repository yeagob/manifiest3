---
titulo: Las calles se parecen a las de verdad
resumen: Gemini describe cada calle a partir de datos y fotos libres, y las casas, los tonos y las tiendas salen de ahí.
estado: hecho
actualizado: 2026-12-23
codigo: []
skills: []
---
# Las calles se parecen a las de verdad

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

Santiago pidió que la ruta recrease la ciudad, con un agente de Gemini que devolviera un JSON con los edificios, las distancias y el ambiente.

## Cómo se hizo

`node mapas/describir.mjs <ciudad>` pide la descripción y `node qa/mapas.mjs sitio` fotografía la misma calle con y sin ella. El editor se fotografía con `node qa/sitio.mjs real`.

## Qué cambió y por qué

Quería usar Street View, pero sus condiciones no lo permiten. Se usan datos de OpenStreetMap y fotos de Wikimedia Commons. La primera prueba de València salió sin fotos porque Commons corta las peticiones seguidas, y se repitió con pausas.

Al principio todas las tiendas salían de la descripción y se repetían el zapatero y los tintes. Ahora solo salen algunas.

## Imágenes

<!-- imagenes:inicio -->

10 imágenes, por orden.

| | | |
|---|---|---|
| [![mapas-calle-descrita](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-calle-descrita.jpg)](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-calle-descrita.jpg)<br>mapas-calle-descrita, 00:04 | [![mapas-calle-sin-describir](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-calle-sin-describir.jpg)](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-calle-sin-describir.jpg)<br>mapas-calle-sin-describir, 00:04 | [![mapas-describir-el-sitio](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-describir-el-sitio.jpg)](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-describir-el-sitio.jpg)<br>mapas-describir-el-sitio, 00:05 |
| [![mapas-describir-el-sitio-movil](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-describir-el-sitio-movil.jpg)](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-describir-el-sitio-movil.jpg)<br>mapas-describir-el-sitio-movil, 00:05 | [![mapas-editor-madrid](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-editor-madrid.jpg)](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-editor-madrid.jpg)<br>mapas-editor-madrid, 00:06 | [![mapas-editor-madrid-movil](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-editor-madrid-movil.jpg)](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-editor-madrid-movil.jpg)<br>mapas-editor-madrid-movil, 00:06 |
| [![mapas-calle-al-fondo-madrid](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-calle-al-fondo-madrid.jpg)](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-calle-al-fondo-madrid.jpg)<br>mapas-calle-al-fondo-madrid, 00:06 | [![mapas-editor-barcelona](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-editor-barcelona.jpg)](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-editor-barcelona.jpg)<br>mapas-editor-barcelona, 00:06 | [![mapas-editor-barcelona-movil](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-editor-barcelona-movil.jpg)](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-editor-barcelona-movil.jpg)<br>mapas-editor-barcelona-movil, 00:06 |
| [![mapas-calle-al-fondo-barcelona](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-calle-al-fondo-barcelona.jpg)](../imagenes/2026-12-23-0007-las-calles-se-parecen-a-las-de-verdad/mapas-calle-al-fondo-barcelona.jpg)<br>mapas-calle-al-fondo-barcelona, 00:06 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

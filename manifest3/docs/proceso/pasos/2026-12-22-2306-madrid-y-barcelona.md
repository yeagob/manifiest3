---
titulo: Madrid y Barcelona
resumen: Dos ciudades más para marcar rutas reales, y desvíos propuestos que no vuelven sobre sus pasos.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Madrid y Barcelona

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

Poder marcar rutas en Madrid y Barcelona, como en València, y elegir la ciudad en el editor.

## Cómo se hizo

Las calles se descargan con `mapas/traer.mjs`. Las capturas salen de `node qa/mapas.mjs ciudades`, que crea una mani en el editor, marca la ruta con dos toques, pide desvíos y la juega. Para fotografiar el cruce se quitan los muros.

## Qué cambió y por qué

En la primera vuelta, un desvío propuesto en Madrid entraba en la calle de Atocha y volvía por el otro lado. En la segunda seguía igual, porque solo se miraba si repetía el mismo tramo. Ahora se descarta todo desvío que pase dos veces junto al mismo sitio.

También se corrigieron los tramos que se llamaban «Calle sin nombre» cuando tenían cerca una calle con nombre, y las mezquitas, sinagogas y otros templos dejaron de descargarse como iglesias.

## Imágenes

<!-- imagenes:inicio -->

22 imágenes, por orden.

| | | |
|---|---|---|
| [![mapas-editor-madrid](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-editor-madrid.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-editor-madrid.jpg)<br>mapas-editor-madrid, 23:05 | [![mapas-marcar-la-ruta](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-marcar-la-ruta.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-marcar-la-ruta.jpg)<br>mapas-marcar-la-ruta, 23:05 | [![mapas-editor-madrid-movil](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-editor-madrid-movil.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-editor-madrid-movil.jpg)<br>mapas-editor-madrid-movil, 23:05 |
| [![mapas-marcar-la-ruta-movil](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-marcar-la-ruta-movil.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-marcar-la-ruta-movil.jpg)<br>mapas-marcar-la-ruta-movil, 23:05 | [![editor-ruta-real](../imagenes/2026-12-22-2306-madrid-y-barcelona/editor-ruta-real.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/editor-ruta-real.jpg)<br>editor-ruta-real, 23:05 | [![editor-movil-ruta-real](../imagenes/2026-12-22-2306-madrid-y-barcelona/editor-movil-ruta-real.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/editor-movil-ruta-real.jpg)<br>editor-movil-ruta-real, 23:05 |
| [![mapas-calle-al-fondo-xativa](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-xativa.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-xativa.jpg)<br>mapas-calle-al-fondo-xativa, 23:05 | [![editor-diez-mil](../imagenes/2026-12-22-2306-madrid-y-barcelona/editor-diez-mil.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/editor-diez-mil.jpg)<br>editor-diez-mil, 23:05 | [![mapas-calle-al-fondo-madrid](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-madrid.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-madrid.jpg)<br>mapas-calle-al-fondo-madrid, 23:05 |
| [![mapas-ruta-de-madrid](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-ruta-de-madrid.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-ruta-de-madrid.jpg)<br>mapas-ruta-de-madrid, 23:05 | [![mapas-calle-al-fondo-mercado](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-mercado.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-mercado.jpg)<br>mapas-calle-al-fondo-mercado, 23:05 | [![mapas-editor-barcelona](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-editor-barcelona.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-editor-barcelona.jpg)<br>mapas-editor-barcelona, 23:05 |
| [![mapas-calle-al-fondo-colon](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-colon.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-colon.jpg)<br>mapas-calle-al-fondo-colon, 23:05 | [![mapas-editor-barcelona-movil](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-editor-barcelona-movil.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-editor-barcelona-movil.jpg)<br>mapas-editor-barcelona-movil, 23:05 | [![mapas-calle-al-fondo-barcelona](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-barcelona.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-barcelona.jpg)<br>mapas-calle-al-fondo-barcelona, 23:05 |
| [![mapas-ruta-de-barcelona](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-ruta-de-barcelona.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-ruta-de-barcelona.jpg)<br>mapas-ruta-de-barcelona, 23:05 | [![mapas-editor-madrid-2](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-editor-madrid-2.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-editor-madrid-2.jpg)<br>mapas-editor-madrid-2, 23:06 | [![mapas-editor-madrid-movil-2](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-editor-madrid-movil-2.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-editor-madrid-movil-2.jpg)<br>mapas-editor-madrid-movil-2, 23:06 |
| [![mapas-calle-al-fondo-madrid-2](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-madrid-2.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-madrid-2.jpg)<br>mapas-calle-al-fondo-madrid-2, 23:06 | [![mapas-calle-al-fondo-barcelona-2](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-barcelona-2.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/mapas-calle-al-fondo-barcelona-2.jpg)<br>mapas-calle-al-fondo-barcelona-2, 23:06 | [![editor-jugando](../imagenes/2026-12-22-2306-madrid-y-barcelona/editor-jugando.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/editor-jugando.jpg)<br>editor-jugando, 23:07 |
| [![editor-jugando-ruta-real](../imagenes/2026-12-22-2306-madrid-y-barcelona/editor-jugando-ruta-real.jpg)](../imagenes/2026-12-22-2306-madrid-y-barcelona/editor-jugando-ruta-real.jpg)<br>editor-jugando-ruta-real, 23:07 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

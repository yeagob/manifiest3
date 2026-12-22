---
titulo: Calles reales al fondo
resumen: Primer nivel sobre calles reales de València: el mapa, el marcado de la ruta y los cruces que se abren.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Calles reales al fondo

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

Que la mani recorra calles que existen: marcar la ruta en un mapa real, generar de ella el nivel y ver cómo se abre hacia el fondo cada calle que se cruza.

## Cómo se hizo

Los datos de València salen de OpenStreetMap con `mapas/traer.mjs`. `src/callejero.js` y `src/trazado.js` convierten los puntos marcados en tramos, cruces y plazas, y `src/plano.js` dibuja el mapa. El detalle está en [Niveles desde mapas](../../mundo/niveles-desde-mapas.md).

Las capturas se hacen con `node qa/mapas.mjs plano` y `node qa/mapas.mjs escena`. La segunda coloca la cámara en cada cruce y aparta los muros que lo taparían, así que no enseña el cruce tal como se encuentra jugando.

## Qué cambió y por qué

Las posiciones de los cruces pasaron a contarse desde el principio del nivel, que es como las lee el dibujo del fondo. También se apartaron los muros de los cruces para que se viera la calle.

Los nombres de las calles medían metros del plano y en pantalla casi no se leían. Ahora se calculan en píxeles y se apartan de la ruta.

Los botones para marcar la ruta tenían textos largos y en el móvil empujaban el mapa hacia abajo. Ahora llevan una o dos palabras, y la explicación completa queda para los lectores de pantalla.

Las primeras capturas se sobrescribieron antes de archivarlas. Las catorce numeradas se recuperaron del registro de la sesión en la que se revisaron, y no se ha comprobado que conserven el tamaño original.

## Imágenes

<!-- imagenes:inicio -->

22 imágenes, por orden.

| | | |
|---|---|---|
| [![mapas-marcar-la-ruta-2](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-marcar-la-ruta-2.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-marcar-la-ruta-2.jpg)<br>mapas-marcar-la-ruta-2, 18:17 | [![mapas-marcar-la-ruta-movil-2](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-marcar-la-ruta-movil-2.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-marcar-la-ruta-movil-2.jpg)<br>mapas-marcar-la-ruta-movil-2, 18:17 | [![mapas-calle-al-fondo-xativa](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-calle-al-fondo-xativa.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-calle-al-fondo-xativa.jpg)<br>mapas-calle-al-fondo-xativa, 18:19 |
| [![01-ruta-de-valencia](../imagenes/2026-12-22-1822-calles-reales-al-fondo/01-ruta-de-valencia.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/01-ruta-de-valencia.jpg)<br>01-ruta-de-valencia, 18:21 | [![02-calle-al-fondo-2](../imagenes/2026-12-22-1822-calles-reales-al-fondo/02-calle-al-fondo-2.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/02-calle-al-fondo-2.jpg)<br>02-calle-al-fondo-2, 18:21 | [![03-calle-al-fondo-3](../imagenes/2026-12-22-1822-calles-reales-al-fondo/03-calle-al-fondo-3.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/03-calle-al-fondo-3.jpg)<br>03-calle-al-fondo-3, 18:21 |
| [![04-marcar-la-ruta-movil](../imagenes/2026-12-22-1822-calles-reales-al-fondo/04-marcar-la-ruta-movil.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/04-marcar-la-ruta-movil.jpg)<br>04-marcar-la-ruta-movil, 18:21 | [![05-marcar-la-ruta](../imagenes/2026-12-22-1822-calles-reales-al-fondo/05-marcar-la-ruta.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/05-marcar-la-ruta.jpg)<br>05-marcar-la-ruta, 18:21 | [![06-calle-al-fondo-1](../imagenes/2026-12-22-1822-calles-reales-al-fondo/06-calle-al-fondo-1.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/06-calle-al-fondo-1.jpg)<br>06-calle-al-fondo-1, 18:21 |
| [![07-calle-al-fondo-2](../imagenes/2026-12-22-1822-calles-reales-al-fondo/07-calle-al-fondo-2.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/07-calle-al-fondo-2.jpg)<br>07-calle-al-fondo-2, 18:21 | [![08-calle-al-fondo-3](../imagenes/2026-12-22-1822-calles-reales-al-fondo/08-calle-al-fondo-3.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/08-calle-al-fondo-3.jpg)<br>08-calle-al-fondo-3, 18:21 | [![09-ruta-de-valencia](../imagenes/2026-12-22-1822-calles-reales-al-fondo/09-ruta-de-valencia.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/09-ruta-de-valencia.jpg)<br>09-ruta-de-valencia, 18:21 |
| [![10-calle-al-fondo-xativa](../imagenes/2026-12-22-1822-calles-reales-al-fondo/10-calle-al-fondo-xativa.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/10-calle-al-fondo-xativa.jpg)<br>10-calle-al-fondo-xativa, 18:21 | [![11-calle-al-fondo-mercado](../imagenes/2026-12-22-1822-calles-reales-al-fondo/11-calle-al-fondo-mercado.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/11-calle-al-fondo-mercado.jpg)<br>11-calle-al-fondo-mercado, 18:21 | [![12-calle-al-fondo-colon](../imagenes/2026-12-22-1822-calles-reales-al-fondo/12-calle-al-fondo-colon.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/12-calle-al-fondo-colon.jpg)<br>12-calle-al-fondo-colon, 18:21 |
| [![13-calle-al-fondo-mercado](../imagenes/2026-12-22-1822-calles-reales-al-fondo/13-calle-al-fondo-mercado.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/13-calle-al-fondo-mercado.jpg)<br>13-calle-al-fondo-mercado, 18:21 | [![14-calle-al-fondo-colon](../imagenes/2026-12-22-1822-calles-reales-al-fondo/14-calle-al-fondo-colon.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/14-calle-al-fondo-colon.jpg)<br>14-calle-al-fondo-colon, 18:21 | [![mapas-marcar-la-ruta](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-marcar-la-ruta.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-marcar-la-ruta.jpg)<br>mapas-marcar-la-ruta, 18:25 |
| [![mapas-marcar-la-ruta-movil](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-marcar-la-ruta-movil.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-marcar-la-ruta-movil.jpg)<br>mapas-marcar-la-ruta-movil, 18:25 | [![mapas-ruta-de-valencia](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-ruta-de-valencia.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-ruta-de-valencia.jpg)<br>mapas-ruta-de-valencia, 18:25 | [![mapas-marcar-la-ruta-3](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-marcar-la-ruta-3.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-marcar-la-ruta-3.jpg)<br>mapas-marcar-la-ruta-3, 18:27 |
| [![mapas-marcar-la-ruta-movil-3](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-marcar-la-ruta-movil-3.jpg)](../imagenes/2026-12-22-1822-calles-reales-al-fondo/mapas-marcar-la-ruta-movil-3.jpg)<br>mapas-marcar-la-ruta-movil-3, 18:27 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

---
titulo: Caras que cambian de expresión
resumen: Cada persona tiene cara normal, contenta, asustada y cantando, y otra mirada además del parpadeo.
estado: hecho
actualizado: 2026-12-24
codigo: []
skills: []
---
# Caras que cambian de expresión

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

Que las caras no se vean fijas, sobre todo en la asamblea. Santiago pidió cuatro por persona, normal, cantando, contenta y asustada, y alguna variante en los ojos además del parpadeo.

## Cómo se hizo

Los ojos de cada expresión se dibujan a partir de la mirada de cada persona, en `gesticula`, y las bocas, por color de labio, en `src/cabezas.js`. La lámina salió de `node qa/arte.mjs expresiones docs/capturas/personajes -7`. Las imágenes de la asamblea y el vídeo son del juego, recorriendo la que va detrás de «Cuatro gatos».

## Qué cambió y por qué

- En la asamblea nadie parpadeaba ni cambiaba de cara. Ahora se asustan con las dudas, se alegran con los aciertos, y quien habla mueve la boca.
- En la calle y en primera persona la cara depende de lo que hace y del miedo que tiene cada cual.
- La primera sonrisa llevaba el contorno de la lengua en vez del de los labios, y los ojos contentos quedaban demasiado cerrados. Se corrigieron antes de estas imágenes.
- Los ojos y las bocas pasaron a la segunda página del atlas, porque en la primera no cabían.

## Imágenes

<!-- imagenes:inicio -->

5 imágenes, por orden.

| | | |
|---|---|---|
| [![personajes-expresiones-7](../imagenes/2026-12-24-0908-caras-que-cambian-de-expresion/personajes-expresiones-7.jpg)](../imagenes/2026-12-24-0908-caras-que-cambian-de-expresion/personajes-expresiones-7.jpg)<br>personajes-expresiones-7, 09:07 | [![historia-asamblea-pizarra-2](../imagenes/2026-12-24-0908-caras-que-cambian-de-expresion/historia-asamblea-pizarra-2.jpg)](../imagenes/2026-12-24-0908-caras-que-cambian-de-expresion/historia-asamblea-pizarra-2.jpg)<br>historia-asamblea-pizarra-2, 09:08 | [![historia-asamblea-responder-2](../imagenes/2026-12-24-0908-caras-que-cambian-de-expresion/historia-asamblea-responder-2.jpg)](../imagenes/2026-12-24-0908-caras-que-cambian-de-expresion/historia-asamblea-responder-2.jpg)<br>historia-asamblea-responder-2, 09:08 |
| [![historia-asamblea-acierto-2](../imagenes/2026-12-24-0908-caras-que-cambian-de-expresion/historia-asamblea-acierto-2.jpg)](../imagenes/2026-12-24-0908-caras-que-cambian-de-expresion/historia-asamblea-acierto-2.jpg)<br>historia-asamblea-acierto-2, 09:08 | [![historia-transicion-solar-2](../imagenes/2026-12-24-0908-caras-que-cambian-de-expresion/historia-transicion-solar-2.jpg)](../imagenes/2026-12-24-0908-caras-que-cambian-de-expresion/historia-transicion-solar-2.jpg)<br>historia-transicion-solar-2, 09:08 |  |

<!-- imagenes:fin -->

## Relacionado

- [Cabezas](../../arte/personajes/cabezas.md#las-expresiones)
- [Asambleas](../../historia/asambleas.md)
- [Iteraciones](../iteraciones.md)

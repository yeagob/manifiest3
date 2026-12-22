---
titulo: Asambleas entre manis
resumen: Los escenarios, la gente sentada y la pantalla que cuenta los días entre dos manis.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Asambleas entre manis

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

Que entre «Cuatro gatos» y «La víspera» se viera pasar el tiempo y se asistiera a la asamblea que prepara la segunda. Santiago lo pidió el 22 de diciembre de 2026, tras jugar la primera mani.

## Cómo se hizo

- `src/lugares.js` dibuja los seis fondos con los mismos papeles, fachadas y carteles que la calle.
- `src/escenario.js` coloca a la gente con sus saltitos y sigue a quien habla.
- `node qa/asambleas.mjs prueba.html <carpeta>` guardó cada paso en seis tamaños: `pc`, `ancho`, `vert`, `hor`, `mini` y `tab`. Aquí están los pasos elegidos de la última vuelta.

## Qué cambió y por qué

- La pizarra se salía por abajo y la tapaba la gente de pie. Se subió, se hizo mayor y las notas se acortaron.
- En pantallas muy anchas el texto de abajo tapaba la escena. Ahora va a la derecha.
- La hoja del calendario se arranca al empezar a hablar, porque en vertical tapaba la pizarra.
- La cámara procura que la pizarra se vea entera sin perder a quien habla.
- En la imprenta, Miguel y Eli tapaban el rótulo o quedaban fuera en vertical. Se acercaron y se bajaron.

Las primeras vueltas se hicieron en una carpeta temporal y no están guardadas.

## Imágenes

<!-- imagenes:inicio -->

28 imágenes, por orden.

| | | |
|---|---|---|
| [![pc-gatos-00](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-00.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-00.jpg)<br>pc-gatos-00, 23:55 | [![pc-gatos-01](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-01.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-01.jpg)<br>pc-gatos-01, 23:55 | [![pc-gatos-02](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-02.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-02.jpg)<br>pc-gatos-02, 23:55 |
| [![pc-gatos-03](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-03.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-03.jpg)<br>pc-gatos-03, 23:55 | [![pc-gatos-07](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-07.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-07.jpg)<br>pc-gatos-07, 23:55 | [![pc-gatos-16](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-16.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-16.jpg)<br>pc-gatos-16, 23:55 |
| [![pc-gatos-26](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-26.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/pc-gatos-26.jpg)<br>pc-gatos-26, 23:55 | [![vert-gatos-00](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-00.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-00.jpg)<br>vert-gatos-00, 23:55 | [![vert-gatos-01](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-01.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-01.jpg)<br>vert-gatos-01, 23:55 |
| [![vert-gatos-02](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-02.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-02.jpg)<br>vert-gatos-02, 23:55 | [![vert-gatos-03](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-03.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-03.jpg)<br>vert-gatos-03, 23:55 | [![vert-gatos-07](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-07.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-07.jpg)<br>vert-gatos-07, 23:55 |
| [![vert-gatos-16](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-16.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-16.jpg)<br>vert-gatos-16, 23:55 | [![vert-gatos-26](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-26.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/vert-gatos-26.jpg)<br>vert-gatos-26, 23:55 | [![hor-gatos-00](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-00.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-00.jpg)<br>hor-gatos-00, 23:55 |
| [![hor-gatos-01](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-01.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-01.jpg)<br>hor-gatos-01, 23:55 | [![hor-gatos-02](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-02.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-02.jpg)<br>hor-gatos-02, 23:55 | [![hor-gatos-03](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-03.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-03.jpg)<br>hor-gatos-03, 23:55 |
| [![hor-gatos-07](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-07.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-07.jpg)<br>hor-gatos-07, 23:55 | [![hor-gatos-16](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-16.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-16.jpg)<br>hor-gatos-16, 23:55 | [![hor-gatos-26](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-26.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/hor-gatos-26.jpg)<br>hor-gatos-26, 23:55 |
| [![ancho-gatos-00](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-00.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-00.jpg)<br>ancho-gatos-00, 23:55 | [![ancho-gatos-01](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-01.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-01.jpg)<br>ancho-gatos-01, 23:55 | [![ancho-gatos-02](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-02.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-02.jpg)<br>ancho-gatos-02, 23:55 |
| [![ancho-gatos-03](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-03.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-03.jpg)<br>ancho-gatos-03, 23:55 | [![ancho-gatos-07](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-07.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-07.jpg)<br>ancho-gatos-07, 23:55 | [![ancho-gatos-16](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-16.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-16.jpg)<br>ancho-gatos-16, 23:55 |
| [![ancho-gatos-26](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-26.jpg)](../imagenes/2026-12-22-2354-asambleas-entre-manis/ancho-gatos-26.jpg)<br>ancho-gatos-26, 23:55 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)
- [Asambleas](../../historia/asambleas.md)

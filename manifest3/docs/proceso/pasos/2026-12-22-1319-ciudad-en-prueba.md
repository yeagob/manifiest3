---
titulo: Ciudad en prueba
resumen: Fachadas, papeles, callejones y lugares de la ciudad dibujados fuera de la partida.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Ciudad en prueba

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

Santiago pidió edificios hechos con manualidades, dando a cada textura un tipo de papel distinto. Aquí se probaron los papeles y las primeras fachadas antes de llevarlos al juego.

## Cómo se hizo

Todo es dibujo por código. `node qa/ciudad.mjs` hace las láminas de piezas: papeles, fachadas, lugares, hitos y travesías. `node qa/escenario.mjs` pinta cada lugar con el motor del juego y sin gente. `montaje` junta los nueve lugares para compararlos.

## Qué cambió y por qué

- Cada tipo de fachada recibió su papel, su ventana y su remate, para que se distingan de lejos.
- `fachadas-2` añade tipos y corrige una franja vacía que quedaba encima de las tiendas.
- `hitos` añade mercado, estación e iglesia, pensando en los mapas reales.
- En los lugares, las casas seguían siendo bajas y el suelo y el cielo, casi lisos. Santiago las vio pequeñas y poco variadas, y pidió huecos de calles. De ahí sale [el paso siguiente](2026-12-22-1824-la-ciudad-de-papeles-y-recortes.md).

## Imágenes

<!-- imagenes:inicio -->

16 imágenes, por orden.

| | | |
|---|---|---|
| [![papeles](../imagenes/2026-12-22-1319-ciudad-en-prueba/papeles.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/papeles.jpg)<br>papeles, 13:14 | [![lugares](../imagenes/2026-12-22-1319-ciudad-en-prueba/lugares.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/lugares.jpg)<br>lugares, 13:14 | [![travesias](../imagenes/2026-12-22-1319-ciudad-en-prueba/travesias.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/travesias.jpg)<br>travesias, 13:14 |
| [![fachadas](../imagenes/2026-12-22-1319-ciudad-en-prueba/fachadas.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/fachadas.jpg)<br>fachadas, 13:15 | [![mercado](../imagenes/2026-12-22-1319-ciudad-en-prueba/mercado.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/mercado.jpg)<br>mercado, 13:15 | [![avenida](../imagenes/2026-12-22-1319-ciudad-en-prueba/avenida.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/avenida.jpg)<br>avenida, 13:15 |
| [![callejones](../imagenes/2026-12-22-1319-ciudad-en-prueba/callejones.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/callejones.jpg)<br>callejones, 13:15 | [![solaria](../imagenes/2026-12-22-1319-ciudad-en-prueba/solaria.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/solaria.jpg)<br>solaria, 13:16 | [![vila](../imagenes/2026-12-22-1319-ciudad-en-prueba/vila.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/vila.jpg)<br>vila, 13:16 |
| [![instituto](../imagenes/2026-12-22-1319-ciudad-en-prueba/instituto.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/instituto.jpg)<br>instituto, 13:16 | [![imprenta](../imagenes/2026-12-22-1319-ciudad-en-prueba/imprenta.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/imprenta.jpg)<br>imprenta, 13:16 | [![solar](../imagenes/2026-12-22-1319-ciudad-en-prueba/solar.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/solar.jpg)<br>solar, 13:16 |
| [![ministerio](../imagenes/2026-12-22-1319-ciudad-en-prueba/ministerio.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/ministerio.jpg)<br>ministerio, 13:16 | [![montaje](../imagenes/2026-12-22-1319-ciudad-en-prueba/montaje.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/montaje.jpg)<br>montaje, 13:16 | [![fachadas-2](../imagenes/2026-12-22-1319-ciudad-en-prueba/fachadas-2.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/fachadas-2.jpg)<br>fachadas-2, 13:18 |
| [![hitos](../imagenes/2026-12-22-1319-ciudad-en-prueba/hitos.jpg)](../imagenes/2026-12-22-1319-ciudad-en-prueba/hitos.jpg)<br>hitos, 13:18 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Arte](../../arte/INDICE.md)
- [Mundo](../../mundo/INDICE.md)
- [Iteraciones](../iteraciones.md)

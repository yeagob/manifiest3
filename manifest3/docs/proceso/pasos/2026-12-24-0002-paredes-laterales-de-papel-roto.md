---
titulo: Paredes laterales de papel roto
resumen: Las casas doblan la esquina con una pared que acaba en papel roto, y se cierran las rendijas entre fachadas.
estado: hecho
actualizado: 2026-12-24
codigo: []
skills: []
---
# Paredes laterales de papel roto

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

Santiago veía los edificios cortados en algunos momentos de cámara aérea, y rendijas entre ellos. Pidió un poco de pared a los lados, entera o con el papel que gira y acaba roto, y que las casas se juntaran bien.

## Cómo se hizo

Las paredes salen de `src/costados.js` y las juntas de `coser`, en `src/calle.js`. Está explicado en [Edificios](../../arte/ciudad/edificios.md#paredes-laterales).

Las imágenes `antes`, `vuelta1`, `vuelta2` y `vuelta3` son del motor del juego, a 1600×900 y sin gente. Las hizo un guion temporal sobre `qa/webgl/abrir.mjs`, que no se ha guardado. Las `aerea` ponen la cámara de primera persona entre 7 y 14 metros por encima de los ojos, más que en la partida, para forzar el problema. Las `suelo` están a la altura de una persona y las `salto`, en lo más alto del paneo al cambiar de persona. El resto son las láminas de `node qa/escenario.mjs todo`.

## Qué cambió y por qué

Se eligió el papel que gira y se rompe: el borde claro se lee como papel y deja ver el cielo, y un bloque entero lo taparía.

- **Vuelta 1:** paredes puestas y rendijas cosidas. Al ensanchar una casa le cambiaban las ventanas o el toldo, y una pared de otra calle asomaba al fondo de «El desalojo».
- **Vuelta 2:** las casas ensanchadas conservan su dibujo y la pared del fondo ya no asoma. Las medianeras estrechas llevaban una placa de calle encogida.
- **Vuelta 3:** sin esa placa. Es la versión actual.

Las láminas de la ciudad cambian además de rótulos, porque las anteriores se hicieron cuando la ruta tenía nombres de València. No se han rehecho las láminas de personajes con la ciudad detrás.

## Imágenes

<!-- imagenes:inicio -->

61 imágenes, por orden.

| | | |
|---|---|---|
| [![antes-cruce](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-cruce.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-cruce.jpg)<br>antes-cruce, 23:49 | [![antes-calle](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-calle.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-calle.jpg)<br>antes-calle, 23:49 | [![antes-avenida](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-avenida.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-avenida.jpg)<br>antes-avenida, 23:49 |
| [![antes-desalojo](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-desalojo.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-desalojo.jpg)<br>antes-desalojo, 23:49 | [![antes-imprenta](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-imprenta.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-imprenta.jpg)<br>antes-imprenta, 23:49 | [![antes-aerea1](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-aerea1.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-aerea1.jpg)<br>antes-aerea1, 23:49 |
| [![antes-aerea2](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-aerea2.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-aerea2.jpg)<br>antes-aerea2, 23:49 | [![antes-aerea4](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-aerea4.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-aerea4.jpg)<br>antes-aerea4, 23:49 | [![antes-aerea3](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-aerea3.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-aerea3.jpg)<br>antes-aerea3, 23:49 |
| [![antes-suelo1](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-suelo1.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-suelo1.jpg)<br>antes-suelo1, 23:50 | [![antes-suelo2](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-suelo2.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-suelo2.jpg)<br>antes-suelo2, 23:50 | [![antes-suelo3](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-suelo3.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-suelo3.jpg)<br>antes-suelo3, 23:50 |
| [![vuelta1-cruce](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-cruce.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-cruce.jpg)<br>vuelta1-cruce, 23:54 | [![vuelta1-desalojo](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-desalojo.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-desalojo.jpg)<br>vuelta1-desalojo, 23:54 | [![vuelta1-calle](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-calle.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-calle.jpg)<br>vuelta1-calle, 23:54 |
| [![vuelta1-imprenta](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-imprenta.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-imprenta.jpg)<br>vuelta1-imprenta, 23:54 | [![vuelta1-aerea1](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-aerea1.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-aerea1.jpg)<br>vuelta1-aerea1, 23:54 | [![vuelta1-aerea3](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-aerea3.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-aerea3.jpg)<br>vuelta1-aerea3, 23:54 |
| [![vuelta1-aerea4](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-aerea4.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-aerea4.jpg)<br>vuelta1-aerea4, 23:54 | [![vuelta1-suelo1](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-suelo1.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-suelo1.jpg)<br>vuelta1-suelo1, 23:55 | [![vuelta1-suelo3](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-suelo3.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta1-suelo3.jpg)<br>vuelta1-suelo3, 23:55 |
| [![vuelta2-vila](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-vila.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-vila.jpg)<br>vuelta2-vila, 23:56 | [![vuelta2-solar](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-solar.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-solar.jpg)<br>vuelta2-solar, 23:56 | [![vuelta2-solar2](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-solar2.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-solar2.jpg)<br>vuelta2-solar2, 23:56 |
| [![vuelta2-ministerio](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-ministerio.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-ministerio.jpg)<br>vuelta2-ministerio, 23:56 | [![vuelta2-leccion](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-leccion.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-leccion.jpg)<br>vuelta2-leccion, 23:56 | [![vuelta2-compas](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-compas.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-compas.jpg)<br>vuelta2-compas, 23:56 |
| [![vuelta2-mercado](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-mercado.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-mercado.jpg)<br>vuelta2-mercado, 23:56 | [![vuelta2-solaria](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-solaria.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-solaria.jpg)<br>vuelta2-solaria, 23:56 | [![vuelta2-callejones](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-callejones.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-callejones.jpg)<br>vuelta2-callejones, 23:56 |
| [![vuelta2-aereavila](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-aereavila.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-aereavila.jpg)<br>vuelta2-aereavila, 23:56 | [![vuelta2-salto1](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-salto1.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-salto1.jpg)<br>vuelta2-salto1, 23:57 | [![vuelta2-desalojo](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-desalojo.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-desalojo.jpg)<br>vuelta2-desalojo, 23:57 |
| [![vuelta2-salto2](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-salto2.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-salto2.jpg)<br>vuelta2-salto2, 23:57 | [![vuelta2-imprenta](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-imprenta.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta2-imprenta.jpg)<br>vuelta2-imprenta, 23:57 | [![ciudad-mercado](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-mercado.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-mercado.jpg)<br>ciudad-mercado, 00:03 |
| [![ciudad-cruce](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-cruce.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-cruce.jpg)<br>ciudad-cruce, 00:03 | [![ciudad-avenida](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-avenida.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-avenida.jpg)<br>ciudad-avenida, 00:03 | [![ciudad-vila](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-vila.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-vila.jpg)<br>ciudad-vila, 00:03 |
| [![ciudad-imprenta](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-imprenta.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-imprenta.jpg)<br>ciudad-imprenta, 00:03 | [![ciudad-instituto](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-instituto.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-instituto.jpg)<br>ciudad-instituto, 00:03 | [![ciudad-bancos](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-bancos.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-bancos.jpg)<br>ciudad-bancos, 00:04 |
| [![ciudad-comercios](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-comercios.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-comercios.jpg)<br>ciudad-comercios, 00:04 | [![ciudad-disturbio](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-disturbio.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-disturbio.jpg)<br>ciudad-disturbio, 00:04 | [![ciudad-solaria](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-solaria.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-solaria.jpg)<br>ciudad-solaria, 00:04 |
| [![ciudad-callejones](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-callejones.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-callejones.jpg)<br>ciudad-callejones, 00:04 | [![ciudad-solar](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-solar.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-solar.jpg)<br>ciudad-solar, 00:04 | [![ciudad-ministerio](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-ministerio.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/ciudad-ministerio.jpg)<br>ciudad-ministerio, 00:05 |
| [![vuelta3-leccion](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-leccion.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-leccion.jpg)<br>vuelta3-leccion, 00:05 | [![vuelta3-compas](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-compas.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-compas.jpg)<br>vuelta3-compas, 00:05 | [![vuelta3-calle](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-calle.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-calle.jpg)<br>vuelta3-calle, 00:05 |
| [![vuelta3-aerea2](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-aerea2.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-aerea2.jpg)<br>vuelta3-aerea2, 00:05 | [![vuelta3-aerea3](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-aerea3.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-aerea3.jpg)<br>vuelta3-aerea3, 00:05 | [![vuelta3-suelo3](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-suelo3.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-suelo3.jpg)<br>vuelta3-suelo3, 00:06 |
| [![vuelta3-suelo2](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-suelo2.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/vuelta3-suelo2.jpg)<br>vuelta3-suelo2, 00:06 | [![antes-vila](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-vila.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-vila.jpg)<br>antes-vila, 00:06 | [![antes-solar](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-solar.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-solar.jpg)<br>antes-solar, 00:06 |
| [![antes-leccion](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-leccion.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-leccion.jpg)<br>antes-leccion, 00:06 | [![antes-aereavila](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-aereavila.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-aereavila.jpg)<br>antes-aereavila, 00:06 | [![antes-compas](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-compas.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-compas.jpg)<br>antes-compas, 00:06 |
| [![antes-callejones](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-callejones.jpg)](../imagenes/2026-12-24-0002-paredes-laterales-de-papel-roto/antes-callejones.jpg)<br>antes-callejones, 00:06 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

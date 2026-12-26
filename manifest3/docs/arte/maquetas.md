---
titulo: Maquetas de cartón
resumen: Cómo se construyen en 3D los coches, los vehículos de policía y los contenedores, y cómo se mezclan con la gente de papel.
estado: hecho
actualizado: 2026-12-25
codigo: [src/volumen.js, src/maquetas.js, qa/webgl/maquetas.mjs]
skills: [ampliar-maquetas]
---
# Maquetas de cartón

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Arte](INDICE.md)

**Contenido**

- [Cuáles hay](#cuáles-hay)
- [Cómo funciona](#cómo-funciona)
- [Límites medidos](#límites-medidos)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Los vehículos y los contenedores son maquetas de cartón: cajas plegadas con un recorte pegado en cada cara. Se ven con volumen desde la calle, en primera persona y desde el dron. La gente sigue siendo de papel plano, y las dos cosas se tapan bien entre sí.

![La calle con coches, un furgón con las luces encendidas y dos contenedores](../capturas/maquetas/calle.jpg)

## Cuáles hay

Están en `MAQUETAS`, en `src/maquetas.js`: el coche, con seis colores, la patrulla, el furgón, el furgón antidisturbios, el de detenidos con sus puertas, la moto con su agente, la ambulancia, el taxi, la furgoneta de reparto, el camión del altavoz y el contenedor, entero y quemado. Los furgones con caja salen de `furgoneta`.

![La flota nueva desde la calle](../capturas/maquetas/flota-calle.jpg)

Un vehículo que todavía no tiene maqueta se dibuja plano, con su recorte de `VEHICULOS`.

## Cómo funciona

Cada maqueta es una lista de piezas convexas. Una pieza es una silueta de lado con un ancho, como un cortador de galletas. `src/volumen.js` saca de ahí las caras, recorta el dibujo de cada una la primera vez que hace falta y las pinta de lejos a cerca. Las caras de lado reciben menos luz que el techo.

El lado contrario usa el mismo dibujo del revés, con los rótulos escritos del derecho.

| Campo de la maqueta | Qué es |
|---|---|
| `color` y `papel` | El cartón de base y el papel impreso que lleva encima |
| `partes` | Las piezas |
| `arte` | Una función por cara, que pega los recortes. Mide en metros, con el origen abajo y en el centro. `lado` usa las medidas del vehículo entero; cualquier otro nombre, las de su pieza |
| `luces` | Dónde está cada luz: `[x, y, altura]`. Se encienden como dice [Vehículos de la policía](../policia/vehiculos.md#las-luces) |

| Campo de la pieza | Qué es |
|---|---|
| `perfil` | Puntos `[x, altura]`: empieza abajo y detrás, sube, sigue por el techo y baja por delante |
| `ancho` | Metros de ancho, o dos valores: abajo y arriba |
| `centro` | Cuánto se aparta del eje |
| `lado` y `caras` | El dibujo de los lados y el de cada tramo del perfil |
| `abre` | Con `abre:'abierto'`, la pieza solo sale si el vehículo tiene `abierto` |
| `caja` | El hueco que ocupa al decidir qué va delante, si no basta con el del perfil |

El morro mira a la derecha. En la calle, el vehículo gira con `dir`, o con `ang` si lo tiene.

## Límites medidos

Con doce maquetas a la vista, cada fotograma tarda entre 27 y 50 ms en Chrome sin tarjeta gráfica. Falta medirlo en un móvil real.

## Cómo se comprueba

`tests/volumen.test.js` revisa que las piezas sean convexas, que ninguna se pinte encima de la que la tapa desde 48 direcciones y que las luces coincidan. `node qa/webgl/maquetas.mjs <carpeta>` hace las capturas.

## Relacionado

- [Capturas de maquetas](galeria/maquetas.md)
- [Vehículos de la policía](../policia/vehiculos.md)
- [Contenedores y vallas de obra](../mundo/mobiliario.md)
- [Dibujo con WebGL](../tecnica/dibujo-webgl.md)

---
titulo: Cabezas
resumen: Cómo se genera una cabeza distinta para cada persona a partir de piezas de papel, y quién queda fuera.
estado: en-curso
actualizado: 2026-12-23
codigo: [src/cabezas.js, src/vistas.js, src/saltitos.js]
skills: [cabezas]
---
# Cabezas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Arte](../INDICE.md) › [Personajes](INDICE.md)

**Contenido**

- [Por qué no pesa](#por-qué-no-pesa)
- [Los ojos](#los-ojos)
- [El parpadeo](#el-parpadeo)
- [Las bocas](#las-bocas)
- [Qué influye](#qué-influye)
- [Eli](#eli)
- [Quién queda fuera](#quién-queda-fuera)
- [De frente y de espaldas](#de-frente-y-de-espaldas)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Cada cabeza se monta con piezas recortadas: cara, ojos, nariz, boca y pelo, y a veces barba, gafas, sombrero, antifaz o auriculares. El identificador de la persona decide la combinación, así que siempre tiene la misma cabeza, también en otro ordenador.

![Ochenta y cuatro cabezas generadas](../../capturas/personajes/cabezas-4.jpg)

## Por qué no pesa

Solo se guarda una copia de cada pieza, en blanco y gris. La piel, el pelo y los sombreros se tiñen al dibujar. `combinaciones` cuenta 433 millones sin sumar barbas, gafas ni sombreros.

Quien no tiene nombre propio nunca lleva el pelo rubio o canoso en puntas o cresta, porque de lejos parecía una corona.

## Los ojos

Los ojos son lo que más marca la personalidad, y por eso son la familia con más piezas: 126. Las 26 primeras cambian de tamaño, iris y cejas. Las otras 100 salen de veinte miradas dibujadas cinco veces, con otro papel, otro color de iris y, a veces, otra sombra de ojos.

![Los 126 pares de ojos](../../capturas/personajes/ojos-3.jpg)

Hay miradas redondas, de sorpresa, rasgadas, entornadas, caídas, con ojeras, con sueño, risueñas, que guiñan al parpadear, hacia arriba, hacia abajo, de reojo a cada lado, con pestañas, con cejas pobladas, con una ceja levantada, con el ceño fruncido, con lágrimas y con sombra de ojos. Algunas personas tienen un ojo de cada color. Se definen en `MIRADAS`, en `src/cabezas.js`.

Hay 24 colores de iris, en `IRIS`, y 20 papeles, en `PAPELES`: los de siempre, crudos y pálidos, y otros vivos, como de portada de revista.

A tamaño de multitud la mirada se lee sobre todo por la ceja y el párpado. Por eso cada una cambia esas dos cosas, además del iris.

## El parpadeo

Todo el mundo tiene los ojos abiertos y los cierra un instante cada pocos segundos. No hay nadie con los ojos cerrados siempre. El párpado no baja: los ojos cerrados sustituyen a los abiertos de golpe, como manda la regla de [movimiento](../movimiento.md).

![Cuarenta y dos cabezas con los ojos abiertos y, debajo, cerrados](../../capturas/personajes/parpadeo-4.jpg)

[Vídeo de cinco segundos](../../capturas/movimiento/parpadeo.mp4), de cerca y en la calle.

- El identificador de la persona decide cada cuánto parpadea, entre 2,4 y 5,6 segundos. El momento cambia en cada vuelta, y a veces parpadea dos veces seguidas. Lo calcula `parpadea`, en `src/saltitos.js`.
- Cada mirada tiene su forma de cerrarse: las risueñas hacen un arco hacia arriba y las del guiño cierran un solo ojo.
- El bloque tapado y los antifaces también parpadean. Los agentes con casco no, porque la visera les tapa los ojos. Los gigantes son de cartón y tampoco.
- También se parpadea en la vista de 360 grados. Retratos, fichas y fotos salen siempre con los ojos abiertos.
- Con la opción de menos movimiento se sigue parpadeando.

No añade piezas por persona, porque una sustituye a otra. Bastan 32 pares cerrados en papel blanco, que se tiñen con el color del papel de cada cual.

## Las bocas

Hay 48 bocas: seis formas y 24 colores de labios, en `LABIOS`. Cada color tiene también su boca de grito, para que nadie cambie de labios al gritar. El papel de debajo se elige para que el color destaque.

![Las 48 bocas y los 24 gritos](../../capturas/personajes/bocas-3.jpg)

## Qué influye

La edad, el género y el tipo cambian las probabilidades: canas desde los 60 años, colores de fantasía por debajo de los 34 y cascos en el sindicato. Ojos y boca van sobre trozos de papel de otro color, como pegados de otra revista.

## Eli

Eli es la protagonista y no depende del azar: sus piezas están elegidas a mano en `PROPIAS`, en `src/cabezas.js`. La cara `.fina`, casi sin trama, y el peinado `suelta`, largo y ondulado, son solo suyos y no entran en el generador.

![Eli de frente, en primera persona](../../capturas/personajes/eli.jpg)

El papel de los ojos tiene que distinguirse de la piel. Si es del mismo color y más claro, parece la cara, y la mandíbula parece una barba.

## Quién queda fuera

El bloque tapado y los agentes con casco llevan una cabeza única a propósito.

## De frente y de espaldas

La foto 360 necesita la misma persona vista por delante y por detrás. Se conservan ojos, boca, piel, colores, peinado y sombrero, y se cambian la cara, la nariz, el pelo y el gorro por los de `src/vistas.js`.

![Las mismas cabezas de frente y de espaldas](../../capturas/personajes/cabezas-vistas-5.jpg)

## Relacionado

- [Tipos de personaje](tipos.md)
- [Piezas y atlas](piezas.md)

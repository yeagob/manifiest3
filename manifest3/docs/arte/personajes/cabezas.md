---
titulo: Cabezas
resumen: Cómo se genera una cabeza distinta para cada persona a partir de piezas de papel, y quién queda fuera.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/cabezas.js, src/vistas.js]
skills: [cabezas]
---
# Cabezas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Arte](../INDICE.md) › [Personajes](INDICE.md)

**Contenido**

- [Por qué no pesa](#por-qué-no-pesa)
- [Los ojos](#los-ojos)
- [Qué influye](#qué-influye)
- [Quién queda fuera](#quién-queda-fuera)
- [De frente y de espaldas](#de-frente-y-de-espaldas)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Cada cabeza se monta con piezas recortadas: cara, ojos, nariz, boca y pelo, y a veces barba, gafas, sombrero, antifaz o auriculares. El identificador de la persona decide la combinación, así que siempre tiene la misma cabeza, también en otro ordenador.

![Ochenta y cuatro cabezas generadas](../../capturas/personajes/cabezas-2.jpg)

## Por qué no pesa

Solo se guarda una copia de cada pieza, en blanco y gris. La piel, el pelo y los sombreros se tiñen al dibujar. `combinaciones` cuenta 56 millones sin sumar barbas, gafas ni sombreros.

## Los ojos

Los ojos son lo que más marca la personalidad, y por eso son la familia con más piezas: 66. Las 26 primeras cambian de tamaño, iris y cejas. Las otras 40 salen de veinte miradas dibujadas dos veces, con otro papel y otro color de iris.

![Los 66 pares de ojos](../../capturas/personajes/ojos-2.jpg)

Hay miradas redondas, de sorpresa, rasgadas, entornadas, caídas, con ojeras, dormidas, riendo, con guiño, hacia arriba, hacia abajo, de reojo a cada lado, con pestañas, con cejas pobladas, con una ceja levantada, con el ceño fruncido, con lágrimas y con sombra de ojos. Algunas personas tienen un ojo de cada color. Se definen en `MIRADAS`, en `src/cabezas.js`.

A tamaño de multitud la mirada se lee sobre todo por la ceja y el párpado. Por eso cada una cambia esas dos cosas, además del iris.

## Qué influye

La edad, el género y el tipo cambian las probabilidades: canas desde los 60 años, colores de fantasía por debajo de los 34, cascos en el sindicato y coronas de papel en las familias. Ojos y boca van sobre trozos de papel de otro color, como pegados de otra revista.

## Quién queda fuera

El bloque tapado y los agentes con casco llevan una cabeza única a propósito.

## De frente y de espaldas

La foto 360 necesita la misma persona vista por delante y por detrás. Se conservan ojos, boca, piel, colores, peinado y sombrero, y se cambian la cara, la nariz, el pelo y el gorro por los de `src/vistas.js`.

![Las mismas cabezas de frente y de espaldas](../../capturas/personajes/cabezas-vistas-2.jpg)

## Relacionado

- [Tipos de personaje](tipos.md)
- [Piezas y atlas](piezas.md)

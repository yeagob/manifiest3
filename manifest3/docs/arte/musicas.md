---
titulo: Músicas
resumen: Las tres músicas del juego, cómo se pidieron a Gemini, cuánto pesan y qué condiciones de uso tienen.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/musicas.js, qa/musica.mjs]
skills: [ampliar-sonido]
---
# Músicas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Arte](INDICE.md)

**Contenido**

- [Cuáles son](#cuáles-son)
- [Archivos](#archivos)
- [Condiciones de uso](#condiciones-de-uso)
- [Sin comprobar](#sin-comprobar)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Hay tres músicas, generadas con el modelo Lyria 4 de Gemini. En la calle no hay música de fondo: solo suena si alguien la pone o si la gente canta.

## Cuáles son

| Música | Cuándo suena | Qué se pidió |
|---|---|---|
| `portada` | Portada, menús, editor y cierre de la misión | Banda pequeña con acordeón, clarinete y contrabajo, sobre el ritmo de una imprenta. Melancólica y terca. Se repite |
| `baile` | Mientras alguien tiene música puesta, desde donde está y con sonido de altavoz | Rumba catalana con cumbia. Se repite |
| `vila` | Al cantar ante la Casa de la Vila, al final del tutorial | Una mujer empieza sola, se suma el resto y acaban en una nota larga. Sin palabras, con palmas y tambor. Termina |

El primer pedido de `vila` lo bloqueó el filtro de derechos de autor de Gemini. Se escribió de nuevo con una melodía descrita paso a paso.

## Archivos

Los originales, a 192 kbps, están en `musica`, junto a `pedidos.json`, que guarda el texto exacto de cada pedido y por dónde se corta. `qa/musica.mjs` los recorta, los iguala y los deja en `src/musicas.js`, en MP3 mono de 40 kbps. Pesan 588 KB entre las tres, y van dentro de `Jugar.html` para que siga funcionando sin conexión.

`vila` se acortó de 45 a 25 segundos, a petición de la parte del juego, saltando del momento en que se suman las voces al final. `DURACION` da a la simulación los segundos de cada una.

## Condiciones de uso

Consultadas el 22 de diciembre de 2026:

- Lyria 4 [cuesta 0,10 dólares por petición](https://ai.google.dev/gemini-api/docs/pricing) y no tiene nivel gratuito. Se hicieron tres peticiones cobrables y una bloqueada, que no se cobra.
- Google [no reclama la propiedad](https://ai.google.dev/gemini-api/terms) de lo generado, avisa de que puede generar algo parecido para otras personas y hace responsable del uso a quien lo publica.
- La [guía de música](https://ai.google.dev/gemini-api/docs/music-generation) pide decir que está hecho con IA y conservar los datos de procedencia. Los créditos lo dicen. Al aligerar los archivos esos datos se pierden, así que se conservan en los originales.

## Sin comprobar

Los cortes y las repeticiones se eligieron midiendo el ritmo y el parecido entre los dos lados. Falta que Santiago diga si se notan y si las músicas le gustan.

## Relacionado

- [Sonido](sonido.md)
- [Misiones](../historia/misiones/INDICE.md)

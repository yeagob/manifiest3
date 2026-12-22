---
titulo: Músicas
resumen: Las dos músicas del juego, cómo se pidieron a Gemini, cuánto pesan y qué condiciones de uso tienen.
estado: en-curso
actualizado: 2026-12-23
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

Hay dos músicas, generadas con el modelo Lyria 4 de Gemini. En la calle no hay música de fondo: solo suena si alguien la pone. Los cánticos no son música: los sintetiza el juego, como explica [Sonido](sonido.md).

## Cuáles son

| Música | Cuándo suena | Qué se pidió |
|---|---|---|
| `portada` | Portada, menús, editor y cierre de la misión | Banda pequeña con acordeón, clarinete y contrabajo, sobre el ritmo de una imprenta. Melancólica y terca. Se repite |
| `baile` | Mientras alguien tiene música puesta, desde donde está y con sonido de altavoz | Rumba catalana con cumbia. Se repite |

## Archivos

Los originales, a 192 kbps, están en `musica`, junto a `pedidos.json`, que guarda el texto exacto de cada pedido y por dónde se corta. `qa/musica.mjs` los recorta, los iguala y los deja en `src/musicas.js`, en MP3 mono de 40 kbps. Pesan 464 KB entre las dos, y van dentro de `Jugar.html` para que siga funcionando sin conexión.

## Condiciones de uso

Consultadas el 22 de diciembre de 2026:

- Lyria 4 [cuesta 0,10 dólares por petición](https://ai.google.dev/gemini-api/docs/pricing) y no tiene nivel gratuito. Las dos músicas costaron una petición cada una.
- Google [no reclama la propiedad](https://ai.google.dev/gemini-api/terms) de lo generado, avisa de que puede generar algo parecido para otras personas y hace responsable del uso a quien lo publica.
- La [guía de música](https://ai.google.dev/gemini-api/docs/music-generation) pide decir que está hecho con IA y conservar los datos de procedencia. Los créditos lo dicen. Al aligerar los archivos esos datos se pierden, así que se conservan en los originales.

## Sin comprobar

Los cortes y las repeticiones se eligieron midiendo el ritmo y el parecido entre los dos lados. Falta que Santiago diga si se notan y si las músicas le gustan.

## Relacionado

- [Sonido](sonido.md)
- [Misiones](../historia/misiones/INDICE.md)

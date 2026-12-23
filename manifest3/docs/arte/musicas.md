---
titulo: Músicas
resumen: La música de la portada y las canciones del radiocasete, cómo se pidieron a Gemini, cuánto pesan y qué condiciones de uso tienen.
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
  - [El radiocasete](#el-radiocasete)
- [Archivos](#archivos)
- [Condiciones de uso](#condiciones-de-uso)
- [Sin comprobar](#sin-comprobar)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Hay una música de portada y cinco canciones, generadas con el modelo Lyria 4 de Gemini. En la calle no hay música de fondo: la banda sonora de la mani es la que pone la gente con su radiocasete. Los cánticos no son música: los sintetiza el juego, como explica [Sonido](sonido.md).

## Cuáles son

| Música | Cuándo suena | Qué se pidió |
|---|---|---|
| `portada` | Portada, menús, editor y cierre de la misión | Banda pequeña con acordeón, clarinete y contrabajo, sobre el ritmo de una imprenta. Melancólica y terca. Se repite |

### El radiocasete

Suenan mientras alguien tiene música puesta, desde donde está y con sonido de altavoz pequeño. Se baila igual con cualquiera.

| Canción | Título | Cómo es |
|---|---|---|
| `baile` | | Rumba catalana con cumbia, sin voz. Es un bucle y suena dos vueltas |
| `tinta` | Tinta en las manos | Cumbia. Canta una vecina y le contesta un grupo. Habla de la imprenta |
| `pijama` | En pijama a la calle | Ska rápido y de broma, con vientos y estribillo a gritos |
| `verbena` | Verbena | Funk de banda de calle, sin letra |
| `despacio` | Despacio y juntas | Reggae tranquilo a dos voces. Habla de no dejar a nadie atrás |

La cinta empieza por una canción al azar. Al acabar una empieza la siguiente, y cada vez que se quita la música y se vuelve a poner también se pasa a la siguiente. El orden está en `cintas`, en `TEMAS`, de `src/catalogo-sonido.js`. Solo afecta a lo que se oye: la simulación no sabe qué canción suena.

Las letras son propias y están en `musica/pedidos.json`. Que las canciones lleven voz no cambia lo decidido para los cánticos, que siguen siendo sintetizados.

## Archivos

Los originales, a 192 kbps, están en `musica`, junto a `pedidos.json`, que guarda el texto exacto de cada pedido y por dónde se corta. `qa/musica.mjs` los recorta, los iguala y los deja en `src/musicas.js`, en MP3 mono: a 40 kbps la portada y la rumba, y a 24 kbps las otras cuatro, porque el altavoz del radiocasete ya quita los agudos. Pesan 1,24 MB entre todas, y van dentro de `Jugar.html` para que siga funcionando sin conexión.

## Condiciones de uso

Consultadas el 23 de diciembre de 2026:

- Lyria 4 [cuesta 0,10 dólares por petición](https://ai.google.dev/gemini-api/docs/pricing) y no tiene nivel gratuito. Cada música costó una petición, y la primera letra del ska la rechazó el filtro de derechos, sin coste.
- Google [no reclama la propiedad](https://ai.google.dev/gemini-api/terms) de lo generado, avisa de que puede generar algo parecido para otras personas y hace responsable del uso a quien lo publica.
- La [guía de música](https://ai.google.dev/gemini-api/docs/music-generation) pide decir que está hecho con IA y conservar los datos de procedencia. Los créditos lo dicen. Al aligerar los archivos esos datos se pierden, así que se conservan en los originales.

## Sin comprobar

Los cortes y las repeticiones se eligieron midiendo el ritmo y el parecido entre los dos lados. Las letras se comprobaron transcribiendo las canciones con Gemini: se entienden enteras. «Tinta en las manos» tiene acento latinoamericano, aunque se pidió de España. Falta que Santiago diga si las canciones le gustan.

## Relacionado

- [Sonido](sonido.md)
- [Misiones](../historia/misiones/INDICE.md)

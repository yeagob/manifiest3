---
titulo: Movimiento a saltitos
resumen: Cómo se mueven los personajes: recortes que van a saltos, con poses que cambian de golpe y una cadencia propia.
estado: hecho
actualizado: 2026-12-22
codigo: [src/saltitos.js]
skills: [animar]
---
# Movimiento a saltitos

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Arte](INDICE.md)

**Contenido**

- [Cómo se mueve cada cosa](#cómo-se-mueve-cada-cosa)
- [Cadencia propia](#cadencia-propia)
- [Cómo funciona](#cómo-funciona)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Los personajes son muñecos recortados y se mueven como tales: a saltitos, torpes y bruscos, al estilo de South Park. No hay interpolaciones. Una postura sustituye a otra de golpe. Lo pidió Santiago y vale para toda animación futura.

## Cómo se mueve cada cosa

| Qué | Cómo |
|---|---|
| Andar | La persona está quieta, da un saltito al sitio siguiente con las piernas abiertas y cae con ellas juntas. Cada salto se inclina hacia un lado distinto |
| Correr | Lo mismo, con saltos más largos, más altos y más seguidos |
| Cantar, bailar, tocar | Dos o tres posturas que se turnan, y un bote en el sitio |
| Parpadear | Los ojos cerrados sustituyen a los abiertos un instante. [Cómo se hace](personajes/cabezas.md#el-parpadeo) |
| Cambiar de expresión | Una cara sustituye a otra, cada persona a su ritmo. [Cómo se hace](personajes/cabezas.md#las-expresiones) |
| Estar quieto | Casi nada. La postura cambia muy de vez en cuando |
| Vehículos y coches | Avanzan a tirones y cabecean |
| Pancarta de cabeza | Cada extremo salta con la persona que lo sujeta, y la tela va detrás |
| Banderas, fuego y luces | Cambian de forma unas pocas veces por segundo |

La cámara, los mandos y los avisos se mueven con suavidad: no son recortes.

[Vídeo de tres segundos](../capturas/movimiento/saltitos.mp4) con gente que anda, corre y canta.

## Cadencia propia

El identificador de cada persona decide el largo de su zancada, cuánto dura el salto, cuánto sube, cuánto se inclina y a qué ritmo cambia de postura. Es siempre el mismo para la misma persona, y dos personas cercanas no van a la vez. Las criaturas dan pasos más cortos.

## Cómo funciona

`src/saltitos.js` guarda dónde se ve cada persona. La simulación la mueve de forma continua, y el dibujo la deja donde está hasta que se ha alejado una zancada. Entonces la pone de golpe en su sitio real. Por eso nadie se ve a más de una zancada de donde está, ni cambian las reglas del juego ni lo que se comparte entre jugadores.

`RITMO` dice cuántas veces por segundo cambia cada postura y `BOTAN`, cuáles botan.

Con la opción de menos movimiento se mantienen los pasos, pero sin botes y casi sin balanceo.

## Relacionado

- [Dibujo en WebGL](../tecnica/dibujo-webgl.md): quién llama a los saltitos al pintar.
- [Piezas de los personajes](personajes/piezas.md): las posturas.
- [Decisiones de Santiago](../vision/decisiones.md)

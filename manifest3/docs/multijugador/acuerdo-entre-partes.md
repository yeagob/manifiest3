---
titulo: Acuerdo entre partes
resumen: Qué debe respetar cada parte del juego para que varias personas compartan la misma mani.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/huellas.js]
skills: [ampliar-multijugador]
---
# Acuerdo entre partes

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Multijugador](INDICE.md)

**Contenido**

- [Reglas para todas las partes](#reglas-para-todas-las-partes)
- [Lo que necesita de cada parte](#lo-que-necesita-de-cada-parte)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Cada persona juega sola en su dispositivo y comparte solo el resultado, a través de una base de datos. La simulación sigue teniendo una persona al mando. Esta página dice qué tiene que respetar cada parte del juego para que eso funcione.

## Reglas para todas las partes

1. **`s` es solo datos.** Sobrevive a convertirse en texto y volver: sin funciones, `Map`, `Set` ni imágenes.
2. **Se cambia solo con `ordenar`.**
3. **Los identificadores son iguales en todos los dispositivos.** `who(id)` da la misma persona en cualquiera, así que se comparte solo el `id`.
4. **Se comparte el resultado, no la repetición.** Dos navegadores pueden no calcular exactamente lo mismo.
5. **Un equipo sin jugador se maneja solo.**
6. **Lo que venga de otra persona se comprueba y se escapa** antes de usarlo o pintarlo.

## Lo que necesita de cada parte

| Parte | Qué usa el multijugador |
|---|---|
| Simulación | `s.marks`, `s.walls`, `s.objects`, `s.locales`, `s.route`, `s.blocks`, `s.deeds`, `s.stats`, los medidores y `s.ended`. Si cambia su forma, hay que revisar `src/huellas.js` |
| Editor | `validar(doc)` y `empezar(doc, equipo, carry, semilla)`, sin DOM |
| Pantalla | Una entrada en el menú y seguir el final de la partida hacia la convocatoria |
| Arte | `retrato` de una persona a partir de su `id` |

## Relacionado

- [Diseño del multijugador](diseno.md)
- [API del multijugador](../tecnica/api-del-multijugador.md)
- [Reparto de módulos](../tecnica/reparto-de-modulos.md)

---
titulo: Iconos de estado
resumen: Los iconos pequeños que dicen qué está haciendo una persona en ese momento y cómo se añade uno.
estado: hecho
actualizado: 2026-12-22
codigo: [src/estados.js]
skills: [mobile-friendly]
---
# Iconos de estado

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Cómo se eligen](#cómo-se-eligen)
- [Añadir un estado](#añadir-un-estado)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Al seleccionar a alguien, unos iconos pequeños dicen qué está haciendo: cantar, levantar la pancarta, bailar, pintar, dudar. Salen junto al nombre, sobre su cabeza y en el panel de abajo, y, para quien se maneja, en la tarjeta de abajo.

## Cómo se eligen

- Hay tres como mucho, del más importante al menos. El texto que los acompaña es el del primero.
- Los rojos avisan de que algo va mal o puede traer problemas: en el suelo, detención, duda, en directo, fuego y escaparates.
- «En pie» y «En plena acción» solo salen si no hay nada mejor que decir.
- La gente de la acera no lleva iconos.

La partida no guarda los estados. Se deducen en cada momento de la postura, la acción en marcha y lo que lleva la persona, así que nunca se quedan atrasados.

## Añadir un estado

Es una línea en la lista `ESTADOS` de `src/estados.js`. El orden de la lista es la prioridad.

| Campo | Contiene |
|---|---|
| `id` | Nombre corto y único |
| `name` | Lo que se lee, en presente: «Bailando», «Agita su bandera» |
| `si` | La condición. `en('dance')` mira la postura, `hace('mural')` la acción, `monta('teatro')` el espectáculo, o una función `(s, p, postura)` |
| `dibujo` | Trazos de SVG en un cuadro de 20 por 20, sin relleno, con líneas de 2 |
| `tono` | `mal` para fondo rojo. Si falta, es negro |

El dibujo tiene que entenderse a 15 píxeles: una sola idea y pocos trazos. Al crear una acción nueva en `src/acciones.js` hay que decidir si uno de estos estados ya la cuenta o si necesita el suyo.

## Relacionado

- [Ficha de una persona](ficha.md)
- [Pantalla de juego](pantalla.md)

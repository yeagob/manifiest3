---
titulo: Elegir la ruta
resumen: Cómo se elige por dónde sigue la mani en un cruce: se pulsa la propia ruta en el mapa, se lee qué tiene de especial y se confirma.
estado: hecho
actualizado: 2026-12-24
codigo: [src/cruce.js, qa/cruce.mjs]
skills: [mobile-friendly, ampliar-rutas]
---
# Elegir la ruta

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Qué se ve](#qué-se-ve)
- [Cómo se maneja](#cómo-se-maneja)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Cuando la mani llega a un cruce, se abre un plano con las rutas posibles y se pulsa la que se quiere. No hay un botón por ruta: el selector es la propia línea.

## Qué se ve

El plano enseña solo el tramo que se decide. El rombo rojo es la cabeza y la línea roja, lo recorrido. La ruta acordada va en negro y las alternativas, en azul discontinuo. Cada una lleva un letrero con su nombre, que también se puede pulsar.

Debajo, o al lado en un móvil horizontal, se explica la ruta marcada: si es la acordada, qué tiene de especial y su objetivo. Ahí está «Ir por aquí», que es lo único que confirma. Al abrirse no hay ninguna marcada.

Si la mani no pasa por calles reales, el plano es un esquema con las mismas líneas y letreros.

## Cómo se maneja

| Con | Marcar | Confirmar |
|---|---|---|
| Ratón | Pasar por encima. Un clic la deja fija aunque se pase por otra | «Ir por aquí» |
| Dedo | Tocar la línea o el letrero | «Ir por aquí» |
| Teclado | Los números, o tabulador e Intro | Intro |

No hace falta acertar en la línea: vale la más cercana a menos de 26 píxeles con ratón y de 40 con el dedo. Al ir con el ratón hacia el botón se puede cruzar otra ruta sin que cambie la marcada, porque hay que quedarse un momento en ella.

## Cómo se comprueba

`node qa/cruce.mjs <pc, vert, hor o mini> <carpeta>`, desde `manifest3` y con `prueba.html` compilado, elige cada ruta por su línea y por su letrero. `tests/cruce.test.js` mira que los letreros quepan y no se pisen, también en el esquema.

## Relacionado

- [Rutas](../mundo/rutas.md)
- [Mapa de la mani](mapa.md)
- [Capturas de interfaz](../arte/galeria/interfaz.md#elegir-la-ruta)

---
titulo: Localización
resumen: Cómo salen todos los textos del juego en castellano e inglés, dónde está cada traducción y qué impide que falte una.
estado: hecho
actualizado: 2026-12-24
codigo: [src/idioma.js, src/en.js, src/en, qa/textos.mjs, qa/sin-traducir.json, tests/idiomas.test.js]
skills: [localizacion]
---
# Localización

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Técnica](INDICE.md)

**Contenido**

- [Qué se ve](#qué-se-ve)
- [Cómo funciona](#cómo-funciona)
  - [Lo que llega del servidor](#lo-que-llega-del-servidor)
  - [Por qué la clave es el texto castellano](#por-qué-la-clave-es-el-texto-castellano)
  - [Por qué se vuelve a cargar](#por-qué-se-vuelve-a-cargar)
  - [Partidas guardadas](#partidas-guardadas)
- [Palabras del juego en inglés](#palabras-del-juego-en-inglés)
- [Lo que no se traduce](#lo-que-no-se-traduce)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El juego está en castellano y en inglés. El idioma se elige en Opciones, y una prueba impide que un texto nuevo se quede sin traducir.

## Qué se ve

En Opciones, desde la portada o desde la pausa, hay un selector «Idioma / Language». Al cambiarlo, el juego se vuelve a cargar en el otro idioma y sigue donde estaba, con la partida en marcha. La elección se guarda en el navegador y queda en la dirección, con `?lang=es` o `?lang=en`.

El idioma con el que se abre sale de aquí, por este orden:

1. El enlace: `?lang=en`, o la dirección `/en`.
2. Lo elegido antes en Opciones.
3. El primer idioma del navegador que esté en el juego. Si no hay ninguno, castellano para quien lo tiene en catalán, gallego o euskera, e inglés para los demás. Suposición: Santiago solo pidió el idioma del navegador.

Abrir un enlace con idioma no cambia lo elegido en Opciones.

## Cómo funciona

El texto castellano se escribe donde se usa, dentro de `tr`, y es la clave de su traducción. `tr('Guardar partida')` devuelve esa misma frase en castellano, y en inglés, lo que diga el catálogo.

| Pieza | Qué hace |
|---|---|
| `src/idioma.js` | Los idiomas que hay, el que está elegido y `tr` |
| `src/en/` | Las traducciones al inglés: un archivo por cada uno de `src`, con su mismo nombre. `index.js` es el de la página |
| `src/en.js` | Une los anteriores |
| `servidor/cabecera.mjs` | Los textos que leen buscadores y redes, en cada idioma. No pasan por `tr`: los explica [Buscadores y miniaturas](buscadores-y-miniaturas.md) |
| `qa/textos.mjs` | Lee el código y dice qué texto no pasa por `tr`, cuál no tiene traducción y cuál sobra |
| `qa/sin-traducir.json` | Los literales que parecen un texto y no lo son, como un tipo de letra. La lista `pendientes` está vacía: no queda ningún archivo por pasar |
| `tests/idiomas.test.js` | Hace fallar `npm test` si falta algo de lo anterior |

`tr` admite tres cosas: una frase, una frase con huecos entre llaves y una tabla entera de datos. En una tabla cambia solo los valores que parecen texto y están en el catálogo, y no toca claves ni identificadores.

### Lo que llega del servidor

El servidor de «Jugar en compañía» contesta siempre en castellano, porque atiende a la vez a gente con idiomas distintos. `src/compania.js` pasa por `tr` cada respuesta: los avisos, el titular de la jornada y los nombres de las manis del juego. Los objetivos llegan como datos y la frase la escribe `src/sala.js`. Los textos de `servidor/ordenes.mjs` y `servidor/atender.mjs` se traducen en `src/en/servidor-ordenes.js` y `src/en/servidor-atender.js`, y la prueba también los vigila.

### Por qué la clave es el texto castellano

Quien lee o corrige un diálogo ve la frase en su sitio, no un código. Si la corrige, la prueba avisa de que la traducción hay que revisarla. Y un texto sin traducir se vería en castellano, nunca como un código.

### Por qué se vuelve a cargar

Muchos textos se preparan al arrancar, también los que se pintan en las pancartas y las fachadas. Cargar de nuevo garantiza que cambian todos.

### Partidas guardadas

Cada partida apunta el idioma en el que se guardó. Al abrirla en otro, `trasladar` cambia los textos que llevaba dentro, como la última consigna. Lo que escribe quien juega, como el nombre de una mani creada en el editor, se queda como lo escribió.

## Palabras del juego en inglés

| Castellano | Inglés |
|---|---|
| Mani | March |
| Bloque | Bloc |
| Cabeza, cuerpo y cola | Head, body and tail |
| Consigna, cántico | Chant |
| Pancarta | Banner |
| Cartel | Placard, si se lleva en la mano; poster, si se pega |
| Cacerolada | Pot-banging |
| Imprenta | Print shop |
| Plaza de la Vila, Casa de la Vila | Town Hall Square, Town Hall |
| DNI | ID card |
| Manejar a alguien | Play as someone |
| Acera | Pavement |
| Contenedor | Skip |
| La imprenta no se cierra | The press stays open |
| La sala | The back room |
| Taller de la memoria | Memory workshop |
| Peto | Steward's bib |
| Batucada | Drum band |
| Camión | Lorry |
| Solar | Empty lot |
| Pleno | Council meeting |
| Cordón | Cordon |
| Convocar una mani | Call a march |
| Convocatoria | Shared march |
| Jornada | Day |
| Desvío | Detour |
| La Voz del Barrio | The Neighbourhood Voice |
| Banco Ladrillo, Solaria Pisos | Brick Bank, Solaria Homes |
| Cuatro gatos | Hardly a soul |

Los nombres de personas, de barrios y de calles no cambian. Tampoco Corrillo, La Mecha ni la librería Punto y Seguido.

## Lo que no se traduce

- Lo que escribe quien juega: nombres de manis, cánticos, apodos y lemas.
- Las descripciones de `src/sitios.js`, que el juego usa para pintar las calles y no enseña.
- La biblia de arte y las láminas, que son material de trabajo.

## Relacionado

- [Arquitectura](arquitectura.md)
- [Pantalla de juego](../interfaz/pantalla.md)
- [Decisiones técnicas](../vision/decisiones-tecnicas.md)

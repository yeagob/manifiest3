---
name: localizacion
description: Cómo se escribe en Manifiest cualquier texto que se ve o se oye para que salga en todos los idiomas del juego, y cómo se añade un idioma. Úsala SIEMPRE que se escriba, cambie o quite un texto (menús, botones, avisos, introducciones, diálogos, asambleas, misiones, objetos, titulares, redes, consignas, carteles, textos de ayuda o de accesibilidad), al crear un archivo de src con textos y al fallar tests/idiomas.test.js.
---

# Textos en todos los idiomas

Ningún texto se da por terminado hasta que está en castellano y en todos los demás idiomas del juego. Qué es cada pieza y por qué funciona así está en `manifest3/docs/tecnica/localizacion.md`.

## Escribir un texto

1. Escríbelo en castellano donde se usa, dentro de `tr`, importado de `./idioma.js`:

   ```
   boton('save',tr('Guardar partida'))
   tr('{n} personas te han oído.',{n})
   ```

2. Añade su traducción en `src/en/<mismo nombre de archivo>.js`, con el texto castellano exacto como clave:

   ```
   'Guardar partida':'Save game',
   '{n} personas te han oído.':'{n} people heard you.',
   ```

   Si el archivo es nuevo, créalo con `export const EN={…};` y añádelo a `src/en.js`.
   Los textos de `servidor/ordenes.mjs` y `servidor/atender.mjs` van igual, con su traducción en `src/en/servidor-ordenes.js` y `src/en/servidor-atender.js`.
3. Desde `manifest3`, ejecuta `node qa/textos.mjs <archivo>.js`. Dice qué falta, qué sobra y qué ha quedado sin `tr`.

Al cambiar un texto castellano cambia también su clave, y se revisa la traducción.

## Reglas

- **Frases enteras.** Nunca se montan con trozos sumados: `tr('Faltan ')+n+tr(' metros')` no se puede traducir. Lo que cambia va en un hueco con nombre.
- **Una frase por caso.** Si cambia el número o el género, se escriben las dos frases y se elige entre ellas: `n===1?tr('Una persona se une.'):tr('{n} personas se unen.',{n})`.
- **El primer argumento de `tr` es un texto escrito ahí mismo**, no una variable ni una suma.
- **El HTML queda fuera** de `tr`, salvo que parta una frase por la mitad.
- **Los datos se envuelven enteros.** En una tabla de diálogos, misiones u objetos basta con `tr({…})` alrededor. Traduce los valores que son texto y deja las claves, los identificadores y las funciones.
- **Una palabra suelta en minúscula** dentro de unos datos no se traduce sola, porque podría ser un identificador. Envuélvela en su propio `tr('palabra')`.
- **No se compara ni se guarda por el texto.** Para saber qué es algo se usa su identificador.
- **Fechas y cifras** con formato se piden con `region()`, nunca con `'es-ES'`.
- **En `src/index.html`**, el texto va en un elemento con `data-tr`. `aria-label` y `title` se traducen solos.
- **Los nombres** de personas y de calles reales no se traducen.
- **También cuentan** los textos pintados en el lienzo, las pancartas, los `aria-label` y lo que canta la gente.

## Traducir

- Inglés británico, natural y dicho en voz alta. No se calca la frase: se conserva lo que quiere decir, el humor y el carácter de quien habla.
- Las comillas son “ ”. Los puntos suspensivos y las mayúsculas de las pancartas se conservan.
- Un botón o un cartel no puede ser mucho más largo que en castellano.
- Las palabras propias del juego, siempre igual, según la tabla de `manifest3/docs/tecnica/localizacion.md`.

## Antes de terminar

- [ ] `node qa/textos.mjs` dice «Todo localizado».
- [ ] `node --test tests/idiomas.test.js` pasa.
- [ ] Has mirado la pantalla en inglés y todo cabe, también en móvil vertical.

Si el buscador señala algo que no es un texto, como el nombre de un tipo de letra, se apunta en `normales` de `manifest3/qa/sin-traducir.json`. Esa lista no es para dejar textos sin traducir. La lista `pendientes` está vacía y así se queda: no se añade ningún archivo.

## Añadir un idioma

1. Añádelo a `IDIOMAS` en `src/idioma.js`, con su nombre en ese idioma y su región, y su catálogo a `CATALOGOS`.
2. Crea la carpeta `src/<código>` con un archivo por cada uno de `src/en`, que exporta el código en mayúsculas, y `src/<código>.js` a semejanza de `src/en.js`.
3. Las pruebas exigen que esté completo. El selector de las opciones lo enseña solo.
4. Añade sus textos a `PRESENTACION`, en `servidor/cabecera.mjs`, y su redirección a `vercel.json`. Rehaz las miniaturas con `node qa/miniatura.mjs <compilación>`.
5. Actualiza `manifest3/docs/tecnica/localizacion.md`.

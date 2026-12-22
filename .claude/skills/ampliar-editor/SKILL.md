---
name: ampliar-editor
description: Cómo ampliar el editor de manifestaciones y campañas de Manifiest con un tipo de objetivo, una acción pedible, un campo, un lugar, un objeto de calle o una pestaña. Úsala al tocar src/objetivos.js, src/formato.js, src/biblioteca.js, src/editor.js o src/editor.css, y al crear una acción, un tipo de bloque o un lugar que se deba poder usar en manis creadas.
---

# Ampliar el editor

Lee antes `manifest3/docs/editor/formato.md` y, para objetivos, `manifest3/docs/editor/objetivos.md`.

## Una acción que se pueda pedir

1. La acción tiene que llamar a `deed(s, '<id>')` y estar en `DEEDS`.
2. Añádela a `HACER`, en `src/objetivos.js`: `text`, en imperativo; `puede`, si solo la hace quien lleva un objeto o tiene un papel; y `pide`, si necesita algo en la mani.
3. Si `pide` es nuevo, añade su comprobación en `revisar`, en `src/formato.js`.

## Un tipo de objetivo

1. Añádelo a `TIPOS`: `name`, `about`, `campos` y `crea(o, antes)`.
2. `crea` devuelve el objetivo con `id`, `text`, `done`, `prog` y, si provoca algo al empezar, `enter`. `done` tiene que poder cumplirse siempre que `revisar` no avise.
3. Cada campo es un número con `min`, `max` y `def`, o una lista en `opciones`. El editor lo dibuja y `sanear` lo limita sin tocar nada más.

## Un campo de la mani

1. Decide si es de `nivel`, de `ruta` o de `equipos`. Si la simulación ya lo lee con otro nombre, usa ese.
2. Añádelo a `sanear` con `num`, `txt` o una lista cerrada. Lo que no pasa por ahí se pierde al guardar.
3. Si depende del largo de la ruta, recalcúlalo en `ajustar`.
4. Dibuja su control en el panel que le toque de `src/editor.js`. `data-c` con la ruta del campo lo guarda solo; si hace falta más, usa `@nombre` y una función en `ESPECIAL`.

## Bloques, lugares y objetos

Los tipos de bloque salen de `KINDS` y los objetos de inventario de `OBJETOS`, sin hacer nada. Un tipo de bloque nuevo necesita su color en `COLOR`, en `src/editor.js`. Un ambiente va en `LUGARES` y un objeto de calle en `TIPOS_OBJETO`, en `src/formato.js`.

## Reglas

- Una mani es JSON puro: sin funciones y sin `undefined`.
- Lo que llega de fuera pasa por `validar`. Los textos se muestran con `esc`.
- `formato.js` y `objetivos.js` no tocan la pantalla: también se ejecutan en un servidor.
- Un `export` por instrucción, o el compilador pierde el segundo nombre.
- Todo control mide al menos 44 píxeles y se puede usar con el dedo, sin arrastrar ni pasar el ratón.
- El editor avisa de lo imposible antes de jugar. Si algo nuevo puede dejar una mani sin salida, se comprueba en `revisar`.

## Comprobar

Desde `manifest3`:

    node --test tests/formato.test.js
    node qa/editor.mjs
    node build.mjs
    node qa/creada.mjs

Documenta el cambio en `manifest3/docs/editor` con la skill `documentacion`.

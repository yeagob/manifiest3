---
name: ampliar-objetos
description: Cómo añadir o cambiar un objeto del inventario de Manifiest, lo que lleva cada tipo de bloque o el equipo propio de un grupo. Úsala al tocar src/objetos.js o src/inventario.js, al crear un grupo con equipo único y al decidir si algo se puede pasar, soltar o recoger.
---

# Ampliar los objetos

Lee antes `manifest3/docs/acciones/inventario/objetos.md` y, si cambias quién lleva algo, `equipo-por-grupo.md`, en la misma carpeta.

## Añadir un objeto

1. Comprueba que hace falta: tiene que permitir una acción con efecto que hoy no exista o dar identidad a un grupo.
2. Añade su línea a `OBJETOS`, en `src/objetos.js`: id sin tildes, nombre, `personal` o `reparto`, una frase y los usos, si se gasta.
3. Si es peligroso, añádelo a `PELIGROSOS` y al `nunca` de los tipos que lo rechazarían.
4. Dale una acción en `ACC_OBJETOS`, en `src/inventario.js`: `id`, `name`, `hint`, `who`, `can`, `pose`, `dur` y `done`. Si se gasta, `done` llama a `gastar`. `pose` tiene que existir en el dibujo.
5. Di qué hace al pincharlo: su línea en `USOS`, en `src/usos.js`, con las acciones, `ids`, y, si se usa sobre algo, dónde, `en`, y la frase para elegir, `que`. Si se lanza, `lanza: true`, y se apunta con `src/lanzamiento.js`. Sin ella, pincharlo abre la ficha.
6. Ponlo en `posibles` o `siempre` de quien lo lleve.
7. Pide su dibujo, `obj.<id>`, a quien lleve `src/atlas.js`.

## Dar equipo propio a un grupo

1. Busca el `id` de su bloque en `src/levels.js`.
2. Añádelo a `DOTACION_GRUPO` solo con los campos que cambian. `posibles` sustituye por completo a los del tipo.
3. Nada de `siempre` o `posibles` puede estar en el `nunca` de su tipo: `equipar` lo descartaría.

Un tipo de bloque nuevo necesita su entrada completa en `DOTACION`.

## Reglas

- Los datos son planos: sin funciones, para que el editor los guarde.
- El azar llega como parámetro o sale de `rnd(s)`. Nunca `Math.random`.
- Las funciones aceptan a la persona como parámetro y, si falta, usan `lead(s)`.
- `objetos.js` no importa nada: `gente.js` depende de él.
- El código no lleva comentarios.

## Comprobar

Desde `manifest3`:

    node --test tests/inventario.test.js

Después documenta el cambio en `manifest3/docs/acciones/inventario`, siguiendo la skill `documentacion`.

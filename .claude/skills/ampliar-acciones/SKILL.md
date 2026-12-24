---
name: ampliar-acciones
description: Añadir o cambiar una acción o un grito de Manifiest: lo que una persona puede hacer en la calle, sus condiciones y sus efectos. Úsala siempre que alguien deba poder hacer algo nuevo.
---

# Ampliar acciones

Todas las órdenes se ejecutan desde `D:\Projects\Manifiest 2\manifest3`. El código no lleva comentarios.

## Una acción

Se añade a `ACCIONES`, en `src/acciones.js`.

| Campo | Qué es |
|---|---|
| `id`, `name`, `hint` | Identificador, texto del botón y ayuda corta |
| `who(s,p)` | Si a esa persona se le ofrece |
| `can(s,p)` | Texto con lo que falta, o vacío si se puede |
| `live`, `on` | Para las que se encienden y apagan |
| `pose`, `dur` | Postura y duración |
| `start`, `done` | Qué ocurre al empezar y al acabar |

1. Se muestra «Cantar» y como mucho dos más: haz `who` estricto. Si depende del sitio, apunta su `id` en `AQUI` para que salga antes.
2. Toda ventaja fuerte tiene un coste en tensión, energía, objetos o apoyo del barrio.
3. Apunta el hecho con `deed(s,id)` y añádelo a `DEEDS`, en `src/nucleo.js`.
4. Ponle sonido: una fila con su `id` en `EVENTOS`, como explica la skill `ampliar-sonido`. Sin ella fallan las pruebas.
5. Si se hace sobre una cosa de la calle, añade su `id` a esa cosa en `MUEBLES` o `SITIOS`, en `src/cosas.js`, con su texto en `CORTO` y su icono en `ICONOS`. Así sale al pinchar en ella y en primera persona. `p.en` dice qué se ha elegido y `elegido(s,p)` lo devuelve.
6. El azar sale siempre de `rnd(s)`. Con `Math.random` se rompen las partidas guardadas.

## Un grito

Se añade a `GRITOS`, en `src/gritos.js`, y su efecto a `obey`. Actúa sobre bloques, nunca sobre personas sueltas.

## Comprobar

1. `npm test`.
2. `node build.mjs`, que falla si se importa un nombre que no se exporta. Cada `export const` declara un solo nombre.
3. Abre `Jugar.html` y pruébalo con ratón y con pantalla de móvil. Con `Jugar.html#qa` hay un objeto `qa` para ir directo a una misión: `qa.mision('papel')`.
4. Documenta con la skill `documentacion`.

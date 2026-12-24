---
name: ampliar-rutas
description: Añadir o cambiar tramos, cruces, desvíos, objetivos de tramo o premios de las rutas de Manifiest. Úsala siempre que cambie por dónde pasa la mani.
---

# Ampliar rutas

Todas las órdenes se ejecutan desde `D:\Projects\Manifiest 2\manifest3`. El código no lleva comentarios.

## Pasos

1. Añade el tramo a `RUTAS`, en `src/rutas.js`, con `x` y `to` seguidos del anterior y sin huecos.
2. Si hay cruce, escribe `ask` y entre dos y tres opciones. Una sola lleva `ok:true`: la acordada.
3. Cada opción alternativa ofrece algo que la acordada no da y sube la tensión.
4. El objetivo usa hechos de `DEEDS`. Tiene que poder cumplirse con los grupos que se manejan.
5. Un premio nuevo se describe en `PRIZES` y se aplica en `routeStep`, en `src/sim.js`.
6. El ambiente es uno de `THEMES`, en `src/levels.js`. Uno nuevo necesita colores de cielo, suelo, fachadas y tejado.
7. Comprueba el mapa pequeño y el ampliado, también en vertical. Si hay cruce, elige cada opción en su plano con `node qa/cruce.mjs`.
8. Actualiza `docs/mundo/rutas.md`.

## Comprobar

1. `npm test`.
2. `node build.mjs`, que falla si se importa un nombre que no se exporta. Cada `export const` declara un solo nombre.
3. Abre `Jugar.html` y pruébalo con ratón y con pantalla de móvil. Con `Jugar.html#qa` hay un objeto `qa` para ir directo a una misión: `qa.mision('papel')`.
4. Documenta con la skill `documentacion`.

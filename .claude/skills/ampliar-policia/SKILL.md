---
name: ampliar-policia
description: Añadir o cambiar unidades, vehículos, tácticas o reacciones de la policía de Manifiest. Úsala siempre que cambie cómo vigila, detiene, corta o carga.
---

# Ampliar policía

Todas las órdenes se ejecutan desde `D:\Projects\Manifiest 2\manifest3`. El código no lleva comentarios.

Para los agentes infiltrados, usa `ampliar-infiltrados`.

## Pasos

1. **Posición.** El despliegue de cada misión está en `police`, en `src/levels.js`, y lo coloca `deploy`, en `src/policia.js`.
2. **Comportamiento.** Cada agente tiene un `mode` actual y un `base` al que vuelve. Una táctica nueva es un `mode` más en `copsStep`, con una salida clara hacia `base`.
3. **Aviso y respuesta.** Toda táctica se anuncia con `log` antes de hacer daño y tiene al menos una respuesta pacífica.
4. **Límites.** Las criaturas nunca son detenidas ni heridas. No se añaden muertes.
5. **Rendimiento.** Los agentes buscan gente con la función `near` que reciben. No recorras `s.people` por cada agente.
6. **Equilibrio.** Pasa `node tests/balance.mjs` y mira que la mani final siga teniendo finales distintos según cómo se juegue.
7. Actualiza `docs/policia/tactica.md`.

## Comprobar

1. `npm test`.
2. `node build.mjs`, que falla si se importa un nombre que no se exporta. Cada `export const` declara un solo nombre.
3. Abre `Jugar.html` y pruébalo con ratón y con pantalla de móvil. Con `Jugar.html#qa` hay un objeto `qa` para ir directo a una misión: `qa.mision('papel')`.
4. Documenta con la skill `documentacion`.

---
name: ampliar-policia
description: Añadir o cambiar unidades, vehículos, tácticas o reacciones de la policía de Manifiest. Úsala siempre que cambie cómo vigila, detiene, corta o carga.
---

# Ampliar policía

Todas las órdenes se ejecutan desde `D:\Projects\Manifiest 2\manifest3`. El código no lleva comentarios.

Para los agentes infiltrados, usa `ampliar-infiltrados`. Si defines agentes nuevos con identidad, historia o arco, se aplica obligatoriamente `herbert-marcuse`: también son personas con contradicciones, responsabilidad y posibilidades de evolución.

Cuando la policía la manda quien juega, las reglas están en `src/mando.js` y no pasan por `copsStep`. Una orden nueva se añade a `PUEDE` y a `mandar`, y su botón a `ORDENES`, en `src/turno.js`. Los agentes están en `src/agentes.js`. Cuántos hay y cómo se agrupan está en `src/fuerza.js`, el editor en `src/despliegue.js` y los viajes por el mapa en `src/traslados.js`; el máximo de una misión es `policias`, en `src/levels.js`. Se explica en `docs/policia/escuadrones.md` y se prueba con `qa/diezmil.mjs`. Las armas, la munición y lo que pierde un agente rodeado están en `src/armas.js`: un arma nueva se añade a `DOTACION`, en `src/fuerza.js`, y a `MUNICION`, `ALCANZA`, `RECARGA` y `VELOCIDAD`, y hiere siempre con `wound` o `impacto`. Se explica en `docs/policia/armas.md` y se prueba con `tests/armas.test.js` y `qa/armas.mjs`. Las detenciones de ese modo están en `src/detenidos.js`, se explican en `docs/policia/detenidos.md` y se prueban con `tests/detenidos.test.js` y `qa/detenidos.mjs`. La campaña está en `ORDEN_POLICIA` y en los niveles que hace `espejo`, en `src/levels.js`, con sus marcas y encargos en `src/campana.js` (`docs/policia/campana.md`). El discurso previo está en `src/preparaciones.js` (`docs/policia/preparacion.md`), las llamadas por radio en `src/llamadas.js` (`docs/policia/radio.md`) y la puerta de la imprenta en `src/precinto.js` (`docs/policia/precinto.md`); se prueban con `tests/campana.test.js`. Toda orden, opción o llamada nueva lleva un icono de `src/iconos.js` (`docs/interfaz/iconos.md`). El resto se explica en `docs/policia/al-mando.md` y se prueba con `tests/mando.test.js` y `qa/turno.mjs`.

## Pasos

1. **Posición.** El despliegue de cada misión está en `police`, en `src/levels.js`, y lo coloca `deploy`, en `src/policia.js`: `tail` detrás, `front` delante y `reserve` al final de la calle. Nadie va a los lados.
2. **Comportamiento.** Cada agente tiene un `mode` actual y un `base` al que vuelve. Una táctica nueva es un `mode` más en `copsStep`, con una salida clara hacia `base`. Qué se hace y cuándo se decide en `src/analisis.js`: una orden nueva se añade a `opciones`, a `decidir` y a `mandar`, y pasa por `encierra`, que exige una salida libre hacia donde se empuja.
3. **Motivo.** Fuera de una carga, nadie detiene sin un delito visto. Una acción que sea delito llama a `witness`, que marca a la persona; `vigilar` decide si van a por ella. Si además es grave para la prensa, pasa su nombre como cuarto dato y añádelo a `GRAVES`, en `src/relato.js`.
4. **En grupo.** La línea y la carga se mueven con `formar` y una sola posición para toda la fila. No muevas a los agentes de una carga por separado.
5. **Cámaras.** Toda táctica que no sea una carga se contiene si `camaraEn` encuentra a alguien grabando.
6. **Aviso y respuesta.** Toda táctica se anuncia con `log` antes de hacer daño y tiene al menos una respuesta pacífica.
7. **Límites.** Las criaturas nunca son detenidas ni heridas. No se añaden muertes.
8. **Rendimiento.** Los agentes buscan gente con la función `near` que reciben. No recorras `s.people` por cada agente.
9. **Equilibrio.** Pasa `node tests/balance.mjs` y mira que la mani final siga teniendo finales distintos según cómo se juegue.
10. Actualiza `docs/policia/tactica.md` y, si cambia lo que decide, `docs/policia/analisis.md`.

## Comprobar

1. `npm test`.
2. `node build.mjs`, que falla si se importa un nombre que no se exporta. Cada `export const` declara un solo nombre.
3. Abre `Jugar.html` y pruébalo con ratón y con pantalla de móvil. Con `Jugar.html#qa` hay un objeto `qa` para ir directo a una misión: `qa.mision('papel')`.
4. Documenta con la skill `documentacion`.

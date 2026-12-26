---
name: ampliar-multijugador
description: Cómo ampliar el modo «Jugar en compañía» de Manifiest con una huella, una orden del servidor, una frase del tablón, un dato del perfil o una mani para varias personas. Úsala al tocar src/huellas.js, src/manis.js, src/compania.js, src/sala.js, src/sala.css, src/perfil.js, servidor/ o api/, y también cuando cambie la forma de s en algo que se vea en la calle y deba encontrar quien juegue después.
---

# Ampliar el multijugador

Todas las órdenes se ejecutan desde `D:\Projects\Manifiest 2\manifest3`. El código no lleva comentarios.

## Lo que no se cambia

- Es asíncrono y se apoya solo en la base de datos. Nada de conexiones abiertas ni de servidores con memoria.
- Todo tiene que caber en capas gratuitas. Antes de añadir una consulta que se repita, cuenta cuántas serían en una hora.
- Se comparte el resultado de una partida, nunca sus órdenes: dos navegadores pueden no calcular lo mismo.
- No se crean cuentas ni se publica nada sin permiso de Santiago.

## Una huella

1. `resumir` la saca de `s`. Solo lo propio: lo heredado se marca con `de` y no se vuelve a entregar.
2. `limpiarResultado` la comprueba y la limita. Lo que llega puede estar inventado: usa `Number.isInteger` en los índices y `Object.hasOwn` en los nombres.
3. `heredar` la pone en la partida siguiente. No puede dejar a un grupo sin sus objetivos: reserva lo que necesite.
4. Añade el caso a `tests/huellas.test.js`, también con datos malos.

## Una orden

1. Añádela a `ORDENES`, en `servidor/ordenes.mjs`. Si dos personas pueden chocar, resuélvelo con una sola escritura condicionada, no leyendo antes y escribiendo después.
2. Añade su método a `src/compania.js`. Entra en `REPETIBLES` solo si repetirla no hace nada nuevo.
3. Pruébala en `tests/compania.test.js` contra las dos bases, la local y la imitación de Turso, y con dos personas a la vez.
4. Actualiza la tabla de `docs/tecnica/api-del-multijugador.md`.

Las opiniones de quien juega van por la orden `opinar` y se leen con `servidor/opiniones.mjs`. Cómo cambiar lo que se pregunta y cómo entrar en la base está en `docs/tecnica/opiniones.md`.

## Una frase, una cara o un dato del perfil

- Las frases son `FRASES`, en `src/perfil.js`. El tablón no admite texto libre.
- Un dato nuevo del perfil pasa por `validar` y, si lo ven los demás, por `publico`. No se piden datos personales.
- `src/sala.js` escapa todo lo que viene de otra persona. Lo nuevo, también.

## Una mani para varias personas

Añádela a `src/manis.js`. Todos sus grupos tienen que poder terminar jugando uno detrás de otro: lo comprueba `tests/huellas.test.js`.

## Comprobar

1. `npm test`.
2. `node servidor/local.mjs` y dos perfiles distintos, uno de ellos con tamaño de móvil. Sigue la skill `mobile-friendly` si cambia una pantalla.
3. Actualiza `docs/multijugador` y `docs/tecnica/api-del-multijugador.md` con la skill `documentacion`.

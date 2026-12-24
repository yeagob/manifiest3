---
name: ampliar-prensa
description: Cómo añadir o cambiar lo que reconoce una foto, los titulares y efectos de la portada, las redes inventadas, las frases que se comparten, las cuentas, lo que dice el barrio o los textos de cierre de una misión en Manifiest. Úsala al tocar src/prensa.js, src/redes.js o src/portada.js y al crear una acción o una misión nueva que merezca salir en el periódico o en las redes.
---

# Ampliar la prensa y las redes

Lee antes `manifest3/docs/acciones/fotografiar.md`, `manifest3/docs/acciones/comunicar-en-redes.md` o `manifest3/docs/historia/portada-del-dia-siguiente.md`, según lo que vayas a cambiar.

## Añadir algo que una foto pueda contar

1. Añade una línea a `ASUNTOS`, en `src/prensa.js`: id, puntos, pie, titular, efecto y la función que lo encuentra.
2. Colócala por importancia. Si en el encuadre hay varios asuntos, gana el primero.
3. La función recibe lo que entra en el encuadre y devuelve la posición `{x,y}` de lo importante, o `null` si no está. `varios(lista, mínimo)` lo hace por ti. `calle` va siempre la última y nunca devuelve `null`.
4. El pie describe lo que se ve. El titular cuenta lo que significa, en menos de treinta letras.
5. En el efecto, `media` es repercusión, `local` es el barrio y `ambient`, el ánimo. Lo que asusta al vecindario resta.

6. Añade su frase a `DICE`, en `src/redes.js`: lo que escribiría alguien que lo está viendo, en primera persona.

## Añadir lo que escribe la gente

Las frases que no dependen de lo que se ve van en `MOTIVO`, en `src/redes.js`, según lo que mueve a cada persona. Se van turnando con cada publicación. Las usan quien juega y los compañeros, así que cuantas más haya, menos se repiten.

## Añadir una red

1. Una línea en `REDES`, en `src/redes.js`: id, nombre, lema, color, alcance y qué medidores mueve. El nombre es inventado y no se parece al de una red real.
2. Los botones del teléfono caben en una fila de 390 píxeles. Con más de tres redes hay que rehacer esa fila en `src/movil.js`.
3. Pon en esa red alguna cuenta de `CUENTAS`, o nacerá vacía.

## Añadir una cuenta o lo que dice el barrio

1. La cuenta va en `CUENTAS`, en `src/redes.js`, con su red en `red`. Todas son inventadas: no uses nombres de personas, medios o empresas reales.
2. Lo que dicen va en `ECOS`, con el id del hecho de `DEEDS`. Cada hecho se comenta una vez. `escaparate` e `incendio` tienen además su versión `-barrio`, para las tiendas del barrio; las separa `hechos`.
3. Conviene que no todas las voces estén a favor.

## Cambiar quién empezó

Qué incidentes cuentan, quién graba y qué efecto tiene están en `src/relato.js`. Se explica en `docs/historia/quien-empezo.md`.

## Al crear una misión

Añade su frase a `MISION`, en `src/portada.js`. Es lo primero que se lee bajo el titular.

## Reglas

- `prensa.js` y `redes.js` no tocan la pantalla ni usan `Math.random`: el azar sale de `rnd(s)`.
- `prensa.js` no importa de `sim.js` ni de `acciones.js`.
- El código no lleva comentarios.

## Comprobar

Desde `manifest3`:

    node --test tests/prensa.test.js

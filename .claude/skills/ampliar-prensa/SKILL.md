---
name: ampliar-prensa
description: Cómo añadir o cambiar lo que reconoce una foto, los titulares y efectos de la portada, la red inventada, las noticias, las frases que se comparten, las cuentas, lo que dice el barrio o los textos de cierre de una misión en Manifiest. Úsala al tocar src/prensa.js, src/redes.js o src/portada.js y al crear una acción o una misión nueva que merezca salir en el periódico o en las redes.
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

## Añadir una noticia

1. Una línea en `NOTICIAS`, en `src/redes.js`, con el id del hecho de `DEEDS`, el medio y el texto. Cada hecho da una sola noticia.
2. El medio es una cuenta de `CUENTAS` con `medio:true`. Los medios salen en Noticias y no comentan en `ECOS`.
3. Cuenta lo que ha pasado, en tercera persona y sin opinar.

Hay una sola red, `RED`, porque Santiago descartó tener tres. No añadas otra sin que lo pida.

## Añadir una cuenta o lo que dice el barrio

1. La cuenta va en `CUENTAS`, en `src/redes.js`. Todas son inventadas: no uses nombres de personas, medios o empresas reales.
2. Lo que dicen va en `ECOS`, con el id del hecho de `DEEDS`. Ese hecho necesita también su línea en `NOTICIAS`. Cada hecho se comenta una vez. `escaparate` e `incendio` tienen además su versión `-barrio`, para las tiendas del barrio; las separa `hechos`.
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

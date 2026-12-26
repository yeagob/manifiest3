# Manifiest

Recreación del primer videojuego de Santiago. El juego actual está en `manifest3`. `Astra-Nivel1`, `Astra-PoC`, `Prototype` y `Media Refs` son referencias: se consultan y no se modifican.

## Empieza siempre por la documentación

1. Antes de responder sobre el juego o cambiar nada, lee `manifest3/docs/INDICE.md`.
2. Ve de ahí al índice de la carpeta que te toque y después a los documentos concretos. No leas el árbol entero ni deduzcas del código lo que ya está explicado.
3. Si vas a tocar el diseño, lee también `manifest3/docs/vision/decisiones.md`.

Si un documento y el código se contradicen, averigua cuál es el correcto y arregla el otro.

## Termina siempre por la documentación

Todo lo que se define, se crea, se cambia o se retira queda en el árbol en la misma tarea. Sigue la skill `documentacion`; si no aparece en tu lista, lee `.claude/skills/documentacion/SKILL.md`. Antes de dar algo por terminado, desde `D:\Projects\Manifiest 2`:

    node .claude/skills/documentacion/scripts/docs.mjs indices <tus rutas>
    node .claude/skills/documentacion/scripts/docs.mjs comprobar <tus rutas>

Suele haber varias sesiones a la vez. Las rutas son las carpetas, documentos y archivos de `src` que has tocado, por ejemplo `policia src/policia.js`. No arregles lo que esté a medias en la parte de otra sesión.

## Compilar y publicar

Desde `manifest3`: el juego se publica con `npm run entregar`, que solo sustituye `Jugar.html` si pasa las pruebas. Las pruebas propias se compilan con `node build.mjs prueba.html`, sin tocar `Jugar.html`.

## Git

Esta carpeta se queda siempre en `develop` y la comparten varias sesiones: no cambies de rama en ella ni uses `git stash`, `git reset --hard`, `git clean` o `git add -A`. Antes de cualquier commit, rama o pull request, lee la skill `git-flow`.

## Reglas del proyecto

- Se escribe en español.
- Todo texto que se ve o se oye sale en castellano y en inglés. Antes de escribir o cambiar uno, lee la skill `localizacion`.
- El código no lleva comentarios. Lo que haya que explicar va en la documentación.
- Se hace lo pedido, sin añadidos.
- Los documentos del proyecto viven en `manifest3/docs`.
- Las skills del proyecto están en `.claude/skills`. Antes de ampliar algo que tenga la suya, léela.
- **Herbert Marcuse:** antes de definir, añadir o evolucionar cualquier personaje (incluidos agentes policiales y personas de fuera del reparto), lee obligatoriamente `.claude/skills/herbert-marcuse/SKILL.md` y sigue su guía filosófica y narrativa junto con las skills de personaje y localización.

---
name: changelog
description: Cómo se registra lo que cambia en Manifiest, versión a versión, en CHANGELOG.md, con un archivo por cambio en changelog.d. Úsala SIEMPRE antes de abrir un pull request o de entregar cualquier cambio en develop, al cerrar una issue, al sacar una versión o un arreglo urgente y cuando se pregunte qué trae una versión.
---

# Changelog de Manifiest

`CHANGELOG.md`, en la raíz, dice qué ha cambiado en cada versión. No se edita al trabajar: cada cambio se apunta en un archivo propio de `changelog.d`, y así dos ramas no chocan. Al sacar la versión, esos archivos pasan solos a su sección.

| Orden, desde la raíz de tu copia | Para qué |
|---|---|
| `node .claude/skills/changelog/scripts/changelog.mjs comprobar` | Revisar los cambios apuntados. También lo hace `npm test` |
| `node .claude/skills/changelog/scripts/changelog.mjs rama` | Además, exigir que la rama apunte el suyo. Compara con `origin/develop`; en un arreglo urgente, `rama origin/main` |
| `node .claude/skills/changelog/scripts/changelog.mjs version` | Pasar lo apuntado a la sección del número que haya en `package.json`. Lo ejecuta `npm version` |

## Apuntar un cambio

Todo cambio se apunta, tenga issue o no, y también si solo toca documentación, pruebas o skills. La única excepción es el pull request que solo rehace `Jugar.html`.

1. Crea el archivo en `changelog.d`:

   | Caso | Nombre | Primera línea |
   |---|---|---|
   | Con issue | `12.md` | `### #12 — Cordón en móvil` |
   | Otro cambio de la misma issue | `12-horizontal.md` | `### #12 — Cordón en horizontal` |
   | Sin issue | `sin-issue-niebla.md` | `### Niebla al amanecer` |

2. Debajo, una viñeta por cambio:

   ```
   ### #12 — Cordón en móvil

   - Los botones del cordón son más grandes en el teléfono.
   ```

   - Di lo que nota quien juega o prueba, no cómo está programado. Si no se nota al jugar, di para qué sirve.
   - Solo lo que está hecho. Ni planes ni claves: el repositorio es público.
   - No hay más títulos que el primero, salvo «#### Al publicar».

3. Si al desplegar hay que hacer algo a mano, como crear una variable en Vercel o cambiar la base de datos, añádelo al final, bajo `#### Al publicar`. De las claves se escribe el nombre, nunca el valor. Si no hay nada que hacer, no se pone.
4. Haz el commit y ejecuta `rama`.
5. Si el cambio varía antes de fusionarse, corrige su archivo en la misma rama.

Si se retira algo que aún está en `changelog.d`, se corrige o se borra su archivo. Si ya salió en una versión, se apunta como un cambio nuevo.

## Al sacar una versión

Los pasos son los de la skill `control-de-versiones`. `npm version 0.0.2-alfa --no-git-tag-version` cambia el número y, a la vez, crea la sección «0.0.2 alfa» con la fecha, pasa a ella lo apuntado, con las issues enlazadas, y borra esos archivos. Con un número «dev» no toca nada.

1. Lee la sección y corrige lo que no se entienda.
2. Entrega juntos `package.json`, `CHANGELOG.md` y los archivos borrados de `changelog.d`.

- **Si falla**, el número ya ha cambiado. Arregla lo que diga y ejecuta la orden `version` de la tabla, no `npm version`.
- **Si se repite el despliegue con el mismo número**, apunta el arreglo como siempre y ejecuta la orden `version`: se añade a la sección que ya existe.
- **En un arreglo urgente**, la sección lleva solo ese arreglo. Lo pendiente en `develop` sigue en `changelog.d` para la siguiente.

Las secciones ya publicadas no se cambian, salvo para corregir un error.

## Documentar

El porqué está en `manifest3/docs/produccion/ramas-y-versiones.md`. Si cambia el sistema, se actualizan los dos.

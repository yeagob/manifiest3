---
name: git-flow
description: Cómo trabajar con Git en Manifiest siguiendo Git Flow, con main para los despliegues, develop para el desarrollo y una rama por issue, también cuando hay varias sesiones en la misma carpeta. Úsala SIEMPRE antes de cualquier orden de git o gh que cambie algo (commit, rama, push, pull request, fusión, etiqueta), al empezar o cerrar una issue y al preparar una versión.
---

# Git Flow en Manifiest

Repositorio: `yeagob/manifiest3`, público: todo lo que se sube, también issues y pull requests, lo puede ver cualquiera. `gh` y `git` ya tienen la sesión iniciada en este ordenador.

| Rama | Sale de | Vuelve a | Para qué |
|---|---|---|---|
| `main` | | | Lo que se despliega. Solo recibe `release/*` y `hotfix/*` |
| `develop` | `main` | | El desarrollo, con las issues ya resueltas |
| `feature/<issue>-<nombre>` | `develop` | `develop` | Una issue, sea novedad o arreglo |
| `release/<versión>` | `develop` | `main` y `develop` | Preparar una versión |
| `hotfix/<versión>` | `main` | `main` y `develop` | Arreglo urgente de lo ya desplegado |

Los nombres van en minúsculas, sin tildes y con guiones: `feature/12-cordon-en-movil`.

## La carpeta compartida

`D:\Projects\Manifiest 2` está siempre en `develop` y la usan varias sesiones a la vez. Cambiar de rama ahí les cambia los archivos a todas.

- **No se cambia de rama en ella.** Cada issue se trabaja en su propia copia, con `git worktree`.
- **No se usa nada que afecte a archivos de otros:** `git switch`, `git checkout`, `git stash`, `git reset --hard`, `git restore .`, `git clean`, `git add -A`, `git add .` ni `git commit -a`.
- **No se fuerza la subida** de `main` ni de `develop`.

### Entregar lo que se ha hecho directamente en ella

Es lo que hacen las sesiones que no tienen issue. Se entregan solo las rutas propias, y así no se mezclan con las de otra sesión:

```
git status --short
git add -- <tus rutas>
git commit -m "<mensaje>" -- <tus rutas>
git push origin develop
```

En un archivo compartido, como `vision/decisiones.md`, el commit se lleva también las líneas de otra sesión. Mira antes `git diff -- <archivo>`; si hay algo a medias que no es tuyo, espera a que se termine.

Si GitHub rechaza la subida, `git pull --no-rebase origin develop` y se repite. Si el `pull` se niega porque pisaría cambios sin entregar, no se fuerza: se avisa a la sesión que los tiene. Si aparece `index.lock`, otra sesión está usando git: se espera y se repite, sin borrarlo.

## Resolver una issue

Desde `D:\Projects\Manifiest 2`, con la issue 12 de ejemplo:

1. Lee la issue: `gh issue view 12`.
2. Crea la rama en su propia copia:

   ```
   git fetch origin develop
   git worktree add --no-track -b feature/12-cordon-en-movil .claude/worktrees/12-cordon-en-movil origin/develop
   ```

3. Trabaja solo dentro de `.claude/worktrees/12-cordon-en-movil`, también con las órdenes de compilar y documentar. No tiene `.env` ni `datos`, porque no se suben.
4. Haz commits pequeños, con un mensaje en español que diga qué cambia: `Ampliar los botones del cordón en móvil (#12)`.
5. Antes de abrir el pull request, ejecuta desde `manifest3`, por este orden, `npm test`, `node build.mjs prueba.html` y `npm run qa -- prueba.html`, y documenta con la skill `documentacion`.
6. Trae lo último de `develop`: `git fetch origin develop` y `git merge origin/develop`. Si ha entrado algo, repite las pruebas.
7. Sube la rama y abre el pull request hacia `develop`:

   ```
   git push -u origin feature/12-cordon-en-movil
   gh pr create --base develop --title "Ampliar los botones del cordón en móvil" --body "Closes #12"
   ```

8. Cuando Santiago dé el visto bueno, `gh pr merge <número> --merge`. La issue se cierra sola, porque `develop` es la rama por defecto en GitHub.
9. Desde la carpeta compartida: `git pull --no-rebase origin develop`, `git worktree remove .claude/worktrees/12-cordon-en-movil`, `git branch -d feature/12-cordon-en-movil` y `git push origin --delete feature/12-cordon-en-movil`. Si `worktree remove` avisa de cambios sin entregar, míralos antes de seguir.

Una issue, una rama y un pull request. Lo que se descubra por el camino y no sea de esa issue va en otra.

## Archivos generados

- **`Jugar.html`** no se incluye en las ramas de issue, porque chocaría en todas. Se rehace con `npm run entregar` al preparar la versión. Si una prueba lo ha cambiado en la copia de la issue, `git restore manifest3/Jugar.html`.
- **Índices de la documentación:** si chocan, acepta cualquiera de los dos lados y ejecuta `indices`.
- **`docs/proceso/imagenes/registro.json`:** si choca, conserva las entradas de los dos lados.

## Sacar una versión

Solo cuando Santiago lo pida. La versión es la de `manifest3/package.json`, y sube el segundo número con novedades y el tercero con arreglos.

1. Crea la rama en su propia copia:

   ```
   git fetch origin
   git worktree add --no-track -b release/0.4.0 .claude/worktrees/release-0.4.0 origin/develop
   ```

2. En ella, cambia `version` en `manifest3/package.json`, ejecuta `npm test` y `npm run entregar`, y haz el commit con `Jugar.html` incluido. Solo se admiten arreglos, no novedades.
3. Súbela y abre el pull request con `--base main`. Se fusiona con `gh pr merge <número> --merge`.
4. Etiqueta lo fusionado:

   ```
   git fetch origin main
   git tag -a v0.4.0 origin/main -m "Versión 0.4.0"
   git push origin v0.4.0
   ```

5. Lleva la misma rama a `develop` con otro pull request, `--base develop`, y fusiónalo.
6. Borra la copia y la rama como en una issue. Si el `pull` de la carpeta compartida choca solo con `Jugar.html`, comprueba que nadie lo esté entregando y usa `git restore manifest3/Jugar.html`.

Fusionar en `main` no publica nada por sí mismo. El despliegue se hace cuando Santiago lo pide, con los pasos de `manifest3/docs/tecnica/publicar-en-internet.md`.

## Arreglo urgente

Igual que una versión, pero la rama es `hotfix/0.4.1`, sale de `origin/main` y solo lleva ese arreglo. También termina en `main`, con su etiqueta, y en `develop`.

## Lo que nunca se sube

`Media Refs`, `manifest3/.env`, `manifest3/datos`, `manifest3/publico`, `.vercel` y las compilaciones `prueba*.html`. Están en `.gitignore`; no se añaden con `git add -f`. Las claves tampoco se escriben en mensajes, issues ni pull requests.

Si una clave llega a GitHub, borrarla en otro commit no sirve: hay que avisar a Santiago para que la anule y cree otra.

GitHub rechaza archivos de más de 100 MB. Si aparece uno, se consulta con Santiago antes de hacer nada.

## Documentar

El reparto de ramas y su porqué están en `manifest3/docs/produccion/ramas-y-versiones.md`. Si cambia el flujo, se actualizan los dos.

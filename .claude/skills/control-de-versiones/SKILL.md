---
name: control-de-versiones
description: Cómo se numeran las versiones de Manifiest (tres cifras, «dev» en develop y «alfa» en main), cómo se saca una y qué se despliega en Vercel. Úsala SIEMPRE que se vaya a fusionar en main, cambiar el número de versión, poner una etiqueta, desplegar en Vercel o enseñar develop en internet, y al tocar version en package.json o git en vercel.json.
---

# Control de versiones en Manifiest

Las ramas, los commits y los pull requests siguen la skill `git-flow`. Lo que trae cada versión lo registra la skill `changelog`. Aquí está lo que va encima: el número, la etiqueta y el despliegue.

## El número

Está en un solo sitio: `version`, en `manifest3/package.json`. Al compilar pasa al juego, que lo enseña en la portada. No se escribe a mano en ningún otro archivo.

| Dónde | Forma | En la portada |
|---|---|---|
| `develop` y las ramas que salen de ella | `0.0.1-dev`: la versión que se está preparando | Versión 0.0.1 dev |
| `main` | `0.0.1-alfa`: la versión desplegada | Versión 0.0.1 alfa |
| Etiqueta en `main` | `v0.0.1-alfa` | |

- Son siempre tres cifras.
- Cada despliegue de `main` es una versión nueva y sube la tercera cifra. Solo se repite el número si su despliegue falló y aún no tiene etiqueta.
- La primera y la segunda cifra suben solo cuando Santiago lo diga. Al subir una, las de su derecha vuelven a cero.
- «alfa» se mantiene hasta que Santiago diga que el juego cambia de etapa.
- En `develop` no se ponen etiquetas ni se cambia el número en cada issue.

Las etiquetas `v0.4.0`, `v0.4.1` y `v0.4.2` son de la numeración anterior. No se borran ni se continúan.

## Sacar una versión

Solo con el visto bueno de Santiago, porque fusionar en `main` la publica. Con la 0.0.1 de ejemplo:

1. Crea la rama en su propia copia:

   ```
   git fetch origin
   git worktree add --no-track -b release/0.0.1 .claude/worktrees/release-0.0.1 origin/develop
   ```

2. Desde `manifest3`, quita «dev» y pon la etapa: `npm version 0.0.1-alfa --no-git-tag-version`. La misma orden pasa a `CHANGELOG.md` lo apuntado en `changelog.d`; léelo y corrige lo que no se entienda. Ejecuta `npm test` y `npm run entregar`, y haz el commit con `Jugar.html`, `CHANGELOG.md` y `changelog.d` incluidos. Solo se admiten arreglos, no novedades.
3. Súbela y abre el pull request con `--base main`. Cuando Santiago dé el visto bueno, `gh pr merge <número> --merge`.
4. Comprueba el despliegue con los pasos de `manifest3/docs/tecnica/publicar-en-internet.md`. Si falla, se arregla y se repite con el mismo número, y el arreglo se añade a la misma sección del changelog.
5. Cuando esté en línea, etiqueta lo fusionado:

   ```
   git fetch origin main
   git tag -a v0.0.1-alfa origin/main -m "Versión 0.0.1 alfa"
   git push origin v0.0.1-alfa
   ```

6. En la misma rama, abre la versión siguiente con `npm version 0.0.2-dev --no-git-tag-version` y `npm run entregar`, haz el commit y llévala a `develop` con otro pull request, `--base develop`.
7. Borra la copia y la rama como en una issue. Si el `pull` de la carpeta compartida choca solo con `Jugar.html`, comprueba que nadie lo esté entregando y usa `git restore manifest3/Jugar.html`.

## Arreglo urgente

Los mismos pasos, pero la rama es `hotfix/0.0.2`, sale de `origin/main` y solo lleva ese arreglo, apuntado en `changelog.d` antes de cambiar el número. Toma el número que `develop` tenía reservado, así que en el paso 6 `develop` pasa al siguiente, `0.0.3-dev`.

## Qué se despliega

| Rama | Despliegue en Vercel |
|---|---|
| `main` | Automático, al fusionar |
| `develop` y todas las demás | Ninguno, salvo que Santiago lo pida |

Lo decide `git.deploymentEnabled` en `manifest3/vercel.json`. La regla `**` apaga todas las ramas y `main` la enciende. No quites `**`: Vercel despliega por defecto toda rama que no se nombre.

Un despliegue de `develop` pedido por Santiago es de prueba, sin `--prod`. No genera versión ni etiqueta y no cambia la dirección pública. Los pasos están en `manifest3/docs/tecnica/publicar-en-internet.md`.

## Documentar

El porqué de la numeración está en `manifest3/docs/produccion/ramas-y-versiones.md`. Si cambia, se actualizan los dos.

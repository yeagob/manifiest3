---
titulo: Ramas y versiones
resumen: Dónde está el repositorio, qué contiene cada rama de Git Flow y qué no se sube.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: [git-flow]
---
# Ramas y versiones

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Producción](INDICE.md)

**Contenido**

- [Ramas](#ramas)
- [Varias sesiones a la vez](#varias-sesiones-a-la-vez)
- [Qué no se sube](#qué-no-se-sube)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El proyecto está en [yeagob/manifiest3](https://github.com/yeagob/manifiest3), un repositorio público de GitHub que sigue Git Flow. Lo que se sube lo puede ver cualquiera. Las órdenes, paso a paso, están en la [skill de Git Flow](../../../.claude/skills/git-flow/SKILL.md).

## Ramas

| Rama | Contiene |
|---|---|
| `main` | Los despliegues principales. Solo recibe versiones terminadas y arreglos urgentes |
| `develop` | El desarrollo. Es la rama por defecto en GitHub, para que cada issue se cierre al fusionar su rama |
| `feature/<issue>-<nombre>` | Una issue. Sale de `develop` y vuelve a ella con un pull request |
| `release/<versión>` | Una versión en preparación. Termina en `main`, con su etiqueta, y en `develop` |
| `hotfix/<versión>` | Un arreglo urgente de lo desplegado. Sale de `main` y termina en las dos |

Fusionar en `main` no despliega nada. Se [publica en internet](../tecnica/publicar-en-internet.md) solo cuando Santiago lo pide.

## Varias sesiones a la vez

La carpeta `D:\Projects\Manifiest 2` se queda siempre en `develop`, porque cambiar de rama en ella cambiaría los archivos a todas las sesiones que la están usando. Cada issue se trabaja en una copia aparte, dentro de `.claude/worktrees`, que no se sube.

## Qué no se sube

Las issues y los pull requests anteriores a la 0.4.2 están en `yeagob/manifiest3-archivo`, que es privado. Por eso los números que citan los commits de entonces no coinciden con los de ahora.

`.gitignore` deja fuera las claves de `manifest3/.env`, las partidas de este ordenador en `manifest3/datos`, lo que se genera al publicar, las compilaciones de prueba y `Media Refs`, con los vídeos del juego original. Esos vídeos están en YouTube: [primero](https://youtu.be/7WNl2SlQjFE) y [segundo](https://youtu.be/tfZtwnblw9Q). Todo lo demás está en el repositorio, también las versiones anteriores y el archivo de imágenes. Ningún archivo supera los 100 MB que admite GitHub.

## Relacionado

- [Compilar y probar](compilar-y-probar.md)
- [Publicar en internet](../tecnica/publicar-en-internet.md)

---
titulo: Ramas y versiones
resumen: Qué contiene cada rama de Git Flow, cómo se numeran las versiones, qué se despliega y qué no se sube.
estado: hecho
actualizado: 2026-12-24
codigo: [package.json, vercel.json]
skills: [git-flow, control-de-versiones, changelog]
---
# Ramas y versiones

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Producción](INDICE.md)

**Contenido**

- [Ramas](#ramas)
- [Versiones](#versiones)
- [Changelog](#changelog)
- [Varias sesiones a la vez](#varias-sesiones-a-la-vez)
- [Qué no se sube](#qué-no-se-sube)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El proyecto está en [yeagob/manifiest3](https://github.com/yeagob/manifiest3), un repositorio público de GitHub que sigue Git Flow. Lo que se sube lo puede ver cualquiera. Las órdenes, paso a paso, están en la [skill de Git Flow](../../../.claude/skills/git-flow/SKILL.md).

## Ramas

| Rama | Contiene |
|---|---|
| `main` | Lo desplegado. Solo recibe versiones terminadas y arreglos urgentes, con el visto bueno de Santiago |
| `develop` | El desarrollo, donde Santiago prueba lo nuevo. Cada pull request se fusiona al pasar las pruebas. Es la rama por defecto en GitHub, para que cada issue se cierre al fusionar su rama |
| `feature/<issue>-<nombre>` | Una issue. Sale de `develop` y vuelve a ella con un pull request |
| `release/<versión>` | Una versión en preparación. Termina en `main`, con su etiqueta, y en `develop` |
| `hotfix/<versión>` | Un arreglo urgente de lo desplegado. Sale de `main` y termina en las dos |

Solo `main` se [publica en internet](../tecnica/publicar-en-internet.md) al fusionar. `develop` y las demás ramas no generan despliegues, salvo que Santiago pida uno de prueba.

## Versiones

Cada despliegue de `main` es una versión de tres cifras, y la portada del juego la enseña. La primera es la **0.0.1 alfa**. El número está en `version`, en `manifest3/package.json`.

| Rama | Número | Etiqueta |
|---|---|---|
| `develop` | El de la versión que se prepara, con «dev»: `0.0.1-dev` | Ninguna |
| `main` | El mismo, con la etapa: `0.0.1-alfa` | `v0.0.1-alfa` |

Suposición: cada versión sube la tercera cifra, y las otras dos suben cuando lo diga Santiago.

El 24 de diciembre de 2026 Santiago decidió empezar de nuevo la numeración, porque el juego está en alfa. Antes hubo tres versiones, 0.4.0, 0.4.1 y 0.4.2. Sus etiquetas siguen en GitHub y son anteriores a la 0.0.1, aunque su número sea mayor.

Los pasos están en la [skill de control de versiones](../../../.claude/skills/control-de-versiones/SKILL.md).

## Changelog

[CHANGELOG.md](../../../CHANGELOG.md) dice qué ha cambiado en cada versión. Santiago lo pidió el 24 de diciembre de 2026, siguiendo el de su proyecto Sótano, para que quede registrado todo lo que se va añadiendo.

Cada cambio, tenga issue o no, se apunta en un archivo propio de `changelog.d`. Así varias sesiones apuntan a la vez sin chocar. Al cambiar el número con `npm version`, lo apuntado pasa a la sección de esa versión. Las pruebas fallan si un número que no es «dev» no tiene su sección.

Los pasos están en la [skill de changelog](../../../.claude/skills/changelog/SKILL.md).

## Varias sesiones a la vez

La carpeta `D:\Projects\Manifiest 2` se queda siempre en `develop`, porque cambiar de rama en ella cambiaría los archivos a todas las sesiones que la están usando. Cada issue se trabaja en una copia aparte, dentro de `.claude/worktrees`, que no se sube.

## Qué no se sube

Las issues y los pull requests anteriores a la 0.4.2 están en `yeagob/manifiest3-archivo`, que es privado. Por eso los números que citan los commits de entonces no coinciden con los de ahora.

`.gitignore` deja fuera las claves de `manifest3/.env`, las partidas de este ordenador en `manifest3/datos`, lo que se genera al publicar, las compilaciones de prueba y `Media Refs`, con los vídeos del juego original. Esos vídeos están en YouTube: [primero](https://youtu.be/7WNl2SlQjFE) y [segundo](https://youtu.be/tfZtwnblw9Q). Todo lo demás está en el repositorio, también las versiones anteriores y el archivo de imágenes. Ningún archivo supera los 100 MB que admite GitHub.

## Relacionado

- [Compilar y probar](compilar-y-probar.md)
- [Publicar en internet](../tecnica/publicar-en-internet.md)

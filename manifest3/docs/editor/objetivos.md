---
titulo: Objetivos
resumen: Los tipos de objetivo que se pueden pedir a un grupo, qué necesita cada uno y cómo se añade otro.
estado: hecho
actualizado: 2026-12-22
codigo: [src/objetivos.js]
skills: [ampliar-editor]
---
# Objetivos

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Editor](INDICE.md)

**Contenido**

- [Qué tienen en común](#qué-tienen-en-común)
- [Los tipos](#los-tipos)
- [Qué necesita cada uno](#qué-necesita-cada-uno)
- [Cómo se añade otro](#cómo-se-añade-otro)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Un objetivo es un dato, como `{t: 'hacer', k: 'cartel', n: 3}`, que `src/objetivos.js` convierte en la regla que comprueba la partida. Se cumplen en orden.

## Qué tienen en común

Todos tienen un tipo, `t`, y pueden llevar un texto propio, `text`, y una pista, `guide`. Si no hay texto, se usa el del tipo. El catálogo está en `TIPOS`.

## Los tipos

| Grupo | Tipos |
|---|---|
| Hacer algo | `hacer`: una acción de `HACER`, las veces que se diga |
| Cuidar | `duda`, `caida`, `hueco`. Al llegar provocan el problema que hay que resolver |
| Toda la mani | `voz`, `eco`, `prensa`, `crecer`, `tension` |
| Recorrido | `llegar`, `bloque`, `cordon` |

Si la misma acción aparece dos veces en la lista, la segunda cuenta a partir de lo que pedía la primera.

## Qué necesita cada uno

Una acción de `HACER` puede tener `puede`, que dice qué persona sabe hacerla, y `pide`, que dice qué tiene que haber en la mani: un muro, un contenedor, tráfico, el camión o una persona infiltrada. El editor usa los dos para avisar antes de jugar.

## Cómo se añade otro

Con la skill [ampliar-editor](../../../.claude/skills/ampliar-editor/SKILL.md).

## Relacionado

- [Formato de una mani](formato.md)
- [Acciones](../acciones/INDICE.md)

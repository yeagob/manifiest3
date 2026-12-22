---
name: ampliar-autonomia
description: Cómo añadir o cambiar lo que hacen por su cuenta los bloques y pandillas que nadie maneja en Manifiest. Úsala al tocar src/autonomia.js, al crear un tipo de bloque nuevo y al decidir qué grupos se manejan solos.
---

# Ampliar la autonomía

Lee antes `manifest3/docs/manifestacion/grupos-autonomos.md`: explica quién es autónomo, las dos escalas y los límites. Lo que deciden los compañeros de quien juega va en la skill `ampliar-companeros`.

## Elegir la lista

- `DE_BLOQUE`, si lo hace el bloque entero.
- `DE_PANDILLA`, si lo hace una persona con lo que lleva encima.

## Campos

| Campo | Qué es |
|---|---|
| `id` | Único en su lista. Se guarda en la partida: no se renombra |
| `tipos` | Tipos de `KINDS` que lo hacen. Vacío, todos |
| `peso` | Probabilidad frente a los demás que se puedan hacer |
| `espera` | Segundos hasta repetirlo |
| `puede(s, x)` | Condición. No cambia `s` ni usa `rnd` |
| `hacer(s, x)` | Efecto. `x` es el bloque o la persona |
| `dur` | Duración. En un bloque es opcional; en una pandilla, obligatoria |

Solo en bloques con `dur`: `durante(s, b, dt)` en cada paso, `sigue(s, b)` para cortar antes y `acabar(s, b)` para dejarlo como estaba.

Solo en pandillas: `gusto(c)`, que multiplica el peso según el carácter y ronda el 1; `suave: true`, si no gasta ni cambia nada y puede hacerlo también la gente del bloque llevado; `pose`, que tiene que existir en el dibujo, y `sitio(s, p)`, que devuelve `[x, y]` si hay que ir a un lugar. `hacer` vuelve a comprobar lo que haya podido cambiar por el camino.

## Reglas

- No se llama a `deed` ni a `act`: contaría como un logro de quien juega.
- No se suben `local` ni `media`. No se completa un objetivo de misión.
- Lo que cambia `b.st` tiene que acabar: con `dur` y `acabar`, o con un corro en `b.act`.
- Los objetos se gastan con `gastar` y se dan con `dar`, después de preguntar a `noPasa`.
- No se recorre `s.people` entera en cada paso. Se hace en `puede` o en `hacer`, que se ejecutan pocas veces.
- El azar sale de `rnd(s)`. `autonomia.js` no importa `sim.js`.
- El código no lleva comentarios.

## Un tipo de bloque nuevo

Los comportamientos con `tipos` vacío ya le sirven. Dale al menos uno propio, que diga qué lo distingue.

## Comprobar

Desde `manifest3`:

    node --test tests/autonomia.test.js

Después actualiza `manifest3/docs/manifestacion/grupos-autonomos.md`, siguiendo la skill `documentacion`.

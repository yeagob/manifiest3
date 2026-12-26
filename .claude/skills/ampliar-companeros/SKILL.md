---
name: ampliar-companeros
description: Cómo añadir o cambiar lo que deciden por su cuenta los compañeros del grupo en Manifiest, su carácter o lo que dicen al hacerlo. Úsala al tocar src/companeros.js, src/caracter.js o src/voces.js, al crear un miedo nuevo y cuando se quiera que alguien del grupo reaccione a algo que pasa en la calle.
---

# Ampliar a los compañeros

Lee antes `manifest3/docs/personas/companeros.md`: explica quiénes son, cómo deciden y qué no pueden hacer. Lo que hace el resto de la mani va en la skill `ampliar-autonomia`.

Cuando el cambio defina o haga evolucionar a una persona concreta, usa antes `herbert-marcuse`: sus reacciones han de expresar su vida y su arco, sin imponer una única forma de pensar.

## Añadir un comportamiento

Es una entrada de `COMPORTAMIENTOS`.

| Campo | Qué es |
|---|---|
| `id` | Único. Se guarda en la partida: no se renombra |
| `vale(s, p, c, q)` | Cuántas ganas tiene, de 0 a 1 más o menos. `c` es su carácter y `q`, la persona de `con`. Por debajo de `UMBRAL` no lo hace |
| `puede(s, p, c)` | Condición. No cambia `s` ni usa `rnd` |
| `espera` | Segundos hasta que esa persona lo repita |
| `comun` | Segundos hasta que lo repita cualquiera del grupo. Para lo que genera avisos |
| `urge` | Interrumpe lo que esté haciendo. Solo para miedo y ayuda |
| `quieto` | Se puede hacer mientras sigue a quien se maneja |
| `con(s, p)` | Devuelve a la persona con quien se hace, o `null` |
| `sigue(s, p, q)` | Si deja de ser cierto, lo suelta |
| `ir(s, p)` | Devuelve `[x, y]`. Con `con` no hace falta: va a su lado |
| `vel`, `lado` | Velocidad al ir y distancia a la que se queda |
| `pose`, `dur` | Pose, que tiene que existir en `src/figura.js`, y duración |
| `empieza`, `durante`, `hacer` | Al decidirlo, en cada paso y al acabar |

## Hacer que dependa de quién es

`vale` tiene que usar al menos un rasgo de `caracter` o el miedo o el motivo de `who(p.id)`. Un valor fijo hace que todo el grupo actúe igual. Los rasgos nuevos van en `caracter.js`, entre 0 y 1, y salen solo de datos de la persona.

## Un miedo nuevo

Añade su huida a `HUIDA` y su frase a `VOZ`. Sin ella, la persona se aparta un poco.

## Reglas

- No se llama a `deed`, `act` ni `disparar`: contaría como un logro de quien juega.
- Un compañero acompaña y ayuda, pero no resuelve un objetivo de misión.
- No se gasta la última unidad de un objeto: se pregunta con `sobra`.
- Las fotos se hacen con `fotoDe` y se comparten con `compartirComo`.
- Lo que recorre `s.people` va en `con`, `puede` o `vale`, nunca en `durante`.
- El azar sale de `rnd(s)`. El código no lleva comentarios.

## Comprobar

Desde `manifest3`:

    node --test tests/companeros.test.js

Después actualiza `manifest3/docs/personas/companeros.md`, siguiendo la skill `documentacion`.

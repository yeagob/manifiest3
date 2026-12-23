---
name: ampliar-infiltrados
description: Cómo añadir o cambiar pistas de la persona infiltrada y motivos por los que alguien no quiere hablar en Manifiest. Úsala al tocar src/infiltrado.js, src/trato.js, el campo infiltrado de un nivel, las sospechas o la gente con la que no se puede interactuar.
---

# Ampliar infiltrados y trato

Lee antes `manifest3/docs/policia/infiltrados.md` y `manifest3/docs/personas/trato.md`: explican qué hace cada cosa.

## Añadir una pista

Se añade una línea a `PISTAS`, en `src/infiltrado.js`.

| Campo | Qué es |
|---|---|
| `id` | Único y corto. Se guarda en la partida: no se renombra |
| `tipo` | `aspecto`, `conducta`, `inventario` o `conversacion` |
| `comun` | `true` si también puede tenerla gente inocente |
| `texto` | Lo que se ve, en una o dos frases. Describe, no concluye |
| `dice` | Solo en `conversacion`: la frase que pronuncia |
| `prepara(p)` | Opcional. Deja a la persona infiltrada como dice la pista, por ejemplo sus objetos |
| `vale(p)` | Obligatorio si es `comun` y afirma algo comprobable, para no mentir sobre gente inocente |

Reglas:

- Cada tipo conserva al menos una pista que no sea común.
- Una pista no se apoya en el origen, la piel, la edad, el acento ni el cuerpo de nadie. Señala conductas, objetos o ropa.
- Nadie inocente puede llegar a `PRUEBAS` pistas. Lo vigila la prueba.
- Un tipo nuevo se añade a `TIPOS` y necesita decir cómo se consigue.

## Añadir un motivo para no hablar

Se añade a `MOTIVOS_TRATO`, en `src/trato.js`, por orden de prioridad.

| Campo | Qué es |
|---|---|
| `id` | Único. Lo usará la pantalla para el icono |
| `si(s, yo, p)` | Cuándo se cumple. No cambia `s` ni usa `rnd` |
| `frases` | Al menos dos respuestas |
| `dura` | `true` solo si no merece la pena volver a preguntar |

Santiago quiere poder hablar con cualquiera: un motivo nuevo tiene que ser pasajero. Cada motivo tiene que poder resolverse o evitarse, y no puede dejar una misión sin nadie con quien hablar. Si afecta al bloque donde se busca a la persona infiltrada, exclúyelo con `sospechoso(s, p)`.

## Poner una persona infiltrada en una misión

El nivel declara `infiltrado` con el id de uno de sus bloques. Ese bloque necesita personas sin nombre propio que no lleven un grupo.

## Comprobar

Desde `manifest3`:

    node --test tests/infiltrado.test.js

Después actualiza la tabla de motivos o el documento de infiltrados y sigue la skill `documentacion`.

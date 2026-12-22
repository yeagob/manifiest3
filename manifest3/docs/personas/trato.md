---
titulo: Trato
resumen: Por qué alguien no quiere o no puede hablar contigo, quién está siempre disponible y qué responde cada cual.
estado: hecho
actualizado: 2026-12-22
codigo: [src/trato.js]
skills: [ampliar-infiltrados]
---
# Trato

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Personas](INDICE.md)

**Contenido**

- [Quién está siempre disponible](#quién-está-siempre-disponible)
- [Motivos](#motivos)
- [Límites](#límites)
- [Cómo se añade otro](#cómo-se-añade-otro)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

No todo el mundo está disponible. `trato(s, yo, persona)`, en `src/trato.js`, dice antes de acercarse si alguien va a hablar contigo, por qué no y con qué frase responde. La simulación lo aplica al hablar y la etiqueta de cada persona y la [primera persona](../interfaz/primera-persona.md) lo avisan antes.

## Quién está siempre disponible

Tu propia gente, y cualquiera que dude, haya caído o esté siendo detenido.

## Motivos

La lista es `MOTIVOS_TRATO`. Se usa el primer motivo que se cumple.

| Motivo | Cuándo | Cómo se resuelve |
|---|---|---|
| `enfado` | Le has señalado sin pruebas | Se le pasa en un minuto |
| `cerrado` | Es su forma de ser | No se resuelve hoy |
| `fichado` | La policía te ha visto y esa persona teme a los agentes, a la carga o a no llevar papeles | Habla llevando a otra persona |
| `confianza` | Es del bloque tapado y no te conoce | Con más activismo, o llevando a alguien del bloque |
| `aparte` | Su grupo se maneja solo | Habla con quien lleva ese grupo, que siempre atiende por este motivo |
| `prisa` | Su bloque corre | Espera a que pare |
| `acompanado` | Está hablando con alguien de confianza | Espera unos segundos |

Los dos primeros son duraderos: el juego deja de ofrecer la conversación. Con los demás se puede volver a probar.

En la acera solo se aplican `cerrado` y `fichado`.

## Límites

- La función no cambia la partida ni usa azar: preguntar dos veces da la misma respuesta.
- Mientras se busca a una persona infiltrada, en su bloque no cuentan `cerrado`, `fichado` ni `acompanado`, para que la búsqueda no se atasque.
- Suposición: la lista de motivos es una propuesta. Santiago ha pedido que haya gente con la que no se pueda interactuar, sin concretar las razones.

## Cómo se añade otro

Con la skill [ampliar infiltrados y trato](../../../.claude/skills/ampliar-infiltrados/SKILL.md).

## Relacionado

- [Infiltrados](../policia/infiltrados.md)
- [Reparto](reparto.md): el miedo y el activismo de cada persona.

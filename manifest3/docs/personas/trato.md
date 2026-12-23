---
titulo: Trato
resumen: A quién se puede llevar, por qué alguien no quiere o no puede hablar contigo y qué responde cada cual.
estado: hecho
actualizado: 2026-12-23
codigo: [src/trato.js, src/nucleo.js]
skills: [ampliar-infiltrados]
---
# Trato

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Personas](INDICE.md)

**Contenido**

- [Tu grupo y los demás](#tu-grupo-y-los-demás)
- [Quién está siempre disponible](#quién-está-siempre-disponible)
- [Motivos](#motivos)
- [Límites](#límites)
- [Cómo se añade otro](#cómo-se-añade-otro)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Se puede hablar con cualquiera, salvo cuando algo del momento lo impide. `trato(s, yo, persona)`, en `src/trato.js`, dice antes de acercarse si alguien va a hablar contigo, por qué no y con qué frase responde. La simulación lo aplica al hablar y la etiqueta de cada persona lo avisa antes. En la [primera persona](../interfaz/primera-persona.md) se sabe al intentarlo. Durante la [conversación](conversaciones.md) la otra persona camina contigo.

## Tu grupo y los demás

Tu grupo es la gente que ha venido con la persona que manejas. Solo se lleva a alguien del grupo, y solo de ellos se ven el DNI y el móvil. Con el resto se habla, nada más. Lo dice `mine(s, persona)`, en `src/nucleo.js`.

Hay dos excepciones, para que la partida no se atasque. Al saltar desde el mapa a otro bloque de la misión, se pasa a llevar a alguien de allí y su grupo es el tuyo. Y si no queda nadie disponible en tu grupo, sigue otra persona de la misión.

## Quién está siempre disponible

Tu propia gente, y cualquiera que dude, haya caído o esté siendo detenido.

## Motivos

La lista es `MOTIVOS_TRATO`. Se usa el primer motivo que se cumple.

| Motivo | Cuándo | Cómo se resuelve |
|---|---|---|
| `enfado` | Le has señalado sin pruebas | Se le pasa en un minuto |
| `fichado` | La policía te ha visto y esa persona teme a los agentes, a la carga o a no llevar papeles | Habla llevando a otra persona |
| `prisa` | Su bloque corre | Espera a que pare |
| `acompanado` | Está hablando con alguien de confianza | Espera unos segundos |

El primero es duradero: el juego deja de ofrecer la conversación. Con los demás se puede volver a probar.

En la acera solo se aplica `fichado`.

## Límites

- La función no cambia la partida ni usa azar: preguntar dos veces da la misma respuesta.
- Mientras se busca a una persona infiltrada, en su bloque no cuentan `fichado` ni `acompanado`, para que la búsqueda no se atasque.
- Santiago pidió primero que hubiera gente con la que no se pudiera hablar y después poder hablar con cualquiera. Por eso ya no hay motivos permanentes, como el carácter, el grupo o no conocerse. Suposición: los que quedan valen porque se resuelven esperando o cambiando de persona.
- `who(id).cerrado` se sigue sorteando en `src/gente.js`, para no cambiar el aspecto de nadie, pero ya no se usa.

## Cómo se añade otro

Con la skill [ampliar infiltrados y trato](../../../.claude/skills/ampliar-infiltrados/SKILL.md).

## Relacionado

- [Infiltrados](../policia/infiltrados.md)
- [Reparto](reparto.md): el miedo y el activismo de cada persona.

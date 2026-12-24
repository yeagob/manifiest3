---
titulo: Reparto
resumen: Qué define a cada persona con nombre, qué efecto tiene cada campo y dónde se guarda.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/cast.js]
skills: []
---
# Reparto

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Personas](INDICE.md)

**Contenido**

- [Campos de una persona](#campos-de-una-persona)
- [Listas compartidas](#listas-compartidas)
- [Cómo se añade a alguien](#cómo-se-añade-a-alguien)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Cada persona del reparto tiene vida propia: oficio, motivo, miedo, alguien de confianza y una historia en tres recortes. Sus datos están en `CAST`, en `src/cast.js`, que es la única lista válida.

## Campos de una persona

| Campo | Qué es | Influye en la partida |
|---|---|---|
| `id`, `name` | Identificador y nombre | Sí, el identificador une todos los datos |
| `age`, `job`, `salary`, `belief` | Edad, oficio, salario y en qué cree | No, solo se leen en la ficha |
| `motive` | Por qué marcharía | Sí, decide qué argumento la convence |
| `mate` | Su persona de confianza | Sí, tenerla cerca reduce el miedo, y puede unirse con ella |
| `fear` | Su miedo concreto | Sí, decide qué situaciones la hacen dudar |
| `valor`, `activism` | Valores iniciales | Sí |
| `items` | Objetos que lleva | Sí, abren acciones |
| `why`, `hint`, `fearText` | Su motivo, una pista al hablar y lo que dice cuando duda | Texto |
| `story` | Tres recortes de su vida, para la ficha | Se descubren al [conversar](conversaciones.md) |
| `look` | Peinado, piel, ropa y complementos | Aspecto |

## Listas compartidas

- `FEARS`: cada miedo, con su nombre y la frase que lo calma.
- `MOTIVES`: los tres motivos y su argumento.
- `ITEMS`: los objetos y su uso.
- `NPC` y `REPLIES`: personajes fuera del reparto y respuestas comunes.

## Cómo se añade a alguien

Antes de escribir la ficha, se usa obligatoriamente la skill [Herbert Marcuse](../../../.claude/skills/herbert-marcuse/SKILL.md) y se registra su trazabilidad narrativa en la documentación, según [Herbert Marcuse y las personas de Manifiest](herbert-marcuse.md).

1. Se añade su ficha a `CAST` con todos los campos y tres recortes.
2. Su `fear`, su `motive` y sus `items` tienen que existir en las listas compartidas, y `mate` tiene que ser alguien del reparto.
3. Se coloca en un nivel, dentro de `src/levels.js`.
4. Se le escribe su [conversación](conversaciones.md), con la skill `ampliar-conversaciones`. Sin ella, las pruebas fallan.
5. Un miedo nuevo necesita además decir qué lo provoca, en la función `fearSource` de `src/sim.js`.

## Relacionado

- [Herbert Marcuse y las personas de Manifiest](herbert-marcuse.md): concepción y evolución de las personas del reparto.
- [Simulación](../tecnica/simulacion.md): cómo actúan el miedo y la duda.
- [Glosario](../vision/glosario.md): qué significa cada valor.
- [Dirección de arte](../arte/direccion-de-arte.md): cómo se ve cada persona.

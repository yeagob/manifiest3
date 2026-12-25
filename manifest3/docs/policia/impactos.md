---
titulo: Registro de golpes y heridas
resumen: Qué se apunta cada vez que alguien recibe un golpe, sea de la mani o de la policía, y para qué sirve cada dato.
estado: hecho
actualizado: 2026-12-25
codigo: [src/impactos.js, src/policia.js, src/mando.js]
skills: [ampliar-policia]
---
# Registro de golpes y heridas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Qué se apunta](#qué-se-apunta)
- [Cómo se apunta](#cómo-se-apunta)
- [Límites](#límites)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Cada golpe que alcanza a alguien queda en `s.impactos`, en orden. De ahí salen los informes de heridos: quien los hace solo lee la lista y no necesita conocer las armas.

## Qué se apunta

| Dato | Qué es |
|---|---|
| `a` | A quién alcanza: `bando` (`mani`, `policia` o `calle`) e `id` |
| `por` | Quién lo da, con los mismos datos. `null` si no fue nadie, como en una caída |
| `con` | `porra`, `escudo`, `pelota`, `gas`, `piedra`, `trasto`, `empujon`, `caida` o `fuego` |
| `grave` | 1, leve: sigue en la calle. 2, herida: cae. 3, grave: hospital |
| `zona` | `cabeza`, `ojo`, `torso`, `brazo`, `pierna` o `pulmones` |
| `orden` | `false` si un agente actuó sin que se lo mandaran |
| `graba` | Quién lo estaba grabando, o vacío |
| `n`, `t`, `x`, `y` | Número, segundo y sitio |

Una persona puede tener varios registros. Para contar heridos se agrupa por `a` y se mira el más grave.

## Cómo se apunta

`wound(s,p,{por,con,…})` hiere a alguien de la mani y lo apunta. Un golpe que no tumba a nadie se apunta con `impacto`. Si no se dice la zona, se elige sin gastar azar de la partida, para no cambiar lo que ocurre después.

## Límites

- Las criaturas nunca reciben golpes y no aparecen. No hay muertes.
- Se guardan los últimos 2000 golpes.

## Cómo se comprueba

Desde `manifest3`, `node --test tests/impactos.test.js`.

## Relacionado

- [Al mando de la policía](al-mando.md)
- [Táctica policial](tactica.md)

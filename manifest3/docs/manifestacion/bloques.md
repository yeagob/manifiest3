---
titulo: Bloques
resumen: Los tipos de bloque que forman la mani, qué aporta cada uno y qué datos definen un tipo nuevo.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/gente.js]
skills: [ampliar-bloques]
---
# Bloques

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Manifestación](INDICE.md)

**Contenido**

- [Qué aporta cada tipo](#qué-aporta-cada-tipo)
- [Datos de un tipo](#datos-de-un-tipo)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Un bloque es un grupo de gente que marcha junta, con nombre, consignas y una forma propia de comportarse. Los tipos están en `KINDS`, en `gente.js`.

## Qué aporta cada tipo

| Tipo | Zona | Qué lo distingue |
|---|---|---|
| Cabecera | Cabeza | Lleva la pancarta y decide el paso y la ruta |
| Batucada | Cuerpo | Da energía a quien tiene cerca y acelera el contagio de consignas |
| Familias | Cuerpo | Se apartan a la acera cuando sube la tensión |
| Vecindario | Cuerpo | Es el grueso de la mani y suma a quien mira |
| Gigantes y teatro | Cuerpo | Abren corros que devuelven energía |
| Sindicato y camión | Cuerpo | Desde su micro se oye a quien habla en toda la mani |
| Estudiantes | Cuerpo | Corean alto |
| [Maestras y maestros](maestros.md) | Cuerpo | Dan clases en la calle, que bajan la tensión |
| Bloque tapado | Cola | Levanta barricadas; su presencia sube la tensión |
| Gente del directo | Cola | Aparece si el directo tiene público suficiente |
| Cola y cuidados | Cola | Atiende a quien cae y avisa de los huecos |

Las capturas están en la [galería de bloques](../arte/galeria/bloques.md).

## Datos de un tipo

- `name`, `sector`, `chants` y `about`, en `KINDS`.
- Los objetos que lleva, en `DOTACION`. Se explica en [Equipo por grupo](../acciones/inventario/equipo-por-grupo.md).
- El vestuario, en `TIPOS`. Se explica en [Tipos de personaje](../arte/personajes/tipos.md).

Cada mani declara sus bloques en `LEVELS` con un tipo, un número de personas, un nombre propio y las personas con historia que van dentro. El resto se genera siempre igual a partir de su identificador.

## Relacionado

- [Zonas de la mani](zonas.md)
- [Grupos autónomos](grupos-autonomos.md)
- [Consignas y gritos](consignas-y-gritos.md)
- [Cómo es una mani real](investigacion.md)

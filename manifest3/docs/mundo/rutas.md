---
titulo: Rutas
resumen: El recorrido acordado, los desvíos, el objetivo y el premio de cada tramo, y el tráfico de la avenida.
estado: hecho
actualizado: 2026-12-24
codigo: [src/rutas.js]
skills: [ampliar-rutas]
---
# Rutas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Mundo](INDICE.md)

**Contenido**

- [Tramos de la mani final](#tramos-de-la-mani-final)
- [Tráfico](#tráfico)
- [Cómo se define un tramo](#cómo-se-define-un-tramo)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Una ruta es una lista de tramos. En algunos hay un cruce y la mani elige por dónde sigue. Solo una de las opciones está acordada con las autoridades. Se elige [pulsando la propia ruta en el plano](../interfaz/elegir-ruta.md).

## Tramos de la mani final

| Cruce | Opción | Acordada | Objetivo | Premio |
|---|---|---|---|---|
| Primero | El mercado | Sí | Dejar tres huellas | Bajan las vecinas de los portales |
| Primero | El instituto | No | Convencer a cinco personas | Bajan las vecinas de los portales |
| Segundo | La avenida | Sí | Que piten cinco coches | La noticia corre |
| Segundo | Los callejones | No | Levantar una barricada | La cola queda protegida |
| Segundo | La sede de Solaria | No | Teatro, gigantes o roda | Más apoyo y repercusión |

El recorrido sigue calles reales de València, de Plaça d'Espanya a Plaça de Tetuan. `MAPAS`, en `ciudades.js`, guarda los puntos y `vestir` añade a cada opción sus calles y cruces, sin mover nada del nivel. Los nombres son los de San Telmo. Las demás misiones también siguen calles reales: están en [Niveles desde mapas](niveles-desde-mapas.md#las-misiones).

Salirse de lo acordado sube la tensión y da repercusión. Los objetivos de tramo son opcionales. En las misiones de grupo hay un solo recorrido.

## Tráfico

En la avenida los coches siguen pasando hasta que alguien se planta en el cruce. Después quedan parados y se puede hablar con quien conduce.

## Cómo se define un tramo

Cada tramo tiene inicio, final y opciones. Cada opción tiene nombre, ambiente, si está acordada, objetivo y premio. Los ambientes son los de `THEMES`, en `levels.js`.

## Relacionado

- [Misiones por grupo](../historia/misiones/misiones-por-grupo.md)
- [Táctica policial](../policia/tactica.md)

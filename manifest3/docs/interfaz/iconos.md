---
titulo: Iconos
resumen: Los iconos recortados de las pantallas de la policía, los dibujos de equipo y vehículos y cómo se añade uno.
estado: hecho
actualizado: 2026-12-26
codigo: [src/iconos.js, src/policia.css]
skills: [mobile-friendly]
---
# Iconos

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [Tres clases](#tres-clases)
- [Dónde se usan](#dónde-se-usan)
- [Reglas](#reglas)
- [Cómo se añade uno](#cómo-se-añade-uno)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué es

Las pantallas de la policía se leen con dibujos antes que con palabras. Cada orden, sitio, estado, objetivo y consecuencia tiene un icono que parece recortado con tijeras, y cada objeto y vehículo sale con el dibujo que tiene en la calle.

![El reparto, con vehículos, agentes y equipo](../capturas/policia/turno-despliegue.jpg)

## Tres clases

| Función | Qué dibuja | De dónde sale |
|---|---|---|
| `ic` | Un icono de dos colores: el del texto y otro de acento | `DIBUJOS`, en `iconos.js` |
| `cosa` | Casco, escudo, porra, pelotas o gas | Los [objetos](../arte/personajes/INDICE.md) del juego |
| `coche` | Moto, coche, furgón y los demás | Los [vehículos](../policia/vehiculos.md) del juego |

## Dónde se usan

| Pantalla | Qué se ve sin leer |
|---|---|
| Preparación | Cada opción y lo que cambia al elegirla |
| Reparto | Una figura por agente, su equipo, sus vehículos y si faltan calles por cerrar |
| Calle | Dónde está cada equipo, qué hace y cómo está; cada orden y cada encargo |
| Agentes | Lo que lleva puesto cada cual |
| Vuelta al cuartel | Las tres marcas, los encargos cumplidos y las cifras |

## Reglas

- Un icono solo, sin texto, lleva siempre `aria-label` o `title`.
- Lo que se decide lleva también su rótulo. En móvil se acorta el texto de apoyo, no el rótulo.
- El acento cambia con `--ic`, para que se vea sobre crema, azul o amarillo.
- Los botones miden al menos 44 píxeles de lado.

## Cómo se añade uno

Se dibuja en una cuadrícula de 24 por 24, con trazos rectos y un poco torcidos, en `DIBUJOS`. La parte en `A` toma el color de acento y la parte en `C`, el del texto.

## Relacionado

- [Pantalla](pantalla.md)
- [Al mando de la policía](../policia/al-mando.md#la-pantalla)
- [Dirección de arte](../arte/direccion-de-arte.md)

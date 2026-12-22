---
titulo: Campañas
resumen: Cómo se encadenan varias manis, qué pasa de una a otra y cómo se avanza.
estado: hecho
actualizado: 2026-12-22
codigo: [src/biblioteca.js]
skills: []
---
# Campañas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Editor](INDICE.md)

**Contenido**

- [Cómo funciona](#cómo-funciona)
- [Archivos](#archivos)
- [Límites](#límites)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Una campaña es una lista de manis que se juegan en orden. En cada paso se decide qué grupo se lleva y qué se cuenta antes de empezar, igual que en la campaña principal.

## Cómo funciona

- **Guarda su propia copia de cada mani**, para que se pueda compartir entera. Si después se cambia la mani en la biblioteca, el editor lo avisa y ofrece usar la versión nueva.
- **Se avanza al terminar cada mani.** Si la marcha se disuelve, hay que repetirla.
- **Lo que pasa puede notarse en la siguiente.** Con esa opción activada se conservan el ánimo, la conciencia, la repercusión y lo vivido por la gente con nombre. Las reglas están en [Simulación](../tecnica/simulacion.md).
- **El avance queda en el dispositivo**, aparte de la campaña. Al acabarla vuelve al principio.

## Archivos

`src/biblioteca.js` guarda manis, campañas y avance en `localStorage`, con las claves `manifest3:manis`, `manifest3:campanas` y `manifest3:avance`, y hace el código y el archivo para compartir. `pasoTerminado`, en `src/editor.js`, decide qué viene después; lo llama `src/main.js` al cerrar una partida.

## Límites

El texto que se escribe en «Qué se cuenta antes» llega al juego en el contexto de la partida, `ctx.antes`. El juego todavía no lo muestra.

## Relacionado

- [Diseño del editor](diseno.md)
- [Formato de una mani](formato.md)
- [Capítulos](../historia/capitulos.md)

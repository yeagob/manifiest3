---
titulo: Compilar y probar
resumen: Órdenes para generar Jugar.html, pasar las pruebas, sacar capturas y rehacer la biblia de arte.
estado: hecho
actualizado: 2026-12-22
codigo: [build.mjs, package.json, tests/sim.test.js, tests/ruta.test.js, qa/play.mjs, qa/entregar.mjs, qa/capturas.mjs, docs/generar.mjs]
skills: [documentacion]
---
# Compilar y probar

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Producción](INDICE.md)

**Contenido**

- [Compilar](#compilar)
- [Probar](#probar)
- [Rehacer la biblia de arte](#rehacer-la-biblia-de-arte)
- [Comprobar la documentación](#comprobar-la-documentación)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Hace falta Node 24, y Chrome para las pruebas en navegador. No hay que instalar paquetes. Las órdenes de este apartado y del siguiente se ejecutan desde `manifest3`.

## Compilar

`npm run build` reúne `src` en un único archivo, `Jugar.html`, que se abre con doble clic y funciona sin conexión. Se detiene si un archivo pide un nombre que otro no exporta.

`npm run entregar` es la forma de publicar una versión: compila una copia aparte, la recorre en Chrome y solo sustituye `Jugar.html` si pasa las pruebas. Para pruebas propias, `node build.mjs prueba.html` compila sin tocar `Jugar.html`.

Con `Jugar.html#qa`, la consola tiene un objeto `qa` para ir directo a cualquier punto, por ejemplo `qa.mision('papel')`.

## Probar

| Orden | Qué comprueba |
|---|---|
| `npm test` | La simulación, todas las misiones, la mani final y las reglas de cada parte, sin navegador |
| `npm run qa` | El juego compilado en Chrome: teclado, ventanas, todas las misiones, tamaños de móvil y editor |
| `node qa/asambleas.mjs prueba.html` | Las [asambleas](../historia/asambleas.md) enteras en seis tamaños de pantalla |
| `npm run entregar` | Compila aparte, prueba en Chrome y solo sustituye `Jugar.html` si todo pasa |
| `node qa/sonido.mjs prueba.html <poca o mucha>` | Cuánto suena cada canal en Chrome, con poca gente o con miles |
| `node qa/capturas.mjs <sección>` | Rehace las capturas de la galería. Sin sección, las rehace todas |
| `node tests/balance.mjs <estilos>` | Resultado de partidas automáticas, para ajustar la dificultad |

Si Chrome está en otro sitio, se indica en la variable `CHROME`.

## Rehacer la biblia de arte

`node docs/generar.mjs img` saca las imágenes del juego actual y `node docs/generar.mjs pdf` compone el PDF.

## Comprobar la documentación

Desde `D:\Projects\Manifiest 2`, `node .claude/skills/documentacion/scripts/docs.mjs indices` rehace los índices y `node .claude/skills/documentacion/scripts/docs.mjs comprobar` busca lo que falta. Las reglas están en la [skill de documentación](../../../.claude/skills/documentacion/SKILL.md).

## Relacionado

- [Arquitectura](../tecnica/arquitectura.md)

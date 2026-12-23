---
titulo: Arquitectura
resumen: Qué hace cada archivo de src, cómo se reparten el trabajo y qué reglas sigue el código.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/main.js]
skills: []
---
# Arquitectura

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Técnica](INDICE.md)

**Contenido**

- [Las capas](#las-capas)
- [Un fotograma](#un-fotograma)
- [Guardado](#guardado)
- [Reglas del código](#reglas-del-código)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El juego separa lo que ocurre de lo que se ve. La simulación no conoce la pantalla y puede ejecutarse sin navegador; así se prueban partidas enteras de forma automática.

## Las capas

| Capa | Archivos | Documento |
|---|---|---|
| Datos | `src/cast.js`, `src/levels.js` | [Reparto](../personas/reparto.md), [Capítulos](../historia/capitulos.md) |
| Simulación | `src/sim.js` | [Simulación](simulacion.md) |
| Dibujo | `src/paper.js`, `src/puppet.js`, `src/scene.js` | [Dirección de arte](../arte/direccion-de-arte.md) |
| Sonido | `src/sonido.js`, `src/catalogo-sonido.js`, `src/oido.js`, `src/sintesis.js`, `src/coro.js`, `src/musicas.js` | [Sonido](../arte/sonido.md) |
| Cánticos grabados | `src/microfono.js`, `src/gentio.js`, `src/grabaciones.js` | [Cánticos grabados](../editor/canticos.md) |
| Interfaz | `src/pantalla.js`, `src/ui.js`, `src/control.js`, `src/ficha.js`, `src/mapa.js`, `src/pancarta.js`, `src/index.html`, `src/style.css` | [Interfaz](../interfaz/INDICE.md) |
| Entrada y bucle | `src/main.js` | Este documento |

Las dependencias van en un sentido: los datos no importan nada de las capas superiores, la simulación solo importa datos y `main.js` une el resto.

## Un fotograma

1. `src/control.js` recoge teclado, ratón y toques, y `src/main.js` los pide.
2. Avanza la simulación con `step`, siempre en pasos de 1/30 de segundo.
3. `src/scene.js` dibuja el estado.
4. `src/pantalla.js` actualiza lo que va por encima de la calle.

## Guardado

Se guarda en `localStorage`, con el prefijo `manifest3:`. `save` convierte el estado en texto y `load` rechaza las partidas de otra `VERSION` o con datos incoherentes. Si cambia la forma del estado, hay que subir `VERSION` en `src/sim.js`.

## Reglas del código

- Sin comentarios. Lo que haya que explicar se documenta aquí.
- Sin dependencias externas ni archivos descargados durante la partida.
- La simulación no usa el DOM, ni la hora del sistema, ni `Math.random`: el azar sale de `rnd`, para que una partida se pueda repetir.
- El empaquetador propio, `build.mjs`, entiende `import {…} from './x.js'`, `import * as X from './x.js'` y `export const` o `export function`. No admite otras formas.
- Todo archivo nuevo de `src` se declara en el campo `codigo` de un documento.

## Relacionado

- [Compilar y probar](../produccion/compilar-y-probar.md)
- [Decisiones](../vision/decisiones.md): el cambio a WebGL, a grandes multitudes y a móvil está pedido.

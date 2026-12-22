---
titulo: Movimiento a saltitos
resumen: Los personajes dejan de deslizarse y pasan a moverse a saltos, como recortes.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Movimiento a saltitos

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Proceso](../INDICE.md) › [Pasos](INDICE.md)

**Contenido**

- [Qué se buscaba](#qué-se-buscaba)
- [Cómo se hizo](#cómo-se-hizo)
- [Qué cambió y por qué](#qué-cambió-y-por-qué)
- [Imágenes](#imágenes)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué se buscaba

Santiago pidió que los personajes se movieran como en South Park: saltitos, brusquedad y ninguna interpolación, cada uno con su cadencia. También pidió huecos de calle para que la ciudad respire y casas que tapen el cielo.

## Cómo se hizo

`src/saltitos.js` deja a cada persona quieta hasta que se ha alejado una zancada y entonces la cambia de sitio de golpe. `src/fondos.js` abre las calles. El movimiento se comprueba con `node qa/webgl/movimiento.mjs <carpeta>` y las capturas se hacen con `node qa/webgl/capturas.mjs`. La tira reúne seis fotogramas seguidos, a 12 por segundo.

## Qué cambió y por qué

Antes las piernas pasaban por doce posturas y el cuerpo se deslizaba. Ahora hay dos posturas y un salto, con inclinación hacia un lado distinto cada vez. Las calles son de verdad en perspectiva y usan las casas vecinas.

## Imágenes

<!-- imagenes:inicio -->

5 imágenes, por orden.

| | | |
|---|---|---|
| [![zonas-calles-al-fondo](../imagenes/2026-12-22-1814-movimiento-a-saltitos/zonas-calles-al-fondo.jpg)](../imagenes/2026-12-22-1814-movimiento-a-saltitos/zonas-calles-al-fondo.jpg)<br>zonas-calles-al-fondo, 18:22 | [![zonas-edificios-altos](../imagenes/2026-12-22-1814-movimiento-a-saltitos/zonas-edificios-altos.jpg)](../imagenes/2026-12-22-1814-movimiento-a-saltitos/zonas-edificios-altos.jpg)<br>zonas-edificios-altos, 18:22 | [![movil-calles-al-fondo](../imagenes/2026-12-22-1814-movimiento-a-saltitos/movil-calles-al-fondo.jpg)](../imagenes/2026-12-22-1814-movimiento-a-saltitos/movil-calles-al-fondo.jpg)<br>movil-calles-al-fondo, 18:22 |
| [![zonas-mitad-de-la-mani-2](../imagenes/2026-12-22-1814-movimiento-a-saltitos/zonas-mitad-de-la-mani-2.jpg)](../imagenes/2026-12-22-1814-movimiento-a-saltitos/zonas-mitad-de-la-mani-2.jpg)<br>zonas-mitad-de-la-mani-2, 18:22 | [![saltitos-tira](../imagenes/2026-12-22-1814-movimiento-a-saltitos/saltitos-tira.jpg)](../imagenes/2026-12-22-1814-movimiento-a-saltitos/saltitos-tira.jpg)<br>saltitos-tira, 18:22 |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

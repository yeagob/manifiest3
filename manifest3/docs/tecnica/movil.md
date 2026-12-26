---
titulo: Requisitos de móvil
resumen: Qué tiene que cumplir todo lo que se ve para funcionar en móvil, y cómo se comprueba.
estado: hecho
actualizado: 2026-12-26
codigo: [qa/palanca.mjs]
skills: [mobile-friendly]
---
# Requisitos de móvil

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Técnica](INDICE.md)

**Contenido**

- [Qué se exige](#qué-se-exige)
- [Los tamaños](#los-tamaños)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Límites medidos](#límites-medidos)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El juego se maneja entero con el dedo, en vertical y en horizontal, desde 320 píxeles de ancho.

## Qué se exige

| Requisito | Cómo se consigue |
|---|---|
| Lo que se toca mide 44 píxeles o más | Variable `--toque` |
| Nada depende de pasar el ratón | Todo lo que sale al pasar por encima sale también al tocar |
| Nada queda bajo la muesca o la barra del sistema | Márgenes con `--st`, `--sr`, `--sb` y `--sl` |
| La página no se desplaza, amplía ni selecciona sin querer | `touch-action`, `overscroll-behavior` y `user-select` en `src/style.css` |
| Los botones no tapan a la gente | La pantalla mide el pie y la escena sube la calle con `v.abajo` |
| Los paneles largos se desplazan por dentro | `max-height` con `dvh` y `overflow:auto` |
| Se respeta «Reducir movimiento» | Sin transiciones |

## Los tamaños

| Disposición | Cuándo |
|---|---|
| Vertical | Hasta 760 píxeles de ancho, en vertical. Tarjeta y botones apilados abajo |
| Vertical bajo | Además, hasta 640 de alto. Se oculta la explicación del objetivo |
| Horizontal | Hasta 520 píxeles de alto, en horizontal. Todo lo de abajo cabe en una sola fila: la tarjeta en una tira, los huecos y el megáfono |
| General | El resto: tableta y ordenador |

En pantallas táctiles grandes, los botones pequeños de la disposición general también crecen a 44 píxeles.

## Cómo se comprueba

Desde `manifest3`, después de `node build.mjs`:

| Orden | Qué comprueba |
|---|---|
| `node qa/tamanos.mjs <tamaño> <carpeta>` | Capturas de cada pantalla, desbordes y botones pequeños. Tamaños: `pc`, `vert`, `hor`, `mini`, `tab` |
| `node qa/tactil.mjs` | Un recorrido con toques de verdad: caminar, arrastrar, pellizcar, DNI, ficha, mapa, saltos, gritos y teléfono |
| `node qa/fijadas.mjs <tamaño> <carpeta>` | Que no haya más de cuatro huecos y el megáfono, lo reciente, fijar con la chincheta y con el dedo, e interactuar. Usa `prueba.html` |
| `node qa/tiempo.mjs <tamaño> <carpeta>` | Las velocidades y que en pausa no cambie nada. Usa `prueba.html` |
| `node qa/llegada.mjs <tamaño> <carpeta>` | La distancia, el final en el mapa y los botones de parar y seguir. Usa `prueba.html` |
| `node qa/cruce.mjs <tamaño> <carpeta>` | Elegir la ruta en un cruce, por la línea y por el letrero. Usa `prueba.html` |
| `node qa/paneles.mjs <tamaño> <carpeta>` | Que todo se cierra al pinchar fuera sin caminar, el DNI, el cambio de persona y el objetivo destacado. Usa `prueba.html` |
| `node qa/palanca.mjs <tamaño> <carpeta>` | Caminar y correr con la palanca, elegir a ocho personas tocándolas entre la gente y volver con la cara del borde. Usa `prueba.html` |
| `node qa/teclado.mjs` | Teclado, paso del ratón y dar un objeto |

## Límites medidos

Las pruebas usan Chrome de escritorio imitando un móvil, con la tarjeta gráfica de un ordenador. No se ha probado en un teléfono real: falta medir ahí la fluidez, la batería y Safari de iPhone.

## Relacionado

- [Pantalla de juego](../interfaz/pantalla.md)
- [Dibujo en WebGL](dibujo-webgl.md)

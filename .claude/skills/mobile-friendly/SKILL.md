---
name: mobile-friendly
description: Cómo hacer que cualquier pantalla, panel, botón o gesto de Manifiest funcione igual de bien con el dedo que con el ratón, en móvil vertical, horizontal y tableta. Úsala SIEMPRE que se añada o cambie algo que se vea o se toque, al editar src/pantalla.js, src/ui.js, src/ficha.js, src/mapa.js, src/control.js, src/index.html o cualquier CSS del juego, y antes de dar por buena una captura.
---

# Que funcione en móvil

Lee antes `manifest3/docs/tecnica/movil.md`, que dice qué se exige y en qué tamaños cambia la disposición. Para lo que ya existe, `manifest3/docs/interfaz/INDICE.md`.

## Antes de añadir algo a la pantalla

Pregúntate en este orden y quédate con la primera respuesta que valga:

1. ¿Cabe en algo que ya se abre? Lo que se pide a otra gente va en «Pedir»; lo del móvil, en el teléfono; lo de una persona, en su ficha.
2. ¿Puede salir solo cuando sirve? Un botón que casi siempre está apagado no se enseña.
3. ¿Hace falta fijo? Entonces quita otro. Santiago ha pedido menos botones, no más.

## Añadir un botón o un panel

1. Escríbelo con `boton(accion, texto, detalle, clase, apagado)`, de `src/ficha.js`, o con un `<button data-a="…">`. No pongas escuchadores propios.
2. Atiende la acción en `accion`, en `src/pantalla.js`. Si cambia la partida, usa `hacer`; nunca toques el estado.
3. Dale `min-height:var(--toque)` y, si es un icono, también `min-width`. Un icono sin texto lleva `aria-label`.
4. Si es un panel sobre la calle, su posición suma `--m` y el margen seguro de ese lado. Si va arriba a la derecha, usa `--bajo-mapa` para quedar debajo del mapa. Si va encima de los botones, usa `--pie`. No tapes la palanca, que está abajo a la izquierda en pantallas táctiles.
5. Si puede crecer, `max-height` con `dvh`, `overflow:auto` y `overscroll-behavior:contain`.
6. Mira cómo queda en las reglas `@media` de vertical y de horizontal, al final de `src/style.css`. La horizontal es la más difícil: tiene unos 390 píxeles de alto.

## Añadir algo al pasar el ratón

El dedo no pasa por encima. Decide a la vez qué hace el toque:

- **Información breve:** el toque la enseña unos segundos.
- **Algo que lleva a otro sitio:** el primer toque elige y explica; un botón confirma.
- **Solo adorno:** ponlo dentro de `@media(hover:hover)`, para que no se quede pegado al tocar.

## Añadir un gesto

1. Va en `src/control.js`, con eventos `pointer`. Nada de `mouse` ni `touch`.
2. No quites los que hay: la palanca y tocar caminan, tocar dos veces corre, arrastrar mira y pellizcar acerca.
3. Todo gesto que no se adivine necesita también un botón o una línea en la ayuda, en `ayuda` de `src/ui.js`.
4. Apúntalo en `manifest3/docs/interfaz/controles.md`.

## Comprobar

Desde `manifest3`, tras `node build.mjs`. Las órdenes son independientes y se pueden lanzar a la vez:

    node qa/tamanos.mjs vert <carpeta>
    node qa/tamanos.mjs hor <carpeta>
    node qa/tamanos.mjs mini <carpeta>
    node qa/tamanos.mjs tab <carpeta>
    node qa/tamanos.mjs pc <carpeta>
    node qa/tactil.mjs
    node qa/teclado.mjs
    node qa/palanca.mjs vert <carpeta>
    node qa/paneles.mjs vert <carpeta>
    node qa/llegada.mjs vert <carpeta>

- [ ] `ancho` es igual que `vista`: nada desborda.
- [ ] `chicos` está vacío en todos los tamaños táctiles. En `pc` solo salen las caras de «Viene con».
- [ ] No hay errores y todo el recorrido dice BIEN.
- [ ] Has mirado las capturas: se ve a la gente, ningún texto se pisa y nada tapa lo que hay que tocar.
- [ ] Si has añadido una pantalla o un gesto, está en `qa/tamanos.mjs` o en `qa/tactil.mjs`.
- [ ] Las capturas que hayan cambiado se rehacen en `docs/capturas/interfaz` y `docs/capturas/movil`.

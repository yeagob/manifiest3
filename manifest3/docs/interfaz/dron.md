---
titulo: Dron
resumen: Cómo se vuela el dron en modo foto, qué mandos y filtros tiene y dónde se quedan sus fotos.
estado: hecho
actualizado: 2026-12-24
codigo: [src/dron.js, src/dron.css, src/filtros.js, src/vuelo.js, qa/dron.mjs]
skills: [ampliar-dron, mobile-friendly]
---
# Dron

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Cuándo se puede](#cuándo-se-puede)
- [Qué provoca](#qué-provoca)
- [Mandos](#mandos)
- [Filtros](#filtros)
- [Límites](#límites)
- [Cómo funciona](#cómo-funciona)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Durante una mani se puede tomar el control de un dron, volar sobre la calle y hacer fotos con filtros. El tiempo se para mientras se vuela y las fotos se quedan solo en la [Biblioteca](biblioteca.md) de quien juega.

![El dron sobre la cabeza de la mani, con los filtros abajo y el disparador a la derecha](../capturas/dron/volar.jpg)

## Cuándo se puede

En cualquier momento de una partida, salvo al llevar a la policía en «El turno de Ferrer», desde «Menú» › «Dron» o con la tecla V. No hace falta llevar a nadie en concreto ni ningún objeto. Se empieza delante de la pancarta, a poca altura.

## Qué provoca

Nada en la partida: no da puntos, no cuenta como foto de prensa y no puede ser portada. Para eso está [Fotografiar](../acciones/fotografiar.md).

## Mandos

| Qué se quiere | Dedo | Ratón y teclado |
|---|---|---|
| Moverse | El círculo de la izquierda | WASD, con Mayúsculas para ir más deprisa |
| Subir y bajar | Las dos flechas junto al disparador | E y Q, o las flechas |
| Mirar | Arrastrar | Arrastrar, o las flechas del teclado |
| Acercar | Pellizcar | Rueda |
| Hacer la foto | El botón rojo | El botón rojo, Espacio o Intro |
| Cambiar de filtro | La tira de abajo | La tira, o los números |
| Salir | «Volver» | «Volver», Escape o V |

## Filtros

Papel, Diario, Archivo, Cartel, Tinta roja y Noche. Lo que se ve al volar es lo que sale en la foto. El navegador recuerda el último que se usó.

## Límites

- El dron no sale de la calle ni pasa de la altura de un segundo piso. Tampoco mira en vertical hacia abajo: las personas son recortes planos y desde arriba no se verían.
- La foto mide 1280 píxeles por su lado largo y tiene la forma de la pantalla.
- Con «Reducir movimiento», el dron no se balancea ni hay destello.

## Cómo funciona

`crearDron`, en `src/dron.js`, mueve la cámara y escribe `v.giro` con `dron:true`: es la [vista de 360 grados](../tecnica/dibujo-webgl.md#vista-de-360-grados) sin ninguna persona detrás. `src/vuelo.js` guarda los límites y los encuadres, que comparte con el [vídeo de la mani](../historia/video-de-la-mani.md). `src/filtros.js` guarda los filtros: en pantalla se aplican con CSS y en la foto se calculan punto a punto, para que salgan también donde el navegador no filtra lienzos.

## Cómo se comprueba

Desde `manifest3`, `node qa/dron.mjs <carpeta> pc|vert|hor prueba.html <misión>` vuela, hace una foto con cada filtro, abre la biblioteca y ve el vídeo entero.

## Relacionado

- [Biblioteca](biblioteca.md)
- [Vídeo de la mani](../historia/video-de-la-mani.md)
- [Controles](controles.md)
- [Capturas del dron](../arte/galeria/dron.md)

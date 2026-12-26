---
titulo: A quién llevas
resumen: Cómo se distingue siempre a quien se maneja: silueta que se ve a través de la gente y su cara de papel sobre la cabeza.
estado: hecho
actualizado: 2026-12-26
codigo: [src/escena.js, src/gl.js, src/marcas.js, src/pantalla.js]
skills: []
---
# A quién llevas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Silueta](#silueta)
- [La cara de papel](#la-cara-de-papel)
- [Cómo funciona](#cómo-funciona)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

A quien se maneja se le ve siempre, aunque tenga delante gente, banderas, coches o policía. Dos señales lo consiguen: su silueta, que atraviesa lo que la tapa, y su cara en un papel rojo sobre la cabeza.

![Un hombre con boina, en mitad de la cabecera, con la silueta recortada y el indicador rojo](../capturas/zonas/a-quien-llevas.jpg)

## Silueta

- Un borde de papel crema rodea a la persona y lo que lleva en la mano.
- Donde algo la tapa, se la ve casi entera a través. Donde nada la tapa, se ve igual que siempre.
- Cambia de postura a la vez que la persona, a [saltitos](../arte/movimiento.md).

No aparece en las fotos ni en la vista de 360 grados.

## La cara de papel

![La cara de Eli en el borde de la pantalla, porque queda fuera de la vista](../capturas/movil/lejos-de-ti.jpg)

Es el mismo retrato de la tarjeta, enmarcado en rojo, con una punta que señala la cabeza. Siempre mide lo mismo, por mucho que se aleje la vista, y nada de la pantalla se dibuja encima.

Si la persona queda fuera de la vista, la cara espera en el borde de ese lado y señala hacia ella. Al tocarla, la cámara vuelve.

Donde no hay botones, como en las escenas de fondo, en su lugar se dibuja un papel rojo doblado que apunta a la cabeza y se balancea en cuatro golpes.

Los bocadillos que caerían encima de la persona o de su cara se suben hasta dejarlos libres.

La flecha amarilla es otra cosa: señala a quien hay que ir. Está en [Aprender a jugar](aprender-a-jugar.md).

## Cómo funciona

`silueta` en `src/gl.js` dibuja a la persona sola en una textura aparte y la pega encima de la calle con el borde alrededor. Como va en el mismo sitio, solo se nota donde algo la tapaba. `resaltar`, `senalar` y `hueco`, en `src/escena.js`, deciden dónde va cada cosa. El recorte del papel doblado está en `src/marcas.js`, y la cara la coloca `soy`, en `src/pantalla.js`.

## Relacionado

- [Pantalla de juego](pantalla.md)
- [Dibujo en WebGL](../tecnica/dibujo-webgl.md)
- [Decisiones de Santiago](../vision/decisiones.md)

---
titulo: A quién llevas
resumen: Cómo se distingue siempre a quien se maneja: silueta que se ve a través de la gente e indicador de papel sobre la cabeza.
estado: hecho
actualizado: 2026-12-22
codigo: [src/escena.js, src/gl.js, src/marcas.js]
skills: []
---
# A quién llevas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Silueta](#silueta)
- [Indicador](#indicador)
- [Cómo funciona](#cómo-funciona)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

A quien se maneja se le ve siempre, aunque tenga delante gente, banderas, coches o policía. Dos señales lo consiguen: su silueta, que atraviesa lo que la tapa, y un indicador de papel rojo sobre su cabeza.

![Un hombre con boina, en mitad de la cabecera, con la silueta recortada y el indicador rojo](../capturas/zonas/a-quien-llevas.jpg)

## Silueta

- Un borde de papel crema rodea a la persona y lo que lleva en la mano.
- Donde algo la tapa, se la ve casi entera a través. Donde nada la tapa, se ve igual que siempre.
- Cambia de postura a la vez que la persona, a [saltitos](../arte/movimiento.md).

No aparece en las fotos ni en la vista de 360 grados.

## Indicador

Es un papel rojo doblado, con borde crema, que apunta a la cabeza. Se balancea en cuatro golpes, sin suavizar. Con la opción de menos movimiento se queda quieto. Tiene un tamaño mínimo, para que en el móvil y con la vista alejada se siga viendo.

Los bocadillos que caerían encima de la persona o del indicador se suben hasta dejarlos libres.

La flecha amarilla es otra cosa: señala a quien hay que ir. Está en [Aprender a jugar](aprender-a-jugar.md).

## Cómo funciona

`silueta` en `src/gl.js` dibuja a la persona sola en una textura aparte y la pega encima de la calle con el borde alrededor. Como va en el mismo sitio, solo se nota donde algo la tapaba. `resaltar`, `senalar` y `hueco`, en `src/escena.js`, deciden dónde va cada cosa. El recorte del indicador está en `src/marcas.js`.

## Relacionado

- [Pantalla de juego](pantalla.md)
- [Dibujo en WebGL](../tecnica/dibujo-webgl.md)
- [Decisiones de Santiago](../vision/decisiones.md)

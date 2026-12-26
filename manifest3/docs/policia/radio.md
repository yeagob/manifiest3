---
titulo: La radio
resumen: Cómo se dirige desde la central: las órdenes que se dan, lo que responden los equipos y las llamadas que hay que contestar.
estado: hecho
actualizado: 2026-12-26
codigo: [src/llamadas.js]
skills: [ampliar-policia]
---
# La radio

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [Las órdenes](#las-órdenes)
- [Las llamadas](#las-llamadas)
- [Cómo se ve](#cómo-se-ve)
- [Cómo se añade una llamada](#cómo-se-añade-una-llamada)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué es

La policía se dirige desde la central y todo pasa por la radio. Se elige un equipo, se le da una orden, la orden se oye y el equipo responde. Los equipos también llaman, y hay que contestar.

![Soto llama y hay tres respuestas](../capturas/policia/radio-llamada.jpg)

## Las órdenes

Cada orden sale escrita en azul, como la dice la central, y un momento después contesta el equipo con su cara. Lo que contesta depende de cómo está: con miedo, con rabia, con cansancio o sin novedad. En amarillo habla Delegación.

Al pulsar los mensajes se abre el diario, con todo lo que se ha dicho y la consigna de la [preparación](preparacion.md).

## Las llamadas

| Tipo | De qué trata |
|---|---|
| Cuidado | Alguien quiere cruzar, un niño perdido, una mujer mareada, medicinas que llevar |
| Vigilancia | Cuántos son, carteles, una pintada, una periodista |
| Seguimiento | Un vecino que grita desde el balcón, un puesto en medio |
| Tu gente | Cansancio, insultos, un primo que va en la mani |
| Delegación | Prisas y cosas que no quieren poner por escrito |

Cada llamada tiene tres respuestas con su icono. No hay una buena: lo que tranquiliza a la calle puede cansar a los agentes o molestar a Delegación. Lo que pasa se cuenta por la radio.

Hay unos segundos para contestar, con una barra que baja. Si se agotan, el equipo decide solo según la actitud que se le pidió: con calma, con firmeza o con dureza.

## Cómo se ve

En ordenador la llamada sale en el centro, sobre las órdenes, y la radio a la izquierda. En móvil, mientras hay una llamada, las órdenes se apartan para que no se pulse otra cosa.

![En vertical](../capturas/policia/radio-vertical.jpg)

![En horizontal](../capturas/policia/radio-horizontal.jpg)

Suena un [chasquido de radio](../arte/sonido.md) al hablar y al recibir una llamada.

## Cómo se añade una llamada

En `llamadas.js`, dentro de `LLAMADAS`: el tipo, quién llama (`detras`, `delante`, `cruce` o `delegacion`), lo que dice y tres opciones con icono, rótulo, frase de la central, respuesta y efectos. Después se pone en `llaman`, en el servicio de `levels.js`, con el punto del recorrido en que sale. La prueba falla si falta algo.

Suposición: las llamadas, sus respuestas y los segundos para contestar los ha propuesto Claude.

## Relacionado

- [Al mando de la policía](al-mando.md)
- [Campaña de la policía](campana.md)
- [Iconos](../interfaz/iconos.md)

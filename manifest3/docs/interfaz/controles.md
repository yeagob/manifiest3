---
titulo: Controles
resumen: Cómo se maneja el juego con el dedo, el ratón y el teclado, y qué equivale a qué.
estado: hecho
actualizado: 2026-12-26
codigo: [src/control.js, src/palanca.js, src/sim.js, src/lona.js, qa/palanca.mjs]
skills: [mobile-friendly]
---
# Controles

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Dedo y ratón](#dedo-y-ratón)
- [Elegir entre la gente](#elegir-entre-la-gente)
- [La palanca](#la-palanca)
- [Caminar con la mani](#caminar-con-la-mani)
- [Teclado](#teclado)
- [Límites](#límites)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Se selecciona y se maneja a una sola persona. Todo lo que hace el ratón se puede hacer con el dedo, y ningún gesto es la única forma de hacer algo importante salvo mover la cámara.

## Dedo y ratón

| Qué se quiere | Dedo | Ratón |
|---|---|---|
| Caminar | La [palanca](#la-palanca), o tocar el suelo | Clic en el suelo |
| Correr | Llevar la palanca más allá de su borde, o tocar dos veces el suelo | Doble clic |
| Ver quién es alguien | Tocarle: sale abajo | Pasar por encima, o clic para que salga abajo |
| Manejar a alguien de tu grupo | Tocar su cara en la tarjeta, o a esa persona dos veces | Igual, con clic |
| Interactuar con alguien | Tocarle y elegir «Interactuar» | Clic y «Interactuar» |
| Hacer algo con una [cosa de la calle](cosas-de-la-calle.md) | Tocarla, o tocar su marca, y elegir | Igual, con clic |
| [Usar](cosas-de-la-calle.md#usar-lo-que-se-lleva) lo que se lleva | Tocar el objeto en la tarjeta y, si hace falta, elegir dónde | Igual, con clic |
| [Lanzar](cosas-de-la-calle.md#lanzar-apuntando) una piedra o una botella | Tocarla en la tarjeta, arrastrar para apuntar y «Lanzar» | Clic en ella, mover para apuntar y clic |
| Mirar en [primera persona](primera-persona.md) | El botón «Primera persona», o tocar a quien se maneja | Igual |
| Volar el [dron](dron.md) | «Menú» › «Dron» | Igual, o V |
| [Fijar](pantalla.md#órdenes-a-mano) un botón de abajo | Dejarlo apretado | Su chincheta |
| Mirar otra parte de la calle | Arrastrar | Arrastrar |
| Acercar o alejar | Pellizcar | Rueda |
| Dar algo a alguien de tu gente | Arrastrar el objeto desde la tarjeta hasta esa persona, y confirmarlo | Igual |
| Leer la pancarta | Tocarla | Pasar por encima |
| Cerrar lo que esté abierto | Tocar fuera | Clic fuera, o Escape |
| Ampliar el mapa | Tocarlo | Pasar por encima, o clic |

Con algo abierto, el primer clic en la calle solo lo cierra: no hace caminar. Tocar a otra persona sí la elige directamente.

Al mirar a otro lado, la [cara de papel](a-quien-llevas.md#la-cara-de-papel) de quien se maneja espera en el borde de la pantalla y tocarla devuelve la cámara. Con ratón hay además un botón que lo dice. La cámara no pasa de 24 metros por segundo al arrastrar; para ir lejos se salta desde el [mapa](mapa.md).

## Elegir entre la gente

La persona tocada es la que estaba bajo el dedo al apoyarlo, aunque al levantarlo haya dado un paso. Se admite un error de 14 píxeles alrededor de cada cuerpo, pero gana quien está justo debajo del dedo. A quien se elige se le ve el borde dorado hasta que se cierra su panel.

## La palanca

![La palanca llevada a la izquierda, con Consuelo entre la gente](../capturas/movil/palanca.jpg)

Es un círculo de papel, abajo a la izquierda, que sale solo en pantallas táctiles. Sirve para moverse entre mucha gente sin tener que acertar en un trozo de suelo libre.

- Se arrastra hacia donde se quiere ir. Al soltarla, se para.
- Pasado el borde, el círculo se pone dorado y se corre.
- Al usarla, la cámara vuelve con quien se maneja.
- Se esconde en pausa y con cualquier panel abierto.

Es una propuesta de Claude a partir de una sugerencia de Santiago, y está a prueba. El tamaño y los límites son `RADIO`, `MUERTA` y `CORRE`, en `src/palanca.js`.

## Caminar con la mani

Cuando la mani anda, quien se maneja anda con ella sin tocar nada y conserva su sitio. Un clic o una tecla mandan siempre: al soltar, espera `ESPERA` segundos y vuelve a acompañar. Tras gritar «¡Vamos!» no espera. No se mueve solo mientras habla, baila o pone música, ni si su bloque está parado.

Si se aleja de su bloque, aparece «Volver con tu grupo».

## Teclado

| Tecla | Qué hace |
|---|---|
| WASD o flechas, con Mayúsculas para correr | Caminar |
| 1 a 9 · Esc | En una conversación, elegir respuesta y dejarla |
| E | Interactuar con lo elegido. Sin nada elegido, [primera persona](primera-persona.md) |
| X | Coger lo que haya en el suelo |
| 1, 2, 3, 4 | Los huecos de la [barra](pantalla.md#pocos-botones). Al elegir dónde usar algo, los tres primeros sitios |
| G | Pedir |
| F | Que venga o vuelva el grupo |
| R | Volver con tu grupo |
| Q | Manejar a la siguiente persona del grupo |
| C | DNI de quien se maneja |
| M | Mapa |
| Espacio | Saltar |
| P | [Parar el tiempo](pantalla.md#controles-de-tiempo) para mirar, y seguir |
| V | Volar el [dron](dron.md) y hacer fotos |
| Escape | Cancelar lo que se está eligiendo, cerrar lo que haya abierto y, si no hay nada, el menú |
| H | Ayuda |

Saltar no tiene gesto táctil. Es un adorno y no cambia nada de la partida.

## Límites

- Se considera arrastre a partir de 12 píxeles con el dedo y 7 con el ratón.
- Un segundo toque cuenta como doble si llega antes de 330 milisegundos y a menos de 30 píxeles.

## Relacionado

- [Pantalla de juego](pantalla.md)
- [Requisitos de móvil](../tecnica/movil.md)

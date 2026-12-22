---
titulo: Controles
resumen: Cómo se maneja el juego con el dedo, el ratón y el teclado, y qué equivale a qué.
estado: hecho
actualizado: 2026-12-22
codigo: [src/control.js, src/sim.js, src/lona.js]
skills: [mobile-friendly]
---
# Controles

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Dedo y ratón](#dedo-y-ratón)
- [Caminar con la mani](#caminar-con-la-mani)
- [Teclado](#teclado)
- [Límites](#límites)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Se selecciona y se maneja a una sola persona. Todo lo que hace el ratón se puede hacer con el dedo, y ningún gesto es la única forma de hacer algo importante salvo mover la cámara.

## Dedo y ratón

| Qué se quiere | Dedo | Ratón |
|---|---|---|
| Caminar | Tocar el suelo | Clic en el suelo |
| Correr | Tocar dos veces el suelo | Doble clic |
| Ver quién es alguien | Tocarle | Pasar por encima, o clic para tener sus botones |
| Llevar a alguien de tu grupo | Tocarle dos veces, o «Manejar a…» | Doble clic, o «Manejar a…» |
| Mirar otra parte de la calle | Arrastrar | Arrastrar |
| Acercar o alejar | Pellizcar | Rueda |
| Dar algo a alguien de tu gente | Arrastrar el objeto desde la tarjeta hasta esa persona, y confirmarlo | Igual |
| Leer la pancarta | Tocarla | Pasar por encima |
| Ampliar el mapa | Tocarlo | Pasar por encima, o clic |

Al mirar a otro lado aparece un botón para volver con quien se maneja. La cámara no pasa de 24 metros por segundo al arrastrar; para ir lejos se salta desde el [mapa](mapa.md).

## Caminar con la mani

Cuando la mani anda, quien se maneja anda con ella sin tocar nada y conserva su sitio. Un clic o una tecla mandan siempre: al soltar, espera `ESPERA` segundos y vuelve a acompañar. Tras gritar «¡Vamos!» no espera. No se mueve solo mientras habla, baila o pone música, ni si su bloque está parado.

Si se aleja de su bloque, aparece «Volver con tu grupo».

## Teclado

| Tecla | Qué hace |
|---|---|
| WASD o flechas, con Mayúsculas para correr | Caminar |
| E | Hablar o ayudar a quien está cerca |
| 1, 2, 3 | Las acciones de abajo |
| G | Pedir |
| F | Que venga o vuelva el grupo |
| Q | Llevar a la siguiente persona del grupo |
| R | Volver con tu grupo |
| C | DNI de quien se maneja |
| M | Mapa |
| Espacio | Saltar |
| P o Escape | Pausa. Escape cierra antes lo que haya abierto |
| H | Ayuda |

Saltar no tiene gesto táctil. Es un adorno y no cambia nada de la partida.

## Límites

- Se considera arrastre a partir de 12 píxeles con el dedo y 7 con el ratón.
- Un segundo toque cuenta como doble si llega antes de 330 milisegundos y a menos de 30 píxeles.

## Relacionado

- [Pantalla de juego](pantalla.md)
- [Requisitos de móvil](../tecnica/movil.md)

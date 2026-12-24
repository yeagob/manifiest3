---
titulo: Aprender a jugar
resumen: Cómo se enseña cada control en su momento: la guía de cada objetivo, la flecha, el botón resaltado y las piezas que se van abriendo.
estado: hecho
actualizado: 2026-12-24
codigo: [src/guia.js, src/pantalla.js, src/style.css, src/etapas.js]
skills: [ampliar-misiones, mobile-friendly]
---
# Aprender a jugar

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Qué se ve](#qué-se-ve)
- [Qué se aprende haciendo](#qué-se-aprende-haciendo)
- [Cómo acaba la primera mani](#cómo-acaba-la-primera-mani)
- [Qué es opcional](#qué-es-opcional)
- [Cómo echa a andar](#cómo-echa-a-andar)
- [Qué se abre y cuándo](#qué-se-abre-y-cuándo)
- [Cómo funciona](#cómo-funciona)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Durante las cinco misiones de la progresión, la pantalla enseña cada control cuando hace falta por primera vez y no antes.

## Qué se ve

- **El panel del objetivo**, que parpadea en amarillo: doce segundos al empezar la mani y tres con cada objetivo nuevo. El tiempo no corre con un panel abierto. Quien pide menos movimiento lo ve en amarillo, sin parpadeo.
- **La frase del gesto**, bajo el objetivo. Dice qué pulsar con ratón o qué tocar con el dedo.
- **Una flecha amarilla** sobre la persona a la que hay que ir. Si está fuera de la pantalla, señala hacia su lado.
- **El botón que toca**, en amarillo y moviéndose a saltitos. Si está dentro de un panel cerrado, se resalta antes el que lo abre.
- **El objeto que toca**, en la tarjeta. Pincharlo lo [usa](cosas-de-la-calle.md#usar-lo-que-se-lleva): el personaje va solo hasta el sitio.
- **Las marcas** sobre lo que se puede usar en la calle. Valen en todas las misiones, también fuera del tutorial.

## Qué se aprende haciendo

Cada objetivo enseña un gesto que después sirve para todo.

| Misión | Gesto |
|---|---|
| La víspera | Pinchar en los panfletos: el personaje va a la acera y los reparte |
| Papel y cola | Pinchar en los carteles y elegir una pared. El segundo invita a probar otro sitio, como un contenedor o una valla |
| El compás | Pinchar en el tambor cambia el ritmo |
| La fila azul | Arrastrar un objeto hasta alguien se lo da |
| [El desalojo](../historia/misiones/el-desalojo.md) | La primera frase dice que no se avanza y que lo marcado se puede usar |

Si quien se maneja no lleva lo que hace falta, se resalta en la tarjeta la cara de alguien de su grupo que sí lo lleva y la frase dice que se pulse para manejarle.

## Cómo acaba la primera mani

La mani se para en la plaza de la Vila porque lo pide quien juega, y allí se hacen los tres cánticos.

1. **Parar.** Al entrar en la plaza, el objetivo pide «¡Parad!». La barra avanza según el trozo de plaza que se ha pasado. Pararse antes no cuenta: hay que volver a pedir «¡Vamos!».
2. **Cantar.** Cada petición hace un cántico entero. No se repite ninguno: los hechos salen marcados en «Pedir». Si la mani se mueve a mitad, ese cántico no cuenta. El tercero acaba en ovación.
3. **El círculo.** Mientras la mani está parada en la plaza, todo el grupo rodea a Mónica, salvo las dos personas que sujetan la pancarta. Si maneja otra persona y se aleja, el círculo la espera.

Si la cabeza sale de la plaza sin haber terminado, la partida acaba en «Os habéis pasado de largo» y hay que repetirla.

La plaza es el campo `parar` del nivel, y quién va en el centro, `centro`. `meta(s)`, en `src/nucleo.js`, dice cuánto falta para llegar. Mientras suena un cántico existe `s.cancion`, con `t`, `dur`, `ch` y `fin`, y los terminados quedan en `s.cantados`.

## Qué es opcional

- **La cacerola.** Eli la lleva desde el principio y tiene su botón. Se puede tocar o dársela a Mónica antes de pasar a manejarla.
- **Cantar por el camino.** Al empezar solo hay murmullo. Quien oye un cántico o una cacerolada desde la acera puede unirse; se suman hasta dos grupos. Es el campo `oyentes`.
- **La música.** Marcos lleva un radiocasete y se le puede pedir, en «Pedir», que lo ponga o lo quite.

## Cómo echa a andar

Tras «¡Vamos!», el grupo deja lo que estaba haciendo y se junta durante dos segundos antes de arrancar. Vale para las manis con `calma`. En esta mani hay un solo agente, por la acera del fondo, para que no tape al grupo.

## Qué se abre y cuándo

| Misión | Al llegar al objetivo | Aparece |
|---|---|---|
| Cuatro gatos | Acércate a Mónica | Lo que lleva cada persona y la cacerola |
| | Ponte en el lugar de Mónica | Las caras de «Viene con», para cambiar de persona |
| | Pide a tu gente que eche a andar | «Pedir», solo con «¡Vamos!» y la música |
| | El mismo | El mapa, con el recorrido |
| | Haced el recorrido hasta la plaza de la Vila | «¡Parad!», las consignas, el reloj de los controles de tiempo y «Volver con tu grupo», si te alejas |
| La víspera | Pon la mani en marcha | Energía, miedo, activismo y valor |
| | Reparte panfletos en la acera | El botón de repartir panfletos |
| Papel y cola | Pega dos carteles | Las demás acciones de cada persona en la barra y los avisos de redes |
| | Pide a tu gente que venga contigo | Lo que se le pide a su grupo |
| El compás | Cambia el ritmo de la batucada | «¡Ruido!» |
| La fila azul | Sube al micro del camión | Los demás gritos: corred y sentaos |

Lo que se abre sigue abierto en las misiones siguientes. En las misiones fuera de la progresión, en el editor y en compañía está todo desde el principio.

## Cómo funciona

Todo está en `src/guia.js`. `GUIAS` tiene la frase, el botón y la persona de cada objetivo; puede ser una función si la frase depende de lo que pasa, como cuando la mani está parada. `ABRE` dice en qué objetivo se presenta cada pieza. `guia(s)` y `abierto(s,pieza)` son lo que lee `src/pantalla.js`, que dibuja la flecha y esconde lo cerrado. Las teclas de lo que está cerrado tampoco responden.

Lo que se lleva no se cierra nunca: el DNI, el móvil y los demás objetos se usan desde la primera mani. Tampoco el botón «Primera persona». El megáfono abre «Pedir», así que hasta que se enseña responde que hará falta al echar a andar.

Una pieza que no aparece en `ABRE` se ve siempre.

## Relacionado

- [Misiones por grupo](../historia/misiones/misiones-por-grupo.md)
- [Cosas de la calle](cosas-de-la-calle.md)
- [Pantalla de juego](pantalla.md)
- [Capturas de la progresión](../arte/galeria/progresion.md)

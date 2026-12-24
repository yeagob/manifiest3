---
titulo: DNI de una persona
resumen: El único panel que cuenta quién es alguien. Quién lo enseña, qué se lee y qué pasa con quien no lleva el documento.
estado: hecho
actualizado: 2026-12-24
codigo: [src/ficha.js, src/documento.js]
skills: [mobile-friendly]
---
# DNI de una persona

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Con quién se puede abrir](#con-quién-se-puede-abrir)
- [La etiqueta](#la-etiqueta)
- [El panel](#el-panel)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El DNI y la ficha son el mismo panel: arriba, el documento; debajo, todo lo demás que se sabe de esa persona.

## Con quién se puede abrir

| Quién | Qué ofrece su etiqueta |
|---|---|
| Alguien de tu grupo | «Interactuar», «Manejar a…» con su nombre y «DNI» |
| Quien manejas | «Primera persona» y «DNI» |
| El resto de la gente | Solo «Interactuar» |

Quién es de tu grupo lo dice `mine(s, p)`, en `src/nucleo.js`. `tuya`, en `src/ficha.js`, añade a la persona que se maneja, y es la única comprobación de la pantalla.

## La etiqueta

Al tocar a alguien sale una etiqueta sobre su cabeza con el nombre, los iconos y el texto de [lo que hace](estados.md), y sus botones. «Interactuar» lleva a quien se maneja hasta allí y empieza la conversación. Cambia a «Ayudar», «Escuchar» o «Rodear» según lo que le pase.

También la tienen la capitana, Darío, quien conduce un coche parado y las [cosas de la calle](cosas-de-la-calle.md), que ofrecen directamente lo que se puede hacer. Si no sirven para nada, pinchar en ellas hace caminar, salvo en una mani tranquila, donde lo dicen.

«Manejar a…» cambia de persona. Lo confirman un aviso con su cara, «Ahora manejas a…», y la tarjeta de abajo, que siempre dice «Manejas a» encima del nombre. El aviso sale también si el cambio lo provoca una tecla o la propia partida.

Si esa persona no quiere hablar ahora, la etiqueta lo dice con sus palabras y no sale el botón. Los motivos están en `src/trato.js`.

## El panel

De arriba abajo: el documento, que se gira para ver el dorso; bloque y estado; energía, valor, activismo y miedo; lo que lleva; las pistas en las que se ha fijado el jugador; con quién viene; por qué lucha, qué teme y su historia, que se descubren hablando. Los botones de manejar y de volver a la calle quedan siempre a la vista abajo.

Quien no lleva el [documento](../acciones/inventario/dni.md) tiene el mismo panel, con su retrato, su edad y su oficio, y la frase «No lleva el DNI encima».

Al tocar un objeto en la ficha se ve para qué sirve, con el botón «Usar» si se puede. Para darlo se arrastra desde la tarjeta de abajo hasta la persona. Solo quien se maneja puede dar o dejar algo en el suelo. Las reglas están en [Inventario](../acciones/inventario/INDICE.md).

En la tarjeta de abajo, tocar un objeto lo [usa](cosas-de-la-calle.md#usar-lo-que-se-lleva). Si esa persona no puede usarlo, abre el panel por ese objeto. El móvil abre el [teléfono](telefono.md).

## Relacionado

- [Pantalla de juego](pantalla.md)
- [Inventario](../acciones/inventario/INDICE.md)

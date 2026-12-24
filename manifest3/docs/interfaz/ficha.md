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
- [La persona elegida](#la-persona-elegida)
- [El panel](#el-panel)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El DNI y la ficha son el mismo panel: arriba, el documento; debajo, todo lo demás que se sabe de esa persona.

## Con quién se puede abrir

| Quién | Qué ofrece al elegirle |
|---|---|
| Alguien de tu grupo | «Interactuar» y «Ver», que da paso a «Manejar a…» y «DNI» |
| Quien manejas | «Primera persona» y «DNI» |
| El resto de la gente | «Interactuar» y «Ver», sin DNI |

Quién es de tu grupo lo dice `mine(s, p)`, en `src/nucleo.js`. `tuya`, en `src/ficha.js`, añade a la persona que se maneja, y es la única comprobación de la pantalla.

## La persona elegida

Al tocar a alguien, su cara, su nombre, lo que hace y sus cuatro barras salen abajo, junto a la tarjeta de quien se maneja. Sobre su cabeza quedan solo el nombre y los [iconos](estados.md), para no tapar la mani. Se cierra con la ×, con Escape o pinchando en la calle.

| Botón | Qué hace |
|---|---|
| «Ver» | Despliega ahí mismo en qué bloque va y si va por su cuenta, con quién viene, todo lo que está haciendo y, si ya lo ha contado, por qué lucha y qué teme. Con alguien de tu grupo salen además «Manejar a…» y «DNI» |
| «Interactuar» | Lleva a quien se maneja hasta allí y empieza la conversación. Cambia a «Ayudar», «Escuchar» o «Rodear» según lo que le pase |

En los móviles, mientras «Ver» está abierto, las barras de esa persona se esconden para que quepa todo.

Quien mira desde la acera no tiene barras. Si alguien no quiere hablar ahora, lo dice con sus palabras y no sale «Interactuar». Los motivos están en `src/trato.js`.

La capitana, Darío, quien conduce un coche parado y las [cosas de la calle](cosas-de-la-calle.md) conservan una etiqueta en la calle con lo que se puede hacer.

Al cambiar de persona lo confirman un aviso con su cara, «Ahora manejas a…», y la tarjeta de abajo, que siempre dice «Manejas a» encima del nombre. El aviso sale también si el cambio lo provoca una tecla o la propia partida.

## El panel

De arriba abajo: el documento, que se gira para ver el dorso; bloque y estado; energía, valor, activismo y miedo; lo que lleva; las pistas en las que se ha fijado el jugador; con quién viene; por qué lucha, qué teme y su historia, que se descubren hablando. Los botones de manejar y de volver a la calle quedan siempre a la vista abajo.

Quien no lleva el [documento](../acciones/inventario/dni.md) tiene el mismo panel, con su retrato, su edad y su oficio, y la frase «No lleva el DNI encima».

Al tocar un objeto en la ficha se ve para qué sirve, con el botón «Usar» si se puede. Para darlo se arrastra desde la tarjeta de abajo hasta la persona. Solo quien se maneja puede dar o dejar algo en el suelo. Las reglas están en [Inventario](../acciones/inventario/INDICE.md).

En la tarjeta de abajo, tocar un objeto lo [usa](cosas-de-la-calle.md#usar-lo-que-se-lleva). Si esa persona no puede usarlo, abre el panel por ese objeto. El móvil abre el [teléfono](telefono.md).

## Relacionado

- [Pantalla de juego](pantalla.md)
- [Inventario](../acciones/inventario/INDICE.md)

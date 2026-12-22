---
titulo: Ficha de una persona
resumen: Cómo se llega a la ficha por el DNI, qué enseña y qué pasa con quien no lo lleva.
estado: hecho
actualizado: 2026-12-22
codigo: [src/ficha.js]
skills: [mobile-friendly]
---
# Ficha de una persona

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Cómo se llega](#cómo-se-llega)
- [La etiqueta](#la-etiqueta)
- [La ficha](#la-ficha)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El carnet de identidad es la puerta a la ficha: se toca a alguien, se abre su DNI y desde ahí se pasa a la ficha.

## Cómo se llega

| Quién | Qué se abre |
|---|---|
| Lleva el DNI | El [DNI](../acciones/inventario/dni.md), con un botón para ver la ficha |
| No lo lleva, pero es quien se maneja, es de su grupo, ya ha hablado con ella o ha visto en ella una pista | La ficha |
| No lo lleva y no se la conoce | Nada. Su etiqueta dice que hay que hablar para saber quién es |

## La etiqueta

Al tocar a alguien sale una etiqueta sobre su cabeza con el nombre, los iconos y el texto de [lo que hace](estados.md) y sus botones: «Manejar a…», si es de los tuyos; «Hablar», que cambia a «Ayudar», «Escuchar» o «Rodear» según lo que le pase; y «DNI» o «Ficha».

Si esa persona no quiere hablar ahora, la etiqueta lo dice con sus palabras y no sale el botón «Hablar». Los motivos están en `src/trato.js`. A la persona infiltrada no se la da por conocida por haber hablado con ella, para que nada la delate.

## La ficha

De arriba abajo: retrato, oficio, bloque y estado; energía, valor, activismo y miedo; lo que lleva; las pistas en las que se ha fijado el jugador; con quién viene; por qué lucha, qué teme y su historia, que se descubren hablando.

Al tocar un objeto se ve para qué sirve. Para darlo se arrastra desde la tarjeta de abajo hasta la persona. Solo quien se maneja puede dar o dejar algo en el suelo. Las reglas están en [Inventario](../acciones/inventario/INDICE.md).

En la tarjeta de abajo, tocar un objeto abre la ficha por ese objeto. El móvil abre el [teléfono](telefono.md) y el DNI, el documento.

## Relacionado

- [Pantalla de juego](pantalla.md)
- [Inventario](../acciones/inventario/INDICE.md)

---
titulo: Objetos
resumen: Qué objetos existen, cuáles se gastan, cuáles se pueden dar, soltar o recoger y por qué alguien rechaza uno.
estado: en-curso
actualizado: 2026-12-24
codigo: [src/objetos.js, src/inventario.js, src/arrastrar.js]
skills: [ampliar-objetos]
---
# Objetos

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Acciones](../INDICE.md) › [Inventario](INDICE.md)

**Contenido**

- [Qué tienen en común](#qué-tienen-en-común)
- [Pasar un objeto](#pasar-un-objeto)
- [Recoger de la calle](#recoger-de-la-calle)
- [Usar](#usar)
- [Lo que lee la pantalla](#lo-que-lee-la-pantalla)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Un objeto es algo que una persona lleva encima y que le permite hacer una acción. El catálogo está en `OBJETOS`, en `src/objetos.js`. Todo el mundo lleva mochila o bolso: se da por hecho y no es un objeto.

El reparto, pasar, soltar y recoger ya funcionan en el juego. Para soltar algo, se elige en la ficha y se pulsa «Dejar en el suelo».

## Qué tienen en común

| Campo | Qué es |
|---|---|
| `id` | Nombre corto, sin tildes. Es también el nombre de su dibujo, `obj.<id>` |
| `name`, `text` | Lo que se lee en la ficha |
| `kind` | `personal`, no se da nunca, o `reparto`, se puede pasar |
| `uses` | Cuántas veces sirve. Con 0 no se gasta |

El DNI, el móvil, la cámara y el cuaderno son personales. Lo que queda de un objeto que se gasta está en `cant`, dentro de cada persona, y viaja con él al pasarlo.

## Pasar un objeto

Se arrastra el objeto desde «Lo que lleva» hasta la cara de alguien en «Viene con», o hasta cualquiera de la mani que se vea en la calle. Al soltarlo sale una pregunta, «¿Se lo das a…?», y solo se da si se confirma. No hay otro menú para dar. Funciona igual con el dedo y con el ratón.

- Mientras se arrastra, una etiqueta dice a quién se le daría o por qué no se puede. Las caras de quien no puede cogerlo se ven apagadas.
- Soltarlo fuera de alguien no hace nada.
- Tocar el objeto sin arrastrarlo lo [usa](#usar).
- Lo personal no se arrastra.

El gesto está en `src/arrastrar.js`. Empieza a los píxeles que dice `UMBRAL`, los mismos que al mover la cámara.

Si alguien ya llevaba lo mismo y se gasta, las cantidades se suman.

`noPasa` devuelve el motivo por el que no se puede dar, o un texto vacío si se puede:

- Es personal.
- Quien lo recibiría está lejos, ha caído, duda o está siendo detenido.
- Es peligroso y se le daría a una criatura. La lista es `PELIGROSOS`.
- En su bloque nadie quiere llevar eso, según su [equipo](equipo-por-grupo.md).
- Ya lleva uno igual que no se gasta.
- No le cabe nada más. El límite es `LIMITE` y no cuenta lo personal.

## Recoger de la calle

`recogible` dice qué hay al alcance y `recoger` lo coge.

- **Piedras:** salen de los escombros. Las coge cualquier persona adulta que se maneje. Por su cuenta, solo el bloque tapado y quien tiene mucho activismo, si su bloque no lo rechaza. Hay un tope por persona, `PIEDRAS`.
- **Lo que alguien soltó, o llevaba cuando le detuvieron:** queda en `s.suelo` con su cantidad y su posición. Lo coge cualquiera a quien no se le aplique uno de los motivos anteriores.
- **Lo que hay en un contenedor:** palos, botellas y latas, o un mechero. Está en [Contenedores y vallas de obra](../../mundo/mobiliario.md).

## Usar

Pinchar en un objeto de la tarjeta lo usa. Si sirve por sí solo, como la cacerola, se usa en el momento; si se usa sobre algo, se elige dónde. Está en [Cosas de la calle](../../interfaz/cosas-de-la-calle.md#usar-lo-que-se-lleva). El DNI y el móvil se abren. En la ficha, el detalle de cada objeto tiene también el botón «Usar».

Las acciones de la bocina y el botiquín están en `ACC_OBJETOS`. Las de los demás objetos están en `src/acciones.js`. El botiquín levanta a quien ha caído, con más energía que una ayuda sin él, y devuelve el aliento a quien está agotado alrededor.

## Lo que lee la pantalla

`ficha` devuelve la lista de una persona, lista para pintar: nombre, texto, cuántos quedan, si es personal, si se puede dar ahora y por qué no. `abre` vale `dni` cuando al tocar el objeto se abre su documento.

## Relacionado

- [Equipo por tipo y grupo](equipo-por-grupo.md): quién lleva cada cosa.
- [Reparto de módulos](../../tecnica/reparto-de-modulos.md): cómo se conecta con la simulación.

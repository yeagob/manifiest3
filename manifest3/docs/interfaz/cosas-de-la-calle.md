---
titulo: Cosas de la calle
resumen: Cómo se ve qué se puede usar, qué sale al pinchar en una cosa y qué pasa al pinchar en un objeto del inventario.
estado: hecho
actualizado: 2026-12-24
codigo: [src/cosas.js, src/usos.js, src/lanzamiento.js, tests/cosas.test.js, tests/lanzamiento.test.js, qa/cosas.mjs]
skills: [ampliar-objetos, ampliar-acciones]
---
# Cosas de la calle

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Las marcas](#las-marcas)
- [Pinchar en una cosa](#pinchar-en-una-cosa)
- [Usar lo que se lleva](#usar-lo-que-se-lleva)
- [Lanzar apuntando](#lanzar-apuntando)
- [Cómo funciona](#cómo-funciona)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Todo lo que se puede usar se pincha. Se empieza por la cosa, y salen las acciones, o por el objeto que se lleva, y salen los sitios. En los dos casos el personaje va solo hasta allí y lo hace.

## Las marcas

Las `MARCADAS` cosas más cercanas, cinco, a menos de `A_LA_VISTA` metros, 14, llevan encima una marca de papel con el icono de lo que se haría. Solo se marca lo que se puede usar en ese momento. Las marcas se apartan de los paneles y entre sí, y pincharlas vale lo mismo que pinchar en la cosa.

## Pinchar en una cosa

Al pinchar salen los botones con lo que se puede hacer, sin tener que estar al lado.

| Cosa | Qué se puede hacer |
|---|---|
| [Contenedor](../mundo/mobiliario.md) | Quemar, rebuscar, empujar, pegar un cartel, pintar, barricada |
| Valla de obra | Quemar, empujar, pegar un cartel, pintar |
| Palés, papelera, puesto | Quemar |
| Escombros, algo en el suelo | Coger |
| [Local](../mundo/locales.md) | Romper el cristal, quemar, pegar un cartel, pintar |
| Muro libre | Pintar un mural, pegar un cartel, pintar. Siempre, aunque no se lleve nada: el espray y los carteles están al pie |
| Fachada | Pegar un cartel, pintar |

- **Si lo puede hacer otra persona de tu grupo** que esté cerca, el botón lo dice: «Quemar con Leo». Al pulsarlo se pasa a manejarla y va ella.
- **En una mani tranquila**, si no hay nada que hacer con una pieza, la etiqueta lo dice. No lleva marca.
- **Si no se puede**, la etiqueta dice por qué: que falta un mechero o que esa persona no se atreve.
- Caminar a otro sitio cancela lo que se iba a hacer.

En [primera persona](primera-persona.md#usar-una-cosa) salen las mismas cosas con los mismos botones.

## Usar lo que se lleva

Al pinchar en un objeto de la tarjeta, sin arrastrarlo:

| Objeto | Qué pasa |
|---|---|
| Cacerola, bocina, tambor, tizas, botiquín, bandera y los demás que sirven por sí solos | Se usa en el momento |
| Panfletos | El personaje va a la acera y los reparte |
| Megáfono | Abre «Pedir», con las consignas y los gritos |
| Mechero o líquido inflamable | Se elige qué quemar |
| Carteles o espray | Se elige dónde |
| Piedras o botellas | Se [apunta](#lanzar-apuntando) |
| Palo | Se elige qué cristal romper |
| Flor | Se elige a qué agente dársela |
| DNI, móvil | Se abren |

Al elegir, la calle marca hasta ocho sitios que valen, a menos de `RADIO` metros, 30, y la barra nombra los tres primeros con su distancia, junto a «Cancelar». También se cancela con Escape o pinchando otra vez en el objeto. Si no hay ningún sitio, un aviso dice por qué.

## Lanzar apuntando

Al usar una piedra o una botella, desde la tarjeta o desde su botón de abajo, se apunta antes de tirar. No se elige a una persona: se elige un sitio.

- **La trayectoria** sale de la mano como una fila de recortes, y un círculo rojo dice dónde caerá, más o menos. El objeto cae siempre dentro del círculo, que se abre con la distancia. El alcance es `TIRO`, 16 metros.
- **Con ratón** se mueve para apuntar y se hace clic para lanzar. **Con el dedo** se arrastra por la calle y se pulsa «Lanzar». La tecla 1 también lanza, y Escape o «Cancelar» lo dejan.
- **La barra lo dice con palabras:** en el cristal de un local, contra la pared, donde está la policía o en la calle.
- La cámara se abre hacia donde se apunta, y el objetivo, el mapa y el menú se esconden mientras tanto. El tiempo no se para.

Si cae en el cristal de un [local](../mundo/locales.md), lo rompe, sin mirar el activismo de quien lanza. En una mani tranquila no se rompe. Si cae a menos de un metro de un agente, da en su escudo.

## Cómo funciona

`src/cosas.js` no dibuja nada. `opciones(s, cosa)` pregunta a las mismas reglas de `ACCIONES` como si la persona ya estuviera al lado, así que un botón nunca ofrece algo que después no se pueda hacer. `clave` da a cada cosa un nombre corto que viaja en la orden y permite repetir la partida.

`src/lanzamiento.js` calcula el alcance, el círculo y la curva, y lo que pasa al caer. La escena dibuja la trayectoria con la misma función que después mueve el objeto. La orden es `accion`, `piedra`, con el sitio escrito en el destino, así que la partida se puede repetir.

`src/usos.js` dice qué hace cada objeto al pincharlo, en `USOS`. `src/pantalla.js` pinta las marcas y la elección, y `src/control.js` lleva a la persona hasta el sitio.

Suposición: las distancias y el máximo de cinco marcas son una propuesta.

## Cómo se comprueba

Desde `manifest3`, `node --test tests/cosas.test.js tests/lanzamiento.test.js` prueba las reglas. Tras `node build.mjs prueba.html`, `node qa/cosas.mjs <pc|vert|hor> <carpeta>` lo recorre en Chrome y guarda capturas.

## Relacionado

- [Contenedores y vallas de obra](../mundo/mobiliario.md)
- [Objetos](../acciones/inventario/objetos.md)
- [Aprender a jugar](aprender-a-jugar.md)
- [Capturas de acciones](../arte/galeria/acciones.md)

---
titulo: Pantalla de juego
resumen: Qué se ve por encima de la calle, dónde va cada cosa y qué hace que un botón aparezca o no.
estado: hecho
actualizado: 2026-12-24
codigo: [src/pantalla.js, src/fijadas.js, tests/fijadas.test.js, qa/fijadas.mjs, qa/tiempo.mjs, src/ui.js, src/index.html, src/style.css, qa/paneles.mjs]
skills: [mobile-friendly]
---
# Pantalla de juego

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Qué hay](#qué-hay)
- [Portada](#portada)
- [Cerrar un panel](#cerrar-un-panel)
- [Pocos botones](#pocos-botones)
- [Órdenes a mano](#órdenes-a-mano)
- [Controles de tiempo](#controles-de-tiempo)
- [Avisos de los demás](#avisos-de-los-demás)
- [Al cambiar de persona](#al-cambiar-de-persona)
- [Cómo funciona](#cómo-funciona)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

La pantalla deja la calle libre y enseña solo lo que sirve para la persona que se maneja en ese momento.

## Qué hay

| Sitio | Qué enseña |
|---|---|
| Arriba, a todo lo ancho | La [pancarta](pancarta.md), si se lleva a alguien de la cabeza |
| Arriba a la izquierda | El objetivo y su progreso |
| Arriba en el centro | Lo último que ha pasado y las publicaciones de los demás. En móvil vertical va encima de los botones |
| Arriba a la derecha | El [mapa](mapa.md) pequeño, con lo que [falta para llegar](mapa.md#dónde-parar-y-cuánto-falta), el botón «Primera persona», el menú, el reloj de los [controles de tiempo](#controles-de-tiempo) y la tensión cuando empieza a subir |
| Abajo a la izquierda | La tarjeta de quien se maneja: estado, las cuatro barras de energía, miedo, activismo y valor, lo que lleva y con quién viene |
| Abajo, junto a la tarjeta | La [persona elegida](ficha.md#la-persona-elegida), con «Ver» e «Interactuar». En móvil y en ventanas estrechas ocupa el sitio de la barra hasta que se cierra |
| Abajo | La [barra](#pocos-botones): «Pedir» y, como mucho, otros cuatro botones |
| Sobre las cosas de la calle | Una [marca](cosas-de-la-calle.md#las-marcas) en las cinco más cercanas que se pueden usar |
| Sobre lo que se pincha | El nombre y los iconos, si es una persona. Si es una cosa, lo que se puede hacer con ella |

Todo lo demás se abre encima y para la partida: preguntas, [DNI](ficha.md), [teléfono](telefono.md), pausa y ayuda.

## Portada

Bajo los botones del menú principal hay una línea con la versión y «Proyecto de código abierto». El número sale de `package.json` al compilar: [Ramas y versiones](../produccion/ramas-y-versiones.md#versiones).

## Cerrar un panel

Pinchar fuera de cualquier panel lo cierra y devuelve a la calle: el DNI, el teléfono, la pausa y lo que se abre desde ella, el mapa, «Pedir», la persona elegida y la etiqueta de una cosa.

| Caso | Qué pasa al pinchar fuera |
|---|---|
| Una [conversación](../personas/conversaciones.md) | Sigue abierta: no tapa la calle y pinchar fuera sirve para caminar. Se deja con la × o con Escape, o alejándose |
| El lema de la pancarta, un cruce de la ruta y la escena final | El panel se mueve y sigue abierto, porque la partida necesita la respuesta |
| Pantallas de después de la mani | Siguen abiertas: no hay calle a la que volver |
| La introducción | Sigue abierta, para no saltársela sin querer |

## Pocos botones

En las primeras misiones hay todavía menos: cada pieza aparece cuando se enseña. Está en [Aprender a jugar](aprender-a-jugar.md).

La barra de abajo tiene cinco botones como mucho. «Pedir» está siempre. Los otros cuatro se reparten en este orden:

1. Lo que no puede esperar: ayudar a quien está a tu lado y lo necesita, soltar lo que se empuja, sacar de un [desalojo](../historia/misiones/el-desalojo.md) a quien tiene miedo, lo que se decide ante un banco o un comercio en un disturbio y la acción que pide el [tutorial](aprender-a-jugar.md).
2. Lo que se ha fijado.
3. Lo último que se ha hecho en esta mani. Al llenarse, lo nuevo ocupa el sitio de lo que hace más que no se usa, y los demás botones no se mueven.
4. Si queda sitio, hasta dos sugerencias de lo que esa persona puede hacer allí, o coger lo que haya en el suelo. Son las opciones con las que se empieza.

- «¡Vamos!», «¡Parad!» y «Cantar» salen solo si se han usado o están fijados.
- Lo reciente que en ese momento no se puede hacer no se enseña. Vuelve cuando se puede.
- Lo que se hace con un contenedor o una valla no se sugiere: se elige [pinchando en ellos](cosas-de-la-calle.md).
- Al pinchar en un objeto que se usa sobre algo, la barra se cambia por los [sitios donde usarlo](cosas-de-la-calle.md#usar-lo-que-se-lleva) hasta que se elige o se cancela.
- «Interactuar» no está en la barra. Sale al pinchar en alguien, y en [primera persona](primera-persona.md), que tiene su botón encima de «Menú». En los móviles en horizontal y en los más pequeños es solo un ojo.

El reparto está en `barra`, en `src/fijadas.js`.

## Órdenes a mano

Cualquier botón de la barra se puede fijar para que no se vaya. De serie no hay nada fijado.

| | Cómo se fija y se suelta |
|---|---|
| Ratón | La chincheta que lleva al lado |
| Dedo | Dejarlo apretado `APRETAR` milisegundos, 450. No se cumple la orden, solo se fija |
| Los dos | La chincheta de cada línea de «Pedir» |

- Caben cuatro. Al fijar otra sale la más antigua.
- La elección se guarda en el navegador y vale para todas las manis. Lo reciente se olvida al empezar otra.
- Algo fijado no aparece hasta que el [tutorial](aprender-a-jugar.md) lo abre, ni si quien se maneja no puede hacerlo.
- Con teclado son 1, 2, 3 y 4, por orden.
- Los cánticos no se fijan uno a uno, porque cambian con cada grupo. Se fija «Cantar».

Donde hay que parar la mani, «¡Parad!» se pone rojo desde 25 metros antes. Si no está en la barra, el rojo es «Pedir».

«Pedir» reúne lo que se le pide a otra gente: a su grupo, a gritos a quien le oiga, la música a quien lleve un radiocasete cerca y las consignas. Al final está todo lo que puede hacer quien se maneja, para que nada dependa de que quepa en la barra. Encima de los gritos pone a quién llegan.

La foto con el móvil no tiene botón propio en la calle. Está en el teléfono, que se abre tocando su icono en la tarjeta.

## Controles de tiempo

El reloj que hay junto a «Menú» abre y cierra tres botones: pausa y seguir, que son el mismo, ×2 y ×3. Empiezan ocultos y el navegador recuerda cómo se dejaron. Con los botones ocultos, el reloj dice ×2 o ×3 si se va deprisa, y se pone rojo en pausa. Pulsar otra vez la velocidad activa vuelve a la normal. La canción final va siempre a su paso.

En pausa la simulación no da ningún paso, así que no se mueve nada, y el sonido baja y se filtra como en el menú. Se puede:

- Recorrer la mani arrastrando, con A y D o con el mapa.
- Pinchar en cualquiera, ver el DNI y el inventario de la gente del propio grupo y manejar a otra persona.
- Abrir el teléfono y la cámara.

Lo que cambia la partida espera: caminar, hablar, gritar, actuar o pasar objetos. En el sitio de las acciones queda «En pausa» con el botón «Seguir», que parpadea si se intenta algo de eso. La lista es `PARADAS`, en `src/pantalla.js`: una orden nueva que cambie la partida se añade ahí.

## Avisos de los demás

Cuando otra persona publica algo, aparece ocho segundos su cara con lo que ha escrito. Tocarlo abre el teléfono. El icono del móvil lleva un contador con lo que falta por leer. Quien no lleva móvil no recibe avisos.

## Al cambiar de persona

Durante tres segundos y medio sale «Ahora manejas a…» con su cara, en el sitio de los avisos. La tarjeta de abajo dice siempre «Manejas a».

La forma más rápida de cambiar es pinchar en una cara de «Viene con», en la tarjeta. Si esa persona no puede ayudar en ese momento, porque duda o se ha caído, queda elegida en vez de manejarse.

## Cómo funciona

`makePantalla`, en `src/pantalla.js`, pinta unas ocho veces por segundo y solo cambia el HTML que ha variado. Lee la partida y la cambia únicamente con órdenes. Los botones llevan `data-a` y un solo escuchador los atiende. Mientras hay un botón apretado no se rehacen la barra, la tarjeta, la persona elegida, la etiqueta ni las marcas, para que el clic no se pierda. `src/ui.js` escribe los menús y las preguntas.

La pantalla mide cuánto tapa por abajo y se lo dice a la escena en `v.abajo`, para que la calle quede por encima de los botones.

## Relacionado

- [Cosas de la calle](cosas-de-la-calle.md)
- [Controles](controles.md)
- [Requisitos de móvil](../tecnica/movil.md)
- [Capturas de interfaz](../arte/galeria/interfaz.md)
- [Capturas de móvil](../arte/galeria/movil.md)

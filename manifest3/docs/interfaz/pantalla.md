---
titulo: Pantalla de juego
resumen: Qué se ve por encima de la calle, dónde va cada cosa y qué hace que un botón aparezca o no.
estado: hecho
actualizado: 2026-12-23
codigo: [src/pantalla.js, src/fijadas.js, tests/fijadas.test.js, qa/fijadas.mjs, src/ui.js, src/index.html, src/style.css, qa/paneles.mjs]
skills: [mobile-friendly]
---
# Pantalla de juego

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Qué hay](#qué-hay)
- [Cerrar un panel](#cerrar-un-panel)
- [Pocos botones](#pocos-botones)
- [Órdenes a mano](#órdenes-a-mano)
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
| Arriba a la derecha | El [mapa](mapa.md) pequeño, con lo que [falta para llegar](mapa.md#dónde-parar-y-cuánto-falta), el menú, la velocidad y la tensión cuando empieza a subir |
| Abajo a la izquierda | La tarjeta de quien se maneja: estado, energía, miedo, lo que lleva y con quién viene |
| Abajo | «Hablar», que abre la [primera persona](primera-persona.md), las acciones de esa persona y «Pedir» |

Todo lo demás se abre encima y para la partida: preguntas, [DNI](ficha.md), [teléfono](telefono.md), pausa y ayuda.

## Cerrar un panel

Pinchar fuera de cualquier panel lo cierra y devuelve a la calle: el DNI, el teléfono, la pausa y lo que se abre desde ella, el mapa, «Pedir» y la etiqueta de una persona.

| Caso | Qué pasa al pinchar fuera |
|---|---|
| Una [conversación](../personas/conversaciones.md) | Sigue abierta: no tapa la calle y pinchar fuera sirve para caminar. Se deja con la × o con Escape, o alejándose |
| El lema de la pancarta, un cruce de la ruta y la escena final | El panel se mueve y sigue abierto, porque la partida necesita la respuesta |
| Pantallas de después de la mani | Siguen abiertas: no hay calle a la que volver |
| La introducción | Sigue abierta, para no saltársela sin querer |

## Pocos botones

En las primeras misiones hay todavía menos: cada pieza aparece cuando se enseña. Está en [Aprender a jugar](aprender-a-jugar.md).

Las acciones dependen de la persona. Se enseñan las que puede hacer ahora mismo, tres como mucho. En las pantallas bajas salen menos cuando hay órdenes fijadas, para que la barra no crezca. Si no puede hacer ninguna, sale una apagada que dice qué le falta.

## Órdenes a mano

En «Pedir», cada grito y cada orden al grupo lleva una chincheta que la deja fija en la barra de abajo. De serie están «¡Vamos!» y «¡Parad!».

- Caben tres. Al fijar una cuarta sale la más antigua.
- La elección se guarda en el navegador y vale para todas las manis.
- Una orden fijada no aparece hasta que el [tutorial](aprender-a-jugar.md) la abre, ni la del grupo si quien se maneja no lleva a nadie.
- Con teclado son 4, 5 y 6.
- Los cánticos no se fijan, porque cambian con cada grupo.

Donde hay que parar la mani, «¡Parad!» se pone rojo desde 25 metros antes. Si se ha quitado, vuelve a salir por su cuenta cuando la cabeza anda y faltan 25 metros o menos. Si se ha parado antes de llegar, en su sitio sale «¡Vamos!». Se apaga si quien se maneja no va con la cabeza, y dice «Ponte delante, con la cabeza». Los dos gritos siguen también en «Pedir».

«Pedir» reúne lo que se le pide a otra gente: a su grupo, a gritos a quien le oiga, la música a quien lleve un radiocasete cerca y las consignas. Encima de los gritos pone a quién llegan.

La foto con el móvil no tiene botón propio en la calle. Está en el teléfono, que se abre tocando su icono en la tarjeta.

## Avisos de los demás

Cuando otra persona publica algo, aparece ocho segundos su cara con lo que ha escrito. Tocarlo abre el teléfono. El icono del móvil lleva un contador con lo que falta por leer. Quien no lleva móvil no recibe avisos.

## Al cambiar de persona

Durante tres segundos y medio sale «Ahora manejas a…» con su cara, en el sitio de los avisos. La tarjeta de abajo dice siempre «Manejas a».

## Cómo funciona

`makePantalla`, en `src/pantalla.js`, pinta unas ocho veces por segundo y solo cambia el HTML que ha variado. Lee la partida y la cambia únicamente con órdenes. Los botones llevan `data-a` y un solo escuchador los atiende. `src/ui.js` escribe los menús y las preguntas.

La pantalla mide cuánto tapa por abajo y se lo dice a la escena en `v.abajo`, para que la calle quede por encima de los botones.

## Relacionado

- [Controles](controles.md)
- [Requisitos de móvil](../tecnica/movil.md)
- [Capturas de interfaz](../arte/galeria/interfaz.md)
- [Capturas de móvil](../arte/galeria/movil.md)

---
titulo: Cánticos grabados
resumen: Cómo se graba un cántico en el editor, cómo se convierte en una multitud de tres tamaños y dónde se guarda la voz.
estado: en-curso
actualizado: 2026-12-23
codigo: [src/gentio.js, src/microfono.js, src/grabaciones.js, qa/canticos.mjs, tests/gentio.test.js]
skills: [ampliar-sonido, ampliar-editor]
---
# Cánticos grabados

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Editor](INDICE.md)

**Contenido**

- [Cómo se graba](#cómo-se-graba)
- [Los tres niveles](#los-tres-niveles)
- [Cómo se hace la multitud](#cómo-se-hace-la-multitud)
- [Dónde se guarda la voz](#dónde-se-guarda-la-voz)
- [Límites medidos](#límites-medidos)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

En la ficha «Cánticos» del editor se graba un cántico con el micrófono y el juego lo convierte en el de una multitud. Siempre hace el mismo proceso, sin ninguna IA: la misma grabación da el mismo resultado.

## Cómo se graba

1. En «Cánticos», «Añadir un cántico». Caben seis por mani.
2. Se escribe la letra, que es lo que se lee sobre la mani mientras se canta.
3. «Grabar» pide permiso para usar el micrófono. Una barra enseña que está oyendo. Se para con «Terminar» o sola a los diez segundos.
4. Se escucha con «Unos pocos», «Muchos» y «Todos», y se puede grabar otra vez. «Deshacer» recupera la anterior.

Todo se hace igual con el dedo. El navegador solo da el micrófono si el juego se abre desde su archivo o desde una dirección `https`.

## Los tres niveles

| Nivel | Voces | Cuándo suena en la calle | En un cántico de la plaza |
|---|---|---|---|
| Unos pocos | 4, casi juntas | Cantan hasta siete personas | Al principio, o si canta menos del 70 % |
| Muchos | 14, más abiertas | Cantan más de siete | Hacia la mitad, o si canta menos del 90 % |
| Todos | 22 cercanas y una masa lejana hecha con ellas | Lo canta casi toda la gente que se oye alrededor | Al final, si canta el 90 % o más |

El nivel cambia al empezar la siguiente vuelta del cántico. Quien lo lanza con «Cantar» se oye solo, con la grabación tal cual. En los cánticos de la plaza también empieza una sola voz si hay tiempo para tres vueltas o más.

La consigna grabada la puede cantar cualquier bloque de esa mani y sale la primera en «Pide que canten». Sin grabación, suena con las [voces sintetizadas](../arte/sonido.md) del juego.

## Cómo se hace la multitud

`limpia`, en `src/gentio.js`, quita el silencio de los extremos, los graves y el ruido de fondo, y nivela. Si no hay voz, lo dice y no guarda nada. `gentio` hace lo demás:

1. **Multiplica.** Cada voz es otra lectura de la grabación, en trozos de 30 milésimas, con su propio tono y garganta. Dura lo mismo aunque sea más grave o más aguda.
2. **Desordena.** Cada una entra con su retraso, se adelanta y se atrasa por el camino y coge aire en sitios distintos.
3. **Distorsiona.** Cuanta más gente, más forzada suena cada voz.
4. **Abre.** Las voces se reparten a izquierda y derecha, y las lejanas llegan más tarde y más apagadas.
5. **Junta.** Se añaden los ecos de la calle y se cierra el bucle a compás, para que se repita sin corte. Con la grabación sola o con unos pocos no se cierra: el final se deja apagar con más eco, por encima de la repetición siguiente. En el editor sí se cierra, porque la prueba se repite sin parar.

El azar sale de una semilla que depende de la grabación. Lo que cambia de un nivel a otro está en `NIVELES`.

## Dónde se guarda la voz

La grabación se queda en el dispositivo, en la base de datos del navegador (IndexedDB, `manifest3`, caja `voces`). No se envía a ningún sitio. En la mani solo se apuntan la letra y un identificador, así que ni el código, ni el archivo, ni «Publicar» llevan la voz. Quien reciba la mani oye ese cántico sintetizado y puede grabar el suyo.

Al salir de una mani o borrarla se borran las grabaciones que ya no usa ninguna.

## Límites medidos

Medido el 23 de diciembre de 2026 en Chrome de escritorio con `qa/canticos.mjs`, con una voz sintética en lugar de una persona:

- Entre un nivel y el siguiente hay entre 2 y 3 dB: alrededor de −20, −17,5 y −14,5 dB a la salida.
- Preparar los tres niveles de una grabación de cuatro segundos ocupa un segundo de proceso, en tandas de hasta 45 milésimas, medido en el mismo ordenador fuera del navegador. Mientras tanto suena el nivel que esté listo.

Falta que Santiago lo pruebe con su voz y lo juzgue de oído. Tampoco se ha probado con un micrófono real, en un teléfono de verdad ni en Safari.

## Relacionado

- [Diseño del editor](diseno.md)
- [Sonido](../arte/sonido.md)
- [Consignas y gritos](../manifestacion/consignas-y-gritos.md)

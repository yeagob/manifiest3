---
titulo: Sonido
resumen: Sistema de sonido por eventos: qué se oye en la calle, cómo se sintetiza y cómo lo mueven los volúmenes.
estado: en-curso
actualizado: 2026-12-23
codigo: [src/sonido.js, src/catalogo-sonido.js, src/sintesis.js, src/coro.js, src/oido.js, qa/sonido.mjs, tests/sonido.test.js]
skills: [ampliar-sonido]
---
# Sonido

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Arte](INDICE.md)

**Contenido**

- [Qué se oye](#qué-se-oye)
- [Las voces](#las-voces)
  - [Estilos](#estilos)
  - [Tamaños](#tamaños)
  - [Que parezca gente](#que-parezca-gente)
  - [El final de la frase](#el-final-de-la-frase)
- [Los cánticos de la plaza](#los-cánticos-de-la-plaza)
- [La cacerolada](#la-cacerolada)
- [Cómo se conecta](#cómo-se-conecta)
- [Volúmenes](#volúmenes)
- [Límites medidos](#límites-medidos)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El juego dice qué ha pasado y un catálogo decide cómo suena. Las voces, el ambiente y los efectos los sintetiza el propio juego al empezar; solo las [músicas](musicas.md) son archivos.

## Qué se oye

| Capa | De qué depende |
|---|---|
| Ciudad | Rumor lejano. Se oye más cuanta menos gente hay, para que diez personas suenen a diez personas |
| Muchedumbre | Voces que hablan a la vez, sin palabras reconocibles. Crece con la gente que hay alrededor de la cámara |
| Pasos | La gente cercana que está andando |
| Cánticos | Suenan mientras un bloque tiene consigna. Si no la tiene, solo se oye el murmullo. Se oyen hasta tres a la vez, los más cercanos |
| Ritmos | Batucada con cuatro ritmos, cacerolada, palmas, roda y escudos en una carga |
| Fuego y sirena | Lo que arde cerca, y la carga policial |
| Sucesos | Gritos, acciones, golpes, avisos e interfaz. Al mando de la policía, el chasquido de la [radio](../policia/radio.md) |

Todo lo que ocurre en la calle se oye según la distancia y el lado, con un eco corto de calle. Con una ventana abierta, la calle sigue sonando baja y apagada. Durante una conversación se amortigua menos y baja entre 2 y 5 dB, según lo que suene, como al acercarse a alguien para oírle. Vuelve a su nivel al terminar o al alejarse.

## Las voces

`src/coro.js` canta con una voz abstracta. Parte el texto de la consigna en sílabas, alarga y sube las acentuadas y convierte cada vocal en su timbre. Se reconoce el ritmo de la frase, no las palabras. Un cántico no es una melodía: es gente que grita a la vez. Por eso cada voz tiene su tono, su garganta, su retraso y su aspereza, entra desde abajo, se va de tono y se cae al final de la frase. No hay acordes ni instrumentos.

### Estilos

Para que una consigna se distinga de otra, cada una tiene un estilo. `estiloDe`, en `src/catalogo-sonido.js`, lo reparte por el texto, y dos consignas del mismo bloque nunca comparten el suyo.

| Estilo | Cómo suena | En la plaza |
|---|---|---|
| `marcha` | Todo el mundo a la vez, con palmas | «¡De aquí no nos mueven!» |
| `respuesta` | Una persona lanza la primera parte y el resto contesta, con palmas | «¡Esto no es el fin, es el principio!» |
| `bote` | Sílabas cortas y más agudas, sin palmas | El lema de la pancarta |

### Tamaños

Hay cinco: 1, 3, 5, 12 y 24 voces. Dependen de cuánta gente canta en el bloque, `b.coro`, no de cuánta hay: al principio se oye a tres o cuatro personas y el coro crece según se animan. En los cánticos de la plaza el tamaño depende de qué parte de la mani canta, y quien no canta tampoco da palmas ni aplaude. Todas las consignas van al mismo compás que la batucada.

### Que parezca gente

Santiago oía las voces «muy armonizadas y encajadas». Para que no suenen a coro ensayado:

- **Cada persona es distinta.** `persona` elige al azar un tono de 98 a 335 Hz, la garganta, la fuerza, la aspereza y cuánto sube al acentuar. No hay notas fijas, así que no forman acordes.
- **Cada una va a su aire.** `aSuAire` le da su velocidad, su retraso y una entonación propia, y adelanta o atrasa cada sílaba. `SUELTO` dice cuánto puede retrasarse: hasta un cuarto de segundo. En los grupos grandes, algunas entran con la frase empezada y otras se oyen lejos.
- **Ninguna repetición es igual.** De cada cántico hay dos tomas que se alternan. Con mucha gente suenan las dos a la vez, una a cada lado.
- **Las palmas son de varias personas,** de una a cinco, y no caen a la vez. No hay pisotones: Santiago los oía como un golpeteo raro.

### El final de la frase

Cada voz alarga la última sílaba y la apaga poco a poco, en un momento distinto, y se añade el eco de una calle entre fachadas. Cuanta menos gente canta, más eco.

Esa cola dura hasta 1,3 segundos y suena por encima de lo que venga después, así que el compás no cambia. La hacen `apaga`, `COLA` y `AIRE`, en `src/coro.js`, y `aire`, en `src/sintesis.js`. Los [cánticos grabados](../editor/canticos.md) también la llevan.

## Los cánticos de la plaza

Son el final del tutorial. Son tres, cada uno con su consigna y su estilo, y cada uno empieza cuando se pide. No son una pista grabada: Santiago descartó que los cánticos sean música generada.

`acto`, en `src/coro.js`, reparte la consigna en el tiempo que da la simulación:

1. Una persona la canta sola.
2. Responden unas pocas, y luego un grupo, con las palmas de su estilo.
3. Canta todo el mundo, cada vez un poco más deprisa y más agudo.
4. Los dos primeros acaban con un aplauso corto. El último, con cuatro segundos de gritos de alegría, aplausos y silbidos.

## La cacerolada

Si una sola persona le da a la cacerola, se oye una sola, siempre con el mismo timbre. Con el grupo entero se suman las de quienes llevan una, cada una con el suyo, y las palmas del resto.

## Cómo se conecta

1. La simulación llama a `suena(s,id,x,texto)`, en `src/nucleo.js`, que apunta el suceso en `s.sonidos`. Guarda solo los últimos doce y no conoce el audio.
2. La pantalla llama a `sonar(id)`.
3. `src/oido.js` lee la partida en cada fotograma y devuelve niveles de 0 a 1. No usa el navegador, así que se prueba sin él.
4. `src/catalogo-sonido.js` dice para cada suceso su receta, su volumen, su canal y su alcance.
5. `src/sonido.js` es el único que toca el audio. Prepara los sonidos en tandas cortas, los reparte por canales y limita a 26 los que suenan a la vez.

Hay momentos que no son sucesos sino estados. Mientras existe `s.cancion` suena un cántico de la plaza con la consigna `ch`, ajustado a la duración `dur` y siguiendo el tiempo `t`; con `fin` acaba en ovación. Mientras existe `s.charla`, la calle se aleja. Mientras alguien tiene la pose `cacerola` se oye la suya, y con `noise` en un bloque, la del grupo. Mientras alguien tiene la pose `music` suena su radiocasete desde donde está, con una canción detrás de otra. La simulación decide cuándo empiezan y terminan.

## Volúmenes

En Opciones hay cuatro: general, música, gente y cánticos, y efectos. Cada sonido pertenece a un canal y cada canal a un volumen. La interfaz va con los efectos. Al final hay un compresor que evita que la suma sature.

El sonido empieza con el primer toque o la primera tecla, porque los navegadores no permiten otra cosa, y se detiene al cambiar de pestaña.

## Límites medidos

Medido el 23 de diciembre de 2026 en Chrome de escritorio con `qa/sonido.mjs`:

| Situación | Nivel de salida |
|---|---|
| Diez personas sin cantar | −23 dB |
| Diez personas cantando | −21 dB |
| Mani de miles | −18 dB |
| Batucada | −16 dB, con picos de 0,73 sobre 1 |
| Carga policial | −15 dB, con picos de 0,74 |
| Cántico final | −21 dB con una voz, −15 dB con todas |

Con el procesador frenado a un cuarto, el sonido ocupa 0,2 ms por fotograma de media. Preparar los sonidos, al empezar, llega a ocupar entre 90 y 160 ms seguidos.

Santiago ha jugado con el sonido y lo da por bueno para esta etapa. Los estilos de los cánticos, la cacerolada y el nivel durante una conversación son posteriores y los tiene que juzgar todavía. Tampoco se ha probado en un teléfono real ni en Safari.

## Relacionado

- [Músicas](musicas.md)
- [Cánticos grabados](../editor/canticos.md)
- [Consignas y gritos](../manifestacion/consignas-y-gritos.md)
- [Simulación](../tecnica/simulacion.md)

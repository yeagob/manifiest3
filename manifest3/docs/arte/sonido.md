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
- [El cántico ante la Casa de la Vila](#el-cántico-ante-la-casa-de-la-vila)
- [Cómo se conecta](#cómo-se-conecta)
- [Volúmenes](#volúmenes)
- [Límites medidos](#límites-medidos)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El juego dice qué ha pasado y un catálogo decide cómo suena. Las voces, el ambiente y los efectos los sintetiza el propio juego al empezar; solo las dos [músicas](musicas.md) son archivos.

## Qué se oye

| Capa | De qué depende |
|---|---|
| Ciudad | Rumor lejano. Se oye más cuanta menos gente hay, para que diez personas suenen a diez personas |
| Muchedumbre | Voces que hablan a la vez, sin palabras reconocibles. Crece con la gente que hay alrededor de la cámara |
| Pasos | La gente cercana que está andando |
| Cánticos | Cada bloque canta su consigna. Se oyen hasta tres a la vez, los más cercanos |
| Ritmos | Batucada con cuatro ritmos, cacerolada, palmas, roda y escudos en una carga |
| Fuego y sirena | Lo que arde cerca, y la carga policial |
| Sucesos | Gritos, acciones, golpes, avisos e interfaz |

Todo lo que ocurre en la calle se oye según la distancia y el lado, con un eco corto de calle. Con una ventana abierta, la calle sigue sonando baja y apagada.

## Las voces

`src/coro.js` canta con una voz abstracta. Parte el texto de la consigna en sílabas, alarga y sube las acentuadas y convierte cada vocal en su timbre. Se reconoce el ritmo de la frase, no las palabras. Un cántico no es una melodía: es gente que grita a la vez. Por eso cada voz tiene su tono, su garganta, su retraso y su aspereza, entra desde abajo, se va de tono y se cae al final de la frase. No hay acordes ni instrumentos.

Hay tres tamaños: 5, 12 y 24 voces. Todas las consignas van al mismo compás que la batucada.

Los gritos y las conversaciones usan la misma voz, con una sola persona. Quien habla por megáfono suena por un altavoz.

## El cántico ante la Casa de la Vila

Es el final del tutorial, y lo canta el grupo con la consigna que se ha elegido. No es una pista grabada: Santiago descartó que los cánticos sean música generada.

`acto`, en `src/coro.js`, reparte la consigna en el tiempo que da la simulación:

1. Una persona la canta sola.
2. Responden unas pocas, y luego un grupo, con palmas y pisotones.
3. Canta todo el mundo, cada vez un poco más deprisa y más agudo.
4. En los últimos cuatro segundos, gritos de alegría, aplausos y silbidos.

## Cómo se conecta

1. La simulación llama a `suena(s,id,x,texto)`, en `src/nucleo.js`, que apunta el suceso en `s.sonidos`. Guarda solo los últimos doce y no conoce el audio.
2. La pantalla llama a `sonar(id)`.
3. `src/oido.js` lee la partida en cada fotograma y devuelve niveles de 0 a 1. No usa el navegador, así que se prueba sin él.
4. `src/catalogo-sonido.js` dice para cada suceso su receta, su volumen, su canal y su alcance.
5. `src/sonido.js` es el único que toca el audio. Prepara los sonidos en tandas cortas, los reparte por canales y limita a 26 los que suenan a la vez.

Dos momentos no son sucesos sino estados: mientras existe `s.cancion` suena el cántico final con la consigna `ch`, ajustado a la duración `dur` y siguiendo el tiempo `t`, y mientras alguien tiene la pose `music` suena la música para bailar desde donde está. La simulación decide cuándo empiezan y terminan.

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

Santiago ha escuchado dos muestras de los cánticos, hechas fuera del juego, y los da por buenos de momento. El resto de los sonidos y la mezcla dentro del juego los tiene que juzgar todavía. Tampoco se ha probado en un teléfono real ni en Safari.

## Relacionado

- [Músicas](musicas.md)
- [Consignas y gritos](../manifestacion/consignas-y-gritos.md)
- [Simulación](../tecnica/simulacion.md)

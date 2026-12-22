---
titulo: Sonido
resumen: Sistema de sonido por eventos: qué se oye en la calle, cómo se sintetiza y cómo lo mueven los volúmenes.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/sonido.js, src/catalogo-sonido.js, src/sintesis.js, src/coro.js, src/oido.js, qa/sonido.mjs, tests/sonido.test.js]
skills: [ampliar-sonido]
---
# Sonido

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Arte](INDICE.md)

**Contenido**

- [Qué se oye](#qué-se-oye)
- [Las voces](#las-voces)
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
| Cánticos | Cada bloque canta su consigna. Se oyen hasta tres a la vez, los más cercanos |
| Ritmos | Batucada con cuatro ritmos, cacerolada, palmas, roda y escudos en una carga |
| Fuego y sirena | Lo que arde cerca, y la carga policial |
| Sucesos | Gritos, acciones, golpes, avisos e interfaz |

Todo lo que ocurre en la calle se oye según la distancia y el lado, con un eco corto de calle. Con una ventana abierta, la calle sigue sonando baja y apagada.

## Las voces

`src/coro.js` canta con una voz abstracta. Parte el texto de la consigna en sílabas, alarga y sube las acentuadas y convierte cada vocal en su timbre. Se reconoce el ritmo de la frase, no las palabras. Cada voz tiene su tono, su garganta y su retraso.

Hay tres tamaños: pocas voces, grupo y multitud. Todas las consignas van al mismo compás que la batucada.

Los gritos y las conversaciones usan la misma voz, con una sola persona. Quien habla por megáfono suena por un altavoz.

## Cómo se conecta

1. La simulación llama a `suena(s,id,x,texto)`, en `src/nucleo.js`, que apunta el suceso en `s.sonidos`. Guarda solo los últimos doce y no conoce el audio.
2. La pantalla llama a `sonar(id)`.
3. `src/oido.js` lee la partida en cada fotograma y devuelve niveles de 0 a 1. No usa el navegador, así que se prueba sin él.
4. `src/catalogo-sonido.js` dice para cada suceso su receta, su volumen, su canal y su alcance.
5. `src/sonido.js` es el único que toca el audio. Prepara los sonidos en tandas cortas, los reparte por canales y limita a 26 los que suenan a la vez.

Dos momentos no son sucesos sino estados: mientras existe `s.cancion` suena la canción ante la Casa de la Vila, siguiendo su tiempo `t`, y mientras alguien tiene la pose `music` suena la música para bailar desde donde está. La simulación decide cuándo empiezan y terminan.

## Volúmenes

En Opciones hay cuatro: general, música, gente y cánticos, y efectos. Cada sonido pertenece a un canal y cada canal a un volumen. La interfaz va con los efectos. Al final hay un compresor que evita que la suma sature.

El sonido empieza con el primer toque o la primera tecla, porque los navegadores no permiten otra cosa, y se detiene al cambiar de pestaña.

## Límites medidos

Medido el 22 de diciembre de 2026 en Chrome de escritorio con `qa/sonido.mjs`:

| Situación | Nivel de salida |
|---|---|
| Diez personas sin cantar | −24 dB |
| Diez personas cantando | −21 dB |
| Mani de miles | −18 dB |
| Batucada y carga | −15 dB, con picos de 0,72 sobre 1 |

Con el procesador frenado a un cuarto, el sonido ocupa 0,4 ms por fotograma de media. Preparar los sonidos, al empezar, llega a ocupar 159 ms seguidos.

Nadie lo ha escuchado todavía: el timbre, la mezcla y si los cánticos emocionan los tiene que juzgar Santiago. Tampoco se ha probado en un teléfono real ni en Safari.

## Relacionado

- [Músicas](musicas.md)
- [Consignas y gritos](../manifestacion/consignas-y-gritos.md)
- [Simulación](../tecnica/simulacion.md)

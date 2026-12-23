---
name: ampliar-sonido
description: Cómo añadir o cambiar en Manifiest un efecto, un ambiente, un ritmo, una voz, un cántico o una música, y cómo se conecta con los volúmenes. Úsala SIEMPRE que algo deba sonar, al crear una acción, un aviso o un suceso nuevo, y al tocar src/sonido.js, src/catalogo-sonido.js, src/sintesis.js, src/coro.js, src/oido.js, src/musicas.js o la carpeta musica.
---

# Ampliar el sonido

Qué hay y por qué: `manifest3/docs/arte/sonido.md` y `manifest3/docs/arte/musicas.md`. Las órdenes se ejecutan desde `manifest3`.

## Regla

- Nadie crea nodos de audio fuera de `src/sonido.js`, salvo la entrada del micrófono, en `src/microfono.js`. El juego dice **qué ha pasado** y el catálogo dice **cómo suena**.
- Un sonido nuevo es una fila en `src/catalogo-sonido.js`. Si hace falta un timbre nuevo, también una receta en `src/sintesis.js`.
- Antes de crear una receta, mira si sirve una de las que hay con otro volumen.
- No se añaden archivos de efectos: se sintetizan. Solo las músicas son archivos.
- Los cánticos son siempre voces sintetizadas, nunca música generada. Lo decidió Santiago.

## Elegir el tipo

| Lo que suena | Dónde se añade |
|---|---|
| Algo que ocurre una vez | `EVENTOS` |
| Un fondo que sube y baja | `CAPAS`, y su nivel de 0 a 1 en `escuchar`, de `src/oido.js` |
| Un ritmo a compás | `RITMOS` y `GOLPES`, y su volumen en `escuchar` |
| Una consigna | Nada: se canta sola a partir de su texto, con el estilo que le da `estiloDe` |
| Cómo se multiplica un cántico grabado | `NIVELES`, en `src/gentio.js`. El porqué está en `manifest3/docs/editor/canticos.md` |
| Un estilo de cántico | `ESTILOS`: `alto`, `largo` de la sílaba, `llama` si lanza una persona y contesta el resto, y `golpes` |
| Un cántico con principio y final | `s.cancion={k,t:0,dur,ch,fin}` en la simulación. Lo reparte `acto`, de `src/coro.js` |
| Una música | `musica/pedidos.json` y `TEMAS` |

## Un suceso

1. Añade la fila a `EVENTOS`. La clave es el nombre del suceso; en una acción es su `id`.

   | Campo | Qué es |
   |---|---|
   | receta | Nombre en `RECETAS` |
   | volumen | De 0 a 1. Interfaz 0,3; acción 0,45; golpe fuerte 0,7 |
   | `canal` | `efectos` o `gente`. Decide qué volumen de las opciones lo mueve |
   | `alcance` | Metros hasta los que se oye. 26 si no se dice |
   | `espera` | Segundos mínimos entre dos iguales |
   | `tono` | Cuánto varía el tono de una vez a otra |

   Para una voz se usa `VOZ(modo, volumen, …)`, con modo `habla`, `grito` o `megafono`, y `frase` como texto si el suceso no trae el suyo.

2. Lánzalo donde ocurre:
   - Desde la simulación, `suena(s,'id',x,'texto')`, de `src/nucleo.js`. Con `x` se oye según la distancia y el lado.
   - Desde la pantalla, `sonar('id',{dato:'texto'})`.
   - Las acciones lanzan solas el suyo al empezar. No hay que llamar a nada.

## Una receta

Se añade a `RECETAS` con `pieza(segundos, (b,r)=>{…}, variantes)`. Se compone con `tono`, `ruido` y `golpe`, y el azar sale siempre de `r`. Pon de 2 a 6 variantes a lo que se repita mucho. No ajustes el volumen: cada pieza se nivela sola. Un fondo se hace con `bucle` y termina en `cose`, para que no se note la repetición.

## Una música

1. Mira en la [documentación de Gemini](https://ai.google.dev/gemini-api/docs/music-generation) si el modelo, el precio y las condiciones siguen igual. Cada petición se cobra: pide lo justo y solo si Santiago ha pedido música.
2. Añade el pedido, en inglés, a `musica/pedidos.json`: instrumentos, compás, tono, duración y si lleva voces. Describe un estilo, nunca a un artista ni una canción.
3. `node --env-file="D:/Projects/Manifiest 2/manifest3/.env" qa/musica.mjs pedir <id>` guarda el original en `musica`. La clave no se escribe en ningún otro sitio. Si ya hay un original con ese nombre, guárdalo antes con otro.
4. Si se repite, pon el `corte`, con `bucle`, `compases` y `bpm`, para que no se note. Si es una canción con principio y final para el radiocasete, pon `cinta: true` y su `titulo`.
5. `node qa/musica.mjs empaquetar` recorta, nivela y escribe `src/musicas.js`, que no se edita a mano. Todas juntas no pueden pasar de 1400 KB. Mete en el juego todo lo que haya en `pedidos.json`: lo que no sea del juego va en otro sitio.
6. Una canción del radiocasete se añade a `cintas`, en `TEMAS`, y ya suena. Para cualquier otra, añádela a `TEMAS` y decide en `oir`, de `src/sonido.js`, cuándo suena.

La simulación nunca espera al audio: cuenta su tiempo en `step` y el sonido se ajusta a él.

## Comprobar

1. `node --test tests/sonido.test.js`: todo suceso tiene sonido, las recetas no saturan y las músicas no pesan de más.
2. `node build.mjs prueba.html`.
3. A la vez, `node qa/sonido.mjs prueba.html poca` y `node qa/sonido.mjs prueba.html mucha`. Miden cada canal en Chrome. Entre −15 y −26 dB en `final` está bien; el pico no llega a 1.
4. Claude no oye. Di qué has medido y qué tiene que juzgar Santiago de oído.
5. Documenta con la skill `documentacion`.

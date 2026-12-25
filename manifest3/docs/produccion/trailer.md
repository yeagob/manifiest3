---
titulo: Tráiler
resumen: El tráiler de Manifiest, qué cuenta segundo a segundo, cómo se graba del juego, se monta y se mezcla, y cómo rehacerlo.
estado: en-curso
actualizado: 2026-12-24
codigo: [trailer/guion.mjs, trailer/tomas.mjs, trailer/montaje.js, trailer/mezcla.py, trailer/gemini.mjs]
skills: []
---
# Tráiler

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Producción](INDICE.md)

**Contenido**

- [Qué cuenta](#qué-cuenta)
- [Cómo se graba](#cómo-se-graba)
- [Añadir una portada](#añadir-una-portada)
- [Música, voz y sonido](#música-voz-y-sonido)
- [Rehacerlo](#rehacerlo)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Dura 1 minuto y 52 segundos, en horizontal, a 1080p y 60 cuadros por segundo. Hay una versión en castellano y otra en inglés, cada una con la voz de Mónica, los rótulos y el juego en su idioma. No está publicado en ningún sitio.

Hay tres versiones, y los vídeos de las tres se conservan. La primera, del 23 de diciembre, en castellano, le encantó a Santiago. La segunda contaba la historia de Adela y no le gustó; su [guion](guion-del-trailer.md) está retirado. La tercera, la que montan estos archivos, es el primero en los dos idiomas, con los personajes de ahora y una explicación breve de la imprenta al principio.

## Qué cuenta

| Segundos | Qué se ve | En castellano | En inglés |
|---|---|---|---|
| 0–12 | La imprenta cerrada, en gris y rojo, que coge color. Taller, baile, función y la sala llena | Cuando cerró la vieja imprenta, los vecinos la recuperaron. Un sitio para aprender. Para bailar. Para ver una función. Un sitio donde hacer barrio | When the old print shop closed, the neighbours took it back. A place to learn. To dance. To put on a show. A place to be together |
| 12–14,6 | El cartel de «EN VENTA» y el precio | Ahora la quiere comprar un banco | Now a bank wants to buy it |
| 14,6–20 | Eli sola con su pancarta, en blanco y negro de periódico | El día uno, Eli salió a luchar por ella. No vino nadie | On day one, Eli went out to fight for it. Nobody came |
| 20–32 | Mónica, Francisco y Manuel con su miedo y su motivo; diez personas en una calle enorme; la víspera | Luego vino una librera. Un minero jubilado. Un rotulista en paro. Y de pronto, éramos diez. El miedo pesa menos si se reparte | Then came a bookseller. A retired miner. A signwriter with no work. And suddenly, we were ten. Fear weighs less when you share it |
| 32–56 | Lo que se puede hacer, de 36 a 100 personas, y la portada del periódico |  |  |
| 56–72 | «El desalojo» y sus tres salidas, y un contenedor empujado en primera persona | Van a venir a por la puerta. Puedes aguantar. Puedes quemarlo todo. O puedes sacar de aquí a quien tiene miedo. Tú decides | They're going to come for the door. You can hold the line. You can burn it all down. Or you can get the frightened ones to safety. You decide |
| 72–80 | Una sola voz canta en el corro; Eli sola otra vez; el corro | El día uno, no vino nadie. Míranos ahora | On day one, nobody came. Look at us now |
| 80–104 | La pancarta y la grúa que sube hasta ver diez mil personas; tiras de gente que llenan la pantalla |  |  |
| 104–112 | El título y «JUEGA AHORA EN TU NAVEGADOR, GRATIS» | ¿Vienes? Juega ahora en tu navegador, gratis | Are you coming? Play now in your browser. Free |

## Cómo se graba

`construir.mjs` compila el juego aparte, en `prueba-trailer.html`, con más resolución y con la cámara libre. No toca `Jugar.html` ni `src`. `camara.mjs` lo abre con un reloj propio que avanza cuadro a cuadro, así que la imagen no pierde fluidez aunque cada cuadro tarde. `tomas.mjs` describe cada plano: la misión, cómo se prepara la calle y por dónde va la cámara.

Para algunos planos se aparta gente, policía o contenedores que tapaban la cámara, y el incendio del banco se provoca. En «Aguantar», la carga no se da por terminada mientras dura el plano. `TOMA.cara` fija la expresión de una persona: sirve para que nadie sonría en un momento triste.

La variable `IDIOMA`, `es` o `en`, elige el idioma del juego, los rótulos, la voz y los cánticos. Hay que dar la misma a todas las órdenes. Las escenas del taller, el baile y la función usan el dibujo de las asambleas, con las personas colocadas para el tráiler y sin el panel de la charla. Los retoques de color, los rótulos y los papeles rasgados son del montaje.

Quien va justo detrás de la pancarta de cabecera puede alternar entre empujarla y levantar su cartel, y entonces el cartel parpadea. En `revela` se le quita a Felipe, y `dir.alza()` deja alzados los de los demás. En las fichas hay que dar primero el control a otra persona y colocar después a quien se presenta: si no, vuelve andando a su fila.

## Añadir una portada

`portada.mjs` pone una imagen fija al principio o al final de un vídeo ya montado, sin volver a generarlo. La imagen se ve entera; si no es apaisada, el fondo se rellena con ella misma desenfocada. Dura tres segundos en silencio si no se indica otra cosa. El vídeo de partida no se toca: hay que dar otro nombre al resultado.

    node trailer/portada.mjs <imagen> principio|final <vídeo> <resultado> [segundos]

## Música, voz y sonido

- La música es de Lyria 4 y solo se usa aquí. No suena dentro del juego y no está en `musica/pedidos.json`.
- La voz es `Sulafat`, de Gemini. Los textos exactos están en `trailer/pedidos.json`.
- Los cánticos, sintetizados sobre las consignas de cada idioma, la batucada, el murmullo y los efectos son los sintetizados del juego. `sonidos.mjs` los saca a archivos.
- La mezcla baja la música y los cánticos cuando habla Mónica.

## Rehacerlo

Desde `manifest3`, con una carpeta de trabajo fuera del repositorio:

    node trailer/construir.mjs
    node trailer/rodar.mjs rueda <trabajo>/cuadros
    node trailer/sonidos.mjs <trabajo>/son
    python trailer/mezcla.py <trabajo>/son <trabajo>/mezcla.wav
    node trailer/montar.mjs video <trabajo>/cuadros <trabajo>/parte.mp4 0 112.2 60

Los cuadros ocupan unos 7,5 GB y se graban en unos 10 minutos con cuatro procesos. `rodar.mjs pose` guarda tres imágenes por plano para revisar el encuadre y `montar.mjs fotos` saca los segundos que se le pidan ya montados. Las dos órdenes largas se pueden repartir en varios procesos, dando a cada uno unos planos o un tramo.

La variable `ORIGEN` permite grabar desde otra copia del juego.

Si cambia el ritmo de una misión, hay que revisar los segundos de `dir.corre` de sus planos: al cambiar la policía, los de «El desalojo» se quedaron sin agentes delante.

## Relacionado

- [Guion del segundo tráiler](guion-del-trailer.md): el que se retiró.
- [Músicas](../arte/musicas.md): las que sí suenan en el juego.
- [Sonido](../arte/sonido.md): cómo se sintetizan los cánticos.
- [Historia](../historia/INDICE.md): la historia que resume el tráiler.

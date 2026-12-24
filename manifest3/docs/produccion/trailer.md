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
- [Música, voz y sonido](#música-voz-y-sonido)
- [Rehacerlo](#rehacerlo)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Dura 1 minuto y 52 segundos, en horizontal, a 1080p y 60 cuadros por segundo. Todas las imágenes salen del juego. Lo narra Mónica, en español. La primera versión le gustó a Santiago. La segunda, del 24 de diciembre, es igual pero con la Eli y los edificios nuevos. No está publicado en ningún sitio.

## Qué cuenta

| Segundos | Qué se ve | Qué dice Mónica |
|---|---|---|
| 0–12 | Eli sola con su pancarta, en blanco y negro de periódico | La última vez no vino nadie. Eli se quedó una hora con la pancarta. Por si acaso |
| 12–20 | Entra el color. La imprenta con el cartel de cierre y diez personas en una calle enorme | Hoy quieren cerrar la imprenta. Y somos diez |
| 20–32 | Mónica, Francisco y Manuel con su miedo y su motivo; la víspera y la asamblea | Una librera. Un minero jubilado. Un rotulista en paro. Cada cual, con su miedo. Pero el miedo pesa menos si se reparte |
| 32–56 | Lo que se puede hacer, de 36 a 100 personas | |
| 56–72 | «El desalojo» y sus tres salidas | Van a venir a por la puerta. Puedes aguantar. Puedes quemarlo todo. O puedes sacar de aquí a quien tiene miedo. Tú decides |
| 72–80 | Una sola voz canta en el corro; Eli sola otra vez | La última vez no vino nadie. Cuéntanos ahora |
| 80–104 | La misma pancarta y la grúa que sube hasta ver diez mil personas; tiras de gente que llenan la pantalla | |
| 104–112 | El título | ¿Vienes? |

El primer plano de los diez y el de los diez mil empiezan igual a propósito: la respuesta a la primera frase es la imagen.

## Cómo se graba

`construir.mjs` compila el juego aparte, en `prueba-trailer.html`, con más resolución y con la cámara libre. No toca `Jugar.html` ni `src`. `camara.mjs` lo abre con un reloj propio que avanza cuadro a cuadro, así que la imagen no pierde fluidez aunque cada cuadro tarde. `tomas.mjs` describe cada plano: la misión, cómo se prepara la calle y por dónde va la cámara.

Para algunos planos se aparta gente, policía o contenedores que tapaban la cámara, y el incendio del banco se provoca. En «Aguantar», la carga no se da por terminada mientras dura el plano. `TOMA.cara` fija la expresión de una persona: Eli sale asustada cuando está sola, porque su cara de siempre sonríe, y Mónica también al poner a salvo a la gente. No se dibuja nada que el juego no tenga. Los retoques de color, los rótulos y los papeles rasgados son del montaje.

## Música, voz y sonido

- La música es de Lyria 4 y solo se usa aquí. No suena dentro del juego y no está en `musica/pedidos.json`.
- La voz es `Sulafat`, de Gemini. Los textos exactos están en `trailer/pedidos.json`.
- Los cánticos, la batucada, el murmullo y los efectos son los sintetizados del juego. `sonidos.mjs` los saca a archivos.
- La mezcla baja la música y los cánticos cuando habla Mónica.

## Rehacerlo

Desde `manifest3`, con una carpeta de trabajo fuera del repositorio:

    node trailer/construir.mjs
    node trailer/rodar.mjs rueda <trabajo>/cuadros
    node trailer/sonidos.mjs <trabajo>/son
    python trailer/mezcla.py <trabajo>/son <trabajo>/mezcla.wav
    node trailer/montar.mjs video <trabajo>/cuadros <trabajo>/parte.mp4 0 112.2 60

Los cuadros ocupan unos 7,5 GB y se graban en unos 10 minutos con cuatro procesos. `rodar.mjs pose` guarda tres imágenes por plano para revisar el encuadre y `montar.mjs fotos` saca los segundos que se le pidan ya montados. Las dos órdenes largas se pueden repartir en varios procesos, dando a cada uno unos planos o un tramo.

La variable `ORIGEN` permite grabar desde otra copia del juego. La segunda versión se grabó desde `develop` del 24 de diciembre.

Si cambia el ritmo de una misión, hay que revisar los segundos de `dir.corre` de sus planos: al cambiar la policía, los de «El desalojo» se quedaron sin agentes delante.

## Relacionado

- [Músicas](../arte/musicas.md): las que sí suenan en el juego.
- [Sonido](../arte/sonido.md): cómo se sintetizan los cánticos.
- [Historia](../historia/INDICE.md): la historia que resume el tráiler.

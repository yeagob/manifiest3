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

Dura 1 minuto y 52 segundos, en horizontal, a 1080p y 60 cuadros por segundo. Lo narra Mónica, en español. No está publicado en ningún sitio.

Hay dos versiones. La primera, del 23 de diciembre, le encantó a Santiago y se conserva. La segunda, la que montan estos archivos, sigue el [guion del segundo tráiler](guion-del-trailer.md): la imprenta como casa del barrio.

## Qué cuenta

Lo que dice Mónica está, con sus segundos, en el [guion](guion-del-trailer.md#narración).

| Segundos | Qué se ve |
|---|---|
| 0–13 | Adela y Eli solas en la sala de la imprenta, en blanco y negro. La caja de letras y la E, que se pone roja |
| 13–20 | Solo conservan el color los rojos. Entra todo el color con la sala llena |
| 20–26 | Felipe, Carmen y Rosa, con su día: letras, café y baile |
| 26–32 | El cartel de «EN VENTA» y la fachada con el precio |
| 32–56 | Lo que se puede hacer, de 36 a 100 personas, y la portada del periódico |
| 56–72 | «El desalojo»: aguantar, empujar un contenedor en primera persona, sacar a la gente mayor y la carga |
| 72–80 | La sala casi en silencio. Adela mira a Eli y Eli vuelve a tener color |
| 80–104 | La pancarta y la grúa hasta ver diez mil personas, con «AQUÍ APRENDIERON», «AQUÍ SE CONOCIERON» y «Y AQUÍ SE QUEDAN» |
| 104–112 | El título y «JUEGA AHORA EN TU NAVEGADOR, GRATIS» |

## Cómo se graba

`construir.mjs` compila el juego aparte, en `prueba-trailer.html`, con más resolución y con la cámara libre. No toca `Jugar.html` ni `src`. `camara.mjs` lo abre con un reloj propio que avanza cuadro a cuadro, así que la imagen no pierde fluidez aunque cada cuadro tarde. `tomas.mjs` describe cada plano: la misión, cómo se prepara la calle y por dónde va la cámara.

Para algunos planos se aparta gente, policía o contenedores que tapaban la cámara, y el incendio del banco se provoca. En «Aguantar», la carga no se da por terminada mientras dura el plano. `TOMA.cara` fija la expresión de una persona: sirve para que nadie sonría en un momento triste.

Las escenas de la sala usan el dibujo de las asambleas, con las personas colocadas para el tráiler y sin el panel de la charla. La caja de letras es lo único que el juego no tiene: la dibuja el montaje con el mismo papel. También son del montaje los retoques de color, los rótulos y los papeles rasgados.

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

La variable `ORIGEN` permite grabar desde otra copia del juego.

Si cambia el ritmo de una misión, hay que revisar los segundos de `dir.corre` de sus planos: al cambiar la policía, los de «El desalojo» se quedaron sin agentes delante.

## Relacionado

- [Guion del segundo tráiler](guion-del-trailer.md): la idea, las frases y los planos.
- [Músicas](../arte/musicas.md): las que sí suenan en el juego.
- [Sonido](../arte/sonido.md): cómo se sintetizan los cánticos.
- [Historia](../historia/INDICE.md): la historia que resume el tráiler.

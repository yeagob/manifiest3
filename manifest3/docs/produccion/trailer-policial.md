---
titulo: Tráiler policial
resumen: El reverso del tráiler de la imprenta: la misma campaña contada por la policía, qué se ve segundo a segundo y cómo rehacerlo.
estado: hecho
actualizado: 2026-12-25
codigo: [trailer/policia/guion.mjs, trailer/policia/tomas-calle.mjs, trailer/policia/tomas-accion.mjs, trailer/policia/montaje.js, trailer/policia/mezcla.py]
skills: []
---
# Tráiler policial

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Producción](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [Qué cuenta](#qué-cuenta)
- [Qué no está en el juego](#qué-no-está-en-el-juego)
- [Cómo está hecho](#cómo-está-hecho)
- [Rehacerlo](#rehacerlo)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué es

El tráiler policial cuenta la campaña de la imprenta desde el otro lado: unos okupas han entrado, el edificio no les pertenece y la policía tiene que desalojarlo mientras cada día son más. Lo pidió Santiago el 25 de diciembre de 2026 como reverso del [tráiler de la imprenta](trailer.md), en serio y sin ironía, para un público de derechas. Dura 80 segundos, en horizontal, a 1080p y 60 cuadros por segundo, solo en castellano. No está publicado en ningún sitio.

## Qué cuenta

Narra un mando veterano, en primera persona del plural.

| Segundos | Qué se ve | Qué se oye |
|---|---|---|
| 0–15 | La imprenta cerrada, en blanco y negro; la sala llena; la fachada con el sello «NO ES SUYO»; una fila de escudos | La vieja imprenta cerró hace años. Un día, entraron los okupas. Y se quedaron. Ese edificio no es suyo. Y hay orden de desalojarlo |
| 15–24 | La mani crece: 10, 30, 60 y 100 personas | El día uno, eran diez. Parecía fácil. Pero cada día, eran más |
| 24–30 | Tres agentes, con su nombre y un dato de su vida | Nosotros también tenemos nombre. Familia. Y miedo |
| 30–45 | Lo que se ordena en [«El turno de Ferrer»](../policia/al-mando.md): desplegar, formar la línea, dar la orden, hablar, relevar y cargar | |
| 45–62 | La madrugada ante la imprenta: furgones, contenedor, banco ardiendo, piedras, un agente en el suelo y la fila quieta | De madrugada, fuimos a por la puerta. Levantaron barricadas. Quemaron un banco. Y la línea aguantó. El día uno, eran diez. Miradlos ahora |
| 62–70 | Desde detrás de los escudos, la cámara sube hasta ver diez mil personas | |
| 70–80 | El título, «LA IMPRENTA SE DESALOJA» y «JUEGA AHORA EN TU NAVEGADOR, GRATIS» | ¿Aguantarás la línea? Juega ahora en tu navegador. Gratis |

## Qué no está en el juego

- El desalojo no se puede jugar desde la policía. En «El turno de Ferrer» se corta el paso a la plaza, y [«El desalojo»](../historia/misiones/el-desalojo.md) se juega defendiendo la puerta.
- Los planos de 45 a 62 se colocan a mano en la misión «El desalojo»: posiciones de los agentes, piedras, contenedor y agente herido. En la carga y en el relevo también se coloca a la gente. En la carga, además, quien retrocede se da la vuelta; en el juego casi todos andan hacia atrás mirando a la policía.
- En la calle los agentes llevan siempre casco. Las tres caras son las de sus fichas.
- «CERRADO» y «SE VENDE», en la persiana del primer plano, solo existen en la copia que se graba.
- Los rótulos de los furgones salen del revés en el juego cuando miran a la izquierda. En el tráiler se corrige solo para esos planos.

## Cómo está hecho

Todo vive en `trailer/policia` y sigue el sistema del otro tráiler. `guion.mjs` lleva los segundos, los rótulos y las frases; `tomas.mjs` reúne los planos propios y cuatro del tráiler de la imprenta. La voz es `Charon`, de Gemini, y la música, de Lyria; los textos con los que se pidieron están en `pedidos-voz.json` y `pedidos-musica.json`. Los efectos y los cánticos son los sintetizados del juego.

## Rehacerlo

Desde `manifest3`. Las órdenes de grabar y montar se pueden repartir en tres procesos como mucho: con más, el ordenador se queda sin memoria.

    node trailer/policia/construir.mjs
    node trailer/policia/rodar.mjs rueda trailer/policia/cuadros
    node trailer/policia/sonidos.mjs trailer/policia/son
    python trailer/policia/mezcla.py trailer/policia/son trailer/policia/salida/mezcla.wav
    node trailer/policia/montar.mjs video <carpeta>/parte.mp4 0 80 60 1/3
    node trailer/policia/montar.mjs une <carpeta>/parte.mp4 3

`rodar.mjs pose` saca tres imágenes por plano y `montar.mjs fotos`, los segundos que se pidan ya montados.

## Relacionado

- [Tráiler](trailer.md): el de la imprenta, al que da la vuelta.
- [Al mando de la policía](../policia/al-mando.md): el modo que enseña.
- [La imprenta](../historia/la-imprenta.md): la historia que comparten.

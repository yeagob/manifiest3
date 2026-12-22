---
titulo: Jugar en compañía dentro del juego
resumen: Las pantallas del multijugador montadas en una copia del juego, con tres personas y servidor local.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Jugar en compañía dentro del juego

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Proceso](../INDICE.md) › [Pasos](INDICE.md)

**Contenido**

- [Qué se buscaba](#qué-se-buscaba)
- [Cómo se hizo](#cómo-se-hizo)
- [Qué cambió y por qué](#qué-cambió-y-por-qué)
- [Imágenes](#imágenes)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué se buscaba

Comprobar que varias personas comparten una mani de principio a fin dentro del juego, y no solo en una página de prueba.

## Cómo se hizo

Se copió el juego fuera del proyecto, se conectó la sala a `src/main.js` y se arrancó `servidor/local.mjs`. Tres navegadores sin ventana, uno de 390×844, entraron con perfiles distintos. Cada parte la jugó entera el jugador automático de `tests/bot.js`. Después, una sola persona jugó las dos jornadas de una campaña propia.

## Qué cambió y por qué

Hubo tres pasadas y las tres escribieron en los mismos archivos, así que aquí solo está la última. En las primeras se veía el periódico detrás de los textos, y al terminar la última parte no se abría sola la portada común. Las dos cosas se corrigieron.

La captura de la campaña dice «Una plaza a oscuras» aunque la mani llegó bien, porque solo jugó un grupo de tres. Después se cambió esa regla en `src/huellas.js`: ahora ese titular queda para cuando no juega nadie, se dispersan todos los grupos o se pierde mucha gente.

Cuando los cambios entraron en `Jugar.html` se repitió la prueba sobre ese archivo. Son las imágenes de las 18:34 en adelante, y ahí la portada de la campaña ya sale con el titular corregido.

## Imágenes

<!-- imagenes:inicio -->

19 imágenes, por orden.

| | | |
|---|---|---|
| [![1-inicio](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/1-inicio.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/1-inicio.jpg)<br>1-inicio, 18:18 | [![2-convocar](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/2-convocar.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/2-convocar.jpg)<br>2-convocar, 18:18 | [![3-esperando](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/3-esperando.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/3-esperando.jpg)<br>3-esperando, 18:19 |
| [![4-invitada-movil](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/4-invitada-movil.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/4-invitada-movil.jpg)<br>4-invitada-movil, 18:19 | [![5-grupo-movil](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/5-grupo-movil.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/5-grupo-movil.jpg)<br>5-grupo-movil, 18:19 | [![bruna-jugando](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/bruna-jugando.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/bruna-jugando.jpg)<br>bruna-jugando, 18:19 |
| [![cloe-jugando](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/cloe-jugando.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/cloe-jugando.jpg)<br>cloe-jugando, 18:19 | [![6-portada](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/6-portada.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/6-portada.jpg)<br>6-portada, 18:19 | [![7-portada-movil](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/7-portada-movil.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/7-portada-movil.jpg)<br>7-portada-movil, 18:19 |
| [![8-campana](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/8-campana.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/8-campana.jpg)<br>8-campana, 18:19 | [![alba-jugando](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/alba-jugando.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/alba-jugando.jpg)<br>alba-jugando, 18:19 | [![1-inicio-2](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/1-inicio-2.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/1-inicio-2.jpg)<br>1-inicio-2, 18:34 |
| [![3-esperando-2](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/3-esperando-2.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/3-esperando-2.jpg)<br>3-esperando-2, 18:34 | [![4-invitada-movil-2](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/4-invitada-movil-2.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/4-invitada-movil-2.jpg)<br>4-invitada-movil-2, 18:35 | [![5-grupo-movil-2](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/5-grupo-movil-2.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/5-grupo-movil-2.jpg)<br>5-grupo-movil-2, 18:35 |
| [![6-portada-2](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/6-portada-2.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/6-portada-2.jpg)<br>6-portada-2, 18:35 | [![7-portada-movil-2](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/7-portada-movil-2.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/7-portada-movil-2.jpg)<br>7-portada-movil-2, 18:35 | [![8-campana-2](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/8-campana-2.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/8-campana-2.jpg)<br>8-campana-2, 18:35 |
| [![alba-jugando-2](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/alba-jugando-2.jpg)](../imagenes/2026-12-22-1822-jugar-en-compania-dentro-del-juego/alba-jugando-2.jpg)<br>alba-jugando-2, 18:35 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

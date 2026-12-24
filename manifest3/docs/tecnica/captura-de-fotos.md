---
titulo: Captura de fotos
resumen: Cómo una foto de la partida pasa a ser una imagen, dónde se guarda y qué debe entregar la escena.
estado: hecho
actualizado: 2026-12-22
codigo: [src/camara.js]
skills: []
---
# Captura de fotos

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Técnica](INDICE.md)

**Contenido**

- [Cómo funciona](#cómo-funciona)
- [Los ángulos](#los-ángulos)
- [Órdenes](#órdenes)
- [Qué necesita de la escena](#qué-necesita-de-la-escena)
- [Guardado](#guardado)
- [Límites](#límites)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->


Una foto tiene dos partes que se guardan por separado: sus datos, que viven en la partida, y su imagen, que solo vive en el navegador. Así la simulación no toca la pantalla y una foto se puede pedir por red sin enviar la imagen.

## Cómo funciona

1. Al abrir el visor, `src/camara.js` pone `v.giro` y la escena pinta la vista desde esa persona. `main.js` no avanza la partida mientras el visor está abierto.
2. Al disparar se envía la orden `foto` con el ángulo, el campo y si es un selfi.
3. `foto`, en `src/prensa.js`, decide qué se ve y añade los datos a `s.photos`.
4. `revisa`, en `src/camara.js`, encuentra la foto sin imagen en el mismo fotograma y pide a la escena un fotograma limpio con ese mismo giro.
5. La imagen se guarda en JPEG de 960 × 640.

Las fotos de una vecina o de un compañero siguen el mismo camino sin visor. Se pintan aparte y quien juega no lo nota.

## Los ángulos

`ang` va en radianes: 0 mira hacia la cabeza de la mani, `PI/2` hacia el primer plano y `-PI/2` hacia la fachada. Es siempre hacia dónde mira el objetivo, también en un selfi. El campo es el ángulo horizontal de lo que cabe en el marco. El visor calcula el de la pantalla entera para que la foto coincida con lo que se ve.

## Órdenes

| Orden | Datos |
|---|---|
| `foto` | Ángulo, campo y 1 si es un selfi |
| `compartir` | Red, número de la foto o 0, y posición de la frase |
| `portada` | Número de la foto. Solo vale con la misión terminada y una vez |

## Qué necesita de la escena

`v.giro` y `fotograma` con `giro`, descritos en [Dibujo en WebGL](dibujo-webgl.md).

## Guardado

Las imágenes van en `localStorage`, en la clave `manifest3:fotos`, agrupadas por partida con `s.rollo`. Se conservan las tres últimas y, si no caben, menos. Una foto sin imagen no se ofrece para la portada ni para compartir.

## Límites

- Lo que reconoce la foto depende de la posición y el ángulo, no de si alguien lo tapa.
- El texto de una publicación se elige entre frases escritas; no se teclea.
- Solo se para la partida de quien juega. En una partida en compañía cada cual juega la suya, así que no afecta a nadie más.

## Cómo se comprueba

Desde `manifest3`:

- `node --test tests/prensa.test.js` prueba las reglas sin navegador.
- `node qa/prensa.mjs <carpeta> [escritorio|vertical|horizontal]` recorre en `Jugar.html` el visor, el selfi, la red, un aviso, las noticias, las llamadas y la portada, y guarda capturas.

## Relacionado

- [Fotografiar](../acciones/fotografiar.md)
- [Reparto de módulos](reparto-de-modulos.md)

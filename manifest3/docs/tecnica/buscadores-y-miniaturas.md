---
titulo: Buscadores y miniaturas
resumen: Qué texto, icono y miniatura enseñan Google y las redes al compartir el juego, en cada idioma, y cómo se rehacen.
estado: hecho
actualizado: 2026-12-26
codigo: [servidor/cabecera.mjs, servidor/publicar.mjs, vercel.json, qa/miniatura.mjs, tests/cabecera.test.js]
skills: [localizacion]
---
# Buscadores y miniaturas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Técnica](INDICE.md)

**Contenido**

- [Una dirección por idioma](#una-dirección-por-idioma)
- [Qué lleva cada página](#qué-lleva-cada-página)
- [Rehacer la miniatura y los iconos](#rehacer-la-miniatura-y-los-iconos)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Límites](#límites)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Al pegar un enlace al juego, cada red enseña un título, una frase y una miniatura con la imagen principal del juego. Los textos salen en el idioma de ese enlace. Los mismos datos, más una descripción, los lee Google.

## Una dirección por idioma

| Dirección | Idioma del juego | Textos |
|---|---|---|
| [manifiest3.vercel.app](https://manifiest3.vercel.app) | El del navegador | Castellano |
| [/es](https://manifiest3.vercel.app/es) | Castellano | Castellano |
| [/en](https://manifiest3.vercel.app/en) | Inglés | Inglés |
| `/?lang=es`, `/?lang=en` | El del parámetro | Llevan a la dirección de ese idioma |

Las redes leen la página sin ejecutar el juego y no dicen de forma fiable en qué idioma está quien mira. Por eso cada idioma tiene su propia página, con los textos ya escritos. El botón de [compartir](../interfaz/compartir.md) manda la del idioma en que se juega. Cómo elige idioma el juego está en [Localización](localizacion.md).

## Qué lleva cada página

- Título y descripción para buscadores, la dirección propia y las de los demás idiomas.
- Título, frase, miniatura de 1200 × 630, la misma en todos los idiomas porque solo lleva el nombre del juego, y su texto alternativo para las redes, en los formatos Open Graph y Twitter.
- Una ficha de videojuego en el formato de [schema.org](https://schema.org/VideoGame).
- El icono en varios tamaños y el manifiesto con el que un móvil añade el juego a la pantalla de inicio.
- Un texto corto para quien tenga JavaScript apagado.

También se publican `robots.txt` y `sitemap.xml`. Los textos están en `PRESENTACION`, en `servidor/cabecera.mjs`. `servidor/publicar.mjs` los pone delante de los estilos, porque algunas redes solo leen el principio de la página. `Jugar.html` no los lleva: solo hacen falta en internet.

## Rehacer la miniatura y los iconos

Desde `manifest3`, `node qa/miniatura.mjs` recorta la [imagen en tonos rojos que pasó Santiago](../proceso/pasos/2026-12-26-1016-imagen-principal-en-rojo-para-compartir.md), dibuja los iconos y guarda todo en `web`. Del original solo se pierde una franja de abajo. Si la miniatura cambia, conviene darle otro nombre en `MINIATURA`, en `servidor/cabecera.mjs`, para que las redes no enseñen la guardada.

## Cómo se comprueba

`node --test tests/cabecera.test.js` mira que cada idioma tenga todos sus textos con un largo que no se corte, que existan las imágenes y que `vercel.json` lleve cada parámetro a su página.

## Límites

- No se ha probado en las redes de verdad: hace falta que esté publicado. Se puede mirar entonces con el [depurador de Facebook](https://developers.facebook.com/tools/debug/).
- Las redes guardan la miniatura. Si se cambia, pueden tardar días en enseñar la nueva.
- Las direcciones de `vercel.json` se han probado con un servidor que las imita, no en Vercel.

## Relacionado

- [Compartir fuera del juego](../interfaz/compartir.md)
- [Localización](localizacion.md)
- [Publicar en internet](publicar-en-internet.md)

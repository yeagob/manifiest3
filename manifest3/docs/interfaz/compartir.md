---
titulo: Compartir fuera del juego
resumen: Cómo se envían el juego, las fotos y las portadas del periódico por los canales del móvil o del ordenador, y qué iconos hay en la portada.
estado: hecho
actualizado: 2026-12-26
codigo: [src/compartir.js, src/compartir.css, tests/compartir.test.js, qa/compartir.mjs]
skills: [mobile-friendly]
---
# Compartir fuera del juego

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Los iconos de la portada](#los-iconos-de-la-portada)
- [Dónde está el botón](#dónde-está-el-botón)
- [Qué se envía](#qué-se-envía)
- [En el móvil y en el ordenador](#en-el-móvil-y-en-el-ordenador)
- [Límites](#límites)
- [Cómo funciona](#cómo-funciona)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Compartir manda el juego, una foto o una portada fuera de Manifiest, siempre con el enlace al juego en el idioma en que se está jugando: [manifiest3.vercel.app/es](https://manifiest3.vercel.app/es) o [manifiest3.vercel.app/en](https://manifiest3.vercel.app/en). La miniatura y el texto que enseña cada red al pegarlo están en [Buscadores y miniaturas](../tecnica/buscadores-y-miniaturas.md). No es lo mismo que publicar en las [redes inventadas](../acciones/comunicar-en-redes.md), que ocurre dentro de la partida.

## Los iconos de la portada

Están arriba a la derecha de la pantalla principal:

| Icono | Qué hace |
|---|---|
| Una bolita unida por dos líneas a otras dos | Comparte el juego |
| El gato de GitHub | Abre el [repositorio](https://github.com/yeagob/manifiest3) en otra pestaña |
| Un bichito | Abre el formulario de Google para dar una opinión o explicar un problema. No se ve mientras no haya formulario |

El formulario pregunta poco: qué te ha parecido, qué problema has tenido y dónde juegas. La versión del juego llega ya escrita. Su enlace prerrellenado va en `OPINION`, en `src/compartir.js`, con la palabra `VERSION` donde `formulario` pone la versión. Al escribirlo aparece el bichito.

## Dónde está el botón

| Sitio | Qué comparte |
|---|---|
| Portada del juego | El enlace, con una frase |
| Al hacer una foto, junto a «Publicar» | Esa foto |
| [Teléfono](telefono.md), sobre cada foto publicada y sobre la que se va a publicar | Esa foto |
| [Portada del día siguiente](../historia/portada-del-dia-siguiente.md) | La portada del periódico |

## Qué se envía

- **La foto** lleva debajo el pie, quién la firma y una banda con el nombre del juego y su dirección.
- **La portada** se dibuja como una página de La Voz del Barrio: cabecera, titular, entradilla si la hay, foto, pie, los dos primeros párrafos y la misma banda.

La dirección va dentro de la imagen porque algunas aplicaciones se quedan con la imagen y descartan el texto.

## En el móvil y en el ordenador

- **Con el dedo** se abre la hoja de compartir del propio teléfono, con la imagen, el texto y el enlace. Si el navegador no la tiene o falla, sale el panel.
- **Con el ratón** sale un panel con la imagen, «Copiar imagen», «Guardar imagen», «Copiar enlace» y accesos a WhatsApp, Telegram, X, Facebook, Bluesky y correo. Si el navegador puede abrir la ventana de compartir del sistema, hay un botón más.

El panel se cierra con su botón, con Escape o pinchando fuera, y deja debajo lo que hubiera abierto.

## Límites

- Las páginas de WhatsApp, Telegram y las demás solo admiten texto y enlace. La imagen hay que pegarla o adjuntarla; el panel lo dice.
- Facebook solo recibe el enlace, y pone la miniatura y el texto de la página.
- La portada común de «Jugar en compañía» no tiene botón de compartir.
- La hoja del teléfono está probada con una simulación, no en un móvil de verdad.

## Cómo funciona

El botón se escribe con `botonCompartir(accion)` y la orden es `enviar:juego`, `enviar:foto:<número>` o `enviar:portada`. La atiende `enviar`, en `src/main.js`, que llama a `compartir({titulo,texto,nombre,imagen})`. `imagen` es una función que devuelve un lienzo o una promesa de un lienzo; sin ella solo se envía el enlace. `laminaFoto` y `laminaPortada` dibujan los dos que hay.

## Cómo se comprueba

Desde `manifest3`:

- `node --test tests/compartir.test.js` prueba los enlaces y los botones.
- `node qa/compartir.mjs <carpeta> prueba.html [pc|vert|hor|mini]` recorre los cuatro sitios, comprueba lo que se entrega a la hoja del teléfono y guarda capturas.

## Relacionado

- [Teléfono](telefono.md)
- [Portada del día siguiente](../historia/portada-del-dia-siguiente.md)
- [Capturas de prensa y redes](../arte/galeria/prensa.md)

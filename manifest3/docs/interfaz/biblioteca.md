---
titulo: Biblioteca
resumen: Dónde se guardan las portadas conseguidas, las fotos compartidas y las del dron, y cómo se ven y se borran.
estado: hecho
actualizado: 2026-12-24
codigo: [src/album.js, src/vitrina.js]
skills: [ampliar-dron, mobile-friendly]
---
# Biblioteca

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Qué guarda](#qué-guarda)
- [Cómo se maneja](#cómo-se-maneja)
- [Límites](#límites)
- [Cómo funciona](#cómo-funciona)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

La Biblioteca guarda lo que se consigue jugando: las portadas del periódico, las fotos compartidas y las del [dron](dron.md). Se abre desde la pantalla principal y desde la pausa. Sustituye a la antigua hemeroteca.

![La pestaña del dron con seis fotos, cada una con un filtro](../capturas/dron/biblioteca.jpg)

## Qué guarda

| Pestaña | Cuándo entra algo |
|---|---|
| Portadas | Al terminar una misión con [portada](../historia/portada-del-dia-siguiente.md). Se guarda la página entera, con su foto |
| Compartidas | Al publicar una foto en [Corrillo](../acciones/comunicar-en-redes.md) o al [enviarla fuera del juego](compartir.md). Si se hace varias veces, está una sola vez |
| Dron | Al hacer una foto con el dron |

Las marcas de partidas anteriores a la Biblioteca siguen debajo de las portadas, en «Mejores marcas».

## Cómo se maneja

Al pulsar una pieza se ve en grande. «Borrar» pide confirmación. Todo funciona igual con el dedo y con el ratón.

## Límites

- Está en el navegador de quien juega: no se ve desde otro dispositivo y desaparece si se borran los datos del sitio.
- Si el navegador no deja guardar o no queda sitio, las piezas duran hasta que se cierra el juego. El dron lo avisa.
- Los textos de una portada se quedan en el idioma en el que se jugó.

## Cómo funciona

`src/album.js` usa la base de datos del navegador, IndexedDB, con el nombre `manifest3-album`. `piezas` es la biblioteca y `planos` la cinta del [vídeo de la mani](../historia/video-de-la-mani.md), que se limpia al empezar otra partida. `guardar({clase, id, titulo, pie, foto, html, puntos, gente})` añade una pieza. `src/vitrina.js` pinta las pestañas.

## Relacionado

- [Dron](dron.md)
- [Compartir fuera del juego](compartir.md)
- [Portada del día siguiente](../historia/portada-del-dia-siguiente.md)

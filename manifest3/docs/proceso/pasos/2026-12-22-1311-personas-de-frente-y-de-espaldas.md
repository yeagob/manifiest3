---
titulo: Personas de frente y de espaldas
resumen: Los personajes dibujados de frente, de espaldas y para un selfie, y el atlas con todas las piezas.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Personas de frente y de espaldas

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

Que al hacer una foto se pudiera mirar alrededor y ver a la gente desde cualquier lado.

## Cómo se hizo

Con `qa/arte.mjs`, las mismas láminas con cada persona girada. `atlas-0` guarda las piezas en blanco que el juego colorea.

## Qué cambió y por qué

Hasta aquí la gente solo se dibujaba de lado, con la cara vuelta hacia quien mira. Las vistas nuevas conservan ojos, boca, prendas, colores y poses, y cambian la cara, la nariz, el pelo y el gorro por piezas de `src/vistas.js`. Los brazos y las piernas se acortan al acercarse o alejarse. En estas imágenes todavía hay caras con un solo ojo, herencia del perfil: de frente parecía un error y se corrigió en la segunda iteración.

## Imágenes

<!-- imagenes:inicio -->

5 imágenes, por orden.

| | | |
|---|---|---|
| [![frente](../imagenes/2026-12-22-1311-personas-de-frente-y-de-espaldas/frente.jpg)](../imagenes/2026-12-22-1311-personas-de-frente-y-de-espaldas/frente.jpg)<br>frente, 13:10 | [![espalda](../imagenes/2026-12-22-1311-personas-de-frente-y-de-espaldas/espalda.jpg)](../imagenes/2026-12-22-1311-personas-de-frente-y-de-espaldas/espalda.jpg)<br>espalda, 13:10 | [![cabezas-vistas](../imagenes/2026-12-22-1311-personas-de-frente-y-de-espaldas/cabezas-vistas.jpg)](../imagenes/2026-12-22-1311-personas-de-frente-y-de-espaldas/cabezas-vistas.jpg)<br>cabezas-vistas, 13:10 |
| [![selfie](../imagenes/2026-12-22-1311-personas-de-frente-y-de-espaldas/selfie.jpg)](../imagenes/2026-12-22-1311-personas-de-frente-y-de-espaldas/selfie.jpg)<br>selfie, 13:10 | [![atlas-0](../imagenes/2026-12-22-1311-personas-de-frente-y-de-espaldas/atlas-0.jpg)](../imagenes/2026-12-22-1311-personas-de-frente-y-de-espaldas/atlas-0.jpg)<br>atlas-0, 13:11 |  |

<!-- imagenes:fin -->

## Relacionado

- [Tipos de personaje](../../arte/personajes/tipos.md)
- [Dibujo en WebGL](../../tecnica/dibujo-webgl.md)
- [Iteraciones](../iteraciones.md)

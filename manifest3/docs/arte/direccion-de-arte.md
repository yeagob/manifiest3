---
titulo: Dirección de arte
resumen: Dónde está definida la estética de collage de prensa y qué archivos la dibujan.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/paper.js, src/puppet.js, src/scene.js, src/biblia.js]
skills: []
---
# Dirección de arte

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Arte](INDICE.md)

**Contenido**

- [Documentos de referencia](#documentos-de-referencia)
- [Colores comunes](#colores-comunes)
- [Texturas](#texturas)
- [Archivos que dibujan](#archivos-que-dibujan)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El juego parece un collage hecho con recortes de prensa, visto de lado. Todo se dibuja por código, sin imágenes externas.

## Documentos de referencia

| Documento | Qué contiene |
|---|---|
| [Biblia de arte](../Manifiest-biblia-de-arte.pdf) | La primera versión del juego. Sus personajes son anteriores a los recortes por tipo y aún no se ha rehecho |
| [Biblia de arte en HTML](../biblia-de-arte.html) | El archivo del que sale ese PDF. Se genera; no se edita a mano |
| [Dirección de arte v2](../Manifiest-direccion-de-arte-v2.pdf) | El documento de partida de Santiago |

La biblia se rehace con las órdenes de [Compilar y probar](../produccion/compilar-y-probar.md).

## Colores comunes

| Color | Dónde se usa | Por qué |
|---|---|---|
| Tinta | Perfiles, letras y suelas | Es el negro cálido de imprenta, no un negro puro |
| Crema | Papel, pancartas y ojos | Es el papel sin imprimir: lo que aún se puede escribir |
| Rojo | Pancartas, gritos y pañuelos | Es la segunda tinta de un periódico barato, y llama la atención |
| Ocre | Rótulos y batucada | Es la luz de la calle |
| Azul oscuro | Policía | Solo es suyo, para reconocerla de un vistazo |

Sus valores están en `src/paper.js`. Los de cada tipo de persona, en [Tipos de personaje](personajes/tipos.md).

## Texturas

- **Papel rasgado:** la gente y el barrio tienen bordes irregulares, cortados a mano. Lo policial va cortado a máquina.
- **Texto de periódico:** fachadas y objetos llevan noticias de San Telmo impresas.
- **Trama de puntos:** da sombra y piel, como en una foto de prensa barata.
- **Recorte propio:** la ropa de cada tipo sale de una publicación distinta.

## Archivos que dibujan

| Archivo | Qué hace |
|---|---|
| `src/paper.js` | Papel, colores comunes, texturas, bordes rasgados y rótulos |
| `src/puppet.js` | Personas de la primera versión. Lo sustituyen las [piezas](personajes/piezas.md) |
| `src/scene.js` | Escena de la primera versión. La sustituyen WebGL y la [ciudad](ciudad/INDICE.md) |
| `src/papeles.js` y las [piezas de la ciudad](ciudad/edificios.md) | Papeles y edificios del juego actual |
| `src/biblia.js` | Páginas de la biblia de arte |

Los colores de cada lugar están en `THEMES`, dentro de `src/levels.js`.

## Relacionado

- [Reparto](../personas/reparto.md): el campo `look` de cada persona.
- [Sonido](sonido.md)

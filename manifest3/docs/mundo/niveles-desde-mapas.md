---
titulo: Niveles desde mapas reales
resumen: Cómo una ruta marcada en una ciudad real se convierte en calles, cruces y desvíos, de dónde salen los datos y qué se puede hacer con ellos.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/callejero.js, src/ciudades.js, src/ciudad-valencia.js, src/ciudad-madrid.js, src/ciudad-barcelona.js, mapas/traer.mjs, mapas/ciudades.json, tests/mapas.test.js, qa/mapas.mjs]
skills: [ampliar-mapas]
---
# Niveles desde mapas reales

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Mundo](INDICE.md)

**Contenido**

- [Cómo funciona](#cómo-funciona)
- [Las ciudades](#las-ciudades)
- [La ruta de València](#la-ruta-de-valència)
- [De dónde salen los datos](#de-dónde-salen-los-datos)
- [Límites medidos](#límites-medidos)
- [Lo que falta](#lo-que-falta)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Una ruta se marca con unos pocos puntos sobre el plano de una ciudad real. El juego sigue las calles entre ellos y genera el nivel: tramos, cruces, plazas, edificios con nombre y desvíos. No usa inteligencia artificial ni red, solo reglas sobre los datos del mapa.

## Cómo funciona

1. **La ciudad.** Una herramienta descarga una vez las calles y los edificios y los reduce a un archivo de entre 20 y 75 KB que va dentro del juego. El ancho de cada calle se mide de fachada a fachada, y la altura sale de las plantas de sus casas.
2. **El camino.** Entre punto y punto se busca la ruta más corta, con preferencia por las avenidas y pocos giros. No se vuelve por la misma calle.
3. **Los tramos.** El camino se parte donde hay un desvío y donde cambia la calle. Las distancias se comprimen para que quepan en el largo del nivel. El ancho de las calles que se cruzan se reduce menos.
4. **Los cruces.** Las calles que quedan a la izquierda de la marcha se ven abrirse hacia el fondo, con su ángulo real y hasta donde giran o se cierran. Las de la derecha quedan detrás de la cámara. Si dos caen demasiado juntas, se queda la más importante.
5. **El ambiente.** Un tramo con mercado, instituto, avenida, callejones o edificios altos recibe su aspecto y un objetivo opcional.

Los desvíos se marcan a mano o los propone el juego: caminos por otras calles, de largo parecido, que salen de la ruta y vuelven a ella. No propone los que retroceden, tampoco por el otro lado de una avenida.

## Las ciudades

| Ciudad | Zona | Ruta de prueba |
|---|---|---|
| València | De la Gran Via de Ramón y Cajal a la Plaça de Tetuan | La de la mani final |
| Madrid | De Atocha y Lavapiés a Cibeles, Sol y la Plaza Mayor | Atocha, Paseo del Prado, Cibeles, Alcalá y Sol |
| Barcelona | De Universitat y el Raval al Born y el Pla de Palau | Universitat, Catalunya, Urquinaona, Via Laietana y Pla de Palau |

Las tres se eligen en el editor, encima del mapa. Al cambiar de ciudad se empieza una ruta nueva. Las de Madrid y Barcelona solo sirven para las pruebas y las capturas: ninguna misión las usa. Santiago pidió estas dos ciudades el 22 de diciembre de 2026 y dejó los niveles concretos para más adelante.

## La ruta de València

La mani final va de la Plaça d'Espanya a la Plaça de Tetuan. Pasa por Sant Agustí, sigue por el Mercat Central o por el institut Lluís Vives, cruza la Plaça de l'Ajuntament y llega a la Porta de la Mar. Para el último trecho se elige entre Colón, Ciutat Vella y Pintor Sorolla. Se eligió València porque en su centro están todos los lugares que la ruta ya tenía: mercado, instituto, avenida, callejones y oficinas. Además, es donde se han manifestado los docentes este año, con [salida desde Sant Agustí en febrero](https://www.elespanol.com/valencia/20260228/profesores-valencianos-salen-calle-exigir-mejores-condiciones-laborales-subida-salarial/1003744150255_0.html).

Los nombres de los lugares del juego no cambian: la historia sigue en San Telmo. Los nombres reales de las calles solo aparecen en el mapa, a la espera de que Santiago decida cómo combinarlos. Se escriben a unos 10 píxeles de pantalla con cualquier ampliación: primero las calles de la ruta, luego avenidas y calles largas, y se omite el nombre que no cabe sin pisar otro.

## De dónde salen los datos

| Fuente | Se usa | Motivo |
|---|---|---|
| OpenStreetMap | Sí | Datos abiertos y gratuitos. Obliga a citar la fuente, y en un juego vale [en el propio mapa, los créditos o el menú](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines) |
| Google Street View y Maps | No | Sus [condiciones](https://cloud.google.com/maps-platform/terms) prohíben extraer su contenido y crear otro a partir de él |

- Los archivos `ciudad-*.js` son una versión reducida de OpenStreetMap y se distribuyen con su misma licencia, la [ODbL](https://opendatacommons.org/licenses/odbl/). El resto del juego no queda afectado. Suposición: un nivel generado es una «obra producida» y no una base de datos. Las guías oficiales no hablan de niveles de juegos.
- La herramienta usa el servidor público Overpass solo para preparar una ciudad. El juego no lo llama, porque su [documentación](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html) desaconseja montar sobre él una aplicación para el público.

## Límites medidos

Medido el 22 de diciembre de 2026 en un ordenador de sobremesa, sin probar en un móvil real:

- Generar una ruta tarda menos de 100 ms la primera vez.
- València ocupa unos 60 KB, Madrid 54, Barcelona 73, y un pueblo como Santa Maria de Palautordera, 18 KB.
- En Palautordera, 47 rutas al azar dieron 47 niveles válidos, y 36 tenían desvío. Solo es una prueba del generador: ese pueblo no está en el juego.

## Lo que falta

- Las misiones de grupo siguen con rutas inventadas. Solo la mani final lleva una real.
- La misión del 11N en Santa Maria de Palautordera espera la ruta y los detalles de Santiago.
- Algunos muros y contenedores de la mani final tapan calles que se abren. `apartar` calcula dónde ponerlos.

## Cómo se comprueba

`node --test tests/mapas.test.js` genera rutas al azar en cada ciudad. `node qa/mapas.mjs plano` maneja el mapa en Chrome, con ratón y en tamaño de móvil. `node qa/mapas.mjs escena` fotografía los cruces, y `node qa/mapas.mjs ciudades` marca una ruta en Madrid y otra en Barcelona desde el editor y las juega.

## Relacionado

- [Formato de los mapas](formato-de-mapas.md)
- [Rutas](rutas.md)
- [Capturas de mapas](../arte/galeria/mapas.md)

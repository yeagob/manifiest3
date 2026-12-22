---
titulo: Edificios
resumen: Los tipos de fachada, los edificios con nombre y los locales, cómo se combinan y cómo se reparten por la calle.
estado: hecho
actualizado: 2026-12-22
codigo: [src/fachadas.js, src/singulares.js, src/comercios.js, src/laminas-ciudad.js]
skills: [ampliar-edificios]
---
# Edificios

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Arte](../INDICE.md) › [Ciudad](INDICE.md)

**Contenido**

- [Fachadas](#fachadas)
- [Edificios con nombre](#edificios-con-nombre)
- [Locales](#locales)
- [Cómo se reparten](#cómo-se-reparten)
- [Límites medidos](#límites-medidos)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

La calle se compone con piezas: fachadas por tipo, edificios con nombre, locales con marca y huecos por donde se abren otras calles. Cada pieza admite cualquier ancho y alto, así que las mismas sirven para un barrio inventado y para una calle real.

## Fachadas

Hay doce tipos en `FACHADAS`, de `src/fachadas.js`. Cada uno tiene su papel, su ventana, su remate y lo que asoma por ella.

| Tipo | Se reconoce por |
|---|---|
| `vecinal` | Ladrillo, persianas a medio bajar y ropa tendida |
| `ensanche` | Azulejo, balcones de hierro y cornisa |
| `estrecha` | Papel pintado, postigos y tejado a dos aguas |
| `bloque` | Cartón de mudanza y toldos |
| `oficina` | Folleto inmobiliario y cristales |
| `tinta` | Periódico y contraventanas |
| `piedra` | Sillares y balcones |
| `retales` | Trozos cosidos y persianas |
| `colmena` | Lija y celdas iguales |
| `madera` | Tablas y postigos |
| `medianera` | Las habitaciones de la casa derribada, con su papel pintado y la huella de la escalera |
| `nave` | Chapa y tejado en sierra |

`fachada(semilla, ancho, alto, barrio, opciones)` devuelve la pieza en metros. Con `tipo` se fuerza una; sin él, la elige el barrio. `tono` le da un color, mezclado con el del barrio, y `tienda` elige el escaparate. Sin `tipo`, las de más de 12 metros solo usan tipos que aguantan la altura.

## Edificios con nombre

En `src/singulares.js` están la imprenta, el ministerio, la Casa de la Vila, el cine, el instituto, Solaria, el mercado, la estación y la iglesia. `HITOS` une seis de ellos con los tipos de edificio de los mapas reales.

## Locales

`src/comercios.js` dibuja el bajo de cada marca y su estado. Un local está intacto, pintado, roto, ardiendo o quemado, y puede estar pintado y roto a la vez. Qué locales hay y qué cuesta atacarlos está en [Locales](../../mundo/locales.md). Al cambiar de estado, la casa se vuelve a dibujar y mientras tanto se ve la anterior.

## Cómo se reparten

Lo hace `src/calle.js`, siempre igual para el mismo nivel y la misma ruta:

1. Coloca lo fijo: edificios del tramo, locales y calles que se abren.
2. Rellena el resto con casas, sin dejar agujeros.
3. Sin mapa real, la altura cambia cada 19 metros, entre 5,5 y 17. Hay tramos bajos con cielo y tramos que lo tapan.
4. Con mapa real, la altura sale de las plantas de la calle, con alguna casa más baja o más alta. El tipo, el color y algunas tiendas salen de [la descripción de la calle](../../mundo/describir-un-sitio.md). Si no la tiene, el tipo sale de si es avenida, calle, peatonal o callejón. Además, y las esquinas llevan la placa con el nombre de la calle.
5. Un edificio real con nombre va en su sitio o en el hueco libre más cercano, hasta 18 metros. Si no cabe, no sale.

Los cruces de un mapa real nunca se mueven. Los inventados se apartan de los locales y de los muros.

## Límites medidos

A 1600×900 y en calidad alta, la calle ocupa entre 115 y 220 MB de texturas según el sitio. Falta medirlo en un teléfono de verdad.

## Cómo se comprueba

`tests/calle.test.js` recorre todos los niveles y rutas. `qa/ciudad.mjs` hace las láminas de piezas, `qa/escenario.mjs` pinta los lugares con el motor del juego y `qa/arte-ciudad.mjs` pone a los personajes delante.

## Relacionado

- [Papeles de la ciudad](papeles.md)
- [Locales](../../mundo/locales.md)
- [Formato de los mapas](../../mundo/formato-de-mapas.md)
- [Dibujo en WebGL](../../tecnica/dibujo-webgl.md)
- [Láminas de la ciudad](../galeria/ciudad.md)

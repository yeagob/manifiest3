---
titulo: Piezas y atlas
resumen: Formato de las piezas de papel, cómo se tiñen y se montan en una figura, y cómo se sacan las láminas.
estado: en-curso
actualizado: 2026-12-23
codigo: [src/atlas.js, src/figura.js, src/vistas.js, src/vehiculos.js, src/laminas.js, qa/arte.mjs]
skills: [tipos-de-personaje, cabezas]
---
# Piezas y atlas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Arte](../INDICE.md) › [Personajes](INDICE.md)

**Contenido**

- [Una pieza](#una-pieza)
- [Funciones](#funciones)
- [Frente y espalda](#frente-y-espalda)
- [Ojos cerrados y expresiones](#ojos-cerrados-y-expresiones)
- [Juguetes y criaturas a hombros](#juguetes-y-criaturas-a-hombros)
- [Límites medidos](#límites-medidos)
- [Láminas](#láminas)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Las figuras se montan con piezas que se pintan una vez al arrancar y se guardan en tres páginas de 2048 de ancho: personas y objetos en la 0, ojos, bocas y gigantes en la 1, y los vehículos en la 4, que mide 1024 de alto si caben. La 2 y la 3 son la hoja de la calle y los rótulos.

## Una pieza

`{i, nombre, pag, u0, v0, u1, v1, ox, oy, w, h}`. Las coordenadas de textura van de 0 a 1. El resto está en metros: la pieza cubre de `(-ox, -oy)` a `(w-ox, h-oy)`. Las que se tiñen están en blanco y gris.

## Funciones

| Función | Entrega |
|---|---|
| `atlas(res)` y `atlasPasos(res)` | Las páginas y las piezas, de una vez o repartidas en fotogramas |
| `aspecto(id, tipo, {botas})` | Lo que no cambia de una persona. `botas` pone calzado policial a quien se infiltra |
| `figura(emit, aspecto, estado, nivel)` | Llama a `emit(pieza, a, b, c, d, e, f, tinte)` de atrás adelante. El nivel 1 usa menos piezas |
| `vehiculo(emit, tipo, estado)` | Lo mismo para cada vehículo de `VEHICULOS`. `estado.abierto` abre la puerta trasera |
| `lienzo(ctx)` | Un `emit` para canvas 2D |
| `retrato(id, ancho, alto, bloque)`, `icono(objeto, lado)` | Un canvas para fichas, DNI e inventario |

## Frente y espalda

Con `estado.vista` en `'frente'` o `'espalda'`, `figura` dibuja a la persona por delante o por detrás con las mismas poses y objetos. Sin ese campo dibuja el perfil. Está pensado para la foto 360, con pocas figuras y grandes. Quien está en el suelo sin sentido y el gigante de frente usan el dibujo de perfil.

`mano.movil` es el teléfono en primer plano para el selfie y no se tiñe. `mano.dedos` va encima y se tiñe con la piel.

## Ojos cerrados y expresiones

`aspecto.c` guarda, para los ojos, la boca, el antifaz y la cabeza tapada, qué pieza los sustituye en cada caso. Con `estado.cierra`, `figura` pone los ojos cerrados. `estado.gesto` elige la expresión: `mira`, `contenta`, `asustada`, `canta` o `coro`, y vacío es la cara normal. Sin `gesto`, las posturas de cantar, gritar y hablar por el megáfono usan `canta`. Vale también de frente, y `retrato` lo admite como opción.

## Juguetes y criaturas a hombros

`aspecto.juguete` es `molinillo`, `peluche` o `globo`, y `aspecto.hombros`, el aspecto completo de la criatura que va encima. Dependen del identificador y solo salen en `familias`: el juguete lo reparte `aspecto` y quién lleva a una criatura lo dice `aHombros`, de `src/gente.js`. `estado.aire` es un número entero que avanza cinco veces por segundo: gira las aspas y mueve el globo y el osito. `estado.cierra2` cierra los ojos de la criatura de arriba y `estado.retrato` quita juguete y criatura.

## Límites medidos

Medido antes de añadir las vistas, los maestros y los ojos nuevos, en Chrome de escritorio y con resolución 128: el atlas tarda 1,3 segundos, por lo que conviene `atlasPasos`; calcular 600 figuras cuesta unos 2 ms sin contar el dibujo; una persona de ejemplo usa 21 piezas, y 13 en el nivel 1. Con resolución 96 también caben todas las piezas; `atlasPasos` reparte la carga en 61 pasos, y el más largo tardó 168 ms. No está medido en un móvil real.

Con todo añadido son 1.290 piezas. Con resolución 128 ocupan 1.216 de los 2.048 de alto de la página 0 y 1.202 de la 1; con 160, que es la calidad alta, 1.789 y 1.637. Por eso los ojos y las bocas pasaron a la página 1: en la 0 ya no cabían. Las expresiones alargan la preparación del atlas de unos 0,55 a unos 0,73 segundos en un servidor sin tarjeta gráfica. Cada persona sigue usando 21 piezas, y 13 en el nivel 1; quien lleva a una criatura a hombros usa más. Con 384 personas en la zona de las familias se pintan 6.106 piezas, un 3 % más que sin juguetes ni criaturas a hombros. Decidir quién parpadea entre 10.000 personas cuesta 0,24 ms por fotograma, medido fuera del navegador.

## Láminas

`node qa/arte.mjs todo` rehace las láminas de `docs/capturas/personajes`. Con el nombre de un tipo rehace solo la suya. Un tercer argumento añade un sufijo al nombre: `node qa/arte.mjs todo docs/capturas/personajes -4` guarda una iteración nueva sin pisar las anteriores. `mostrar(nombre, fondo)`, en `src/laminas.js`, acepta una función `fondo(ctx, ancho, alto, color, suelo)` que sustituye al fondo de papel en las láminas que tienen suelo. Con `todo` salen también las dos hojas `atlas-`, que se borran.

## Relacionado

- [Tipos de personaje](tipos.md)
- [Reparto de módulos](../../tecnica/reparto-de-modulos.md)

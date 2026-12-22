---
titulo: Piezas y atlas
resumen: Formato de las piezas de papel, cómo se tiñen y se montan en una figura, y cómo se sacan las láminas.
estado: en-curso
actualizado: 2026-12-22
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
- [Límites medidos](#límites-medidos)
- [Láminas](#láminas)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Las figuras se montan con piezas que se pintan una vez al arrancar y se guardan en dos páginas de 2048 por 2048: personas y objetos en la 0, gigantes y vehículos en la 1.

## Una pieza

`{i, nombre, pag, u0, v0, u1, v1, ox, oy, w, h}`. Las coordenadas de textura van de 0 a 1. El resto está en metros: la pieza cubre de `(-ox, -oy)` a `(w-ox, h-oy)`. Las que se tiñen están en blanco y gris.

## Funciones

| Función | Entrega |
|---|---|
| `atlas(res)` y `atlasPasos(res)` | Las páginas y las piezas, de una vez o repartidas en fotogramas |
| `aspecto(id, tipo, {botas})` | Lo que no cambia de una persona. `botas` pone calzado policial a quien se infiltra |
| `figura(emit, aspecto, estado, nivel)` | Llama a `emit(pieza, a, b, c, d, e, f, tinte)` de atrás adelante. El nivel 1 usa menos piezas |
| `vehiculo(emit, tipo, estado)` | Lo mismo para `furgon`, `patrulla` y `camion` |
| `lienzo(ctx)` | Un `emit` para canvas 2D |
| `retrato(id, ancho, alto, bloque)`, `icono(objeto, lado)` | Un canvas para fichas, DNI e inventario |

## Frente y espalda

Con `estado.vista` en `'frente'` o `'espalda'`, `figura` dibuja a la persona por delante o por detrás con las mismas poses y objetos. Sin ese campo dibuja el perfil. Está pensado para la foto 360, con pocas figuras y grandes. Quien está en el suelo sin sentido y el gigante de frente usan el dibujo de perfil.

`mano.movil` es el teléfono en primer plano para el selfie y no se tiñe. `mano.dedos` va encima y se tiñe con la piel.

## Límites medidos

Medido antes de añadir las vistas, los maestros y los ojos nuevos, en Chrome de escritorio y con resolución 128: el atlas tarda 1,3 segundos, por lo que conviene `atlasPasos`; calcular 600 figuras cuesta unos 2 ms sin contar el dibujo; una persona de ejemplo usa 21 piezas, y 13 en el nivel 1. Con resolución 96 también caben todas las piezas; `atlasPasos` reparte la carga en 61 pasos, y el más largo tardó 168 ms. No está medido en un móvil real.

Con todo añadido son 492 piezas y, con resolución 128, ocupan 1148 de los 2048 de alto de la página 0 y 680 de la 1. En esas pruebas, con otros programas en marcha, el atlas tardó entre 2,6 y 4,4 segundos y las 600 figuras entre 2 y 5 ms. Hay que repetir la medida con el ordenador libre.

## Láminas

`node qa/arte.mjs todo` rehace las láminas de `docs/capturas/personajes`. Con el nombre de un tipo rehace solo la suya. Un tercer argumento añade un sufijo al nombre: `node qa/arte.mjs todo docs/capturas/personajes -3` guarda una iteración nueva sin pisar las anteriores. `mostrar(nombre, fondo)`, en `src/laminas.js`, acepta una función `fondo(ctx, ancho, alto, color, suelo)` que sustituye al fondo de papel en las láminas que tienen suelo. Con `todo` salen también las dos hojas `atlas-`, que se borran.

## Relacionado

- [Tipos de personaje](tipos.md)
- [Reparto de módulos](../../tecnica/reparto-de-modulos.md)

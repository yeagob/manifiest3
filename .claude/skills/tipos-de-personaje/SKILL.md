---
name: tipos-de-personaje
description: Cómo añadir o cambiar un tipo de personaje, una prenda, un recorte, un objeto de mano, un gigante o un vehículo dibujado de Manifiest. Úsala antes de tocar vestuario.js, prendas.js, enseres.js o vehiculos.js.
---

# Tipos de personaje

Qué es cada tipo y por qué: `manifest3/docs/arte/personajes/tipos.md`. Formato de las piezas: `manifest3/docs/arte/personajes/piezas.md`.

Si el tipo nuevo incluye la definición de personas con historia, motivos o un arco, usa antes `herbert-marcuse` para su diseño narrativo. Añadir una prenda por sí sola no requiere esa guía.

## Añadir un tipo

1. En `src/vestuario.js`, añade su entrada a `TIPOS` con paleta, prendas, sombreros, forma y porqué, y su estampado a `P`, oscuro sobre blanco para que se pueda teñir.
2. En `src/prendas.js`, añade su silueta a `CORTE`, su zapato a `CALZADO` y tres recortes a `recorte`.
3. En `src/laminas.js`, añade sus poses a `MUESTRA`.
4. Desde `manifest3`, ejecuta `node qa/arte.mjs <tipo>` y mira la lámina. Tiene que distinguirse de los demás en `node qa/arte.mjs mani`.
5. Añade su fila a `tipos.md` y su lámina a `manifest3/docs/arte/galeria/personajes.md`.

Si las mangas van de otro color que la prenda, añade `mangas` al tipo, como en `maestros`. Si lleva pancartas propias, mira `PIZARRAS` en `src/enseres.js` y `signo` en `src/figura.js`.

## Añadir otra cosa

- **Prenda:** su largo en `LARGO`, su silueta en `base`, sus detalles en `adorno`, y su nombre en `tops`.
- **Objeto de mano:** en `ENSERES`, de `src/enseres.js`, con el mismo id que en `objetos.js`.
- **Juguete de las familias:** su dibujo en `ENSERES`, su parte del reparto en `aspecto` y cómo se sujeta y se mueve en `juguete`, de `src/figura.js`. No va en `objetos.js`. Míralo con `node qa/arte.mjs criaturas`.
- **Gigante o vehículo:** en `gigantes` o `VEHICULOS`. Van en la página 1 del atlas. La versión en 3D de un vehículo sigue la skill `ampliar-maquetas`.

## Láminas

No se pisa ninguna: el tercer argumento de `qa/arte.mjs` guarda la iteración con sufijo, por ejemplo `-3`.

## Reglas

- La prenda va en blanco y gris; lo que no debe teñirse va en `adorno`.
- Cada tipo cambia color, recorte y silueta. Con uno solo no basta.
- El azul oscuro y los cortes sin rasgar son de la policía.
- Cada módulo exporta un nombre por instrucción y los nombres exportados no llevan eñes ni tildes: el compilador no los entiende.
- Cada tanda de láminas se archiva nada más generarla, también las pruebas, como dice «Archivo de iteraciones» en la skill `documentacion`.

---
titulo: Pancarta de cabecera
resumen: Dónde se lee el lema de la mani, quién sujeta la pancarta en la calle y por qué no se atraviesa.
estado: hecho
actualizado: 2026-12-26
codigo: [src/pancarta.js, src/lona.js]
skills: []
---
# Pancarta de cabecera

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Cuándo se ve](#cuándo-se-ve)
- [Qué dice](#qué-dice)
- [En la calle](#en-la-calle)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El lema de la mani se lee siempre, en pequeño, en una tira roja encima del objetivo. La pancarta de verdad está en la calle, al frente de la cabeza.

## Cuándo se ve

- La tira está siempre a la vista, en todas las misiones, con quien se maneje.
- Al pasar el ratón por la pancarta de la calle, o al tocarla, la tira crece y se oscurece dos segundos y medio.

## Qué dice

El lema de esa mani. En las misiones se elige al salir, y en las manis creadas es el que haya escrito quien la hizo.

## En la calle

La sujetan siempre dos personas, una a cada lado, y sus ids están en `s.porta`. Son de la cabeza y, si se puede, de fuera de tu grupo, para que tú te muevas con libertad. Si una cae, duda o se va, otra ocupa su sitio.

Nadie la atraviesa. Para pasar al otro lado se rodea por la acera, y con un clic la persona da la vuelta sola. A quien se queda delante, la pancarta lo empuja.

Cada persona lleva un palo. La tela se tensa entre sus manos: si una se adelanta o salta, su lado va con ella. Si la simulación no dice quiénes son, el dibujo elige a las dos personas de la primera fila que estén más a los lados. Sin dos personas, no hay tela.

El texto se lee siempre de izquierda a derecha en la vista de lado. En la de 360 grados se lee de frente y se ve del revés por detrás.

`portadores` y `telaEn`, en `src/pancarta.js`, dicen quién la lleva y por dónde pasa la tela. `src/escena.js` y `src/giro.js` la pintan.

## Relacionado

- [Pantalla de juego](pantalla.md)
- [Manifestación](../manifestacion/INDICE.md)

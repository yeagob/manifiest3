---
titulo: Pancarta de cabecera
resumen: Cuándo cruza la pancarta la parte de arriba de la pantalla, qué dice y cómo se lee en la calle.
estado: hecho
actualizado: 2026-12-22
codigo: [src/pancarta.js]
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

Quien lleva la pancarta de la mani la ve por detrás. Por eso, al manejar a alguien de la cabeza, su texto cruza la parte de arriba de la pantalla.

## Cuándo se ve

- Siempre que se maneje a alguien del bloque de cabeza que esté a menos de 14 metros de ella.
- Cinco segundos al empezar una misión.
- Al pasar el ratón por la pancarta de la calle. Con el dedo, al tocarla, durante seis segundos.

Se esconde mientras el mapa está ampliado.

## Qué dice

El lema de esa mani. En las misiones se elige al salir, y en las manis creadas es el que haya escrito quien la hizo. Es una tela con letras recortadas que cambia de tamaño para que quepa en una línea en cualquier pantalla.

## En la calle

La llevan dos personas, una junto a la acera y otra al otro lado, cada una con un palo. La tela se tensa entre sus manos: si una se adelanta o salta, su lado va con ella. La simulación dice quiénes son en `s.porta`. Si no lo dice, el dibujo elige a las dos personas de la primera fila que estén más a los lados. Sin dos personas, no hay tela.

El texto se lee siempre de izquierda a derecha en la vista de lado. En la de 360 grados se lee de frente y se ve del revés por detrás.

`portadores` y `telaEn`, en `src/pancarta.js`, dicen quién la lleva y por dónde pasa la tela. `src/escena.js` y `src/giro.js` la pintan.

## Relacionado

- [Pantalla de juego](pantalla.md)
- [Manifestación](../manifestacion/INDICE.md)

---
titulo: Vídeo de la mani
resumen: Cómo se ve al terminar un resumen de la mani desde un dron, qué momentos elige y cómo se rueda.
estado: hecho
actualizado: 2026-12-24
codigo: [src/cinta.js, src/video.js, src/vuelo.js, tests/cinta.test.js]
skills: [ampliar-dron]
---
# Vídeo de la mani

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Historia](INDICE.md)

**Contenido**

- [Cómo se ve](#cómo-se-ve)
- [Qué momentos salen](#qué-momentos-salen)
- [Cómo se rueda](#cómo-se-rueda)
- [Cómo funciona](#cómo-funciona)
- [Límites](#límites)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Al terminar una mani, bien o mal, se puede ver su vídeo: un dron la sigue desde el aire, en diagonal y a poca altura, y repasa lo que ocurrió. Es la partida de verdad, no una animación preparada.

![El dron sigue la pancarta en diagonal mientras la mani cruza una calle](../capturas/dron/video.jpg)

## Cómo se ve

El botón «Ver el vídeo de la mani» está en la pantalla final y en la portada del periódico. Dura como mucho 70 segundos. Se para y se sigue tocando la pantalla, con el botón o con Espacio, y se sale con «Cerrar» o Escape. Al acabar se puede ver otra vez.

## Qué momentos salen

Mientras se juega, la mani se graba en planos de 7 segundos y se conservan 10. Al sobrar uno se descarta el menos interesante, sin dejar grandes huecos. El principio y el final salen siempre.

Interesan, por este orden: el último cántico, una carga, un cántico, una detención, una actuación, un incendio, una consigna que canta casi todo el mundo y un baile.

## Cómo se rueda

La cámara nunca es cenital: las personas son recortes planos y desde arriba no se verían. Vuela delante de la gente, a la altura de un primer piso, y sube algo en cada plano. La primera toma baja hacia la pancarta y la última se aleja y sube. Entre medias alterna de frente, de lado y a lo largo de la mani, y cambia de acera. Si hay un momento fuerte, va hasta él.

En vertical se aleja y mira algo más arriba, para que no se llene de suelo.

## Cómo funciona

`crearCinta`, en `src/cinta.js`, guarda de cada plano la partida al empezar, lo que se pulsa y las órdenes. `crearPase` vuelve a simularlo con lo mismo y sale igual. No se graba imagen, así que pesa poco y se ve con la calidad de cada pantalla. `src/video.js` lo reproduce y `src/vuelo.js` tiene las tomas.

Los planos se guardan en la base de datos de la [Biblioteca](../interfaz/biblioteca.md): si se cierra el juego y se retoma la partida, el vídeo sigue completo.

## Límites

- Guardar un plano cuesta menos de un milisegundo con 10.000 personas, y verlo en un móvil en horizontal, unos 5 ms de cálculo por fotograma. Está medido en un ordenador sin tarjeta gráfica, no en un teléfono de verdad.
- No se guarda como archivo de vídeo ni se comparte.
- Solo se ve al terminar. Al empezar otra partida se borra.
- Se oye lo que se oía en la calle, sin música añadida.

## Cómo se comprueba

Desde `manifest3`, `node --test tests/cinta.test.js` prueba que lo repetido sale igual y que se eligen bien los planos. `node qa/dron.mjs` lo ve entero.

## Relacionado

- [Dron](../interfaz/dron.md)
- [Portada del día siguiente](portada-del-dia-siguiente.md)
- [Simulación](../tecnica/simulacion.md)

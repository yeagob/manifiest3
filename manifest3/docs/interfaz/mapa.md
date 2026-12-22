---
titulo: Mapa de la mani
resumen: Qué enseñan la ruta y la tira de la mani, cómo se amplían y cómo se salta de una zona a otra.
estado: hecho
actualizado: 2026-12-22
codigo: [src/mapa.js, src/plano.js]
skills: [mobile-friendly]
---
# Mapa de la mani

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [La ruta](#la-ruta)
- [La tira](#la-tira)
- [Saltar](#saltar)
- [Límites](#límites)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El mapa tiene dos partes: la ruta por el barrio y una tira con toda la mani, de la cola a la cabeza. Está siempre a la vista en pequeño y se amplía al pasar el ratón o al tocarlo.

## La ruta

Si la mani pasa por una ciudad real, se dibuja su recorrido sobre las calles de verdad, con sus nombres al ampliar y el crédito «© OpenStreetMap», que es obligatorio. Si no, la ruta es una línea esquemática. El plano lo hace `planoSvg` y solo se vuelve a dibujar cuando la cabeza avanza un metro, porque son miles de calles.

| Trazo | Significa |
|---|---|
| Rojo | La que ha seguido la mani |
| Negro | La acordada |
| De puntos | Las alternativas |
| Círculo | Un tramo con objetivo. Se rellena de verde al conseguirlo |
| Barra azul | El cordón policial, mientras esté cerrado. Solo en la línea esquemática |
| Rombo | La cabeza |

Ampliado, dice además el objetivo del tramo y lo que ofrece cada opción de la próxima bifurcación. Los tramos y sus objetivos están en `src/rutas.js`.

## La tira

Cada color es un tipo de bloque y su ancho es lo que ocupa. El marco es lo que se ve en pantalla y la flecha, quien se maneja. Los puntos rojos son gente que duda, está herida o retenida.

## Saltar

- Con ratón, un clic en un bloque lleva allí.
- Con el dedo, el primer toque lo elige y dice qué es; «Ir aquí» salta. Así no se salta sin querer.
- Hay botones fijos para la cabeza, el cuerpo, la cola y la persona que se maneja.

Si en la zona hay alguien a quien se pueda llevar, se pasa a esa persona. Si no, solo se mueve la mirada. La escena tapa los saltos largos con una hoja de periódico mientras carga la zona.

## Límites

Con diez mil personas hay muchos bloques y cada uno ocupa pocos píxeles. Por eso la cabeza tiene un ancho mínimo y están los botones fijos.

## Relacionado

- [Pantalla de juego](pantalla.md)
- [Dibujo en WebGL](../tecnica/dibujo-webgl.md)

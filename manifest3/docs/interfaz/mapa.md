---
titulo: Mapa de la mani
resumen: Qué enseñan la ruta y la tira de la mani, cómo se marca dónde hay que parar y cuánto falta, y cómo se salta de una zona a otra.
estado: hecho
actualizado: 2026-12-24
codigo: [src/mapa.js, src/plano.js, src/nucleo.js, src/escena.js, qa/llegada.mjs]
skills: [mobile-friendly]
---
# Mapa de la mani

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [La ruta](#la-ruta)
- [Dónde parar y cuánto falta](#dónde-parar-y-cuánto-falta)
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
| Barra azul sobre los bloques | La línea de policía o la carga, en el dibujo de la mani |
| Rombo | La cabeza |
| De rayas, dorado | En [El desalojo](../historia/misiones/el-desalojo.md), el camino hasta la salida |
| Dorado, con una bandera a cuadros | El final de la ruta. Ampliado, el cartel dice «PARAD AQUÍ» si hay que parar a mano, «VUESTRA PUERTA» en El desalojo y «FINAL» en las demás |

Donde la mani no avanza, como en El desalojo, no se dibuja ninguna ruta: el texto es «En la imprenta» y no hay distancia.

Ampliado, dice además el objetivo del tramo y lo que ofrece cada opción de la próxima bifurcación. Los tramos y sus objetivos están en `src/rutas.js`.

## Dónde parar y cuánto falta

`meta(s)`, de `src/nucleo.js`, dice el tramo de llegada y los metros que le quedan a la cabeza para entrar. El tramo es `parar` en los niveles donde la mani no se detiene sola, y la plaza en los demás. El mapa, la calle y la regla de la misión usan ese mismo dato.

Debajo de la tira, y también con el mapa ampliado, se lee la distancia. En los móviles más pequeños ocupa el sitio del número de personas, que se ve al ampliar.

| Texto | Cuándo |
|---|---|
| «Faltan 46 m» | De camino. Sobre dorado a partir de 25 metros, si hay que parar |
| «¡Parad ya! 9 m» | Dentro del tramo y andando. Son los metros que quedan antes de pasarse |
| «Habéis llegado» | Parada dentro del tramo, o dentro sin más si la mani se detiene sola |
| «Os habéis pasado» | La cabeza ha salido del tramo |

Donde hay que parar, además, la calle lo enseña: una línea a cuadros negros marca la entrada, otra a cuadros rojos el límite, el suelo entre las dos es dorado y un cartel dice «PARAD AQUÍ». No sale en las fotos.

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

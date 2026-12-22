---
titulo: Fotografiar
resumen: Cómo se hace una foto con el tiempo parado y girando 360 grados, qué reconoce, cómo se puntúa y qué fotos se guardan.
estado: hecho
actualizado: 2026-12-22
codigo: [src/prensa.js]
skills: [ampliar-prensa]
---
# Fotografiar

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Acciones](INDICE.md)

**Contenido**

- [Quién puede](#quién-puede)
- [Cómo se maneja](#cómo-se-maneja)
- [Qué reconoce](#qué-reconoce)
- [Cómo se puntúa](#cómo-se-puntúa)
- [Qué provoca](#qué-provoca)
- [Qué fotos se guardan](#qué-fotos-se-guardan)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->


Fotografiar es parar el tiempo, mirar alrededor desde los ojos de una persona y guardar ese instante. La foto que se ve después en las redes o en el periódico es la imagen de ese momento de esa partida.

## Quién puede

Cualquier persona adulta, porque todas llevan móvil, si no duda ni está en el suelo. La [periodista](../personas/periodista.md) usa además su cámara, que acerca más y cuyas fotos valen más. Las criaturas no hacen fotos.

## Cómo se maneja

«Hacer una foto» abre el visor. Está en el [teléfono](../interfaz/telefono.md) de cualquier persona adulta y, además, entre las acciones de quien lleva la cámara. La mani se queda quieta y se ve la calle desde donde está esa persona, con la gente cercana como recortes que la miran.

| | Ratón y teclado | Táctil |
|---|---|---|
| Girar, hasta dar la vuelta entera | Arrastrar, flechas o A y D | Arrastrar con un dedo |
| Mirar arriba o abajo | Arrastrar, flechas o W y S | Arrastrar con un dedo |
| Acercar | Rueda | Pellizcar con dos dedos |
| Salir en la foto | «Selfi» | «Selfi» |
| Disparar | Botón rojo, Espacio, Intro o F | Botón rojo |
| Salir | «Guardar la cámara» o Escape | «Guardar la cámara» |

El visor empieza mirando a lo más interesante que hay cerca, y un pie dice qué se está viendo. Tras disparar se enseña la foto y se elige entre repetirla, compartirla o seguir la marcha. Repetir con el tiempo parado sustituye la foto anterior.

El selfi da la vuelta al objetivo: sale quien hace la foto, y detrás, lo que tenga a su espalda.

## Qué reconoce

`ASUNTOS`, en `src/prensa.js`, es la lista de lo que puede contar una foto: una carga, una detención, un teatro, un mural, una sentada, coches que pitan o gente que baila, entre otros. Van de más a menos importancia. Si caben varios, manda el primero de la lista.

Solo cuenta lo que queda dentro del ángulo del marco y a menos de `ALCANCE` metros. Lo que está detrás o lejos no sale.

Cada asunto define cuántos puntos da, su pie, su titular y qué provoca si llega a la [portada](../historia/portada-del-dia-siguiente.md).

El cordón solo cuenta cuando la policía cierra el paso, no cuando acompaña por los lados.

Un local roto o ardiendo es un asunto distinto según de quién sea. En una tienda del barrio, el pie, el titular y el efecto hablan de una pérdida propia. En un banco, una multinacional o una inmobiliaria, dan más que hablar y restan mucho menos.

## Cómo se puntúa

Suman el asunto, la cantidad de gente que entra, que lo importante esté centrado y que ocurra más de una cosa. Restan unos puntos el móvil y el selfi. Las cuentas están en `encuadre` y en `revelar`.

## Qué provoca

- Sube la repercusión, más cuanto mejor es la foto y más con la cámara que con el móvil.
- A quien teme salir en la prensa y está cerca le sube el miedo.

## Qué fotos se guardan

| Quién la hizo | Cuántas se guardan |
|---|---|
| La persona que se maneja | `CARRETE`. Al pasarse, se pierde la de menos puntos |
| Un compañero, por su cuenta | 5 |
| Una vecina, cuando ocurre algo fuerte | 3 |

## Relacionado

- [Captura de fotos](../tecnica/captura-de-fotos.md): cómo se obtiene la imagen.
- [Comunicar en redes](comunicar-en-redes.md): publicarla sin esperar a mañana.

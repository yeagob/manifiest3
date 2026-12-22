---
titulo: Locales que se pueden atacar
resumen: Primeras capturas de la tienda Pera intacta, rota y ardiendo, y de la mani final ya sobre la ruta real de València.
estado: hecho
actualizado: 2026-12-22
codigo: []
skills: []
---
# Locales que se pueden atacar

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Proceso](../INDICE.md) › [Pasos](INDICE.md)

**Contenido**

- [Qué se buscaba](#qué-se-buscaba)
- [Cómo se hizo](#cómo-se-hizo)
- [Qué cambió y por qué](#qué-cambió-y-por-qué)
- [Imágenes](#imágenes)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué se buscaba

Santiago pidió que entre los comercios hubiera bancos y multinacionales, como una con la pera mordida, y que quien juega decidiera contra cuáles actuar. Había que comprobar que se reconocen intactos y atacados.

## Cómo se hizo

Con `node qa/capturas.mjs locales`, que coloca a Manuel ante un local de la misión `papel` con una piedra, mechero y líquido, y ejecuta las acciones del juego. Para el encuadre se fijó la marca Pera en ese local. Las otras dos salen de `node qa/capturas.mjs zonas/cabeza bloques/maestros`.

## Qué cambió y por qué

La primera prueba, con Solaria Pisos, encuadraba la cola de la mani y no el local elegido: la cámara no seguía a la persona. Después se mueve la mirada con ella. En la cabeza aparece ya el plano de València en el mapa pequeño. Hubo dos tandas anteriores de los locales y una de maestros y maestras que se sobrescribieron antes de existir esta regla y no se conservan. En una de ellas el banco ardía con el rótulo de Pera, porque la marca se cambió después de dibujar la casa.

## Imágenes

<!-- imagenes:inicio -->

6 imágenes, por orden.

| | | |
|---|---|---|
| [![locales-intacto](../imagenes/2026-12-22-1833-locales-que-se-pueden-atacar/locales-intacto.jpg)](../imagenes/2026-12-22-1833-locales-que-se-pueden-atacar/locales-intacto.jpg)<br>locales-intacto, 18:26 | [![locales-roto](../imagenes/2026-12-22-1833-locales-que-se-pueden-atacar/locales-roto.jpg)](../imagenes/2026-12-22-1833-locales-que-se-pueden-atacar/locales-roto.jpg)<br>locales-roto, 18:26 | [![locales-ardiendo](../imagenes/2026-12-22-1833-locales-que-se-pueden-atacar/locales-ardiendo.jpg)](../imagenes/2026-12-22-1833-locales-que-se-pueden-atacar/locales-ardiendo.jpg)<br>locales-ardiendo, 18:27 |
| [![zonas-cabeza](../imagenes/2026-12-22-1833-locales-que-se-pueden-atacar/zonas-cabeza.jpg)](../imagenes/2026-12-22-1833-locales-que-se-pueden-atacar/zonas-cabeza.jpg)<br>zonas-cabeza, 18:31 | [![bloques-maestros](../imagenes/2026-12-22-1833-locales-que-se-pueden-atacar/bloques-maestros.jpg)](../imagenes/2026-12-22-1833-locales-que-se-pueden-atacar/bloques-maestros.jpg)<br>bloques-maestros, 18:32 | [![solaria-primera-prueba](../imagenes/2026-12-22-1833-locales-que-se-pueden-atacar/solaria-primera-prueba.jpg)](../imagenes/2026-12-22-1833-locales-que-se-pueden-atacar/solaria-primera-prueba.jpg)<br>solaria-primera-prueba, 18:34 |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

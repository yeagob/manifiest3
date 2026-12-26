---
titulo: Usabilidad con el megáfono, los huecos y la palanca
resumen: La pantalla se queda sin pancarta arriba, la barra pasa a tener huecos fijos y en móvil se camina con una palanca.
estado: hecho
actualizado: 2026-12-26
codigo: []
skills: []
---
# Usabilidad con el megáfono, los huecos y la palanca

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

Santiago probó la 0.0.2 alfa en el móvil. Pidió liberar la parte de arriba, botones de tiempo y menú pequeños y con icono, un megáfono para pedir, una barra con huecos que se van llenando, y saber siempre quién eres y poder moverte entre la gente.

## Cómo se hizo

Con `prueba.html` en Chrome y sin tarjeta gráfica: `node qa/tamanos.mjs`, `node qa/palanca.mjs` y `node qa/paneles.mjs`, cada una en `vert`, `hor`, `mini` y `pc`. Las capturas de móvil salen a doble densidad. Las que empiezan por «antes» son de la versión anterior.

## Qué cambió y por qué

- La pancarta tapaba la parte de arriba. El lema pasa a una tira pequeña sobre el objetivo.
- Las marcas de las cosas de la calle se dibujaban encima de quien se maneja y de la gente, y se llevaban los toques. Por eso no se sabía quién eras y a veces no se elegía a nadie. Ahora se apartan, y son menos en pantallas pequeñas.
- El indicador rojo se confundía con las banderas y pancartas rojas. En su lugar va la cara de la persona.
- Los botones cambiaban de sitio y de tecla según lo que hubiera. Ahora cada cosa conserva su hueco.
- Con mucha gente no quedaba suelo libre que tocar para caminar, así que se añade la palanca.

## Imágenes

<!-- imagenes:inicio -->

31 imágenes, por orden.

| | | |
|---|---|---|
| [![vert-cabeza](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-cabeza.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-cabeza.jpg)<br>vert-cabeza, 10:11 | [![hor-cabeza](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-cabeza.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-cabeza.jpg)<br>hor-cabeza, 10:11 | [![mini-cabeza](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/mini-cabeza.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/mini-cabeza.jpg)<br>mini-cabeza, 10:11 |
| [![pc-cabeza](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-cabeza.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-cabeza.jpg)<br>pc-cabeza, 10:11 | [![vert-etiqueta](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-etiqueta.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-etiqueta.jpg)<br>vert-etiqueta, 10:11 | [![vert-huecos](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-huecos.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-huecos.jpg)<br>vert-huecos, 10:11 |
| [![vert-papel](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-papel.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-papel.jpg)<br>vert-papel, 10:11 | [![vert-pedir](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-pedir.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-pedir.jpg)<br>vert-pedir, 10:11 | [![hor-papel](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-papel.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-papel.jpg)<br>hor-papel, 10:11 |
| [![vert-relevo](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-relevo.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-relevo.jpg)<br>vert-relevo, 10:11 | [![vert-tutorial](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-tutorial.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-tutorial.jpg)<br>vert-tutorial, 10:11 | [![hor-etiqueta](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-etiqueta.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-etiqueta.jpg)<br>hor-etiqueta, 10:11 |
| [![hor-huecos](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-huecos.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-huecos.jpg)<br>hor-huecos, 10:11 | [![hor-pedir](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-pedir.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-pedir.jpg)<br>hor-pedir, 10:11 | [![hor-relevo](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-relevo.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-relevo.jpg)<br>hor-relevo, 10:11 |
| [![hor-tutorial](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-tutorial.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-tutorial.jpg)<br>hor-tutorial, 10:11 | [![pc-papel](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-papel.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-papel.jpg)<br>pc-papel, 10:11 | [![pc-etiqueta](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-etiqueta.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-etiqueta.jpg)<br>pc-etiqueta, 10:11 |
| [![pc-huecos](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-huecos.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-huecos.jpg)<br>pc-huecos, 10:11 | [![pc-pedir](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-pedir.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-pedir.jpg)<br>pc-pedir, 10:11 | [![pc-relevo](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-relevo.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-relevo.jpg)<br>pc-relevo, 10:11 |
| [![pc-tutorial](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-tutorial.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-tutorial.jpg)<br>pc-tutorial, 10:11 | [![vert-lejos](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-lejos.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-lejos.jpg)<br>vert-lejos, 10:11 | [![vert-palanca](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-palanca.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/vert-palanca.jpg)<br>vert-palanca, 10:11 |
| [![en](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/en.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/en.jpg)<br>en, 10:11 | [![hor-lejos](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-lejos.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-lejos.jpg)<br>hor-lejos, 10:11 | [![hor-palanca](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-palanca.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/hor-palanca.jpg)<br>hor-palanca, 10:11 |
| [![pc-ajena-ver](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-ajena-ver.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/pc-ajena-ver.jpg)<br>pc-ajena-ver, 10:11 | [![antes-vert](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/antes-vert.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/antes-vert.jpg)<br>antes-vert, 10:11 | [![antes-hor](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/antes-hor.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/antes-hor.jpg)<br>antes-hor, 10:11 |
| [![movil-horizontal-mapa](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/movil-horizontal-mapa.jpg)](../imagenes/2026-12-26-1010-usabilidad-con-el-megafono-los-huecos-y-la-palanca/movil-horizontal-mapa.jpg)<br>movil-horizontal-mapa, 10:11 |  |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

---
titulo: Elegir bando
resumen: Qué se ve al pulsar «Nueva partida»: los dos carteles, sus textos y el arranque de cada campaña.
estado: hecho
actualizado: 2026-12-26
codigo: [src/bandos.js, src/carteles.js]
skills: [mobile-friendly]
---
# Elegir bando

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [Los carteles](#los-carteles)
- [Qué pasa después](#qué-pasa-después)
- [En el código](#en-el-código)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué es

Al pulsar «Nueva partida», lo primero que se pregunta es con quién se sale a la calle: con la mani o con la policía. Cada bando es un cartel.

![Los dos carteles](../capturas/interfaz/elegir-bando.jpg)

## Los carteles

Son dos imágenes de Santiago. En ellas solo está el título, «MANIFIEST!». Lo demás es texto del juego, para que se [traduzca](../tecnica/localizacion.md): el rótulo que va debajo de cada título y la frase del pie.

A la de la policía se le ha quitado la franja de abajo, que llevaba el rótulo escrito en la propia imagen. Las dos están recortadas a la misma proporción.

En vertical van una encima de otra y, en horizontal, una al lado de otra.

![En vertical](../capturas/interfaz/elegir-bando-vertical.jpg)

![En horizontal](../capturas/interfaz/elegir-bando-horizontal.jpg)

## Qué pasa después

| Bando | Introducción | Primera misión |
|---|---|---|
| Mani | La de siempre, con el cartel rojo | Cuatro gatos |
| Policía | La imprenta vista desde Delegación, con el cartel azul | [Servicio ordinario](../policia/campana.md) |

![La introducción de la policía](../capturas/policia/campana-introduccion.jpg)

El color del bando tiñe las pantallas: rojo y crema para la mani, azul noche con lluvia para la policía. Empezar una campaña no borra las misiones completadas de la otra.

## En el código

- `bandos.js` guarda los textos y dibuja la elección y la introducción.
- `carteles.js` lleva las dos imágenes, en WebP y dentro del propio archivo.
- `main.js` marca el bando en `body[data-bando]`, y los colores están en `policia.css`.

## Relacionado

- [Campaña de la policía](../policia/campana.md)
- [La imprenta](../historia/la-imprenta.md)
- [Iconos](iconos.md)

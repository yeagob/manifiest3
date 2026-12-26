---
titulo: La calle partida al elegir bando
resumen: Fondo partido entre la mani y la policía, titular de papel rasgado y flecha para volver en la pantalla de elegir bando.
estado: hecho
actualizado: 2026-12-26
codigo: []
skills: []
---
# La calle partida al elegir bando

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

A Santiago le gustaban los dos carteles, pero no el fondo oscuro de periódico, el texto de arriba ni el botón de volver.

## Cómo se hizo

El fondo, el papel del titular y la flecha se pintan por código en `src/fondo-bandos.js`. La letra es Anton. Las capturas salen de `prueba.html` en Chromium, sin tarjeta gráfica, a 1280 × 760, 390 × 844 y 844 × 390.

## Qué cambió y por qué

- El fondo se parte en dos con una rasgadura, para que la pantalla cuente la elección antes de leer nada.
- El titular copia la tira de papel de «MANIFIEST!», para que parezca del mismo cartel.
- «Volver» pasa a ser una flecha de papel arriba a la izquierda y deja de estar suelto en el centro.
- En una primera vuelta la gente del fondo miraba de frente, sin rasgos, y competía con los carteles. Ahora está de espaldas. De esa vuelta no se guardaron imágenes.

## Imágenes

<!-- imagenes:inicio -->

3 imágenes, por orden.

| | | |
|---|---|---|
| [![interfaz-elegir-bando](../imagenes/2026-12-26-1552-la-calle-partida-al-elegir-bando/interfaz-elegir-bando.jpg)](../imagenes/2026-12-26-1552-la-calle-partida-al-elegir-bando/interfaz-elegir-bando.jpg)<br>interfaz-elegir-bando, 15:52 | [![interfaz-elegir-bando-vertical](../imagenes/2026-12-26-1552-la-calle-partida-al-elegir-bando/interfaz-elegir-bando-vertical.jpg)](../imagenes/2026-12-26-1552-la-calle-partida-al-elegir-bando/interfaz-elegir-bando-vertical.jpg)<br>interfaz-elegir-bando-vertical, 15:52 | [![interfaz-elegir-bando-horizontal](../imagenes/2026-12-26-1552-la-calle-partida-al-elegir-bando/interfaz-elegir-bando-horizontal.jpg)](../imagenes/2026-12-26-1552-la-calle-partida-al-elegir-bando/interfaz-elegir-bando-horizontal.jpg)<br>interfaz-elegir-bando-horizontal, 15:52 |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

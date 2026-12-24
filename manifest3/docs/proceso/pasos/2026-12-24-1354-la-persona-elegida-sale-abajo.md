---
titulo: La persona elegida sale abajo
resumen: Las cuatro barras a media anchura, el cambio de persona desde «Viene con» y el panel de abajo con «Ver» e «Interactuar».
estado: hecho
actualizado: 2026-12-24
codigo: []
skills: []
---
# La persona elegida sale abajo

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

Santiago pidió ver las cuatro barras a la vez, cambiar de persona desde «Viene con» y que los paneles dejaran de tapar la manifestación.

## Cómo se hizo

Con `node qa/paneles.mjs <tamaño> <carpeta>`, que ahora elige a alguien de la cabecera, abre y cierra «Ver» y comprueba las barras. El panel está en `persona`, en `src/ficha.js`, y su sitio en `src/style.css`.

## Qué cambió y por qué

Los botones que salían sobre la cabeza pasan abajo, junto a la tarjeta. En móvil el panel ocupa el sitio de la barra, porque los dos a la vez no caben. En la primera prueba, en 320 píxeles, «Ver» dejaba cortados los botones: se esconden las barras mientras está abierto.

## Imágenes

<!-- imagenes:inicio -->

5 imágenes, por orden.

| | | |
|---|---|---|
| [![interfaz-persona-elegida](../imagenes/2026-12-24-1354-la-persona-elegida-sale-abajo/interfaz-persona-elegida.jpg)](../imagenes/2026-12-24-1354-la-persona-elegida-sale-abajo/interfaz-persona-elegida.jpg)<br>interfaz-persona-elegida, 13:54 | [![interfaz-persona-elegida-ver](../imagenes/2026-12-24-1354-la-persona-elegida-sale-abajo/interfaz-persona-elegida-ver.jpg)](../imagenes/2026-12-24-1354-la-persona-elegida-sale-abajo/interfaz-persona-elegida-ver.jpg)<br>interfaz-persona-elegida-ver, 13:54 | [![movil-persona-elegida](../imagenes/2026-12-24-1354-la-persona-elegida-sale-abajo/movil-persona-elegida.jpg)](../imagenes/2026-12-24-1354-la-persona-elegida-sale-abajo/movil-persona-elegida.jpg)<br>movil-persona-elegida, 13:54 |
| [![movil-persona-elegida-horizontal](../imagenes/2026-12-24-1354-la-persona-elegida-sale-abajo/movil-persona-elegida-horizontal.jpg)](../imagenes/2026-12-24-1354-la-persona-elegida-sale-abajo/movil-persona-elegida-horizontal.jpg)<br>movil-persona-elegida-horizontal, 13:54 | [![progresion-llevar](../imagenes/2026-12-24-1354-la-persona-elegida-sale-abajo/progresion-llevar.jpg)](../imagenes/2026-12-24-1354-la-persona-elegida-sale-abajo/progresion-llevar.jpg)<br>progresion-llevar, 14:03 |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

---
titulo: Muros libres y lanzar apuntando
resumen: Un muro libre se usa sin llevar nada y las piedras se lanzan viendo la trayectoria
estado: hecho
actualizado: 2026-12-24
codigo: []
skills: []
---
# Muros libres y lanzar apuntando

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

Santiago no podía pintar en algunos muros ni coger piedras de un montón, y no entendía la opción «Policía» de la botella. Pidió que un muro libre se pueda usar siempre y que lanzar sea apuntar, viendo la trayectoria y dónde cae el objeto, también contra locales y cristales.

## Cómo se hizo

Con `node qa/cosas.mjs pc /tmp/q` y `vert`, sobre `prueba.html`. La escena dibuja la curva y el círculo en `src/escena.js` con las cuentas de `src/lanzamiento.js`.

## Qué cambió y por qué

El muro libre lleva al pie botes de espray y material de carteles, para que se vea que se puede usar. Al apuntar hay una fila de recortes desde la mano y una diana roja del tamaño de la dispersión. Los paneles de arriba se esconden, porque en el móvil tapaban el sitio al que se apuntaba.

## Imágenes

<!-- imagenes:inicio -->

5 imágenes, por orden.

| | | |
|---|---|---|
| [![acciones-lanzar-cristal](../imagenes/2026-12-24-1358-muros-libres-y-lanzar-apuntando/acciones-lanzar-cristal.jpg)](../imagenes/2026-12-24-1358-muros-libres-y-lanzar-apuntando/acciones-lanzar-cristal.jpg)<br>acciones-lanzar-cristal, 13:58 | [![acciones-lanzar-cristal-movil](../imagenes/2026-12-24-1358-muros-libres-y-lanzar-apuntando/acciones-lanzar-cristal-movil.jpg)](../imagenes/2026-12-24-1358-muros-libres-y-lanzar-apuntando/acciones-lanzar-cristal-movil.jpg)<br>acciones-lanzar-cristal-movil, 13:58 | [![acciones-lanzar-calle](../imagenes/2026-12-24-1358-muros-libres-y-lanzar-apuntando/acciones-lanzar-calle.jpg)](../imagenes/2026-12-24-1358-muros-libres-y-lanzar-apuntando/acciones-lanzar-calle.jpg)<br>acciones-lanzar-calle, 13:58 |
| [![acciones-muro-libre](../imagenes/2026-12-24-1358-muros-libres-y-lanzar-apuntando/acciones-muro-libre.jpg)](../imagenes/2026-12-24-1358-muros-libres-y-lanzar-apuntando/acciones-muro-libre.jpg)<br>acciones-muro-libre, 13:58 | [![acciones-muro-pintado](../imagenes/2026-12-24-1358-muros-libres-y-lanzar-apuntando/acciones-muro-pintado.jpg)](../imagenes/2026-12-24-1358-muros-libres-y-lanzar-apuntando/acciones-muro-pintado.jpg)<br>acciones-muro-pintado, 13:58 |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

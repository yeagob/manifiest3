---
titulo: Escuadrones y refuerzos por el mapa
resumen: El despliegue pasa a repartir hasta 1.300 agentes en escuadrones, y el turno gana un mapa para moverlos.
estado: hecho
actualizado: 2026-12-25
codigo: []
skills: []
---
# Escuadrones y refuerzos por el mapa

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

Santiago pidió repartir a la policía por grupos según el tamaño de la mani, cerrar las calles prohibidas y mover refuerzos por el mapa. Después fijó el máximo en 1.300 agentes en Cataluña y 1.000 en Madrid, siempre en escuadrones de cincuenta o más.

## Cómo se hizo

Con `node qa/diezmil.mjs` y `node qa/turno.mjs`, en `pc`, `vert` y `hor`, en Chrome. Las capturas son partidas de prueba, sin retoques.

## Qué cambió y por qué

- El despliegue tiene un editor por grupo y un mapa con cuántos agentes hay en cada sitio.
- «Mover» abre un mapa a un lado, para no tapar la mani.
- Las formaciones de los escuadrones son más densas, para que quepan en la calle.
- Las capturas de «El turno de Ferrer» se rehicieron con el editor nuevo y los uniformes con armadura.

## Imágenes

<!-- imagenes:inicio -->

14 imágenes, por orden.

| | | |
|---|---|---|
| [![policia-turno-despliegue](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-despliegue.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-despliegue.jpg)<br>policia-turno-despliegue, 09:21 | [![policia-turno-orden-de-disolver](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-orden-de-disolver.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-orden-de-disolver.jpg)<br>policia-turno-orden-de-disolver, 09:21 | [![policia-turno-salidas](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-salidas.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-salidas.jpg)<br>policia-turno-salidas, 09:21 |
| [![policia-turno-agentes](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-agentes.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-agentes.jpg)<br>policia-turno-agentes, 09:21 | [![policia-turno-dispersion](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-dispersion.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-dispersion.jpg)<br>policia-turno-dispersion, 09:21 | [![policia-turno-vuelta](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-vuelta.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-vuelta.jpg)<br>policia-turno-vuelta, 09:21 |
| [![policia-turno-vertical](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-vertical.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-vertical.jpg)<br>policia-turno-vertical, 09:21 | [![policia-turno-horizontal](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-horizontal.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-turno-horizontal.jpg)<br>policia-turno-horizontal, 09:21 | [![policia-escuadrones-editor](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-escuadrones-editor.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-escuadrones-editor.jpg)<br>policia-escuadrones-editor, 09:21 |
| [![policia-escuadrones-despliegue](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-escuadrones-despliegue.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-escuadrones-despliegue.jpg)<br>policia-escuadrones-despliegue, 09:21 | [![policia-escuadrones-mapa](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-escuadrones-mapa.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-escuadrones-mapa.jpg)<br>policia-escuadrones-mapa, 09:21 | [![policia-escuadrones-linea](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-escuadrones-linea.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-escuadrones-linea.jpg)<br>policia-escuadrones-linea, 09:21 |
| [![policia-escuadrones-cordon](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-escuadrones-cordon.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-escuadrones-cordon.jpg)<br>policia-escuadrones-cordon, 09:21 | [![policia-escuadrones-mapa-vertical](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-escuadrones-mapa-vertical.jpg)](../imagenes/2026-12-25-0921-escuadrones-y-refuerzos-por-el-mapa/policia-escuadrones-mapa-vertical.jpg)<br>policia-escuadrones-mapa-vertical, 09:21 |  |

<!-- imagenes:fin -->

## Relacionado

- [Iteraciones](../iteraciones.md)

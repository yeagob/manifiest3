---
titulo: Detenidos
resumen: Cómo se detiene a alguien en el modo policía, dónde se agrupa a los detenidos, quién los vigila y cómo se los lleva el furgón.
estado: hecho
actualizado: 2026-12-25
codigo: [src/detenidos.js]
skills: [ampliar-policia]
---
# Detenidos

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [A quién se puede detener](#a-quién-se-puede-detener)
- [Los pasos](#los-pasos)
- [Qué puede salir mal](#qué-puede-salir-mal)
- [Al acabar](#al-acabar)
- [Cómo se ve y se maneja](#cómo-se-ve-y-se-maneja)
- [En el código](#en-el-código)
- [Límites](#límites)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué es

Al mando de la policía, quien es detenido sigue en la calle. Dos agentes le llevan andando al lugar que ha elegido quien juega, espera allí sentado con los demás y sube al furgón cuando se da la orden. Es parte de [Al mando de la policía](al-mando.md); en las demás misiones, las detenciones son las de [Táctica policial](tactica.md).

![Cuatro detenidos sentados, dos agentes que los vigilan y el furgón al lado](../capturas/policia/detenidos-lugar.jpg)

## A quién se puede detener

- A quien ha tirado algo a un agente, durante un rato. Lleva encima «Le han visto».
- Al disolver, también a quien sigue en la calle cuando ya ha pasado el aviso y un buen rato de empujar.
- Nunca a una criatura.

## Los pasos

1. **Detener.** Es una orden de equipo. Van dos agentes por persona, hacia dos personas como mucho cada vez. Un equipo que va de camino por el mapa no puede. Si tardan demasiado, la pierden entre la gente. Cada detención sube la tensión.
2. **Elegir el lugar.** En «Detenidos» se pulsa «Elegir el lugar de detenidos» y se toca la calle. No vale encima de la mani ni pegado a ella, ni delante de una salida. En una mani larga se puede poner también detrás de la cola. Sin lugar, los agentes se quedan sujetando a la persona donde está.
3. **Agrupar.** Los detenidos van andando y se sientan. Hace falta un agente por cada tres; se queda el más cercano y los demás vuelven a su equipo. El lugar crece con la gente y se puede cambiar de sitio hasta que se pide el furgón: los detenidos van andando al nuevo.
4. **Pedir un furgón.** Viene uno de los de detenidos. Si la mani está en medio, da la vuelta y tarda más.
5. **Subirlos.** Suben de uno en uno hasta llenar las plazas.
6. **Llevárselos.** El furgón se va a comisaría y tarda en volver. Con más detenidos que plazas hacen falta varios viajes.

![Dos agentes por persona se los llevan mientras la mani protesta](../capturas/policia/detenidos-de-camino.jpg)

## Qué puede salir mal

| Pasa | Consecuencia |
|---|---|
| La mani llega al lugar | Pide que los sueltes y sube la tensión |
| Llega mucha gente, con tensión, y hay pocos agentes | Van sacando a los detenidos |
| No queda nadie que vigile | Se van |
| Hieren o se asustan los dos agentes que llevan a alguien | Se suelta |

Quien escapa vuelve a la mani.

## Al acabar

El turno no termina mientras quede alguien detenido en la calle: un aviso pide que se le lleve. «La vuelta al cuartel» y la portada dicen a cuántas personas se han llevado.

## Cómo se ve y se maneja

El lugar es una zona azul con borde de cinta, vallas detrás y un rótulo con el número. En el mapa de arriba es un cuadrado claro. El panel «Detenidos» cuenta cuántos van de camino, cuántos esperan, cuántos han subido y cuántos están en comisaría, y un botón apagado dice por qué no se puede usar. Todo va igual con ratón y con el dedo.

![En vertical](../capturas/policia/detenidos-vertical.jpg)

## En el código

`src/detenidos.js` lleva las reglas y guarda todo en `s.mando.detenidos`. `mando.js` lo llama en cada paso, y las órdenes pasan por `ordenar` con `custodiar` y uno de estos nombres: `lugar`, `furgon`, `subir` o `llevar`. El furgón es el `celular` de [Vehículos](vehiculos.md), con `abierto` mientras suben. Un agente ocupado lleva `tarea`, y así su equipo no le recoloca. El furgón se mueve con `enviar`, de `src/fuerza.js`.

## Límites

- Los detenidos no se identifican ni se sueltan a mano.
- Suposición: a quién se puede detener, cuántos agentes hacen falta y que la gente pueda sacar a los detenidos son una propuesta, pendiente de que la juegue Santiago.

## Cómo se comprueba

Desde `manifest3`, `node --test tests/detenidos.test.js` prueba las reglas. Tras `node build.mjs prueba.html`, `node qa/detenidos.mjs <pc|vert|hor> <carpeta>` hace el recorrido entero en Chrome y guarda capturas; con `LENGUA=en`, en inglés.

## Relacionado

- [Al mando de la policía](al-mando.md)
- [Táctica policial](tactica.md)
- [Repartir y mover a la policía](escuadrones.md)
- [Informe de heridos](heridos.md)

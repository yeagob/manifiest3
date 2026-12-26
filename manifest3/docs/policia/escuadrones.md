---
titulo: Repartir y mover a la policía
resumen: Cuántos agentes hay según la mani, cómo se reparten en grupos o escuadrones, qué calles hay que cerrar y cómo se mueven por el mapa.
estado: hecho
actualizado: 2026-12-26
codigo: [src/fuerza.js, src/despliegue.js, src/traslados.js, src/viajes.js, src/equipos.js]
skills: [ampliar-policia]
---
# Repartir y mover a la policía

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Cuánta fuerza hay](#cuánta-fuerza-hay)
- [Antes de salir](#antes-de-salir)
- [Las calles prohibidas](#las-calles-prohibidas)
- [Mover refuerzos](#mover-refuerzos)
- [En el código](#en-el-código)
- [Límites](#límites)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Cuánta fuerza hay

`recursos` da los agentes, el equipo y los vehículos según la gente que viene. El máximo depende de la ciudad.

| Personas | Agentes | Cómo se mandan |
|---|---|---|
| 100 | 30 | Grupos pequeños |
| 300 | 74 | Grupos pequeños |
| 1.000 | 202 | Escuadrones |
| 3.000 | 501 | Escuadrones |
| 10.000 en Madrid | 1.000 | Escuadrones |
| 10.000 en Cataluña | 1.300 | Escuadrones |

Un escuadrón tiene cincuenta agentes como mínimo. En las manis pequeñas los grupos van de dos agentes a sesenta. Nunca se maneja a un agente suelto. Las pelotas de goma aparecen desde trescientas personas y los gases, desde mil.

| Clase | Puede llevar |
|---|---|
| Agentes | Porra |
| Antidisturbios | Casco, escudo, porra, pelotas de goma y gases |

Con menos de cuarenta personas en la mani solo van agentes normales. De cada seis antidisturbios, uno lleva las pelotas y otro los gases, sin escudo. No hay camión de agua ni espray pimienta.

## Antes de salir

Un plano enseña la ruta sobre las calles reales, por dónde puede salir la gente y qué calles prohíbe Delegación. El reparto recomendado ya viene puesto. Al pulsar un grupo se cambia cuántos son, su clase, dónde se pone, qué lleva y en qué vehículos va. Se pueden crear grupos, deshacerlos o empezar de cero.

| Sitio | Para qué sirve |
|---|---|
| Detrás | Sigue a la mani |
| Delante | Cierra el paso a la plaza |
| Reserva | Descansa y releva a quien se canse |
| Una calle | La cierra con un cordón |

![Los catorce escuadrones del reparto recomendado](../capturas/policia/escuadrones-despliegue.jpg)

![El editor de un escuadrón](../capturas/policia/escuadrones-editor.jpg)

Un vehículo cerca ayuda a descansar, pero sube la tensión. El último despliegue de cada misión se guarda para la vez siguiente.

## Las calles prohibidas

Si una calle prohibida no tiene cordón, parte de la gente se va por ella. Delegación avisa y «La vuelta al cuartel» cuenta cuántas personas pasaron. El cordón necesita más agentes cuanto más ancha es la calle. Siempre tiene que quedar una calle libre: si es la última, no se puede cerrar.

![Un escuadrón cierra una calle mientras pasa la mani](../capturas/policia/escuadrones-cordon.jpg)

## Mover refuerzos

«Mover» abre el mapa, a un lado, con los destinos, la distancia y el tiempo de cada uno. Los vehículos van por las calles que la mani no ocupa, así que a veces dan un rodeo. Si no caben todos, hacen varios viajes. Sin vehículos, o si está al lado, el grupo va a pie. Mientras viaja no recibe órdenes y deja vacío el sitio de donde sale.

| Complicación | Qué pasa |
|---|---|
| Atasco | Llega más tarde |
| Gente cruzando | Llega más tarde, si va a pie |
| Obras | Busca otro camino |
| Contenedores cruzados | Busca otro camino. Solo con tensión |

Cuanto más alta es la tensión, más fácil es que haya una complicación.

![El mapa con los destinos y un escuadrón de camino](../capturas/policia/escuadrones-mapa.jpg)

![En vertical](../capturas/policia/escuadrones-mapa-vertical.jpg)

## En el código

- `fuerza.js` tiene `TOPE`, `ESCUADRON`, `recursos`, `tallas`, `planPara` y `saneaPlan`. El máximo de cada misión es `policias`, en `levels.js`, y llega como `s.mando.max`.
- `despliegue.js` dibuja el editor y el mapa, y cambia el plan con `cambiaPlan`.
- `viajes.js` busca el camino en las calles reales con `trayecto`.
- `traslados.js` lleva los viajes: `estimar`, `trasladar` y `viajesStep`. El viaje de un grupo está en `e.viaje` y su `lugar` es `viaje` hasta que llega. Una calle es `cruce:` y su número.
- `equipos.js` busca a la gente de un grupo y lo nombra: «el equipo de Ruiz» o «el escuadrón de Ruiz». `porCerca` encuentra a la gente próxima sin recorrer toda la mani.

## Límites

- Suposición: cuántos agentes hay entre los extremos, los tiempos y las probabilidades de complicación son una primera propuesta, pendiente de que la juegue Santiago.

## Cómo se comprueba

Con `node --test tests/mando.test.js` y, tras `node build.mjs prueba.html`, `node qa/diezmil.mjs <pc|vert|hor> <carpeta>`, que juega «Diez mil en Barcelona» en Chrome y mide lo que tarda cada paso.

## Relacionado

- [Al mando de la policía](al-mando.md): las órdenes, el ánimo y los finales.
- [Vehículos](vehiculos.md)
- [Armas y equipo](armas.md)

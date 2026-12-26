---
titulo: Al mando de la policía
resumen: Cómo se juega «El turno de Ferrer»: dónde se pone a los agentes, qué se les ordena, cómo les afecta y cómo puede acabar.
estado: hecho
actualizado: 2026-12-26
codigo: [src/mando.js, src/agentes.js, src/turno.js, src/turno.css]
skills: [ampliar-policia]
---
# Al mando de la policía

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [Antes: el despliegue](#antes-el-despliegue)
- [Durante: las órdenes](#durante-las-órdenes)
- [Lo que ordena Delegación](#lo-que-ordena-delegación)
- [Cómo está cada agente](#cómo-está-cada-agente)
- [Cómo puede acabar](#cómo-puede-acabar)
- [La pantalla](#la-pantalla)
- [Los datos comunes](#los-datos-comunes)
- [En el código](#en-el-código)
- [Límites](#límites)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué es

En «El turno de Ferrer» se manda a la policía durante la tarde de [La fila azul](../historia/misiones/misiones-por-grupo.md). Es el quinto servicio de la [campaña de la policía](campana.md). Se dirige a treinta agentes y la mani se mueve sola. «Diez mil en Barcelona» y «Diez mil en Madrid» son lo mismo con diez mil personas y escuadrones de cincuenta agentes o más: 1.300 en Barcelona y 1.000 en Madrid. Delegación da órdenes y quien juega decide si las cumple. Las tres están en «Misiones», en «Desde el otro lado»; la primera se abre al llegar a ella en la campaña.

No hay puntos ni un final bueno. Al terminar se lee la portada y se ve cómo vuelve cada agente al cuartel.

## Antes: el despliegue

Primero hay una [preparación](preparacion.md), con el discurso a los agentes. Después se decide cuántos agentes van a cada sitio, qué llevan y qué calles se cierran, como explica [Repartir y mover a la policía](escuadrones.md).

![El plano, las calles y los cinco grupos](../capturas/policia/turno-despliegue.jpg)

## Durante: las órdenes

Todo se dice por [radio](radio.md). Se pulsa un equipo, abajo o en la calle, y se elige una orden. En los primeros servicios hay menos.

| Orden | Efecto |
|---|---|
| Acompañar | Mantiene la distancia. Es lo que menos tensa |
| Formar línea | Escudos en fila. Protege de lo que tiran, cansa y tensa |
| Retirarse | Se aparta y descansa |
| Pedir relevo | Lo cambia por el equipo de la reserva más descansado |
| Detener | Dos agentes van a por quien ha tirado algo y se lo llevan al lugar de [detenidos](detenidos.md) |
| Cargar | La fila cierra, avisa y avanza unos metros. Empuja y hiere |
| Mover | Lo lleva a otro sitio [por el mapa](escuadrones.md#mover-refuerzos) |
| Pelotas de goma y Gases | Solo si el equipo los lleva. Se apunta y se dispara, como explica [Armas y equipo](armas.md) |

Una carga de detrás empuja hacia delante y una de delante, hacia atrás. Nadie rodea a la mani.

Otras dos órdenes no son de un equipo:

- **Hablar con Eli.** Se le puede asegurar que nadie cargará, pedir que no tiren nada, proponer que lean el manifiesto allí o abrir el paso a la plaza. Lo que responde depende de la tensión y de lo que se haya hecho antes. Entre una conversación y otra hay que esperar.
- **Disolver.** Se eligen las calles que quedan libres, una como mínimo. La megafonía avisa, y después los equipos de la reserva entran por los lados, lejos de las salidas, y empujan hacia ellas. Con más salidas cae menos gente.

![Se eligen las calles por las que saldrá la gente](../capturas/policia/turno-salidas.jpg)

## Lo que ordena Delegación

Primero, que nadie entre en la plaza. Con la mani un rato ante el cordón, que se disuelva, con una cuenta atrás. Si se agota, insiste, y después cuelga. No cumplir no acaba la partida.

## Cómo está cada agente

Cada agente tiene nombre, edad, algo de su vida y un temple: templanza, nervios, mecha corta, oficio o dudas. El temple cambia lo deprisa que suben el miedo y la rabia. Cuatro barras lo cuentan, y en cada equipo se ve la media.

| Barra | Sube con | Al extremo |
|---|---|---|
| Ánimo | Descansar, hablar | Si se hunde, puede dejar el escudo en el suelo y marcharse |
| Miedo | Gente cerca con tensión, golpes, compañeros heridos | Sale de la fila un momento |
| Cansancio | Formar línea y cargar | Miedo y rabia suben más deprisa y el ánimo baja |
| Rabia | Insultos y golpes | Pega sin orden, y se responde de ello en la portada |

Cargar contra gente tranquila o sentada también baja el ánimo de quien carga. A quien hieren se lo llevan y no vuelve en ese turno. Nadie muere.

![Los seis agentes de un equipo](../capturas/policia/turno-agentes.jpg)

## Cómo puede acabar

| Final | Cómo se llega |
|---|---|
| `paso` | Se abre el cordón y la mani entra cantando |
| `vuelven` | Leen el manifiesto ante los escudos y se van |
| `dispersada` | Se da la orden de disolver |
| `desborda` | La mani rompe el cordón a empujones |

Antes de la portada se firma el [parte de heridos](heridos.md), donde se puede mentir sobre los agentes heridos.

La Voz del Barrio cuenta también [quién empezó](../historia/quien-empezo.md). Después, «La vuelta al cuartel» dice qué se ordenó, qué se hizo y una frase de cada agente.

![La vuelta al cuartel](../capturas/policia/turno-vuelta.jpg)

## La pantalla

El botón «Luces» enciende o apaga las de todos los vehículos. Si no se toca, [se encienden solas](vehiculos.md#las-luces); un vehículo de viaje las lleva siempre encendidas.

Los paneles van en los bordes para no tapar la mani: arriba, los encargos, la tensión y la calle entera con los equipos; abajo, la radio, los equipos y sus órdenes, con [iconos](../interfaz/iconos.md). En móvil solo se ve el encargo que toca. Se mueve la vista arrastrando, tocando la calle de arriba o con A y D; se acerca con la rueda. Si hay más de cinco grupos, la fila se desliza. Las teclas del 1 al 5 eligen equipo y P para el tiempo. Con el tiempo parado se pueden dar órdenes.

![En vertical](../capturas/policia/turno-vertical.jpg)

## Los datos comunes

Quien amplíe el equipo, los vehículos, los heridos o las detenciones usa estos datos.

| Dato | Contiene |
|---|---|
| `s.mando.equipos` | Los grupos: `id`, `unidad`, `n`, `lugar`, `orden`, `dotacion` y `vehiculos` |
| `s.cops` | `equipo` es el `id` del grupo, `clase` es `normal` o `antidisturbios` y `lleva` es lo que tiene encima. Lo que se pierde sale de `lleva`, no del grupo |
| `c.tarea` | Si existe, el agente no vuelve solo a su sitio en el grupo |
| `s.vans` | `tipo`, `grupo`, `plazas`, `luces` y `viaje`. Está libre si `grupo` y `viaje` son nulos |
| `enviar(s,id,x)` | Manda un vehículo a un punto de la calle. Con `null`, se va |
| `AGENTES` | Los 1.300 nombres, de `m0` a `m1299` |
| `e.viaje` | Existe mientras el grupo se mueve por el mapa, con `lugar` igual a `viaje` |

## En el código

- `mando.js` lleva las reglas y guarda todo en `s.mando`. Sustituye a `copsStep` cuando el nivel tiene `mando`.
- `agentes.js` guarda los equipos y los temples.
- `turno.js` dibuja la pantalla y la vuelta. Todo pasa por `ordenar`, con `consigna`, `desplegar`, `mandar`, `trasladar`, `dialogar`, `contestar`, `puerta` y `disolver`.

## Límites

- Son misiones para una persona. No abren nada de la campaña de la mani.
- La mani no aprende de turnos anteriores.
- Suposición: los nombres, los tiempos, los costes y las cifras son una primera propuesta, pendiente de que la juegue Santiago.

## Cómo se comprueba

Desde `manifest3`, `node --test tests/mando.test.js` prueba las reglas. Tras `node build.mjs prueba.html`, `node qa/turno.mjs <pc|vert|hor> <carpeta>` recorre un turno entero en Chrome y guarda capturas.

## Relacionado

- [Campaña de la policía](campana.md)
- [Detenidos](detenidos.md): dónde se los agrupa y cómo se los lleva el furgón.
- [Repartir y mover a la policía](escuadrones.md)
- [Táctica policial](tactica.md): cómo actúa la policía cuando no la manda quien juega.
- [Misiones por grupo](../historia/misiones/misiones-por-grupo.md)
- [Decisiones](../vision/decisiones.md#24-de-diciembre-de-2026)

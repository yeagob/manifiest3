---
titulo: Preparación
resumen: Lo que pasa antes de cada mani al mando de la policía: quién habla, cómo baja la orden por jerarquías y qué se decide en el discurso.
estado: hecho
actualizado: 2026-12-26
codigo: [src/preparacion.js, src/preparaciones.js, src/caras.js]
skills: [ampliar-policia]
---
# Preparación

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [Cómo baja la orden](#cómo-baja-la-orden)
- [Qué se decide](#qué-se-decide)
- [Qué provoca después](#qué-provoca-después)
- [Cómo se maneja](#cómo-se-maneja)
- [Cómo se añade una](#cómo-se-añade-una)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué es

Antes de cada mani la policía se prepara, igual que la mani tiene su [asamblea](../historia/asambleas.md). Se ve dónde se decide, quién lo ordena y cómo llega a la última fila. Quien juega pone las palabras.

![Se decide hasta dónde se puede llegar](../capturas/policia/preparacion-fuerza.jpg)

## Cómo baja la orden

Cuanta más gente, más escalones:

| Agentes | Quién habla |
|---|---|
| Seis | Ferrer se lo cuenta a todo el mundo a la vez, y se queda en la central |
| Una quincena | La comisaria Ibáñez a Ferrer, y Ferrer a los equipos |
| Treinta | La delegada Valls y la comisaria a Ferrer; Ferrer a quien manda cada equipo; y Ruiz, Vidal o quien toque, a los suyos |
| Mil o más | Lo mismo, con escuadrones |

Se ven cuatro sitios: el despacho de Delegación, la comisaría, la central y el garaje.

![El despacho de Delegación](../capturas/policia/preparacion-despacho.jpg)

## Qué se decide

| Decisión | Opciones |
|---|---|
| Objetivo | Acompañar en paz, vigilar, cerrar, disolver o desalojar, según lo que pidan, y a veces que haya violencia |
| Actitud | Con calma, con firmeza o con dureza |
| Fuerza | Ninguna, solo contener, porras o todo lo que haya |
| Vitaminas | Agua y bocadillo, quien quiera o para todo el mundo |

Cada opción se dice en voz alta, alguien responde y se ve en el momento lo que cambia, con iconos: ánimo, miedo, cansancio, rabia, tensión en la calle, Delegación y barrio.

![Lo que responde Ruiz y lo que cambia](../capturas/policia/preparacion-efecto.jpg)

## Qué provoca después

- **Objetivo.** Decir lo que pide Delegación sube su confianza; decir otra cosa la baja. Pedir violencia hunde el ánimo de quien ya dudaba.
- **Actitud.** También decide lo que hace un equipo si [llama y no se le contesta](radio.md#las-llamadas).
- **Fuerza.** Es una promesa. Si dices que no habrá porras y ordenas cargar, o disparas sin haberlo dicho, tu gente te lo recuerda por radio y pierde ánimo.
- **Vitaminas.** Quitan cansancio y miedo, pero la rabia sube más deprisa. Repartirlas puede salir en el periódico y se paga en el barrio.

La consigna se ve al repartir a los agentes y en el diario de la radio.

## Cómo se maneja

Se pulsa la opción o su número. «Saltar» lleva a la calle con lo que se haya elegido y deja el resto en lo habitual. Se guarda en qué escena se está.

![En vertical](../capturas/policia/preparacion-vertical.jpg)

![En horizontal](../capturas/policia/preparacion-horizontal.jpg)

## Cómo se añade una

En `preparaciones.js`, cada servicio de `PREVIAS` tiene su día y sus escenas, con el lugar, la gente y los pasos. Un paso es una frase, con `T`, o una decisión, con `D`. Una opción nueva va en `OPCIONES` y lo que cambia, en `EFECTOS`, en `campana.js`. `caras.js` da la cara y el nombre de quien habla.

Suposición: las frases, las opciones y sus efectos los ha propuesto Claude a partir de los temas que pidió Santiago: la actitud, las vitaminas, el grado de fuerza y los objetivos que llegan de arriba.

## Relacionado

- [Campaña de la policía](campana.md)
- [Asambleas](../historia/asambleas.md)
- [Lugares](../arte/galeria/lugares.md)

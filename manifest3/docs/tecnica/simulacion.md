---
titulo: Simulación
resumen: Cómo avanza la partida con hasta diez mil personas: bloques, carga por zonas, miedo, policía, objetivos y final.
estado: en-curso
actualizado: 2026-12-24
codigo: [src/sim.js, src/nucleo.js, src/gente.js, src/acciones.js, src/gritos.js, src/policia.js, src/analisis.js, src/rutas.js, src/etapas.js]
skills: []
---
# Simulación

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Técnica](INDICE.md)

**Contenido**

- [Qué hace cada archivo](#qué-hace-cada-archivo)
- [Diez mil personas](#diez-mil-personas)
- [Gritos y consignas](#gritos-y-consignas)
- [Miedo y duda](#miedo-y-duda)
- [Policía](#policía)
- [Objetivos](#objetivos)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

`src/sim.js` crea la partida con `newGame` y la hace avanzar con `step`, a treinta pasos por segundo. Mientras hay una pregunta abierta en `s.ev`, o la partida ha terminado en `s.ended`, el tiempo no corre. Una conversación, en `s.charla`, no lo para. Los datos que ofrece a las demás partes están en [Reparto de módulos](reparto-de-modulos.md).

## Qué hace cada archivo

| Archivo | Contiene |
|---|---|
| `nucleo.js` | Funciones comunes, medidores y la lista de hechos descubribles, `DEEDS` |
| `gente.js` | Tipos de bloque, `KINDS`, y la identidad de la gente generada |
| `acciones.js` | Registro de acciones: quién puede, cuándo y qué efecto tienen |
| `gritos.js` | Los seis gritos y cómo obedece cada bloque |
| `analisis.js` | Qué lee la policía, qué puede ordenar y qué decide |
| `policia.js` | Despliegue, línea, persecución, detención, corte de la mani y carga |
| `comitiva.js` | Coches de policía delante de la mani y coches que la siguen |
| `relato.js` | Quién graba, qué se graba primero y de qué lado se pone la prensa |
| `rutas.js` | Tramos, desvíos y premios de cada misión |
| `etapas.js` | Objetivos en orden, final y destino de cada persona |

## Diez mil personas

La mani es una columna de bloques. Cada bloque tiene posición, longitud y número de personas, y avanza aunque nadie lo mire. Sus personas solo existen en `s.people` cuando están a menos de `WINDOW` metros de la mirada o de quien se maneja. Al alejarse se retiran, y lo que haya cambiado en ellas queda en `s.mem`.

La identidad sale siempre igual a partir del `id`, así que no hace falta guardarla. En las pruebas automáticas, la mani final tarda unos 0,4 o 0,5 milisegundos por paso en el equipo de desarrollo. Falta medirlo en un móvil.

## Gritos y consignas

Un grito es una onda que crece hasta el alcance de la voz. Llega más lejos con megáfono, desde la cabeza y, sobre todo, desde el micro del camión. Las consignas pasan de un bloque a los vecinos, más deprisa si hay una batucada cerca. `s.uni` guarda qué parte de la mani canta lo mismo.

## Miedo y duda

1. Cada persona tiene un miedo, y `fearNow` mira si la situación lo provoca.
2. Si supera lo que aguanta, duda y lo dice.
3. Hay que escucharla y acertar con lo que teme. Si nadie acude a tiempo, se marcha.

Quien afronta su miedo lo resiste mejor, también en la misión siguiente.

## Policía

| Modo | Qué hace |
|---|---|
| `delante` | Va por delante de la cabeza y se aparta si se carga desde atrás |
| `cola` | Sigue el final de la mani |
| `reserva`, `linea` | Espera en la plaza o forma el cordón |
| `persigue` | Va a por alguien a quien ha visto actuar |
| `corte` | Parte la mani por un hueco de más de nueve metros |
| `fila` | Mantiene la línea detrás de la cola |
| `carga` | Carga contra quien está de pie |
| `retira` | Se va por la calle lateral después de disolver |

`s.charge.alas` son las filas que avanzan: una al cargar y dos al disolver, cada una con su posición, su sentido y su límite. Mientras dura, `sync` carga también a la gente que tienen cerca, aunque se esté mirando a otra parte. Las partidas guardadas con agentes a los lados los pasan a la cola con `adaptar`.

A quien detienen se le puede rescatar rodeándolo. Si lleva DNI y la tensión es baja, la primera vez lo identifican y lo sueltan. Sentarse protege durante una carga, y sentar a un tercio de la gente cercana la detiene, salvo la del final.

## Objetivos

Cada objetivo puede declarar lo que necesita. Si nadie del grupo lo tiene, `relevo`, en `misiones.js`, hace que alguien lo aporte, para que una detención no deje la misión bloqueada.

## Cómo se comprueba

`npm test` completa todas las misiones, y la mani final en cinco estilos. `node tests/balance.mjs <misión> <estilo>` enseña el recorrido y las cuentas de una partida. Son pruebas sin pantalla: dicen que se puede terminar, no que sea divertida.

## Relacionado

- [Misiones por grupo](../historia/misiones/misiones-por-grupo.md)
- [Glosario](../vision/glosario.md)
- [Arquitectura](arquitectura.md)

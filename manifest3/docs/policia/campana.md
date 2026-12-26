---
titulo: Campaña de la policía
resumen: Los seis servicios de la capitana Ferrer, qué se aprende en cada uno, las tres marcas que pasan de uno a otro y cómo puede acabar.
estado: hecho
actualizado: 2026-12-26
codigo: [src/campana.js]
skills: [ampliar-policia, ampliar-misiones]
---
# Campaña de la policía

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [Los seis servicios](#los-seis-servicios)
- [Cómo es un servicio](#cómo-es-un-servicio)
- [Las tres marcas](#las-tres-marcas)
- [Cómo puede acabar](#cómo-puede-acabar)
- [Límites](#límites)
- [En el código](#en-el-código)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué es

Es la misma causa que la campaña de la mani, vista desde el otro lado. La imprenta es un edificio municipal, hay gente dentro sin permiso y alguien tiene que vaciarla. Se cuenta desde el punto de vista de la policía, sin ironía ni sarcasmo.

Quien juega es la capitana Ferrer y dirige desde la central. Se empieza en [«Nueva partida»](../interfaz/elegir-bando.md) o desde «Misiones», en «Desde el otro lado». Cada servicio se abre al completar el anterior.

![El primer servicio, con los tres encargos arriba a la izquierda](../capturas/policia/campana-primer-servicio.jpg)

## Los seis servicios

Cada uno ocurre en la misma calle, el mismo día y con la misma gente que una misión de la mani.

| Servicio | Es la otra cara de | Qué piden | Qué se aprende |
|---|---|---|---|
| Servicio ordinario | Cuatro gatos | Acompañar en paz | Seguimiento, cuidado y vigilancia |
| Corte de calle | La víspera | Vigilar y cerrar una calle | El cordón en una calle prohibida y hablar con quien lleva la mani |
| Ojos en el mercado | Papel y cola | Vigilar, con dos calles prohibidas | Identificar, detener y relevar |
| Relevo | El compás | Que no lleguen a la plaza | El cansancio, la carga y disolver |
| El turno de Ferrer | La fila azul | Que nadie entre en la plaza | Repartir a los agentes y mandarlo [todo](al-mando.md) |
| La llave | El desalojo | Vaciar y precintar la imprenta | [La puerta](precinto.md) |

Los botones aparecen poco a poco: en el primero solo hay «Acompañar» y «Retirarse». La mani no sale hasta que se ordena acompañarla.

## Cómo es un servicio

1. [La preparación](preparacion.md), equivalente a la [asamblea](../historia/asambleas.md) de la mani.
2. [El reparto](escuadrones.md) de los agentes. El primer servicio se lo salta y sale con tres parejas.
3. La calle, por [radio](radio.md). Los encargos de cada servicio están arriba, con un icono cada uno, y se marca el que toca.
4. El [parte de heridos](heridos.md), la portada y «La vuelta al cuartel».

## Las tres marcas

| Marca | Qué mide | En qué influye |
|---|---|---|
| Delegación | Si confían en ti | El tiempo que dan antes de insistir en una orden |
| El barrio | Cómo te mira San Telmo | La tensión con la que empieza la calle y cuánta gente se va de la puerta por su propio pie |
| Ánimo | Cómo está tu gente | El ánimo con el que sale cada agente |

Van de 0 a 100, pasan de un servicio al siguiente y se ven al volver al cuartel, con lo que ha cambiado cada una. Las mueven el discurso, las llamadas, si se obedece, la gente herida, las cargas, los golpes sin orden y las detenciones. Contentar a Delegación suele costar barrio, y al revés.

## Cómo puede acabar

A los finales de [El turno de Ferrer](al-mando.md#cómo-puede-acabar) se suman tres:

| Final | Cómo se llega |
|---|---|
| `acompanada` | La mani llega a la plaza, canta y se marcha |
| `precintada` | La imprenta queda vacía y cerrada |
| `aplazada` | Se pide otro día, o Delegación manda a otra persona |

No hay un final bueno. La última vuelta al cuartel dice qué queda en el barrio o en Delegación después de lo que se ha hecho.

## Límites

- La campaña de la mani y la de la policía se guardan aparte. Lo que se hace en una no cambia la otra.
- La historia de la mani, en la que [la imprenta se salva](../historia/la-imprenta.md), sigue igual. «La llave» es lo que pasa si se llega a dar la orden.
- Suposición: los nombres de los servicios, las marcas, sus cifras y lo que cuenta cada final los ha propuesto Claude. Santiago pidió que la campaña cubriera lo mismo que la otra, con el mismo peso.

## En el código

- `campana.js` lleva las marcas, los encargos y la radio, dentro de `s.mando.campana`.
- Los servicios están en `levels.js`: `espejo` copia la calle de la misión de la mani y `ORDEN_POLICIA` es el orden.

## Cómo se comprueba

`node --test tests/campana.test.js` juega los servicios enteros. `qa/play.mjs` abre los seis en Chrome.

## Relacionado

- [Al mando de la policía](al-mando.md)
- [La imprenta](../historia/la-imprenta.md)
- [Decisiones](../vision/decisiones.md#26-de-diciembre-de-2026)

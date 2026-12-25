---
titulo: Vehículos de la policía
resumen: Qué vehículos trae la policía según el tamaño de la mani, cuándo se encienden sus luces y qué otros coches hay en la calle.
estado: hecho
actualizado: 2026-12-25
codigo: [src/dotacion.js, src/vehiculos.js, src/comitiva.js]
skills: [ampliar-policia, tipos-de-personaje]
---
# Vehículos de la policía

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [Las luces](#las-luces)
- [Delante y detrás de la mani](#delante-y-detrás-de-la-mani)
- [Los dos niveles de agente](#los-dos-niveles-de-agente)
- [Campos de un vehículo](#campos-de-un-vehículo)
- [Cómo se añade otro](#cómo-se-añade-otro)
- [Límites](#límites)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué es

La policía llega a cada mani con vehículos distintos según cuánta gente trae. Con menos de veinte agentes vienen coches patrulla y motos. Con más, furgones grandes. `MUCHOS`, en `src/dotacion.js`, guarda esa cifra.

![Los ocho vehículos](../capturas/policia/flota.jpg)

| `tipo` | Qué es | Cuándo sale solo |
|---|---|---|
| `patrulla` | Coche de policía. También vale `coche` | Manis pequeñas |
| `moto` | Moto con su agente | Manis pequeñas |
| `furgon` | Furgón de siempre | Manis grandes |
| `antidisturbios` | Furgón grande, con rejas en los cristales y parachoques de empuje | Manis grandes |
| `celular` | Furgón para trasladar detenidos, con ventanas de barrotes. Con `abierto` se ve la puerta trasera abierta | Manis grandes |
| `ambulancia` | Va detrás de los furgones | Manis con dos furgones o más |

Entre los coches que esperan en la avenida hay también taxis y furgonetas de reparto. Se puede hablar con quien conduce, como en los demás.

La patrulla y el furgón son ya maquetas en 3D. Los demás son todavía recortes planos.

## Las luces

Las luces azules se encienden cuando la tensión llega a `ENCIENDE`, cuando la policía forma línea, carga o corta la mani y mientras detiene a alguien. También si el vehículo tiene `luces: true`. En «El turno de Ferrer» hay además un botón para encenderlas y apagarlas. Las dos luces se turnan y alumbran el suelo, la fachada y a la gente que hay detrás.

![Un furgón antidisturbios y uno de detenidos con las luces encendidas](../capturas/policia/luces.jpg)

Con la opción de menos movimiento quedan fijas. En el resto de casos cada luz se enciende dos veces por segundo, por debajo de los tres destellos por segundo que marca la [accesibilidad web](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html).

## Delante y detrás de la mani

Uno o varios vehículos de policía avanzan delante de la mani con las luces encendidas, y varios coches del barrio la siguen a su paso.

| Sitio | Cuántos | Distancia |
|---|---|---|
| Delante | 1 con menos de 60 personas, 2 con menos de 400 y 3 con más | 18 metros |
| Detrás | De 2 a 6, uno más por cada 70 personas | Detrás de la cola, los agentes y los furgones |

![Coches de policía delante de la mani](../capturas/policia/comitiva-delante.jpg)

Los de delante paran antes del cordón o del final de la calle. Se apartan al bordillo si la mani los alcanza, si hay una carga o si la policía corta la mani. En «El desalojo» no hay ninguno, y en «El turno de Ferrer» solo los de detrás, porque los de policía los coloca quien juega. Tampoco los hay delante si la misión no tiene policía. Están en `s.comitiva` y no se pueden mandar ni usar. Las cantidades y las distancias son una propuesta.

## Los dos niveles de agente

| Nivel | Cómo es | Quién lo lleva |
|---|---|---|
| De diario | Gorra, cara visible y porra. En una línea se planta con las manos delante | Las manis con menos de veinte agentes y quienes van en avanzadilla |
| Antidisturbios | Armadura de placas, casco con visera oscura y escudo. Es más alto y más ancho | El resto de agentes de las manis grandes |

![Los dos niveles juntos](../capturas/policia/dos-niveles.jpg)

Cada agente se dibuja con lo que lleva en `c.lleva`: sin casco se le ve la cara, sin escudo se queda con la porra, y quien tiene las pelotas o los gases lleva el arma en la mano y apunta al disparar. `c.clase` fija el nivel y, si falta, lo decide `claseDe`, en `src/dotacion.js`.

## Campos de un vehículo

Están en `s.vans`: `id`, `x`, `y`, `tipo`, `luces`, `dir` (1 mira a la derecha y -1 a la izquierda) y `abierto`. Si falta `tipo`, `vehiculoDe` lo elige con el identificador y el tamaño de la mani.

## Cómo se añade otro

Su [maqueta de cartón](../arte/maquetas.md) va en `MAQUETAS`, en `src/maquetas.js`, como explica la skill `ampliar-maquetas`. Su recorte plano va en `VEHICULOS`, en `src/vehiculos.js`, con `box` si es más grande que el furgón y `luces` si las lleva: una lista con el centro de cada una, en metros. Después se añade a las listas de `src/dotacion.js` si tiene que salir solo.

## Límites

No hay camión de agua: Santiago lo dejó fuera. Los vehículos solo se dibujan; quién va dentro y adónde van lo deciden las reglas de la policía.

## Relacionado

- [Maquetas de cartón](../arte/maquetas.md)
- [Partículas y luces](../arte/particulas.md)
- [Táctica policial](tactica.md)
- [Al mando de la policía](al-mando.md)
- [Capturas de policía](../arte/galeria/policia.md)

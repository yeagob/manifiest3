---
titulo: Formato de una mani
resumen: Cómo se guarda una manifestación o campaña creada, cómo se valida y qué funciones la dejan jugable.
estado: hecho
actualizado: 2026-12-23
codigo: [src/formato.js, tests/formato.test.js]
skills: []
---
# Formato de una mani

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Editor](INDICE.md)

**Contenido**

- [Una manifestación](#una-manifestación)
- [Una campaña](#una-campaña)
- [Funciones](#funciones)
- [Reglas](#reglas)
- [Tamaño](#tamaño)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Una manifestación creada es un solo objeto JSON, sin funciones, con la misma forma que las misiones del juego. Por eso se puede guardar, enviar y jugar igual que ellas.

## Una manifestación

| Campo | Contiene |
|---|---|
| `formato` | Versión del formato. Ahora es 1 |
| `id` | Identificador propio, que empieza por `c-` |
| `nivel` | Lo mismo que una entrada de `LEVELS` |
| `ruta` | Lo mismo que una entrada de `RUTAS`: tramos con sus alternativas |
| `mapa` | Opcional. Ciudad y puntos de la ruta real, como explica [Formato de los mapas](../mundo/formato-de-mapas.md) |
| `equipos` | Los grupos que se pueden llevar: `id`, `name`, `foco` (bloques), `lead` (quién empieza) y `objetivos` |

El inventario propio va en cada bloque, en `kit`. Los [cánticos grabados](canticos.md) van en `nivel.canticos`, cada uno con su letra en `text` y el identificador de la grabación en `voz`. El sonido no va dentro. Los objetivos se explican en [Objetivos](objetivos.md).

## Una campaña

`{formato, tipo: 'campana', id, name, text, arrastra, pasos}`. Cada paso lleva una mani entera en `mani`, el grupo en `equipo` y un texto en `antes`.

## Funciones

| Función | Qué hace |
|---|---|
| `nuevaMani(plantilla, ciudad)` | Una mani de plantilla, `barrio` o `varios`. Con ciudad, empieza en la ruta de `rutaDe(ciudad)`, con sus desvíos |
| `validar(raw)` | Devuelve `{doc, avisos, vale}`. Es la puerta de entrada de todo lo que llega de fuera |
| `sanear(raw)` | Reconstruye la mani solo con campos conocidos, dentro de los límites y sin marcado en los textos |
| `revisar(doc)` | Lista de avisos. Los graves impiden jugar |
| `ajustar(doc)` | Recalcula lo que depende de la ruta: largo, plaza, cordón y posiciones |
| `trazar(doc, mapa)` | Rehace la ruta a partir de un mapa real. Conserva lo cambiado a mano en las calles que siguen y recoloca objetos, muros y bloques que esperan. Devuelve `false` si el mapa no vale |
| `instalar(doc, grupo)` | La añade a `LEVELS`, `RUTAS` y `STAGES`. Hace falta también antes de cargar una partida guardada |
| `empezar(doc, grupo, carry, seed)` | La instala y devuelve la partida |
| `sanearCampana(raw)`, `revisarCampana(c)` | Lo mismo para una campaña |

Las calles reales no se guardan en la mani: `instalar` las vuelve a generar a partir de `mapa` y apunta la ciudad en `LEVELS[id].ciudad`, que es de donde la toma la pantalla. Si la ciudad ya no existe, la mani se juega igual con la ruta guardada.

Ninguna usa la pantalla, así que sirven también en un servidor. `revisar` rehace la gente de los bloques: se llama antes de crear la partida, no durante.

## Reglas

- Lo que llega de otra persona pasa por `validar`, y se guarda el `doc` que devuelve, nunca el original.
- Los nombres se escapan al mostrarlos aunque ya vengan limpios.
- Los máximos están en `LIMITES`, en `src/formato.js`.
- Si cambia la forma, sube `FORMATO` y `sanear` tiene que seguir entendiendo la anterior.

## Tamaño

Medido el 22 de diciembre de 2026: unos 2 KB la mani con tres grupos y unos 12 KB con diez mil personas, porque el fondo se guarda por bloques y no persona a persona.

## Cómo se comprueba

`node --test tests/formato.test.js` prueba el formato y juega manis creadas hasta el final. `node qa/editor.mjs` recorre el editor en Chrome y `node qa/creada.mjs` va de la portada al editor, a la partida y de vuelta. Esos dos rehacen las capturas. `node qa/publicar.mjs` publica una mani y una campaña en un servidor local con datos de usar y tirar, y abre el enlace como otra persona.

## Relacionado

- [Diseño del editor](diseno.md)
- [Reparto de módulos](../tecnica/reparto-de-modulos.md)
- [Acuerdo entre partes](../multijugador/acuerdo-entre-partes.md)

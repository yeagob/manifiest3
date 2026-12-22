---
titulo: Formato de los mapas
resumen: Qué datos da el generador de niveles desde mapas reales y cómo los usa cada parte del juego.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/trazado.js, src/plano.js]
skills: [ampliar-mapas]
---
# Formato de los mapas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Mundo](INDICE.md)

**Contenido**

- [Semilla](#semilla)
- [Vía](#vía)
- [Funciones](#funciones)
- [Qué usa cada parte](#qué-usa-cada-parte)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Una mani sobre una ciudad real guarda solo la semilla: qué ciudad es y por qué puntos pasa. Las calles, los cruces, las plazas y los desvíos se vuelven a generar siempre igual a partir de ella.

## Semilla

`{ciudad, puntos, desvios, largo, sitio}`. Va en el campo `mapa` de la mani.

| Campo | Contiene |
|---|---|
| `ciudad` | Id de una ciudad incluida en el juego |
| `puntos` | De 2 a 12 puntos `[x, y]` del recorrido acordado, en metros enteros sobre el plano de la ciudad |
| `desvios` | Hasta tres listas de puntos, una por camino alternativo. Empiezan y acaban en el recorrido acordado |
| `largo` | Metros de nivel que ocupará la mani, entre 120 y 640. Si falta, se calcula uno entre 150 y 260 según la distancia real |
| `sitio` | Opcional. [Cómo son las calles](describir-un-sitio.md#el-json) |

## Vía

Cada opción de `RUTAS` conserva su forma (`x`, `to`, `ask`, `opts`) y puede llevar además `via`, con lo que hay de verdad en ese camino. Las `x` son metros de nivel contados desde la salida, no desde el tramo. `viaDe(ruta, eleccion)` une las vías de los tramos elegidos en una sola. Devuelve `null` si la mani no tiene mapa.

| Lista | Campos |
|---|---|
| `calles` | `x, to, name, ancho, plantas, tipo`: la calle que se pisa. Si está descrita, también `edificios`, `tonos` y `tiendas` |
| `cruces` | `x, w, lado, ang, prof, name, tipo, remate, plantas`: cada calle que se atraviesa |
| `plazas` | `x, to, name`: donde la calle se abre |
| `hitos` | `x, name, tipo, lado`: edificios reales con nombre. Los de lado `frente` quedan detrás de la cámara |

`via` lleva además `real`, los metros reales del tramo, y `linea`, su dibujo sobre el plano.

En los cruces:

- `x` es el centro del hueco y `w` su ancho en metros de nivel.
- `lado` es `fondo` si la calle se ve abrirse, `frente` si sale hacia la cámara o `ambos`.
- `ang` son los grados respecto a la perpendicular. Cero se aleja recta y positivo tuerce hacia la cabeza de la mani.
- `prof` son los metros reales que se ven hasta que la calle gira o se cierra.
- `remate` es lo que hay al final: `edificio`, `plaza` o `sigue`.

`tipo` es `avenida`, `calle`, `peatonal` o `callejon`. En los hitos es `mercado`, `instituto`, `estacion`, `ayuntamiento`, `iglesia` o `teatro`. `plantas` es la altura media de las casas.

## Funciones

Ninguna de `src/trazado.js` ni de `src/ciudades.js` usa pantalla, red ni azar. La misma semilla da siempre el mismo resultado.

| Función | Archivo | Qué hace |
|---|---|---|
| `sanearMapa(raw)` | `trazado` | Devuelve la semilla limpia, o `null` si la ciudad no existe o no sale una ruta |
| `tramosDe(mapa)` | `trazado` | Devuelve la `ruta` completa, con `via` en cada opción, o `null` |
| `vestir(ruta, mapa)` | `trazado` | Copia `via` en una ruta ya escrita, por posición y con los largos que ya tenga. Conserva nombres, objetivos y premios. Si no coincide el número de tramos o de opciones, la devuelve sin `via` |
| `viaDe(ruta, eleccion)` | `trazado` | Une las vías elegidas. `eleccion` es `s.route` |
| `sugerirDesvios(mapa)` | `trazado` | Propone hasta dos listas de puntos para `desvios` |
| `planoSvg(ruta, {ciudad, eleccion, x, premios, W, H, letras})` | `plano` | El mapa como texto SVG. `x` es la posición de la cabeza |
| `crearPlano(caja, {mapa, ciudad, alCambiar})` | `plano` | Mapa para marcar la ruta. Llama a `alCambiar(mapa)` con la semilla limpia, o `null` si faltan puntos. Devuelve `poner(mapa)`, `largo(metros)` y `quitar()`, que hay que llamar al desmontarlo |
| `listaCiudades()` | `ciudades` | `[{id, nombre}]` |
| `CREDITO`, `CREDITO_URL` | `ciudades` | Atribución obligatoria y su enlace |
| `MAPAS` | `ciudades` | Semillas de las misiones del juego. `grande` encaja en `RUTAS.grande` sin mover nada |

`tramosDe` respeta los límites del editor: de 2 a 6 tramos de 40 a 160 metros, tres opciones como mucho, y una sola en la salida y la llegada. El `id` de cada opción sale del nombre de la calle principal, salvo `avenida`, que es única y lleva tráfico, y `plaza`, que es la llegada.

## Qué usa cada parte

| Parte | Qué hace con esto |
|---|---|
| Simulación | `RUTAS` sigue igual y puede ignorar `via`. Las alternativas miden lo mismo que el tramo acordado, así que `x` es única |
| WebGL | No pone casas en los cruces con `lado` `fondo` o `ambos`, y pinta ahí la calle alejándose hasta su remate |
| Ciudad de papel | Elige casas por `edificios`, `plantas` y `tipo`, rotula las calles y hace piezas para los hitos |
| Pantalla | Dibuja la ruta con `planoSvg`, que usa las clases de `rutaSvg` y añade `manzana`, `via` y `verde`. Devuelve texto vacío si no hay mapa |
| Editor | Guarda `mapa` limpio con `sanearMapa`, dibuja el mapa con `crearTablero`, en `src/tablero.js`, rehace la ruta con `tramosDe` cuando cambia y llama a `vestir` al instalar la mani |

## Relacionado

- [Rutas](rutas.md)
- [Reparto de módulos](../tecnica/reparto-de-modulos.md)
- [Formato de una mani](../editor/formato.md)

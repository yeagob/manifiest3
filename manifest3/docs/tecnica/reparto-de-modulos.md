---
titulo: Reparto de módulos
resumen: Qué archivo es de quién, qué expone la simulación, cómo se engancha cada parte y qué exige el multijugador.
estado: en-curso
actualizado: 2026-12-23
codigo: [src/ordenes.js]
skills: []
---
# Reparto de módulos

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Técnica](INDICE.md)

**Contenido**

- [Quién lleva cada archivo](#quién-lleva-cada-archivo)
- [Reglas para todas las partes](#reglas-para-todas-las-partes)
- [Cómo se cambia la partida](#cómo-se-cambia-la-partida)
- [Qué se puede leer](#qué-se-puede-leer)
- [Enganche de cada parte](#enganche-de-cada-parte)
  - [Inventario e infiltrados](#inventario-e-infiltrados)
  - [Arte de personajes](#arte-de-personajes)
  - [WebGL](#webgl)
  - [Pantalla y móvil](#pantalla-y-móvil)
  - [Prensa y redes](#prensa-y-redes)
  - [Editor](#editor)
- [Lo que exige el multijugador](#lo-que-exige-el-multijugador)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Cada archivo de `src` tiene un solo responsable, y las partes se hablan solo por las funciones de esta página. Quien necesite un cambio en un archivo ajeno se lo pide a su responsable. Si el código y esta página no coinciden, manda el código y se corrige la página.

## Quién lleva cada archivo

| Parte | Archivos | Entrega a las demás |
|---|---|---|
| Simulación y ensamblaje | `sim`, `nucleo`, `ordenes`, `acciones`, `gritos`, `gente`, `cast`, `policia`, `rutas`, `levels`, `misiones`, `etapas`, `locales`, `lona`, `main`, `sound`, `build.mjs`, `Jugar.html`, `tests/`, `qa/` | El estado `s`, `step` y `ordenar` |
| Inventario, infiltrados y grupos autónomos | `objetos`, `inventario`, `infiltrado`, `trato`, `autonomia` | Catálogo de objetos, `ACC_OBJETOS`, DNI, reglas de quien no quiere hablar y bloques que se manejan solos |
| Arte de personajes | `vestuario`, `cabezas`, `atlas`, `figura`, `vehiculos`, `dotacion`, `particulas`, `prendas`, `enseres`, `laminas`, `vistas`, `documento` y la biblia de arte | Piezas y composición de cada figura |
| Ciudad | `papeles`, `recortes`, `fachadas`, `singulares`, `comercios`, `edificios`, `calle`, `laminas-ciudad` | Edificios, locales, suelo y cielo, y su reparto por la calle |
| WebGL | `gl`, `marcas`, `escena`, `giro`, `fondos` | La escena dibujada, la vista y la selección con el puntero |
| Pantalla y móvil | `ui`, `index.html`, `style.css`, `pantalla`, `ficha`, `mapa`, `pancarta`, `control` | La interfaz y la entrada |
| Primera persona | `alrededor`, `ojos`, `ojos.css` | Quién está cerca, qué se puede hacer con cada cual y la vista para elegirle |
| Prensa y redes | `prensa`, `redes`, `camara`, `portada`, `movil`, `prensa.css` | Fotos, directo, portada y móvil |
| Dron, vídeo y biblioteca | `dron`, `filtros`, `vuelo`, `cinta`, `video`, `album`, `vitrina`, `dron.css` | Fotos desde el aire, repetición de la partida y lo que se guarda en el navegador |
| Multijugador y perfiles | Sus archivos nuevos | Transporte de órdenes y perfil |
| IA de compañeros | `companeros`, `caracter`, `voces` | `companerosStep` e `intencion(s, id)` |
| Diálogos | `dialogo`, `conversaciones`, `charlas-*`, `ficha-dialogo`, `dialogo.css` | `empezar`, `vista` y `responder`, que no dependen de la partida |
| Mapas reales | `callejero`, `trazado`, `plano`, `ciudades`, `ciudad-*` y la carpeta `mapas` | Rutas sacadas de ciudades reales, con el campo opcional `via` |
| Editor | `editor`, `tablero`, `previa`, `formato`, `objetivos`, `biblioteca`, `editor.css` | Misiones y campañas como datos |

`paper.js` es de lectura para todos. `puppet.js` y `scene.js` son de la primera versión: el juego ya no los usa. Quedan solo porque la biblia de arte aún se genera con ellos. Las hojas de estilo ajenas, como `prensa.css`, se unen al compilar.

## Reglas para todas las partes

- Un módulo exporta solo con `export const nombre` o `export function nombre`, uno por instrucción, y no hay importaciones circulares. El compilador no entiende otras formas.
- Sin dependencias externas y sin comentarios en el código.
- La simulación no toca la pantalla, el reloj ni el azar del navegador. El azar sale de `rnd(s)`; un `Math.random` dentro de ella rompe las partidas repetibles y el multijugador.
- Fuera de la simulación, `s` es de solo lectura. Para cambiar algo se usa `ordenar`.
- No se guardan referencias a personas entre fotogramas. Se guarda su `id`, porque la gente entra y sale de memoria.

## Cómo se cambia la partida

`ordenar(s, nombre, ...datos)`, en `ordenes.js`, es la única puerta. Todos los datos son texto o números, así que una orden se puede enviar por red o guardar para repetir una partida.

| Orden | Datos | Efecto |
|---|---|---|
| `accion` | id de la acción | Hace una acción de la persona que se maneja |
| `grito` | id del grito, número de consigna | Lanza un grito |
| `gente` | `venid`, `volved` o `bailad` | Habla a su grupo |
| `volver` | | La persona regresa a su bloque |
| `hablar` | id de la persona, opcional | Habla con esa persona o con lo que devuelve `near(s)` |
| `conversar` | id de la persona | Abre al momento la [conversación](../personas/conversaciones.md) con esa persona, sin caminar hasta ella |
| `responder` | número de opción | Contesta al suceso abierto `s.ev` o, si no hay, a la conversación `s.charla` |
| `dejar` | | Cierra sin consecuencias la conversación abierta. Devuelve `false` si hace falta responder |
| `llamar` | id de la llamada | Usa el móvil para pedir algo |
| `saltar` | | Salta |
| `controlar` | id de la persona | Pasa a manejarla |
| `siguiente` | | Pasa a otra persona del grupo |
| `zona` | id del bloque | Salta a esa zona de la mani |
| `pasar` | objeto, id de la persona | Entrega un objeto |
| `foto` | ángulo, campo de visión, si es de frente | Dispara la cámara o el móvil |
| `portada` | número de foto | Elige la portada |
| `compartir` | número de foto, texto | Publica desde el móvil |
| `soltar` | objeto | Deja un objeto en el suelo |
| `mirar` | posición en metros | Mueve la mirada `s.eye` y carga lo cercano |

`step(s, {x, y, run}, dt)` avanza la simulación a pasos fijos de `DT`. Solo la llama `main.js`.

## Qué se puede leer

Las distancias van en metros. `x` crece hacia la cabeza de la mani e `y` va de la fachada, 0, al primer plano, 6.

| Dato | Contenido |
|---|---|
| `s.people` | Solo la gente cercana a `s.eye`. Cada persona tiene `id, x, y, dir, v, walk, jump, b, role, kid, items, cant, raised, doubt, hurt, held, energy, valor, activism, h` |
| `s.blocks` | Todos los bloques, también los lejanos: `id, kind, on, n, x, len, st, chant, noise, in, act`. `x` es su frente y `x-len` su final |
| `s.cops`, `s.vans`, `s.cars`, `s.npcs` | Policía, furgones, coches y personajes de la calle |
| `s.objects`, `s.walls`, `s.marks`, `s.leaflets`, `s.stones`, `s.shows` | Mobiliario, muros, marcas en pared o suelo, papeles, piedras y corros |
| `s.waves`, `s.speech` | Gritos que se propagan y globos de texto |
| `s.ev` | Suceso que espera respuesta: `lema, brief, cruce, after`. La partida se detiene mientras existe |
| `s.charla` | [Conversación](../personas/conversaciones.md) abierta, con `k` (`dialogo, argue, calm, charla, pista, captain`) e `id`. No detiene la partida. Vale `null` si no hay |
| `s.porta` | Los dos ids de quienes sujetan la pancarta de cabeza: primero el lado de la acera |
| `s.cancion` | `k, t, dur, ch` mientras suena la canción final del tutorial, y nulo si no |
| `s.ended` | Final: `kind, score, standing, lost, reach` |
| `s.ambient, s.local, s.media, s.tension` | Medidores de 0 a 100 |

La identidad no está en la persona de `s`, sino en `who(id)`: nombre, edad, trabajo, motivo, miedo, historia, `tags`, `lid` y, si tiene nombre propio, `look`. Las lecturas útiles son `lead`, `block`, `column`, `total`, `able`, `mine`, `atHead`, `lemaOf` en `nucleo.js`; `near`, `poseOf`, `leads`, `following`, `chants`, `goalNow`, `pandilla` en `sim.js`; `actionsOf` en `acciones.js`; `GRITOS` en `gritos.js`; `stage` y `stages` en `etapas.js`, y `segAt`, `optOf`, `deviated` en `rutas.js`.

## Enganche de cada parte

### Inventario e infiltrados

`sim.js` llama a `infiltrar(s, bloque)` al empezar, `infilStep(s, dt)` en cada paso, `esquiva(s, yo, persona)` antes de una charla y `charlar(s, charla, opción, persona)` al contestar. Si `charlar` devuelve verdadero, sigue una conversación normal. `acciones.js` incorpora la lista `ACC_OBJETOS`. Los objetos con gasto usan `gastar`, `dar` y `queda`, de `nucleo.js`. El equipo de cada tipo está en `EQUIPO` y lo reparte `gente.js`.

### Arte de personajes

`aspecto(id, tipo)` recibe el tipo del bloque de `KINDS`, o `prensa`, `calle` o `policia`. La figura se entrega como lista de piezas con clave, color y matriz, en metros y con el origen en los pies, para que la dibujen igual WebGL y canvas 2D. Cada pieza se pinta una sola vez en claro y se tiñe al dibujar. `retrato(id, ancho, alto)` devuelve un canvas para la ficha, el DNI y la portada.

### WebGL

`crearEscena(canvas)` entrega la escena. Sus funciones y lo que recibe están en [Dibujo en WebGL](dibujo-webgl.md). En cada fotograma, `main.js` llama a `escena.dibujar(s, v, t, dt)` y copia `escena.cam.x` en `s.eye` con la orden `mirar`. La escena es la dueña de la cámara: su velocidad, el seguimiento y la carga breve de los saltos son suyos.

`x` puede ser negativa: la cola de una mani larga se extiende a la izquierda del cero. `WINDOW`, los metros de gente cargada a cada lado, no baja de 30.

### Pantalla y móvil

`makePantalla({scene, estado, hacer, abrir})` entrega `pintar(s)` y `entrada(dt)`, que devuelve `{x, y, run}`. `hacer(nombre, ...datos)` es `ordenar` con la partida puesta. `main.js` crea el objeto `v` de la vista y lo comparte con la pantalla y la escena. `control.js` no toca `s.eye`: al arrastrar escribe `v.mira`, y al andar o saltar de zona lo pone a `null`. También escribe `v.zoom`, `v.sobre` y `v.marca`.

### Prensa y redes

`acciones.js` incorpora `ACC_PRENSA`. En cada paso, `sim.js` llama a `redesStep(s, dt, enlist)` y a `prensaStep(s, dt)`. La foto que hace quien juega abre antes el visor, y la partida se para mientras está abierto. Los compañeros usan `fotoDe`, `frases` y `compartirComo`. La portada se elige al terminar y antes de `carryFrom`, porque cambia los medidores. Las imágenes no se guardan en `s`, solo sus datos.

### Editor

Una misión es un objeto de datos con la forma de `LEVELS` más una lista de objetivos. Los objetivos simples ya son datos: un hecho de `DEEDS`, una cantidad, un texto y una pista. Los especiales, como abrir el cordón, se ofrecerán por nombre desde un catálogo en `misiones.js`. Suposición: una campaña es una lista ordenada de misiones, como `ORDEN`.

## Lo que exige el multijugador

El multijugador será asíncrono y se apoyará solo en una base de datos, por decisión de Santiago. Nadie comparte la partida en tiempo real, así que la simulación sigue teniendo una sola persona al mando, en `s.ctrl`. La forma concreta la propone quien lleva el multijugador y todavía no está construida.

Lo que la simulación ya permite:

- Limitar a quien juega a su grupo: `foco`, en `LEVELS`, es la lista de bloques de su misión, y dentro de ellos lleva a su grupo. El resto va por su cuenta.
- Guardar y retomar una partida como texto, con `save` y `load`.
- Llevar lo ocurrido a la partida siguiente, con `carryFrom`, que recoge medidores y memoria de las personas con nombre.
- Registrar las órdenes de una partida, porque todas pasan por `ordenar`.

Las partidas se repiten igual en el mismo motor de JavaScript. No está garantizado entre navegadores distintos, porque las funciones de `Math` pueden diferir en el último decimal. Por eso lo que se intercambie entre jugadores debe ser el resultado, y no una lista de órdenes que otro aparato tenga que volver a simular.

## Relacionado

- [Arquitectura](arquitectura.md)
- [Simulación](simulacion.md)
- [Decisiones](../vision/decisiones.md)

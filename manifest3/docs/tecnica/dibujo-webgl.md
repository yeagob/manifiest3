---
titulo: Dibujo en WebGL
resumen: Cómo se pinta la calle con miles de personas, qué ofrece escena.js a los demás y cómo se carga cada zona.
estado: en-curso
actualizado: 2026-12-23
codigo: [src/escena.js, src/giro.js, src/calle.js, src/edificios.js, src/marcas.js, src/gl.js, src/fondos.js]
skills: []
---
# Dibujo en WebGL

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Técnica](INDICE.md)

**Contenido**

- [Lo que ofrece](#lo-que-ofrece)
  - [Lo que recibe en v](#lo-que-recibe-en-v)
- [Archivos](#archivos)
- [Cómo se pinta](#cómo-se-pinta)
- [Carga por zonas](#carga-por-zonas)
- [Calles al fondo](#calles-al-fondo)
- [Vista de 360 grados](#vista-de-360-grados)
- [Calidad y límites medidos](#calidad-y-límites-medidos)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

`src/escena.js` pinta el estado de la simulación con WebGL. No cambia ese estado y no sabe quién juega: recibe qué persona se maneja y adónde se mira. Así sirve igual para una partida en solitario, para varias personas que miran zonas distintas y para una mani hecha con el editor.

## Lo que ofrece

`crearEscena(canvas, {calidad})` devuelve un objeto con estas funciones. `calidad` es `alta`, `media` o `baja`; si no se indica, la elige según el dispositivo.

| Función | Qué hace |
|---|---|
| `dibujar(s, v, t, dt)` | Pinta un fotograma |
| `ir(x)` | Salta a otro punto de la mani. Devuelve una promesa que se cumple cuando la zona está lista |
| `fotograma({ancho, alto, x, zoom, limpio, giro})` | Devuelve un canvas con lo que ocurre en ese instante, sin tocar la pantalla. `limpio` quita bocadillos y avisos. Con `giro` usa la vista de 360 grados |
| `tocar(s, X, Y)` | Qué hay en ese punto: `{k:'persona', p}`, `{k:'pancarta'}`, `{k:'objeto', o}`, `{k:'coche', o}` o `{k:'suelo', x, y}` |
| `mundo(X, Y)` y `pantalla(x, y)` | Pasan de píxeles a metros y al revés |
| `cam` | `x` es el centro de la cámara, `ancho` los metros visibles y `z` el zoom |
| `cargando` | De 0 a 1 durante un salto; 1 cuando no hay carga |
| `ajustar()` | Se llama cuando cambia el tamaño del canvas |
| `medidas()` | Tiempo por fotograma, piezas dibujadas y memoria de texturas |

### Lo que recibe en `v`

| Campo | Significado |
|---|---|
| `yo` | Id de la persona que se maneja. Por defecto, `s.ctrl` |
| `mira` | Metro que se quiere mirar. `null` sigue a `yo` |
| `zoom` | De 0.3 a 1.35 |
| `sobre` | Id de la persona bajo el ratón o el dedo |
| `limpio` | Sin bocadillos, avisos ni contornos |
| `giro` | `null`, o la vista de 360 grados: `{id, ang, alto, campo, selfie}`. La [primera persona](../interfaz/primera-persona.md) añade `ojos`, `miran`, `elige`, `mios` y `foco`, y durante el paneo `x`, `y`, `sube` y `oculta`. El [dron](../interfaz/dron.md) pone `dron`, `x`, `y`, `sube` y `toma`, sin `id` |
| `asoma` | De 0 a 1: cuánto se acerca la cámara a quien se maneja antes de pasar a primera persona |
| `abajo` | Píxeles tapados por los mandos en la parte baja |
| `calma` | Sin temblores, para quien pide menos movimiento |
| `marca` | `{x, y, t}`: señal en el suelo donde se ha pulsado |

Quien ensambla copia `escena.cam.x` en `s.eye` en cada fotograma, para que la simulación cree a la gente de la zona que se mira.

## Archivos

| Archivo | Qué hace |
|---|---|
| `gl.js` | Lotes de recortes, polígonos con trama, paredes con perspectiva, también teñidas con un color, y la silueta de [quien se lleva](../interfaz/a-quien-llevas.md) |
| `escena.js` | Cámara, carga, orden de pintado, gente, avisos y qué hay bajo el dedo |
| `calle.js` | Cielo, fachadas, suelo y qué edificios están cargados |
| `edificios.js` | Cómo se recorta cada fachada, muro, mueble y árbol |
| `marcas.js` | Hoja con sombras, humo, objetos, pintadas e indicador; rótulos, bocadillos y pancarta |
| `giro.js` | Vista de 360 grados |
| `fondos.js` | Calles que se abren entre las fachadas y se alejan, y las [paredes laterales](../arte/ciudad/edificios.md#paredes-laterales) en la vista de lado |
| `seccion.js` | Dónde están la fachada y el bordillo, y cuánto encoge lo lejano |
| `ornato.js` | Lo que adorna la [calle ancha](../mundo/calle-ancha.md) |
| `volumen.js` | Pliega, recorta y ordena las [maquetas de cartón](../arte/maquetas.md) |
| `maquetas.js` | Las piezas y los recortes de cada maqueta |
| `particulas.js` | [Gas, disparos, impactos y luces](../arte/particulas.md) |
| `dotacion.js` | Qué vehículo y qué uniforme toca a cada quien |
| `saltitos.js` | [Movimiento a saltitos](../arte/movimiento.md) de personas y vehículos |

## Cómo se pinta

Cada persona son entre 10 y 25 recortes de papel. Todos salen de las mismas texturas, y por eso cientos de personas se envían a la tarjeta gráfica en una sola orden. Lo más lejano se pinta primero. Cuando una persona se ve pequeña se omiten los detalles que no se aprecian.

Usa WebGL2 y, si no existe, WebGL1. Si el navegador pierde el dibujo, la escena se rehace sola.

## Carga por zonas

- Las fachadas se recortan poco a poco, con 3 ms por fotograma, o 9 ms si falta alguna a la vista.
- Se preparan antes las del lado hacia el que se mueve la cámara. Las que quedan lejos se sueltan y su textura se reutiliza.
- La cámara va como mucho a 15 m/s con zoom 1, y algo más deprisa al alejar.
- Si el destino está a más de 45 metros o de 1,2 pantallas, se salta: una cortina de papel tapa la calle hasta que están las fachadas y la gente.

## Calles al fondo

`fondos.js` decide dónde hay huecos entre las fachadas y pinta la calle que se aleja por ellos, con casas a los dos lados. `calle.js` les reserva el sitio.

- Si la ruta trae cruces de un [mapa](../mundo/formato-de-mapas.md), se usan esos. Si no, se inventan siempre en los mismos puntos: donde cambia el tramo y cada 20 a 40 metros.
- El hueco puede salir algo más ancho que el dato, para no dejar un solar estrecho sin casa.
- Las casas de los lados son las vecinas ya cargadas, así que no gastan más memoria.
- El final puede ser un edificio, una plaza con árboles o una calle que sigue y se pierde.

Los edificios pueden salir por arriba de la pantalla. Los de más de 12 metros usan una textura del doble de alto.

## Vista de 360 grados

Se activa con `v.giro`. La cámara se pone en la posición de la persona `id`, a 1,9 metros de alto.

- `ang`: hacia dónde mira, en radianes. 0 es hacia la cabeza de la mani y crece hacia la derecha.
- `alto`: inclinación.
- `campo`: ángulo horizontal de todo el ancho. Por defecto, 1,2.
- `dron`: la cámara va suelta, en `x`, `y` y `sube` metros por encima de los ojos. Nadie se oculta ni se gira hacia ella.
- `toma`: al cambiar, la vista salta al nuevo encuadre en vez de seguir al anterior. Lo usa el vídeo.
- `selfie`: la cámara se pone delante de la persona y mira hacia ella.

La gente son figuras planas giradas hacia la cámara. Quien está a menos de 9 metros suele mirar a la cámara; el resto se ve de frente, de espaldas o de lado según camine. No se dibuja a quien está a menos de 1,25 metros, porque taparía la foto. La acera de enfrente repite las mismas fachadas desplazadas 17 metros.

Con `ojos`, la vista cambia en cuatro cosas: lo que no está en `foco` se oscurece, quien está pegado se dibuja a 1,9 metros para que se le vea, la persona de `elige` se pinta encima de las demás con contorno, y no baja la cortina de papel al entrar. `mirados()` devuelve dónde ha quedado en pantalla cada persona de `foco`.

El tiempo no lo para la escena. Lo hace quien activa el modo.

## Calidad y límites medidos

| Calidad | Cuándo se elige | Resolución máxima |
|---|---|---|
| Alta | Ordenador | 2 píxeles por punto |
| Media | Móvil o tableta, u ordenador con poca memoria | 1,75 |
| Baja | Móvil con menos de 3 GB o menos de 4 núcleos | 1,25, y se aleja menos |

Si el ritmo baja de unos 42 fotogramas por segundo durante 2,5 segundos, la resolución baja un 15 %.

Medido el 22 de diciembre de 2026 con el nivel `grande` en Chrome, en un ordenador con una RTX 3080:

| Prueba | Personas en pantalla | Fotogramas por segundo | Dibujo por fotograma | Texturas |
|---|---|---|---|---|
| 1920×1080 a doble resolución | 396 | 60 | 4,3 ms | 208 a 277 MB |
| Móvil horizontal, procesador 4 veces más lento | 444 | 55 a 60 | 8 a 10 ms | 133 a 152 MB |
| Móvil vertical, procesador 4 veces más lento | 223 | 60 | 6 a 8 ms | 104 a 131 MB |
| Calidad baja, procesador 6 veces más lento | 444 | 39 a 53 | 15 a 18 ms | 111 a 125 MB |

Medido otra vez el 23 de diciembre de 2026, con las calles al fondo, los saltitos, la ciudad nueva y la silueta. El móvil simulado en horizontal, con el procesador 4 veces más lento, pinta 383 personas a 60 fotogramas por segundo, con 7,7 ms de dibujo y 140 MB. El ordenador a 1920×1080 y doble resolución pinta 374 personas a 60, con 2,2 ms y 245 MB. Son medidas con el equipo libre. El día anterior, con el ordenador ocupado en otras pruebas, el móvil simulado llegó a bajar a 11.

Después de la última prueba de la tabla se redujo cuánto puede alejarse la cámara en calidad baja; no se ha vuelto a medir. El móvil es simulado: frena el procesador, pero no la tarjeta gráfica. Falta probarlo en un teléfono real.

En un paseo de 440 metros no hubo ningún fotograma con fachadas o gente sin cargar. Cinco saltos tardaron entre 0,17 y 0,30 segundos.

## Cómo se comprueba

`qa/webgl/banco.js` abre un nivel solo con la simulación y la escena. `qa/webgl/abrir.mjs` lo lanza en Chrome con el tamaño, la densidad y el freno que se pidan. Las capturas se rehacen con:

    node qa/webgl/capturas.mjs

Se puede añadir parte de un nombre, como `cola`, para hacer solo esa.

## Relacionado

- [Simulación](simulacion.md)
- [Captura de fotos](captura-de-fotos.md)
- [Requisitos de móvil](movil.md)
- [Capturas de zonas](../arte/galeria/zonas.md)

---
titulo: API del multijugador
resumen: Qué se guarda, qué órdenes admite el servidor y cómo se arranca en el propio ordenador o en Vercel.
estado: en-curso
actualizado: 2026-12-26
codigo: [src/compania.js, src/huellas.js, src/manis.js]
skills: [ampliar-multijugador]
---
# API del multijugador

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Técnica](INDICE.md)

**Contenido**

- [Archivos](#archivos)
- [Cómo se pide algo](#cómo-se-pide-algo)
- [El cliente](#el-cliente)
- [Probarlo en el propio ordenador](#probarlo-en-el-propio-ordenador)
- [Qué se guarda](#qué-se-guarda)
- [Cuando dos personas llegan a la vez](#cuando-dos-personas-llegan-a-la-vez)
- [Seguridad](#seguridad)
- [Lo que gasta](#lo-que-gasta)
- [Sin comprobar](#sin-comprobar)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El servidor es una sola función que recibe una orden, consulta la base de datos y responde. No mantiene nada en memoria ni conexiones abiertas, así que funciona en la capa gratuita de Vercel y también en el propio ordenador.

## Archivos

| Archivo | Contiene |
|---|---|
| `servidor/base.mjs` | Conexión con la base de datos: archivo local o Turso |
| `servidor/tablas.mjs` | Creación de las tablas |
| `servidor/ordenes.mjs` | Las órdenes: comprueban, leen y escriben |
| `servidor/opiniones.mjs` | Lee las [opiniones](opiniones.md) recibidas |
| `servidor/atender.mjs` | Convierte una petición web en una orden y su respuesta |
| `servidor/local.mjs` | Arranque en el propio ordenador. También responde a `/api/sitio`, para [describir un sitio](../mundo/describir-un-sitio.md) |
| `api/manifiest.mjs` | Entrada de Vercel |
| `vercel.json`, `servidor/publicar.mjs` | Qué se publica y cómo |
| `src/huellas.js` | Qué deja una partida, cómo la hereda otra y cómo se cierra una jornada. Lo usan los dos lados |
| `src/compania.js` | Cliente: una función por orden |
| `src/sala.js`, `src/sala.css` | Las pantallas: perfil, convocar, elegir grupo, tablón y portada común |
| `src/manis.js` | Manis del juego preparadas para varias personas |

## Cómo se pide algo

Todo es `POST /api/manifiest` con un JSON `{o, ...datos}`, donde `o` es la orden. La clave del perfil va en la cabecera `Authorization: Bearer …`. La respuesta es `{ok: true, ...}` o `{ok: false, error, texto}`, con `texto` listo para enseñar.

| Orden | Datos | Devuelve |
|---|---|---|
| `perfil` | `perfil: {apodo, cara, color, lema}` | `perfil`. Lo crea o lo actualiza |
| `yo` | | `perfil`, `compania`, `convocatorias` |
| `convocar` | `mani: {id}`, `{codigo}` o `{doc}`; `plazo` en horas | `convocatoria` |
| `ver` | `codigo` | `convocatoria` |
| `sentarse` | `codigo`, `equipo` | `convocatoria` |
| `levantarse` | `codigo` | `convocatoria` |
| `jugar` | `codigo` | `doc`, `equipo`, `semilla`, `huellas`, `carry`, `jornada` |
| `entregar` | `codigo`, `jornada`, `resultado` | `convocatoria` |
| `cerrar` | `codigo` | `convocatoria`. Solo quien convoca |
| `frase` | `codigo`, `frase` | `convocatoria` |
| `salir` | `codigo` | |
| `publicar` | `doc` | `codigo` |
| `abrir` | `codigo` | `doc`, `autor` |
| `opinar` | `opinion`, `problema`, `donde`, `version`, `idioma` | Guarda una [opinión](opiniones.md). No necesita perfil |
| `borrarme` | | Borra el perfil y anonimiza lo que dejó |

`convocatoria` es `{codigo, name, tipo, fase, jornada, jornadas, vence, convoca, yo, equipos, gente, tablon, cierres}`. `fase` es `abierta`, `terminada` o `caducada`. Cada equipo es `{id, name, bloques, objetivos, de, jugado, resultado}`. Cada persona de `gente` es `{id, apodo, cara, color, lema, manis}`. Cada mensaje del tablón es `{de, frase, fecha}`. Las personas se citan por su `id` y las fechas van en milisegundos. Cada portada de `cierres` lleva además `jornada`, `fecha` y `name`.

En `yo`, las convocatorias llegan sin tablón ni resultados, y son 30 como máximo. Sin perfil, `ver` no enseña tablón, resultados ni portadas.

Los códigos son de letras: 5 para una convocatoria y 7 para una mani publicada. El enlace es el mismo en los dos casos: `/#mani=CÓDIGO`.

## El cliente

`crearCompania({clave, alReintentar})`, en `src/compania.js`, da un método por orden. Reciben un objeto con los datos, salvo `perfil(datos)`, `publicar(doc)`, `yo()` y `borrarme()`. `publicar` devuelve `{codigo, enlace}` y también se puede importar suelta, que es como la usa el editor.

Si una entrega falla por la conexión, el resultado queda en el dispositivo, el error lleva `pendiente: true` y se reenvía solo al volver la conexión. `pendientes()` da la lista y `reintentar()` lo intenta en el momento.

Una partida se empieza con `empezarParte(...)` y se entrega con `resumir(s)`, de `src/huellas.js`. Un resultado de las manis del juego ocupa alrededor de 1 KB.

## Probarlo en el propio ordenador

Desde `manifest3`, con Node 22 o posterior:

    node servidor/local.mjs

Sirve `Jugar.html` y la API en `http://127.0.0.1:8124`, y guarda la base en `datos/manifiest.db`. Con `--red` se puede entrar desde otro dispositivo de la misma red. `Jugar.html` abierto con doble clic no tiene servidor: ahí el resto del juego funciona, pero no se puede jugar en compañía.

## Qué se guarda

| Tabla | Contiene |
|---|---|
| `perfiles` | Datos públicos y la huella de la clave, nunca la clave |
| `publicaciones` | Manis y campañas publicadas desde el editor |
| `convocatorias` | Código, copia de la mani, jornada y plazo |
| `asientos` | Quién lleva cada equipo en cada jornada |
| `jugadas` | El resultado de cada equipo |
| `cierres` | El resultado común de cada jornada |
| `tablon` | Frases hechas |
| `opiniones` | Lo que se envía desde «Danos tu opinión», sin perfil |
| `uso` | Recuento de peticiones, para frenar abusos |

## Cuando dos personas llegan a la vez

No hay transacciones largas. Cada orden que puede chocar se resuelve con una sola escritura que la base de datos acepta o rechaza: solo una persona consigue un equipo, un resultado no se entrega dos veces y una jornada se cierra una vez.

La jornada se cierra al entregar el último resultado o, si ha pasado el plazo, la próxima vez que alguien la abre. No hace falta ningún reloj en el servidor.

## Seguridad

- La clave es un número al azar de 128 bits creado en el dispositivo. El servidor guarda solo su resumen SHA-256.
- Todo lo que llega se comprueba y se limita. Las manis pasan por `validar`, de `src/formato.js`, y se guarda la versión limpia.
- Tamaño máximo: 64 KB una mani, 256 KB una campaña y 60 KB un resultado.
- Por perfil, 900 peticiones por hora, 40 convocatorias o publicaciones al día y 60 frases por hora. Por conexión, 300 peticiones por minuto, 60 perfiles nuevos por hora y 10 opiniones por hora. Entre todas, 300 opiniones al día.
- No se admiten peticiones desde otra web.
- Los resultados los calcula el dispositivo de cada persona. El servidor los limita a valores posibles, pero no puede saber si alguien ha hecho trampa.

## Lo que gasta

Una mani de tres personas son 10 órdenes, sin contar los perfiles ni las consultas de la sala: 37 consultas a la base de datos y 23 filas escritas, sin contar índices. Medido en local. Cada refresco de la sala cuesta 2 consultas y 1 escritura.

## Sin comprobar

No se ha conectado nunca con Turso ni con Vercel de verdad: hacen falta cuentas y permiso de Santiago. Contra Turso solo se ha probado una imitación de su protocolo.

## Relacionado

- [Base de datos](base-de-datos.md)
- [Diseño del multijugador](../multijugador/diseno.md)

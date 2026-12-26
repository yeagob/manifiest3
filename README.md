# MANIFIEST!

**Una manifestación vivida desde dentro, a pie de calle.**

![La marcha corea «¡La imprenta no se cierra!» ante la Casa de la Vila](manifest3/docs/capturas/lugares/casa-de-la-vila.jpg)

Los vecinos de San Telmo convirtieron la vieja imprenta en su centro cultural. Ahora un banco la quiere comprar y el barrio sale a la calle. En Manifiest caminas con una persona de carne y hueso: tiene oficio, un motivo para estar ahí, un miedo concreto y alguien a quien no quiere perder de vista. Convences a quien mira desde la acera, escuchas a quien duda y decides cómo pasar cuando la policía cierra la calle.

Todo está dibujado como un collage de recortes de prensa. Al día siguiente, el periódico cuenta lo que hiciste.

## Jugar

Abre [`manifest3/Jugar.html`](manifest3/Jugar.html) con doble clic. Está todo en ese archivo: no hay que instalar nada ni tener conexión. El prólogo enseña a jugar.

## Así se ve

| | |
|---|---|
| ![Protesta nocturna ante el Ministerio de Trabajo](manifest3/docs/capturas/lugares/ministerio-de-trabajo.jpg) | ![La marcha pasa por el mercado](manifest3/docs/capturas/lugares/mercado.jpg) |
| **La víspera.** Eran pocas personas ante el Ministerio de Trabajo. | **El mercado.** Quien mira desde la acera puede acabar marchando. |
| ![La marcha corta la avenida entre los coches](manifest3/docs/capturas/lugares/avenida.jpg) | ![Portada del periódico: Gigantes en la calle](manifest3/docs/capturas/historia/portada.jpg) |
| **La avenida.** La calzada también se ocupa. | **La portada.** Cada partida deja su propia noticia. |

Hay más en la [galería](manifest3/docs/arte/galeria/INDICE.md).

## La gente

Nadie está de relleno en el reparto. Estas son cuatro de las personas que marchan:

| Persona | Por qué marcha | Qué teme |
|---|---|---|
| **Eli**, tipógrafa | Aprendió a leer entre las cajas de letras de la imprenta | Mirar atrás y no ver a nadie |
| **Mónica**, librera | La subida del alquiler se come su librería | El fuego: su almacén ya ardió una vez |
| **Vicente**, conserje de instituto | Ha visto a mil alumnos irse del barrio | El ruido, desde un accidente |
| **Francisco**, minero jubilado | Le prometió a su padre no quedarse nunca en casa | Una carga policial |

Cuando alguien duda, hay que acercarse y entender qué le pasa. Si no, se va.

![Vicente duda por el ruido y hay que elegir qué decirle](manifest3/docs/capturas/interfaz/duda.jpg)

## Qué hay y qué viene

**Ya se puede jugar:** una [progresión corta](manifest3/docs/historia/misiones/misiones-por-grupo.md) que empieza con diez personas y enseña a jugar, y aparte el resto de «El primer día», con la mani final de diez mil.

**Ya se puede crear:** manifestaciones y campañas a medida, con el [editor](manifest3/docs/editor/diseno.md) que se abre desde la portada.

**Ya funciona en la calle:** el [inventario de cada persona](manifest3/docs/acciones/inventario/INDICE.md), con objetos que se pasan de mano en mano y su DNI, y la [policía infiltrada](manifest3/docs/policia/infiltrados.md).

**Los dos lados:** «Nueva partida» pregunta si se juega con la mani o [como la policía](manifest3/docs/policia/campana.md), que dirige la misma historia por radio.

**En construcción:**

- Una mani grande de verdad, que se recorre de la cabeza a la cola, pensada para representar hasta 10.000 personas.
- Zonas y bloques con carácter propio: batucada, camión con altavoz, gigantes, familias, bloque tapado.
- Manejar a una sola persona, que mueve a su grupo o, gritando, a toda la mani.
- Periodistas e influencers, con fotos de la propia partida en la portada.
- Un [dron](manifest3/docs/interfaz/dron.md) con filtros, una biblioteca de portadas y fotos, y el [vídeo](manifest3/docs/historia/video-de-la-mani.md) de cada mani al terminarla.
- Mapa con la ruta acordada y las alternativas.
- Misiones centradas cada una en un grupo, hasta llegar a manejar una mani gigante.
- Personajes con recortes de prensa propios de su grupo y cabezas generadas, todas distintas.
- Versión WebGL, apta por completo para móvil.
- Multijugador, en el que cada persona lleva un grupo, con perfil de usuario.

**En propuesta:** los [capítulos 2 a 6](manifest3/docs/historia/capitulos.md).

## Trabajar en el proyecto

Hace falta Node 24. Desde `manifest3`:

```
npm run build
npm test
```

El resto de órdenes está en [Compilar y probar](manifest3/docs/produccion/compilar-y-probar.md).

El repositorio sigue Git Flow, con una rama por issue, y las versiones empiezan en la 0.0.1 alfa: [Ramas y versiones](manifest3/docs/produccion/ramas-y-versiones.md). Lo que trae cada versión está en el [changelog](CHANGELOG.md).

Todo lo que se define o se construye queda documentado. Empieza siempre por el [índice de la documentación](manifest3/docs/INDICE.md); estos son buenos primeros pasos:

- [Pilares](manifest3/docs/vision/pilares.md): qué quiere ser el juego.
- [Decisiones](manifest3/docs/vision/decisiones.md): qué se ha elegido y cuándo.
- [Futuras versiones](manifest3/docs/vision/futuras-versiones.md): ideas y pendientes para más adelante.
- [Arquitectura](manifest3/docs/tecnica/arquitectura.md): cómo está hecho.
- [Biblia de arte](manifest3/docs/Manifiest-biblia-de-arte.pdf): cómo se dibuja.

Para trabajar con Claude, las reglas están en [`CLAUDE.md`](CLAUDE.md) y las skills en `.claude/skills`. Para otros agentes, como Codex, están [`AGENTS.md`](AGENTS.md) y `.agents/skills`, que se generan a partir de los de Claude.

| Carpeta | Contiene |
|---|---|
| `manifest3` | El juego actual y su documentación |
| `Astra-Nivel1`, `Astra-PoC`, `Prototype` | Versiones anteriores, como referencia |

## Licencia

Manifiest es software libre, creado por [Santiago Dopazo](https://github.com/yeagob) y publicado con la [GNU GPL v3](LICENSE). Puedes usarlo, cambiarlo y compartirlo; si distribuyes tu versión, su código tiene que ser abierto y llevar la misma licencia. El detalle está en [Licencia](manifest3/docs/produccion/licencia.md).

## De dónde viene

Manifiest es el primer videojuego que creó Santiago, hace unos quince años. Lo hizo en Unity y en enero de 2015 publicó su código para que cualquiera pudiera continuarlo. Esta versión lo recrea y conserva a parte de su reparto: Eli, Mónica, Marcos, Vicente, Manuel, Felipe, Francisco y Ángel ya marchaban entonces.

El juego original se puede ver en dos vídeos: [primero](https://youtu.be/7WNl2SlQjFE) y [segundo](https://youtu.be/tfZtwnblw9Q).

San Telmo, su gente y su prensa son ficción.

Los planos de ciudades reales usan datos de © [OpenStreetMap](https://www.openstreetmap.org/copyright), con licencia [ODbL](https://opendatacommons.org/licenses/odbl/). Cómo se usan está en [Niveles desde mapas reales](manifest3/docs/mundo/niveles-desde-mapas.md).

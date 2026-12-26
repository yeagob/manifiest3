# MANIFIEST!

**Una manifestación vivida desde dentro, a pie de calle. Un videojuego para aprender a defender lo que nos importa.**

[**Jugar gratis desde el navegador**](https://manifiest3.vercel.app/) · [Galería](manifest3/docs/arte/galeria/INDICE.md) · [Documentación](manifest3/docs/INDICE.md) · [Código abierto (GPL v3)](LICENSE)

![La marcha corea «¡La imprenta no se cierra!» ante la Casa de la Vila](manifest3/docs/capturas/lugares/casa-de-la-vila.jpg)

## Por qué existe Manifiest

¿Y si un videojuego nos ayudara a entender por qué la gente sale a la calle, qué hace que una protesta se sostenga y cómo podemos organizarnos para luchar contra las injusticias?

Manifiest es un proyecto de **código abierto**, creado por Santiago Dopazo con la intención de convertir la manifestación en una herramienta de aprendizaje y transformación social. Quiere enseñarnos a escuchar, participar, cuidar de otras personas, tomar decisiones colectivas y comprender las consecuencias de nuestras acciones. La protesta pacífica, la solidaridad y el diálogo tienen un lugar central, sin simplificar los conflictos ni idealizar a quienes los viven.

No pretende sustituir la formación cívica ni dar una receta universal para manifestarse. Es un espacio de ficción en el que experimentar perspectivas diferentes y reflexionar sobre el poder, la responsabilidad y la capacidad de una comunidad para defender lo que considera justo.

## La imprenta no se cierra

La imprenta de San Telmo es mucho más que un negocio: en su sala la gente aprende a leer, cose, baila y toma café en compañía. Un banco reclama el edificio para venderlo y el barrio se encuentra ante una decisión: ¿qué vale un lugar que no se mide por el dinero que produce?

En Manifiest caminas con una persona de carne y hueso: tiene oficio, un motivo para estar ahí, un miedo concreto y alguien a quien no quiere perder de vista. Convences a quien mira desde la acera, escuchas a quien duda, cuidas de tus compañeros y participas en asambleas. Cada decisión deja consecuencias en la siguiente manifestación.

La [primera campaña](manifest3/docs/historia/la-imprenta.md) empieza con diez personas y crece a través de cinco misiones, de «Cuatro gatos» a «La fila azul». Los personajes y las decisiones importan tanto como el tamaño de la marcha.

Todo está dibujado como un collage de recortes de prensa. Al día siguiente, el periódico cuenta lo que hiciste.

## Jugar

- **[Jugar en internet](https://manifiest3.vercel.app/)**: en el navegador, en castellano o en inglés. No hay que instalar nada.
- **Jugar sin conexión**: descarga el repositorio y abre [`manifest3/Jugar.html`](manifest3/Jugar.html) con doble clic. El prólogo enseña a jugar.
- **Jugar en compañía**: la versión en internet permite convocar una manifestación e invitar a otras personas con un código. En local requiere servidor; las instrucciones están en [API del multijugador](manifest3/docs/tecnica/api-del-multijugador.md#probarlo-en-el-propio-ordenador).

La versión publicada corresponde a la etapa **alfa** (0.0.1 es la primera versión con la numeración actual). Las novedades se integran primero en `develop`; no todo lo que hay en desarrollo está necesariamente publicado en la web. El juego es gratuito y sigue cambiando.

## Así se ve

| | |
|---|---|
| ![Protesta nocturna ante el Ministerio de Trabajo](manifest3/docs/capturas/lugares/ministerio-de-trabajo.jpg) | ![La marcha pasa por el mercado](manifest3/docs/capturas/lugares/mercado.jpg) |
| **La víspera.** Eran pocas personas ante el Ministerio de Trabajo. | **El mercado.** Quien mira desde la acera puede acabar marchando. |
| ![La marcha corta la avenida entre los coches](manifest3/docs/capturas/lugares/avenida.jpg) | ![Portada del periódico: Gigantes en la calle](manifest3/docs/capturas/historia/portada.jpg) |
| **La avenida.** La calzada también se ocupa. | **La portada.** Cada partida deja su propia noticia. |
| ![Las personas del turno de la policía](manifest3/docs/capturas/policia/turno-agentes.jpg) | ![El dron graba la marcha](manifest3/docs/capturas/dron/video.jpg) |
| **Desde el otro lado.** También se vive la manifestación desde la perspectiva policial. | **El vídeo de tu mani.** Un resumen de lo que realmente sucedió durante la partida. |

Hay más en la [galería](manifest3/docs/arte/galeria/INDICE.md).

El proyecto cuenta con un primer tráiler promocional; su enlace público queda pendiente de incorporar aquí. Puedes consultar el [trabajo del tráiler](https://github.com/yeagob/manifiest3/issues/1) y el [guion del segundo, centrado en la imprenta](manifest3/docs/produccion/guion-del-trailer.md).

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

La [paridad](manifest3/docs/vision/pilares.md#paridad) es un principio esencial. Queremos personajes complejos, con contradicciones, vínculos y capacidad de evolucionar. Al diseñar nuevas personas se toma como referencia el pensamiento crítico y emancipador de [Herbert Marcuse](manifest3/docs/personas/herbert-marcuse.md): no para poner discursos en sus bocas, sino para explorar, a través de sus vidas, tanto lo que la sociedad limita como sus posibilidades de cambio.

## Qué se puede jugar y crear hoy

- **Campaña de la imprenta.** Cinco misiones encadenadas, asambleas, diálogos y decisiones que dejan huella. Hay además [otras siete misiones jugables](manifest3/docs/historia/misiones/misiones-por-grupo.md#para-probar), entre ellas experiencias centradas en escuela, arte, familias, prensa y una simulación de hasta diez mil personas.
- **La otra perspectiva.** [El turno de Ferrer](manifest3/docs/policia/al-mando.md) permite jugar en solitario al mando de la policía, con agentes que tienen nombre, historia, miedo y cansancio. No hay una única respuesta buena: las decisiones se reflejan en el relato final.
- **Una multitud de personas.** Grupos, cabeza y cola de la mani, cánticos, música, baile, conversaciones, cuidado e [inventarios individuales](manifest3/docs/acciones/inventario/INDICE.md). Se puede mirar la calle en primera persona, recorrerla con el mapa y conocer a alguien hablando.
- **Prensa y memoria.** Las decisiones del jugador y lo que documentan las cámaras influyen en [la portada del día siguiente](manifest3/docs/historia/portada-del-dia-siguiente.md). El [dron](manifest3/docs/interfaz/dron.md) permite hacer fotos con filtros; la [biblioteca](manifest3/docs/interfaz/biblioteca.md) las conserva, y el [vídeo final](manifest3/docs/historia/video-de-la-mani.md) reconstruye momentos de la partida real.
- **Editor.** Crea [manifestaciones](manifest3/docs/editor/diseno.md) desde rutas por ciudades reales y [campañas](manifest3/docs/editor/campanas.md) a medida. Puedes elegir grupos, objetivos y orden de las jornadas, conservar consecuencias y compartir tus creaciones. El editor permite también grabar tus propios cánticos.
- **Jugar en compañía.** Ya existe el [multijugador cooperativo asíncrono](manifest3/docs/multijugador/diseno.md): hasta ocho personas pueden repartirse grupos, jugar cuando les va bien y dejar huellas para quienes entren después, con una portada común. Hay perfiles, códigos y tablón de mensajes predefinidos, con una base de datos en internet. No es todavía una simulación simultánea: cada persona juega localmente y entrega el resultado de su grupo.
- **Castellano e inglés.** El sistema de [localización](manifest3/docs/tecnica/localizacion.md) cubre los textos del juego y las interfaces.

## Qué viene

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

## Licencia y comunidad

Manifiest es software libre, creado por [Santiago Dopazo](https://github.com/yeagob) y publicado con la [GNU GPL v3](LICENSE). Puedes usarlo, cambiarlo y compartirlo; si distribuyes tu versión, su código tiene que estar disponible y llevar la misma licencia. El detalle, incluidos los materiales con condiciones propias, está en [Licencia](manifest3/docs/produccion/licencia.md).

Las aportaciones, las propuestas de diseño, las traducciones y las pruebas de juego son bienvenidas. Puedes empezar por las [issues](https://github.com/yeagob/manifiest3/issues). El juego está hecho con apoyo de herramientas de inteligencia artificial bajo la dirección creativa de su autor.

## De dónde viene

Manifiest es el primer videojuego que creó Santiago, hace unos quince años. Lo hizo en Unity y en enero de 2015 publicó su código para que cualquiera pudiera continuarlo. Esta versión lo recrea y conserva a parte de su reparto: Eli, Mónica, Marcos, Vicente, Manuel, Felipe, Francisco y Ángel ya marchaban entonces.

El juego original se puede ver en dos vídeos: [primero](https://youtu.be/7WNl2SlQjFE) y [segundo](https://youtu.be/tfZtwnblw9Q).

San Telmo, su gente y su prensa son ficción.

Los planos de ciudades reales usan datos de © [OpenStreetMap](https://www.openstreetmap.org/copyright), con licencia [ODbL](https://opendatacommons.org/licenses/odbl/). Cómo se usan está en [Niveles desde mapas reales](manifest3/docs/mundo/niveles-desde-mapas.md).

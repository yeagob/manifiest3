---
name: documentacion
description: Reglas y herramientas del árbol de documentación de Manifiest (manifest3/docs). Úsala SIEMPRE que se defina, cree, cambie, renombre o retire algo del juego (mecánicas, personas, bloques, consignas, lugares, rutas, policía, historia, interfaz, arte, sonido, código, rendimiento, skills), cuando Santiago tome una decisión de diseño, cuando haya que averiguar cómo funciona algo y antes de dar por terminada cualquier tarea del proyecto.
---

# Documentación de Manifiest

El árbol vive en `manifest3/docs` y se entra siempre por `manifest3/docs/INDICE.md`. Una tarea no está terminada mientras lo que cambia no esté en el árbol y `comprobar` no dé «Correcto» en lo tuyo.

Las órdenes se ejecutan desde `D:\Projects\Manifiest 2`. No hay que instalar nada.

| Orden | Para qué |
|---|---|
| `node .claude/skills/documentacion/scripts/docs.mjs nuevo <carpeta/nombre> "<título>" "<resumen>"` | Crear un documento con su cabecera |
| `node .claude/skills/documentacion/scripts/docs.mjs carpeta <ruta> "<título>" "<resumen>"` | Crear una carpeta con su índice |
| `node .claude/skills/documentacion/scripts/docs.mjs paso "<título>" "<resumen>"` | Abrir un paso del archivo de imágenes |
| `node .claude/skills/documentacion/scripts/docs.mjs archivar <paso> <imágenes o carpetas…>` | Guardar imágenes en ese paso |
| `node .claude/skills/documentacion/scripts/docs.mjs indices [rutas]` | Rehacer los índices y las copias para otros agentes |
| `node .claude/skills/documentacion/scripts/docs.mjs comprobar [rutas]` | Buscar lo que falta, sobra o está roto |

Las rutas limitan la orden a lo tuyo: carpetas o documentos (`policia`, `arte/sonido.md`), código (`src/policia.js`), skills (`skills/ampliar-bloques`), `capturas/bloques` o `README.md`. Sin rutas, se revisa todo.

## Varias sesiones a la vez

Es lo normal que varias sesiones documenten al mismo tiempo. Las órdenes se esperan unas a otras y se pueden lanzar sin coordinarse.

- **Trabaja con rutas.** `indices` y `comprobar` con tus carpetas y tu código. Los errores de los demás se cuentan aparte y no son tuyos: no los arregles.
- **Escribe solo en tus documentos.** Si necesitas cambiar el de otra sesión, díselo.
- **En los compartidos, cambios pequeños.** `vision/decisiones.md`, `vision/glosario.md`, los de `arte/galeria`, los `INDICE.md` y `README.md` los toca más de uno. Cambia solo tus líneas con una edición puntual y nunca reescribas el archivo entero. Si la edición falla porque el archivo ha cambiado, vuelve a leerlo y repítela.
- **Los índices no se arreglan a mano.** Si dos sesiones los tocan a la vez, basta con repetir `indices`.
- **Antes de crear una carpeta, mira si ya existe.** Otra sesión puede haberla creado hace un minuto.

## Antes de trabajar: encontrar

1. Lee `manifest3/docs/INDICE.md` y elige la categoría por su resumen.
2. Abre el `INDICE.md` de esa carpeta y, desde ahí, solo los documentos que necesites. Cada uno empieza con su índice de contenido.
3. Mira `vision/decisiones.md` si vas a cambiar diseño: ahí está lo que Santiago ya ha decidido.
4. Si no aparece por el índice, busca el término en `manifest3/docs`. Si lo encuentras mal colocado o mal resumido, corrígelo. Si no existe, documéntalo al terminar.

## Al trabajar: documentar

1. **Busca si ya hay un documento.** Se amplía el que existe antes de crear otro.
2. **Elige el sitio** con la tabla de abajo.
3. **Escribe** siguiendo las reglas del documento.
4. **Apunta la decisión** en `vision/decisiones.md` si Santiago ha elegido o descartado algo.
   Si lo deja para más adelante, va en `vision/futuras-versiones.md`.
5. **Actualiza lo afectado.** Busca en el árbol el nombre de lo que has cambiado. Dos documentos que se contradicen son un error.
6. Ejecuta `indices` y después `comprobar`, con tus rutas. Corrige todos los errores. Lee los avisos: señalan código que ha cambiado después que su documento.

## Dónde va cada cosa

| Lo que has definido | Carpeta |
|---|---|
| Principios, decisiones de Santiago, ideas para más adelante, palabras propias del juego | `vision` |
| Zonas, bloques, consignas y comportamiento de la mani como conjunto; investigación sobre manifestaciones | `manifestacion` |
| Quién es alguien: reparto, grupos, rasgos, miedos, motivos, oficios | `personas` |
| Lo que alguien puede hacer: acciones, gritos, condiciones y efectos | `acciones` |
| Objetos, qué lleva cada tipo, qué se puede pasar y qué no, el DNI | `acciones/inventario` |
| Policía: unidades, infiltrados, vehículos, tácticas, reacciones | `policia` |
| Lugares, rutas, objetivos de ruta, tráfico, mobiliario | `mundo` |
| Capítulos, escenas, finales, prensa como relato, desbloqueos | `historia` |
| Misiones, el grupo de cada una y su orden | `historia/misiones` |
| Jugar con otras personas: partidas, quién lleva qué grupo, perfiles, relaciones entre jugadores | `multijugador` |
| Crear manifestaciones y campañas propias, su formato y cómo se comparten | `editor` |
| Pantalla, controles, mapa, cámara, textos de ayuda, accesibilidad | `interfaz` |
| Estética, escenarios, música y sonido | `arte` |
| Vestuario, recortes, colores y cabezas de cada tipo, con su porqué | `arte/personajes` |
| Código, simulación, rendimiento, carga por zonas, móvil y WebGL, guardado, servidor y sincronización | `tecnica` |
| Cada paso que ha dado el aspecto del juego, con todas sus imágenes | `proceso` |
| Compilar, probar, publicar, plan de trabajo, resultados de pruebas | `produccion` |

Cuando algo toca varias categorías, el documento va donde se responde a «¿qué es?». Las demás lo enlazan. Ejemplo: la batucada es un bloque y va en `manifestacion`; tocar es una acción y va en `acciones`; el sonido va en `arte`.

## Reglas del documento

- **Un tema por documento.** Si el título necesita una «y» para unir dos cosas distintas, son dos documentos.
- **Un solo lugar para cada dato.** El resto enlaza. Las cifras y listas que viven en el código no se copian: se dice qué archivo las guarda y qué significan.
- **La primera frase responde.** Quien lea solo el primer párrafo debe saber qué es y si le sirve.
- **Se escribe lo que hay, no la historia de los cambios.** El pasado va en `vision/decisiones.md` y, si es de imágenes, en `proceso`.
- **Lo que no está construido se dice.** El estado de la cabecera y el texto tienen que coincidir.
- **Lo supuesto se marca.** Si algo no lo ha confirmado Santiago ni una fuente, se escribe «Suposición:» delante. Las fuentes externas llevan enlace.
- **Máximo 250 líneas.** Al pasarse, se divide en una subcarpeta con el mismo nombre.
- **Enlaces relativos** y con texto que diga adónde llevan. Cada documento acaba con «Relacionado».
- Español claro y frases completas. Nombres de archivo en minúsculas, sin tildes y con guiones.

### Cabecera

```
---
titulo: Batucada
resumen: Qué aporta la batucada, dónde va y cómo afecta a la gente que tiene cerca.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/bloques.js]
skills: [ampliar-bloques]
---
```

- `titulo`: idéntico al título principal.
- `resumen`: hasta 160 caracteres. Es lo que se ve en el índice y lo que decide si alguien abre el documento. Nombra el contenido; «información sobre la batucada» no ayuda.
- `estado`: `propuesta` (sin construir), `en-curso` (construido en parte), `hecho` (en el juego y comprobado) o `retirado`.
- `actualizado`: el día en que se comprobó que todo el documento es cierto.
- `codigo`: archivos que explica, relativos a `manifest3`. Todo archivo de `src` tiene que estar en algún documento.
- `skills`: skills del proyecto que lo desarrollan. Toda skill tiene que estar en algún documento.
- `sustituido_por`: solo en los retirados. Ruta relativa al que lo reemplaza, o `nada`.

### Qué debe contestar cada tipo

| Tipo | Secciones |
|---|---|
| Mecánica o acción | Qué es · Quién puede y cuándo · Qué provoca · Cómo se ve y se maneja, con ratón y con táctil · Límites |
| Elemento de una familia (un bloque, una zona, un lugar, una unidad) | Qué es · Qué lo distingue · Cómo se comporta · Con qué se relaciona · Cuándo se desbloquea |
| Familia ampliable | Qué tienen en común · Campos que define cada elemento · Cómo se añade otro, con enlace a su skill |
| Sistema técnico | Qué resuelve · Cómo funciona · Archivos · Límites medidos · Cómo se comprueba |
| Investigación | Pregunta · Qué se ha encontrado, con fuentes · Qué se deduce para el juego · Qué falta por saber |

Son una guía. Omite la sección que no tenga nada que decir.

## Índices

Lo que hay entre `navegacion:inicio` y `navegacion:fin`, y entre `arbol:inicio` y `arbol:fin`, lo escribe `indices`. No se edita a mano: se cambia el título, el resumen o las secciones, y se vuelve a ejecutar.

Cada carpeta tiene un `INDICE.md` con «Qué va aquí» y «Qué no va aquí». Eso sí se escribe a mano.

## Cómo crece el árbol

- **Subcarpeta:** cuando tres documentos de una carpeta tratan de la misma familia, o cuando se sabe que la familia va a crecer. Un documento por elemento, y uno que explique la familia.
- **Categoría nueva:** solo si algo no responde a ninguna de las existentes y va a tener al menos tres documentos. Al crearla, añade su fila a la tabla «Dónde va cada cosa» de esta skill y a la guía de `INDICE.md`.
- **Mover o renombrar:** se hace en un solo paso, corrigiendo los enlaces que marque `comprobar`. Si otra sesión trabaja en la carpeta, se acuerda antes.
- **Retirar:** lo que sale del juego pasa a `retirado`. Se borra solo lo que nunca llegó a ser cierto.

## Documentos y skills

El documento explica **qué es** y por qué. La skill explica **cómo se amplía**, paso a paso. Cuando algo vaya a crecer por elementos, tiene las dos cosas: el documento declara la skill en `skills` y la skill indica en qué carpeta se documenta cada elemento nuevo. No se repite el contenido de una en la otra.

## Copias para otros agentes

`AGENTS.md` y `.agents/skills` sirven a los agentes que no son Claude, como Codex. No se editan: los escribe `indices` a partir de `CLAUDE.md` y `.claude/skills`, y se entregan en el mismo commit que lo que los cambió.

- `AGENTS.md` es una copia de `CLAUDE.md`.
- Cada skill de `.agents/skills` lleva solo el nombre, la descripción y el aviso de leer la de `.claude/skills`. Así las instrucciones están en un único sitio.

Al retirar una skill, borra también su carpeta de `.agents/skills`.

## Entregables y material de partida

Los PDF, los HTML y los documentos anteriores al árbol están sueltos en `manifest3/docs`. Pueden seguir ahí si un documento del árbol los enlaza y dice qué contienen. Todo documento nuevo va dentro de una categoría.

## Capturas

Van en `manifest3/docs/capturas/<sección>/<nombre>.jpg`. Las secciones son `zonas`, `bloques`, `personajes`, `acciones`, `policia`, `lugares`, `interfaz`, `movil` e `historia`; se añade otra cuando haga falta.

- Son del juego real, sin retoques, a tamaño de pantalla.
- Aquí está solo la versión actual. Todas las versiones, también la actual, están en el archivo.
- El nombre dice lo que se ve. Una versión nueva puede llevar el mismo nombre o un sufijo (`-2`, `-3`), pero solo cuando la anterior ya está archivada.
- Toda captura se explica con una frase en `arte/galeria/<sección>.md`, el documento con el mismo nombre que su carpeta. Si la sección no tiene documento, se crea. Los demás documentos enlazan la que necesiten.
- Si algo cambia de aspecto, se rehace su captura en la misma tarea. La que deja de ser actual sale de `capturas` cuando `archivar` la ha guardado.
- `docs/img` es solo para la biblia de arte: la regenera su propia orden. También se archiva.

## Archivo de iteraciones

Santiago quiere conservar todas las versiones de todas las imágenes, con los pasos y cómo se hicieron. Ninguna se sobrescribe ni se borra sin estar en `manifest3/docs/proceso`. Vale para capturas, láminas, `docs/img` y las pruebas que enseñen un paso, aunque salieran mal.

1. **Antes de regenerar**, ejecuta `comprobar capturas img`. Si dice que una versión no está en el archivo, archívala primero.
2. **Abre un paso** con `paso`. Un paso es un cambio con un motivo, no cada ejecución. Si sigues con lo mismo, usa el que ya tienes.
3. **Archiva nada más generar**, con `archivar <paso> <imágenes o carpetas>`. Hazlo después de cada vuelta, también de las que vayas a descartar. Copia sin sobrescribir nunca, salta lo repetido y apunta la hora de cada imagen.
4. **Escribe el paso**: qué se buscaba, cómo se hizo (orden, archivo y ajustes) y qué cambió y por qué. Lo que no se sepa se dice.

Las imágenes de `proceso/imagenes` y su `registro.json` no se tocan a mano. Las tablas de imágenes de cada paso y la de `proceso/iteraciones.md` las escribe `indices`. Las hojas que solo juntan imágenes ya archivadas no hacen falta.

## README

`README.md`, en la raíz, presenta el proyecto a quien llega por primera vez: qué es, cómo se ve, cómo se juega, qué hay hecho y por dónde seguir. No repite los documentos; los enlaza. Se actualiza cuando cambia la forma de jugar, compilar o probar, cuando algo pasa de construirse a estar en el juego y cuando hay una captura que lo explica mejor.

## Antes de terminar

- [ ] Todo lo definido o cambiado está en el árbol, en un solo lugar.
- [ ] Las decisiones de Santiago están apuntadas con su fecha.
- [ ] Las capturas y el README corresponden al juego actual.
- [ ] Toda imagen que has generado está archivada en su paso, con el cómo y el porqué.
- [ ] Los estados dicen la verdad sobre lo que está construido.
- [ ] `indices` ejecutado y `comprobar` en «Correcto», los dos con las rutas de lo que has tocado.

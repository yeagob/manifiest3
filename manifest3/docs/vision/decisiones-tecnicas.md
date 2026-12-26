---
titulo: Decisiones técnicas
resumen: Lo que Santiago ha decidido sobre multijugador, perfiles, editor, código, repositorio y forma de trabajar.
estado: hecho
actualizado: 2026-12-23
codigo: []
skills: []
---
# Decisiones técnicas

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Visión](INDICE.md)

**Contenido**

- [Multijugador, perfiles y editor](#multijugador-perfiles-y-editor)
- [Técnica y trabajo](#técnica-y-trabajo)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Lo que Santiago ha decidido sobre multijugador, editor, código y forma de trabajar. Las de diseño están en [Decisiones](decisiones.md), con las reglas para apuntarlas.

## Multijugador, perfiles y editor

| Decisión | Afecta a |
|---|---|
| El juego tendrá modo multijugador, y todo el trabajo debe tenerlo presente | [Multijugador](../multijugador/INDICE.md) |
| Cada persona que se conecta lleva un grupo o una zona distinta, con rasgos, equipo e inventario únicos | [Multijugador](../multijugador/INDICE.md) |
| El multijugador es asíncrono y se apoya exclusivamente en una base de datos | [Multijugador](../multijugador/INDICE.md), [API](../tecnica/api-del-multijugador.md) |
| Se despliega en Vercel, siempre en capas gratuitas, tanto de Vercel como de la base de datos | [Base de datos](../tecnica/base-de-datos.md) |
| Prefiere guardar la base de datos en el propio Vercel si se puede; si no, se buscan alternativas | [Base de datos](../tecnica/base-de-datos.md) |
| La base de datos es Turso | [Base de datos](../tecnica/base-de-datos.md) |
| Hay perfil de usuario y un fuerte componente social | [Multijugador](../multijugador/INDICE.md) |
| Hay un editor para crear manifestaciones y campañas a medida, que se pueden jugar en multijugador | [Editor](../editor/INDICE.md) |

## Técnica y trabajo

| Decisión | Afecta a |
|---|---|
| Se despliega en WebGL y es totalmente apto para móvil | [Técnica](../tecnica/INDICE.md) |
| Las zonas se cargan y descargan con precarga. La cámara puede limitar su velocidad, y los saltos pueden tener cargas breves | [Técnica](../tecnica/INDICE.md) |
| Hay una skill de móvil y una por cada regla o elemento que se vaya a ampliar | [Técnica](../tecnica/INDICE.md) |
| Todo se documenta en un árbol con índices, y todo trabajo empieza por la tabla de contenido | [Skill de documentación](../../../.claude/skills/documentacion/SKILL.md) |
| La documentación tiene una sección de ideas y pendientes para futuras versiones | [Futuras versiones](futuras-versiones.md) |
| El repositorio está en GitHub y sigue Git Flow: `main` para los despliegues principales, `develop` para el desarrollo y una rama por issue. Las issues empiezan al terminar esta iteración | [Ramas y versiones](../produccion/ramas-y-versiones.md) |
| El 23 de diciembre de 2026: Manifiest es código abierto con la misma licencia que Sótano, la GPL v3. Quien lo reutilice y lo distribuya tiene que publicar su código con esa licencia | [Licencia](../produccion/licencia.md) |
| Los vídeos del juego original no se suben al repositorio. Se enlazan los de YouTube | [Ramas y versiones](../produccion/ramas-y-versiones.md#qué-no-se-sube) |
| El 24 de diciembre de 2026: todos los textos del juego están localizados, al menos al inglés, con un selector de idioma en las opciones. De momento, castellano e inglés. Una skill cuida de que lo que se haga en el futuro también lo esté | [Localización](../tecnica/localizacion.md) |
| El 24 de diciembre de 2026: el juego se abre en el idioma del navegador si el enlace no lleva parámetro, y se puede cambiar. Al compartirlo en redes salen un icono, un buen texto en el idioma en que se juega y una miniatura. Cambiado el 26 de diciembre de 2026: la miniatura es la imagen principal en tonos rojos, con la cartela del título sola. Antes, una captura con la pancarta de cabeza | [Localización](../tecnica/localizacion.md), [Buscadores y miniaturas](../tecnica/buscadores-y-miniaturas.md) |
| El código no lleva comentarios | [Arquitectura](../tecnica/arquitectura.md) |
| Se preparan capturas durante el desarrollo, de las distintas secciones y tipos de personaje, y se le van enviando | [Galería](../arte/galeria/INDICE.md) |
| El README es el corazón del repositorio | [README](../../../README.md) |
| Se guardan todas las iteraciones de todas las imágenes en un archivo del repositorio, con los pasos y cómo se hizo cada una | [Proceso](../proceso/INDICE.md) |
| Las instrucciones y las skills para otros agentes, `AGENTS.md` y `.agents/skills`, están en el repositorio | [Skill de documentación](../../../.claude/skills/documentacion/SKILL.md) |
| Cambiado el 24 de diciembre de 2026: cada despliegue de `main` genera una versión. `develop` y las demás ramas no despliegan en Vercel salvo que Santiago lo pida. Antes, tampoco `main` | [Publicar en internet](../tecnica/publicar-en-internet.md) |
| El 24 de diciembre de 2026: las versiones tienen tres cifras y empiezan en la 0.0.1 alfa. Lo que está en desarrollo lleva «dev» | [Ramas y versiones](../produccion/ramas-y-versiones.md#versiones) |
| El 24 de diciembre de 2026: todo se va publicando en `develop`, donde Santiago lo prueba | [Skill de Git Flow](../../../.claude/skills/git-flow/SKILL.md) |
| El 24 de diciembre de 2026: todas las issues y todos los cambios se registran en un changelog por versión, unido al cambio de número, como en Sótano | [Ramas y versiones](../produccion/ramas-y-versiones.md#changelog) |
| El juego dice que es un proyecto de código abierto y qué versión es | [Pantalla](../interfaz/pantalla.md#portada) |
| Gemini se puede usar para generar música e imágenes, también las de revista para los recortes en lugar de descargarlas | [Técnica](../tecnica/INDICE.md), [Papeles de la ciudad](../arte/ciudad/papeles.md) |

## Relacionado

- [Decisiones](decisiones.md)

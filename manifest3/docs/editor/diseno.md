---
titulo: Diseño del editor
resumen: Qué se puede crear, cómo se maneja la pantalla con ratón y con el dedo, y qué queda fuera.
estado: hecho
actualizado: 2026-12-22
codigo: [src/editor.js, src/editor.css]
skills: []
---
# Diseño del editor

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Editor](INDICE.md)

**Contenido**

- [Qué se puede cambiar](#qué-se-puede-cambiar)
  - [La ruta en una ciudad real](#la-ruta-en-una-ciudad-real)
- [Un grupo por persona](#un-grupo-por-persona)
- [Cómo se maneja](#cómo-se-maneja)
- [En el móvil](#en-el-móvil)
- [Compartir](#compartir)
- [Límites](#límites)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El editor permite crear manifestaciones y campañas a medida sin escribir código, y jugarlas al momento. Se abre desde la portada del juego.

## Qué se puede cambiar

| Pestaña | Contenido |
|---|---|
| La mani | Nombre, presentación, lema de la pancarta, multitud de fondo y tensión inicial |
| Bloques | Qué bloques hay, en qué orden, con cuánta gente, quién va con nombre propio, qué objetos llevan y si se suman por el camino |
| Ruta | Ruta marcada sobre el mapa de una ciudad real, o hecha a mano: tramos, largo, ambiente, tráfico, alternativas en los cruces y objetivos secundarios con premio |
| Calle | Contenedores, escombros, puestos, muros para pintar y gente en la acera |
| Policía | Agentes a los lados, detrás y en reserva, furgones, cordón y persona infiltrada |
| Grupos | Los grupos que se pueden llevar, quién empieza en cada uno y sus objetivos en orden |
| Revisar | Lo que impide jugarla o conviene mirar, con un botón que lleva al sitio |

La multitud de fondo añade bloques de otros barrios hasta rondar las diez mil personas. Van por su cuenta y no hay que configurarlos.

### La ruta en una ciudad real

«Marcar la ruta en una ciudad real» abre el plano de la ciudad en la pestaña «Ruta». Se tocan la salida y la llegada, y la ruta sigue sola las calles. Después se pueden añadir puntos, moverlos y marcar o pedir desvíos.

- De la ruta salen los tramos, los nombres de las calles, el ambiente, el tráfico y las alternativas. Se pueden cambiar nombres, ambientes, textos y objetivos secundarios, y se conservan en las calles que sigan en la ruta.
- El largo se elige para toda la mani. Los tramos, las alternativas y el tráfico no se cambian a mano mientras haya mapa.
- Los objetos, los muros y los bloques que esperan se recolocan en proporción al nuevo largo. Los objetos y los muros se apartan además de las calles que se abren, para no taparlas.
- «Dejar de usar el mapa» conserva los tramos y vuelve a dejar cambiarlos a mano, ya sin las calles reales.

Las ciudades van dentro del juego y no hace falta conexión. Están València, Madrid y Barcelona, y se cambia de una a otra en el propio plano. Al cambiar, la mani conserva la ruta anterior hasta que se marcan dos puntos nuevos.

## Un grupo por persona

La mani se reparte en grupos. Cada uno tiene sus bloques, su gente, sus objetos y sus objetivos. A solas se elige uno. En [multijugador](../multijugador/INDICE.md), cada persona lleva uno distinto, así que un bloque no puede estar en dos grupos.

## Cómo se maneja

- **El plano**, arriba, enseña la mani a escala con su ruta, la gente, la policía y los objetos. Tocar un bloque o un tramo abre su ficha. En «Calle» se elige un objeto y se toca el plano para colocarlo.
- **Todo se guarda solo** en el dispositivo y «Deshacer» recupera los últimos cuarenta cambios. `Ctrl+Z` hace lo mismo.
- **Probar** arranca la partida. Al terminar, se vuelve a la mani que se estaba editando.
- **Lo que no puede funcionar no se puede jugar.** Si se pide tocar el tambor y nadie del grupo lo lleva, lo dice antes de empezar.

## En el móvil

Es la misma pantalla. Los controles miden al menos 44 píxeles, cada deslizador tiene botones de más y menos, las pestañas se desplazan con el dedo y nada depende de pasar el ratón por encima ni de arrastrar.

## Compartir

«Compartir» da un código de texto y un archivo, y «Importar» acepta los dos. Una mani importada no pisa a la que ya se tenga. Publicarla en internet depende del [multijugador](../multijugador/INDICE.md): el botón «Publicar» aparece cuando `abrirEditor` recibe la función `publicar(doc)`, una promesa con `{codigo, enlace}`.

## Límites

No se pueden crear personajes con nombre, tipos de bloque, lemas ni consignas nuevos. Se eligen entre los del juego.

## Relacionado

- [Campañas](campanas.md)
- [Formato de una mani](formato.md)
- [Plan del editor](plan.md)

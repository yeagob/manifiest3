---
titulo: Diseño del editor
resumen: Cómo es la pantalla alrededor del mapa, qué se puede cambiar, cómo se ve el resultado y qué queda fuera.
estado: hecho
actualizado: 2026-12-23
codigo: [src/editor.js, src/editor.css, src/tablero.js, src/previa.js]
skills: []
---
# Diseño del editor

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Editor](INDICE.md)

**Contenido**

- [La pantalla](#la-pantalla)
- [Empezar](#empezar)
- [La ruta en una ciudad real](#la-ruta-en-una-ciudad-real)
  - [Describir el sitio](#describir-el-sitio)
- [Qué se puede cambiar](#qué-se-puede-cambiar)
- [Un grupo por persona](#un-grupo-por-persona)
- [Ver el resultado](#ver-el-resultado)
- [En el móvil](#en-el-móvil)
- [Compartir](#compartir)
- [Límites](#límites)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El editor permite crear manifestaciones y campañas a medida sin escribir código, y jugarlas al momento. Se abre desde la portada del juego. El mapa de la ciudad es el centro: la mani se ve dibujada encima y casi todo se cambia tocándolo ahí.

## La pantalla

| Parte | Qué enseña |
|---|---|
| El mapa | La ruta por calles reales con sus desvíos, y encima la mani a escala: los bloques con su color, la gente, la policía, los objetos y la cara de cada grupo |
| La calle | La vista previa: la misma calle del juego, con la gente y la policía que se han puesto |
| La fila de la mani | Los bloques en orden, de la cola a la cabeza, y «Añadir gente» |
| La ficha | Solo lo que se ha tocado. Sin nada elegido, enseña la entrada a Ruta, Gente, Grupos, Policía, Calle, Cánticos y Nombre y pancarta, y los avisos |

No hay pestañas. Tocar una cara, un bloque, un tramo o un objeto, en el mapa, en la calle o en la fila, abre su ficha.

## Empezar

La primera pantalla ofrece València, Madrid y Barcelona con su mapa. Cada una trae una ruta real ya marcada, gente y policía, y se elige entre una mani de barrio o una con tres grupos. Después se cambia lo que se quiera.

## La ruta en una ciudad real

Con la herramienta «Ruta» se toca el mapa para alargarla o se arrastra un número para moverlo. La ruta sigue sola las calles. «Desvío» marca otro camino, y «Proponer desvíos» los busca.

- De la ruta salen los tramos, los nombres de las calles, el ambiente, el tráfico y las alternativas. En la ficha de cada tramo se cambian nombres, ambientes, textos y objetivos secundarios, y se conservan en las calles que sigan en la ruta.
- El largo se elige para toda la mani. Los tramos, las alternativas y el tráfico no se cambian a mano mientras haya mapa.
- Los objetos, los muros y los bloques que esperan se recolocan en proporción al nuevo largo. Los objetos y los muros se apartan además de las calles que se abren, para no taparlas.
- Cambiar de ciudad trae una ruta suya y conserva la gente, la policía y los grupos.
- Una mani antigua sin mapa se puede seguir jugando. El editor invita a marcarle una ruta.

Las ciudades van dentro del juego y no hace falta conexión.

### Describir el sitio

El editor sabe pedir una descripción de las calles y guardarla en `mapa.sitio`. El botón está en la ficha «Ruta» y solo aparece si `abrirEditor` recibe `describir(mapa)`, una promesa con la descripción, y `puedeDescribir()` responde que sí. Todavía no está conectado: la descripción con Gemini se hace en la [issue 11](https://github.com/yeagob/manifiest3/issues/11).

## Qué se puede cambiar

| Ficha | Contenido |
|---|---|
| Ruta y tramo | Lo anterior |
| Gente y bloque | Qué bloques hay, en qué orden, con cuánta gente, quién va con nombre propio, qué objetos llevan, si se suman por el camino y la multitud de fondo |
| Grupos | Los grupos que se pueden llevar, quién empieza en cada uno y sus objetivos en orden |
| Policía | Agentes a los lados, detrás y en reserva, furgones, cordón, persona infiltrada y tensión inicial |
| Calle | Contenedores, escombros, puestos, vallas de obra, palés, papeleras, muros para pintar y gente en la acera |
| Cánticos | Los que se graban con la propia voz, como explica [Cánticos grabados](canticos.md) |
| Nombre y pancarta | Nombre, presentación y lema |

La multitud de fondo añade bloques de otros barrios hasta rondar las diez mil personas. Van por su cuenta y no hay que configurarlos.

## Un grupo por persona

La mani se reparte en grupos. Cada uno tiene sus bloques, su gente, sus objetos y sus objetivos. A solas se elige uno. En [multijugador](../multijugador/INDICE.md), cada persona lleva uno distinto, así que un bloque no puede estar en dos grupos.

## Ver el resultado

- **El mapa y la calle cambian mientras se mueve un deslizador.** La calle se va sola a lo que se está cambiando. También se arrastra, y «Cola», «Cabeza» y «Llegada» saltan a cada sitio.
- **La vista previa es el juego de verdad**, con el mismo dibujo y la mani parada. No guarda nada ni cuenta como partida.
- **Contenedores, escombros, puestos, vallas de obra, palés, papeleras y muros** se eligen junto al mapa y se colocan tocando la ruta. Con «Mirar» se arrastran, igual que el punto donde espera un bloque.
- **Todo se guarda solo** en el dispositivo y «Deshacer» recupera los últimos cuarenta cambios. `Ctrl+Z` hace lo mismo.
- **Probar** arranca la partida. Al terminar, se vuelve a la mani que se estaba editando.
- **Lo que no puede funcionar no se puede jugar.** Si se pide tocar el tambor y nadie del grupo lo lleva, lo dice antes de empezar.

## En el móvil

Es la misma pantalla, con el mapa arriba y la ficha debajo, o al lado si está tumbado. Un botón cambia entre «Mapa» y «Calle». Los controles miden al menos 44 píxeles, cada deslizador tiene botones de más y menos y nada depende de pasar el ratón por encima. Lo que se arrastra se puede cambiar también desde su ficha.

## Compartir

«Compartir» da un código de texto y un archivo, y «Importar» acepta los dos. Una mani importada no pisa a la que ya se tenga. Publicarla en internet depende del [multijugador](../multijugador/INDICE.md): el botón «Publicar» aparece cuando `abrirEditor` recibe la función `publicar(doc)`, una promesa con `{codigo, enlace}`.

## Límites

No se pueden crear personajes con nombre, tipos de bloque ni lemas nuevos. Se eligen entre los del juego. Las consignas nuevas se añaden en «Cánticos».

## Relacionado

- [Campañas](campanas.md)
- [Formato de una mani](formato.md)
- [Plan del editor](plan.md)

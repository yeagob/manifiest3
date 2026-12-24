---
titulo: Acciones de calle
resumen: Lo que puede hacer cada persona en la calle, qué necesita para hacerlo y qué cambia en la mani y en el barrio.
estado: en-curso
actualizado: 2026-12-24
codigo: [src/acciones.js, src/ordenes.js, src/nucleo.js]
skills: [ampliar-acciones]
---
# Acciones de calle

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Acciones](INDICE.md)

**Contenido**

- [Quién puede hacer qué](#quién-puede-hacer-qué)
- [Cómo se ejecutan](#cómo-se-ejecutan)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Cantar es la acción principal: va siempre la primera. Detrás salen como mucho dos más, según quién es, qué lleva y dónde está, y antes las que dependen del sitio. Junto a un [contenedor o una valla](../mundo/mobiliario.md) pueden salir más. Se definen en `ACCIONES`, en `acciones.js`.

## Quién puede hacer qué

| Acción | Quién puede | Qué provoca |
|---|---|---|
| Cantar | Cualquiera | Quien está cerca canta la consigna del bloque |
| Bailar | Cualquiera con música cerca: un radiocasete, una batucada o una roda. A quien lleva el radiocasete se le pide desde «Pedir» | Recupera energía y se contagia. Para si se acaba la música |
| Teatro, roda, gigantes | Artistas y capoeira | Abren corro: el bloque se detiene y se recupera |
| Clase en la calle | [La escuela pública](../manifestacion/maestros.md) | Abre corro, baja la tensión y acerca al barrio |
| Cambiar el ritmo | Quien lleva tambor | Da energía a los bloques cercanos |
| Cartel | Quien lleva cola, en una pared, un contenedor o una valla | Gana apoyo del barrio |
| Pintada | Quien lleva espray, en una pared, un contenedor, una valla o el suelo | Gana apoyo del barrio, pero puede traer un agente |
| Mural | Quien se maneja, en un muro libre, aunque no lleve espray. Las demás personas, solo con espray | Gana apoyo del barrio; pintar puede traer un agente |
| Tiza | Quien lleva tizas | Mejora el ambiente |
| Panfletos | Quien los lleva, junto a la acera | Convence a quien mira |
| Discurso | Quien lleva megáfono | Quita miedo y sube el activismo alrededor |
| Micro del camión | El sindicato, junto al camión | El siguiente grito llega a toda la mani |
| Cerrar filas | Quien lleva peto | Cierra los huecos |
| Parar el tráfico | Cualquier persona adulta en el cruce | Deja pasar a la mani |
| Flor, poema | Quien los lleva | Bajan mucho la tensión |
| Rebuscar, empujar | Una persona adulta junto a un [contenedor o una valla de obra](../mundo/mobiliario.md), con la calle revuelta o mucho activismo | Da palos, botellas o un mechero. Con dos piezas en la calzada se hace una barricada |
| Barricada | Bloque tapado, tres personas y un contenedor | Frena a la policía e impide que los furgones corten la cola |
| Piedra, botella | Quien lleva algo que lanzar. Se [apunta](../interfaz/cosas-de-la-calle.md#lanzar-apuntando) y se ve dónde caerá | Rompe cristales o da en un escudo; sube la tensión |
| Fuego | Quien tiene mechero y mucho activismo, junto a [algo que arda](../mundo/mobiliario.md#quemar) | Se ve lejos, sube la tensión y cuesta apoyo del barrio |
| Romper o quemar un local | Sobre todo en los disturbios, junto a [un local](../mundo/locales.md) | Depende de [qué local sea](../mundo/locales.md) |
| Sacar de aquí | Cualquier persona adulta junto a alguien con miedo, en [El desalojo](../historia/misiones/el-desalojo.md) | Esa persona te sigue hasta la salida y vuelve a casa |
| Empujar el cordón | Seis activistas juntos | Lo rompe por la fuerza |

En las misiones donde no se maneja la cabecera, si nadie detiene el tráfico al cabo de un rato, lo hace la propia cabecera.

## Cómo se ejecutan

Todo lo que hace quien juega pasa por `ordenar`, en `ordenes.js`. Cada orden tiene un nombre y unos datos, así que se puede guardar y repetir. La orden `accion` puede llevar sobre qué se hace, con la clave que da `src/cosas.js`; sin ella se usa lo que haya más cerca. Lo que se consigue por primera vez queda apuntado en `DEEDS`, en `nucleo.js`.

## Relacionado

- [Cosas de la calle](../interfaz/cosas-de-la-calle.md): cómo se elige sobre qué se actúa.
- [Objetos](inventario/objetos.md)
- [Consignas y gritos](../manifestacion/consignas-y-gritos.md)
- [Fotografiar](fotografiar.md)

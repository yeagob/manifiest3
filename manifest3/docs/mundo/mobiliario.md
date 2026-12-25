---
titulo: Contenedores y vallas de obra
resumen: Lo que hay en la calle para rebuscar, empujar, quemar, pintar y levantar barricadas, y cuándo se puede.
estado: hecho
actualizado: 2026-12-25
codigo: [src/mobiliario.js, src/barricadas.js]
skills: [ampliar-acciones]
---
# Contenedores y vallas de obra

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Mundo](INDICE.md)

**Contenido**

- [Cuándo se puede](#cuándo-se-puede)
- [Rebuscar](#rebuscar)
- [Empujar](#empujar)
- [Quemar](#quemar)
- [Pintar y pegar carteles](#pintar-y-pegar-carteles)
- [La barricada](#la-barricada)
- [Cómo se maneja](#cómo-se-maneja)
- [Dónde están](#dónde-están)
- [Límites](#límites)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Junto a la acera hay contenedores en todas las misiones y, según la zona, vallas de obra, palés, papeleras y puestos del mercado. En contenedores y vallas se puede pintar y pegar carteles siempre. Lo demás, solo cuando la calle se revuelve: todos arden, de los contenedores se sacan cosas, y contenedores y vallas se empujan hasta la calzada para hacer una barricada.

![Un contenedor y una valla en la calzada frenan a cuatro agentes](../capturas/acciones/barricada.jpg)

## Cuándo se puede

Santiago pidió que se pudiera «en un momento dado». Suposición: ese momento es el mismo en el que ya se puede atacar un local, `puedeAtacar`, en `nucleo.js`. Hace falta que se cumpla todo esto:

- Quien se maneja es una persona adulta. A una criatura nunca se le ofrece.
- La misión no es una mani tranquila.
- Hay disturbios, o esa persona tiene mucho activismo.

Pintar y pegar carteles no tiene estas condiciones: basta con llevar el espray o los carteles.

## Rebuscar

«Rebuscar» sale junto a un contenedor que no esté vacío. Cada uno da las cosas de `DENTRO`, una por vez, y se acaba:

| Qué sale | Para qué sirve |
|---|---|
| Palo | Romper un escaparate. Aguanta pocos golpes |
| Botellas y latas | [Lanzarlas apuntando](../interfaz/cosas-de-la-calle.md#lanzar-apuntando), como las piedras, con menos tensión |
| Mechero | Quemar lo que arde |

Si lo que toca no cabe, sale otra cosa. Si no cabe nada, el botón lo dice. El palo no se usa contra nadie, por el [límite que tiene el juego](../policia/tactica.md#límites).

## Empujar

«Empujar» agarra la pieza y se camina con ella, más despacio con el contenedor que con la valla. «Soltar aquí» la deja. También se suelta al cambiar de persona, al caer o si detienen a quien empuja. La gente rodea lo que encuentra en la calzada.

## Quemar

Hace falta un mechero. Con líquido inflamable arde el doble de tiempo y sube más la tensión. Cuánto dura y cuánto cuesta cada cosa está en `ARDE`, en `src/mobiliario.js`:

| Qué | Cómo sale |
|---|---|
| Contenedor | Mucha tensión y repercusión. El barrio lo castiga |
| Puesto del mercado | Lo que más enfada al barrio |
| Valla de obra | Menos tensión que un contenedor |
| Palés | Lo que más dura, con poco coste |
| Papelera | Lo que menos dura y menos cuesta |

Los [locales](locales.md) también arden, con sus propias reglas.

## Pintar y pegar carteles

En un contenedor o una valla caben dos marcas, sean pintadas o carteles, y se mueven con la pieza al empujarla.

## La barricada

Dos piezas juntas en la calzada hacen una barricada, sean contenedores o vallas. Las que se añadan la hacen crecer.

- **Frena a la policía.** Ni los agentes que persiguen o cargan ni los furgones pasan. Apartan las piezas de una en una y cada una aguanta los segundos de `AGUANTE`.
- **Protege la cola.** Los furgones ya no la cortan.
- **Sube la tensión.**
- **Se puede quemar.** Arden los contenedores y las vallas. Mientras arde, nadie la aparta.

El bloque tapado conserva su forma de levantarla: tres personas y un contenedor, sin empujar.

## Cómo se maneja

Se pincha en la pieza y se elige qué hacer, desde cualquier distancia: el personaje va y lo hace. Está explicado en [Cosas de la calle](../interfaz/cosas-de-la-calle.md). Mientras se empuja, «Soltar aquí» está en la [barra](../interfaz/pantalla.md#pocos-botones). Si la gente tapa la pieza, las mismas acciones están al final de «Pedir».

En una mani tranquila, si no se puede hacer nada con una pieza, la etiqueta dice que se queda donde está.

## Dónde están

Cada misión los coloca en `objects`, en `levels.js`: `contenedor`, `obra`, `escombros`, `puesto`, `pales` y `papelera`. Los escombros van en una [zona en obras](calle-ancha.md#zonas-en-obras) y los contenedores, [separados y de cinco clases](calle-ancha.md#contenedores). En el [editor](../editor/diseno.md) cada una tiene su herramienta.

## Límites

Las macetas y la decoración de los grandes edificios, que se moverían entre varias personas, no están construidas. Santiago las dejó para una iteración posterior.

## Cómo se comprueba

Desde `manifest3`, `node --test tests/mobiliario.test.js` prueba las reglas. Tras `node build.mjs prueba.html`, `node qa/mobiliario.mjs <pc|vert|hor> <carpeta>` lo recorre todo en Chrome y guarda capturas.

## Relacionado

- [Maquetas de cartón](../arte/maquetas.md): cómo está hecho el contenedor.
- [Cosas de la calle](../interfaz/cosas-de-la-calle.md)
- [Acciones de calle](../acciones/acciones-de-calle.md)
- [Objetos](../acciones/inventario/objetos.md)
- [Táctica policial](../policia/tactica.md)
- [Locales](locales.md)

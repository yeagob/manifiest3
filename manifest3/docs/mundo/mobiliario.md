---
titulo: Contenedores y vallas de obra
resumen: Lo que hay en la calle para rebuscar, empujar, quemar y levantar barricadas, y cuándo se puede.
estado: hecho
actualizado: 2026-12-23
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
- [La barricada](#la-barricada)
- [Cómo se maneja](#cómo-se-maneja)
- [Dónde están](#dónde-están)
- [Límites](#límites)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

En la acera hay contenedores en todas las misiones y vallas de obra en algunas zonas. Se ven siempre, pero solo se pueden usar cuando la calle se revuelve: de los contenedores se sacan cosas, y los dos se empujan hasta la calzada para hacer una barricada.

![Un contenedor y una valla en la calzada frenan a cuatro agentes](../capturas/acciones/barricada.jpg)

## Cuándo se puede

Santiago pidió que se pudiera «en un momento dado». Suposición: ese momento es el mismo en el que ya se puede atacar un local, `puedeAtacar`, en `nucleo.js`. Hace falta que se cumpla todo esto:

- Quien se maneja es una persona adulta. A una criatura nunca se le ofrece.
- La misión no es una mani tranquila. En esas, contenedores y vallas son decorado.
- Hay disturbios, o esa persona tiene mucho activismo.

## Rebuscar

«Rebuscar» sale junto a un contenedor que no esté vacío. Cada uno da las cosas de `DENTRO`, una por vez, y se acaba:

| Qué sale | Para qué sirve |
|---|---|
| Palo | Romper un escaparate. Aguanta pocos golpes |
| Botellas y latas | Lanzarlas, como las piedras, con menos tensión |
| Mechero | Quemar un contenedor |

Si lo que toca no cabe, sale otra cosa. Si no cabe nada, el botón lo dice. El palo no se usa contra nadie, por el [límite que tiene el juego](../policia/tactica.md#límites).

## Empujar

«Empujar» agarra la pieza y se camina con ella, más despacio con el contenedor que con la valla. «Soltar aquí» la deja. También se suelta al cambiar de persona, al caer o si detienen a quien empuja. La gente rodea lo que encuentra en la calzada.

## La barricada

Dos piezas juntas en la calzada hacen una barricada, sean contenedores o vallas. Las que se añadan la hacen crecer.

- **Frena a la policía.** Ni los agentes que persiguen o cargan ni los furgones pasan. Apartan las piezas de una en una y cada una aguanta los segundos de `AGUANTE`.
- **Protege la cola.** Los furgones ya no la cortan.
- **Sube la tensión.**
- **Se puede quemar.** Arden los contenedores, no las vallas. Mientras arde, nadie la aparta.

El bloque tapado conserva su forma de levantarla: tres personas y un contenedor, sin empujar.

## Cómo se maneja

Se pincha en el contenedor o en la valla. De lejos sale «Interactuar», que acerca a quien se maneja; al lado, lo que se puede hacer: rebuscar, empujar, quemar o levantar la barricada. Mientras se empuja, «Soltar aquí» está en la [barra](../interfaz/pantalla.md#pocos-botones). Si la gente tapa la pieza, las mismas acciones están al final de «Pedir».

Si en ese momento no se puede hacer nada con ellos, son decorado y pinchar encima hace caminar.

## Dónde están

Cada misión los coloca en `objects`, en `levels.js`: `contenedor` y `obra`. En el [editor](../editor/diseno.md) son las herramientas «Contenedor» y «Valla».

## Límites

Las macetas y la decoración de los grandes edificios, que se moverían entre varias personas, no están construidas. Santiago las dejó para una iteración posterior.

## Cómo se comprueba

Desde `manifest3`, `node --test tests/mobiliario.test.js` prueba las reglas. Tras `node build.mjs prueba.html`, `node qa/mobiliario.mjs <pc|vert|hor> <carpeta>` lo recorre todo en Chrome y guarda capturas.

## Relacionado

- [Acciones de calle](../acciones/acciones-de-calle.md)
- [Objetos](../acciones/inventario/objetos.md)
- [Táctica policial](../policia/tactica.md)
- [Locales](locales.md)

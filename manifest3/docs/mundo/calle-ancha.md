---
titulo: Calle ancha
resumen: Acera ancha y aparcamiento detrás de la mani, con árboles, obras, contenedores variados y gente que pasea al perro.
estado: hecho
actualizado: 2026-12-25
codigo: [src/ornato.js, src/seccion.js, src/estorbos.js, src/marcas.js, qa/webgl/calle.mjs]
skills: [ampliar-calle, ampliar-maquetas]
---
# Calle ancha

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Mundo](INDICE.md)

**Contenido**

- [Cómo se reparte](#cómo-se-reparte)
- [Subir a la acera](#subir-a-la-acera)
- [Qué se coloca solo](#qué-se-coloca-solo)
- [Zonas en obras](#zonas-en-obras)
- [Contenedores](#contenedores)
- [Pasear al perro](#pasear-al-perro)
- [Límites](#límites)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

La calle tiene una acera ancha y una fila de aparcamiento detrás de la calzada, en todas las misiones, en las manis creadas y en la vista previa del editor. Santiago lo aprobó el 25 de diciembre de 2026. Todo lo que la llena va detrás: la parte de delante queda limpia.

![Una acera con seis árboles, farolas, un banco, un coche aparcado y un contenedor](../capturas/calle/arboles.jpg)

## Cómo se reparte

| Franja, de atrás adelante | Metros | Qué hay |
|---|---|---|
| Acera | 2 | El vecindario, quien pasea al perro, árboles, farolas, papeleras, bancos y bocas de incendios |
| Aparcamiento | 1,8 | Coches aparcados, contenedores, puestos, palés y zonas en obras |
| Calzada | 6 | La mani, la policía y el tráfico |

Las medidas están en `src/seccion.js`, y el resto del código las lee de ahí: `ACERA` para la gente, `APARCA` para los objetos y `JUNTO` para usar un muro o un local.

## Subir a la acera

- Para pintar un muro, pegar carteles en la fachada, entrar en un local o hablar con el vecindario hay que subir a la acera. Si se pincha en el muro o en el local, el personaje va solo.
- Los coches aparcados no se atraviesan: el personaje los rodea. La regla está en `src/estorbos.js`.

![Eli, en la acera, ante el mural que acaba de pintar](../capturas/calle/mural.jpg)

## Qué se coloca solo

`src/ornato.js` lo reparte con una semilla, así que cada calle sale siempre igual.

| Elemento | Cada cuánto | Dónde no sale |
|---|---|---|
| Árbol, con cuatro formas y varios verdes | 5 metros | Cruces, muros libres, obras, el ministerio, el solar y los edificios con nombre |
| Farola, a veces con papelera | 15 metros | Cruces, muros libres y obras |
| Boca de incendios | 40 metros | Cruces, muros libres y obras |
| Banco | Entre dos árboles, a veces | Los mismos sitios que los árboles |
| Coche aparcado | Seis de cada diez plazas, si caben | Además, la plaza, la avenida, el mercado y la imprenta |

## Zonas en obras

De las obras salen las piedras. Cada zona tiene dos vallas con los escombros en medio, que ya se podían usar, y se le añaden solos una zanja, dos conos, un aviso y un montón de arena.

![Una zona en obras con vallas, escombros, conos y arena](../capturas/calle/obras.jpg)

## Contenedores

Hay cinco: papel, resto, vidrio, envases y orgánica, cada uno con su color. En cada misión hay al menos 15 metros entre uno y otro, y ninguno queda en un cruce.

![Contenedor de resto, una zona en obras y un coche aparcado](../capturas/calle/contenedores.jpg)

## Pasear al perro

Algunas personas del vecindario pasean a un perro, de tres pelajes, con su correa. El perro anda a saltitos al lado de quien lo lleva. No se puede hacer nada con él.

![Una persona pasea a su perro ante el muro libre](../capturas/calle/perro.jpg)

## Límites

- La fila de árboles tapa algunos rótulos de tiendas sin nombre propio.
- El editor coloca contenedores y vallas donde se le pide, sin comprobar la distancia entre ellos.

## Relacionado

- [Capturas de la calle](../arte/galeria/calle.md)
- [Contenedores y vallas de obra](mobiliario.md)
- [Aceras](../arte/ciudad/aceras.md)
- [Maquetas de cartón](../arte/maquetas.md)

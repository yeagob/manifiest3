---
titulo: DNI
resumen: Quién lleva DNI, qué se lee al abrirlo, qué pasa cuando la policía identifica y por qué hay quien no lo lleva.
estado: hecho
actualizado: 2026-12-22
codigo: [src/documento.js, src/documento.css, src/ficha.js]
skills: []
---
# DNI

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Acciones](../INDICE.md) › [Inventario](INDICE.md)

**Contenido**

- [La entrada a la ficha](#la-entrada-a-la-ficha)
- [Quién lo lleva](#quién-lo-lleva)
- [Qué se lee](#qué-se-lee)
- [Qué pasa en una identificación](#qué-pasa-en-una-identificación)
- [Cómo se ve y se maneja](#cómo-se-ve-y-se-maneja)
- [Cómo se usa en el código](#cómo-se-usa-en-el-código)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El DNI es el documento de identidad de la ciudad de San Telmo. Es la entrada a la ficha de cada persona, tiene anverso y dorso, y cambia lo que ocurre cuando la policía retiene a alguien. Es personal: no se puede pasar a otra persona.

## La entrada a la ficha

Al pulsar sobre alguien, su etiqueta ofrece el botón «DNI», y desde el DNI se pasa a su ficha. Lo decide `entrada`, en `src/ficha.js`.

Quien no lleva DNI enseña la ficha directamente solo si es la persona que manejas, alguien de su pandilla, alguien con quien ya has hablado o alguien en quien ya has visto alguna pista. Si no, su etiqueta dice «No lleva el DNI. Habla y sabrás quién es».

## Quién lo lleva

- Lo lleva casi toda la gente adulta y joven. La proporción la aplica hoy `src/gente.js`; el equipo de cada tipo, con su campo `dni`, está en `DOTACION`, en `src/objetos.js`.
- En el bloque tapado lo lleva una minoría. Es una elección suya: sin documento, cuesta más saber quién es.
- Las criaturas no lo llevan.
- La persona infiltrada solo lo lleva cuando esa es una de sus pistas.
- Del reparto con nombre, lo llevan todas menos Sira, Dani e Ioana.

En el bloque tapado, no llevar DNI no hace sospechoso a nadie, porque es lo normal.

## Qué se lee

| Cara | Datos |
|---|---|
| Anverso | Foto, nombre, fecha de nacimiento, número y caducidad |
| Dorso | Domicilio, oficio, número y firma |

El nombre, la edad y el oficio salen de la ficha de la persona. El número, el domicilio y las fechas los calcula `dni`, en `src/objetos.js`, a partir de su identificador. Por eso son siempre los mismos en todas las partidas y no hay que guardarlos.

Hay una excepción: el DNI de la persona infiltrada puede llevar un nombre distinto del que ha dicho. Es una de sus pistas, y se comprueba abriéndolo.

Es un documento inventado. El rótulo está hecho con letras recortadas y el sello dice «Vive aquí». No imita ningún documento oficial.

## Qué pasa en una identificación

Cuando un agente retiene a alguien durante unos segundos, `src/policia.js` mira si lleva el DNI:

- **Si lo lleva**, no está fichado y la tensión no es alta, le identifican y le dejan seguir. Queda fichado, así que la próxima vez no le servirá.
- **Si no lo lleva**, ya está fichado o la tensión es alta, la retención continúa. Si nadie le rodea a tiempo, acaba en detención.

## Cómo se ve y se maneja

- Se gira tocando o pulsando cualquier parte del documento, o con su botón. Con teclado, con la barra espaciadora.
- Quien pide menos movimiento en su dispositivo ve el cambio de cara sin animación.
- Se adapta desde 320 píxeles de ancho. En móvil horizontal, el botón pasa al lado.
- La foto es el retrato de la persona, dibujado por `retrato`, en `src/figura.js`. Sin foto aparece una silueta.

## Cómo se usa en el código

| Función | Qué hace |
|---|---|
| `puedeAbrir(s, p)` | Dice si esa persona está en la partida y lleva el DNI |
| `documentoHtml(id, {foto, nombre})` | Devuelve el HTML del documento. `foto` es una imagen `data:` o `blob:`. `nombre` sustituye al de la ficha y lo da `nombreDni(s, p)`, de `src/infiltrado.js` |
| `datos(id)` | Devuelve los datos sin dibujar |

El giro funciona sin JavaScript. Quien lo enseñe solo tiene que colocar el HTML en su ventana e incluir `src/documento.css`.

## Relacionado

- [Inventario](INDICE.md)
- [Reparto](../../personas/reparto.md)
- [Policía](../../policia/INDICE.md)

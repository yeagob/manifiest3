---
titulo: El desalojo de la imprenta
resumen: Cómo se vacía y se precinta la imprenta en el último servicio, qué se puede hacer en la puerta y qué cuesta cada opción.
estado: hecho
actualizado: 2026-12-26
codigo: [src/precinto.js]
skills: [ampliar-policia]
---
# El desalojo de la imprenta

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Qué es](#qué-es)
- [En la puerta](#en-la-puerta)
- [Límites](#límites)
- [En el código](#en-el-código)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué es

Es «La llave», el último servicio de la [campaña de la policía](campana.md). De madrugada, sesenta personas guardan la puerta de la imprenta y hay que dejarla vacía y precintada antes de las ocho.

![Las cinco opciones ante la puerta](../capturas/policia/desalojo-puerta.jpg)

## En la puerta

El botón «La puerta» abre cinco opciones. Primero hay que leer la orden; hasta entonces no se puede hacer nada más.

| Opción | Qué pasa |
|---|---|
| Leer la orden | Ferrer la lee por el megáfono y dice por qué calles se puede salir |
| Dar tiempo | Se va quien quiere irse. Son más si el barrio confía y la calle está tranquila |
| Sacarlos en brazos | De uno en uno y sin golpes. Hace falta un equipo delante, tarda y cansa |
| Despejar la puerta | Los equipos empujan hacia las calles, como al [disolver](al-mando.md#durante-las-órdenes). Es rápido y cae gente |
| Pedir otro día | Se marchan sin precintar y Delegación se enfada |

Cuando casi no queda nadie, una cerrajera abre. Dentro hay seis personas alrededor de la rotativa, y se decide por radio cómo salen. Después se pone el precinto.

Delegación da un plazo y luego un último aviso. Si se agota, manda a otra persona.

![En vertical](../capturas/policia/desalojo-vertical.jpg)

![La última vuelta al cuartel](../capturas/policia/desalojo-vuelta.jpg)

## Límites

- Nadie rodea la puerta: siempre queda una calle libre.
- No se hiere ni se detiene a ninguna criatura, y nadie muere.
- Es la misma calle que «El desalojo», pero aquí no hay disturbios si no se empuja.
- Suposición: la gente que hay dentro, los plazos y las cinco opciones los ha propuesto Claude.

## En el código

`precinto.js` guarda el estado en `s.mando.precinto` y lo usa el nivel que tenga `precinto`, en `levels.js`. La orden es `puerta`.

## Cómo se comprueba

`tests/campana.test.js` lo juega en calma y aplazándolo, y comprueba que nada se puede hacer sin leer la orden.

## Relacionado

- [El desalojo](../historia/misiones/el-desalojo.md): la misma puerta, desde dentro.
- [La imprenta](../historia/la-imprenta.md)

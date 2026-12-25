---
titulo: Calle ancha
resumen: Propuesta de calle más ancha, con acera ancha, coches aparcados, árboles, farolas y bancos, siempre detrás de la mani.
estado: propuesta
actualizado: 2026-12-25
codigo: [src/ornato.js, src/seccion.js, qa/webgl/calle.mjs]
skills: [ampliar-maquetas]
---
# Calle ancha

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Mundo](INDICE.md)

**Contenido**

- [Cómo se reparte](#cómo-se-reparte)
- [Dónde no se pone nada](#dónde-no-se-pone-nada)
- [Qué falta si se aprueba](#qué-falta-si-se-aprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

La calle gana 3,6 metros por detrás para una acera ancha y una fila de aparcamiento. Es una propuesta pendiente de que Santiago la apruebe: está construida, pero ninguna misión la usa. Se enciende con `s.calle='ancha'`.

![La calle ancha, con un coche aparcado, un árbol, una farola y otro coche que espera en el cruce](../capturas/calle/ancha.jpg)

## Cómo se reparte

| Franja, de atrás adelante | Metros | Qué hay |
|---|---|---|
| Acera | 2 | Farolas, árboles con su alcorque, papeleras y bancos |
| Aparcamiento | 1,8 | Coches aparcados con huecos libres y parejas de contenedores |
| Calzada | 6, como ahora | La mani. Nada la tapa por delante |

En algunos cruces hay un coche parado que espera a que pase la mani.

## Dónde no se pone nada

- No hay coches aparcados en plazas, en la avenida, en el mercado, en los cruces ni ante un muro libre.
- No hay árboles ante los edificios con nombre.

`src/ornato.js` coloca todo con una semilla, así que cada calle sale siempre igual. Las medidas están en `src/seccion.js`. La gente del fondo se ve algo más grande que en la calle de siempre, y las fachadas, igual.

## Qué falta si se aprueba

- El vecindario, los puestos y los contenedores de cada misión siguen en su sitio de antes, que ahora es la calzada. Hay que pasarlos a la acera.
- Quien se maneja tiene que poder subir a la acera para pintar un muro o entrar en un local.
- Hay que revisar cada misión con la calle nueva.

## Relacionado

- [Capturas de la calle](../arte/galeria/calle.md)
- [Aceras](../arte/ciudad/aceras.md)
- [Maquetas de cartón](../arte/maquetas.md)

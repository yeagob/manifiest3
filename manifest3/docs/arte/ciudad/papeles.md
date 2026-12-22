---
titulo: Papeles de la ciudad
resumen: Los papeles dibujados que forman paredes, suelos y cielos, en qué se usa cada uno y por qué.
estado: hecho
actualizado: 2026-12-22
codigo: [src/papeles.js]
skills: [ampliar-edificios]
---
# Papeles de la ciudad

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Arte](../INDICE.md) › [Ciudad](INDICE.md)

**Contenido**

- [Paredes](#paredes)
- [Suelo y cielo](#suelo-y-cielo)
- [Carteles](#carteles)
- [Imágenes reales](#imágenes-reales)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Cada material de la ciudad es un papel distinto, para que parezca hecha a mano con lo que había en casa. Todos los papeles están dibujados por código: no hay ninguna foto ni cartel real. Multiplican el color de debajo, así que el mismo papel sirve para una casa roja y una azul.

## Paredes

| Papel | Qué imita | Dónde va | Por qué |
|---|---|---|---|
| `ladrillo` | Ladrillo impreso | Fachada vecinal, muros libres, chimeneas | Es la pared del barrio de toda la vida |
| `sillar` | Bloques de piedra | Fachada de piedra, bancos | Da peso y dinero antiguo |
| `azulejo` | Azulejo de portal | Fachada de ensanche, bajos | Es la casa con balcón y pretensiones |
| `empapelado` | Papel pintado de flores | Fachada estrecha, cortinas, interiores a la vista | La casa vieja enseña lo de dentro |
| `carton` | Cartón ondulado con sellos de mudanza | Bloque de pisos | Es el edificio barato, y del que echan a la gente |
| `folleto` | Folleto de pisos en venta | Oficinas, ventanas de cristal, vallas | La casa como anuncio |
| `barrio` | Periódico de San Telmo | Fachada de tinta | La noticia es la calle |
| `retales` | Trozos cosidos | Fachada de retales | Lo que se arregla con lo que hay |
| `revoco` | Pared desconchada | Medianeras | Lo que queda cuando derriban al vecino |
| `lija` | Papel de lija | Colmena, hollín, asfalto | Áspero, sin adornos |
| `tabla` | Tablón | Fachada de madera, puertas, persianas | Lo que se clava y se desclava |
| `chapa` | Chapa ondulada | Naves, cierres, contenedores | Lo que se cierra |
| `tipos` | Letras de imprenta | La imprenta | Es de lo que vive |
| `expediente` | Formulario sellado | Ministerio, Caja Comisión | La burocracia |
| `billete` | Papel moneda | Casa de la Vila, Banco Ladrillo | Quién manda en ella |
| `cuaderno` | Hoja cuadriculada | Instituto, librería | El colegio |
| `entradas` | Entradas de cine | Cine, Tu Llave Fuera | La sesión doble |

## Suelo y cielo

El suelo alterna dos papeles según el barrio, en `SUELOS`, de `src/calle.js`: kraft y periódico en el mercado, cuaderno en las escuelas, lija en la avenida, billetes en la plaza. La acera es siempre `panot`, la baldosa de ciudad. El cielo es periódico y papel de seda, y las casas lejanas son trozos de `mapa`.

## Carteles

`cartel` y `capas` pegan carteles inventados, unos encima de otros y rasgados. Están en muros, medianeras, portales y cierres.

## Imágenes reales

Suposición: Santiago quiere mezclar trozos de muros y carteles reales, y falta su permiso para descargar los que se han encontrado. Son fotos de Poly Haven, con licencia CC0, y carteles de Wikimedia Commons en dominio público. Cuando entre alguno, aquí se anotan su autor, su fuente y su licencia.

## Relacionado

- [Edificios](edificios.md)
- [Láminas de la ciudad](../galeria/ciudad.md)
- [Dirección de arte](../direccion-de-arte.md)

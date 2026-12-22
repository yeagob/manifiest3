---
titulo: Papeles de la ciudad
resumen: Los papeles dibujados que forman paredes, suelos y cielos, en qué se usa cada uno y por qué.
estado: hecho
actualizado: 2026-12-22
codigo: [src/papeles.js, src/recortes.js]
skills: [ampliar-edificios]
---
# Papeles de la ciudad

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Arte](../INDICE.md) › [Ciudad](INDICE.md)

**Contenido**

- [Paredes](#paredes)
- [Suelo y cielo](#suelo-y-cielo)
- [Carteles](#carteles)
- [Recortes de fotos](#recortes-de-fotos)
  - [Muros reales](#muros-reales)
  - [Carteles antiguos](#carteles-antiguos)
  - [Páginas de revista](#páginas-de-revista)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Cada material de la ciudad es un papel distinto, para que parezca hecha a mano con lo que había en casa. Los papeles se dibujan por código y encima se pegan recortes de fotos: muros reales, carteles antiguos y páginas de revista. Los papeles multiplican el color de debajo, así que el mismo papel sirve para una casa roja y una azul.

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

## Recortes de fotos

Son 31 imágenes y pesan 97 KB en total. Las reducidas están en `recortes/` y viajan dentro del juego en `src/recortes.js`, que genera `qa/recortes.py`: no se edita a mano. Los originales no se guardan en el proyecto. La calle espera a que estén abiertas antes de dibujar la primera casa, y si alguna no se abre se usa el papel dibujado.

### Muros reales

De [Poly Haven](https://polyhaven.com/textures), con licencia CC0. Se pegan como trozos rasgados con el color de la casa rebajado, para que el muro asome sin romper la paleta.

| Recorte | Original | Dónde sale |
|---|---|---|
| `ladrillo` | [broken_brick_wall](https://polyhaven.com/a/broken_brick_wall) | Muros vecinales, tinta, retales, medianera |
| `desconchado` | [worn_plaster_wall](https://polyhaven.com/a/worn_plaster_wall) | Vecinal, bloque, piedra, medianera |
| `grietas` | [peeling_painted_wall](https://polyhaven.com/a/peeling_painted_wall) | Ensanche, tinta, colmena |
| `enlucido` | [red_plaster_weathered](https://polyhaven.com/a/red_plaster_weathered) | Ensanche, estrecha, retales |
| `empapelado` | [decrepit_wallpaper](https://polyhaven.com/a/decrepit_wallpaper) | Estrecha, medianera |
| `hormigon` | [concrete_wall_008](https://polyhaven.com/a/concrete_wall_008) | Bloque, piedra, colmena |
| `tablones` | [distressed_painted_planks](https://polyhaven.com/a/distressed_painted_planks) | Madera, retales |
| `oxido` | [rusty_corrugated_iron](https://polyhaven.com/a/rusty_corrugated_iron) | Naves, retales, cierres de tienda |
| `persiana` | [rusted_shutter](https://polyhaven.com/a/rusted_shutter) | Naves, cierres de tienda |
| `asfalto` | [worn_asphalt](https://polyhaven.com/a/worn_asphalt) | Suelo de la avenida, de Solaria y de noche |

### Carteles antiguos

De Wikimedia Commons, donde constan en dominio público. Se mezclan con los inventados.

| Recorte | Cartel | Autor |
|---|---|---|
| `primavera` | [Fiestas de Primavera, Sevilla, 1890](https://commons.wikimedia.org/wiki/File:Fiestas_de_Primavera_de_1890.jpg) | José García y Ramos |
| `santander` | [Ferias y Fiestas, Santander, 1894](https://commons.wikimedia.org/wiki/File:Cartel_Ferias_y_Fiestas_Santander,_1894.jpg) | Mariano Pedrero |
| `colombinas` | [Fiestas Colombinas, Huelva, 1892](https://commons.wikimedia.org/wiki/File:Cartel_Colombinas_Huelva_0002.jpg) | No consta. Lo conserva el Archivo Municipal de Huelva |
| `jocs` | [Jocs Florals, Barcelona, 1908](https://commons.wikimedia.org/wiki/File:Ramon_Casas_Jocs_Florals_de_Barcelona_maig_1908_Festes_del_Cinquantenari_-_MNAC.jpg) | Ramon Casas |
| `sombras` | [Sombras, Quatre Gats](https://commons.wikimedia.org/wiki/File:Sombras,_cartell_realitzat_per_Ramon_Casas_i_Miquel_Utrillo..JPG) | Ramon Casas y Miquel Utrillo |

### Páginas de revista

Generadas con Gemini, modelo Nano Banana 3, sin marcas ni personas reales.

- **Revista**: `panes`, `radios`, `telas` y `botellas` llenan los escaparates. `salon`, `cocina` y `gato` se ven por algunas ventanas.
- **Anuncios**: `torre`, `llaves`, `ladrillero`, `coche`, `pera`, `megafono`, `baile`, `monedas` y `casita`. Van entre los carteles, en grande sobre las medianeras y en las vallas de las azoteas.

## Relacionado

- [Edificios](edificios.md)
- [Láminas de la ciudad](../galeria/ciudad.md)
- [Dirección de arte](../direccion-de-arte.md)

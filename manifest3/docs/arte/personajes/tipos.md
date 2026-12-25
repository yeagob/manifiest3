---
titulo: Tipos de personaje
resumen: Colores, recortes, formas y porqué de los quince tipos de personaje, y cómo se reconoce cada grupo.
estado: en-curso
actualizado: 2026-12-23
codigo: [src/vestuario.js, src/prendas.js, src/enseres.js, src/figura.js, src/gente.js]
skills: [tipos-de-personaje]
---
# Tipos de personaje

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Arte](../INDICE.md) › [Personajes](INDICE.md)

**Contenido**

- [Los quince tipos](#los-quince-tipos)
- [Maestras y maestros](#maestras-y-maestros)
- [Familias, juguetes y niños a hombros](#familias-juguetes-y-niños-a-hombros)
- [Dos capas de recorte](#dos-capas-de-recorte)
- [Cómo se reconoce un grupo](#cómo-se-reconoce-un-grupo)
- [Quien tiene nombre propio](#quien-tiene-nombre-propio)
- [Gigantes](#gigantes)
- [Vehículos](#vehículos)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Cada tipo se reconoce por tres cosas a la vez: su paleta, la publicación de la que está recortada su ropa y su silueta. Las quince láminas están hechas con el dibujo real del juego. Falta verlas dentro de una partida.

## Los quince tipos

| Tipo | Colores | Recorte | Forma | Por qué |
|---|---|---|---|---|
| [Cabecera](../../capturas/personajes/cabeza-7.jpg) | Rojo de portada, grises y crema | Titulares de portada | Hombros anchos y abrigos largos | Son la frase que mañana estará impresa |
| [Batucada](../../capturas/personajes/batucada-7.jpg) | Ocres y rojo, el grupo más luminoso | Pentagramas y discos | Banda cruzada y caderas anchas | Tienen que verse antes de oírse; la banda marca el golpe del tambor |
| [Familias](../../capturas/personajes/familias-8.jpg) | Verdes, amarillos y rosas suaves | Cuadernos infantiles: soles, estrellas y ceras | Bordes casi sin rasgar; las criaturas miden menos y tienen la cabeza mayor | Son lo que se protege |
| [Vecindario](../../capturas/personajes/vecindario-7.jpg) | La mezcla más amplia, en tonos de casa | Anuncios de «se vende» y «se alquila», tachados | Ropa de diario, delantales y batas | Visten los anuncios que las echan de su casa |
| [Gigantes y teatro](../../capturas/personajes/artistas-7.jpg) | Morado, naranja, turquesa y rojo | Rombos de arlequín y cartel de circo | Capas en triángulo, chisteras, cucuruchos y antifaz | Exageran para que el poder parezca de cartón |
| [Sindicato](../../capturas/personajes/sindicato-7.jpg) | Naranja de obra, azul de trabajo y gris | Planos, cotas y engranajes | Rectángulos, monos y bandas reflectantes | Ropa de turno, de quien sabe cómo se hacen las cosas |
| [Estudiantes](../../capturas/personajes/instituto-7.jpg) | Colores que chocan | Tebeo: trama gorda y onomatopeyas | Sudaderas, mochilas y mangas que sobran | Hacen más ruido de lo que ocupan |
| [Maestras y maestros](../../capturas/personajes/maestros-7.jpg) | Verde de camiseta y amarillo de educadora infantil | Cuaderno de cuadrícula, caligrafía y rojo de corregir | Camiseta ancha puesta encima de la ropa y bolsa de exámenes cruzada | Llevan meses saliendo haga el tiempo que haga, y después de la mani toca corregir |
| [Bloque tapado](../../capturas/personajes/tapados-3.jpg) | Casi negros | Fotocopia quemada y letras de anónimo | Un triángulo oscuro con una rendija para los ojos | Buscan que nadie los distinga, por eso no tienen cara propia |
| [Gente del directo](../../capturas/personajes/seguidores-7.jpg) | Azul, rosa y verde de aviso de móvil | Píxeles, corazones y globos | Ropa ligera y el móvil en alto | Vienen de una pantalla y aún la llevan puesta |
| [Cola y cuidados](../../capturas/personajes/cola-7.jpg) | Verdes y cremas claros con rojo | Plano del barrio con cruces | Petos claros | El peto con cruz tiene que encontrarse en medio segundo |
| [Prensa](../../capturas/personajes/prensa-7.jpg) | Ocre de gabardina y negro | Hoja de contactos fotográficos | Bolsillos y correa cruzada | Cada prenda es una tira de fotos sin publicar |
| [Gente de la acera](../../capturas/personajes/calle-7.jpg) | Los tonos más apagados | Bolsa y tiempo | Siluetas estrechas | Todavía están en la página de al lado |
| [Policía](../../capturas/personajes/policia-2.jpg) | El único azul oscuro | Impresos oficiales, casillas y sellos | Rectángulos sin rasgar, gorra y cara visible | El Estado se escribe en formularios |
| [Antidisturbios](../../capturas/personajes/antidisturbios.jpg) | Azul casi negro y placas grises | Los mismos impresos | Bloques anchos de placas, más altos que nadie y sin cara | Son personas encerradas en una máquina |

Los colores exactos, las prendas y la frecuencia de cada sombrero están en `TIPOS`, en `src/vestuario.js`.

## Maestras y maestros

Es el único grupo con uniforme elegido por su propia gente. El verde es el de las camisetas de sus marchas, y el amarillo, el de las [educadoras infantiles](https://www.infobae.com/espana/agencias/2026/12/13/la-marea-verde-vuelve-a-tomar-madrid-en-defensa-de-la-educacion-y-futuro-de-los-servicios/). La camiseta verde va encima del abrigo y por eso las mangas son de otro color. Sus pancartas son pizarras con marco de madera; los textos están en `PIZARRAS`, en `src/enseres.js`. Quiénes son y por qué tienen grupo propio está en [Maestras y maestros](../../manifestacion/maestros.md).

## Familias, juguetes y niños a hombros

Las familias se reconocen por lo que llevan. Es solo aspecto: no son objetos del inventario, no se pasan ni se pierden.

| Qué | Quién | Cuántas |
|---|---|---|
| Globo, con el brazo en alto | Criaturas | 66 % |
| Molinillo de papel en alto, que gira a golpes | Criaturas | 22 % |
| Osito de peluche, colgando de la mano | Criaturas | 12 % |
| Una criatura a hombros | Adultos de menos de 66 años | 22 % |

La criatura a hombros es parte del dibujo de quien la lleva: no cuenta como otra persona ni se puede hablar con ella. Siempre lleva su propio globo o su molinillo. Quien tiene nombre propio no lleva nada de esto, salvo las criaturas.

El globo es la señal que distingue a las criaturas, así que los adultos no llevan juguetes.

Las criaturas van en las filas más cercanas a la cámara, para que no las tapen los adultos. Detrás de ellas van quienes llevan a una a hombros y, al fondo, el resto. Lo hace `adelantar`, en `src/gente.js`, por tramos de tres columnas, y así cada pandilla sigue más o menos junta. Si tienen que apartarse a la acera, conservan ese orden.

![Un bloque de familias en la calle](../../capturas/personajes/familias-en-la-calle-6.jpg)

El juguete no se dibuja si la persona tiene otra cosa en la mano o hace algo que la necesita. Quien cae o está detenido no lleva a nadie encima. En el DNI y en la ficha tampoco salen.

![Juguetes y criaturas a hombros](../../capturas/personajes/criaturas-8.jpg)

## Dos capas de recorte

La primera es el estampado, que cubre la prenda entera y se tiñe con ella. La segunda es un recorte suelto pegado al pecho, con tres versiones por tipo. La policía, las capas, los delantales y los petos no llevan recorte suelto.

## Cómo se reconoce un grupo

Quienes vienen juntos comparten un color, en un brazalete o en un pañuelo. Los ocho colores están en `GRUPOS`, en `src/figura.js`. No lo llevan el bloque tapado, la policía ni la gente de la acera.

## Quien tiene nombre propio

Las personas del reparto conservan su prenda, su color, su piel y su pelo, y toman el estampado de su tipo. La capitana Ferrer lleva gorra, como los agentes de diario. Los antidisturbios llevan casco, y sin él se les ve la cara.

## Gigantes

Son tres: el alcalde de cartón, la tipógrafa y la vecina del cuarto. Quien los lleva va dentro y solo se le ven las piernas.

## Vehículos

Los recortes planos están en `src/vehiculos.js` y las versiones en 3D son [maquetas de cartón](../maquetas.md). Los policiales tienen cortes limpios; el camioncito del altavoz, la ambulancia, el taxi y el reparto, bordes rasgados. Cuáles hay y cuándo salen está en [Vehículos de la policía](../../policia/vehiculos.md).

## Relacionado

- [Cabezas](cabezas.md)
- [Piezas y atlas](piezas.md)
- [Galería](../galeria/personajes.md)

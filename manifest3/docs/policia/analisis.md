---
titulo: Análisis policial
resumen: Cómo analiza la policía la calle, qué órdenes puede dar, cuándo da cada una y por qué ninguna encierra a la mani.
estado: hecho
actualizado: 2026-12-24
codigo: [src/analisis.js]
skills: [ampliar-policia]
---
# Análisis policial

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Qué lee](#qué-lee)
- [Qué puede ordenar](#qué-puede-ordenar)
- [La regla de no encerrar](#la-regla-de-no-encerrar)
- [Cuándo decide cada cosa](#cuándo-decide-cada-cosa)
- [Para jugar como la policía](#para-jugar-como-la-policía)
- [Límites](#límites)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El análisis es la parte de la policía que mira y decide, separada de los agentes que obedecen. Lee la calle, propone órdenes, descarta las que encerrarían a la gente y elige una. Quien las cumple es `policia.js`, como cuenta [Táctica policial](tactica.md).

## Qué lee

`analizar` resume la situación: dónde están la cabeza y la cola, cuánta gente hay, cuánta tensión, si un cordón cierra la calle cerca de la cabeza, si ya ha habido una carga hace poco y por dónde puede salir la gente. Las salidas son la calle por delante, la calle por detrás y las calles laterales que atraviesa la mani, que son las del [mapa real](../mundo/niveles-desde-mapas.md) de la ruta.

## Qué puede ordenar

| Orden | Desde dónde | Qué hacen los agentes |
|---|---|---|
| `escoltar` | Detrás | Acompañan a la mani |
| `linea` | Detrás | Una fila de escudos sigue a la cola |
| `cargar` | Detrás o delante | La fila avanza y empuja |
| `disolver` | Los lados | Entran por una calle lateral, parten la mani y empujan hacia las dos puntas |

Una orden solo lleva texto y números: qué, por qué lado y, al disolver, en qué calle.

## La regla de no encerrar

`encierra` devuelve el motivo por el que una orden no se puede dar, o nada si vale. Hacia donde se empuja tiene que haber salida:

- Desde atrás no se forma línea ni se carga si un cordón corta la calle por delante.
- A los lados solo se entra para disolver, por una calle que exista, y si a la gente de delante le queda por dónde irse.
- Si se empuja hacia atrás, los agentes y los furgones de la cola retroceden y dejan libre la calzada.

`mandar` comprueba esta regla siempre, venga de donde venga la orden.

## Cuándo decide cada cosa

1. Con la tensión baja, escolta.
2. Al subir mucho, forma la línea detrás de la cola.
3. Al dispararse, carga desde atrás. Si hay un cordón cerrado cerca, carga desde delante y libera la parte de atrás.
4. Si se vuelve a disparar poco después de una carga, disuelve por los lados.

La carga final de «Diez mil» también es para disolver, porque quieren vaciar la plaza. En [El desalojo](../historia/misiones/el-desalojo.md) el mando no decide: vienen a por una puerta, siempre desde el mismo lado, y queda libre el de la salida.

## Para jugar como la policía

`opciones` da la lista completa de órdenes con el motivo de las que no se pueden dar, y `mandar` ejecuta una. Un modo en el que mande una persona puede usar esas dos funciones y no llamar a `decidir`. Ese modo no está construido.

## Límites

- Suposición: las marcas de tensión, cuánto dura el recuerdo de una carga y cuánta gente se va al disolver son una primera propuesta, pendiente de que juegue una persona.
- Una barricada de la mani no cuenta como calle cortada.

## Cómo se comprueba

`node --test tests/policia.test.js`, desde `manifest3`, mira que nadie vaya a los lados, que la primera carga venga de atrás, que al disolver queden salidas y que ninguna orden encierre a la mani.

## Relacionado

- [Táctica policial](tactica.md)
- [Quién empezó](../historia/quien-empezo.md)

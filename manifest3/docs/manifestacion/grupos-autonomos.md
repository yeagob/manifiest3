---
titulo: Grupos autónomos
resumen: Qué hacen por su cuenta los bloques y pandillas que nadie maneja, cuándo lo hacen y qué no pueden hacer.
estado: hecho
actualizado: 2026-12-22
codigo: [src/autonomia.js]
skills: [ampliar-autonomia]
---
# Grupos autónomos

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Manifestación](INDICE.md)

**Contenido**

- [Qué bloques son autónomos](#qué-bloques-son-autónomos)
- [Dos escalas](#dos-escalas)
- [La gente del bloque que llevas](#la-gente-del-bloque-que-llevas)
- [Qué provocan](#qué-provocan)
- [Límites](#límites)
- [Estado y coste](#estado-y-coste)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Es la IA blanda del juego, la de toda la gente que no es de tu grupo. La de tu grupo está en [Compañeros](../personas/companeros.md).

Los bloques que nadie lleva se manejan solos: cambian el ritmo, abren corros, cantan, se cansan o se sientan. Dentro de ellos, la gente que tienes cerca reparte, pega carteles, pinta, baila o se pasa cosas. Las reglas están en `src/autonomia.js` y `src/sim.js` las aplica en cada paso.

## Qué bloques son autónomos

`autonomo(s, idBloque)` lo decide así:

| Situación | Bloques que no se manejan solos |
|---|---|
| Una misión de un grupo | Los de su `foco`, en `src/levels.js` |
| La mani final, sin `foco` | El de la persona que se maneja |
| En compañía, con `s.asientos` | Los del `foco` de cada asiento |

El desbloqueo no vive aquí: un bloque deja de ser autónomo cuando una misión lo pone en su `foco`.

## Dos escalas

| Escala | Lista | Quién actúa |
|---|---|---|
| El bloque entero | `DE_BLOQUE` | Un bloque cargado, que no esté en un corro ni en una sentada |
| La pandilla cercana | `DE_PANDILLA` | Una persona que marcha en su sitio, cerca de donde se mira |

Cada comportamiento dice qué tipos de bloque lo tienen, cuándo se puede, cuánto pesa en el sorteo y cuánto hay que esperar para repetirlo. En los de bloque la espera es de cada bloque; en los de pandilla, de toda la mani.

En los de pandilla, el sorteo depende además del [carácter](../personas/companeros.md#carácter) de la persona: quien es más sociable charla más, y quien tiene más compromiso pega más carteles.

A la vez hay como mucho un comportamiento largo de bloque y los encargos de pandilla que diga `A_LA_VEZ`. Quien tiene que ir a la fachada camina hasta ella, actúa y vuelve a su sitio.

## La gente del bloque que llevas

Quien va en tu bloque sin ser de tu grupo también actúa, pero solo con los comportamientos marcados como `suave`: bailar, hacerse una foto y charlar. No gastan nada ni cambian el bloque. Esas fotos son un gesto: no se guardan ni se comparten.

## Qué provocan

- **Objetos de verdad.** Repartir, pegar y pintar gastan lo que la persona lleva. Al dar algo, quien lo recibe se queda con lo que quedaba, según las reglas de [Objetos](../acciones/inventario/objetos.md).
- **Marcas y corros de verdad.** Son los mismos que crea quien juega, y se ven igual.
- **Descanso.** Un bloque agotado afloja el paso unos segundos y recupera energía.
- **Sentadas.** Con mucha tensión, un solo bloque se sienta un momento. Se levanta al acabar o cuando la tensión baja.
- **Bailes.** Solo se baila con música cerca. Quien baila contagia a la gente cercana, como cualquier otra persona. No empieza a bailar pegado a quien se maneja.

## Límites

- Nunca actúan quien se maneja, sus compañeros, quien le sigue ni la persona infiltrada. Si tomas el control de alguien a mitad de un encargo, lo deja.
- Nada cuenta como hecho, así que no completa los objetivos de quien juega. El reparto autónomo acerca a la gente de la acera, pero no la suma.
- Los corros no se abren con la cabeza en marcha en la mani final, porque abrirían un hueco. En las misiones sí, porque la cabeza espera.
- Durante una carga no hay encargos de pandilla ni corros nuevos.
- Los bloques lejanos, que no están cargados, solo andan y cantan.
- La policía no reacciona a las pintadas autónomas.

## Estado y coste

El estado cabe en `s.autonomia`, se crea solo la primera vez y se guarda con la partida. El azar sale de `rnd(s)`, así que una partida se repite igual.

Solo se decide cada pocos segundos y sobre un bloque o una persona. Medido en Node: unas milésimas de milisegundo por paso como mucho, tanto con 6 bloques como con los 105 de la mani final. `tests/autonomia.test.js` comprueba estos límites.

## Relacionado

- [Simulación](../tecnica/simulacion.md)
- [Reparto de módulos](../tecnica/reparto-de-modulos.md)
- [Acuerdo entre partes](../multijugador/acuerdo-entre-partes.md): qué es un asiento.

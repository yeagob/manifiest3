---
titulo: Misiones por grupo
resumen: La progresión de cinco misiones, de 10 a 300 personas, qué presenta cada una y cuáles quedan para probar.
estado: en-curso
actualizado: 2026-12-23
codigo: [src/levels.js, src/misiones.js, src/etapas.js, src/guia.js]
skills: [ampliar-misiones]
---
# Misiones por grupo

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Historia](../INDICE.md) › [Misiones](INDICE.md)

**Contenido**

- [La progresión](#la-progresión)
- [Para probar](#para-probar)
- [Cómo se añade una](#cómo-se-añade-una)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Se empieza con diez personas y cada mani es algo mayor que la anterior. Cada una presenta un sistema. Un jugador automático las completa todas en las pruebas. Falta que las juegue una persona de principio a fin.

## La progresión

| Orden | Misión | Personas | Grupo | Qué presenta |
|---|---|---|---|---|
| 1 | Cuatro gatos | 10 | Los de siempre | Andar, hablar, llevar a la otra persona de tu grupo, «¡Vamos!», cantar y «¡Parad!» |
| 2 | La víspera | De 14 a 23, según la [asamblea](../asambleas.md) | Eli y su gente | Tu grupo, la gente de la acera, el miedo y una consigna para toda la mani |
| 3 | Papel y cola | 90 | La cuadrilla de Manuel | Objetos: usarlos y pasarlos |
| 4 | El compás | 180 | Batucada La Rotativa | Saltar desde el mapa, los bloques y cómo se contagia una consigna |
| 5 | La fila azul | 300 | Sindicato de Artes Gráficas | Policía, tensión y cordón |

Tu grupo empieza con 2 personas, Eli y Mónica, y gana una en cada mani, hasta 6. Lo fija `juntos`, en el bloque; `cuantos` lo completa con gente generada. A quién se puede llevar está en [Trato](../../personas/trato.md).

A «Cuatro gatos» salen diez personas. Por la acera pasea gente que va a lo suyo, y una o dos personas, con quien las acompañe, se unen si os oyen cantar. En las cuatro primeras nadie empieza a dudar por su cuenta y la policía no persigue a nadie. Es el campo `calma` del nivel. Cómo se enseña cada control está en [Aprender a jugar](../../interfaz/aprender-a-jugar.md).

Tras «Cuatro gatos» se cuenta lo que pasa hasta «La víspera», con su [asamblea](../asambleas.md).

Suposición: el tamaño, el orden y qué presenta cada una son una propuesta para probar los sistemas. Santiago quiere revisar toda la progresión más adelante.

## Para probar

Estas ya estaban construidas y todavía no tienen sitio en la progresión. Están abiertas en la lista de misiones.

| Misión | Grupo | Qué enseña |
|---|---|---|
| La lección de hoy | Maestras y maestros | Clases en la calle y gente que se suma |
| El alcalde de cartón | Gigantes y teatro | Corros y funciones |
| Que no se suelte nadie | Familias y cuidados | Miedo, ayuda y huecos en la mani |
| Lo que no se ve no ha pasado | Lidia, Vera y su gente | Fotos, directo y tráfico |
| Alguien pregunta demasiado | Bloque tapado | Barricada e infiltrado |
| Diez mil | Toda la mani | Todo a la vez, con rutas y carga final |

## Cómo se añade una

Los pasos están en la skill [ampliar-misiones](../../../../.claude/skills/ampliar-misiones/SKILL.md). Una misión se define en `LEVELS` y sus objetivos en `MISIONES`. `ORDEN` es la progresión y `APARTE`, las que están para probar.

## Relacionado

- [Simulación](../../tecnica/simulacion.md)
- [Capítulos](../capitulos.md)

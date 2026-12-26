---
titulo: Misiones por grupo
resumen: La progresión de cinco manis por la imprenta, de 10 a 100 personas, qué presenta cada una y cuáles quedan para probar.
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

Las cinco manis de la progresión son la misma lucha: que un banco no compre [la imprenta](../la-imprenta.md), el centro cultural del barrio. Se empieza con diez personas, cada mani es algo mayor que la anterior y en la quinta se consigue. Cada una presenta algo nuevo. Un jugador automático las completa todas en las pruebas. Falta que las juegue una persona de principio a fin.

## La progresión

| Orden | Misión | Personas | Grupo | Qué presenta |
|---|---|---|---|---|
| 1 | Cuatro gatos | 10 | Los de siempre | Andar, hablar, llevar a la otra persona de tu grupo, «¡Vamos!», cantar y «¡Parad!» |
| 2 | La víspera | De 14 a 23, según la [asamblea](../asambleas.md) | Eli y su gente | Repartir panfletos, convencer a la gente de la acera, el megáfono, el miedo y una consigna para toda la mani |
| 3 | Papel y cola | De 33 a 42, según la [asamblea](../asambleas.md#de-la-víspera-a-papel-y-cola) | La cuadrilla de Manuel | Carteles, pasar objetos, pintadas y pedir a tu grupo que venga contigo |
| 4 | El compás | 60 | Batucada La Rotativa | Saltar desde el mapa, los bloques, el ruido y cómo se contagia una consigna |
| 5 | La fila azul | 100 | Sindicato de Artes Gráficas | Camión, policía, tensión y cordón |

Las tres últimas ocurren el día en que vota el pleno: por la mañana, a mediodía y por la tarde. Por eso no hay asamblea entre ellas. Al terminar la quinta, La Voz del Barrio titula «La imprenta no se cierra». Es el cierre `conseguido`.

En la última están abiertos todos los controles y recursos principales. No aparecen todos los grupos ni todos los objetos: esos quedan en las misiones para probar.

Tu grupo empieza con 2 personas, Eli y Mónica, y gana una en cada mani, hasta 6. Lo fija `juntos`, en el bloque; `cuantos` lo completa con gente generada. A quién se puede llevar está en [Trato](../../personas/trato.md).

A «Cuatro gatos» salen diez personas. Por la acera pasea gente que va a lo suyo, y una o dos personas, con quien las acompañe, se unen si os oyen cantar. En las cuatro primeras nadie empieza a dudar por su cuenta y la policía no persigue a nadie. Es el campo `calma` del nivel. Cómo se enseña cada control está en [Aprender a jugar](../../interfaz/aprender-a-jugar.md).

Tras «Cuatro gatos» y tras «La víspera» se cuenta lo que pasa hasta la mani siguiente, con su [asamblea](../asambleas.md).

Suposición: las cifras, el reparto de lo que presenta cada una y que las tres últimas ocurran el mismo día los ha propuesto quien lo ha escrito. Santiago pidió que la segunda fuera solo un poco más grande, que todas siguieran con la imprenta y que al final se consiguiera.

## Para probar

Estas están construidas y todavía no tienen sitio en la progresión. Están abiertas en la lista de misiones.

| Misión | Grupo | Qué enseña |
|---|---|---|
| La lección de hoy | Maestras y maestros | Clases en la calle y gente que se suma |
| El alcalde de cartón | Gigantes y teatro | Corros y funciones |
| Que no se suelte nadie | Familias y cuidados | Miedo, ayuda y huecos en la mani |
| Lo que no se ve no ha pasado | Lidia, Vera y su gente | Fotos, directo y tráfico |
| Alguien pregunta demasiado | Bloque tapado | Barricada e infiltrado |
| [El desalojo](el-desalojo.md) | Quienes guardan la puerta | Disturbios: cuatro cargas ante la imprenta |
| Diez mil | Toda la mani | Todo a la vez, con rutas y carga final |

Aparte, en «Desde el otro lado», está la [campaña de la policía](../../policia/campana.md), con seis servicios que son la otra cara de estas misiones. También «Diez mil en Barcelona» y «Diez mil en Madrid», con [escuadrones](../../policia/escuadrones.md).

## Cómo se añade una

Los pasos están en la skill [ampliar-misiones](../../../../.claude/skills/ampliar-misiones/SKILL.md). Una misión se define en `LEVELS` y sus objetivos en `MISIONES`. `ORDEN` es la progresión y `APARTE`, las que están para probar.

## Relacionado

- [Simulación](../../tecnica/simulacion.md)
- [Capítulos](../capitulos.md)

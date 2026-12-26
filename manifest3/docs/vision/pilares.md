---
titulo: Pilares
resumen: Qué es Manifiest, qué quiere hacer sentir y los principios que ordenan su diseño.
estado: hecho
actualizado: 2026-12-24
codigo: []
skills: []
---
# Pilares

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Visión](INDICE.md)

**Contenido**

- [Qué quiere hacer sentir](#qué-quiere-hacer-sentir)
- [Misión social y educativa](#misión-social-y-educativa)
- [Paridad](#paridad)
- [Cómo se maneja](#cómo-se-maneja)
- [Cómo crece](#cómo-crece)
- [Jugar con más gente](#jugar-con-más-gente)
- [Dónde se juega](#dónde-se-juega)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Manifiest recrea el primer videojuego que hizo Santiago, hace unos quince años. Se vive una manifestación desde dentro, a pie de calle, en vista lateral y con estética de collage de prensa.

## Qué quiere hacer sentir

- **Que estás en una manifestación de verdad.** Mucha gente, mucha policía y una mani que se puede recorrer hacia atrás sin que se acabe.
- **Que cada cual es alguien.** Las personas del reparto tienen vida, miedo concreto, motivo e historia.
- **Que se va con gente.** Lo raro es marchar en soledad. Una persona mueve a su grupo, y a veces, gritando, a toda la mani.
- **Que cada zona es distinta.** La cabeza, el cuerpo y la cola suenan, se mueven y se manejan de otra manera.
- **Que bailar también es luchar.** Quien se atreve a bailar sube su energía.

## Misión social y educativa

El proyecto es de código abierto y busca que la manifestación sea una herramienta de aprendizaje y mejora social: aprender a participar, escuchar, cuidar y organizarse para enfrentarse a las injusticias. La ficción deja experimentar consecuencias y perspectivas distintas, sin sustituir la formación cívica. Se representa la humanidad y la capacidad de decisión de todas las personas, también en el lado de la policía.

Las nuevas personas se definen con la guía obligatoria de [Herbert Marcuse](../personas/herbert-marcuse.md), para mostrar mediante sus historias tanto las presiones que limitan nuestra libertad como las posibilidades de cambiar, sin convertir a nadie en portavoz de una doctrina.

## Paridad

Es un principio esencial: al menos la mitad de la gente que se ve, que habla y que decide son mujeres. Se cumple en tres sitios:

- **En quién está.** En «Cuatro gatos» son cinco de diez, y en «La víspera», seis de once personas. Lo comprueba `tests/paridad.test.js`.
- **En quién habla.** En las asambleas, las mujeres dicen al menos la mitad de los turnos y proponen, no solo acompañan. Cada una habla desde su oficio y su vida.
- **En cómo se ven.** Se reconocen a primera vista, y hay también gente de aspecto andrógino. Las reglas están en [Cabezas](../arte/personajes/cabezas.md#caras-femeninas-y-andróginas).

## Cómo se maneja

Se lleva a una sola persona, con sus habilidades, sus rasgos y sus acciones propias. No hay selección de grupos. Lo que mueve a un grupo o a toda la mani es una acción de esa persona.

## Cómo crece

El juego aspira a ser grande, completo y con capas. Cada misión se centra en un grupo distinto, en pequeño, y con ella se desbloquean zonas, bloques y acciones. Solo al final se maneja una mani gigante, tipo 15M. Las reglas propuestas para los capítulos están en el [plan de evolución](../Plan-de-evolucion.md).

## Jugar con más gente

Ya existe el [multijugador asíncrono](../multijugador/diseno.md), con perfiles, invitaciones por código y huellas de las jornadas de otros grupos. La siguiente etapa es una manifestación compartida con estado persistente y órdenes en directo, sin exigir interacción entre avatares. Queda por implementar: [issue #36](https://github.com/yeagob/manifiest3/issues/36).

## Dónde se juega

En el navegador, con WebGL, y tiene que funcionar por completo en móvil.

## Relacionado

- [Decisiones](decisiones.md): cuándo se eligió cada cosa.
- [Glosario](glosario.md): el vocabulario del juego.

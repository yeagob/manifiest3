---
titulo: Diseño del multijugador
resumen: Cómo se comparte una mani sin coincidir: convocar, elegir grupo, jugar cuando se puede y cerrar la jornada.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/huellas.js, src/manis.js, src/sala.js, src/sala.css]
skills: [ampliar-multijugador]
---
# Diseño del multijugador

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Multijugador](INDICE.md)

**Contenido**

- [Cómo se comparte una mani](#cómo-se-comparte-una-mani)
- [Lo que distingue a cada equipo](#lo-que-distingue-a-cada-equipo)
- [Las huellas](#las-huellas)
- [Campañas](#campañas)
- [Si alguien no juega](#si-alguien-no-juega)
- [Límites](#límites)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Hasta ocho personas comparten una mani sin tener que coincidir. Cada una lleva un grupo distinto, lo juega cuando puede y deja huella: lo que hizo se ve en la calle cuando juegan las demás.

Que sea asíncrono y con base de datos lo decidió [Santiago](../vision/decisiones.md). La forma concreta de esta página es una propuesta para cumplirlo.

## Cómo se comparte una mani

1. **Convocar.** Alguien elige una mani del juego o del [editor](../editor/INDICE.md), decide el plazo y recibe un código para compartir.
2. **Elegir grupo.** Cada cual entra con el código y se queda con un equipo libre. Nadie más puede llevarlo.
3. **Jugar.** Se juega en cualquier momento dentro del plazo, como en solitario, y con pausa. Los demás grupos se manejan solos.
4. **Dejar huella.** Al terminar se entrega el resultado, una sola vez.
5. **Cerrar la jornada.** Ocurre cuando han jugado todos los equipos, cuando vence el plazo o cuando lo decide quien convocó. Sale una portada común con lo que hizo cada grupo.

## Lo que distingue a cada equipo

Un equipo tiene sus bloques, su gente, su inventario y sus objetivos. La batucada mueve la energía; el bloque tapado protege la cola pero sube la tensión; el sindicato tiene el micro que oye toda la mani. Lo define cada mani, con el formato del editor.

## Las huellas

Quien juega después encuentra:

| Huella | Qué cambia |
|---|---|
| Carteles, pintadas y tizas | Siguen en su sitio |
| Murales | El muro está pintado y ya no se puede usar |
| Fuego y barricadas | El contenedor está quemado o cruzado |
| Locales | Siguen pintados, rotos o quemados |
| Ruta | El primer equipo que elige en un cruce decide por todos |
| Gente sumada | La mani empieza más grande |
| Ambiente, conciencia, repercusión y tensión | Empiezan donde los dejaron los demás, en parte |

Así el orden importa: si juegan antes las familias, el día empieza tranquilo; si antes pasó el bloque tapado, la policía ya está nerviosa.

Suposición: si dos personas juegan a la vez, cada una ve solo lo entregado antes de empezar. En un cruce vale lo del primero que entregó.

Las huellas nunca dejan a nadie sin poder cumplir sus objetivos: si tu grupo tiene que pintar un muro o cruzar un contenedor, encontrarás uno libre, y si tiene que hacer pitar a los coches, el cruce sigue sin decidir.

## Campañas

Una campaña es una serie de jornadas. Al cerrar una se abre la siguiente, se vuelve a elegir grupo y se arrastra lo conseguido entre todos.

## Si alguien no juega

Su grupo cuenta como un grupo que fue por su cuenta: ni suma ni resta. Antes de jugar se puede soltar el equipo para que lo coja otra persona. Si vence el plazo y no ha jugado nadie, la convocatoria caduca.

## Límites

- No hay enfrentamiento entre jugadores. A la policía solo se la maneja a solas, en [El turno de Ferrer](../policia/al-mando.md).
- No se ve moverse a los demás mientras juegan.
- Hace falta conexión al empezar y al entregar. Si falla al entregar, el resultado espera en el dispositivo y se reintenta.

## Relacionado

- [Perfil y vida social](perfil-y-vida-social.md)
- [Acuerdo entre partes](acuerdo-entre-partes.md)
- [Plan del multijugador](plan.md)
- [API del multijugador](../tecnica/api-del-multijugador.md)

---
titulo: Plan del multijugador
resumen: Fases de construcción, qué se comprueba en cada una y qué decisiones faltan.
estado: en-curso
actualizado: 2026-12-22
codigo: []
skills: [ampliar-multijugador]
---
# Plan del multijugador

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Multijugador](INDICE.md)

**Contenido**

- [Fases](#fases)
- [Después](#después)
- [Decisiones que faltan](#decisiones-que-faltan)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El multijugador se construye en cuatro fases. Las tres primeras se prueban en el ordenador de Santiago, sin crear cuentas ni publicar nada.

Las fases 1, 2 y 3 están hechas. En `Jugar.html`, con `node servidor/local.mjs`, tres navegadores han compartido una mani entera y se han jugado las dos jornadas de una campaña. Las partidas las jugó un jugador automático; falta probarlo con personas y en un móvil de verdad. La 4 no ha empezado.

## Fases

| Fase | Qué se construye | Se da por buena cuando |
|---|---|---|
| 1. Base | Perfil, base de datos, API y huellas | Varias personas automáticas completan una mani y una campaña |
| 2. Pantallas | Perfil, convocar, elegir grupo, tablón y portada común | Dos navegadores, uno con tamaño de móvil, comparten una mani de principio a fin |
| 3. Unión | Entrada desde el menú, publicar desde el editor y jugar de verdad con huellas | Se juega en `Jugar.html` y lo que deja una persona lo ve la siguiente |
| 4. Internet | Cuenta de Vercel y de la base de datos, y publicación | Dos personas en casas distintas comparten una mani |

La fase 4 está hecha desde el 23 de diciembre de 2026, con el juego en Vercel y la base de datos en Turso. Los pasos están en [Publicar en internet](../tecnica/publicar-en-internet.md).

## Después

Sin fecha y pendiente de que Santiago lo quiera: foto real en la portada común, pasar objetos de un grupo a otro, repetir los gritos de los demás en el momento en que los dieron, llevar el perfil a otro dispositivo, avisos y colectivos.

## Decisiones que faltan

- Si hace falta un botón para salir de una convocatoria. El servidor lo admite, pero la pantalla no lo ofrece.
- Si se podrá escribir texto libre y quién lo modera.

## Relacionado

- [Diseño del multijugador](diseno.md)
- [API del multijugador](../tecnica/api-del-multijugador.md)

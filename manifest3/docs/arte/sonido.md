---
titulo: Sonido
resumen: Cómo se generan la música, los cánticos y los efectos, y qué los dispara.
estado: en-curso
actualizado: 2026-12-22
codigo: [src/sound.js]
skills: []
---
# Sonido

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Arte](INDICE.md)

**Contenido**

- [Cómo funciona](#cómo-funciona)
- [Qué se oye según la partida](#qué-se-oye-según-la-partida)
- [Estado](#estado)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Todo el sonido se genera con Web Audio en `src/sound.js`. No hay archivos de audio.

## Cómo funciona

`makeSound` devuelve cuatro funciones:

| Función | Qué hace |
|---|---|
| `unlock` | Enciende el audio. Los navegadores exigen que ocurra tras un gesto de quien juega |
| `set` | Ajusta por separado el volumen de música y cánticos, y el de efectos |
| `cue` | Lanza un efecto suelto: papel, alguien se une, objetivo, algo malo, escudos o conversación |
| `play` | Mantiene el ritmo de fondo según lo que pasa en la calle |

## Qué se oye según la partida

- **Batucada**, con cuatro ritmos: samba de calle, marcha lenta, redoble y a contratiempo. Cambian con la acción «Cambiar el ritmo».
- **Cacerolas, pitidos y bocina**, cuando la gente hace ruido, un coche pita o alguien toca la bocina.
- **Música**, cuando alguien del grupo la tiene puesta.
- **Cánticos**, cuando corean más de dos personas; suenan más voces cuanta más gente corea.
- **Escudos y sirena**, durante una carga.

## Estado

El código se ejecuta sin errores en el navegador. Nadie ha escuchado todavía los sonidos nuevos, así que el volumen y el timbre están por ajustar.

## Relacionado

- [Simulación](../tecnica/simulacion.md)

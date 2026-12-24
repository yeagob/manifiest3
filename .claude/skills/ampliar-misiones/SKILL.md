---
name: ampliar-misiones
description: Añadir, cambiar o reordenar misiones de Manifiest y sus objetivos. Úsala siempre que se hable de un nivel, una misión, un capítulo jugable o un objetivo nuevo.
---

# Ampliar misiones

Todas las órdenes se ejecutan desde `D:\Projects\Manifiest 2\manifest3`. El código no lleva comentarios.

Cada misión es de un solo grupo, pequeña y con una idea. Solo la última junta a toda la mani.

**Paridad.** Es un principio esencial del juego: al menos la mitad de las personas con nombre son mujeres, y también lo es quien manda, propone y habla. Se explica en `docs/vision/pilares.md`.

## Pasos

1. **Nivel.** Añádelo a `LEVELS` con `M(...)`, en `src/levels.js`: grupo, `foco` con los bloques de la misión, `juntos` con quien viene con la persona inicial (solo se maneja a ese grupo), persona inicial, ambiente y bloques. Si va en la progresión, colócalo en `ORDEN`, con más personas que la anterior; si no, en `APARTE`.
2. **Ruta.** Pon el nombre del lugar en la tabla de `src/rutas.js`.
3. **Objetivos.** Añádelos a `MISIONES`, en `src/misiones.js`. `H(hecho,veces,texto,ayuda)` pide repetir un hecho; `S(...)` admite una condición propia. Entre cuatro y cinco.
4. **Guía.** Si va en la progresión, escribe en `src/guia.js` la frase de cada objetivo en `GUIAS` y, si presenta una pieza de la pantalla, apúntala en `ABRE`. Con `calma:true` nadie duda por su cuenta y la policía no persigue.
5. **Que no se bloquee.** Si un objetivo depende de un objeto o de un papel, decláralo en `NEED`: si se pierde, otra persona toma el relevo.
6. **Portada.** Escribe la frase del día siguiente en `MISION`, en `src/portada.js`.
7. **Asamblea.** Si va en la progresión, decide si antes se cuenta lo que ha pasado desde la mani anterior, con la skill `ampliar-asambleas`. Si cambias el orden, revisa que las que ya hay sigan teniendo sentido.
8. **Prueba.** Enseña a `tests/bot.js` a cumplir los objetivos nuevos. `tests/ruta.test.js` juega todas las misiones.
9. **Documento.** Actualiza la tabla de `docs/historia/misiones/misiones-por-grupo.md`.

## Comprobar

1. `npm test`.
2. `node build.mjs`, que falla si se importa un nombre que no se exporta. Cada `export const` declara un solo nombre.
3. Abre `Jugar.html` y pruébalo con ratón y con pantalla de móvil. Con `Jugar.html#qa` hay un objeto `qa` para ir directo a una misión: `qa.mision('papel')`.
4. Documenta con la skill `documentacion`.

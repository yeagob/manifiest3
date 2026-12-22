---
name: ampliar-locales
description: Añadir o cambiar los locales de la calle de Manifiest (bancos, multinacionales, inmobiliarias, comercios), sus marcas inventadas, lo que se les puede hacer o lo que cuesta. Úsala al tocar src/locales.js o al hablar de una marca, un escaparate o un objetivo nuevo.
---

# Ampliar locales

Todas las órdenes se ejecutan desde `D:\Projects\Manifiest 2\manifest3`. El código no lleva comentarios.

## Una marca

1. Añádela a su clase en `MARCAS`, en `src/locales.js`, con `id` y `name`. Todas son parodias con nombre propio: nunca una marca real.
2. Dale rótulo y aspecto con la skill `ampliar-edificios`. Sin dibujo sale una tienda genérica. Tiene que reconocerse intacta, pintada, rota, ardiendo y quemada.

## Una clase

1. Añádela a `MARCAS`, a `CLASES` y a `MEZCLA`. En `CLASES` se dice cuánto cambia al pintar, romper o quemar.
2. Lo que se le hace a una clase tiene que costar algo distinto que a las demás. Si no, no es una decisión.

## Colocarlos

Se reparten solos por la ruta y evitan los muros y los edificios fijos. Un edificio fijo nuevo se añade a `FIJOS`. Para colocarlos a mano, el nivel lleva `locales` con `x`, `w`, `tipo` y `marca`.

## Lo que no se cambia

- Solo los ataca la persona que se maneja. Los bloques y los compañeros nunca lo hacen por su cuenta.
- Las criaturas no pueden.

## Comprobar

1. `npm test`.
2. `npm run entregar`, que prueba el juego en Chrome antes de sustituir `Jugar.html`.
3. Actualiza `docs/mundo/locales.md` con la skill `documentacion`.

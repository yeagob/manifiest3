---
name: animar
description: Regla de movimiento de Manifiest (recortes que van a saltitos, bruscos y sin interpolar) y cómo animar algo nuevo con ella. Úsala SIEMPRE que algo dibujado se mueva o cambie de postura, al crear una acción, una pose, un gesto, un objeto de mano, un vehículo o un efecto, y al tocar src/saltitos.js, src/figura.js o src/vehiculos.js.
---

# Animar en Manifiest

La regla y su porqué: `manifest3/docs/arte/movimiento.md`.

## Regla

- Nada se desliza ni se funde. Una postura sustituye a otra de golpe.
- Bastan dos o tres posturas por gesto. Si parece que hacen falta más, exagera las que hay.
- Quien se desplaza da saltitos de un sitio al siguiente. Entre salto y salto está quieto.
- Cada persona tiene su cadencia. Dos vecinos nunca van a la vez, salvo que la acción lo pida.
- La simulación sigue siendo continua. Los saltos son solo del dibujo: no cambies `p.x`, `p.y` ni `p.v` para animar.
- Los avisos, los mandos y la cámara no siguen esta regla.

## Añadir una pose

1. Añade el caso a `postura`, en `src/figura.js`, con el reloj `q` que recibe. Ese reloj ya llega a golpes y con la cadencia de la persona.
2. Pon en `RITMO`, de `src/saltitos.js`, cuántas veces por segundo cambia. Entre 1 y 2 es tranquilo; entre 4 y 6, enérgico. Si falta, cambia dos veces por segundo.
3. Si además bota en el sitio, añádela a `BOTAN`.
4. Evita `Math.sin` con variaciones pequeñas: entre dos golpes la diferencia tiene que verse.

## Animar otra cosa

- Algo que rueda o se empuja: `rueda(objeto, t)` da su sitio a saltos.
- Algo que ondea, arde o parpadea: `golpe(t, veces)` redondea el tiempo.
- Nunca uses el tiempo sin redondear en una figura o un objeto de la calle.

## Comprobar

Desde `manifest3`, ejecuta `node qa/webgl/movimiento.mjs <carpeta>`. Saca 72 fotogramas, a 24 por segundo, de gente que anda, corre y canta. Compara varios seguidos: la mayoría de la gente tiene que estar igual y unos pocos, en otro sitio. Con `v.calma` nadie bota ni se balancea.

Para ver de cerca un gesto de la cara, usa `node qa/webgl/parpadeo.mjs <carpeta>`: 120 fotogramas de dieciséis personas quietas, a triple resolución.

Después documenta el cambio con la skill `documentacion`.

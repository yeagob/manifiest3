---
titulo: Partículas y luces
resumen: Cómo se dibujan el gas, los disparos, los impactos, los trozos y las luces de policía, y cómo se lanza un efecto.
estado: hecho
actualizado: 2026-12-25
codigo: [src/particulas.js]
skills: [animar]
---
# Partículas y luces

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Arte](INDICE.md)

**Contenido**

- [Qué resuelve](#qué-resuelve)
- [Cómo funciona](#cómo-funciona)
- [Añadir un efecto](#añadir-un-efecto)
- [Límites medidos](#límites-medidos)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

## Qué resuelve

El gas, los disparos, los golpes y las luces de policía se hacen con recortes de papel que cambian a golpes, como el resto del juego. Todo está en `src/particulas.js`.

![Fogonazo, impacto, chispas, gas, trozos y polvo](../capturas/policia/particulas.jpg)

## Cómo funciona

Ninguna partícula se guarda. Su sitio, su tamaño y su color se calculan con el tiempo que ha pasado y una semilla. Por eso se ven igual en la calle, en la vista de 360 grados, con el tiempo parado y en una foto, y no afectan a las reglas.

| Qué | De dónde sale |
|---|---|
| Efecto suelto | `efecto(s, k, x, y, {dir, h})`. `k` es `fogonazo`, `impacto`, `chispas`, `polvo`, `trozos` o `humo`; `h` es la altura en metros |
| Nube de gas | Cada elemento de `s.gases`: `x`, `y`, `r` y `fuerza`, de 1 a 0. Se pinta en tres capas, y la gente queda entre ellas |
| Proyectil | Cada elemento de `s.disparos`: `k`, que es `pelota` o `bote`, `x`, `y`, `x0`, `y0`, `tx`, `ty` y `t`, de 0 a 1 |
| Luces | Las de cada vehículo. Cuándo se encienden está en [Vehículos de la policía](../policia/vehiculos.md) |

Los efectos sueltos se borran solos al acabar. Hay como mucho 60 a la vez.

Los destellos y las luces suman su color al de lo que tienen debajo. Lo hace el último dato de `G.pieza`, en `src/gl.js`.

![Las luces y el gas en primera persona](../capturas/policia/luces-360.jpg)

## Añadir un efecto

1. Pon su duración en `EFECTOS` y su dibujo en `pintarEfecto`.
2. Si necesita un recorte nuevo, añádelo en blanco a la hoja de `src/marcas.js`.
3. Redondea el tiempo con `golpe`, como dice la skill `animar`.

## Límites medidos

Una nube son 24 recortes. Con tres furgones encendidos y 141 personas en pantalla, el dibujo tarda 5 ms por fotograma en un servidor sin tarjeta gráfica. No está medido en un móvil real.

## Cómo se comprueba

`node --test tests/particulas.test.js` prueba las reglas y `node qa/webgl/luces.mjs <carpeta>` saca las capturas.

## Relacionado

- [Movimiento a saltitos](movimiento.md)
- [Dibujo en WebGL](../tecnica/dibujo-webgl.md)

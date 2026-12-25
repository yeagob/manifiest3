---
name: ampliar-maquetas
description: Cómo añadir o cambiar una maqueta de cartón en 3D de Manifiest (un vehículo, un contenedor u otro objeto con volumen). Úsala al tocar src/maquetas.js o src/volumen.js, al crear un vehículo nuevo y cuando algo plano deba verse con volumen desde el dron o en primera persona.
---

# Ampliar las maquetas de cartón

Lee antes `manifest3/docs/arte/maquetas.md`, que explica cada campo.

## Añadir un vehículo

1. Añade su entrada a `MAQUETAS`, en `src/maquetas.js`, con el mismo nombre que en `VEHICULOS`. Desde ese momento sale en 3D en todas las vistas.
2. Móntalo con pocas piezas convexas: `caja` para una caja recta, `ruedas` para los pares de ruedas y un `perfil` para lo demás. El perfil empieza abajo y detrás, sube, sigue por el techo y baja por delante. El morro mira a la derecha.
3. Pega los recortes en `arte`. Todo rótulo del lado va con `rotulo`, que lo escribe del derecho en los dos costados, y su texto con `tr`.
4. Si lleva luces, pon `luces` con `[x, y, altura]` y tantas como en `VEHICULOS`.
5. Si algo se abre, haz dos piezas o añade una con `abre:'abierto'`.

```js
taxi:()=>coche('#e8e4d4',{
  partes:[caja(-.4,-.1,1.47,1.65,.5,{lado:'letrero',caras:['letrero','letrero','letrero']})],
  lado(g,R,put,a){rotulo(g,R,a,tr('TAXI'),-.1,-.68,.27,'#25201f');},
  arte:{letrero(g,R,put,a){put(g,a.caja(-1,-1,2,2),'#d9a63c',{shadow:0});}}
})
```

## Reglas

- Simple pero reconocible: silueta clara, dos o tres colores y un rótulo.
- Las piezas no se atraviesan. Si una queda metida en otra, dale una `caja` que no se cruce con la vecina.
- Los vehículos policiales, con cortes limpios y papel de expediente; los demás, con kraft o papel del barrio.

## Comprobar

Desde `manifest3`:

    node --test tests/volumen.test.js tests/idiomas.test.js
    node qa/webgl/maquetas.mjs <carpeta>

Mira la maqueta desde la calle, desde el dron y a pie, por los dos lados. Los textos siguen la skill `localizacion` y las capturas, la skill `documentacion`.

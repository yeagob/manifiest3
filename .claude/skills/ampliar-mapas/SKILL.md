---
name: ampliar-mapas
description: Cómo añadir a Manifiest una ciudad o un pueblo real y marcar en él rutas con sentido que generen el nivel. Úsala al tocar src/callejero.js, src/trazado.js, src/plano.js, src/ciudades.js, src/sitio.js, src/sitios.js o la carpeta mapas, y siempre que se pida que una misión ocurra en un lugar real.
---

# Ampliar mapas

Todas las órdenes se ejecutan desde `D:\Projects\Manifiest 2\manifest3`. El código no lleva comentarios. El formato está en `docs/mundo/formato-de-mapas.md`, y cómo funciona en `docs/mundo/niveles-desde-mapas.md`.

## Añadir una ciudad

1. Busca el lugar en openstreetmap.org y anota los cuatro bordes en grados. Kilómetro y medio de lado basta: cada ciudad pesa entre 20 y 75 KB dentro del juego.
2. Añádela a `mapas/ciudades.json` con `nombre`, `sur`, `oeste`, `norte` y `este`. El nombre, como lo escriben allí.
3. Ejecuta `node mapas/traer.mjs <id>` una sola vez. Crea `src/ciudad-<id>.js`. Si el servidor falla, espera unos minutos y repite, sin bucles seguidos. `OVERPASS` permite indicar otro servidor.
4. Impórtala en `src/ciudades.js` y añádela a `CIUDADES`. Con eso aparece en el editor.
5. Describe sus calles con `node mapas/describir.mjs <id>`. Una llamada por ciudad y nunca en bucle. Lee antes `docs/mundo/describir-un-sitio.md`.
6. `node --test tests/mapas.test.js` prueba rutas al azar en todas las ciudades.

## Marcar una ruta para una misión

1. Elige una salida y una llegada con motivo: una plaza donde quepa la gente, un ministerio, un ayuntamiento, una conselleria. Busca por dónde pasan las manis reales de allí.
2. Márcala con el mapa del editor y copia su `mapa`, o escribe los puntos. Pon un punto en cada esquina donde la ruta decide. Un punto en el centro de una manzana o al fondo de una plaza crea picos raros.
3. `sueltos(mapa)` tiene que devolver una lista vacía. Si no, hay puntos que obligan a volver por la misma calle.
4. Los desvíos salen y vuelven a la ruta. Los que comparten salida y vuelta son opciones del mismo cruce.
5. Guarda la semilla en `MAPAS`, en `src/ciudades.js`. Entre 120 y 230 metros de nivel en misiones de grupo y no más de 350 en la final.
6. Si la misión ya tiene ruta escrita, `vestir(ruta, mapa)` le pone las calles sin cambiar nombres ni objetivos. Si no, usa `tramosDe(mapa)`.
7. Coloca muros y contenedores con `apartar(x, ancho, ruta)` para que no tapen las calles que se abren.

8. `rutas.js` viste solo toda misión que tenga semilla en `MAPAS` y aparta sus muros. Los nombres de las calles salen de `src/nombres.js`: pon a mano en `FIJOS` los que importen en la historia.

## Lo que no se puede hacer

- Llevar `/api/sitio` a `api/` ni la clave de Gemini al juego.
- Copiar o calcar Street View o Google Maps. Sus condiciones prohíben crear contenido a partir de ellos.
- Llamar al servidor público de OpenStreetMap desde el juego o el editor. Solo se usa al preparar una ciudad.
- Quitar «© OpenStreetMap» de un mapa.

## Comprobar

1. `node --test tests/mapas.test.js tests/sitio.test.js`, y `node qa/sitio.mjs` si tocas el botón o el servidor.
2. `node qa/mapas.mjs plano`, `node qa/mapas.mjs escena` y `node qa/mapas.mjs ciudades`, que se pueden lanzar a la vez. Rehacen las capturas de `docs/capturas/mapas`.
3. Mira las capturas: la ruta sigue calles y las calles se abren al fondo.
4. Documenta con la skill `documentacion`.

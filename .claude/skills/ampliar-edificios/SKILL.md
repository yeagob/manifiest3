---
name: ampliar-edificios
description: Cómo añadir o cambiar edificios de Manifiest, un papel, un tipo de fachada, un edificio con nombre, el aspecto de un local o su reparto por la calle. Úsala al tocar src/papeles.js, src/costados.js, src/fachadas.js, src/singulares.js, src/comercios.js, src/edificios.js o src/calle.js.
---

# Ampliar edificios

Cómo funciona: `manifest3/docs/arte/ciudad/edificios.md`. De qué está hecho: `manifest3/docs/arte/ciudad/papeles.md`. Las órdenes se ejecutan desde `manifest3`.

## Un papel

1. Añádelo a `HACER`, en `src/papeles.js`: una función que dibuja un azulejo de 512 píxeles que se repite sin costuras.
2. Dibújalo claro y con tinta oscura, porque multiplica el color de debajo.
3. Míralo con `node qa/ciudad.mjs papeles qa/ciudad` y apunta en `papeles.md` qué es y por qué se usa donde se usa.
4. Si lo que quieres es una foto, sigue «Un recorte de foto».

## Un recorte de foto

1. Para generarlo: `node qa/generar.mjs gemini-nano-banana-3 <salida> "<texto>"`. Lee la clave de `GEMINI_KEY`, en `.env`, y cada imagen cuesta dinero. Pide una hoja de 3 por 3 con separación blanca y sin letras ni marcas, y córtala con `python -I qa/trocear.py <hoja> <carpeta> <nueve nombres>`; un `-` descarta la celda.
2. Deja los originales fuera del proyecto, en carpetas `muros`, `carteles`, `revista` y `anuncios`, y ejecuta `python -I qa/recortes.py <carpeta de originales>`. Reduce, guarda en `recortes/` y rehace `src/recortes.js`. El total debe quedar cerca de 100 KB.
3. Úsalo con `pegote` (trozo de muro), `pegado` (foto entera) o en la lista `fotos` de una fachada. `foto(nombre)` puede no existir todavía: ten siempre un papel de reserva.
4. Una foto o un cartel ajeno solo entra si es libre para un juego publicado. Anota autor, fuente y licencia en `papeles.md`.

## Un tipo de fachada

1. Añádelo a `FACHADAS`, en `src/fachadas.js`, con `papel`, `fuerza`, `escala`, `ventana`, `remate`, `arriba` y `vida`. Usa un papel que no tenga ya otra fachada.
2. Ponlo en los barrios donde deba salir, en `MEZCLA`. Si aguanta más de 12 metros, también en `TORRES`. Para calles de mapas reales, en `PORTE`, de `src/calle.js`.
3. Míralo con `node qa/ciudad.mjs fachadas qa/ciudad`.
4. Si debe salir en calles reales, añádelo a `EDIFICIOS`, en `src/sitio.js`, y explícalo en `TIPOS`, en `mapas/describir.mjs`. Una tienda nueva va en `TIENDAS_SITIO`. Los colores que puede elegir la descripción están en `TONOS`.

## Una pared lateral

Sale sola del papel de la fachada, con `costado`, en `src/costados.js`. Con un papel nuevo, añade a `FOTOS` los trozos de muro que se le pegan. Dibújala en grises: el color lo pone cada casa y el blanco puro queda reservado al borde roto.

## Un edificio con nombre

1. Dibújalo en `src/singulares.js` con `pieza(ancho, alto, arriba, lado, pasos, {color, papel, borde, mete})`, a 70 píxeles por metro. `color` y `papel` son los de su pared lateral; `borde` y `mete` solo hacen falta si sus extremos no llegan a la altura o al ancho de la pieza.
2. Si puede venir de un mapa real, añádelo a `HITOS` y su escala a `ENCAJE`, en `src/calle.js`.
3. Si es fijo de un tramo, añádelo a `fijos`, en `actualizar`, y pide a quien lleva `src/locales.js` que lo ponga en `FIJOS` con su ancho real en la calle.

## El aspecto de un local

La marca se crea con la skill `ampliar-locales`. Después, en `src/comercios.js`:

1. Añade su `id` a `TIPOS_LOCAL` con `rotulo`, `fondo`, `color`, `tinta`, `papel` y lo que se ve en el escaparate: `dentro`, o `genero` si es un comercio del barrio.
2. Dibuja su logotipo en `LOGO`. Es siempre una parodia propia, nunca el logotipo real.
3. Los cinco estados salen solos. Míralos con `node qa/ciudad.mjs locales,atacados qa/ciudad`.

## Reglas

- Haz `yield` después de cada recorte grande. La calle dibuja en ratos de 3 ms.
- `build.mjs` no entiende `export function*`. Se escribe `export const nombre=function*(…){…};`.
- El azar sale de `seeded(seed)`, nunca de `Math.random`.
- Nada de texto con mensaje a menos de 24 píxeles: en la calle no se lee.

## Comprobar

1. `node --test tests/calle.test.js`: cada local en su sitio, sin rendijas, con pared lateral donde sobresale y con calles que se abren, en todos los niveles y rutas.
2. `node qa/escenario.mjs todo qa/ciudad/prueba`, que pinta la calle con el motor del juego. Mira las imágenes.
3. Archiva las láminas, rehaz las de `docs/capturas/ciudad` y documenta con la skill `documentacion`.

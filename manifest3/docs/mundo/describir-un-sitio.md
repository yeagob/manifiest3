---
titulo: Describir un sitio
resumen: Cómo se describen las calles de una ciudad real con ayuda de Gemini para que el nivel se le parezca, y de dónde salen los datos.
estado: hecho
actualizado: 2026-12-23
codigo: [src/sitio.js, src/sitios.js]
skills: [ampliar-mapas]
---
# Describir un sitio

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Mundo](INDICE.md)

**Contenido**

- [De dónde sale](#de-dónde-sale)
- [Dos maneras de usarlo](#dos-maneras-de-usarlo)
- [El JSON](#el-json)
- [Pedir una ciudad entera](#pedir-una-ciudad-entera)
- [La clave y el gasto](#la-clave-y-el-gasto)
- [Límites](#límites)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Una ruta real da calles, anchos, alturas y distancias, pero no dice cómo son las casas. Eso lo añade una descripción en JSON: qué edificios hay en cada calle, de qué color, qué tiendas y qué ambiente. Con ella el nivel recuerda a la ciudad por la que pasa.

## De dónde sale

Se le da a Gemini lo que OpenStreetMap sabe de cada calle y unas pocas fotos de fachadas de Wikimedia Commons, tomadas a menos de 42 metros de ella. Gemini elige de listas cerradas y escribe un detalle corto. Todo lo que devuelve se limpia antes de usarlo.

| Fuente | Se usa | Motivo |
|---|---|---|
| OpenStreetMap | Sí | Datos abiertos: nombre, metros, ancho, plantas, calles que cruza y edificios cercanos |
| Wikimedia Commons | Sí | Fotos con licencia libre. Se miran y no se guardan. Las que se han mirado, con su autor y licencia, están en `mapas/fuentes.json` |
| Google Street View | No | Sus [condiciones](https://cloud.google.com/maps-platform/terms) prohíben crear contenido a partir de sus imágenes, y las [del Espacio Económico Europeo](https://cloud.google.com/terms/maps-platform/eea) lo repiten para Street View |

## Dos maneras de usarlo

- **Ya hecho.** `src/sitios.js` lleva descritas 60 calles de València, 40 de Madrid y 40 de Barcelona. Viaja dentro del juego, así que funciona sin conexión, sin clave y sin IA. Todas las calles de las misiones están ahí.
- **A petición.** Si el juego se abre con el servidor local y hay clave, el mapa del editor enseña el botón «Describir el sitio». Mira las calles de la ruta marcada, con sus desvíos, y guarda la descripción con la mani.

Una calle sin describir se dibuja como antes, según sea avenida, calle, peatonal o callejón.

## El JSON

Va en `mapa.sitio` y lo limpia `sanearSitio`. En una mani, lo suyo manda sobre lo que trae la ciudad.

```json
{
  "resumen": "Una frase sobre el conjunto",
  "calles": {
    "Carrer de Colón": {
      "edificios": ["oficina", "ensanche"],
      "tonos": ["gris", "crema"],
      "tiendas": ["camisa", "zapato"],
      "ambiente": "avenida",
      "detalle": "Una frase de menos de 110 letras"
    }
  }
}
```

| Campo | Valores | Qué cambia en el nivel |
|---|---|---|
| `edificios` | Los doce tipos de [fachada](../arte/ciudad/edificios.md) | Qué casas se levantan |
| `tonos` | Doce colores de `TONOS` | El color de las paredes, mezclado con el del barrio |
| `tiendas` | Las diez tiendas con escaparate | Algunos bajos. El resto sigue variado |
| `ambiente` | `manana`, `escuelas`, `avenida`, `callejon` o `cristal` | La luz y el fondo del tramo, en manis creadas |
| `detalle` | Texto | La explicación del tramo al elegir camino |

La descripción no mueve nada: ni largos, ni cruces, ni objetivos. Las misiones con ruta escrita conservan su ambiente y sus textos.

## Pedir una ciudad entera

Desde `manifest3`, con `GEMINI_KEY` en `.env`:

    node mapas/describir.mjs valencia fotos
    node mapas/describir.mjs valencia

La primera orden solo enseña qué fotos se mirarían. La segunda hace una llamada a Gemini y rehace esa ciudad en `src/sitios.js`. Pone primero las calles de las misiones y después las más largas.

## La clave y el gasto

- La clave solo la lee `mapas/describir.mjs`, en el ordenador. No llega al navegador ni al juego.
- `/api/sitio` solo existe en `servidor/local.mjs` y solo responde a este ordenador, aunque el servidor esté abierto a la red local. No está en Vercel.
- El nivel gratis de Gemini basta: cada ciudad es una llamada de unos 30.000 tokens como mucho. Se usa `gemini-3.8-flash` y `GEMINI_MODELO` permite otro.
- Las [condiciones de Gemini](https://ai.google.dev/gemini-api/terms) exigen el nivel de pago para ofrecer la API a otras personas en Europa. Por eso el botón no puede estar en la web pública mientras se use el gratis.
- A Gemini solo se le mandan datos de calles y fotos públicas. Nada de quien juega.

## Límites

- Lo que dice Gemini es aproximado. Nadie ha comprobado calle por calle que se parezca.
- En algunas calles no hay foto y se guía por los datos y por lo que sabe de la ciudad.
- Las fotos de Commons fallan si se piden muy seguidas. En ese caso se describe sin ellas.

## Cómo se comprueba

`node --test tests/sitio.test.js` prueba la limpieza, las ciudades guardadas y el servidor, sin red. `node qa/sitio.mjs` pulsa el botón en Chrome con una respuesta inventada y comprueba que sin clave no aparece. Con `real` llama a Gemini. `node qa/mapas.mjs sitio` fotografía la misma calle con y sin descripción.

## Relacionado

- [Niveles desde mapas reales](niveles-desde-mapas.md)
- [Formato de los mapas](formato-de-mapas.md)
- [Edificios](../arte/ciudad/edificios.md)

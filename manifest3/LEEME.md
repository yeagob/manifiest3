# MANIFIEST!

Para jugar, abre `Jugar.html` con doble clic. Funciona sin conexión.

- `docs/Manifiest-biblia-de-arte.pdf`: dirección de arte del proyecto.
- `docs/Plan-de-evolucion.md`: capítulos siguientes e inventario del juego original.
- `docs/Manifiest-direccion-de-arte-v2.pdf`: documento de partida.

Para trabajar en él hace falta Node 24, sin instalar nada más:

- `npm run build` genera `Jugar.html`.
- `npm test` comprueba la simulación, las misiones y las reglas.
- `npm run qa` prueba el juego compilado en Chrome.
- `node qa/capturas.mjs` rehace las capturas.
- `node docs/generar.mjs img` y `node docs/generar.mjs pdf` rehacen la biblia de arte con el juego actual.

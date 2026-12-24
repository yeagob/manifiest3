---
name: ampliar-asambleas
description: Cómo añadir o cambiar una asamblea de Manifiest y los días que se cuentan entre una mani y la siguiente, con sus escenas, su charla, su pizarra y sus lugares. Úsala al tocar src/asambleas.js, src/asamblea.js, src/asamblea.css, src/escenario.js o src/lugares.js, y al añadir o reordenar misiones de la progresión.
---

# Ampliar asambleas

Las órdenes se ejecutan desde `manifest3`. El código no lleva comentarios. Qué es y cómo se ve está en `docs/historia/asambleas.md`.

## Antes de escribir

Contesta a estas preguntas con lo que ya cuentan `docs/historia` y las dos misiones, en `src/levels.js` y `src/misiones.js`:

1. ¿Qué salió mal en la mani anterior? De dos a cinco motivos concretos, que se puedan haber visto al jugarla.
2. ¿Qué cambia en la siguiente? De dos a cinco decisiones. Cada una responde a un fallo o explica algo que se verá al jugar.
3. ¿Por qué hay más gente? La diferencia de personas entre las dos manis necesita una causa que se pueda contar.
4. ¿Qué se puede decidir? Tres preguntas con cuatro respuestas razonables cada una. Ninguna es una tontería: la de 25 % también trae a alguien, y la réplica explica por qué trae a menos.
5. ¿Quién duda y qué le contestan? Alguien tiene que preguntar si servirá de algo.

Lo que inventes y Santiago no haya confirmado se marca como suposición en el documento.

## Añadir una

1. **Entrada.** En `ASAMBLEAS`, en `src/asambleas.js`, con el nombre de la misión que se acaba de jugar: `vispera:{escenas:[…]}`. La siguiente sale sola de `ORDEN`. No hay que tocar `main.js`.
2. **Días.** De tres a seis escenas, con fechas que avancen: `{dia,numero,hora,lugar,gente,texto}`. El texto cabe en dos o tres frases y cuenta lo que se ve.
3. **La asamblea.** Una escena sola lleva `listas` y `charla` en lugar de `texto`. `listas` son los dos títulos de la pizarra.
4. **Botón.** El cierre de esa misión tiene que llevar a `next`. Si dice el nombre de la mani siguiente, cámbialo por «Lo que pasó después», en `src/ui.js` o en `prensa`, en `src/main.js`.

### El final de una campaña

Va en `FINALES`, con el nombre de la última misión, y solo lleva escenas con `texto`. La última pone su `boton`. `asamblea`, en `src/ui.js`, ofrece «Una semana después» si la mani acaba en `conseguido`.

### La gente

`{id,x,fila,item,pose,izquierda,silla,llega,animo}`

| Campo | Qué es |
|---|---|
| `id` | Alguien de `CAST` |
| `x` | De 80 a 1520. Con el móvil en vertical solo se ven unos 690 puntos: lo importante va cerca del centro |
| `fila` | `0` al fondo, `1` en medio, `2` delante |
| `izquierda` | Mira hacia la izquierda |
| `silla` | Está sentada, y se levanta al hablar |
| `llega` | No está hasta que lo dice la charla. Con `silla`, su sitio se ve vacío y en rojo |
| `animo` | Su cara en una escena sin charla: `contenta`, `asustada` o `canta` |
| `item`, `pose` | Un objeto y una postura de los que ya existen |

`noche:true`, junto a `lugar`, pone de noche la ventana de `sala`.

Deja 110 puntos entre personas de la misma fila. La pizarra ocupa de 690 a 1250: no pongas ahí a nadie de pie en la fila `0`.

Al menos la mitad son mujeres.

### La charla

- `T(quien,dice,{…})` es un turno. Admite `acota`, lo que se ve; `falla` y `haremos`, notas para cada mitad de la pizarra, de 25 letras como mucho y no más de cinco por mitad, contando las tres decisiones; `llega`, quien entra en ese momento; `todos`, una postura para el resto; `tono`, la cara de ese turno, `contenta` o `asustada`; y `animo`, la cara del resto si es otra. Tras una decisión, la cara del resto sale del acierto.
- `ELIGE([respuesta,T(…)],…)` va justo detrás de un turno. Son las preguntas para pensar: dos por asamblea, con cuatro respuestas que solo cambian la réplica.
- `DECIDE([respuesta,acierto,nota,T(…)],…)` son las decisiones: tres por asamblea, con aciertos de 100, 75, 50 y 25 en un orden distinto cada vez. La nota va a la pizarra. Quien contesta no dice el porcentaje, porque lo enseña el sello.
- Al menos la mitad de los turnos los dicen mujeres, contando las réplicas, y también son suyas algunas propuestas.
- Frases cortas, dichas por alguien que tiene un motivo para decirlas. Las ideas políticas salen de lo que le pasa a esa persona, no de una cita.
- Las respuestas, de 42 letras como mucho, para que quepan en dos columnas en el móvil.
- De quince a veinticinco turnos. Lee también la skill `ampliar-conversaciones`.

### Cuánta gente suma

Cada decisión suma una persona por cada 25 % de acierto. Con `paso:2` junto a `escenas`, suma el doble. En `src/levels.js`, la misión siguiente guarda la gente que va seguro, un `refuerzo` por defecto, que es lo que darían tres aciertos del 50 %, y puede marcar con `refuerza:true` el bloque que crece. En un texto de escena, `{n}` es el total de personas.

### Un lugar nuevo

Añade una función a `LUGARES`, en `src/lugares.js`. Dibuja 1600 por 1100 puntos con el suelo en `SUELO`, usando `muro`, `piso`, `casa`, `cielo` o piezas de `paper.js` y `papeles.js`. Lo que quede por encima de 140 puede cortarse en ordenador. Una postura nueva sigue la skill `animar`.

## Comprobar

1. `npm test`. `tests/asambleas.test.js` revisa personas, lugares, notas y que la charla termine.
2. `node build.mjs prueba.html` y `node qa/asambleas.mjs prueba.html <carpeta>`. Mira las capturas de `pc`, `ancho`, `vert`, `hor`, `mini` y `tab`: nadie tapa la pizarra, los rótulos se leen y quien habla está en pantalla.
3. Documenta con la skill `documentacion`: la tabla de días en `docs/historia/asambleas.md`, las capturas en `docs/arte/galeria/historia.md` y sus versiones en un paso de `docs/proceso`.

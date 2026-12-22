---
titulo: Primera persona
resumen: La vista en la que se elige con quién hablar: qué se ve, quién sale, cómo se entra y se sale, y por qué no se juega siempre así.
estado: hecho
actualizado: 2026-12-22
codigo: [src/alrededor.js, src/ojos.js, src/ojos.css, qa/ojos.mjs, tests/alrededor.test.js]
skills: [mobile-friendly]
---
# Primera persona

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Quién sale](#quién-sale)
- [Cómo se maneja](#cómo-se-maneja)
- [Entrar y salir](#entrar-y-salir)
- [Cómo funciona](#cómo-funciona)
- [Por qué no se juega siempre así](#por-qué-no-se-juega-siempre-así)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

La primera persona es la calle vista con los ojos de quien se maneja, con el tiempo parado, para elegir con quién hablar. Se abre con «Hablar» o con la E. Nunca se habla con nadie que no se haya elegido.

## Quién sale

Quien está a menos de `ALREDEDOR` metros, hasta un máximo de catorce. Primero va quien necesita ayuda, después tu grupo y después los demás, por cercanía. Las reglas están en `src/alrededor.js`, que no dibuja nada ni cambia la partida.

| Quién | Cómo se distingue | Qué se puede hacer |
|---|---|---|
| Tu grupo | Contorno claro, nombre encima y «De tu grupo» | Hablar, manejar y ver el DNI con su ficha |
| Los demás | Sin contorno ni nombre hasta que se eligen | Solo hablar |
| Quien ha caído, duda o está detenido | Marco rojo en su cara | Ayudar, escuchar o rodear |
| Quien no quiere hablar | Dice su frase, según el [trato](../personas/trato.md) | Nada |

Lo que queda fuera del alcance se ve oscurecido. La persona elegida lleva contorno dorado y se dibuja delante de las demás, aunque esté detrás.

La vista empieza con la persona que pide el [tutorial](aprender-a-jugar.md), si está cerca y se puede hacer algo con ella, o con la primera de la lista.

## Cómo se maneja

| | Ratón y teclado | Táctil |
|---|---|---|
| Mirar alrededor | Arrastrar, A y D o flechas | Arrastrar |
| Elegir | Clic en la persona o en su cara | Tocar a la persona o su cara |
| Pasar a la siguiente | Tabulador | Tocar su cara |
| Hablar | E, Intro o el botón | El botón |
| Salir | Escape, clic donde no haya nadie a tu alcance o «Volver a la calle» | Tocar donde no haya nadie a tu alcance o «Volver a la calle» |

La fila de caras gira la vista hacia cada persona. Hace falta porque en medio de la mani unas tapan a otras.

El DNI, con su ficha, se abre encima desde la primera mani, lleve o no la persona el documento. Al cerrarlo se vuelve a la vista, no a la calle.

## Entrar y salir

La cámara de la calle se acerca a quien se maneja, se abren sus ojos mirando a la fachada, que es hacia donde miraba la cámara, y la vista gira hasta la persona elegida. Al salir, la cámara se aleja y la acción sigue en ese momento. Con «Reducir movimiento» el cambio es directo.

Hablar no obliga a caminar ni a salirse de la fila. Si se iba andando hacia un sitio, se sigue al salir.

## Cómo funciona

`src/ojos.js` pone `v.giro` con `ojos` activo y la escena pinta la [vista de 360 grados](../tecnica/dibujo-webgl.md#vista-de-360-grados), la misma de la cámara de fotos. `main.js` no avanza la partida mientras está abierta.

Al elegir se envía la orden `conversar` con el id de la persona, si existe, y si no `hablar`. Ayudar, rodear, pedir panfletos y hablar con quien conduce usan siempre `hablar`. Con un id, `hablar` no cambia a otra persona si la elegida no puede.

Suposición: los 4 metros y el máximo de catorce son una propuesta.

## Por qué no se juega siempre así

Se probó en «El compás», con la partida en marcha y mirando y caminando en primera persona. Es una recomendación de Claude, pendiente de Santiago.

- **A favor:** va igual de fluido, a 60 fotogramas por segundo en ordenador, y estar entre la gente impresiona.
- **En contra:** la primera fila tapa al resto. En el mismo sitio, la vista lateral abarcaba a un centenar de personas y la primera persona enseñaba una docena de caras.
- Se pierde lo que el juego pide leer: hasta dónde llega una consigna, dónde está el cordón y por dónde va la cabeza.
- Quien se maneja deja de verse.
- En el móvil habría que girar y caminar a la vez, con dos mandos más en la pantalla.

La recomendación es la mezcla: tercera persona para la mani y primera para lo que pasa entre personas, como hablar y hacer fotos.

![La misma mani vista de lado](../proceso/imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/todo-en-primera-persona-tercera.jpg)

![Caminando en primera persona dentro de la mani](../proceso/imagenes/2026-12-22-2348-mirar-alrededor-en-primera-persona/todo-en-primera-persona-caminando.jpg)

## Cómo se comprueba

Desde `manifest3`, `node --test tests/alrededor.test.js` prueba las reglas. Tras `node build.mjs prueba.html`, `node qa/ojos.mjs <carpeta> [escritorio|vertical|horizontal|mini]` recorre la vista en Chrome y guarda capturas.

## Relacionado

- [Controles](controles.md)
- [Fotografiar](../acciones/fotografiar.md): la otra vista en primera persona.
- [Capturas de interfaz](../arte/galeria/interfaz.md)

---
titulo: Primera persona
resumen: La vista en la que se elige con quién hablar y se habla: quién sale, cuándo corre el tiempo, cómo se entra y se sale, y por qué no se juega siempre así.
estado: hecho
actualizado: 2026-12-24
codigo: [src/alrededor.js, src/ojos.js, src/ojos.css, qa/ojos.mjs, tests/alrededor.test.js]
skills: [mobile-friendly]
---
# Primera persona

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Interfaz](INDICE.md)

**Contenido**

- [Quién sale](#quién-sale)
- [Cómo se maneja](#cómo-se-maneja)
- [Dar algo](#dar-algo)
- [Usar una cosa](#usar-una-cosa)
- [Pasar a otra persona](#pasar-a-otra-persona)
- [Mientras se habla](#mientras-se-habla)
- [Entrar y salir](#entrar-y-salir)
- [Cómo funciona](#cómo-funciona)
- [Por qué no se juega siempre así](#por-qué-no-se-juega-siempre-así)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

La primera persona es la calle vista con los ojos de quien se maneja, para elegir con quién hablar o qué usar, y para hablar. Se abre con el botón «Primera persona», siempre a la vista, pinchando en quien se maneja o con la E si no hay nada elegido. Al entrar, el tiempo se para y la gente te mira. Al empezar a hablar, el tiempo vuelve a correr y la mani sigue. Nunca se habla con nadie que no se haya elegido.

## Quién sale

Quien está a menos de `A_VOCES` metros, hasta un máximo de catorce. Primero va quien necesita ayuda, después tu grupo y después los demás, por cercanía. Las reglas están en `src/alrededor.js`, que no dibuja nada ni cambia la partida.

| Quién | Cómo se distingue | Qué se puede hacer |
|---|---|---|
| Tu grupo | Contorno claro, nombre encima y «De tu grupo» | Interactuar, manejar y ver el DNI con su ficha |
| Los demás, en la mani o en la acera | Sin contorno ni nombre hasta que se eligen | Solo interactuar |
| Quien ha caído, duda o está detenido | Marco rojo en su cara | Ayudar, escuchar o rodear |
| Quien no quiere hablar | No se distingue | Interactuar: responde con su frase, según el [trato](../personas/trato.md), y se sigue eligiendo |

Lo que queda fuera del alcance se ve oscurecido. La persona elegida lleva contorno dorado y se dibuja delante de las demás, aunque esté detrás.

Las [cosas de la calle](cosas-de-la-calle.md) que se pueden usar salen también: contenedores, vallas, palés, papeleras, muros, locales, piedras y lo que alguien soltó. Llevan contorno y nombre, y en la fila, el icono de lo que se haría con ellas, justo detrás de tu grupo.

La vista empieza con la persona que pide el [tutorial](aprender-a-jugar.md), si está cerca y se puede hacer algo con ella, o con la primera de la lista.

## Cómo se maneja

| | Ratón y teclado | Táctil |
|---|---|---|
| Mirar alrededor | Arrastrar, A y D o flechas | Arrastrar |
| Elegir | Clic en la persona o la cosa, o en la fila | Tocar a la persona o la cosa, o la fila |
| Pasar a la siguiente | Tabulador | Tocar su cara |
| Interactuar | E, Intro o el botón | El botón |
| Usar una cosa | Elegirla y pulsar lo que se quiere hacer | Igual |
| Salir | Escape, clic donde no haya nadie a tu alcance o «Volver a la calle» | Tocar donde no haya nadie a tu alcance o «Volver a la calle» |

La fila de caras gira la vista hacia cada persona. Hace falta porque en medio de la mani unas tapan a otras.

El DNI, con su ficha, se abre encima desde la primera mani, lleve o no la persona el documento. Al cerrarlo se vuelve a la vista, no a la calle.

## Dar algo

La tarjeta de quien se maneja enseña su cara y lo que lleva. Está siempre a la vista, al elegir y al hablar.

Para dar un objeto se arrastra hasta la persona o hasta su cara, y se confirma. Mientras se arrastra, las caras de quien no puede recibirlo se apagan y un letrero dice a quién se le daría o por qué no. Son las [mismas reglas](../acciones/inventario/objetos.md) que en la calle: solo a gente de la mani y a menos de 4 metros.

Al elegir, la persona contesta al recibirlo. Tocar un objeto sin arrastrarlo lo [usa](cosas-de-la-calle.md#usar-lo-que-se-lleva).

## Usar una cosa

Al elegirla salen sus botones, los mismos que en la calle. Al pulsar uno se vuelve a la calle, el personaje va hasta ella y lo hace.

## Pasar a otra persona

«Manejar» no saca de la vista. La cámara se levanta por encima de la gente, gira hasta el otro lado de la calle y baja a los ojos de la nueva persona, que mira hacia quien se manejaba antes. Dura `VUELO` segundos, 1,25, con el tiempo parado. Con «Reducir movimiento» el cambio es directo.

## Mientras se habla

La vista sigue a la persona con quien se habla, que es la única que te mira y lleva el contorno claro. Las demás siguen a lo suyo. El [diálogo](../personas/conversaciones.md) va en la parte de arriba.

| | Ratón y teclado | Táctil |
|---|---|---|
| Mirar a otro lado | Arrastrar o flechas | Arrastrar |
| Caminar | W, A, S y D, según hacia dónde se mira | Volver a la calle y caminar |
| Volver a la calle sin cortar la conversación | Escape o «Volver a la calle» | «Volver a la calle» |

Con la conversación abierta, «Primera persona» o la E devuelven a la primera persona. Cuando la conversación acaba o se corta, la vista vuelve sola a la calle.

Sin tocar nada, quien se maneja sigue el paso de la mani.

## Entrar y salir

La cámara de la calle se acerca a quien se maneja, se abren sus ojos mirando a la fachada, que es hacia donde miraba la cámara, y la vista gira hasta la persona elegida. Al salir, la cámara se aleja y la acción sigue en ese momento. Con «Reducir movimiento» el cambio es directo.

Hablar no obliga a caminar ni a salirse de la fila. Si se iba andando hacia un sitio, se sigue al salir.

## Cómo funciona

`src/ojos.js` pone `v.giro` con `ojos` activo y la escena pinta la [vista de 360 grados](../tecnica/dibujo-webgl.md#vista-de-360-grados), la misma de la cámara de fotos. La partida no avanza mientras `ojos.para` es cierto, es decir, al entrar y al elegir.

Al elegir se envía la orden `conversar` con el id de la persona. Si aparece `s.charla`, la vista pasa a la fase `habla` y se queda hasta que `s.charla` se vacía. Si no aparece y tampoco pasa nada más, la persona ha dicho que no y se enseña su frase. Pedir panfletos usa `hablar`.

`v.giro.miran` pone de frente a toda la gente. Mientras se habla está apagado y `v.giro.foco` solo lleva a la otra persona.

El arrastre es el mismo de la calle, `src/arrastrar.js`, con otra raíz y otra forma de saber sobre quién se suelta. Durante el paneo, `v.giro` lleva la posición (`x`, `y`), la altura (`sube`) y a quién no dibujar (`oculta`).

La altura de la mirada se ajusta al hueco que dejan los paneles, para que las caras no queden tapadas en pantallas pequeñas.

Ayudar y rodear siguen necesitando estar a `ALREDEDOR` metros.

Suposición: los 6 metros y el máximo de catorce son una propuesta.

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

- [Cosas de la calle](cosas-de-la-calle.md)
- [Controles](controles.md)
- [Fotografiar](../acciones/fotografiar.md): la otra vista en primera persona.
- [Capturas de interfaz](../arte/galeria/interfaz.md)

---
titulo: Táctica policial
resumen: Dónde se coloca la policía, cuándo forma línea, persigue, detiene, corta la mani o carga, y cómo se evita cada cosa.
estado: hecho
actualizado: 2026-12-24
codigo: [src/policia.js]
skills: [ampliar-policia]
---
# Táctica policial

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Dónde está](#dónde-está)
- [Qué puede ocurrir](#qué-puede-ocurrir)
- [Cómo es una carga](#cómo-es-una-carga)
- [Cómo se disuelve la mani](#cómo-se-disuelve-la-mani)
- [Cómo se ve una detención](#cómo-se-ve-una-detención)
- [Delante de una cámara](#delante-de-una-cámara)
- [Cómo se abre el cordón](#cómo-se-abre-el-cordón)
- [Límites](#límites)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

La policía acompaña la mani por detrás y, a veces, por delante. Nunca va a los lados ni la encierra. Qué hace en cada momento lo decide su [análisis](analisis.md). No detiene a nadie sin motivo: antes de una carga solo va a por quien ha visto cometer un delito. Autorizada la carga, puede detener a cualquiera.

## Dónde está

| Posición | Qué hace |
|---|---|
| Cola | Casi todos. Siguen a la mani con los furgones |
| Avanzadilla | Unos pocos, por delante de la cabeza, solo en las manis más tensas o más grandes |
| Cordón | Cierra el paso a la plaza hasta que se abre |
| Reserva | Espera en la acera, al final de la calle |
| Línea | Con mucha tensión, una fila de escudos cruza la calle detrás de la cola |

## Qué puede ocurrir

- **Línea.** Al subir mucho la tensión, una fila cierra la calle detrás de la cola y la sigue. Es el aviso de que puede haber carga. Se deshace si la tensión baja. En el mapa pequeño es una barra azul.
- **Delito visto.** Cuando un agente ve a alguien pintar, romper, quemar o tirar algo, esa persona lleva durante un rato la marca «Le han visto». Mientras tenga gente alrededor no van a por ella. Si se queda rezagada, un agente la persigue, y la deja si vuelve a meterse entre la gente.
- **Detención.** Si la alcanzan, hay unos segundos para rodearla entre tres. Con DNI y poca tensión, la primera vez la identifican y la sueltan.
- **Corte.** Si queda un hueco grande, nadie lo cierra y la policía ha visto hace poco un delito, los agentes se meten en medio. Los de la cola se apartan, para que la parte de atrás no quede encerrada. Se deshace gritando «¡Vamos!» desde el bloque de atrás o cerrando filas.
- **Carga.** Llega cuando la tensión se dispara y sigue siempre los mismos pasos, que se explican abajo.
- **Barricada.** Una [barricada](../mundo/mobiliario.md) frena a quien persigue, a la carga y a los furgones hasta que la apartan, pieza a pieza. Si arde, esperan.

## Cómo es una carga

1. **Se autoriza.** Los agentes cierran la línea, casi siempre detrás de la cola, golpean los escudos y un aviso lo dice. Hay unos tres segundos para apartarse o sentarse.
2. **Avanza toda junta.** La línea entera camina a la vez y empuja a quien tiene delante hacia la calle que queda libre. Quien recibe un porrazo sale corriendo unos metros en esa dirección, y puede caer.
3. **Detiene a cualquiera.** Unas pocas personas por carga, sin que haga falta un delito.
4. **Se retira.** Cada agente vuelve a su puesto.

Quien está sentado no recibe golpes y la línea no pasa por encima. Una sentada grande detiene la carga. En [El desalojo](../historia/misiones/el-desalojo.md) hay cuatro seguidas contra una puerta, y ahí sí levantan a quien se sienta.

Si la carga queda lejos de tu personaje, un aviso dice por dónde viene. Al pulsarlo o tocarlo vas con el bloque que la recibe.

![La carga empieza detrás de la cola y empuja hacia delante](../capturas/policia/carga-desde-atras.jpg)

## Cómo se disuelve la mani

Si la tensión se vuelve a disparar poco después de una carga, la policía entra por los lados, desde una calle lateral, y forma dos filas que se dan la espalda. Una empuja hacia delante y la otra hacia atrás, y las dos puntas quedan abiertas. Las calles laterales por las que se puede salir llevan el cartel «Salida».

Parte de quienes reciben un golpe se van a casa por la salida más cercana. Hay un máximo por carga, y nunca se va tu grupo. Una sentada grande también la detiene.

![Entran por una calle lateral y parten la mani](../capturas/policia/disolver-entra.jpg)

![Las dos filas se separan y dejan la calle vacía en medio](../capturas/policia/disolver.jpg)

## Cómo se ve una detención

- Un aviso dice a quién están deteniendo y cuántos segundos quedan. Al pulsarlo o tocarlo, tu personaje va hacia allí.
- Sobre la persona aparece «Detienen a», con su nombre.
- Los bloques cercanos dejan lo que cantaban, abuchean y gritan «¡Soltadle!». Al terminar retoman su consigna. Ese grito no cuenta para el objetivo de cantar a una voz.

![Aviso de detención y la mani gritando](../capturas/policia/detencion.jpg)

## Delante de una cámara

Fuera de una carga, la policía se contiene cuando alguien graba cerca: no va a por quien ha visto, no corta la mani y tarda el doble en llevarse a alguien. Con DNI, la identifica y la suelta aunque haya tensión. En una carga la cámara no frena a nadie.

Cuenta como cámara quien lleva una, quien emite en directo y quien hace fotos con el móvil, durante unos segundos después de cada una. Qué hace la prensa con lo que graba está en [Quién empezó](../historia/quien-empezo.md).

## Cómo se abre el cordón

Hay cuatro formas: convencer a la capitana Ferrer, dar una flor, una sentada con la tensión baja o empujar entre seis activistas. La última deja más tensión.

## Límites

Los tiempos, las distancias y las marcas de tensión están al principio de `policia.js`. Suposición: son una primera propuesta, pendiente de que juegue una persona.

Las criaturas nunca son detenidas ni heridas. No hay muertes ni forma de atacar a una persona concreta con un arma.

## Cómo se comprueba

Desde `manifest3`, `node --test tests/policia.test.js` prueba las reglas. Tras `node build.mjs prueba.html`, `node qa/policia.mjs <pc|vert|hor> <carpeta>` lo recorre en Chrome y guarda capturas.

## Relacionado

- [Al mando de la policía](al-mando.md): cuando la manda quien juega.
- [Infiltrados](infiltrados.md)
- [Quién empezó](../historia/quien-empezo.md)
- [Acciones de calle](../acciones/acciones-de-calle.md)

---
titulo: Armas y equipo de la policía
resumen: Qué hace cada arma y cada protección, cómo se dispara en el modo policía y cuándo un agente rodeado pierde lo que lleva.
estado: hecho
actualizado: 2026-12-25
codigo: [src/armas.js, src/equipos.js, src/mando.js, src/turno.js]
skills: [ampliar-policia]
---
# Armas y equipo de la policía

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Qué hace cada cosa](#qué-hace-cada-cosa)
- [Cómo se dispara](#cómo-se-dispara)
- [Qué hace una pelota](#qué-hace-una-pelota)
- [Qué hace el gas](#qué-hace-el-gas)
- [Lo que cuesta](#lo-que-cuesta)
- [Cuando rodean a un agente](#cuando-rodean-a-un-agente)
- [En el código](#en-el-código)
- [Límites](#límites)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Vale cuando la policía la manda quien juega. Qué lleva cada grupo y cuántas armas hay lo decide [el despliegue](escuadrones.md#cuánta-fuerza-hay): las pelotas de goma aparecen con trescientas personas y los gases, con mil. En «El turno de Ferrer» vienen cien y no hay ninguna de las dos.

## Qué hace cada cosa

| Equipo | Qué hace | Sin ello |
|---|---|---|
| Casco | Protege la cabeza de piedras y botellas, y filtra el gas | Más heridas, siempre en la cabeza. El gas asusta y cansa mucho más |
| Escudo | En fila o cargando, para casi todo lo que tiran y sujeta el cordón | El cordón se rompe antes |
| Porra | Hiere en las cargas | Se empuja con el escudo o con las manos y se hiere un tercio |
| Pelotas de goma | Se disparan a una persona. Alcance de 18 metros y 12 por agente | |
| Gases | Un bote que hace una nube. Alcance de 26 metros y 4 por agente | |

Quien lleva las pelotas o los gases no lleva escudo.

## Cómo se dispara

Se elige un equipo de la calle y se pulsa «Pelotas de goma» o «Gases», que dicen cuántas quedan. Una diana enseña dónde irá el disparo. Se mueve con el ratón o arrastrando el dedo, y al pulsar o soltar dispara el agente más cercano que tenga el arma lista. «Bajar el arma» o Escape vuelve a las órdenes.

Entre apuntar y disparar pasa un instante. Después hay que recargar: 1,4 segundos las pelotas y 3 los gases. Cuanto más lejos, menos puntería. La reserva y quien está cargando no disparan, ni nadie mientras la megafonía avisa de que se disuelve.

![Se apunta con la diana](../capturas/policia/armas-apunta.jpg)

## Qué hace una pelota

Alcanza a la persona adulta más cercana al sitio donde cae, aunque no fuera la elegida. Quien está alrededor sale corriendo.

| Zona | Cuánto toca | Qué causa |
|---|---|---|
| Pierna o brazo | 6 de cada 10 | Casi siempre leve. De cerca, 4 de cada 10 caen |
| Torso | 27 de cada 100 | De cerca, casi siempre cae |
| Cabeza | 9 de cada 100 | Cae, y la mitad de las veces es grave |
| Ojo | 4 de cada 100 | Siempre grave |

## Qué hace el gas

La nube crece hasta cuatro metros y medio y dura 18 segundos. Quien está dentro tose y huye hacia el lado más cercano. Quien pasa mucho rato puede caer. También levanta una sentada.

## Lo que cuesta

Cada disparo sube la tensión, y más si alguien cae. Con la calle tranquila o gente sentada baja además el ánimo del equipo, sobre todo de quien duda. Eli deja de creer que nadie va a cargar y no acepta leer el manifiesto allí. La portada, el parte y [quién empezó](../historia/quien-empezo.md) lo cuentan.

## Cuando rodean a un agente

Un agente está rodeado si tiene gente a los dos lados, cinco personas como mínimo a menos de dos metros, y como mucho un compañero al lado. Con tensión, un aviso pide sacarlo de ahí. A los tres segundos le quitan la porra y después, cada dos y medio, el escudo, el casco y el arma que lleve. Lo perdido queda en el suelo y no se recupera en ese turno. La mani no puede cogerlo.

En fila con los suyos nadie pierde nada. Suele pasar cuando se rompe el cordón.

## En el código

| Dato | Contiene |
|---|---|
| `c.lleva`, `c.municion`, `c.perdido` | Lo que tiene, los disparos que le quedan y lo que le han quitado |
| `c.dispara`, `c.arma` | Mayor que cero mientras apunta y dispara, y con qué |
| `s.disparos` | Lo que vuela: `k` es `pelota` o `bote`, con `x`, `y` y `t` de 0 a 1 |
| `s.gases` | Las nubes: `x`, `y`, `r` y `fuerza`, que baja a 0 al disiparse |
| `s.mando.tiros` | Cuántas pelotas y cuántos botes se han disparado |

Disparar es la orden `disparar(equipo, arma, x, y)`, de `src/ordenes.js`. Cada golpe pasa por el [registro de golpes y heridas](impactos.md).

## Límites

- A las criaturas no les alcanzan las pelotas, y el gas solo las hace huir. Nadie muere.
- No hay camión de agua ni espray pimienta. Lo decidió Santiago.
- En las demás misiones la policía no dispara ni pierde equipo.
- Suposición: alcances, tiempos y probabilidades son una primera propuesta, pendiente de que la juegue Santiago.

## Cómo se comprueba

Desde `manifest3`, `node --test tests/armas.test.js` prueba las reglas. Tras `node build.mjs prueba.html`, `node qa/armas.mjs <pc|vert|hor> <carpeta>` da las armas a un equipo, dispara y guarda capturas.

## Relacionado

- [Al mando de la policía](al-mando.md)
- [Registro de golpes y heridas](impactos.md)
- [Táctica policial](tactica.md)

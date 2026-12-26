---
name: ampliar-conversaciones
description: Cómo añadir o cambiar una conversación de Manifiest, un hilo, una respuesta, lo que dice alguien del reparto o de la mani, o un diálogo de varias voces como el de una asamblea. Úsala al tocar src/dialogo.js, src/conversaciones.js, src/ficha-dialogo.js o src/charlas-*.js, al añadir a alguien al reparto y siempre que un personaje tenga que decir algo y se le pueda contestar.
---

# Ampliar conversaciones

Lee antes `manifest3/docs/personas/conversaciones.md`, que explica cómo avanza un diálogo y de qué hablan, y la ficha de la persona en `src/cast.js`: oficio, `belief`, `fear`, `motive`, `why` y `story`.

Si introduces una persona o defines o cambias su arco, lee antes obligatoriamente `herbert-marcuse` y utiliza su trazabilidad narrativa. No sustituyas la voz que ya tiene por una explicación filosófica.

## Dónde va

| Quién habla | Archivo |
|---|---|
| Los de siempre, en la cabeza | `src/charlas-cabeza.js` |
| Vecindario y comercios | `src/charlas-barrio.js` |
| Sindicato, oficios, estudios y cuidados | `src/charlas-trabajo.js` |
| Calle, escuela, arte y prensa | `src/charlas-calle.js` |
| Gente sin nombre propio | `src/charlas-comunes.js` |
| Quien mira desde la acera y no se ha convencido | `src/charlas-acera.js` |
| Lo que se dice de cada miedo | `src/charlas-miedos.js` |

## Forma

    C('leo',{
      hola:['Frase',[['Respuesta','hilo'],['Otra respuesta','otro']],{acota:'Gesto.'}],
      vuelve:['Frase al volver a hablar'],
      hilo:['Frase',[['Respuesta','fin1'],['Otra','fin2']],{cuenta:2}],
      fin1:['Frase',[],{valor:6}],
      …
    })

Cada nodo es `[lo que dice, respuestas, extras]`. Una respuesta es `[texto, nodo al que lleva]`. Un nodo sin respuestas cierra el hilo: el juego ofrece solo los hilos de `hola` que falten y la despedida. `hola` y `vuelve` son obligatorios.

| Extra | Para qué |
|---|---|
| `acota` | Lo que se ve, sin comillas. Nunca lo que piensa ni su biografía |
| `con` | `{id:'frase'}`. Otra frase si quien juega lleva a esa persona. Obligatorio si la frase la nombra |
| `quien` | Id de otra persona que dice este nodo |
| `cuenta` | Hasta qué recorte de su historia destapa, de 1 a 3 |
| `calma`, `valor`, `activa` | Cuánto baja su miedo o sube su valor o su activismo |
| `apoyo` | Solo en la acera: cuánto acerca a esa persona. Se suma al llegar a 80 y empieza entre 44 y 70. De 8 a 28 por hilo |
| `fin` | La conversación acaba aquí, sin ofrecer más hilos |

Un tercer dato de `C` admite `id`, si no es el de la persona; `adios`, para otra despedida; `para`, en las comunes, con un motivo o `peques`; y `aparte:true`, para que no salga en la calle.

Una persona puede tener varias conversaciones: se ofrece la primera de la lista que no esté agotada. Los nombres de los nodos se guardan en la partida, así que no se renombran.

En las comunes se puede usar `{pista}`, `{miedo}`, `{con}` y `{nombre}`.

## Escribir

1. Decide qué quiere esa persona y qué la contradice. Una idea por hilo, dicha desde su oficio: Leo habla de máquinas, Rosa de horarios.
2. Primera frase: corta, concreta y suya. La biografía sale después, si se le pregunta.
3. Las respuestas son frases que diría cualquiera, en neutro, y se distinguen entre sí. Una puede llevar la contraria.
4. El personaje no sermonea ni da siempre la razón. Vale dudar, bromear y equivocarse.
5. Con Hesse, Marcuse o quien sea: palabras propias, «viene a decir que», y solo ideas que estén en su obra. Nada de citas literales ni inventadas.
6. Un dato real se comprueba antes de escribirlo.
7. Límites: 260 caracteres por frase, 60 por respuesta, 70 por acotación y tres respuestas como mucho. En un móvil no cabe más. El tiempo corre mientras se lee: cuanto más corto, mejor.

## Un diálogo fuera de la calle

Para una asamblea u otra escena, en tu propio archivo:

1. `registrar([C('ana',{…},{id:'asamblea-1',aparte:true})])`, con `quien` en los nodos de las demás voces.
2. `const d=empezar('asamblea-1','ana')`.
3. Pinta `bocadillo(vista(d))` y un botón por cada una de sus `opciones`.
4. Con cada botón `ans:n`, `responder(d,n)`. Cuando `sigue` es `false`, ha terminado.

## Comprobar

Desde `manifest3`:

    node --test tests/dialogo.test.js
    node build.mjs prueba.html
    node qa/charla.mjs <carpeta>

Las pruebas detectan hilos rotos o sueltos, frases largas y personas nombradas estando delante. Lee la conversación entera en el juego, en vertical también. Con `prueba.html#qa`, en la consola: `qa.hacer('conversar','leo')`.

Si añades un tema nuevo, apúntalo en la tabla «De qué hablan» de `docs/personas/conversaciones.md` y sigue la skill `documentacion`.

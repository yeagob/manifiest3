---
titulo: Informe de heridos
resumen: Cómo se cuentan los heridos de la mani y de la policía, cómo se firma el parte y qué pasa si se miente.
estado: hecho
actualizado: 2026-12-25
codigo: [src/heridas.js, src/informe.js, src/informe.css]
skills: [ampliar-policia]
---
# Informe de heridos

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Qué cuenta](#qué-cuenta)
- [El parte que firma la policía](#el-parte-que-firma-la-policía)
- [Qué pasa al mentir](#qué-pasa-al-mentir)
- [En el código](#en-el-código)
- [Límites](#límites)
- [Cómo se comprueba](#cómo-se-comprueba)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Al terminar una mani se sabe quién salió herido, con qué, dónde y si era grave. Al mando de la policía, además, se firma cuántos agentes heridos hay, y se puede mentir.

## Qué cuenta

El informe sale del [registro de golpes y heridas](impactos.md). Cada persona cuenta una vez, con su golpe más grave, aunque recibiera varios.

| Grado | Significa |
|---|---|
| Leve | Le dieron, pero siguió en la calle |
| Necesita cura | Cayó y hubo que atenderla |
| Grave | Sigue en el hospital |

De cada una se dice el nombre, el golpe, la zona, cuántas veces le dieron, si lo grabó alguien y si el agente pegó sin que nadie lo ordenara. Hay una lista de policías, otra de manifestantes y otra de gente que pasaba. Se ven como mucho 24 personas por lista, primero las más graves.

Se abre desde la portada, en «Informe de heridos», en cualquier misión que acabe en portada y haya tenido heridos.

## El parte que firma la policía

En «El turno de Ferrer», antes de la portada, sale el parte con los heridos reales. Debajo se elige cuántos agentes heridos se declaran, desde ninguno hasta todos los desplegados. La pantalla propone la cifra real y avisa cuando es mentira.

Solo se puede mentir sobre los propios. Los heridos de la mani salen siempre como fueron.

![El parte, con los heridos reales y la cifra que se va a declarar](../capturas/policia/heridos-parte.jpg)

## Qué pasa al mentir

| Lo que se firma | En la portada |
|---|---|
| La verdad | La cifra, sin más |
| Unos pocos de más o de menos | La cifra falsa. Nadie la comprueba |
| Muchos de más o de menos | «Las cuentas de la policía no salen», con la cifra firmada y la de emergencias |
| Se calla a alguien a quien grabaron herido | Lo mismo, y el nombre de quien tiene el vídeo |

«Unos pocos» son 2, o el 10 % de los heridos reales si es más.

«La vuelta al cuartel» recuerda la cifra firmada junto a la real.

## En el código

- `heridos(s)`, en `heridas.js`, agrupa `s.impactos` y devuelve las tres listas.
- `ordenar(s,'firmar',n)` firma el parte, una sola vez y con el turno acabado. Queda en `s.mando.parte`.
- `versionOficial` y `lineasDeHeridos` escriben las frases de la portada.
- `informe.js` dibuja el parte y el informe.

Un arma nueva necesita su nombre en `GOLPE`, en `heridas.js`.

## Límites

- Mentir no da ni quita puntos: el turno no los tiene. Cambia lo que se publica.
- Suposición: los márgenes son una propuesta de Claude, pendiente de que la juegue Santiago.

## Cómo se comprueba

Desde `manifest3`, `node --test tests/heridas.test.js`. `qa/turno.mjs` firma un parte falso en Chrome y comprueba que la portada lo desmiente.

## Relacionado

- [Al mando de la policía](al-mando.md)
- [Registro de golpes y heridas](impactos.md)
- [Portada del día siguiente](../historia/portada-del-dia-siguiente.md)

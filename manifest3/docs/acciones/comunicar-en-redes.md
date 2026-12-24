---
titulo: Comunicar en redes
resumen: La red inventada y las noticias, cómo se comparte una foto o un texto, qué provoca, qué comparten los compañeros y cómo responde el barrio.
estado: hecho
actualizado: 2026-12-24
codigo: [src/redes.js]
skills: [ampliar-prensa]
---
# Comunicar en redes

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Acciones](INDICE.md)

**Contenido**

- [La red](#la-red)
- [Las noticias](#las-noticias)
- [Compartir](#compartir)
- [Los compañeros](#los-compañeros)
- [Emitir en directo](#emitir-en-directo)
- [Cómo responde el barrio](#cómo-responde-el-barrio)
- [Cómo se maneja](#cómo-se-maneja)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->


Comunicar en redes es llevar la mani a quien no está en ella, desde el móvil y en el momento. Cualquier persona adulta comparte fotos y textos en Corrillo, una red inventada.

## La red

Corrillo es la charla del barrio. Publicar en ella sube el apoyo del vecindario y la repercusión. Su nombre y lo que mueve están en `RED`, dentro de `src/redes.js`. No se conecta con ninguna red real.

## Las noticias

La Voz del Barrio y Radio San Telmo cuentan lo que ocurre en la marcha, una vez por cada tipo de hecho. Solo se leen: no se puede publicar en ellas ni cambian los medidores. Están en `NOTICIAS`, y los medios son las cuentas de `CUENTAS` con `medio`.

## Compartir

Se elige una foto, o ninguna, y una frase. Las frases salen de lo que se ve en la foto o alrededor, del motivo de esa persona para estar ahí, y hay una que dice dónde está la mani.

- Lo que provoca depende de lo buena que sea la foto y de cuánta gente sigue a quien publica. Una vecina tiene unos cientos de seguidores; Vera, miles.
- Cada foto se publica una sola vez.
- Hay una espera corta entre publicaciones.
- Decir dónde estáis anima a quien mira desde la acera cercana y sube la tensión, porque la policía también lo lee. Tiene su propia espera, más larga.

## Los compañeros

Cuando no se maneja a alguien, puede hacer una foto y compartirla por su cuenta, y llega un aviso a quien juega. `fotoDe` y `compartirComo` son las funciones con las que lo hace. Lo que comparte un compañero mueve menos que lo que comparte quien juega.

## Emitir en directo

Solo un [influencer](../personas/influencer.md). La audiencia crece poco a poco, y muy deprisa si cerca hay un corro, una carga, una detención o gente bailando. Se corta si quien emite duda, cae o la detienen.

Cuando la audiencia pasa del umbral de `directoStep`, llega a la cola el bloque de quienes lo estaban viendo, si la misión lo tiene. El móvil enseña cuánto falta.

## Cómo responde el barrio

Cuando ocurre algo por primera vez, alguien lo comenta en Corrillo: Carmen, el instituto, el mercado o un vecino que lo ve todo mal. Las cuentas están en `CUENTAS` y lo que dicen, en `ECOS`. Romper o quemar un local se comenta de forma distinta si es una tienda del barrio o una gran marca: `hechos` separa los dos casos. Durante un directo llegan además comentarios que dependen de lo que se esté viendo.

## Cómo se maneja

Desde el [teléfono](../interfaz/telefono.md), con ratón o con el dedo, o con «Publicar» justo después de hacer una foto. «Compartir» la envía [fuera del juego](../interfaz/compartir.md).

## Relacionado

- [Fotografiar](fotografiar.md)
- [Objetos](inventario/objetos.md): el móvil es personal y no se presta.

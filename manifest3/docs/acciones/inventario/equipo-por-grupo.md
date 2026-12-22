---
titulo: Equipo por tipo y grupo
resumen: Qué lleva cada tipo de bloque y cada grupo concreto, qué rechaza y cómo se sortea. Son datos para el editor.
estado: hecho
actualizado: 2026-12-22
codigo: [src/objetos.js]
skills: [ampliar-objetos]
---
# Equipo por tipo y grupo

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Acciones](../INDICE.md) › [Inventario](INDICE.md)

**Contenido**

- [Campos](#campos)
- [Qué distingue a cada tipo](#qué-distingue-a-cada-tipo)
- [Grupos con equipo propio](#grupos-con-equipo-propio)
- [Cómo se sortea](#cómo-se-sortea)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Lo que alguien lleva depende del tipo de su bloque y, si el grupo tiene equipo propio, de ese grupo. Los tipos están en `DOTACION` y los grupos en `DOTACION_GRUPO`, los dos en `src/objetos.js`. Son datos planos, sin funciones, para que el editor y el multijugador puedan crear grupos con un equipo único.

`gente.js` llama a `equipar` al crear a cada persona. Toda persona adulta recibe un móvil, sea del grupo que sea. El DNI depende de la probabilidad de su tipo: casi todo el mundo lo lleva, y en el bloque tapado casi nadie.

## Campos

| Campo | Qué dice |
|---|---|
| `siempre` | Objetos que llevan todas las personas adultas del grupo |
| `posibles` | Objetos que pueden tocarle a alguien, con su peso en el sorteo |
| `reparto` | Probabilidad de que a alguien le toque uno de los posibles |
| `nunca` | Lo que no llevan ni aceptan de otra persona |
| `infancia` | Los posibles de las criaturas, con su peso |
| `dni` | Probabilidad de llevarlo |

Un grupo concreto solo escribe los campos que cambia. El resto lo hereda de su tipo. La clave del grupo es el `id` de su bloque en `src/levels.js`.

## Qué distingue a cada tipo

Suposición: los objetos de cada tipo son una propuesta, salvo los que Santiago ha nombrado.

| Tipo | Identidad |
|---|---|
| Cabecera | Lo que se ve y se oye desde lejos: pancartas, banderas y megáfono |
| Batucada | Tambor para todo el mundo |
| Familias | Tizas y pancartas. No aceptan nada peligroso, tampoco espray |
| Vecindario | Cacerolas y papel |
| Gigantes y teatro | Pancartas, música y OVNI |
| Sindicato | Banderas, carteles y altavoces |
| Bloque estudiantil | Pancartas, bocinas y espray |
| Bloque tapado | Lo que nadie más lleva: mechero, líquido y piedras. Pocos llevan DNI |
| Quienes llegan por el directo | Casi nada: han salido de casa con el móvil y poco más |
| Cola y cuidados | Botiquines |

## Grupos con equipo propio

| Grupo | Clave | Qué lo hace único |
|---|---|---|
| Batucada La Rotativa | `batucada` | Más bocinas, y radiocasete |
| Taller de gigantes | `artistas` | También tizas |
| Sindicato de Artes Gráficas | `sindicato` | Imprime: carteles y panfletos |
| Instituto San Telmo | `instituto` | Tiene OVNI |
| Plaza Vieja | `plazavieja` | Banderas y flores |
| Vecinas de los portales | `portales` | Casi todo son cacerolas |
| Prensa y redes | `prensa` | Panfletos y alguna flor |

## Cómo se sortea

`equipar(tipo, grupo, persona, r)` recibe una función de azar y siempre la llama tres veces. El mismo azar da el mismo equipo. Las personas con nombre propio llevan lo que dice su ficha en `src/cast.js`.

Las criaturas no llevan DNI, móvil ni objetos peligrosos, digan lo que digan los datos.

## Relacionado

- [Objetos](objetos.md): qué es cada cosa y cómo se pasa.
- [Decisiones](../../vision/decisiones.md): lo que ha pedido Santiago.

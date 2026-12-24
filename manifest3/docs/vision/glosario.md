---
titulo: Glosario
resumen: Qué significa cada palabra propia del juego y cómo se llama en el código.
estado: en-curso
actualizado: 2026-12-22
codigo: []
skills: []
---
# Glosario

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Visión](INDICE.md)

**Contenido**

- [La mani](#la-mani)
- [Las personas](#las-personas)
- [La calle](#la-calle)
- [Jugar en compañía](#jugar-en-compañía)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Una palabra por concepto, igual en los documentos, en la pantalla y en las conversaciones. Al nombrar algo nuevo, se añade aquí.

## La mani

| Palabra | Significa | En el código |
|---|---|---|
| Mani o marcha | Todas las personas que se manifiestan | `role: 'mani'` |
| Zona de la mani | Cabeza, cuerpo o cola | |
| Bloque | Conjunto con carácter propio dentro de la mani, como la batucada | |
| Grupo | La gente con la que viene una persona | |
| Consigna | Frase que se corea | `CHANTS` |
| Cabeza | El frente, detrás de la pancarta grande | |
| Mani creada | Manifestación hecha con el editor | `formato.js` |
| Grupo que se lleva | En una mani creada, los bloques, la gente y los objetivos que lleva una persona | `equipos` |
| Peatón | Alguien de la calle que puede unirse | `role: 'ped'` |

## Las personas

| Palabra | Significa | En el código |
|---|---|---|
| Energía | Fuerzas para seguir; se gasta corriendo y se recupera descansando o bailando | `energy` |
| Valor | Cuánto miedo aguanta | `valor` |
| Activismo | Compromiso. Desde 70, la persona es activista | `activism`, `isActivist` |
| Apoyo | Lo cerca que está un peatón de unirse | `support` |
| Miedo | Lo que puede hacer que alguien dude y se marche | `fear`, `FEARS` |
| Motivo | Por qué marcha: el trabajo, el barrio o la gente | `motive`, `MOTIVES` |
| Recorte | Fragmento de la historia de una persona | `story`, `known` |

## La calle

| Palabra | Significa | En el código |
|---|---|---|
| La sala | La parte de atrás de la imprenta, donde el barrio aprende, canta, baila y toma café | `sala`, en `lugares.js` |
| Ambiente | El ánimo de la mani | `ambient` |
| Conciencia local | Cuánto apoya el barrio | `local` |
| Repercusión | Cuánto se habla de la mani fuera | `media` |
| Tensión | Lo cerca que está la policía de cargar | `tension` |
| Cordón | Línea policial que cierra el paso | `cordon` |
| Carga | Avance de la policía contra la mani | `charge` |
| Tramo | Parte del recorrido con nombre propio. En el código se llama `zones` y no es una zona de la mani | `zones` |

## Jugar en compañía

| Palabra | Significa | En el código |
|---|---|---|
| Convocatoria | Una mani o campaña que se juega entre varias personas, con un código y un plazo | `convocatorias` |
| Jornada | Cada mani de una convocatoria. Se cierra cuando han jugado todos o vence el plazo | `jornada` |
| Huella | Lo que deja en la calle quien ya jugó y encuentra quien juega después | `huellas.js` |
| Portada común | El resultado de una jornada entre todos | `cerrarJornada` |

## Relacionado

- [Simulación](../tecnica/simulacion.md): cómo cambian estos valores.

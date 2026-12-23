---
titulo: Infiltrados
resumen: Cómo se esconde un agente en un bloque, qué pistas deja, cuándo se le puede señalar y qué cuesta equivocarse.
estado: en-curso
actualizado: 2026-12-23
codigo: [src/infiltrado.js]
skills: [ampliar-infiltrados]
---
# Infiltrados

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Policía](INDICE.md)

**Contenido**

- [Quién es](#quién-es)
- [Las pistas](#las-pistas)
- [La conversación](#la-conversación)
- [Qué hace si nadie la busca](#qué-hace-si-nadie-la-busca)
- [Señalar](#señalar)
- [Datos para la pantalla](#datos-para-la-pantalla)
- [Límites](#límites)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Una persona infiltrada es un agente que marcha dentro de un bloque como una más. Se la descubre reuniendo tres pistas distintas sobre ella y señalándola; entonces se marcha. Las reglas están en `src/infiltrado.js` y funcionan en el juego. La conversación muestra las pistas reunidas.

## Quién es

Hay una como máximo por partida, en el bloque que indica el campo `infiltrado` del nivel. La elige `infiltrar` al empezar: nunca es alguien con nombre propio, ni quien lleva un grupo, ni alguien de la gente de quien juega. Puede haberse hecho un hueco en otro grupo.

## Las pistas

`PISTAS` guarda todas las pistas como datos. Cada persona infiltrada tiene una de cada tipo.

| Tipo | Cómo se consigue |
|---|---|
| Aspecto | Fijándose |
| Conducta | Fijándose, o estando cerca cuando avisa a la policía |
| Inventario | Fijándose. Cambia de verdad lo que lleva encima |
| Conversación | Hablando con ella |

Algunas pistas son comunes: también las tiene gente inocente. Nadie inocente reúne bastantes para ser señalado, así que una o dos pistas no significan nada y tres de la misma persona son una prueba. Quien no tiene nada sospechoso ofrece un detalle tranquilizador.

Las demás personas del bloque ayudan: al hablar con ellas pueden contar si quien pregunta cosas raras va más adelante o más atrás. En la calle también se nota que la persona infiltrada no canta.

La pista `botas` se puede dibujar: `aspecto(id, tipo, {botas: true})`, de `src/figura.js`, pone el calzado de la policía. Se pide solo si `rasgos(s, persona)` incluye `botas`. Mientras no lo pida quien compone la escena, esa pista solo se lee al fijarse.

## La conversación

Al acercarse a alguien del bloque y hablar, con la tecla o con un toque, se abre la charla.

| Opción | Efecto |
|---|---|
| Hablar | La conversación normal, o una pregunta que delata |
| Fijarse | Una pista de lo que se ve. Solo una por acercamiento |
| Señalar | Descubre a la persona, si hay tres pistas |

Después de contestar, la persona infiltrada se aparta unos metros.

## Qué hace si nadie la busca

- **Avisa a la policía** cada cierto tiempo y sube la tensión.
- **Provoca.** Anima en voz alta a quemar algo. Si alguien se acerca enseguida, se calla. Si no, arde un contenedor cercano, una sola vez por partida, o se insulta a los agentes. Suben la tensión y baja el apoyo del barrio.
- **No la detienen.** Si un agente la para, la suelta sin pedirle nada.

## Señalar

Con tres pistas, se quita la capucha y se va hacia los furgones. Baja la tensión y sube el ambiente. Nadie la toca: el juego no ofrece agredirla.

Sin las tres pistas el bloque no te sigue. Baja el ambiente, la persona se enfada durante un minuto y, si es inocente, pasa miedo. Repetir el error también sube la tensión. La respuesta es la misma acierte o no, para que señalar al azar no sirva de prueba.

![Conversación con tres pistas reunidas, con la mani andando debajo](../capturas/policia/infiltrado-charla.jpg)

## Datos para la pantalla

- `pistasDe(s, persona)` devuelve las pistas reunidas, con tipo y texto.
- `sospecha(s, persona)` devuelve cuántas hay, cuántas hacen falta y si ya es seguro.

## Límites

Suposición: el número de pistas, los tiempos y los costes son una primera propuesta, pendiente de que juegue una persona.

## Relacionado

- [Trato](../personas/trato.md): quién está disponible para hablar.
- [Reparto de módulos](../tecnica/reparto-de-modulos.md): cómo lo llama la simulación.
- [Decisiones](../vision/decisiones.md)

---
titulo: Plan del editor
resumen: Qué partes del editor están construidas, qué falta y de qué depende.
estado: en-curso
actualizado: 2026-12-23
codigo: []
skills: []
---
# Plan del editor

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Editor](INDICE.md)

**Contenido**

- [Fases](#fases)
- [Lo que falta en el juego](#lo-que-falta-en-el-juego)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Crear, marcar la ruta en una ciudad real, revisar, jugar y compartir por código o archivo ya funciona. Publicar funciona con el servidor local. Falta que el juego esté en internet, que depende del multijugador.

## Fases

| Fase | Qué incluye | Situación |
|---|---|---|
| 1. Formato | Manis y objetivos como datos, validación y pruebas | Hecha |
| 2. Manis | El mapa, la fila de bloques, las fichas y la revisión | Hecha |
| 3. Campañas | Orden, grupo por paso, avance y copia propia | Hecha |
| 4. Integración | Entrada desde la portada, partida y vuelta | Hecha |
| 5. En compañía | Publicar y que cada persona lleve un grupo | El botón «Publicar» da un enlace que otra persona puede abrir, probado con el servidor local. Lo demás está en el [plan del multijugador](../multijugador/plan.md) |
| 6. Mapa real | Marcar la ruta sobre el mapa de una ciudad y generar de ahí las calles y los cruces | Hecha, con València, Madrid y Barcelona. Los datos se explican en [Formato de los mapas](../mundo/formato-de-mapas.md) |
| 7. Editor visual | El mapa como centro, la vista previa de la calle y respuesta inmediata a cada cambio | Hecha, a falta de que Santiago la vea. La descripción de las calles con Gemini está preparada en el editor y sin conectar |
| 8. Uso real | Que Santiago cree una mani y la pruebe en un móvil de verdad | Pendiente |

## Lo que falta en el juego

- Mostrar el texto que la campaña cuenta antes de cada mani.
- Abrir en el editor las misiones de la campaña principal como plantilla. Para eso, sus objetivos tienen que pasar a datos.

## Relacionado

- [Diseño del editor](diseno.md)
- [Formato de una mani](formato.md)

---
titulo: Zonas de la mani
resumen: Cabeza, cuerpo y cola: qué hay en cada una, cómo se mueven y cómo se cargan miles de personas sin dibujarlas todas.
estado: hecho
actualizado: 2026-12-22
codigo: [src/sim.js]
skills: []
---
# Zonas de la mani

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Manifestación](INDICE.md)

**Contenido**

- [Qué hay en cada zona](#qué-hay-en-cada-zona)
- [Cómo se cargan](#cómo-se-cargan)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

La mani es una columna de bloques. La cabeza marca el paso, el cuerpo la sigue y la cola la cierra. Se salta de una zona a otra desde el mapa.

## Qué hay en cada zona

| Zona | Bloques | Qué pasa si se para |
|---|---|---|
| Cabeza | La cabecera, con la pancarta grande | Se para la mani entera |
| Cuerpo | Batucada, vecindario, familias, escuelas, estudiantes, sindicato y gigantes | Se abre un hueco delante |
| Cola | Bloque tapado, quienes llegan por el directo y cuidados | Queda expuesta a los furgones |

Un hueco de más de nueve metros, si dura, permite a la policía cortar la mani. Se cuenta en [Táctica policial](../policia/tactica.md).

## Cómo se cargan

De cada bloque se guarda siempre un resumen: dónde está, cuánta gente lleva, qué canta y cuánta energía tiene. Las personas solo existen cuando su bloque está cerca de la cámara o de quien se maneja. Al alejarse se descargan, y se recuerda lo que les ha pasado: lo que han contado, sus heridas y sus objetos.

La distancia de carga es `WINDOW`, en `sim.js`. `sync` carga y descarga. La orden `zona` prepara el bloque de destino antes de saltar.

## Relacionado

- [Bloques](bloques.md)
- [Simulación](../tecnica/simulacion.md)
- [Dibujo en WebGL](../tecnica/dibujo-webgl.md)

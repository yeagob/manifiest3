---
name: ampliar-bloques
description: Añadir o cambiar un tipo de bloque de la manifestación de Manifiest (batucada, sindicato, maestros...), sus consignas o los bloques que lleva una mani. Úsala siempre que se hable de una facción, un colectivo o un grupo nuevo.
---

# Ampliar bloques

Todas las órdenes se ejecutan desde `D:\Projects\Manifiest 2\manifest3`. El código no lleva comentarios.

## Pasos

1. **Tipo.** Añádelo a `KINDS`, en `src/gente.js`: `name`, `sector`, dos consignas propias en `chants` y `about`. Las consignas son inventadas, cortas y sin nombrar partidos ni personas reales.
2. **Gente.** Si tiene oficios, edades o motivos propios, amplía `JOBS` y `make` en el mismo archivo.
3. **Objetos.** Añade su fila a `DOTACION`, con la skill `ampliar-objetos`.
4. **Aspecto.** Añade su fila a `TIPOS`, con la skill `tipos-de-personaje`. Sin ella el dibujo falla.
5. **Personas con historia.** Dos como mínimo, en `src/cast.js`, con miedo, motivo y tres recortes de vida. Se emparejan entre sí.
6. **Algo que solo sepa hacer ese grupo.** Con la skill `ampliar-acciones`.
7. **Dónde sale.** En los bloques de una misión de `src/levels.js` y en la mani final. Un bloque con `off:true` no está al empezar; con `trae:{k,n,text}` llega cuando se repite `n` veces el hecho `k`.
8. **Documento.** Amplía `docs/manifestacion/bloques.md`.

## Comprobar

1. `npm test`.
2. `node build.mjs`, que falla si se importa un nombre que no se exporta. Cada `export const` declara un solo nombre.
3. Abre `Jugar.html` y pruébalo con ratón y con pantalla de móvil. Con `Jugar.html#qa` hay un objeto `qa` para ir directo a una misión: `qa.mision('papel')`.
4. Documenta con la skill `documentacion`.

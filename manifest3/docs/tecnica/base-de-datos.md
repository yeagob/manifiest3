---
titulo: Base de datos
resumen: Qué base de datos gratuita conviene al multijugador en Vercel, comparada con las demás, y por qué.
estado: propuesta
actualizado: 2026-12-22
codigo: []
skills: []
---
# Base de datos

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Técnica](INDICE.md)

**Contenido**

- [Por qué no puede estar en Vercel](#por-qué-no-puede-estar-en-vercel)
- [Comparación de capas gratuitas](#comparación-de-capas-gratuitas)
- [Por qué Turso](#por-qué-turso)
  - [El riesgo](#el-riesgo)
- [Lo que da Vercel gratis](#lo-que-da-vercel-gratis)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

La base de datos es **Turso**, elegida por Santiago el 22 de diciembre de 2026. Es SQLite alojado. Vercel no puede guardar la base de datos en su propio disco, y Turso es lo más parecido: en el ordenador de Santiago es un archivo local y en internet es la misma base de datos con las mismas consultas. Si Turso cambiara, la alternativa es **Neon**.

Los datos se consultaron en las páginas oficiales el 22 de diciembre de 2026. La base en uso está descrita en [Publicar en internet](publicar-en-internet.md).

## Por qué no puede estar en Vercel

[Vercel lo dice de forma expresa](https://vercel.com/kb/guide/is-sqlite-supported-in-vercel): una base de datos en archivo, como SQLite, no conserva los datos en sus funciones. El disco es de solo lectura, y la carpeta temporal pertenece a cada copia de la función y se pierde cuando esta se para. Vercel recomienda conectar una base de datos externa.

Vercel sí tiene un almacén propio de archivos, Blob, con [1 GB y 2.000 operaciones de escritura al mes](https://vercel.com/docs/vercel-blob/usage-and-pricing). No sirve como base de datos: no hace consultas y dos personas que guarden a la vez se pisarían.

## Comparación de capas gratuitas

| | Turso | Neon | Supabase | Upstash Redis |
|---|---|---|---|---|
| Tipo | SQLite | Postgres | Postgres | Clave y valor |
| Espacio | 5 GB | 1 GB por proyecto | 500 MB | 250 MB |
| Uso al mes | 500 millones de filas leídas y 10 millones escritas | 100 horas de cómputo y 5 GB de salida | 5 GB de salida | 500.000 órdenes y 10 GB |
| Si no se usa | No se menciona ninguna pausa | Se duerme a los 5 minutos y despierta sola en décimas de segundo | Se pausa tras una semana y hay que reactivarla | No lo indica |
| Al pasarse | Se bloquea hasta subir de plan | Se suspende hasta el mes siguiente | No lo indica | No lo indica |
| Tarjeta | No | No | No lo indica | No lo indica |
| Probar en el propio ordenador | Igual, con el SQLite que trae Node | Hace falta instalar Postgres o un sustituto | Hace falta Docker | Hace falta un sustituto |

Fuentes: [Turso](https://turso.tech/pricing), [Neon](https://neon.com/docs/introduction/plans), [Supabase](https://supabase.com/pricing) y [Upstash](https://upstash.com/pricing/redis).

## Por qué Turso

- **Es la misma base de datos en casa y en internet.** Lo que se prueba en local es lo que se publica.
- **Es la que más espacio y uso regala**, y aquí se guardan textos pequeños.
- **No necesita ninguna dependencia.** Se consulta con peticiones HTTP normales, documentadas en su [referencia](https://docs.turso.tech/sdk/http/reference).

### El riesgo

[Supabase anunció la compra de Turso](https://turso.tech/blog/turso-is-joining-supabase) el 2 de octubre de 2026. El anuncio asegura que el servicio continúa y no da fecha de cierre, pero la capa gratuita podría cambiar. Por eso todas las consultas pasan por un solo archivo, `servidor/base.mjs`, y usan SQL corriente: pasar a Neon sería escribir otra conexión y copiar los datos.

Si se prefiere no asumir ese riesgo, Neon es la mejor segunda opción: se instala desde el propio Vercel y no se pausa por falta de uso.

## Lo que da Vercel gratis

El plan [Hobby](https://vercel.com/docs/plans/hobby) incluye al mes un millón de llamadas a funciones, 4 horas de CPU activa y 100 GB de transferencia. No cobra excesos: si se supera un límite, se para. Las tareas programadas solo pueden correr [una vez al día](https://vercel.com/docs/cron-jobs/usage-and-pricing), así que el juego no depende de ellas. Está pensado para uso personal y no comercial; si el juego llegara a cobrar, habría que revisarlo.

## Relacionado

- [Publicar en internet](publicar-en-internet.md)
- [API del multijugador](api-del-multijugador.md)
- [Plan del multijugador](../multijugador/plan.md)

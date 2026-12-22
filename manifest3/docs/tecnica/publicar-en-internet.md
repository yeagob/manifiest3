---
titulo: Publicar en internet
resumen: Qué cuentas hacen falta y qué pasos siguen para poner el juego en Vercel con Turso.
estado: propuesta
actualizado: 2026-12-22
codigo: []
skills: [ampliar-multijugador]
---
# Publicar en internet

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Técnica](INDICE.md)

**Contenido**

- [Cuentas y claves](#cuentas-y-claves)
- [Pasos, cuando lo pida](#pasos-cuando-lo-pida)
- [Qué se sube](#qué-se-sube)
- [Sin comprobar](#sin-comprobar)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

No se ha publicado nada. Se despliega solo cuando Santiago lo pide. Los pasos salen de la documentación oficial, consultada el 22 de diciembre de 2026, y no se han probado.

## Cuentas y claves

Santiago ya tiene cuenta de Vercel, con el plan gratuito Hobby, y ha dejado una clave en `manifest3/.env`, con el nombre `VERCEL_TOKEN`. El 22 de diciembre de 2026 se comprobó que es válida, solo leyendo. Con ella no hace falta iniciar sesión.

- La clave no se escribe en ningún otro archivo, orden, mensaje ni captura. La herramienta de Vercel la lee de la variable de entorno.
- `.env` no se sube ni a Vercel ni al repositorio.
- Turso se añade desde Vercel. Puede que Santiago tenga que aceptar antes sus condiciones en la web.

## Pasos, cuando lo pida

En esa cuenta ya hay un proyecto llamado `manifiest2`, que no se toca. Este necesita uno nuevo, por ejemplo `manifiest3`. Desde `manifest3`, con `VERCEL_TOKEN` cargada en el entorno:

1. `npx vercel link` crea el proyecto nuevo y lo une a esta carpeta, sin subir el juego. Hay que comprobar el nombre antes de aceptar.
2. `npx vercel install tursocloud` añade [Turso desde Vercel](https://vercel.com/marketplace/tursocloud). Hay que elegir el plan gratuito y una región europea si la ofrece. Deja puestas `TURSO_DATABASE_URL` y `TURSO_AUTH_TOKEN`, las dos que lee `servidor/base.mjs`.
3. `npx vercel deploy --dry` enseña qué archivos se subirían.
4. `npx vercel --prod` publica. El [primer despliegue de un proyecto](https://vercel.com/docs/cli/deploy) siempre es el definitivo, aunque no se ponga `--prod`.
5. Comprobar con dos dispositivos en redes distintas que se comparte una mani.

Las tablas se crean solas con la primera petición. Quien tenga la dirección podrá abrir el juego.

## Qué se sube

`.vercelignore` deja pasar solo `api`, `servidor`, `src`, `Jugar.html`, `package.json` y `vercel.json`. No se suben `.env`, la documentación, las pruebas ni `datos`, que tiene las partidas de este ordenador. En la dirección pública solo se puede abrir el juego y la API.

Las partidas de prueba no pasan a internet: allí se empieza con la base vacía.

## Sin comprobar

- Que la base que crea Vercel responda como la imitación con la que se ha probado.
- Qué regiones europeas ofrece Turso.
- Si Vercel pide iniciar sesión para ver algunas direcciones. Según su [documentación](https://vercel.com/docs/deployment-protection), la dirección principal de producción queda fuera de esa protección.

## Relacionado

- [Base de datos](base-de-datos.md)
- [API del multijugador](api-del-multijugador.md)
- [Plan del multijugador](../multijugador/plan.md)

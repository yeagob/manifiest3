---
titulo: Publicar en internet
resumen: Qué cuentas hacen falta y qué pasos siguen para poner el juego en Vercel con Turso.
estado: en-curso
actualizado: 2026-12-23
codigo: [servidor/publicar.mjs]
skills: [ampliar-multijugador]
---
# Publicar en internet

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Técnica](INDICE.md)

**Contenido**

- [Cuenta, proyecto y clave](#cuenta-proyecto-y-clave)
- [Publicar una versión](#publicar-una-versión)
- [La base de datos](#la-base-de-datos)
- [Qué se sube](#qué-se-sube)
- [Sin comprobar](#sin-comprobar)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El juego está publicado en **[manifiest3.vercel.app](https://manifiest3.vercel.app)** desde el 23 de diciembre de 2026, en la capa gratuita de Vercel. «Jugar en compañía» usa allí una base de datos de Turso, también gratuita, que Santiago autorizó ese mismo día.

## Cuenta, proyecto y clave

La cuenta de Vercel es la de Santiago, con el plan gratuito Hobby. El proyecto se llama `manifiest3`. En la misma cuenta está `manifiest2`, que no se toca.

La clave está en `manifest3/.env`, con el nombre `VERCEL_TOKEN`. No se escribe en ningún otro archivo, orden, mensaje ni captura: la herramienta la lee de la variable de entorno.

## Publicar una versión

Solo cuando Santiago lo pide, y siempre desde una versión etiquetada en `main`:

1. Copia la versión a una carpeta temporal, para no subir cambios a medias: `git archive v0.4.2 manifest3`.
2. En esa copia, con `VERCEL_TOKEN` cargada en el entorno, únela al proyecto: `npx vercel link --yes --project manifiest3 --scope yeagobs-projects`.
3. Mira qué se subiría: `npx vercel deploy --dry --json`.
4. Publica: `npx vercel deploy --prod --yes`.
5. Abre la dirección en un navegador sin sesión de Vercel, en escritorio y en tamaño de móvil, y comprueba que no hay errores en la consola.

Vercel ejecuta `servidor/publicar.mjs`, que prepara la página. La API corre en Dublín, según `regions` en `vercel.json`.

## La base de datos

La base se llama `manifiest3`, está en Dublín y tiene el plan `starter`, de 0 $. Se añadió desde Vercel con `npx vercel integration add tursocloud --name manifiest3 --billing-plan starter --meta region=dub1 -e production --no-env-pull`, después de que Santiago aceptara las condiciones de Turso en la web. No hay que repetirlo en cada versión.

Vercel guarda `TURSO_DATABASE_URL` y `TURSO_AUTH_TOKEN` en el proyecto, solo para producción. Las tablas se crean solas con la primera petición.

Si al publicar falta alguna de las dos, `servidor/publicar.mjs` marca la página con `data-compania="no"`. Entonces el menú no enseña «Jugar en compañía», el editor no ofrece «Publicar» y los enlaces `#mani=` abren el menú.

## Qué se sube

`.vercelignore` deja pasar solo `api`, `servidor`, `src`, `Jugar.html`, `package.json` y `vercel.json`. No se suben `.env`, la documentación, las pruebas ni `datos`, que tiene las partidas de este ordenador. En la dirección pública solo se puede abrir el juego y la API.

Las partidas de prueba no pasan a internet: allí se empieza con la base vacía.

## Sin comprobar

- El juego publicado en un móvil de verdad.

La dirección principal se abre sin iniciar sesión. Las direcciones propias de cada despliegue sí piden la cuenta de Santiago.

## Relacionado

- [Base de datos](base-de-datos.md)
- [API del multijugador](api-del-multijugador.md)
- [Plan del multijugador](../multijugador/plan.md)

---
titulo: Publicar en internet
resumen: Qué cuentas hacen falta y qué pasos siguen para poner el juego en Vercel con Turso.
estado: en-curso
actualizado: 2026-12-24
codigo: [servidor/publicar.mjs, vercel.json]
skills: [ampliar-multijugador, control-de-versiones]
---
# Publicar en internet

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Técnica](INDICE.md)

**Contenido**

- [Cuenta, proyecto y clave](#cuenta-proyecto-y-clave)
- [Qué rama despliega](#qué-rama-despliega)
- [Publicar una versión](#publicar-una-versión)
- [Enseñar develop](#enseñar-develop)
- [La base de datos](#la-base-de-datos)
- [Qué se sube](#qué-se-sube)
- [Sin comprobar](#sin-comprobar)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

El juego está publicado en **[manifiest3.vercel.app](https://manifiest3.vercel.app)** desde el 23 de diciembre de 2026, en la capa gratuita de Vercel. «Jugar en compañía» usa allí una base de datos de Turso, también gratuita, que Santiago autorizó ese mismo día.

## Cuenta, proyecto y clave

La cuenta de Vercel es la de Santiago, con el plan gratuito Hobby. El proyecto se llama `manifiest3`. En la misma cuenta está `manifiest2`, que no se toca.

La clave está en `manifest3/.env`, con el nombre `VERCEL_TOKEN`. No se escribe en ningún otro archivo, orden, mensaje ni captura: la herramienta la lee de la variable de entorno.

## Qué rama despliega

`git.deploymentEnabled`, en `vercel.json`, apaga los despliegues de todas las ramas menos `main`. Vercel aplica [las reglas de la propia rama](https://vercel.com/docs/project-configuration/git-configuration), y despliega si alguna de las que coinciden lo permite.

Santiago unió el proyecto `manifiest3` a `yeagob/manifiest3` el 24 de diciembre de 2026. En sus ajustes, «Root Directory» es `manifest3` y la rama de «Production» es `main`. Sin ese directorio, Vercel no encuentra `vercel.json` ni compila el juego.

## Publicar una versión

Se publica sola al fusionar en `main`. GitHub enseña el resultado junto al commit, con el nombre «Vercel».

Si falla, la dirección pública sigue con la versión anterior. El motivo está en el registro de compilación, en Vercel. Una vez resuelto, se relanza con «Redeploy», en el menú de ese despliegue, o al fusionar el arreglo en `main`. Un despliegue fallido no cuenta como versión: se repite con el mismo número, y la etiqueta se pone cuando sale bien.

También se puede publicar a mano, desde una versión de `main`:

1. Copia la versión a una carpeta temporal, para no subir cambios a medias: `git archive origin/main manifest3`.
2. En esa copia, con `VERCEL_TOKEN` cargada en el entorno, únela al proyecto: `npx vercel link --yes --project manifiest3 --scope yeagobs-projects`.
3. Mira qué se subiría: `npx vercel deploy --dry --json`.
4. Publica: `npx vercel deploy --prod --yes`.

En los dos casos, abre después la dirección en un navegador sin sesión de Vercel, en escritorio y en tamaño de móvil. Comprueba que la portada enseña la versión nueva y que no hay errores en la consola.

Vercel ejecuta `servidor/publicar.mjs`, que prepara una página por idioma, con sus [textos y miniaturas](buscadores-y-miniaturas.md). La API corre en Dublín, según `regions` en `vercel.json`.

## Enseñar develop

Solo cuando Santiago lo pide. Son los mismos pasos a mano, con `git archive origin/develop manifest3` y `npx vercel deploy --yes`, sin `--prod`. Da una dirección propia, que pide la cuenta de Santiago, y no cambia la pública. Sale sin «Jugar en compañía», porque la base de datos es solo de producción.

## La base de datos

La base se llama `manifiest3`, está en Dublín y tiene el plan `starter`, de 0 $. Se añadió desde Vercel con `npx vercel integration add tursocloud --name manifiest3 --billing-plan starter --meta region=dub1 -e production --no-env-pull`, después de que Santiago aceptara las condiciones de Turso en la web. No hay que repetirlo en cada versión.

Vercel guarda `TURSO_DATABASE_URL` y `TURSO_AUTH_TOKEN` en el proyecto, solo para producción. Las tablas se crean solas con la primera petición.

Si al publicar falta alguna de las dos, `servidor/publicar.mjs` marca la página con `data-compania="no"`. Entonces el menú no enseña «Jugar en compañía», el editor no ofrece «Publicar», no sale el bichito de las opiniones y los enlaces `#mani=` abren el menú.

Cómo leer lo que hay en la base, desde un ordenador o desde la nube, está en [Opiniones](opiniones.md#leerlas).

## Qué se sube

`.vercelignore` nombra lo que no se sube: `.env`, la documentación, las pruebas, los mapas, los recortes, la música y `datos`, que tiene las partidas de este ordenador. Se nombra lo que se quita, y no lo que se deja, para que valga igual si las reglas se leen desde `manifest3` o desde la raíz del repositorio. En la dirección pública solo se puede abrir el juego, la API y lo que leen buscadores y redes: los iconos y miniaturas de `web`, `robots.txt`, `sitemap.xml` y los manifiestos de instalación.

Las partidas de prueba no pasan a internet: allí se empieza con la base vacía.

## Sin comprobar

- El juego publicado en un móvil de verdad.

La dirección principal se abre sin iniciar sesión. Las direcciones propias de cada despliegue sí piden la cuenta de Santiago.

## Relacionado

- [Ramas y versiones](../produccion/ramas-y-versiones.md)
- [Base de datos](base-de-datos.md)
- [API del multijugador](api-del-multijugador.md)
- [Plan del multijugador](../multijugador/plan.md)

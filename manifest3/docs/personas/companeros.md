---
titulo: Compañeros
resumen: Cómo deciden por sí mismos los miembros del grupo cuando no los manejas, según su carácter, sus miedos y sus motivos.
estado: hecho
actualizado: 2026-12-22
codigo: [src/companeros.js, src/caracter.js, src/voces.js]
skills: [ampliar-companeros]
---
# Compañeros

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../INDICE.md) › [Personas](INDICE.md)

**Contenido**

- [Quiénes son](#quiénes-son)
- [Carácter](#carácter)
- [Cómo deciden](#cómo-deciden)
- [Qué hacen](#qué-hacen)
- [Límites](#límites)
- [Estado y coste](#estado-y-coste)
- [Cómo se añade otro comportamiento](#cómo-se-añade-otro-comportamiento)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

Los compañeros son la gente de tu grupo que no estás manejando. Cada uno decide por su cuenta qué hacer, según cómo es y lo que pasa a su alrededor: se aleja de los cascos, acompaña a quien duda, pega un cartel, hace una foto y la comparte. Es la IA fuerte del juego. El resto de la mani tiene una más sencilla, en [Grupos autónomos](../manifestacion/grupos-autonomos.md).

La IA son reglas que corren en el propio dispositivo. No usa ningún servicio externo.

## Quiénes son

- La pandilla de la persona que manejas.
- La gente con nombre propio de los bloques que lleva tu misión. En la mani final, la de tu bloque.

Como mucho, los que diga `MAXIMO`. Al pasar a manejar a otra persona, la que dejas empieza a decidir sola y la que tomas suelta lo que hacía. Suposición: Santiago ha pedido una IA fuerte para «los miembros del grupo», y esta es la lectura de quién es el grupo.

## Carácter

`caracter(p)` saca seis rasgos de los datos que cada persona ya tiene:

| Rasgo | Sale sobre todo de | Se nota en |
|---|---|---|
| Arrojo | Valor | Aguantar una carga, ir hacia quien detienen, pintar |
| Compromiso | Activismo | Repartir, pegar carteles, decir dónde está la mani |
| Cuidado | Marchar por la gente, ser de la cola | Acompañar, levantar a quien cae, no publicar fotos delicadas |
| Sociable | Miedo a la soledad o a la multitud | Charlar, hacerse selfis |
| Expresivo | Edad, ser influencer | Hacer fotos y escribir |
| Juego | Infancia, juventud, batucada | Bailar, pintar con tiza |

Cada uno lleva además una parte propia de la persona, siempre la misma. Arrojo y compromiso cambian durante la partida, porque valor y activismo cambian.

## Cómo deciden

1. Cada par de segundos miran qué pueden hacer.
2. Cada opción vale más o menos según su carácter, su miedo, su motivo y el momento.
3. Eligen la que más les apetece, con un poco de azar. Si ninguna les convence, siguen andando. Cuanto más tiempo llevan sin hacer nada, más fácil es que se animen.
4. Van, lo hacen y vuelven a su sitio.

El miedo y la ayuda interrumpen lo demás.

## Qué hacen

| Comportamiento | Cuándo |
|---|---|
| Apartarse | Empieza a asustarse, o hay una carga cerca. Cada miedo lleva a un sitio: al centro si son los uniformes, al borde si es la apretura, lejos del humo o con los suyos |
| Arropar | Alguien del grupo duda |
| Auxiliar | Alguien ha caído |
| Rodear | Están deteniendo a alguien. Ayuda a reunir a las tres personas que hacen falta |
| Fotografiar y compartir | Ve algo que merece una foto. Le atrae más lo que toca su motivo. Elige la red, y puede guardarse la foto si compromete a alguien |
| Escribir | Tiene algo que decir y nadie lo ha dicho ya |
| Charlar | Tiene cerca a su persona de confianza |
| Descansar | No puede más y el bloque está parado |
| Bailar, repartir, pegar carteles, pintar, dibujar con tiza | Le va, y lleva lo necesario |

Quien teme salir en la prensa y el bloque tapado no hacen fotos ni publican. Las criaturas tampoco.

Si has pedido a tu gente que te siga, solo hacen fotos y escriben.

## Límites

- **No juegan por ti.** Nada de lo que hacen cuenta como hecho ni completa un objetivo.
- **Arropar no resuelve la duda.** Da más tiempo, una vez por persona cada minuto y medio. Escuchar sigue siendo cosa tuya.
- **Auxiliar levanta a quien ha caído**, salvo en la misión de cuidados mientras ese es el objetivo.
- **No agotan los objetos.** Siempre dejan al menos una unidad.
- **No te llenan de avisos.** Las fotos y los textos tienen una espera común a todo el grupo.
- **No atacan locales.** Eso lo decide solo quien juega.
- No se alejan más de `CORREA` metros de donde estaban.

## Estado y coste

El estado cabe en `s.companeros` y se guarda con la partida. El azar sale de `rnd(s)`, así que la misma semilla da las mismas decisiones. `intencion(s, id)` dice qué está haciendo cada cual.

Medido en Node, en el equipo de desarrollo: unas centésimas de milisegundo por paso, también en la mani final. Falta medirlo en un móvil.

`tests/companeros.test.js` comprueba estos límites.

## Cómo se añade otro comportamiento

Con la skill [ampliar compañeros](../../../.claude/skills/ampliar-companeros/SKILL.md).

## Relacionado

- [Reparto](reparto.md): de dónde salen el valor, el miedo y el motivo.
- [Comunicar en redes](../acciones/comunicar-en-redes.md): cómo te llega lo que comparten.
- [Simulación](../tecnica/simulacion.md)

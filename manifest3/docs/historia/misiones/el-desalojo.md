---
titulo: El desalojo
resumen: Misión de disturbios ante la imprenta: cuatro cargas, tres maneras de responder y una portada que cuenta qué se salvó.
estado: hecho
actualizado: 2026-12-24
codigo: [src/desalojo.js, tests/desalojo.test.js]
skills: [ampliar-misiones, ampliar-policia]
---
# El desalojo

<!-- navegacion:inicio -->

Estás en: [Documentación de Manifiest](../../INDICE.md) › [Historia](../INDICE.md) › [Misiones](INDICE.md)

**Contenido**

- [Cómo transcurre](#cómo-transcurre)
- [Las tres decisiones](#las-tres-decisiones)
- [Qué hay en la calle](#qué-hay-en-la-calle)
- [Quien tiene miedo](#quien-tiene-miedo)
- [Qué se ve](#qué-se-ve)
- [La cámara](#la-cámara)
- [La portada](#la-portada)
- [Límites](#límites)
- [Relacionado](#relacionado)

<!-- navegacion:fin -->

La policía viene a cerrar la imprenta y vosotros estáis delante. El disturbio llega siempre, así que sirve para probar cómo se viven los disturbios. Dura algo más de dos minutos y está en la lista de misiones, en «Para probar».

## Cómo transcurre

1. **El aviso.** Hay unos veinte segundos para reunir a tu gente. La tensión sube sola hasta pasar de la marca de disturbio y los furgones doblan la esquina.
2. **Cuatro cargas**, con un respiro entre una y otra para levantar a quien ha caído y sacar a quien tiene miedo. Los agentes [cierran la línea, avanzan a la vez](../../policia/tactica.md#cómo-es-una-carga) hasta la puerta y vuelven a su sitio. En los respiros mantienen la línea y no entran a por nadie, salvo que hayan visto un delito.
3. **El final.** Si la puerta aguanta las cuatro, los furgones se marchan. Si cede, la policía entra, se lleva a quien tiene más cerca y la imprenta se cierra.

Aquí la mani no avanza: se guarda una puerta. La primera frase lo dice, «¡Vamos!» no sale en «Pedir» y el [mapa](../../interfaz/mapa.md) no enseña una ruta, sino «VUESTRA PUERTA» y el camino a la salida. La tensión no baja de la marca de disturbio en toda la misión y no llega la carga automática que hay en las demás.

## Las tres decisiones

| Decisión | Qué se gana | Qué cuesta |
|---|---|---|
| Aguantar en la puerta | Tu grupo, pegado a la puerta, la hace resistir mucho más. También ayuda sentarse y que la mani cante a una | No estás donde hay miedo ni donde está el banco. En cada carga, los agentes intentan llevarse a algunas de las personas sentadas |
| Ir contra el Banco Ladrillo, que se queda con el local | Romperlo aleja a media fila durante un rato. Quemarlo, durante más | Tensión, apoyo del barrio y la portada. La puerta se queda sin tu grupo |
| Sacar a quien tiene miedo | Esa persona vuelve a casa segura | Tiempo lejos de la puerta |

Nadie obliga a elegir solo una. Las cifras están al principio de `desalojo.js`.

Los bots de prueba dan una idea del equilibrio. Quien defiende la puerta y atiende a la gente llega al final con cerca de un quinto de la puerta. Quien va primero a por el banco llega justo. Quien solo se dedica a sacar gente pierde la imprenta, y quien no hace nada también, con más detenciones. Falta que lo juegue una persona.

## Qué hay en la calle

Cerca de la puerta hay contenedores, palés, papeleras, vallas de obra y escombros de los que coger piedras. A los dos lados hay un muro libre donde pintar o pegar carteles. Todo se usa [pinchando encima](../../interfaz/cosas-de-la-calle.md), sin tener que avanzar.

El grupo de Eli lleva entre todos el mechero, el líquido inflamable y el espray. Si quien se maneja no lleva lo que hace falta, el botón dice quién sí, como «Quemar con Leo».

## Quien tiene miedo

Antes de la primera carga y en cada una, algunas personas se quedan en blanco. Llevan la marca de duda y no se marchan solas. Si la línea las alcanza en una carga, caen o se las llevan. Hay dos salidas:

- **Escuchar**, como en cualquier mani. Si se acierta, se quedan.
- **Sacar de aquí.** Te siguen, hasta cuatro a la vez, a la calle lateral marcada con «Salida», a la izquierda de la imprenta.

## Qué se ve

Debajo del objetivo hay cuatro datos: cuánto aguanta la puerta, cómo está el banco, cuántas personas tienen miedo y cuántas están a salvo. Son los mismos en ordenador y en móvil. En un móvil en horizontal se esconde la frase de ayuda, como en las demás misiones, y los datos se quedan.

## La cámara

Lidia está en tu grupo con su cámara. Si nadie rompe nada delante de ella antes de la primera carga, la prensa cuenta que [empezó la policía](../quien-empezo.md). Si graba antes el banco roto o ardiendo, cuenta lo contrario. Que Lidia esté aquí es una propuesta de Claude.

## La portada

El titular depende de si la imprenta resiste, de si arde el banco y de cuánta gente falta. El texto cuenta qué pasó con la puerta y con el banco, cuántas personas de las que salieron durmieron en casa, cuántas salieron acompañadas, cuántas quedaron en el suelo y cuántas acabaron en comisaría.

## Límites

- Las criaturas no se pueden sacar, detener ni herir.
- Los golpes tiran a menos gente que en una carga corriente, porque aquí hay cuatro seguidas.
- Suposición: está fuera del tutorial porque sus cinco manis terminan con la imprenta a salvo. Santiago no ha dicho dónde va.

## Relacionado

- [Misiones por grupo](misiones-por-grupo.md)
- [Táctica policial](../../policia/tactica.md)
- [Locales](../../mundo/locales.md)
- [Capturas de historia](../../arte/galeria/historia.md)

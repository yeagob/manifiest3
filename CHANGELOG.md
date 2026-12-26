# Changelog

Qué ha cambiado en cada versión de Manifiest, de la última a la primera. Lo que ya está hecho y saldrá en la próxima está en [changelog.d](changelog.d/), un archivo por cambio. Cómo se escribe: [skill de changelog](.claude/skills/changelog/SKILL.md).

El 24 de diciembre de 2026 la numeración empezó de nuevo, así que la 0.0.1 alfa es posterior a la 0.4.2. Las secciones hasta la 0.0.1 alfa se han escrito después, a partir del historial.

## 0.0.4 alfa · 2026-12-26

### Elegir bando y campaña de la policía

- «Nueva partida» pregunta con quién se sale a la calle: con la mani o como la policía.
- La campaña de la policía tiene seis servicios, desde acompañar a diez personas hasta la orden de vaciar la imprenta.
- Antes de cada mani hay una preparación en la que se elige el objetivo, la actitud, el grado de fuerza y si se permiten «vitaminas».
- La policía se dirige por radio: los equipos responden a cada orden y llaman para preguntar qué hacen.
- Lo que se decide cambia la confianza de Delegación, la del barrio y el ánimo de los agentes, y pasa al servicio siguiente.
- En el último servicio se puede leer la orden, dar tiempo, sacar a la gente en brazos, empujar o pedir otro día.
- Las pantallas de la policía tienen iconos y dibujos de los agentes, el equipo y los vehículos.
- «El turno de Ferrer» se abre ahora al completar los servicios anteriores.

### La calle partida al elegir bando

- El fondo de la pantalla de elegir bando es una calle rasgada en dos: la mani de rojo a un lado y la policía de noche al otro.
- La pregunta va en una tira de papel rasgado, con la misma letra de cartel que «MANIFIEST!».
- «Volver» es una flecha de papel arriba a la izquierda.

### Danos tu opinión

- El bichito de la portada abre un panel para decir qué te parece el juego o explicar un problema. Se envía desde el propio juego, sin cuentas ni páginas de fuera.
- Propone solo dónde juegas y añade la versión del juego y el idioma. No envía quién eres.
- Las opiniones se guardan en la base de datos del juego y se revisan cada semana.

#### Al publicar

- No hay que cambiar la base de datos: la tabla nueva se crea sola con la primera petición.

### [#35](https://github.com/yeagob/manifiest3/issues/35) — README y guía de personajes

- El README está al día, y la guía «Herbert Marcuse» explica cómo dar a cada personaje sus motivos y sus ideas. Tiene su propia skill.

## 0.0.3 alfa · 2026-12-26

### Miniatura nueva al compartir

- Al pegar el enlace del juego en las redes sale la nueva imagen principal, en tonos rojos.

### Pantalla más despejada y mejor en el móvil

- La pancarta grande de arriba desaparece. El lema de la mani se lee en pequeño, encima del objetivo.
- Primera persona, menú y tiempo son tres botones pequeños, solo con icono, junto al mapa.
- «Pedir» es un megáfono rojo con tres rayitas. En el ordenador conserva el texto y la tecla G.
- La barra tiene cuatro huecos que se ven vacíos y se van llenando. Las teclas 1 a 4 son del hueco, y cada acción tiene su icono.
- La cara de quien manejas va siempre sobre su cabeza. Si queda fuera de la vista, espera en el borde y al tocarla la cámara vuelve.
- En pantallas táctiles hay una palanca para caminar, que corre al pasar el borde.
- Tocar a alguien entre la gente ya no falla porque se mueva o porque tenga un icono delante. Queda con el borde dorado.
- Con el móvil tumbado, todo lo de abajo cabe en una fila.

## 0.0.2 alfa · 2026-12-25

### Aceras con bordillo

- Las aceras tienen baldosas, bordillo, rígola y sumideros, y se cortan en los cruces.

### Armas y equipo de la policía

- En el modo policía, los equipos que las llevan pueden disparar pelotas de goma y lanzar gases a donde se apunta, con el ratón o con el dedo.
- Una pelota puede dar en la pierna o en un ojo, y el gas hace huir y levanta las sentadas.
- El casco, el escudo y la porra cuentan: sin ellos se aguanta y se hiere menos.
- Un agente que se queda solo entre la gente pierde la porra, el escudo y el casco.

### Una calle más ancha y más viva

- Todas las misiones tienen una acera ancha y una fila de aparcamiento detrás de la mani. Se puede subir a la acera, y los coches aparcados se rodean.
- Hay muchos más árboles, bocas de incendios, bancos y farolas.
- Las piedras salen de zonas en obras, con vallas, conos y arena.
- Los contenedores son de papel, resto, vidrio, envases y orgánica, y están más separados.
- Algunas personas pasean a su perro.

### Changelog por versión

- `CHANGELOG.md` dice qué ha cambiado en cada versión, con las anteriores ya escritas.
- Cada cambio se apunta en `changelog.d`, tenga issue o no, y pasa solo a su sección al cambiar el número de la versión.
- Skill nueva `changelog`, unida a las de Git Flow y control de versiones. Las pruebas avisan si falta la sección de una versión.

### Detener y custodiar en el modo policía

- Un equipo puede detener a quien ha tirado algo. Dos agentes van a por esa persona y se la llevan andando.
- Se elige tocando la calle dónde se agrupa a los detenidos. Allí esperan sentados, con agentes que los vigilan.
- Se pide un furgón, suben de uno en uno, hasta ocho, y se los lleva a comisaría. El turno no acaba mientras quede alguien detenido en la calle.
- Si la mani llega al lugar y hay pocos agentes, o si nadie vigila, los detenidos se van.

### Dos niveles de policía y coches con la mani

- Los agentes de diario llevan gorra y se les ve la cara. Los antidisturbios son más altos y llevan armadura de placas, casco con visera y escudo.
- Cada agente se ve con lo que lleva: sin casco si se lo han quitado, y con el lanzador en la mano si dispara pelotas o gases.
- Uno o varios coches de policía avanzan delante de la mani con las luces encendidas.
- La moto, los furgones antidisturbios y de detenidos, la ambulancia, el taxi y el reparto son ahora de cartón en 3D.
- Detrás de la mani vienen coches, taxis y furgonetas de reparto.

### Grupos, escuadrones y mapa de la policía

- Al mando de la policía, la cantidad de agentes, equipo y vehículos depende del tamaño de la mani, hasta 1.300 agentes en Barcelona y 1.000 en Madrid. Hay dos clases: agentes y antidisturbios.
- En las manis grandes se mandan escuadrones de 50 agentes o más; en las pequeñas, grupos pequeños.
- Antes de salir se crean los grupos, se decide qué llevan, dónde van y qué calles prohibidas cierran. Si una queda abierta, la gente se va por ella.
- «Mover» lleva un grupo a otro sitio por el mapa. Tarda, y puede encontrar atascos, obras, gente o contenedores cruzados.
- Hay dos misiones nuevas en «Desde el otro lado»: «Diez mil en Barcelona» y «Diez mil en Madrid».

### Idioma del navegador, buscadores y miniaturas

- El juego se abre en el idioma del enlace; si no lo lleva, en el elegido en Opciones, y si no, en el del navegador.
- Compartir envía el enlace en el idioma en que se juega.
- Cada idioma tiene su página para buscadores y su miniatura al compartirla.

### Registro de golpes y heridas

- La partida apunta cada golpe: a quién alcanza, quién lo da, con qué, en qué parte del cuerpo y cómo de grave es. Lo usarán los informes de heridos.

### Una historia más sencilla para la imprenta

- La imprenta cerró, los vecinos la recuperaron como centro cultural y ahora un banco la quiere comprar. Lo cuentan así la introducción, las misiones, las asambleas, las conversaciones y las portadas, en castellano y en inglés.
- Desaparecen Adela y su trama, y la de la antigua dueña.
- La gente cuenta lo que hace en la imprenta: talleres, teatro, conciertos y baile.
- Al ganar «La fila azul», el final es ahora «Al día siguiente»: la imprenta sigue abierta y hay baile.

### Informe de heridos

- La portada abre un informe con quién salió herido, policías y manifestantes: con qué, dónde, si es grave, si alguien lo grabó y si el agente pegó sin orden.
- Al acabar «El turno de Ferrer» se firma cuántos agentes heridos hay. Se puede mentir, y si la mentira es grande o hay un vídeo, la prensa lo cuenta.

### Vehículos y contenedores de cartón en 3D

- Los coches, la patrulla, el furgón, el camión del altavoz y los contenedores son maquetas de cartón con volumen.
- Desde el dron, en primera persona y en las fotos ya no giran hacia la cámara: se ve el techo, el morro o el costado que toca.
- Las luces de policía salen del techo del vehículo.

### Vehículos, luces y partículas de policía

- La policía trae coches patrulla y motos a las manis pequeñas, y furgones antidisturbios y de detenidos a las grandes. Detrás va una ambulancia.
- Las luces azules se encienden cuando sube la tensión o hay una carga, y alumbran la calle y a la gente.
- En «El turno de Ferrer», el botón «Luces» las enciende y las apaga.
- Hay partículas de papel para el gas, los disparos, los impactos, las chispas, el polvo y lo que se rompe.
- En la avenida esperan también taxis y furgonetas de reparto.

## 0.0.1 alfa · 2026-12-24

### Idiomas

- Todo el juego está en castellano y en inglés. Se cambia en Opciones, sin perder la partida ([17](https://github.com/yeagob/manifiest3/pull/17), [21](https://github.com/yeagob/manifiest3/pull/21), [28](https://github.com/yeagob/manifiest3/pull/28), [31](https://github.com/yeagob/manifiest3/pull/31)).

### Historia y misiones

- La imprenta es el centro cultural del barrio y un banco la reclama para venderla. Hay una asamblea nueva, «La noche en la sala», y un final, «Una semana después» ([22](https://github.com/yeagob/manifiest3/pull/22)).
- «El turno de Ferrer»: se juega una tarde al mando de la policía, con cuatro finales ([23](https://github.com/yeagob/manifiest3/pull/23)).
- La mitad de «Cuatro gatos» son mujeres, y la paridad es un principio de todas las manis ([11](https://github.com/yeagob/manifiest3/pull/11)).

### En la calle

- Las cosas de la calle se usan al pincharlas, también en primera persona, y pinchar en un objeto lo usa ([9](https://github.com/yeagob/manifiest3/pull/9)).
- Se puede pintar o pegar en los muros libres sin llevar material, coger piedras de los montones y lanzar apuntando, con la trayectoria a la vista ([20](https://github.com/yeagob/manifiest3/pull/20)).
- Al pinchar en alguien, su cara, su estado y sus cuatro barras salen en el panel de abajo. Pinchar en «Viene con» pasa a manejar a esa persona ([19](https://github.com/yeagob/manifiest3/pull/19)).
- La ruta se elige pulsándola en el plano ([12](https://github.com/yeagob/manifiest3/pull/12)).

### Policía y prensa

- La policía va detrás de la mani, a veces delante, y siempre deja salidas. Un aviso dice por dónde carga si ocurre lejos ([26](https://github.com/yeagob/manifiest3/pull/26)).
- Las cargas avisan antes, cada detención da unos segundos para reaccionar y la policía se contiene ante una cámara ([7](https://github.com/yeagob/manifiest3/pull/7)).
- Lo primero que graba la prensa decide de qué lado se pone ([7](https://github.com/yeagob/manifiest3/pull/7)).

### Fotos, vídeo y móvil

- Un dron vuela sobre la mani con el tiempo parado y hace fotos con seis filtros. La biblioteca, que sustituye a la hemeroteca, guarda portadas y fotos ([27](https://github.com/yeagob/manifiest3/pull/27)).
- Al terminar, un vídeo repasa los momentos de la mani ([27](https://github.com/yeagob/manifiest3/pull/27)).
- Se pueden compartir el juego, las fotos y las portadas ([16](https://github.com/yeagob/manifiest3/pull/16)).
- El móvil de los personajes tiene una sola red, Corrillo, y una pestaña de noticias. Se abre desde la primera mani ([9](https://github.com/yeagob/manifiest3/pull/9), [13](https://github.com/yeagob/manifiest3/pull/13)).

### Aspecto

- Los niños van en primera fila y con globo ([issue 2](https://github.com/yeagob/manifiest3/issues/2), [5](https://github.com/yeagob/manifiest3/pull/5)).
- Eli tiene un aspecto nuevo, hay más caras y peinados, y cada persona cambia de expresión ([6](https://github.com/yeagob/manifiest3/pull/6)).
- Los edificios tienen paredes laterales y no quedan rendijas entre ellos ([8](https://github.com/yeagob/manifiest3/pull/8)).

### Versiones y publicación

- La numeración empieza en la 0.0.1 alfa, y la portada enseña la versión y que el proyecto es de código abierto ([14](https://github.com/yeagob/manifiest3/pull/14)).
- `main` se publica sola al fusionar, y se arregla el despliegue desde GitHub ([14](https://github.com/yeagob/manifiest3/pull/14), [34](https://github.com/yeagob/manifiest3/pull/34), [38](https://github.com/yeagob/manifiest3/pull/38)).

## 0.4.2 · 2026-12-23

- «Jugar en compañía» no aparece en la versión publicada si falta la base de datos ([3](https://github.com/yeagob/manifiest3/pull/3)).

## 0.4.1 · 2026-12-23

- Rechazar un envío demasiado grande ya no corta la conexión.
- El servidor publicado funciona desde Dublín.

## 0.4.0 · 2026-12-23

Primera versión numerada. Recoge el juego que se subió al repositorio el 22 de diciembre y lo que se le añadió hasta entonces. Sus issues están en el archivo privado, con otros números, y por eso no se enlazan.

### Misiones y tutorial

- La primera mani se entiende mejor, y los cánticos y la parada son el centro del tutorial.
- Las manis de la imprenta crecen de una en una.
- «El desalojo», una misión para probar los disturbios.
- Asamblea entre «Cuatro gatos» y «La víspera». Lo que se decide cambia cuánta gente viene a la siguiente mani.
- Las misiones pasan por rutas de ciudad reales, con nombres de San Telmo.
- Se ve dónde acaba la ruta y lo que falta para llegar.

### Personas y conversaciones

- Los diálogos tienen respuestas e hilos de conversación, y hablar no para el tiempo.
- En primera persona se elige con quién hablar, se dan objetos y se cambia de persona.
- El DNI y la ficha son uno solo, y los paneles se cierran al pinchar fuera.
- Se distingue a quién se maneja, y la pancarta la llevan dos personas.
- Los personajes parpadean y tienen más colores de ojos y bocas.
- Las familias llevan juguetes y criaturas a hombros, y ya no llevan coronas.

### Acciones y controles

- Contenedores y vallas de obra para hacer barricadas.
- La barra tiene cinco botones, e «Interactuar» se elige al pinchar.
- Se pueden fijar órdenes para tenerlas a mano.
- El tiempo se puede parar para mirar o acelerar a ×2 y ×3.

### Sonido

- Sonido nuevo con eventos, voces sintetizadas y tres músicas.
- Los cánticos suenan como voces de grupo, cada uno con su estilo y según quién canta.
- El radiocasete de la mani tiene más canciones.

### Editor

- El mapa de la ciudad está en el centro del editor, con vista previa de la calle.
- Las calles de una ruta real se describen con Gemini y se dibujan así.
- Se graban cánticos propios y se convierten en una multitud.

### Proyecto

- El juego se publica con la licencia GPL v3.

# Changelog

Qué ha cambiado en cada versión de Manifiest, de la última a la primera. Lo que ya está hecho y saldrá en la próxima está en [changelog.d](changelog.d/), un archivo por cambio. Cómo se escribe: [skill de changelog](.claude/skills/changelog/SKILL.md).

El 24 de diciembre de 2026 la numeración empezó de nuevo, así que la 0.0.1 alfa es posterior a la 0.4.2. Las secciones hasta la 0.0.1 alfa se han escrito después, a partir del historial.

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

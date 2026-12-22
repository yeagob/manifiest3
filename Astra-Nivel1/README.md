# MANIFIEST! · El primer día

**Abre Jugar.html con doble clic en Chrome o Edge para escritorio.** Necesitas WebGL 2. No requiere instalar nada, iniciar un servidor ni conectarte a Internet. El juego, las texturas, la geometría, el sonido sintetizado y la licencia de Three.js están dentro de ese archivo.

La imprenta de San Telmo va a cerrar. Eli y tres compañeros salen a la calle. El reto es reunir a diez personas, recorrer 142 metros y sostener una concentración frente al Ayuntamiento. El turno dura seis minutos de simulación. Si se te agota el tiempo, puedes continuar sin límite.

## Primera partida

1. Pulsa **Salir a la calle**. Con **M** llama al turno de tarde. Con **E** habla con Inés. **Q** activa la batucada, **B** hace bailar al grupo. Prueba a dejar que las personas se acerquen solas.
2. Camina con **WASD** o las flechas. **Mayús** acelera. En el mercado pulsa **X** y elige una acción o sigue caminando. A ambos lados del quiosco ocurren cosas distintas. El móvil tiene un contacto diferente en cada tramo.
3. En el encuentro del cordón elige cómo responde el grupo. Cuando vuelva el control, sigue andando. En la plaza dorada pulsa **F** con diez personas o más y espera sin moverte ocho segundos. No hace falta que todas hayan llegado al pulsar: tienen que colocarse antes de que avance el contador.
4. Tras la secuencia de la plaza, toma la última decisión. El periódico muestra el coste humano de esa marcha. Prueba una segunda partida cambiando las llamadas y tus decisiones.

**Con ratón**: Tab alterna calle y táctica. En táctica, sin selección, clic izquierdo sobre el suelo de la plaza dorada da una orden a toda la marcha. La marcha se interrumpe al llegar al cordón y la cámara vuelve a la calle. También puedes arrastrar para seleccionar un grupo, hacer doble clic sobre un compañero para dirigirlo, centrar la cámara con el minimapa y usar la rueda para acercarte. **R** reagrupa.

**H** ayuda · **J** diario y objetivo · **2** alterna ritmo normal y doble · **Esc** pausa y guardado. Autoguardado local en el mismo navegador y ruta cuando el navegador lo permite. Esta partida es independiente de la del primer prototipo.

## Alcance y decisiones

Un capítulo ficticio jugable para un jugador. La manifestación tiene una escolta, cruces cerrados, vecinos con vínculos, un mercado, un encuentro narrativo, una plaza y un desenlace. El móvil, la radio y la emisión están simulados; no se usa cámara, micrófono, red ni cuentas. Los gestos de confrontación y los incidentes del decorado son acciones de ficción con consecuencias, no un sistema táctico de combate.

La concentración se disuelve incluso si la marcha ha sido pacífica. Lo que sí decides es quién sigue contigo, qué confianza queda en el barrio, quién encuentra apoyo y qué testimonios se conservan. El periódico cierra este capítulo y plantea el siguiente; no hay aún una campaña posterior.

## Fuentes

- src/route.js: límites, objetivos, desplazamiento y ciclo de marcha. Los pies se animan según distancia real después de corregir las colisiones. La amplitud se desvanece al parar y el ciclo está limitado.
- src/sim.js: simulación a 30 pasos por segundo, relaciones, posicionamiento, órdenes y guardado.
- src/story.js: estados narrativos, teléfono, decisiones y consecuencias.
- src/geometry.js, city.js, civic.js, crowd.js y view.js: geometría y texturas procedurales, instancias compartidas, actores, cámaras, marcas y minimapa.
- src/sound.js: Web Audio. src/main.js, panels.js, index.html y style.css: controles e interfaz.

Para modificar las fuentes, usa Node.js reciente y las dependencias declaradas en package.json. Ejecuta npm install y npm run build, o apunta MANIFIEST_DEPS al directorio node_modules compatible antes de ejecutar node build.mjs. No es necesario para jugar.

## Verificación reproducible

Desde la carpeta del proyecto, con Chrome instalado para las pruebas de navegador:

    node --test tests/march.test.js
    node qa/browser.mjs smoke
    node qa/browser.mjs play
    node qa/browser.mjs tension
    node qa/browser.mjs controls

En PowerShell, para comprobar el archivo sin la marca de observación:

    $env:MANIFIEST_RAW='1'
    node qa/browser.mjs normal
    Remove-Item Env:MANIFIEST_RAW

El navegador de prueba usa un perfil temporal. El modo #qa solo expone una lectura del estado; las pruebas llegan al final pulsando teclas y botones, sin trasladar personajes ni inyectar progresión. Se detectan errores de página, consola y solicitudes HTTP(S). Las capturas se guardan en qa; MANIFIEST_NO_SHOTS=1 las omite.

Pruebas del 14 de diciembre de 2026: 9/9 de simulación y dos partidas completas en Chrome de escritorio. En la de mapa hubo 16 personas, 94 de confianza y nadie sin apoyo; en la de teclado hubo 15 personas, 16 de confianza, 4 abandonos y 7 sin apoyo. También se comprobaron transferencia de personaje, selección por arrastre, guardado y recarga, pausa de los pies manteniendo la tecla contra un borde y apertura del HTML sin #qa. Vista estrecha comprobada a 390 × 844 mediante emulación de tamaño. No se ha probado en un teléfono físico ni en otros motores de navegador.

Jugar.html: 644 916 bytes. SHA-256: C0FF9D6AFCAF314B988B5A56D6DC77C063BC3894A5AF04C49BA237A29836D2F5.

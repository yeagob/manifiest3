# Manifiest! · La última tirada

**Abre Jugar.html con un doble clic en Chrome o Edge de escritorio.** El juego está íntegro en ese archivo; no necesita servidor, instalación, cuenta ni conexión. Se necesita WebGL 2. El idioma de la prueba es castellano.

En San Telmo, hoy cierra la imprenta. Eres Eli. Diez personas tienen que mantener las pancartas en alto frente al Ministerio de Trabajo durante ocho segundos. Hay tres minutos y medio para intentarlo. Si se agota el tiempo, se puede seguir sin límite.

### Una primera partida

1. Pulsa **Salir a la calle**. Si hay una partida guardada, elige **Continuar** o **Nueva partida**.
2. Pulsa **M** y confirma la llamada al turno de tarde. **E** habla con Inés; si Luis sigue cerca, se unirá también. **Q** enciende la batucada. Espera unos segundos para que se incorpore más gente.
3. Ve al norte con **W**, o pulsa **Tab** y haz clic en el suelo de la plaza dorada, delante del Ministerio. Sin selección expresa se mueve toda la marcha. El clic derecho dirige al suelo incluso si pasa alguien por delante.
4. Mientras avanzas, el móvil cambia. Con **M** invita a la radio desde la avenida y abre la emisión en directo al llegar a la plaza. No son obligatorios; el alcance de la concentración cambia la portada del periódico.
5. Con al menos diez personas, pulsa **F** en la plaza y deja que se reúnan. No te muevas durante ocho segundos. Si pierdes a parte del grupo, usa **R** para reagruparlo y vuelve a protestar.

### Control

| Acción | Cómo |
| --- | --- |
| Mover a tu personaje | WASD, flechas o clic en el suelo. Mayús acelera. Arrastra con el botón derecho para mirar de lado. |
| Reclutar | E habla con la persona más cercana. Pulsar sobre un vecino te acerca para hablar. La batucada (Q) atrae a quienes reconocen el ritmo, pero consume energía. |
| Cambiar de perspectiva | Tab alterna calle y táctica. La rueda acerca el mapa, WASD desplaza la cámara y el minimapa la centra. |
| Dar órdenes | En táctica, pulsa o arrastra sobre compañeros, luego pulsa el destino. Mayús suma o quita personas. E selecciona a todos o suelta la selección. Los grupos sin líder esperan en su destino. |
| Cambiar de protagonista | Doble clic en un compañero en táctica, o pulsa su ficha abajo a la izquierda tras seleccionarlo. |
| Consultar objetivos | J abre el diario de la marcha. H o ? abre la ayuda. M muestra el contacto de la zona. |
| Tiempo y guardado | 2 alterna 1× y 2×. Esc o P abre la pausa y permite guardar. Hay autoguardado local cada seis segundos de simulación. |

En pantalla táctil se puede usar la barra de acciones y tocar el suelo. La versión de referencia es **escritorio**. Si el navegador bloquea el almacenamiento local, se puede jugar pero no recuperar la partida al cerrar. Copiar o mover el HTML puede cambiar el origen de guardado.

### Qué se ha recuperado del original

- **Funcionalidades Manifiest**: la cercanía de Eli y la conversación con E (≈00:39), la música, los vínculos entre vecinos, la selección táctica y las órdenes colectivas (≈02:00), el móvil durante la marcha y la condición de protestar frente al Ministerio.
- **Manifiest: proyecto completo en Unity 3D**: el móvil cambia de función según el momento (≈05:02), y se separa la lógica de la interfaz y del estado de cada agente. Aquí una sola simulación sirve a las dos cámaras.

Es una reinterpretación de una misión, no una adaptación completa del proyecto Unity ni una aplicación social. El barrio, la imprenta, los dibujos, los personajes tridimensionales y la música se han creado para esta prueba. No se conectan redes sociales ni se envían mensajes reales. El tráfico cede el paso visualmente: no hay choques físicos, multijugador ni una ciudad de mundo abierto.

### Desarrollo y comprobación

El código editable está en **src/**. No edites directamente el HTML empaquetado.

- **sim.js**: reglas, vecinos, relaciones y guardado. Paso fijo a 30 Hz, cuadrícula de proximidad para separar agentes. No conoce Three.js ni el DOM.
- **view.js**: cámaras, picking, minimapa y marcas; **city.js**, **geometry.js** y **crowd.js**: barrio, geometría estática agrupada y personajes animados por instancias. La sombra estática se genera una sola vez. **sound.js**: percusión y avisos Web Audio.
- **main.js**, **index.html** y **style.css**: controles, menús y HUD. **build.mjs** reúne todo en un archivo e incluye la licencia MIT de Three.js.

Con Node moderno, desde esta carpeta:

```sh
node --test tests/march.test.js
npm install
npm run build
node qa/browser.mjs play
node qa/browser.mjs smoke
```

La primera orden no necesita dependencias. El resto son solo para desarrollo. Las pruebas de navegador requieren Google Chrome. También se puede señalar con MANIFIEST_DEPS una carpeta node_modules existente que tenga las versiones de package.json. MANIFIEST_NO_SHOTS=1 evita reescribir capturas. Con MANIFIEST_RAW=1 y el modo normal se prueba el HTML sin observador.

La ruta **play** usa ratón y teclado reales del navegador automatizado: llamada inicial, reclutamiento, música, cambio de cámara, orden, radio y emisión, ocho segundos de protesta, periódico, guardado, recarga y cambio de líder. El sufijo #qa habilita una lectura del estado sin comandos de juego. **smoke** comprueba además el tamaño estrecho con el mismo navegador; no equivale a una prueba en móvil físico. Las imágenes de **qa/** son capturas locales de jugabilidad, no recursos necesarios para jugar.

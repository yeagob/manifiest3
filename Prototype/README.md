# Manifiest · La marcha

Prueba de concepto jugable, independiente del MVP social. La pregunta: ¿dar pasos se vuelve juego si hay que sostener una marcha, en vez de solo acumular números?

Para probarlo sin servidor, abrir Jugar.html directamente en Chrome. Para trabajar sobre los archivos fuente, ejecutar `npm start` y abrir http://127.0.0.1:5187/. No requiere instalar paquetes. `npm test` comprueba las reglas. Controles por ratón, táctil o teclas 1/2 para el ritmo y 1/2/3 en las decisiones. La partida dura alrededor de 30 segundos, más las decisiones.

- Escenario ficticio: salvar un huerto vecinal. Tres calles, dos decisiones, tres desenlaces.
- Los números son simulados. Sin login, GPS, llamadas de red, dependencias ni publicación.
- Fuente histórica inspeccionada: README y código de presentación/visualización del MVP social. El directorio Media Refs estaba vacío durante la inspección; esta versión no intenta reproducir el vídeo ni el juego antiguo.
- Reglas puras en game.js, dibujo Canvas 2D en view.js, controles DOM y temporización en app.js. Se dibujan como máximo 48 personas, el fondo se cachea por calle, el render tiene un tope de 30 Hz y marcha/dibujo paran en pestañas ocultas. Esto es un diseño de presupuesto, no un benchmark de hardware.
- Próxima prueba: comprobar con otras personas si recuerdan por qué llegaron juntas o agotadas. Solo después tendría sentido explorar aportaciones reales de pasos, persistencia o multijugador.
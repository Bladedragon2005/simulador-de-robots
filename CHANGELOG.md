# Historia del simulador

## 1.25 (2 de enero de 2027)

- «Qué tienes que hacer» debajo del enunciado en todos los problemas de directa, jacobiana e inversa, resueltos y de práctica.
- De dónde salen los vectores de partida en la directa y la z y el origen de cada motor en la jacobiana.
- Explicadas las letras que faltaban: q, c y s en las matrices de giro, T y R en los giros seguidos, R y p en la inversa, z y r en el producto vectorial, ⁰A₁, arcsen, y las del ejercicio 11.
- La placa en L de «Conceptos básicos» empieza explicando qué es cada cosa y cómo se escribe cada movimiento.
- Cada tema del test empieza con «De qué va».

## 1.24.3 (2 de enero de 2027)

- En la inversa de la base, la matriz con cada columna marcada (ejes x, y, z y posición) para ver de dónde se lee cada vector.

## 1.24.2 (2 de enero de 2027)

- La cuenta de la inversa de la base dice de qué columna sale cada número, por qué se multiplica por cada eje y por qué lleva el signo cambiado. En el ejercicio de la cámara y en «Pasar de un sistema a otro».

## 1.24.1 (2 de enero de 2027)

- En el ejercicio de la cámara y en «Pasar de un sistema a otro»: pasos para escribir la cadena de matrices, dibujo del camino, tabla de tramos y por qué la inversa de la base va la primera.

## 1.24 (2 de enero de 2027)

- Los tres ejercicios de representación espacial de «Practica tú» empiezan explicando qué es cada cosa y qué hay que hacer.
- El de la cámara, el robot y el útil lleva un dibujo del taller con los seis sistemas, lo que se da y lo que se pide, y cómo se lee una matriz. Está también en «Pasar de un sistema a otro», de «Conceptos básicos».

## 1.23.1 (30 de diciembre de 2026)

- Botón «Volver al examen» arriba en cada ejercicio de práctica y en cada resuelto, aunque se entre por otra pestaña o se recargue la página. Vuelve al enlace de ese ejercicio.

## 1.23 (30 de diciembre de 2026)

- Pestaña «Examen», la primera de «Problemas»: los cuatro ejercicios en el orden en que caen (representación espacial, directa DH, inversa y jacobiana). Cada uno enlaza con sus ejercicios de práctica, los resueltos y la teoría.
- Al entrar desde ahí sale un botón para volver al examen, en el mismo punto.
- Datos del aviso oficial: 120 minutos, 2,5 puntos por ejercicio, sin calculadora ni formulario propio.

## 1.22.1 (28 de diciembre de 2026)

- Repaso de todo el contenido, con las cuentas de «Problemas» y los robots de MATLAB rehechos con un programa aparte.
- En «Test», la explicación de la cinemática directa decía «la segunda» y «la tercera», pero las respuestas salen desordenadas. Ahora las nombra.
- Otras cinco explicaciones del test, más claras: ya no hablan de respuestas que no están.
- En «Inversa», el cilíndrico y el esférico dicen qué otra postura hay si los motores no tienen límites.
- La pseudoinversa se escribe siempre J†, como en los apuntes.
- DARPA Grand Challenge: los apuntes dicen 140 km, pero eran unas 140 millas. Salen los dos datos.

## 1.22 (28 de diciembre de 2026)

- Botón «Imprimir o PDF» en cada tema de «Problemas» y de «Test». Saca una hoja A4 clara, sin menús ni mandos, aunque tengas el modo oscuro. También con Ctrl + P.
- «Practica tú» y las preguntas del test salen sin resolver, y las soluciones van al final, en otra página.
- El aviso de versión nueva dice qué trae, con una frase por cada versión que te falta. Se ve desde la 1.22.

## 1.21 (28 de diciembre de 2026)

- El simulador descargado (el `.exe` y el archivo sin internet) avisa al abrirse si hay una versión nueva, con un botón para descargarla. «Ahora no» quita el aviso hasta la versión siguiente.
- Para saberlo lee el número de versión de este repositorio. No envía datos del usuario, y sin internet funciona igual que antes.
- En los ajustes sale la versión que tienes.
- Las copias descargadas antes de la 1.21 no pueden avisar: hay que descargarla una vez a mano.

## 1.20 (28 de diciembre de 2026)

- Los ajustes se abren en su propia ventana, con dos partes: «Tu progreso» y «Aspecto y ayuda».
- Un solo botón «Guardar» y un solo botón «Cargar» para todo el simulador, dentro de los ajustes. Se quitan los que había en MATLAB y en RAPID.
- El archivo, `progreso_robots.txt`, lleva el código de MATLAB y RAPID, las tablas DH, las notas, los favoritos y las respuestas del test. Antes solo llevaba el código.
- Al cargar se junta con lo que ya hay. Si un código es distinto, el de antes queda en «Hay otra versión de este código».
- «Cargar» también abre un `.m` o un `.mod` suelto y los archivos de versiones anteriores.
- Si el navegador no puede guardar, el aviso sale encima del editor.

## Descarga (28 de diciembre de 2026)

- La versión sin internet se descarga en un `.zip`. GitHub enseñaba el código del `.html` en vez de descargarlo. El simulador no cambia.

## 1.19.3 (28 de diciembre de 2026)

- Repaso de los dibujos de estudio: en 12 apartados había letras encima de otras y no se leían, por ejemplo x₃ y x₄ en el SCARA. Ahora la segunda se aparta.

## 1.19.2 (28 de diciembre de 2026)

- «Directa»: botón «Ocultar medidas» en el robot que se mueve. Quita ℓ₁, ℓ₂ + q₂… y deja los ejes, las flechas de q y P. Vale para todos los robots y se recuerda. Los dibujos de los pasos las siguen llevando.

## 1.19.1 (28 de diciembre de 2026)

- SCARA de «Problemas»: la punta lleva dos dedos, como una pinza, para que se vea cómo gira con q4. P queda entre las puntas.

## 1.19 (28 de diciembre de 2026)

- Los robots de «Problemas» que se mueven se pintan en directo. Antes cada movimiento se convertía en una imagen y eso los frenaba. Se ven igual, y algo más nítidos.
- Al mover un mando o pulsar un botón, el robot va hasta la posición sin saltos. Los números salen ya con el valor final. Si el sistema pide menos animaciones, va directo.
- En MATLAB y RAPID, girar la vista y mover los deslizadores pinta como mucho una vez por imagen de la pantalla.
- El simulador sigue siendo una página HTML para ordenador y móvil. La prueba de `simulador-ordenador/` queda guardada, sin continuar por ahora.

## Dos carpetas (28 de diciembre de 2026)

- La carpeta `simulador/` pasa a llamarse `simulador-pc-movil/`. Dentro está la 1.18, sin cambios.
- Carpeta nueva, `simulador-ordenador/`: prueba de un simulador solo para ordenador, en TypeScript, con el SCARA en 3D en directo.

## 1.18 (28 de diciembre de 2026)

- Los robots de «Problemas» (Directa, Jacobiana, Inversa y Practica tú) dejan de ser cajas. Un cilindro azul es una articulación que gira; una funda naranja con una barra que la atraviesa, una que desliza. La barra mide siempre lo mismo y no se estira al moverla.
- Las medidas, los ejes, las flechas y las letras no cambian. Las correderas de los dibujos que se mueven llegan ahora hasta 1 en lugar de 2, menos la del esférico. En un navegador sin 3D siguen saliendo las cajas de antes.
- MATLAB y RAPID se ven igual que antes.

## Guías (27 de diciembre de 2026)

- Carpeta nueva, `guias/`: el curso desde cero, la guía de los robots Aleatorio con sus soluciones y los 7 ejercicios de RAPID. El simulador no cambia.

## 1.17.1 (27 de diciembre de 2026)

- La barra de Prácticas, Problemas y Test y el índice de temas se quedan fijos al bajar, también en Problemas y en el móvil. En pantallas muy bajas no, para dejar sitio.
- Al elegir otro tema se empieza por el principio, no a la altura a la que estabas.

## 1.17 (27 de diciembre de 2026)

- Test de teoría repasado diapositiva a diapositiva. Cada tema lleva ahora «El resto del tema, punto por punto»: 81 fichas con las listas enteras, las cifras de los gráficos, los campos de los datos de RAPID, las fórmulas de los reguladores y las trayectorias, y el vocabulario.
- 103 preguntas más: hay 193, entre ellas 35 difíciles de juntar varios datos o hacer una cuenta.
- Respuestas revisadas para que no se puedan acertar por la forma: la buena ya no destaca por larga ni por corta, y las falsas son cosas del temario. La prueba lo vigila en los tres idiomas.
- «Examen mezclado»: 5 fáciles, 8 normales y 7 difíciles, con una o dos de cada tema. En cada intento cambian las preguntas y el orden de las respuestas.
- Se avisa de las erratas encontradas en los apuntes: las dianas de precisión, el polinomio cúbico y las splines.

## 1.16 (27 de diciembre de 2026)

- Bloque nuevo, «Test», para el examen de teoría: 11 temas con su resumen en dibujos y tablas, y 90 preguntas tipo test. Al contestar se ve cuál es la buena y por qué. Lo contestado se recuerda.
- Examen mezclado: 20 preguntas al azar, con la nota y los temas para repasar al corregir.
- En el tema del motor se pueden mover las constantes del PID y colgar un peso, y ver qué hace la articulación.
- Las pestañas de arriba van ahora en tres bloques: Prácticas, Problemas y Test. En pantallas anchas, los apartados de estudio están en un índice a la izquierda.
- La chuleta tiene hoja del test.
- Prueba nueva, `test_teoria.js`, y las de contraste y enlaces miran también estas páginas.

## 1.15 (27 de diciembre de 2026)

- Pestaña nueva, «Practica tú»: once problemas de los cuatro tipos (representación espacial, directa, jacobiana e inversa), con tres robots que no están en las otras pestañas. La pista y la solución de cada apartado están escondidas hasta que se piden.
- Botón «Otros números»: cambia los datos del problema las veces que se quiera, siempre con resultados exactos.
- Prueba nueva, `practica.js`: resuelve aparte cientos de juegos de números y recalcula las cuentas escritas.

## 1.14 (27 de diciembre de 2026)

- Conceptos básicos, apartado nuevo: ángulos de Euler. Qué son, cómo se lee el enunciado, dibujo con los tres ángulos para moverlos, de los ángulos a la matriz y de la matriz a los ángulos.
- «Varios giros seguidos» enseña con dos dibujos que cambiar el orden cambia el resultado.

## 1.13 (27 de diciembre de 2026)

- Enlaces «(ir a la teoría)» en los cálculos de directa, jacobiana e inversa: llevan a la explicación del método que se usa (seno y coseno, producto vectorial, atan2, matrices, derivadas...).
- Al pulsar uno aparece abajo un botón, «Volver al ejercicio», que devuelve al mismo punto. Solo sale entonces, y se puede quitar.
- Cajas «Dicho fácil»: lo más difícil, explicado con un ejemplo sencillo, y tres dibujos nuevos.
- Conceptos básicos: apartado nuevo de derivar, y explicados la suma de dos ángulos, s² + c² = 1, el arccos y cómo se hace la inversa de una matriz.
- Prueba nueva, `teoria.js`: pulsa todos los enlaces y comprueba que se vuelve al mismo sitio.

## 1.12.1 (27 de diciembre de 2026)

- Quitado el texto del pie de la página.

## 1.12 (27 de diciembre de 2026)

- Cada problema de estudio empieza con qué significa cada letra: q, ℓ, c₁, c₁₂, r, atan2 y las demás. No se da nada por sabido.
- Directa: de dónde sale cada término de la posición con letras, fila a fila. Jacobiana: la cuenta con letras en todos los robots, con el producto vectorial y derivando. Inversa: el teorema del coseno, despejado paso a paso.
- La prueba `aprende.js` comprueba las cuentas con letras y que toda letra que sale esté explicada.

## 1.11 (27 de diciembre de 2026)

- Cada problema de estudio termina con las respuestas tal como las pide su ejercicio: de qué examen o modelo sale, el apartado, los puntos y el resultado. Los que no son de un examen lo dicen.
- Añadidos los apartados que faltaban: los dibujos del ejercicio 1, las justificaciones de la tabla DH y los eslabones y ejes del SCARA de 2019.

## 1.10 (27 de diciembre de 2026)

- Las cuentas de las pestañas de estudio van paso a paso: productos vectoriales fila a fila, cómo cambian los ejes en cada fila de la tabla DH, matrices con giros de 90° sin multiplicar, y cada fórmula con los números puestos.
- La prueba `aprende.js` lee las igualdades escritas en la página y las vuelve a calcular.

## 1.9 (27 de diciembre de 2026)

- Las pestañas de estudio explican mucho más: qué te piden, cómo se mueve cada robot, qué hace cada motor y de dónde sale cada fórmula.
- Dos ejercicios nuevos: inversa de un robot RPR, despejada paso a paso desde la directa, y jacobiana de un robot RP para dos puntos.
- La tabla de «Dónde está la punta» enseña la cuenta con la que se llega a cada origen.
- Los apartados que siguen un modelo de examen llevan una ★, y arriba pone que son para papel.

## 1.8 (27 de diciembre de 2026)

- Cuatro pestañas nuevas para aprender a resolver problemas en papel: «Conceptos básicos», «Directa», «Jacobiana» e «Inversa». Los ejercicios están resueltos paso a paso, de fácil a difícil, con dibujos 3D que se pueden girar y mover.
- Directa y jacobiana de siete robots: RR plano, brazo con codo, cilíndrico, esférico, SCARA, RPRP y PRPR. Inversa de los cinco primeros y de la muñeca de tres giros.
- «Conceptos básicos»: senos y cosenos, triángulos, matrices, giros, cambios de sistema y producto vectorial.
- La chuleta tiene una hoja «Problemas». Todo funciona en los tres idiomas y en modo oscuro.
- Prueba nueva, `pruebas/aprende.js`: comprueba cada tabla, posición, jacobiana e inversa por varios caminos distintos.

## 1.7 (24 de diciembre de 2026)

- Botón «Ver leyenda» en el dibujo del robot y en el de RAPID: dice qué es cada color (X rojo, Y verde, Z azul y las demás líneas).
- Líneas que separan los bloques de la página, en MATLAB y en RAPID. «Guardar y cargar» tiene ahora su propio bloque, a todo el ancho.
- En valenciano, «muñeca» es «monyica» en vez de «canell».

## 1.6 (24 de diciembre de 2026)

- Los robots van en grupos que se abren y se cierran: Examen, Extras, Originales e Inventados. Cada grupo dice cuántos llevas completos, y cada robot enseña tu mejor nota o ✓ si ya está.
- Estrella en los robots inventados: los favoritos se guardan para las siguientes sesiones. Los que no tienen estrella ni código escrito se van al cerrar la página.
- Arreglado: desde la 1.4, al elegir el Cartesiano salía la ventana de la nota sin haber evaluado, y no se veía el aviso sobre su dibujo.

## 1.5.1 (24 de diciembre de 2026)

- «Todo el robot de cero» pregunta antes de vaciar, con un «Sí» en rojo y un «No».

## 1.5 (24 de diciembre de 2026)

- Botón «Todo el robot de cero»: vacía a la vez la directa, la inversa, la jacobiana y la tabla DH del robot abierto. Se puede deshacer y no borra el progreso.
- La ventana con el resultado sale también en RAPID, con los nueve apartados y una nota orientativa sobre 10. Con el modo simplificado, sigue en la tabla.

## 1.4 (24 de diciembre de 2026)

- Al evaluar en MATLAB sale una ventana con los mismos apartados que robEval: aciertos, errores de código y la nota sobre 10, con su fórmula.
- «Modo simplificado» en los ajustes: sin ventana, con la tabla debajo del editor y la nota sobre 10.
- Si una función devuelve algo de otro tamaño, cuenta como error de código y no suma nada, como en robEval. Antes, una muñeca mal escrita solo quitaba la parte de la muñeca.
- Comparado con robEval en el Antropomórfico con errores a propósito: los seis apartados y la nota coinciden.

## 1.3.2 (24 de diciembre de 2026)

- La marca del autor pasa a la esquina de abajo a la derecha, junto a la tabla de progreso, en MATLAB y en RAPID.

## 1.3.1 (24 de diciembre de 2026)

- La marca del autor, a la mitad de tamaño y centrada en la página, igual en MATLAB y en RAPID.

## 1.3 (24 de diciembre de 2026)

- Marca del autor, BLADE, con su dibujo, junto a «Tu progreso» en MATLAB y en RAPID. Se ve en claro y en oscuro, y en el móvil sale debajo de la tabla.

## 1.2 (23 de diciembre de 2026)

- Rueda de ajustes arriba a la derecha, con el modo oscuro, el cheat mode, el idioma y un botón rojo para borrar a la vez el progreso de MATLAB y el de RAPID. Hay que pulsarlo dos veces y no borra el código.
- Tres idiomas: castellano (el predeterminado), valenciano e inglés. Cambia toda la página al momento: botones, explicaciones, pistas, errores, ejercicios y comentarios de las soluciones. Los nombres de funciones y variables no cambian, porque son los del examen.
- Pruebas nuevas que recorren todas las pantallas en cada idioma.

## 1.1 (23 de diciembre de 2026)

- El editor de MATLAB entiende más cosas: `switch`, borrar elementos con `= []`, filtros como `x(x>15)`, `nargin` y funciones como `linspace`, `reshape`, `find`, `sort`, `cat`, `blkdiag`, `angdiff` y `num2str`.
- «Practicar» ya no enseña el texto que decía qué articulación del robot del examen es prismática.
- Quitado el aviso de que el giro de la base en Z era una suposición, porque ya está confirmado.
- Título de la página y otros textos al día. La tabla de progreso cabe entera en el móvil.

## 1.0 (23 de diciembre, 21:00 de 2026)

- Modo oscuro.
- Chuleta en un panel lateral, con «Cheat mode: ON/OFF».

## 0.8 (23 de diciembre, 20:52 de 2026)

- Parte 2, RAPID: intérprete, robot en 3D y ocho ejercicios con corrección.
- Borrar robots inventados. Los originales no se pueden borrar.
- Borrar el progreso de RAPID.

## 0.7 (23 de diciembre, 20:24 de 2026)

- Robots inventados sin límite, con su solución.
- Tabla DH para rellenar, pistas a petición y progreso.

## 0.6 (23 de diciembre, 20:17 de 2026)

- Corregido el robot del examen: la última articulación gira en Z, no en X. Cambian su tabla DH y su inversa.

## 0.5 (23 de diciembre, 18:27 de 2026)

- «Soltar piezas», para sacar la figura rara que salía en Home en el examen.

## 0.4 (23 de diciembre, 17:59 de 2026)

- Botones para ocultar los ejes y la silueta.
- Lista de archivos cargados, cada uno con «Quitar».

## 0.3 (23 de diciembre, 10:32 de 2026)

- El dibujo enseña el brazo que sale de tu tabla DH, con el robot en gris detrás.
- «Practicar» deja de decir qué hay que arreglar.

## 0.2 (23 de diciembre, 10:04 de 2026)

- Aspecto de robEval y cinemática inversa.
- 12 robots en pestañas, entre ellos cuatro nuevos: Cangrejo, Camaleón, Grulla y Koala.
- Editor de MATLAB con evaluación en 50 posiciones.
- «Practicar» separado de «Soluciones y explicaciones».
- Siempre seis deslizadores y seis columnas, para descubrir cuántas articulaciones hay.
- Aviso de eje desplazado cuando la directa da 50/50.
- Guardado del código, carga de archivos `.m`, copia sin internet y programa de Windows.

## 0.1 (22 de diciembre de 2026)

- Primera página en 3D del robot del examen, un SCARA tumbado: cuatro deslizadores, TCP, ángulos de Euler, muñeca y jacobiana.
- Tabla DH y código de MATLAB de ese robot.

## Sobre estas versiones

El historial se ha montado al final, a partir de las copias que se fueron guardando. Las horas son UTC y, desde la 0.2, son las de cada copia.

- 0.1 y 0.2: se conserva la página, no sus piezas por separado.
- 0.3 a 0.6: faltaba algún archivo en la copia y se ha tomado el de la copia más cercana. Se abren bien, pero pueden tener algún detalle distinto del original.
- 0.7 en adelante: copias completas.

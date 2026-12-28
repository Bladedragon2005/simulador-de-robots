/* ---------- lo que falta de cada tema, punto por punto. Cada ficha: título y bloques (li: lista, ta: tabla con su cabecera, ba: barras, pa: párrafo) ---------- */
const MASD={
 hist:()=>[
  [Tx('Antes de los robots'), [['li', null, [
   Tx('Máquinas semiautomáticas con piezas que se mueven: relojes, cajas de música y mecanismos coordinados.'),
   Tx('El ejemplo de los apuntes es el reloj de la plaza de San Marcos, en Venecia.'),
   Tx('Čapek escribió «Rossum\'s Universal Robots»: máquinas de aspecto humano que hacen el trabajo que nadie quiere. Los apuntes la llaman novela; en realidad es una obra de teatro.')]]]],
  [Tx('Qué pasó en cada década'), [['ta', null, [
   ['40', Tx('Telemanipuladores: una persona los mueve a distancia.')],
   ['50', Tx('Los desarrollos de Devol.')],
   ['60', Tx('Engelberger, con Unimation y General Motors.')],
   ['70', Tx('RIA (asociación de robótica), ASEA y PUMA.')],
   ['80', Tx('Los robots se extienden por la industria.')],
   ['2000', Tx('Industria de los robots de servicio.')]]], ['pa', null, [
   Tx('Se reparte en tres fases: inicio (desde 1960), crecimiento (hasta 1980) e industria (desde 1980).')]]]],
  [Tx('Robots con nombre propio'), [['ta', null, [
   ['Pioneer', Tx('Plataforma móvil autónoma.')],
   ['ABB 140', Tx('Brazo industrial de 6 grados.')],
   ['Honda P2', Tx('Humanoide, anterior a ASIMO.')],
   ['AIBO', Tx('Juguete con forma de perro.')],
   ['ASIMO', Tx('Advanced Step in Innovative Mobility. Honda, año 2000, después de 20 años en secreto.')],
   ['iCub', Tx('Humanoide de 1 metro de alto.')],
   ['InMoov', Tx('Primer humanoide que se puede imprimir en 3D.')],
   ['Canadarm2', Tx('Brazo de la Estación Espacial Internacional.')],
   ['Spirit, Opportunity', Tx('Exploradores de la NASA en Marte.')],
   ['Predator', Tx('Dron con vuelo autónomo.')],
   ['UR3', Tx('Colaborativo.')],
   ['uArm', Tx('Educativo.')],
   ['Roomba', Tx('De limpieza.')],
   ['RoBear', Tx('Asistencial: ayuda a cuidar personas.')]]]]],
  [Tx('Futuro, según los apuntes'), [['li', null, [
   Tx('Robots sociales con inteligencia artificial avanzada.'),
   Tx('Cíborgs: personas con partes robóticas.'),
   Tx('Robots blandos, hechos de materiales flexibles.'),
   Tx('Nanorobots, diminutos.'),
   Tx('La DARPA Grand Challenge pedía a los coches recorrer solos un trayecto largo: hasta 140 km, según los apuntes. En realidad fueron unas 140 millas, más de 200 km. La primera fue en 2004.')]]]],
  [Tx('Robots industriales instalados al año, en miles'), [['ba', null, [
   ['2013', '178'],
   ['2014', '221'],
   ['2015', '254'],
   ['2016', '304'],
   ['2017', '400'],
   ['2018', '422']]], ['pa', null, [
   Tx('Los gráficos de los apuntes son de 2019. Preveían 421 en 2019 y 584 en 2022.')]]]],
  [Tx('Países que más instalaron en 2018, en miles'), [['ba', null, [
   [Tx('China'), '154'],
   [Tx('Japón'), '55.2'],
   [Tx('Estados Unidos'), '40.4'],
   [Tx('Corea del Sur'), '37.8'],
   [Tx('Alemania'), '26.7'],
   [Tx('España'), '5.3']]], ['pa', null, [
   Tx('España es la décima. Por continentes: Asia y Australia 283, Europa 76 y América 55.')]]]],
  [Tx('Otras cifras que salen en los gráficos'), [['li', null, [
   Tx('Por industrias en 2018: primero el automóvil, luego la eléctrica y electrónica, y después el metal y la maquinaria.'),
   Tx('Colaborativos en 2018: 14.000, frente a 409.000 tradicionales. Son muy pocos todavía.'),
   Tx('China, robots por cada 10.000 empleados de fábrica: 15 en 2010 y 140 en 2018. Pasa la media mundial (87) en 2017, con 108.')]]]],
  [Tx('Palabras que usan los apuntes'), [['ta', null, [
   [Tx('Tortugas de Bristol'), Tx('Llevaban válvulas (antes de los transistores) y sensores de contacto y de luz.')],
   ['Unimation', Tx('Los apuntes ponen Universal Unimate Automation. Unimate era el nombre de su robot.')]]]]]],
 part:()=>[
  [Tx('Estructura mecánica'), [['ta', null, [
   [Tx('Base móvil'), Tx('Juguetes, AGV (carros guiados de fábrica), vehículos autónomos, UAV (vuelan) y AUV (submarinos).')],
   [Tx('Manipuladores'), Tx('Brazo clásico, robot paralelo, colaborativo y manipulador móvil.')],
   [Tx('Bioinspirados'), Tx('Humanoides, con forma de animal y juguetes.')]]]]],
  [Tx('Actuadores'), [['ta', null, [
   [Tx('Corriente continua'), Tx('Con escobillas, sin escobillas y servomotores.')],
   [Tx('Corriente alterna'), Tx('Síncronos y asíncronos (monofásicos o trifásicos).')],
   [Tx('Otros'), Tx('Paso a paso, hidráulicos, neumáticos y piezoeléctricos.')]]]]],
  [Tx('Alimentación'), [['ta', null, [
   [Tx('Externa'), Tx('Trifásica, monofásica, corriente continua, solar y combustión.')],
   [Tx('Incorporada'), Tx('Pilas, baterías (plomo-ácido, Ni-Cd, Li-Ion y LiPo) y powerbanks.')]]]]],
  [Tx('Control'), [['ta', null, [
   [Tx('Manual'), Tx('Operados y teleoperados.')],
   [Tx('Semiautomático'), Tx('ADAS (ayudas a la conducción), hápticos (devuelven la fuerza a tu mano), exoesqueletos, prótesis robóticas y colaborativos.')],
   [Tx('Automático'), Tx('Robots industriales programables, vehículos inteligentes y robots asistenciales.')]]]]],
  [Tx('Sensores, la lista entera'), [['ta', null, [
   [Tx('Propioceptivos'), Tx('Potenciómetros, encoders, acelerómetros y giróscopos.')],
   [Tx('Exteroceptivos'), Tx('Láser, ultrasonidos, infrarrojos, cámaras, fuerza o par, y satélites (GPS).')]]], ['pa', null, [
   Tx('Fuerza y par están con los exteroceptivos porque miden el contacto con algo de fuera.')]]]],
  [Tx('Aplicación, la lista entera'), [['ta', null, [
   [Tx('Industriales'), Tx('Soldadura, ensamblaje, pintura, manipulación y mecanizado.')],
   [Tx('Servicio profesional'), Tx('Inspección, mantenimiento, limpieza, suministro, búsqueda y rescate, y quirúrgicos.')],
   [Tx('Servicio doméstico'), Tx('Limpieza, asistencia y compañía, y entretenimiento.')]]]]],
  [Tx('Inteligencia, la lista entera'), [['ta', null, [
   [Tx('Baja o nula'), Tx('Operados, teleoperados, preprogramados y reactivos (responden a lo que notan, sin pensar).')],
   [Tx('Intermedia'), Tx('Detección de obstáculos, seguridad, construcción de mapas, localización y optimización de rutas.')],
   [Tx('Elevada'), Tx('Exploración, SLAM, planificación de movimientos, manipulación de objetos, aprendizaje e interacción con humanos.')]]]]]],
 tipo:()=>[
  [Tx('Las tres definiciones de robot manipulador'), [['ta', null, [
   [Tx('General'), Tx('Manipulador automático servocontrolado (corrige solo su posición), reprogramable y polivalente, que coloca y orienta piezas o útiles.')],
   ['RIA', Tx('Manipulador reprogramable y multifuncional que mueve materiales, piezas o herramientas por trayectorias variables.')],
   ['AFNOR', Tx('Mecanismo de elementos en serie, articulados entre sí, para agarrar y desplazar objetos. Lo gobierna una persona o un dispositivo lógico.')]]], ['pa', null, [
   Tx('RIA es la asociación americana de robótica y AFNOR, la francesa de normalización.')]]]],
  [Tx('Datos sueltos de cada brazo'), [['ta', null, [
   ['SCARA', Tx('Selective Compliance Assembly Robot Arm. Cadena abierta en serie.')],
   [Tx('Antropomórfico'), Tx('Cadena abierta en serie. Sus partes se llaman cintura, hombro, brazo, codo, antebrazo, muñeca, mano y dedos.')],
   [Tx('Cartesiano'), Tx('Cadena abierta en serie. Sus 3 grados solo controlan la posición.')],
   ['Stewart', Tx('Cadena cerrada en paralelo. Las patas se unen a la plataforma con articulaciones esféricas pasivas (sin motor).')],
   ['Delta', Tx('Cadena cerrada en paralelo. Los tres brazos se unen al efector final con articulaciones esféricas.')],
   [Tx('Paralelogramo'), Tx('Cadena cerrada en paralelo. Las dos primeras articulaciones son como las de un antropomórfico. El codo se mueve con el mecanismo de 4 barras y el resto son pasivas.')],
   ['SCARA dual', Tx('Cadena cerrada en serie. Dos giros con motor para X e Y, y una prismática para Z.')]]]]],
  [Tx('Redundantes y colaborativos, al detalle'), [['li', null, [
   Tx('El efector final tiene como mucho 6 grados: 3 de posición y 3 de orientación. Con 7 o más articulaciones, sobran.'),
   Tx('Un redundante evita singularidades y es más diestro.'),
   Tx('Un colaborativo lleva sensores de fuerza, reductores armónicos o encoders de alta precisión.'),
   Tx('Se puede controlar su impedancia: lo duro o blando que se nota al empujarlo.')]]]],
  [Tx('Cadena paralela'), [['li', null, [
   Tx('Algún eslabón, sin contar la base, tiene grado de conectividad 3 o más.'),
   Tx('Reparte la carga, y da más velocidad, aceleración, rigidez y precisión.'),
   Tx('A cambio, la cinemática es más compleja y la zona de trabajo es reducida y difícil de calcular.')]]]],
  [Tx('Palabras que usan los apuntes'), [['ta', null, [
   [Tx('Recesivo'), Tx('Que cede cuando lo empujas. Se dice de los colaborativos.')],
   [Tx('Diestro'), Tx('Que puede llegar al mismo punto en más posturas.')]]]]]],
 arti:()=>[
  [Tx('Definiciones exactas'), [['ta', null, [
   [Tx('Eslabón'), Tx('Pieza rígida que se mueve toda a la vez. Se le puede pegar un sistema de referencia.')],
   [Tx('Articulación'), Tx('Lo que une dos eslabones. Impide el movimiento en una o más direcciones.')],
   [Tx('Actuada'), Tx('La mueve un motor.')],
   [Tx('Pasiva'), Tx('No lleva motor: se mueve libre o la arrastran las demás.')],
   [Tx('Grados de libertad'), Tx('Cuántas variables independientes de posición y orientación describen el movimiento.')],
   [Tx('Grados de movilidad'), Tx('Cuántos elementos se pueden mover de forma independiente.')]]]]],
  [Tx('Prismática y revolución, lo que falta'), [['ta', null, [
   [Tx('Prismática'), Tx('No puede ser redundante. Como mucho hay 3 grados independientes, uno por eje.')],
   [Tx('Revolución'), Tx('Puede ser redundante. Hasta 6 grados independientes, porque girando también se consigue avanzar.')]]]]],
  [Tx('Cómo se escriben los espacios'), [['ta', null, [
   ['R', Tx('Una recta: una articulación prismática. Su valor es cualquier número.')],
   ['S¹', Tx('Una circunferencia: un giro. Va de 0 a 2π y vuelve a empezar.')],
   ['R³×S³', Tx('Tres de posición y tres de giro: todas las posturas en el espacio.')],
   ['R²×S¹', Tx('Lo mismo en un plano: x, y y un giro.')]]]]],
  [Tx('Ejemplos de los apuntes'), [['ta', [Tx('Robot'), 'C', 'W', Tx('Tarea')], [
   [Tx('Plano de 3 giros'), 'S³ (3)', 'R²×S¹ (3)', Tx('Punto: 2. Punto y giro: 3.')],
   [Tx('Brazo de 6'), 'S⁶ (6)', 'R³×S³ (6)', Tx('Posición: 3. Con un giro: 4. Todo: 6.')],
   ['SCARA', 'S³×R¹ (4)', 'R³×S¹ (4)', Tx('Posición: 3. Con giro: 4.')],
   [Tx('Delta de 4'), 'S⁴ (4)', 'R³×S¹ (4)', Tx('Posición: 3. Con giro: 4.')],
   [Tx('Cartesiano'), 'R³ (3)', 'R³ (3)', Tx('Posición: 3.')]]], ['pa', null, [
   Tx('El número entre paréntesis es la dimensión. T está dentro de W, y W dentro de R³×S³.')]]]],
  [Tx('Más sobre la zona de trabajo'), [['li', null, [
   Tx('Su forma depende del tipo de articulaciones, del largo de los eslabones y de la herramienta.'),
   Tx('Muchos fabricantes solo dibujan hasta dónde llega la muñeca, sin contar la orientación ni la herramienta.'),
   Tx('El espacio de configuración se usa para planificar movimientos.')]]]],
  [Tx('Palabras que usan los apuntes'), [['ta', null, [
   [Tx('Coordenadas generalizadas (q)'), Tx('La lista de valores de las articulaciones. Es la mínima que define la postura del robot sin dudas.')],
   [Tx('Pose'), Tx('Posición y orientación juntas.')],
   [Tx('Coplanar'), Tx('Que se mueve en un solo plano.')]]]]]],
 eleg:()=>[
  [Tx('Todos los criterios para elegir'), [['ta', null, [
   [Tx('Principales'), Tx('Aplicación, carga, grados de libertad, área de trabajo, repetibilidad y precisión, y límites articulares.')],
   [Tx('Otros'), Tx('Precio, mantenimiento, comunicaciones, software, peso, protección IP y marca.')]]], ['pa', null, [
   Tx('Los límites articulares son de posición, velocidad y aceleración. La protección IP dice cuánto aguanta el polvo y el agua. La carga que admite baja cuanto más lejos de la brida está.')]]]],
  [Tx('Ojo con la diapositiva de las dianas'), [['li', null, [
   Tx('En los apuntes, dos dianas llevan el mismo nombre: «impreciso, pero repetitivo» y «repetitivo, pero impreciso».'),
   Tx('Es una errata. La tercera, con los puntos repartidos alrededor del centro, es la precisa y no repetitiva.')]]]],
  [Tx('Herramientas, al detalle'), [['li', null, [
   Tx('Las pinzas pueden tener 2, 3 o 4 dedos, o ser una mano robótica.'),
   Tx('El intercambiador tiene dos acoples: uno en la brida del robot y otro en la herramienta. Las herramientas esperan en un almacén.'),
   Tx('Se ahorra dinero, porque un robot hace varias cosas sobre la misma pieza.')]]]],
  [Tx('Por qué la fabricación flexible'), [['ta', null, [
   [Tx('Frente a la manual'), Tx('Más productividad, mejor calidad, más segura y rentable con series largas.')],
   [Tx('Frente a la clásica'), Tx('Permite modificar el producto, hacer varios, seguir la demanda y tener menos stock.')]]]]],
  [Tx('De una máquina a un sistema'), [['ta', null, [
   [Tx('CNC o robot'), Tx('Una máquina con almacén de piezas. Hace piezas de distinta forma y también nuevas.')],
   [Tx('CMF (celda)'), Tx('Dos o más máquinas. Hace un paso de un proceso mayor, con piezas parecidas, y tiene estación de carga y descarga.')],
   [Tx('SMF (sistema)'), Tx('Conjunto de celdas. Producción genérica, de volumen medio.')]]]]],
  [Tx('Cuántas piezas se hacen'), [['ta', null, [
   [Tx('Por piezas'), Tx('De 1 a 10.000. Coste medio o elevado, se adapta. Con CNC o robot.')],
   [Tx('En lotes'), Tx('De 5.000 a 200.000. Coste medio o bajo, flexible si estaba planificado. Con CNC, robots, CMF y SMF.')],
   [Tx('En masa'), Tx('Más de 100.000. Coste bajo, herramientas específicas, casi no se adapta. Líneas de producción.')]]]]],
  [Tx('Los robots dentro de la celda'), [['li', null, [
   Tx('Fabrican como una máquina más, o solo mueven piezas de una máquina a otra.'),
   Tx('Se colocan de tres formas: centralizado (en medio), en línea o móvil (sobre raíles).'),
   Tx('Control: el robot manda sobre los demás aparatos (como controlador), o un PLC manda sobre él (como dispositivo).'),
   Tx('Las señales de seguridad van por redes especiales: CIP-Safety y ProfiSAFE.')]]]],
  [Tx('Simular la celda'), [['ta', null, [
   [Tx('Eventos discretos'), Tx('Simula las colas de piezas. Sirve para encontrar cuellos de botella y diseñar la celda o el sistema.')],
   [Tx('Continua'), Tx('Simula el movimiento de uno o más robots: programa, sensores, choques y actuación. También sirve para diseñar la celda.')]]]]],
  [Tx('Palabras que usan los apuntes'), [['ta', null, [
   ['CMF, SMF', Tx('Celda y sistema de manufactura flexible. Manufactura es lo mismo que fabricación.')],
   ['CNC', Tx('Máquina que corta o fresa siguiendo un programa.')]]]]]],
 orie:()=>[
  [Tx('Pasar a cartesianas'), [['ta', null, [
   [Tx('Cilíndricas'), Tx('x = r·cos θ, y = r·sen θ, z = z')],
   [Tx('Esféricas'), Tx('x = r·sen φ·cos θ, y = r·sen φ·sen θ, z = r·cos φ')]]], ['pa', null, [
   Tx('El sistema de referencia es dextrógiro: X, Y y Z siguen la regla de la mano derecha.')]]]],
  [Tx('Coordenadas homogéneas'), [['li', null, [
   Tx('Son 4 números: (w·x, w·y, w·z, w). El último es la escala.'),
   Tx('El mismo punto se puede escribir de infinitas formas: (1, 2, 3, 1) y (2, 4, 6, 2) son el mismo.'),
   Tx('Con w = 1 los tres primeros son las cartesianas.'),
   Tx('La matriz 4×4 puede rotar, trasladar, cambiar la perspectiva y escalar. En robótica solo se usan las dos primeras.')]]]],
  [Tx('Ejemplo de los apuntes'), [['pa', null, [
   Tx('Un sistema está trasladado t = (5, 5, 1) sin girar. El punto p\' = (1, −2, 1), medido desde él, está en (5 + 1, 5 − 2, 1 + 1) = (6, 3, 2) visto desde el fijo.')]]]],
  [Tx('La matriz T, por delante y por detrás'), [['li', null, [
   Tx('Rotar y luego trasladar respecto al fijo da la misma T que trasladar y luego rotar respecto al móvil.'),
   Tx('La inversa de T cambia el punto de vista: el sistema 1 visto desde el 2. Es [Rᵀ, −Rᵀ·t].'),
   Tx('Grafo de transformaciones: un dibujo con los sistemas mundo (w), base del robot (r), efector final (e), herramienta (t) y objeto (o). Cada flecha es una T, y para ir de uno a otro se multiplican.')]]]],
  [Tx('Los 12 tipos de Euler'), [['ta', null, [
   ['Euler', 'ZXZ, XYX, YZY, ZYZ, XZX, YXY'],
   ['Tait-Bryan', 'XYZ, YZX, ZXY, XZY, ZYX, YXZ']]], ['pa', null, [
   Tx('ZYX también se llama RPY: roll, pitch y yaw (alabeo, cabeceo y guiñada). Los giros pueden ser sobre los ejes móviles o sobre los fijos, según el orden al multiplicar.')]]]],
  [Tx('De la matriz a los ángulos XYZ'), [['li', null, [
   Tx('β = arcsen(r₁₃), α = atan(−r₂₃ / r₃₃) y γ = atan(−r₁₂ / r₁₁). Vale si β no es 90° ni −90°.'),
   Tx('Si r₁₃ = 1, β = 90° y solo se saca la suma α + γ. Hay infinitas soluciones: es el bloqueo de Cardan.')]]]],
  [Tx('Cuaterniones, al detalle'), [['li', null, [
   Tx('Tienen una parte real y tres imaginarias (i, j, k). Su norma vale 1: la suma de los cuatro cuadrados es 1.'),
   Tx('Componer es multiplicarlos: delante si el giro es sobre los ejes fijos, detrás si es sobre los móviles. El orden importa.'),
   Tx('El giro inverso es el conjugado, que cambia de signo la parte imaginaria.'),
   Tx('Para girar un punto: q · p · q*. Si son muchos puntos, compensa pasar antes a matriz (9 productos y 12 sumas, una sola vez).'),
   Tx('De matriz a cuaternión: el primer número es ½·√(1 + r₁₁ + r₂₂ + r₃₃), si esa suma de la diagonal (la traza) es positiva.')]], ['ta', null, [
   [Tx('Ventajas'), Tx('Compactos, rápidos, sin bloqueo de Cardan y numéricamente estables.')],
   [Tx('Desventajas'), Tx('Difíciles de imaginar, y girar un punto cuesta más.')]]]]],
  [Tx('Palabras que usan los apuntes'), [['ta', null, [
   ['OXYZ, OUVW', Tx('OXYZ es el sistema fijo y OUVW, el móvil, pegado a la pieza.')],
   [Tx('Ortonormal'), Tx('Con ejes que miden 1 y son perpendiculares. Lo es la matriz de rotación.')],
   [Tx('Conjugado (q*)'), Tx('El cuaternión con la parte imaginaria cambiada de signo.')]]]]]],
 prog:()=>[
  [Tx('Qué hay en un lenguaje a nivel de robot'), [['li', null, [
   Tx('Configuración del robot, sistemas de coordenadas y herramienta.'),
   Tx('Movimientos: por articulaciones, en línea, en círculo o polinómicos.'),
   Tx('Entradas y salidas digitales, control de flujo, variables, ficheros y cuentas.'),
   Tx('Los lenguajes de cada marca son propietarios. De propósito general está ROS Industrial.')]]]],
  [Tx('Coger y dejar, en 9 pasos'), [['ta', null, [
   ['1', Tx('Ir encima de la pieza (coordinado o no).')],
   ['2', Tx('Aproximación: bajar.')],
   ['3', Tx('Cerrar la pinza.')],
   ['4', Tx('Evacuación: subir.')],
   ['5', Tx('Llevarla al destino (coordinado).')],
   ['6', Tx('Aproximación.')],
   ['7', Tx('Abrir la pinza.')],
   ['8', Tx('Evacuación.')],
   ['9', Tx('Irse (coordinado o no).')]]], ['pa', null, [
   Tx('Coordinado quiere decir que los ejes empiezan y acaban a la vez.')]]]],
  [Tx('Reglas para escribir RAPID'), [['li', null, [
   Tx('Un programa va dentro de MODULE ... ENDMODULE y empieza en PROC main().'),
   Tx('Las instrucciones acaban en punto y coma. Las palabras clave (PROC, WHILE...) no: se cierran con ENDPROC, ENDWHILE...'),
   Tx('Los comentarios empiezan por <code>!</code>.'),
   Tx('No distingue mayúsculas de minúsculas, pero se recomiendan mayúsculas en las palabras clave.'),
   Tx('Se asigna con <code>:=</code> y se compara con <code>=</code>. Distinto es <code>&lt;&gt;</code>.'),
   Tx('El signo + también junta textos.')]]]],
  [Tx('Funciones que ya vienen hechas'), [['ta', null, [
   ['Abs, Pow, Sqrt', Tx('Valor absoluto, potencia y raíz.')],
   ['Cos, Sin, Tan, ACos, ASin, ATan, ATan2', Tx('Trigonometría.')],
   ['BitAnd, BitOr, BitNeg, BitXor, BitLSh, BitRSh, BitCheck', Tx('Cuentas bit a bit.')],
   ['SetDO', Tx('Pone una salida digital a 0 o 1. Las entradas se llaman DI y las salidas, DO.')],
   ['TPWrite', Tx('Escribe en la consola (FlexPendant).')],
   ['CTime, CDate, ClkRead', Tx('Hora, fecha y cronómetro.')]]]]],
  [Tx('Control de flujo'), [['ta', null, [
   ['IF, ELSEIF, ELSE', Tx('Elegir según una condición.')],
   ['GOTO', Tx('Saltar a una etiqueta del programa.')],
   ['WHILE', Tx('Repetir mientras se cumpla algo.')],
   ['FOR', Tx('Repetir un número de veces.')],
   ['CONNECT, ISignalDI', Tx('ISignalDI elige la entrada que dispara la interrupción y CONNECT la une con su rutina TRAP.')],
   ['BREAK', Tx('En los apuntes, para salir de un bucle. En el robot real detiene el programa.')]]]]],
  [Tx('Tipos compuestos: qué llevan dentro'), [['ta', null, [
   ['pos', 'x, y, z'],
   ['orient', 'q1, q2, q3, q4'],
   ['pose', 'trans (pos), rot (orient)'],
   ['confdata', 'cfg1, cfg4, cfg6, cfgx'],
   ['robtarget', 'trans, rot, robconf, extax'],
   ['robjoint', 'rax_1 ... rax_6'],
   ['extjoint', 'eax_a ... eax_f'],
   ['jointtarget', 'robax, extax'],
   ['speeddata', 'v_tcp, v_ori, v_leax, v_reax'],
   ['zonedata', 'finep, pzone_tcp, pzone_ori, pzone_eax, zone_ori, zone_leax, zone_reax'],
   ['loaddata', 'mass, cog, aom, ix, iy, iz'],
   ['tooldata', 'robhold, tframe, tload'],
   ['wobjdata', 'robhold, ufprog, ufmec, uframe, oframe']]]]],
  [Tx('Qué significan esos campos'), [['li', null, [
   Tx('Se entra en un campo con un punto: <code>wobj2.oframe.trans.z := 38.3;</code>'),
   Tx('cfg1, cfg4 y cfg6 dicen en qué cuarto de vuelta está cada eje: 0 es de 0 a 90°, 1 de 90 a 180°, −1 de 0 a −90°. cfgx va de 0 a 7 y elige una de las 8 configuraciones. En un eje prismático, el número son los metros.'),
   Tx('9E9 en los ejes externos quiere decir que no hay eje conectado.'),
   Tx('robhold: si lo lleva el robot en la mano. tframe: dónde está la punta (TCP). tload: su carga.'),
   Tx('mass es la masa, cog el centro de gravedad, aom los ejes de inercia e ix, iy, iz los momentos de inercia.'),
   Tx('uframe es el sistema del usuario (la mesa) y oframe, el del objeto encima de ella.')]]]],
  [Tx('Velocidades y zonas ya hechas'), [['ta', null, [
   ['v5 ... v500', Tx('El número son los mm/s de la punta: v5, v10, v20, v50, v100, v200, v500.')],
   ['fine', Tx('0 mm. El único punto de paro.')],
   ['z0', Tx('0,3 mm. Ojo: es de paso, no de paro.')],
   ['z5 ... z200', Tx('El número son los milímetros: z5, z10, z50, z100, z200.')]]]]],
  [Tx('Extras de los movimientos'), [['ta', null, [
   ['\\V', Tx('Otra velocidad, en mm/s.')],
   ['\\T', Tx('Cuánto tiene que tardar, en segundos.')],
   ['\\Z', Tx('Otra zona, en mm.')],
   ['\\WObj', Tx('El objeto de trabajo desde el que se miden los puntos.')],
   ['AccSet a, r', Tx('Limita la aceleración (a) y lo rápido que crece (r), en tanto por ciento.')]]]]],
  [Tx('Palabras que usan los apuntes'), [['ta', null, [
   [Tx('Sangrado'), Tx('Dejar espacios al principio de la línea para que el programa se lea mejor.')],
   ['FlexPendant', Tx('La consola con pantalla de los robots ABB.')],
   [Tx('Mecanizado'), Tx('Seguir el contorno de una pieza con la herramienta, con muchos puntos seguidos.')]]]]]],
 cine:()=>[
  [Tx('Con qué método se saca cada una'), [['ta', null, [
   [Tx('Directa'), Tx('Trigonometría o Denavit-Hartenberg.')],
   [Tx('Inversa'), Tx('Solución analítica (con fórmulas) o aproximación numérica (probando y corrigiendo). Sirve para el movimiento cartesiano.')],
   [Tx('Diferencial'), Tx('Geometría diferencial o Denavit-Hartenberg. Es una aproximación lineal y sirve para el control cinemático.')]]], ['pa', null, [
   Tx('Directa e inversa son modelado absoluto (posiciones). La diferencial relaciona velocidades.')]]]],
  [Tx('Tamaño de la jacobiana de cada robot'), [['ta', null, [
   [Tx('Brazo o colaborativo de 6'), '6×6'],
   ['SCARA', '4×4'],
   [Tx('Delta de 4'), '4×4'],
   [Tx('Cartesiano'), '3×3'],
   [Tx('Redundante de n ejes'), '6×n']]], ['pa', null, [
   Tx('Filas: lo que puede hacer la punta. Columnas: las articulaciones. En el redundante no hay una función inversa única, porque hay infinitas soluciones.')]]]],
  [Tx('Las 8 configuraciones'), [['li', null, [
   Tx('Un brazo de 6 ejes llega a la misma postura de hasta 8 formas: hombro delante o detrás, codo arriba o abajo, y muñeca arriba o abajo. 2·2·2 = 8.'),
   Tx('La frontera entre una y otra es singular: para cambiar de configuración hay que pasar por una singularidad.')]]]],
  [Tx('D-H: qué hace falta y qué pasos se siguen'), [['li', null, [
   Tx('Hace falta conocer las medidas de los eslabones, el sentido de giro de los motores y el sistema de la base. Si falta algo, hay varias soluciones posibles.'),
   Tx('Los eslabones se numeran desde la base, que es el 0.'),
   Tx('Orden: ejes z, normal común, orígenes, ejes x, ejes y, y la tabla.'),
   Tx('z₀ apunta como la articulación 1, y el último z, igual que el anterior.'),
   Tx('La normal común depende de cómo están los dos ejes z: paralelos, coincidentes, se cortan o se cruzan.'),
   Tx('La matriz de cada fila es, por este orden: girar θ en Z, avanzar d en Z, avanzar a en X y girar α en X. Siempre respecto al sistema móvil.')]]]],
  [Tx('Mecanismo de 4 barras'), [['li', null, [
   Tx('Sus piezas son la base, el balancín de entrada (el del motor), el acoplador y el balancín de salida.'),
   Tx('El brazo paralelogramo lo usa para mover el codo con el motor puesto cerca de la base.')]]]],
  [Tx('Robot plano de 2 giros'), [['pa', null, [
   Tx('x = l₁·cos q₁ + l₂·cos(q₁ + q₂)<br>y = l₁·sen q₁ + l₂·sen(q₁ + q₂)')]]]],
  [Tx('La inversa de 6 ejes, paso a paso'), [['ta', null, [
   ['1', Tx('Punto de la muñeca: p = t − l₆·z.')],
   ['2', Tx('q₁ con la arcotangente de p<sub>y</sub> / p<sub>x</sub>. Dos soluciones: hombro delante o detrás.')],
   ['3', Tx('q₂ y q₃ con el teorema del coseno en el triángulo del brazo. Dos soluciones: codo arriba o abajo.')],
   ['4', Tx('La orientación que falta: ³R₆ = (⁰R₃)ᵀ · R.')],
   ['5', Tx('q₅ con el arcocoseno de r₃₃. Dos soluciones: muñeca arriba o abajo. Luego q₄ y q₆ con arcotangentes.')]]], ['pa', null, [
   Tx('Si r₃₃ vale 1 o −1, los ejes 4 y 6 están en línea y solo se puede saber su suma o su resta: es el mismo bloqueo de Cardan.')]]]],
  [Tx('Jacobiana geométrica y analítica'), [['ta', null, [
   [Tx('Geométrica'), Tx('Da la velocidad lineal y la angular (ω) de la punta.')],
   [Tx('Analítica'), Tx('En vez de ω, da la velocidad de los ángulos de Euler. Se saca de la geométrica con una matriz que depende del tipo de Euler.')],
   [Tx('Columna de revolución'), Tx('Arriba z × (t<sub>n</sub> − t), abajo z.')],
   [Tx('Columna prismática'), Tx('Arriba z, abajo ceros: deslizar no gira nada.')]]]]],
  [Tx('Palabras que usan los apuntes'), [['ta', null, [
   [Tx('Convención'), Tx('D-H es un acuerdo: reglas que todos usan igual. Da la parametrización mínima.')],
   [Tx('Mapa de velocidad'), Tx('Otro nombre de la jacobiana. En una singularidad se dice que «degenera».')],
   [Tx('Muñeca en línea'), Tx('Los tres últimos ejes se cortan en un punto. Es lo que permite el desacoplo.')]]]]]],
 tray:()=>[
  [Tx('Qué tiene que cumplir el generador'), [['li', null, [
   Tx('La trayectoria se tiene que poder hacer de verdad y, en general, ser suave.'),
   Tx('Con varias articulaciones, coordina los ejes.'),
   Tx('En cada instante da la posición, la velocidad y la aceleración de referencia.'),
   Tx('La velocidad es la integral de la aceleración, y la posición, la integral de la velocidad.')]]]],
  [Tx('Los cuatro ejemplos, con sus tiempos'), [['ta', null, [
   [Tx('Trapezoidal'), 'T₁ = 2, T₂ = 10, T = 12 s'],
   [Tx('En «S»'), 'T₁ = 2, T₂ = 4, T₃ = 10, T₄ = 12, T = 14 s'],
   [Tx('«S» parcial'), 'T₁ = 1, T₂ = 2, T₃ = 3, T₄ = 10, T₅ = 11, T₆ = 12, T = 13 s'],
   [Tx('Cúbico'), 'T = 15 s']]], ['pa', null, [
   Tx('Todos van de 0 a 20 con velocidad máxima 2. La aceleración máxima es 1, salvo en el cúbico, que no la fija (sale 0,53).')]]]],
  [Tx('Las cuentas de la «S»'), [['li', null, [
   Tx('El jerk (j) es lo rápido que cambia la aceleración. Es el tirón que notas.'),
   Tx('En la «S», j = a² / v = 1 / 2 y T₁ = a / j = v / a = 2 s. El arranque dura 2·T₁ = 4 s.'),
   Tx('En la «S» parcial, j se elige (aquí 1): T₁ = a / j = 1 s, T₂ = v / a = 2 s y T₃ = T₁ + T₂ = 3 s.'),
   Tx('Frenar dura lo mismo que arrancar.')]]]],
  [Tx('Las cuentas del polinomio cúbico'), [['li', null, [
   Tx('q(t) = a₀ + a₁·t + a₂·t² + a₃·t³. Sale parado y llega parado, así que a₀ = q₀ y a₁ = 0.'),
   Tx('La velocidad máxima está justo en la mitad. De ahí sale T = 1,5·(q<sub>T</sub> − q₀) / v = 1,5·20 / 2 = 15 s.'),
   Tx('a₂ = 3·(q<sub>T</sub> − q₀) / T² = 60 / 225 = 4 / 15 y a₃ = −2·(q<sub>T</sub> − q₀) / T³ = −40 / 3375 = −8 / 675.'),
   Tx('Ojo: la diapositiva pone a₂ = 3/10 y a₃ = −1/50, que no cumplen sus propias fórmulas (llegarían a 0, no a 20).')]]]],
  [Tx('Splines cúbicas naturales'), [['ta', null, [
   [Tx('Interpolación'), Tx('Cada tramo empieza en su punto.')],
   [Tx('Continuidad'), Tx('Donde acaba un tramo empieza el siguiente.')],
   [Tx('Suavidad'), Tx('En la unión coinciden la velocidad y la aceleración.')],
   [Tx('Natural'), Tx('La aceleración vale 0 al principio y al final.')]]], ['pa', null, [
   Tx('Ejemplo: pasar por 0, 10, 0, −10 y 0 cada 5 s. El primer tramo es 3·t − 0,04·t³ y el último, −10 + 0,6·(t − 15)² − 0,04·(t − 15)³. La diapositiva lleva dos erratas: un «−0,8·t²» de más en el primero y un signo + en el último.')]]]],
  [Tx('Palabras que usan los apuntes'), [['ta', null, [
   [Tx('«S» con saturación'), Tx('Otro nombre de la «S» parcial: la aceleración llega a su máximo y se queda ahí.')],
   [Tx('Condiciones de contorno'), Tx('Lo que fijas al principio y al final: posición, velocidad...')]]]]]],
 moto:()=>[
  [Tx('La unidad de control'), [['li', null, [
   Tx('Tiene dos partes: el generador de trayectoria y el controlador.'),
   Tx('El controlador hace que el robot siga la trayectoria con el menor error posible. Tiene una parte lineal (normalmente un PID) y, a veces, compensaciones.'),
   Tx('En robótica no conviene que haya sobreoscilación: si te pasas, puedes chocar.')]]]],
  [Tx('La parte eléctrica del motor'), [['pa', null, [
   'U = E + R·i + L·di/dt']], ['li', null, [
   Tx('La tensión U se reparte en la contraelectromotriz E, la resistencia R y la bobina L.'),
   Tx('Es un servomotor de imán permanente. Integrando la velocidad sale la posición.'),
   Tx('Cadena de bloques: tensión, corriente, par, velocidad y posición. E vuelve hacia atrás y se resta.')]]]],
  [Tx('Etapa de potencia: sus cinco funciones'), [['li', null, [
   Tx('Amplificar la potencia de la acción de control.'),
   Tx('Acondicionarla al motor.'),
   Tx('Proteger el motor.'),
   Tx('Conmutar los polos del motor, si hace falta.'),
   Tx('Aislar el controlador de la electrónica de potencia.')]]]],
  [Tx('Los dos modos, con su función de transferencia'), [['ta', null, [
   [Tx('Corriente, velocidad'), 'K<sub>A</sub>·K<sub>M</sub> / (J·s + b)'],
   [Tx('Corriente, posición'), 'K<sub>A</sub>·K<sub>M</sub> / (J·s² + b·s)'],
   [Tx('Tensión, velocidad'), 'K<sub>A</sub>·K<sub>M</sub> / (s·R·J + R·b + K<sub>M</sub>·(K<sub>A</sub>·K<sub>T</sub> + K<sub>n</sub>))']]], ['pa', null, [
   Tx('Para posición se divide otra vez entre s. En tensión se supone L ≈ 0 y se mide la velocidad con un tacómetro (K<sub>T</sub>). K<sub>A</sub> es la ganancia de la etapa.')]]]],
  [Tx('Las fórmulas de los reguladores'), [['ta', null, [
   ['P', 'u = K<sub>P</sub>·(q<sub>ref</sub> − q)'],
   ['PD', 'u = K<sub>P</sub>·(q<sub>ref</sub> − q) + K<sub>V</sub>·(q̇<sub>ref</sub> − q̇)'],
   ['PV', 'u = K<sub>P</sub>·(q<sub>ref</sub> − q) − K<sub>V</sub>·q̇'],
   ['PID', 'PD + K<sub>I</sub>·∫(q<sub>ref</sub> − q) dt']]], ['pa', null, [
   Tx('Con P y PD el sistema es de segundo orden. Si el discriminante es negativo, oscila. Con PID pasa a tercer orden. Controlar la velocidad es de primer orden.')]]]],
  [Tx('P, PD y PID en general'), [['ta', null, [
   [Tx('Ventajas'), Tx('Fáciles de montar y de ajustar, intuitivos, piden pocas cuentas y son bastante robustos.')],
   [Tx('Desventajas'), Tx('Son lineales y monovariables: cada uno mira una sola articulación.')]]], ['li', null, [
   Tx('El P no siempre es estable si el robot es elástico.'),
   Tx('El PID puede volverse inestable con rozamiento seco, que cambia de golpe.')]]]],
  [Tx('Dinámica inversa, al detalle'), [['li', null, [
   Tx('Un brazo no es lineal: hay gravedad, fuerzas centrífugas y de Coriolis. En una sola articulación se nota poco; en un brazo no se puede despreciar.'),
   Tx('Inercia: se suma J·q̈<sub>ref</sub> / (K<sub>A</sub>·K<sub>M</sub>).'),
   Tx('Gravedad: se suma m·g·l·cos(q) / (K<sub>A</sub>·K<sub>M</sub>). Con el brazo horizontal es máxima; vertical, vale 0.'),
   Tx('En teoría deja el error de posición en cero. Es imprescindible en sistemas muy acoplados, como un brazo.'),
   Tx('Si el modelo está mal, puede controlar peor que sin él.')]]]],
  [Tx('Palabras que usan los apuntes'), [['ta', null, [
   [Tx('Modo intensidad'), Tx('Lo mismo que modo corriente o modo par.')],
   [Tx('Prealimentación'), Tx('Sumar por adelantado lo que sabes que va a hacer falta, sin esperar al error.')],
   [Tx('Tiempo de establecimiento'), Tx('Lo que tarda en quedarse quieto en el punto.')],
   [Tx('Sobreoscilación'), Tx('Cuánto se pasa del punto antes de volver.')]]]]]],
 ctrl:()=>[
  [Tx('Las letras del control cinemático'), [['ta', null, [
   ['x', Tx('Postura de la punta: posición p y ángulos de Euler φ.')],
   ['x = f(q)', Tx('La cinemática directa.')],
   ['ẋ = J<sub>A</sub>(q)·q̇', Tx('La diferencial. J<sub>A</sub> es la jacobiana analítica, porque x lleva ángulos de Euler.')],
   ['q̇ = π(q)', Tx('La ley de control: mira dónde está el robot y dice a qué velocidad moverlo.')]]]]],
  [Tx('Cuándo J deja de ser cuadrada'), [['ta', null, [
   [Tx('Solo posición'), Tx('Orientación libre. Se usan las filas 1 a 3: J es de 3×6.')],
   [Tx('Todo menos un giro (γ)'), Tx('Por ejemplo, un taladro, que da igual cómo gire. Filas 1 a 5: J es de 5×6.')],
   [Tx('Posición y orientación'), Tx('Las 6 filas: J es de 6×6 y se invierte.')]]]]],
  [Tx('La ley del control PD'), [['pa', null, [
   'q̈ = J<sub>A</sub>⁻¹ · (ẍ<sub>ref</sub> − J̇<sub>A</sub>·q̇ + K<sub>P</sub>·e + K<sub>D</sub>·ė)']], ['li', null, [
   Tx('El error cumple ë + K<sub>D</sub>·ė + K<sub>P</sub>·e = 0, de segundo orden, y también va a cero.'),
   Tx('Hay que integrar dos veces: de aceleración a velocidad y de velocidad a posición. En el P, una.'),
   Tx('En los ejemplos, el P usa K<sub>P</sub> = 0,5, y el PD, K<sub>P</sub> = 5 y K<sub>D</sub> = 20.')]]]],
  [Tx('El espacio nulo en el control'), [['li', null, [
   Tx('A la velocidad de las articulaciones se le puede sumar cualquier ξ que cumpla J·ξ = 0. La punta no lo nota.'),
   Tx('Se usa para alejarse de los límites de las articulaciones o evitar choques.')]]]],
  [Tx('Palabras que usan los apuntes'), [['ta', null, [
   [Tx('Realimentación'), Tx('Medir dónde está el robot y usarlo para corregir.')],
   [Tx('Pseudoinversa (J†)'), Tx('Hace de inversa cuando la matriz no es cuadrada.')]]]]]]
};

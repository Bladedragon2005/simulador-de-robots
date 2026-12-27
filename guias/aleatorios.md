# Robots Aleatorio de robEval: método paso a paso

Cómo sacar directa, jacobiana e inversa de un robot que no conoces, con el Aleatorio 1 resuelto. Cada paso tiene primero qué hacer y debajo la solución del Aleatorio 1; si quieres intentarlo solo, tapa el bloque “Solución”. Todo usa los ficheros oficiales: trans y rot2euler con una sola salida en grados. El modelo está comprobado contra la pantalla de robEval (TCP, Euler y jacobiana en Home) y la inversa contra 2000 posiciones al azar.

## Guía rápida: cómo leer la pantalla de robEval

Esto es lo que significa cada parte de la pantalla y para qué te sirve en los ficheros. Pulsa siempre **Home** antes de mirar: así todas las q valen 0 y los números son los de tu tabla DH sin girar.

### Cada panel, de arriba abajo

| Panel en pantalla | Qué significa | Para qué lo usas | En el Aleatorio 1 (Home) |
| --- | --- | --- | --- |
| **Título de arriba** “Longitud eslabones: d1 …” | Las longitudes de los tramos del robot, en mm | Son los números d y a de tu tabla DH. Copia los nombres d1, d2… en tu código | d1 400, d2 300, d3 200 |
| **Posición Punto Muñeca** (Actual) | Dónde está la muñeca ahora | Si es igual que el TCP, no hay herramienta: `puntoMuneca = [posicionTCP; 1]`. Si es distinta, la diferencia es la longitud de la herramienta | (500, 0, 400) = TCP |
| **Orientación TCP (cuaterniones)** | La misma orientación escrita de otra forma | No la necesitas para los ficheros | — |
| **Orientación TCP Euler III (grados)** (Actual) | Giro X, giro Y, giro Z del extremo | Es lo que tiene que devolver tu `orientacionEulerTCP`. \[180 0 0\] = el extremo mira hacia abajo | \[180, 0, 0\] |
| **Posición TCP** (Actual) | Dónde está la punta del robot | Es lo que tiene que devolver tu `posicionTCP`. En Home te dice cuánto suman los tramos en cada dirección | (500, 0, 400) |
| Posición TCP: Deseada + **Generar / Mover** | Una localización de prueba | Para probar la inversa: Generar crea un objetivo, Mover lleva el robot con tu fichero (casilla B) | — |
| **Config.** | Codo arriba o abajo, frente o espalda | Para el algoritmo de robEval. Tu inversa elige su propia configuración | — |
| **Posición articulaciones** q1…q6 | Un slider por motor, con su rango | Cuenta cuántas hay que muevan algo. Rango ±360 = suele ser de revolución; un rango en mm (p. ej. 0 a 150) = prismática | q1, q2, q3 mueven; q4–q6 no |
| **Jacobiana** (tabla de 6 filas) | Cuánto se mueve el extremo al girar o empujar cada motor | La pista más importante: ver el apartado “El truco” más abajo | Columnas q1, q2, q3 con números |
| **Ejes** + Transp. (abajo) | Dibuja tus sistemas de coordenadas encima del robot | Para ver si tu directa coloca bien los ejes | — |
| **Dibujo 3D** | El robot. Flechas: **rojo = x, verde = y, azul = z** | Ver hacia dónde apunta cada tramo y cada eje | Columna de 400, brazo hacia +x, extremo con z (azul) hacia abajo |

### Cómo leer la tabla Jacobiana

Cada **columna** es un motor (q1, q2…). Cada columna tiene dos partes:

- **vx, vy, vz** (3 filas de arriba): hacia dónde y cuánto se mueve la punta si ese motor gira un poco. Un 500 significa que la punta está a 500 mm del eje.
- **wx, wy, wz** (3 filas de abajo): el **eje de giro** de ese motor. (0, 0, 1) = vertical hacia arriba; (0, 0, −1) = vertical hacia abajo; (0, −1, 0) = horizontal, hacia −y. Si los tres son 0, ese motor es **prismático** (no gira, empuja), y entonces vx, vy, vz es la dirección en la que empuja.

En el Aleatorio 1 se lee así:

- q1: w = (0, 0, 1). Gira sobre un eje vertical, es la base.
- q2: w = (0, −1, 0). Gira sobre un eje horizontal: sube y baja el brazo (hombro).
- q3: w = (0, 0, −1). Gira sobre un eje vertical que mira hacia abajo: mueve el último tramo a los lados (codo).

**La parte de abajo (w) es una flecha: el eje de giro.** La jacobiana no mueve nada: es una foto del robot en esa postura. Cada flecha recta es la columna w de un motor. La curva marca hacia dónde gira con q positivo, por la regla de la mano derecha: pon el pulgar en la flecha y los dedos al cerrarse marcan el giro.

![Aleatorio 1 en Home con el eje de giro de cada motor](img/aleatorio-1.png)

**La parte de arriba (v) es hacia dónde se mueve la punta** cuando ese motor gira en positivo. El número grande es la distancia de la punta al eje: 500 desde la base, 500 desde el hombro y 200 desde el codo. Compruébalo en robEval: en Home, sube el slider de q2 a +10 y verás que la punta sube.

![Qué le pasa a la punta al mover cada motor 30 grados](img/aleatorio-2.png)

### De la pantalla a cada fichero

| Fichero | Lo que sacas de la pantalla |
| --- | --- |
| **cinematicaDirecta** | Longitudes (título) → d y a de la tabla DH. Ejes w de la jacobiana → hacia dónde apunta cada z de la tabla, y de ahí los alpha. Muñeca = TCP o no → cómo calcular `puntoMuneca`. Para comprobar: TCP y Euler de Home tienen que salirte iguales |
| **jacobiana** | Número de columnas con algo → tamaño 6 x n. w = 0 → columna de prismática `[z; 0;0;0]`; w distinto de 0 → de revolución `[cross(z, pe − p); z]`. Para comprobar: tu J en Home tiene que ser la tabla de la pantalla |
| **cinematicaInversa** | La forma del robot (qué tramo va a dónde) para plantear la geometría. Para comprobar: Generar + Mover con la casilla B marcada |

Los pasos de abajo hacen todo esto con el Aleatorio 1, de principio a fin.

## Método general (vale para cualquier Aleatorio)

El orden es siempre el mismo: primero entiendes el robot en pantalla, luego escribes la directa, la compruebas con Home y después haces la jacobiana y la inversa.

1. **Leer la pantalla en Home:** las longitudes (título de arriba), la posición del TCP, la muñeca y el Euler.
2. **Tipos y ejes:** mueve cada slider y mira qué se mueve y cómo. La jacobiana que enseña robEval en Home te da la solución (truco de abajo).
3. **Tabla DH:** una fila por articulación.
4. **cinematicaDirecta:** comprueba que en Home te sale lo mismo que en pantalla.
5. **jacobiana:** tiene que coincidir con la tabla “Jacobiana” de robEval en Home.
6. **cinematicaInversa:** la parte difícil. Pruébala con “Generar” + “Mover”.
7. **Evaluar y leer el log.txt.**

### El truco: la jacobiana de la pantalla en Home

El panel “Jacobiana” de robEval enseña la jacobiana buena con el robot en la posición actual. En Home cada columna te dice cómo es esa articulación:

| Lo que ves en la columna i | Qué significa |
| --- | --- |
| wx, wy, wz = 0 | La articulación i es **prismática**. vx, vy, vz es la dirección en la que empuja |
| wx, wy, wz distinto de 0 | La articulación i es **de revolución**. (wx, wy, wz) es su eje de giro: es el z\_(i−1) de tu tabla DH |
| Toda la columna a 0 | Esa articulación no existe: el robot tiene menos de 6 |
| v = w × (TCP − p) | De ahí sacas por qué punto p pasa el eje |

Así sabes cuántas articulaciones hay, de qué tipo es cada una y hacia dónde apunta cada z de tu tabla DH. Con eso eliges los alpha sin adivinar.

## Pasos 1 y 2: leer el Aleatorio 1 y sus articulaciones

**Qué hacer:** pulsa Home y apunta lo que sale en pantalla. Luego mira la tabla Jacobiana columna a columna y deduce el tipo y el eje de cada articulación.

**Solución (Aleatorio 1).** Lo que dice la pantalla en Home:

![Aleatorio 1 en Home, visto en el simulador](img/aleatorio-3.png)

| Dato | Valor |
| --- | --- |
| Longitudes (título) | d1 = 400, d2 = 300, d3 = 200 |
| Posición TCP | (500, 0, 400) |
| Punto de muñeca | (500, 0, 400): igual que el TCP, así que no hay herramienta |
| Euler III | \[180, 0, 0\]: el extremo mira hacia abajo, como el SCARA |
| Columnas de la jacobiana con algo | Solo q1, q2 y q3: el robot tiene **3 articulaciones** |

La jacobiana en Home, columna a columna (v = parte lineal, w = eje):

| Columna | v (vx, vy, vz) | w (wx, wy, wz) | Conclusión |
| --- | --- | --- | --- |
| q1 | (0, 500, 0) | (0, 0, 1) | Revolución, eje **vertical hacia arriba** en el origen: la base gira |
| q2 | (0, 0, 500) | (0, −1, 0) | Revolución, eje **horizontal −y**: el hombro sube y baja el brazo |
| q3 | (0, −200, 0) | (0, 0, −1) | Revolución, eje **vertical hacia abajo**: el codo gira en horizontal |

Las tres columnas w dibujadas sobre el robot:

![Eje de giro de cada motor del Aleatorio 1](img/aleatorio-1.png)

Dónde está cada eje (con v = w × (TCP − p)):

- **q2:** (0, −1, 0) × (500 − px, 0, 400 − pz) = (−(400 − pz), 0, 500 − px). Para que dé (0, 0, 500) hace falta pz = 400 y px = 0. El hombro está en **(0, 0, 400)**, arriba de la columna de 400.
- **q3:** (0, 0, −1) × (500 − px, 0, 0) = (0, −(500 − px), 0). Para que dé (0, −200, 0) hace falta px = 300. El codo está en **(300, 0, 400)**, al final del brazo de 300.

Visto de lado se entiende mejor: cada eje pasa por un punto, y el número de v es la distancia de la punta a ese eje.

![Aleatorio 1 de lado: dónde está cada eje y por qué v vale 500, 500 y 200](img/aleatorio-5.png)

Resumen: una columna vertical de 400, encima un hombro que inclina el brazo de 300 arriba y abajo, y al final un codo que gira el último tramo de 200 a izquierda y derecha. Es un RRR, pero distinto del RRR de clase porque el último giro no es paralelo al segundo.

## Paso 3: tabla DH

**Qué hacer:** pon z0 hacia arriba en la base. Cada z\_i tiene que coincidir con el eje de la articulación i+1 que sacaste de la jacobiana (columna w). Elige alpha para que el z nuevo apunte ahí.

Recuerda cómo gira rotaX(alpha) el eje z: rotaX(90) lo lleva de z a −y (del sistema anterior), rotaX(−90) a +y y rotaX(180) a −z.

**Solución (Aleatorio 1):**

| Eslabón | theta | d | a | alpha | Por qué |
| --- | --- | --- | --- | --- | --- |
| 0-1 | q1 | 400 | 0 | 90 | Sube 400 hasta el hombro. El siguiente eje (q2) es −y, así que z1 = −y: alpha = 90 |
| 1-2 | q2 | 0 | 300 | 90 | Avanza 300 por x1 hasta el codo. El siguiente eje (q3) apunta abajo. En el sistema 1, abajo es −y1, así que alpha = 90 |
| 2-3 | q3 | 0 | 200 | 0 | Avanza 200 hasta el TCP. El z final sigue hacia abajo, como dice el Euler \[180, 0, 0\] |

Comprobación rápida en Home: el TCP sale en (0 + 300 + 200, 0, 400) = (500, 0, 400) y z3 apunta hacia abajo, igual que en pantalla.

Por qué el segundo alpha es 90: tras rotaX(90) del primer eslabón, el sistema 1 tiene x1 = x, y1 = arriba y z1 = −y. “Abajo” es −y1, y rotaX(90) lleva z a −y. Si pusieras −90, el z2 apuntaría arriba y q3 giraría al revés que en robEval: la directa sale mal en cuanto q3 ≠ 0.

Así quedan los sistemas de la tabla en Home. Fíjate en las flechas azules (z): cada una apunta igual que el eje w del motor siguiente del dibujo de arriba.

![Sistemas DH del Aleatorio 1 en Home](img/aleatorio-6.png)

## Paso 4: cinematicaDirecta

**Qué hacer:** una A por fila con `rotaZ(theta) * trans(0,0,d) * trans(a,0,0) * rotaX(alpha)`, acumular en T, rellenar T{4} a T{6} con la última y sacar las 3 salidas. Luego marca la casilla A, pulsa Home y activa “Ejes”: tus ejes tienen que caer encima del robot.

**Solución (Aleatorio 1):**

```matlab
function [T, posicionTCP, orientacionEulerTCP, puntoMuneca] = cinematicaDirecta(articulaciones)
d1 = 400; d2 = 300; d3 = 200;
q1 = articulaciones(1); q2 = articulaciones(2); q3 = articulaciones(3);

% DH (theta, d, a, alpha): [q1 d1 0 90] [q2 0 d2 90] [q3 0 d3 0]
A01 = rotaZ(q1) * trans(0,0,d1) * trans(0,0,0)  * rotaX(90);
A12 = rotaZ(q2) * trans(0,0,0)  * trans(d2,0,0) * rotaX(90);
A23 = rotaZ(q3) * trans(0,0,0)  * trans(d3,0,0) * rotaX(0);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3};  T{5} = T{3};  T{6} = T{3};       % solo hay 3 articulaciones

posicionTCP = T{3}(1:3,4);                       % columna 3x1
orientacionEulerTCP = rot2euler(T{3}(1:3,1:3));  % oficial: 1x3 en grados
puntoMuneca = [posicionTCP; 1];                  % sin herramienta: muñeca = TCP
end
```

**Comprobación con Home (q = 0):** posicionTCP = \[500; 0; 400\], orientacionEulerTCP = \[180 0 0\] y puntoMuneca = \[500; 0; 400; 1\]. Es lo mismo que en pantalla.

**Comprobación con otra postura**, q = \[30 20 −40\] (escríbelo en los sliders y compara con la pantalla):

- TCP = **(304.542, 324.273, 555.007)**
- Euler = **\[166.832, −15.189, 71.763\]**
- Codo (T{2}) en (244.139, 140.954, 502.606)

Si estos números coinciden con los de robEval, la directa está bien al 100%.

## Paso 5: jacobiana

**Qué hacer:** J de 6 x (número de articulaciones). Para cada articulación i de revolución, la columna i es `[cross(z_{i-1}, pe - p_{i-1}); z_{i-1}]`, con z y p sacados de T{i−1} (la base para i = 1).

**Solución (Aleatorio 1):** las 3 son de revolución, así que J es 6x3.

```matlab
function J = jacobiana(articulaciones)
T = cinematicaDirecta(articulaciones);
z0 = [0;0;1];      p0 = [0;0;0];
z1 = T{1}(1:3,3);  p1 = T{1}(1:3,4);
z2 = T{2}(1:3,3);  p2 = T{2}(1:3,4);
pe = T{3}(1:3,4);

J = zeros(6,3);
J(:,1) = [cross(z0, pe - p0); z0];
J(:,2) = [cross(z1, pe - p1); z1];
J(:,3) = [cross(z2, pe - p2); z2];
end
```

**Comprobación con Home:** tiene que salir exactamente la tabla de la pantalla.

|  | q1 | q2 | q3 |
| --- | --- | --- | --- |
| vx | 0 | 0 | 0 |
| vy | 500 | 0 | −200 |
| vz | 0 | 500 | 0 |
| wx | 0 | 0 | 0 |
| wy | 0 | −1 | 0 |
| wz | 1 | 0 | −1 |

Con q = \[30 20 −40\] la primera columna es (−324.273, 304.542, 0, 0, 0, 1). Puedes compararla con el panel Jacobiana de robEval moviendo los sliders a esos valores.

## Paso 6: cinematicaInversa

**Qué hacer:** busca una relación geométrica sencilla entre lo que te dan (posición p y rotación R del extremo) y las q. Con 3 articulaciones y 6 datos, el truco es usar también la orientación: las columnas de R son los ejes del extremo, y te dicen hacia dónde apunta cada eslabón.

**Solución (Aleatorio 1).** La idea en 4 pasos:

1. **El último tramo de 200 va por x3**, que es la primera columna de R. Así que el TCP es: hombro + 300·x2 + 200·x3, con el hombro en (0, 0, 400). Despejando, la dirección del brazo de 300 es `x2 = (p − hombro − 200·x3) / 300`.
2. **q2 (hombro):** mirando la directa, x2 = (cos q2·cos q1, cos q2·sin q1, sin q2) y z3 = (sin q2·cos q1, sin q2·sin q1, −cos q2). Así que sin q2 = x2(3) y cos q2 = −z3(3): `q2 = atan2d(x2(3), -z3(3))`.
3. **q1 (base):** la dirección horizontal (cos q1, sin q1) sale de juntar x2 y z3: `q1 = atan2d(c2*x2(2) + s2*z3(2), c2*x2(1) + s2*z3(1))`. Así funciona aunque el brazo esté vertical.
4. **q3 (codo):** es el ángulo de x3 dentro del plano formado por x2 e y2 = (sin q1, −cos q1, 0): `q3 = atan2d(dot(x3, y2), dot(x3, x2))`.

```matlab
function q_deseada = cinematicaInversa(locDeseada)
d1 = 400; d2 = 300; d3 = 200;
R  = locDeseada(1:3,1:3);
p  = locDeseada(1:3,4);
x3 = R(:,1);                         % dirección del último tramo
z3 = R(:,3);                         % eje del motor 3

hombro = [0; 0; d1];
x2 = (p - hombro - d3*x3) / d2;      % dirección del brazo de 300

q2 = atan2d(x2(3), -z3(3));
c2 = cosd(q2); s2 = sind(q2);
q1 = atan2d(c2*x2(2) + s2*z3(2), c2*x2(1) + s2*z3(1));

y2 = [sind(q1); -cosd(q1); 0];
q3 = atan2d(dot(x3, y2), dot(x3, x2));

q_deseada = [q1 q2 q3 0 0 0];        % 6 elementos
end
```

Es analítica (solo atan2d, cosd, sind y productos), sin cálculo simbólico ni optimización, como se pide en el examen. Comprobada con 2000 posturas al azar: siempre vuelve a la misma localización.

**Ejemplo numérico** con la localización de q = \[30 20 −40\] (paso 4):

- p = (304.542, 324.273, 555.007), x3 = (0.302, 0.917, 0.262), z3 = (0.296, 0.171, −0.940).
- x2 = ((304.542, 324.273, 555.007) − (0, 0, 400) − 200·x3) / 300 = (244.1, 140.9, 102.6) / 300 = **(0.814, 0.470, 0.342)**.
- q2 = atan2d(0.342, 0.940) = **20**.
- q1 = atan2d(0.940·0.470 + 0.342·0.171, 0.940·0.814 + 0.342·0.296) = atan2d(0.500, 0.866) = **30**.
- y2 = (0.5, −0.866, 0). dot(x3, y2) = −0.643, dot(x3, x2) = 0.766. q3 = atan2d(−0.643, 0.766) = **−40**.

Sale \[30 20 −40\], la postura de partida.

**Por qué no basta con la posición:** con solo (x, y, z) hay varias soluciones (base girada 180° con el hombro al revés, codo a un lado o al otro). Cada una deja el extremo con otra orientación, y robEval puntúa también la orientación. Usando x3 y z3 sale la única que acierta las dos.

## Paso 7: evaluar y errores típicos

**Qué hacer:** pon los 3 ficheros del Aleatorio 1 en **una carpeta aparte** con robEval.p y los 5 oficiales, para no machacar los del SCARA. Abre robEval, **elige Aleatorio1** al empezar, marca A, B y C con tus ficheros y pulsa “Evaluar código”. Luego abre log.txt.

**Solución: qué tiene que salir.** 50/50 en todo y nota 10. En el log, la muñeca sale con 4 números (…, 1.000) y la diferencia es 0.000.

Errores típicos en un Aleatorio:

| Lo que ves en el log | Causa probable | Arreglo |
| --- | --- | --- |
| Todo mal aunque el código esté bien, y la muñeca deseada = TCP deseado con Euler raros | Has elegido otro robot al abrir robEval (p. ej. Aleatorio 1 con los ficheros del SCARA) | Cierra robEval y elige el robot correcto |
| Directa: posición bien en Home, mal en el resto | Un alpha con el signo cambiado (90 en vez de −90) | Compara tus z con las columnas w de la jacobiana en Home |
| Euler con el tercer número cambiado de signo | Un eje z al revés en el último eslabón | Revisa el alpha del penúltimo eslabón |
| Jacobiana mal y directa bien | Usar z\_i en vez de z\_(i−1), o J de 6x6. Si falla solo en algunas iteraciones: la inversa está mal (robEval evalúa J con las q de tu inversa) | La columna i usa T{i−1}; J = zeros(6, n) |
| Inversa: posición bien, orientación mal | Solución con la configuración equivocada | Usa la orientación (x3, z3) como en el paso 6 |
| ERROR FUNCIÓN en la directa y la jacobiana | `[rX,rY,rZ] = rot2euler(...)` o `tras(` | `rot2euler(R)` con una salida; `trans(` |

### Para un Aleatorio nuevo en el examen

Los Aleatorios 2, 3 y 4 están resueltos más abajo con este mismo método. En el examen te saldrá otro: pulsa Home, apunta las longitudes del título, los paneles de la izquierda y las columnas de la jacobiana, y sigue los pasos 1 a 7.

Los ficheros `.m` de todos estos robots están en la carpeta [`matlab/`](../matlab).

## Aleatorio 2 resuelto

Mismo método, pasos 1 a 7, aplicado al Aleatorio 2 en Home (d1 400, d2 300, d3 200, d4 100). Comprobado en Python: la jacobiana en Home sale idéntica a la de la pantalla y la inversa acierta 3000 de 3000 posturas aleatorias.

### Pasos 1 y 2: leer la pantalla en Home

| Panel | Valor en Home | Qué te dice |
| --- | --- | --- |
| Posición TCP | (300, 300, 400) | la punta está a 400 de altura |
| Punto Muñeca | (300, 200, 400) | la muñeca NO es el TCP: hay 100 de herramienta (d4) |
| Euler | \[-90, 0, 0\] | la herramienta está girada -90 en X: su z apunta a +Y |

Columnas de la jacobiana (v arriba, w abajo):

| Motor | v | w = eje | Dónde está el eje |
| --- | --- | --- | --- |
| q1 | (-300, 300, 0) | +Z | vertical por el origen (base) |
| q2 | (0, 0, 300) | -Y | horizontal en el hombro (0, 0, 400) |
| q3 | (300, 0, 0) | -Z | vertical en el codo (300, 0, 400) |
| q4 | (0, 0, 0) | +Y | a lo largo del antebrazo (v = 0: pasa por el TCP) |
| q5 | (100, 0, 0) | -Z | vertical en la muñeca (300, 200, 400) |
| q6 | (0, 0, 0) | +Y | a lo largo de la herramienta (pasa por el TCP) |

Los 6 tienen w distinto de 0, así que son 6 motores de revolución. El robot en Home es: columna de 400, brazo de 300 en X hasta el codo, antebrazo de 200 en Y hasta la muñeca y herramienta de 100 en Y hasta el TCP. Los ejes 4, 5 y 6 se cortan en la muñeca: es una muñeca esférica, como la del IRB140.

Cómo se sacan las posiciones con v = w × (TCP - punto del eje), por ejemplo q3: w = (0,0,-1) y v = (300,0,0) → el eje está a 300 del TCP en -Y, es decir en x = 300, y = 0: el codo.

### Paso 3: tabla DH

Regla: z(i-1) es el eje del motor i. Todas las x se han elegido iguales a +X en Home, así que no hay offsets en θ.

| Eslabón | θ | d | a | α | Por qué |
| --- | --- | --- | --- | --- | --- |
| 0-1 | q1 | 400 | 0 | 90 | subo 400 por la columna hasta el hombro; giro z de +Z (z0) a -Y (z1) |
| 1-2 | q2 | 0 | 300 | 90 | avanzo 300 en X (brazo) hasta el codo; giro z de -Y (z1) a -Z (z2) |
| 2-3 | q3 | 0 | 0 | 90 | eje 3 y eje 4 se cortan en el codo; giro z de -Z (z2) a +Y (z3) |
| 3-4 | q4 | 200 | 0 | -90 | avanzo 200 por z3 (antebrazo) hasta la muñeca; giro z de +Y (z3) a -Z (z4) |
| 4-5 | q5 | 0 | 0 | 90 | ejes 5 y 6 se cortan en la muñeca; giro z de -Z (z4) a +Y (z5) |
| 5-6 | q6 | 100 | 0 | 0 | avanzo 100 por z5 (herramienta) hasta el TCP |

Comprobación del signo de α: rotaX(α) aplicado a la z vieja tiene que dar la z nueva. Por ejemplo eslabón 3-4: rotaX(-90)·(0,1,0) = (0,0,-1). Correcto.

### Paso 4: cinemática directa

La muñeca es el origen de T{5} (no el TCP), en 4x1 homogéneo.

```matlab
function [T, posicionTCP, orientacionEulerTCP, puntoMuneca] = cinematicaDirecta(articulaciones)
% robEval v17 - Aleatorio2 (d1 400, d2 300, d3 200, d4 100). 6 de revolucion.
d1 = 400; d2 = 300; d3 = 200; d4 = 100;
q = articulaciones;

% DH (theta, d, a, alpha)
A01 = rotaZ(q(1)) * trans(0,0,d1) * trans(0,0,0)  * rotaX(90);
A12 = rotaZ(q(2)) * trans(0,0,0)  * trans(d2,0,0) * rotaX(90);
A23 = rotaZ(q(3)) * trans(0,0,0)  * trans(0,0,0)  * rotaX(90);
A34 = rotaZ(q(4)) * trans(0,0,d3) * trans(0,0,0)  * rotaX(-90);
A45 = rotaZ(q(5)) * trans(0,0,0)  * trans(0,0,0)  * rotaX(90);
A56 = rotaZ(q(6)) * trans(0,0,d4) * trans(0,0,0)  * rotaX(0);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4} * A45;
T{6} = T{5} * A56;

posicionTCP = T{6}(1:3,4);                        % columna 3x1
orientacionEulerTCP = rot2euler(T{6}(1:3,1:3));   % oficial: 1x3 en grados
puntoMuneca = [T{5}(1:3,4); 1];                   % centro de la muneca, 4x1
end
```

Comprobación en Home: posicionTCP = \[300;300;400\], puntoMuneca = \[300;200;400;1\], Euler = \[-90 0 0\]. Con q = \[30 20 -40 10 50 -30\]: TCP = (31,395; 307,888; 451,771) y muñeca = (62,915; 213,234; 458,637).

### Paso 5: jacobiana (6x6)

```matlab
function J = jacobiana(articulaciones)
% robEval v17 - Aleatorio2: 6 de revolucion -> J de 6x6
T = cinematicaDirecta(articulaciones);
z0 = [0;0;1];      p0 = [0;0;0];
z1 = T{1}(1:3,3);  p1 = T{1}(1:3,4);
z2 = T{2}(1:3,3);  p2 = T{2}(1:3,4);
z3 = T{3}(1:3,3);  p3 = T{3}(1:3,4);
z4 = T{4}(1:3,3);  p4 = T{4}(1:3,4);
z5 = T{5}(1:3,3);  p5 = T{5}(1:3,4);
pe = T{6}(1:3,4);

J = zeros(6,6);
J(:,1) = [cross(z0, pe - p0); z0];
J(:,2) = [cross(z1, pe - p1); z1];
J(:,3) = [cross(z2, pe - p2); z2];
J(:,4) = [cross(z3, pe - p3); z3];
J(:,5) = [cross(z4, pe - p4); z4];
J(:,6) = [cross(z5, pe - p5); z5];
end
```

Comprobación: en Home tiene que salir exactamente la tabla de columnas del paso 1 y 2.

### Paso 6: cinemática inversa

Como hay muñeca esférica, se separa en dos problemas (desacoplo):

1. **Centro de la muñeca.** Desde el TCP retrocedes 100 por el eje z de la herramienta (3ª columna de R): pw = p - 100·R(:,3).
2. **q3.** Del hombro (0,0,400) a la muñeca hay un vector w = 300·x2 + 200·(eje del antebrazo). Su longitud solo depende de q3: |w|² = (300 + 200·s3)² + (200·c3)² = 130000 + 120000·s3. Despejas s3, y c3 = +√(1 - s3²) (en Home c3 = 1).
3. **q2 y q1.** Con A = 300 + 200·s3 y B = -200·c3: la altura de la muñeca es A·s2 = w(3), y la parte horizontal es A·c2 = √(wx² + wy² - B²). Así q2 = atan2d(w(3), A·c2). Para q1, la dirección horizontal hacia la muñeca está girada respecto a q1 por culpa del lado B: q1 = atan2d(wy, wx) - atan2d(-B, A·c2).
4. **q4, q5, q6.** Con q1, q2, q3 ya sabes R03 (T{3} de tu directa con q4 = q5 = q6 = 0). Lo que falta es R36 = R03'·R. Como rotaX(-90)·rotaZ(q5)·rotaX(90) es un giro en Y, R36 = rotaZ(q4)·rotaY(q5)·rotaZ(q6), un Euler ZYZ:
   - r33 = cos q5 y √(r13² + r23²) = sin q5 → q5
   - r13 = c4·s5, r23 = s4·s5 → q4 = atan2d(r23, r13)
   - r31 = -s5·c6, r32 = s5·s6 → q6 = atan2d(r32, -r31)
   - Si q5 = 0 (como en Home) q4 y q6 giran sobre el mismo eje: pones q4 = 0 y sacas q6 de r11 y r21.

```matlab
function q_deseada = cinematicaInversa(locDeseada)
% robEval v17 - Aleatorio2. Desacoplo: posicion de la muneca -> q1,q2,q3; orientacion -> q4,q5,q6
d1 = 400; d2 = 300; d3 = 200; d4 = 100;
R = locDeseada(1:3,1:3);
p = locDeseada(1:3,4);

% 1) centro de la muneca: retrocedo d4 por el eje z de la herramienta
pw = p - d4*R(:,3);
w  = pw - [0;0;d1];               % vector hombro -> muneca

% 2) q3: |w|^2 = (d2 + d3*s3)^2 + (d3*c3)^2
s3 = (dot(w,w) - d2^2 - d3^2) / (2*d2*d3);
s3 = max(-1, min(1, s3));
c3 = sqrt(1 - s3^2);              % codo "positivo" (en Home c3 = 1)
q3 = atan2d(s3, c3);

% 3) q2 y q1: w = A*x2 + B*y2,  A = d2 + d3*s3,  B = -d3*c3
A  = d2 + d3*s3;
B  = -d3*c3;
Ac2 = sqrt(max(0, w(1)^2 + w(2)^2 - B^2));   % parte horizontal del brazo
q2 = atan2d(w(3), Ac2);
q1 = atan2d(w(2), w(1)) - atan2d(-B, Ac2);

% 4) q4,q5,q6: R36 = R03' * R es un Euler ZYZ
T = cinematicaDirecta([q1 q2 q3 0 0 0]);
r = T{3}(1:3,1:3)' * R;
if hypot(r(1,3), r(2,3)) < 1e-9     % singularidad: q5 = 0
    q4 = 0;  q5 = 0;  q6 = atan2d(r(2,1), r(1,1));
else
    q5 = atan2d(hypot(r(1,3), r(2,3)), r(3,3));
    q4 = atan2d(r(2,3), r(1,3));
    q6 = atan2d(r(3,2), -r(3,1));
end

q_deseada = [q1 q2 q3 q4 q5 q6];
end
```

robEval comprueba la inversa con su propia directa, así que vale cualquier configuración (codo arriba o abajo) mientras el TCP y la orientación coincidan. Recuerda: si la inversa falla, la jacobiana también baja nota (la evalúa con los ángulos de tu inversa).

### Paso 7: evaluar

Copia los 3 ficheros en una carpeta aparte con robEval, elige Aleatorio 2 en robEval, marca directa, inversa y jacobiana y pulsa Evaluar código.

## Aleatorio 3 resuelto

Mismo método, con el Aleatorio 3 en Home (d1 300, d2 40, d3 200, d4 75). Novedad: **q2 es prismática** (se desliza, no gira). Comprobado en Python: la jacobiana en Home sale idéntica a la de la pantalla y la inversa acierta 3000 de 3000 posturas aleatorias.

### Pasos 1 y 2: leer la pantalla en Home

| Panel | Valor en Home | Qué te dice |
| --- | --- | --- |
| Posición TCP | (-40, 0, 575) | 300 + 200 + 75 = 575 de altura; -40 en X por el deslizador |
| Punto Muñeca | (-40, 0, 500) | la muñeca está 75 por debajo del TCP (herramienta d4 = 75) |
| Euler | \[0, 0, 90\] | la herramienta está girada 90 en Z: su x apunta a +Y y su z sigue hacia arriba |

Columnas de la jacobiana (v arriba, w abajo):

| Motor | v | w = eje | Tipo y dónde está el eje |
| --- | --- | --- | --- |
| q1 | (0, -40, 0) | +Z | revolución, vertical por el origen |
| q2 | (-1, 0, 0) | (0, 0, 0) | **prismática**: w = 0, se desliza en -X |
| q3 | (0, 275, 0) | -X | revolución, horizontal a 300 de altura (275 = 575 - 300) |
| q4 | (0, 0, 0) | +Z | revolución, vertical, pasa por el TCP |
| q5 | (0, 75, 0) | -X | revolución, horizontal en la muñeca (500 de altura) |
| q6 | (0, 0, 0) | +Z | revolución, vertical, pasa por el TCP |

Robot en Home: columna de 300 (q1 gira sobre ella), barra horizontal por la que se desliza el carro q2 en -X (en Home ya está a 40: por eso el TCP tiene x = -40), q3 gira alrededor de esa barra, brazo de 200 hacia arriba hasta la muñeca y herramienta de 75 hacia arriba. Los ejes 4, 5 y 6 se cortan en la muñeca: muñeca esférica, como en el Aleatorio 2.

### Paso 3: tabla DH

Dos cosas nuevas:

- **Offset en θ1 de +90.** x1 tiene que ser perpendicular a z0 (+Z) y a z1 (-X), así que solo puede ser ±Y. Con x1 = +Y hay que girar 90 desde x0 = +X: θ1 = q1 + 90.
- **Prismática en 1-2.** La variable va en d (d = q2 + 40), y θ es fijo (0). Como z1 y z2 son la misma recta (la barra), a = 0 y α = 0.

| Eslabón | θ | d | a | α | Por qué |
| --- | --- | --- | --- | --- | --- |
| 0-1 | q1 + 90 | 300 | 0 | -90 | subo 300 por la columna; x1 = +Y (de ahí el +90); giro z de +Z (z0) a -X (z1) |
| 1-2 | 0 | q2 + 40 | 0 | 0 | prismática: me deslizo q2 + 40 por la barra (z1 = -X); z2 sigue siendo -X |
| 2-3 | q3 | 0 | 0 | 90 | el eje 3 (-X) y el eje 4 (+Z) se cortan ahí; giro z de -X (z2) a +Z (z3) |
| 3-4 | q4 | 200 | 0 | -90 | subo 200 por z3 hasta la muñeca; giro z de +Z (z3) a -X (z4) |
| 4-5 | q5 | 0 | 0 | 90 | ejes 5 y 6 se cortan en la muñeca; giro z de -X (z4) a +Z (z5) |
| 5-6 | q6 | 75 | 0 | 0 | subo 75 por z5 (herramienta) hasta el TCP |

Comprobación del signo de α con x = +Y: girar +90 en Y lleva -X a +Z; girar -90 lleva +Z a -X. Y al final x6 = +Y, z6 = +Z, que es justo el Euler \[0 0 90\] de la pantalla.

### Paso 4: cinemática directa

```matlab
function [T, posicionTCP, orientacionEulerTCP, puntoMuneca] = cinematicaDirecta(articulaciones)
% robEval v17 - Aleatorio3 (d1 300, d2 40, d3 200, d4 75). q2 es PRISMATICA.
d1 = 300; d2 = 40; d3 = 200; d4 = 75;
q = articulaciones;

% DH (theta, d, a, alpha)
A01 = rotaZ(q(1)+90) * trans(0,0,d1)      * trans(0,0,0) * rotaX(-90);
A12 = rotaZ(0)       * trans(0,0,q(2)+d2) * trans(0,0,0) * rotaX(0);
A23 = rotaZ(q(3))    * trans(0,0,0)       * trans(0,0,0) * rotaX(90);
A34 = rotaZ(q(4))    * trans(0,0,d3)      * trans(0,0,0) * rotaX(-90);
A45 = rotaZ(q(5))    * trans(0,0,0)       * trans(0,0,0) * rotaX(90);
A56 = rotaZ(q(6))    * trans(0,0,d4)      * trans(0,0,0) * rotaX(0);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4} * A45;
T{6} = T{5} * A56;

posicionTCP = T{6}(1:3,4);                        % columna 3x1
orientacionEulerTCP = rot2euler(T{6}(1:3,1:3));   % oficial: 1x3 en grados
puntoMuneca = [T{5}(1:3,4); 1];                   % centro de la muneca, 4x1
end
```

Comprobación en Home: posicionTCP = \[-40;0;575\], puntoMuneca = \[-40;0;500;1\], Euler = \[0 0 90\]. Con q = \[30 100 -40 10 50 -30\]: TCP = (-71,782; -175,623; 526,508) y muñeca = (-56,965; -181,334; 453,209).

### Paso 5: jacobiana (6x6)

La columna de la prismática es distinta: v = su eje y w = 0.

```matlab
function J = jacobiana(articulaciones)
% robEval v17 - Aleatorio3: R P R R R R -> J de 6x6
T = cinematicaDirecta(articulaciones);
z0 = [0;0;1];      p0 = [0;0;0];
z1 = T{1}(1:3,3);
z2 = T{2}(1:3,3);  p2 = T{2}(1:3,4);
z3 = T{3}(1:3,3);  p3 = T{3}(1:3,4);
z4 = T{4}(1:3,3);  p4 = T{4}(1:3,4);
z5 = T{5}(1:3,3);  p5 = T{5}(1:3,4);
pe = T{6}(1:3,4);

J = zeros(6,6);
J(:,1) = [cross(z0, pe - p0); z0];
J(:,2) = [z1; 0; 0; 0];                 % prismatica: v = eje, w = 0
J(:,3) = [cross(z2, pe - p2); z2];
J(:,4) = [cross(z3, pe - p3); z3];
J(:,5) = [cross(z4, pe - p4); z4];
J(:,6) = [cross(z5, pe - p5); z5];
end
```

Comprobación: en Home tiene que salir exactamente la tabla de columnas de los pasos 1 y 2.

### Paso 6: cinemática inversa

Otra vez desacoplo, como en el Aleatorio 2:

1. **Centro de la muñeca:** pw = p - 75·R(:,3). Llamo w = pw - (0, 0, 300).
2. **q3.** El brazo de 200 se inclina q3 desde la vertical, así que la altura de la muñeca sobre la barra es w(3) = 200·cos q3. De ahí c3, y s3 = +√(1 - c3²).
3. **q2 y q1.** En planta, la muñeca está a L = q2 + 40 hacia atrás por la barra y a h = 200·s3 hacia el lado: (wx, wy) = L·(-c1, -s1) + h·(-s1, c1). Por Pitágoras L = √(wx² + wy² - h²), y q2 = L - 40. El ángulo: q1 = atan2d(wy, wx) - atan2d(h, -L).
4. **q4, q5, q6.** Igual que en el Aleatorio 2: R36 = R03'·R es un Euler ZYZ (rotaX(-90)·rotaZ(q5)·rotaX(90) es un giro en Y).

```matlab
function q_deseada = cinematicaInversa(locDeseada)
% robEval v17 - Aleatorio3. Desacoplo: muneca -> q1,q2,q3; orientacion -> q4,q5,q6
d1 = 300; d2 = 40; d3 = 200; d4 = 75;
R = locDeseada(1:3,1:3);
p = locDeseada(1:3,4);

% 1) centro de la muneca: retrocedo d4 por el eje z de la herramienta
pw = p - d4*R(:,3);
w  = pw - [0;0;d1];               % vector desde (0,0,300) hasta la muneca

% 2) q3: la altura de la muneca solo depende de q3 -> w(3) = d3*cos(q3)
c3 = max(-1, min(1, w(3)/d3));
s3 = sqrt(1 - c3^2);
q3 = atan2d(s3, c3);

% 3) q2 y q1: en horizontal, w = L*(-c1,-s1) + h*(-s1,c1), con L = q2+d2, h = d3*s3
h  = d3*s3;
L  = sqrt(max(0, w(1)^2 + w(2)^2 - h^2));
q2 = L - d2;
q1 = atan2d(w(2), w(1)) - atan2d(h, -L);

% 4) q4,q5,q6: R36 = R03' * R es un Euler ZYZ
T = cinematicaDirecta([q1 q2 q3 0 0 0]);
r = T{3}(1:3,1:3)' * R;
if hypot(r(1,3), r(2,3)) < 1e-9     % singularidad: q5 = 0
    q4 = 0;  q5 = 0;  q6 = atan2d(r(2,1), r(1,1));
else
    q5 = atan2d(hypot(r(1,3), r(2,3)), r(3,3));
    q4 = atan2d(r(2,3), r(1,3));
    q6 = atan2d(r(3,2), -r(3,1));
end

q_deseada = [q1 q2 q3 q4 q5 q6];
end
```

### Paso 7: evaluar

Copia los 3 ficheros en una carpeta aparte con robEval, elige Aleatorio 3 en robEval, marca directa, inversa y jacobiana y pulsa Evaluar código.

## Aleatorio 4 resuelto

En Home: d1 400, d2 300, d3 20, d4 200, d5 100. Comprobado en Python: TCP, orientación y jacobiana en Home iguales a la pantalla; la inversa acierta 3000 de 3000 posturas.

### Pasos 1 y 2: leer la pantalla en Home

| Panel | Valor en Home | Qué te dice |
| --- | --- | --- |
| Posición TCP | (20, 300, 700) | 400 de columna + 200 + 100 de altura; 300 en Y; 20 en X por el deslizador |
| Punto Muñeca | (20, 300, 500) | 200 por debajo del TCP |
| Euler | \[0, -90, 0\] | giro de -90 en Y: la x de la herramienta apunta arriba (+Z), su y a +Y y su z a -X |

| Motor | v | w = eje | Tipo y dónde está el eje |
| --- | --- | --- | --- |
| q1 | (-300, 20, 0) | +Z | revolución, vertical por el origen |
| q2 | (1, 0, 0) | (0, 0, 0) | prismática, se desliza en +X |
| q3 | (0, -300, 0) | +X | revolución, horizontal en y = 300, z = 400 (700 - 300) |
| q4 | (100, 0, 0) | +Y | revolución, horizontal en x = 20, z = 600 (700 - 100) |
| q5, q6 | 0 | 0 | columnas a cero: **solo hay 4 articulaciones** |

Robot en Home: columna de 400, brazo de 300 en +Y hasta la barra, carro q2 que se desliza por la barra en X (en Home ya está en 20), q3 gira alrededor de la barra, brazo de 200 hacia arriba hasta el eje de q4 (z = 600) y último brazo de 100 hasta el TCP (z = 700).

### Paso 3: tabla DH

| Eslabón | θ | d | a | α | Por qué |
| --- | --- | --- | --- | --- | --- |
| 0-1 | q1 + 90 | 400 | 300 | 90 | subo 400 y avanzo 300 por x1 = +Y (de ahí el +90) hasta la barra; giro z de +Z (z0) a +X (z1) |
| 1-2 | 0 | q2 + 20 | 0 | 0 | prismática: me deslizo q2 + 20 por la barra (z1 = +X); z2 sigue siendo +X |
| 2-3 | q3 + 90 | 0 | 200 | 90 | x3 = +Z (hacia arriba, por eso +90 desde x2 = +Y); avanzo 200 hasta el eje de q4; giro z de +X (z2) a +Y (z3) |
| 3-4 | q4 | 0 | 100 | 0 | avanzo 100 por x4 = +Z hasta el TCP; la z se queda igual (z4 = z3 = +Y), α = 0. Comprobado en robEval: 0 fallos (el Euler \[0 -90 0\] de Home es un caso especial y no distingue) |

Como solo hay 4 articulaciones: T{5} = T{6} = T{4} y la jacobiana es de 6x4.

### Paso 4: cinemática directa

La muñeca: en Home está 200 por debajo del TCP, así que se toma TCP - 200·x4 (x4 es la dirección del último brazo). Es la parte menos segura: si robEval da 0 aciertos en la muñeca, usa la línea alternativa comentada.

```
function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
% robEval v17 - Aleatorio4 (l1 400, l2 300, l3 20, l4 200, l5 100). R P R R (4 articulaciones)
l1 = 400; l2 = 300; l3 = 20; l4 = 200; l5 = 100;
q1 = articulaciones(1); q2 = articulaciones(2);
q3 = articulaciones(3); q4 = articulaciones(4);

% DH (theta, d, a, alpha)
A01 = rotaZ(q1+90) * trans(0,0,l1)    * trans(l2,0,0) * rotaX(90);
A12 = rotaZ(0)     * trans(0,0,q2+l3) * trans(0,0,0)  * rotaX(0);
A23 = rotaZ(q3+90) * trans(0,0,0)     * trans(l4,0,0) * rotaX(90);
A34 = rotaZ(q4)    * trans(0,0,0)     * trans(l5,0,0) * rotaX(0);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4}; 
T{6} = T{4};

posicionTCP = T{4}(1:3,4);                       
orientacionEulerTCP = rot2euler(T{4}(1:3,1:3));   
puntoMunyeca = [posicionTCP - l4*T{4}(1:3,1); 1];
end
```

Comprobación en Home: TCP = \[20;300;700\], muñeca = \[20;300;500;1\], Euler = \[0 -90 0\]. Con q = \[30 100 -40 50\]: TCP = (-64,673; 505,226; 602,449).

### Paso 5: jacobiana (6x4)

```matlab
function J = jacobiana(articulaciones)
% robEval v17 - Aleatorio4: R P R R -> J de 6x4
T = cinematicaDirecta(articulaciones);
z0 = [0;0;1];      p0 = [0;0;0];
z1 = T{1}(1:3,3);
z2 = T{2}(1:3,3);  p2 = T{2}(1:3,4);
z3 = T{3}(1:3,3);  p3 = T{3}(1:3,4);
pe = T{4}(1:3,4);

J = zeros(6,4);
J(:,1) = [cross(z0, pe - p0); z0];
J(:,2) = [z1; 0; 0; 0];                 % prismatica: v = eje, w = 0
J(:,3) = [cross(z2, pe - p2); z2];
J(:,4) = [cross(z3, pe - p3); z3];
end
```

### Paso 6: cinemática inversa

Aquí no hace falta ninguna ecuación larga: todo sale de **leer las flechas** de la matriz deseada, como en el Aleatorio 1.

1. **Flechas que conoces.** x4 = R(:,1) es la dirección del último brazo; z4 = R(:,3) es el eje del motor 4 (z3), porque la z de la herramienta coincide con ese eje (α = 0 en el último eslabón).
2. **Punto del eje de q4:** P3 = TCP - 100·x4 (retrocedes el último brazo).
3. **q1.** El eje de q3 es la barra, horizontal en la dirección u = (cos q1, sin q1, 0), y es perpendicular al eje de q4. Eso da q1 = atan2d(-z3(1), z3(2)), o ese mismo + 180. Se prueban los dos y se queda el que deja el carro a 400 de altura y a 300 de lado.
4. **q3.** El brazo de 200 va en la dirección x3 = u × z3. Su ángulo: q3 = atan2d(-x3·x2, x3(3)), con x2 = (-sin q1, cos q1, 0).
5. **q4.** Ángulo de x4 dentro del plano (x3, y3): q4 = atan2d(x4·y3, x4·x3).
6. **q2.** El carro está en O2 = P3 - 200·x3. Lo que se ha deslizado por la barra: q2 = (O2 - (0,0,400))·u - 20.

```matlab
function q_deseada = cinematicaInversa(locDeseada)
% robEval v17 - Aleatorio4 (R P R R). Se usa la orientacion deseada.
l1 = 400; l2 = 300; l3 = 20; l4 = 200; l5 = 100;
R  = locDeseada(1:3,1:3);
p  = locDeseada(1:3,4);
x4 = R(:,1);          % direccion del ultimo brazo (de q4 al TCP)
z3 = R(:,3);          % eje del motor 4 (= z de la herramienta)
P3 = p - l5*x4;       % punto del eje del motor 4

% q1: el eje de q3 (horizontal, u) es perpendicular al eje de q4 -> 2 candidatos
q1a = atan2d(-z3(1), z3(2));
[erra, qa] = resto(q1a,       z3, x4, P3, l1, l2, l3, l4);
[errb, qb] = resto(q1a + 180, z3, x4, P3, l1, l2, l3, l4);
if erra <= errb
    q_deseada = [qa 0 0];
else
    q_deseada = [qb 0 0];
end
end

function [err, q] = resto(q1, z3, x4, P3, l1, l2, l3, l4)
u  = [cosd(q1); sind(q1); 0];     % eje del deslizador y de q3
x2 = [-sind(q1); cosd(q1); 0];    % direccion del brazo de 300
x3 = cross(u, z3);                % direccion del brazo de 200
O2 = P3 - l4*x3;                  % donde esta el carro (q3)
% el carro tiene que estar a 400 de altura y a 300 de lado: si no, este q1 no vale
err = abs(O2(3) - l1) + abs(dot(O2 - [0;0;l1], x2) - l2);
q2 = dot(O2 - [0;0;l1], u) - l3;
q3 = atan2d(-dot(x3, x2), x3(3));
y3 = cross(z3, x3);
q4 = atan2d(dot(x4, y3), dot(x4, x3));
q  = [q1 q2 q3 q4];
end
```

Ojo: aunque des la inversa por perdida, **pon una**. robEval evalúa la jacobiana con los ángulos que devuelve tu inversa, así que sin inversa también pierdes puntos de jacobiana.

## Cartesiano resuelto

En Home: l1 30, l2 30, l3 30, l4 250. Tres deslizadores (uno por cada eje X, Y, Z) y un giro de la herramienta. Comprobado en Python: Home y jacobiana iguales a la pantalla; la inversa acierta 2000 de 2000.

### Pasos 1 y 2: leer la pantalla en Home

| Panel | Valor en Home | Qué te dice |
| --- | --- | --- |
| Posición TCP | (30, -220, 30) | 30 en X, 30 en Z, y en Y: 30 - 250 = -220 |
| Punto Muñeca | (30, 30, 30) | el TCP está 250 más allá, en -Y: la herramienta de 250 apunta a -Y |
| Euler | \[90, 0, 0\] | giro de 90 en X: x de la herramienta = +X, y = +Z, z = -Y |

| Motor | v | w | Tipo |
| --- | --- | --- | --- |
| q1 | (0, 0, 1) | 0 | prismática en +Z |
| q2 | (1, 0, 0) | 0 | prismática en +X |
| q3 | (0, 1, 0) | 0 | prismática en +Y |
| q4 | (0, 0, 0) | (0, -1, 0) | revolución alrededor de -Y; v = 0 porque el eje pasa por el TCP (gira la herramienta sobre sí misma) |
| q5, q6 | 0 | 0 | no existen: 4 articulaciones |

### Paso 3: tabla DH

En un cartesiano los θ son fijos (no giran) y las variables van en d. Lo único que hay que hacer es girar z de un eje al siguiente.

| Eslabón | θ | d | a | α | Por qué |
| --- | --- | --- | --- | --- | --- |
| 0-1 | 90 | q1 + 30 | 0 | 90 | deslizo por z0 = +Z; x1 = +Y (por eso θ = 90); giro z de +Z a +X |
| 1-2 | 90 | q2 + 30 | 0 | 90 | deslizo por z1 = +X; x2 = +Z (θ = 90); giro z de +X a +Y |
| 2-3 | 0 | q3 + 30 | 0 | 180 | deslizo por z2 = +Y hasta la muñeca; giro z de +Y a -Y (eje de q4) |
| 3-4 | q4 - 90 | 250 | 0 | 0 | avanzo 250 por z3 = -Y hasta el TCP; el -90 deja la x de la herramienta en +X en Home |

### Paso 4: cinemática directa

```matlab
function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
% robEval v17 - Cartesiano (l1 30, l2 30, l3 30, l4 250). P P P R (4 articulaciones)
l1 = 30; l2 = 30; l3 = 30; l4 = 250;
q1 = articulaciones(1); q2 = articulaciones(2);
q3 = articulaciones(3); q4 = articulaciones(4);

% DH (theta, d, a, alpha)
A01 = rotaZ(90)    * trans(0,0,q1+l1) * trans(0,0,0) * rotaX(90);
A12 = rotaZ(90)    * trans(0,0,q2+l2) * trans(0,0,0) * rotaX(90);
A23 = rotaZ(0)     * trans(0,0,q3+l3) * trans(0,0,0) * rotaX(180);
A34 = rotaZ(q4-90) * trans(0,0,l4)    * trans(0,0,0) * rotaX(0);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4};  T{6} = T{4};

posicionTCP = T{4}(1:3,4);                        % columna 3x1
orientacionEulerTCP = rot2euler(T{4}(1:3,1:3));   % oficial: 1x3 en grados
puntoMunyeca = [T{3}(1:3,4); 1];                  % donde empieza la herramienta de 250
end
```

Comprobación: en Home TCP = \[30;-220;30\], muñeca = \[30;30;30;1\], Euler = \[90 0 0\]. Con q = \[100 -50 80 30\]: TCP = (-20; -140; 130).

### Paso 5: jacobiana (6x4)

```matlab
function J = jacobiana(articulaciones)
% robEval v17 - Cartesiano: P P P R -> J de 6x4
T = cinematicaDirecta(articulaciones);
z0 = [0;0;1];
z1 = T{1}(1:3,3);
z2 = T{2}(1:3,3);
z3 = T{3}(1:3,3);  p3 = T{3}(1:3,4);
pe = T{4}(1:3,4);

J = zeros(6,4);
J(:,1) = [z0; 0; 0; 0];                 % prismatica en Z
J(:,2) = [z1; 0; 0; 0];                 % prismatica en X
J(:,3) = [z2; 0; 0; 0];                 % prismatica en Y
J(:,4) = [cross(z3, pe - p3); z3];      % revolucion (gira la herramienta)
end
```

### Paso 6: cinemática inversa

La más fácil de todas: cada deslizador mueve un solo eje, así que se despeja directamente.

1. TCP = (q2 + 30, q3 + 30 - 250, q1 + 30) → q1 = z - 30, q2 = x - 30, q3 = y + 220.
2. q4 gira la herramienta alrededor de -Y, así que su x queda (cos q4, 0, sin q4): q4 = atan2d(R(3,1), R(1,1)).

```matlab
function q_deseada = cinematicaInversa(locDeseada)
% robEval v17 - Cartesiano (P P P R)
l1 = 30; l2 = 30; l3 = 30; l4 = 250;
R = locDeseada(1:3,1:3);
p = locDeseada(1:3,4);

% TCP = (q2 + l2,  q3 + l3 - l4,  q1 + l1): cada deslizador mueve un eje
q1 = p(3) - l1;
q2 = p(1) - l2;
q3 = p(2) + l4 - l3;

% q4 gira la herramienta alrededor de -Y: su x = (cos q4, 0, sin q4)
q4 = atan2d(R(3,1), R(1,1));

q_deseada = [q1 q2 q3 q4 0 0];
end
```

## Antropomórfico resuelto

En Home: l1 100, l2 300, l3 200, l4 50. Es el robot industrial típico (como el IRB140): 6 de revolución con muñeca esférica. Comprobado en Python: Home y jacobiana iguales a la pantalla; la inversa acierta 3000 de 3000.

### Pasos 1 y 2: leer la pantalla en Home

| Panel | Valor en Home | Qué te dice |
| --- | --- | --- |
| Posición TCP | (250, 0, 400) | 200 + 50 hacia delante en X, a 100 + 300 de altura |
| Punto Muñeca | (200, 0, 400) | la herramienta de 50 va en +X |
| Euler | \[0, -90, 0\] | giro Y = -90: caso especial (no distingue bien). Seguro: x herramienta = +Z. La z de la herramienta la saco del eje de q6 (+X) |

| Motor | v | w = eje | Dónde está el eje |
| --- | --- | --- | --- |
| q1 | (0, 250, 0) | +Z | vertical por el origen (base) |
| q2 | (-300, 0, 250) | -Y | hombro (0, 0, 100): 400 - 300 = 100 de altura |
| q3 | (0, 0, 250) | -Y | codo (0, 0, 400): 300 por encima del hombro |
| q4 | (0, 0, 0) | +X | a lo largo del antebrazo (pasa por el TCP) |
| q5 | (0, 0, 50) | -Y | en la muñeca (200, 0, 400) |
| q6 | (0, 0, 0) | +X | a lo largo de la herramienta (pasa por el TCP) |

Robot en Home: columna de 100 hasta el hombro, brazo de 300 vertical hasta el codo, antebrazo de 200 horizontal en +X hasta la muñeca y herramienta de 50 en +X.

### Paso 3: tabla DH

| Eslabón | θ | d | a | α | Por qué |
| --- | --- | --- | --- | --- | --- |
| 0-1 | q1 | 100 | 0 | 90 | subo 100 al hombro; x1 = +X; giro z de +Z (z0) a -Y (z1) |
| 1-2 | q2 + 90 | 0 | 300 | 0 | z1 y z2 son paralelos (los dos -Y): avanzo 300 por x2 = +Z (brazo vertical, por eso +90); α = 0 |
| 2-3 | q3 | 0 | 0 | 90 | ejes 3 y 4 se cortan en el codo; x3 = +Z; giro z de -Y (z2) a +X (z3) |
| 3-4 | q4 | 200 | 0 | -90 | avanzo 200 por z3 (antebrazo) hasta la muñeca; giro z de +X (z3) a -Y (z4) |
| 4-5 | q5 | 0 | 0 | 90 | ejes 5 y 6 se cortan en la muñeca; giro z de -Y (z4) a +X (z5) |
| 5-6 | q6 | 50 | 0 | 0 | avanzo 50 por z5 (herramienta) hasta el TCP |

### Paso 4: cinemática directa

```matlab
function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
% robEval v17 - Antropomorfico (l1 100, l2 300, l3 200, l4 50). 6 de revolucion.
l1 = 100; l2 = 300; l3 = 200; l4 = 50;
q1 = articulaciones(1); q2 = articulaciones(2); q3 = articulaciones(3);
q4 = articulaciones(4); q5 = articulaciones(5); q6 = articulaciones(6);

% DH (theta, d, a, alpha)
A01 = rotaZ(q1)    * trans(0,0,l1) * trans(0,0,0)  * rotaX(90);
A12 = rotaZ(q2+90) * trans(0,0,0)  * trans(l2,0,0) * rotaX(0);
A23 = rotaZ(q3)    * trans(0,0,0)  * trans(0,0,0)  * rotaX(90);
A34 = rotaZ(q4)    * trans(0,0,l3) * trans(0,0,0)  * rotaX(-90);
A45 = rotaZ(q5)    * trans(0,0,0)  * trans(0,0,0)  * rotaX(90);
A56 = rotaZ(q6)    * trans(0,0,l4) * trans(0,0,0)  * rotaX(0);

T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4} * A45;
T{6} = T{5} * A56;

posicionTCP = T{6}(1:3,4);                        % columna 3x1
orientacionEulerTCP = rot2euler(T{6}(1:3,1:3));   % oficial: 1x3 en grados
puntoMunyeca = [T{5}(1:3,4); 1];                  % centro de la muneca, 4x1
end
```

Comprobación: en Home TCP = \[250;0;400\], muñeca = \[200;0;400;1\]. Con q = \[30 20 -40 10 50 -30\]: TCP = (114,553; 58,457; 337,957) y muñeca = (73,900; 42,666; 313,504).

### Paso 5: jacobiana (6x6)

```matlab
function J = jacobiana(articulaciones)
% robEval v17 - Antropomorfico: 6 de revolucion -> J de 6x6
T = cinematicaDirecta(articulaciones);
z0 = [0;0;1];      p0 = [0;0;0];
z1 = T{1}(1:3,3);  p1 = T{1}(1:3,4);
z2 = T{2}(1:3,3);  p2 = T{2}(1:3,4);
z3 = T{3}(1:3,3);  p3 = T{3}(1:3,4);
z4 = T{4}(1:3,3);  p4 = T{4}(1:3,4);
z5 = T{5}(1:3,3);  p5 = T{5}(1:3,4);
pe = T{6}(1:3,4);

J = zeros(6,6);
J(:,1) = [cross(z0, pe - p0); z0];
J(:,2) = [cross(z1, pe - p1); z1];
J(:,3) = [cross(z2, pe - p2); z2];
J(:,4) = [cross(z3, pe - p3); z3];
J(:,5) = [cross(z4, pe - p4); z4];
J(:,6) = [cross(z5, pe - p5); z5];
end
```

### Paso 6: cinemática inversa

Es la del robot industrial clásico, en 4 pasos:

1. **Muñeca:** pw = p - 50·R(:,3).
2. **q1:** visto desde arriba, el robot mira hacia la muñeca: q1 = atan2d(pw\_y, pw\_x).
3. **q2 y q3:** en el plano vertical que mira el robot es un brazo de 2 eslabones (300 y 200), como el SCARA pero de pie. Con r = distancia horizontal y h = altura sobre el hombro: cos b = (r² + h² - 300² - 200²) / (2·300·200), donde b es el ángulo del codo (en Home b = -90, por eso q3 = b + 90). Luego q2 = atan2d(h, r) - atan2d(200·sin b, 300 + 200·cos b) - 90 (el -90 es el offset del brazo vertical).
4. **q4, q5, q6:** igual que en el Aleatorio 2: R36 = R03'·R es un Euler ZYZ.

```matlab
function q_deseada = cinematicaInversa(locDeseada)
% robEval v17 - Antropomorfico. Desacoplo: muneca -> q1,q2,q3; orientacion -> q4,q5,q6
l1 = 100; l2 = 300; l3 = 200; l4 = 50;
R = locDeseada(1:3,1:3);
p = locDeseada(1:3,4);

% 1) centro de la muneca: retrocedo l4 por el eje z de la herramienta
pw = p - l4*R(:,3);

% 2) q1: hacia donde mira el robot visto desde arriba
q1 = atan2d(pw(2), pw(1));

% 3) brazo plano de 2 eslabones (l2 y l3) en el plano vertical de q1
r = sqrt(pw(1)^2 + pw(2)^2);      % distancia horizontal
h = pw(3) - l1;                   % altura sobre el hombro
c = (r^2 + h^2 - l2^2 - l3^2) / (2*l2*l3);
c = max(-1, min(1, c));
b = -atan2d(sqrt(1 - c^2), c);    % angulo del codo (en Home b = -90)
q3 = b + 90;
q2 = atan2d(h, r) - atan2d(l3*sind(b), l2 + l3*cosd(b)) - 90;

% 4) q4,q5,q6: R36 = R03' * R es un Euler ZYZ
T = cinematicaDirecta([q1 q2 q3 0 0 0]);
rr = T{3}(1:3,1:3)' * R;
if hypot(rr(1,3), rr(2,3)) < 1e-9     % singularidad: q5 = 0
    q4 = 0;  q5 = 0;  q6 = atan2d(rr(2,1), rr(1,1));
else
    q5 = atan2d(hypot(rr(1,3), rr(2,3)), rr(3,3));
    q4 = atan2d(rr(2,3), rr(1,3));
    q6 = atan2d(rr(3,2), -rr(3,1));
end

q_deseada = [q1 q2 q3 q4 q5 q6];
end
```

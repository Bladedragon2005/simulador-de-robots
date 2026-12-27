# Curso de robotizados: de cero al examen de prácticas

Este curso está pensado para leerlo de principio a fin en un día, con MATLAB abierto al lado. Cada lección explica una idea desde cero, la resuelve con números y te deja un ejercicio corto con la solución debajo. Al acabar la lección 6 sabrás hacer la primera parte del examen y al acabar la 7, la segunda.

## Lección 1: qué es un robot y qué te piden

### Un robot es una cadena de piezas unidas por motores

Imagina tu brazo. Tienes huesos (brazo, antebrazo, mano) y entre ellos articulaciones (hombro, codo, muñeca). Un robot industrial es exactamente eso:

- **Eslabones**: las piezas rígidas (los "huesos"). Se numeran desde la base: eslabón 0 es la base fija, eslabón 1 el primero que se mueve, etc.
- **Articulaciones**: los motores que unen un eslabón con el siguiente. Se numeran q1, q2, q3... La articulación 1 une el eslabón 0 con el 1.
- **Extremo** o **TCP** (Tool Center Point): la punta de la herramienta. Es lo que nos importa: dónde está la pinza, el soldador, el boli.

Hay solo dos tipos de articulación:

| Tipo | Letra | Qué hace | Su variable q se mide en |
| --- | --- | --- | --- |
| Revolución | R | Gira alrededor de un eje, como una bisagra o tu codo | Grados |
| Prismática | P | Se desliza a lo largo de un eje, como un cajón o un pistón | Milímetros |

Un robot se describe por la lista de sus articulaciones. El **SCARA** de la práctica es **RRPR**: gira la base (R), gira el codo (R), baja la herramienta (P) y gira la herramienta (R). Un robot de 6 ejes como los ABB es **RRRRRR**.

![Un robot es una cadena: eslabón, articulación, eslabón, articulación...](img/curso-01.png)

Cada articulación mueve todo lo que tiene detrás: por eso la posición de la punta se calcula encadenando un movimiento por articulación.

### Las tres preguntas que te van a hacer

El examen te da un robot en el simulador y te pide tres funciones de MATLAB. Las tres responden a preguntas muy concretas:

| Función | Pregunta | Entrada | Salida |
| --- | --- | --- | --- |
| Cinemática **directa** | Si pongo los motores en estos ángulos, ¿dónde queda la punta? | Los valores q1, q2, ... | Posición (x, y, z) y orientación de la punta |
| Cinemática **inversa** | Quiero la punta aquí. ¿Qué ángulos pongo en los motores? | Posición y orientación deseadas | Los valores q1, q2, ... |
| **Jacobiana** | Si muevo cada motor un poquito, ¿cuánto y hacia dónde se mueve la punta? | Los valores q1, q2, ... | Una matriz 6 x n |

La directa es la base de todo. La jacobiana se calcula casi automáticamente a partir de la directa. La inversa es la más difícil y requiere geometría.

### Qué tienes que saber hacer, en una frase cada cosa

1. **Matrices de transformación** (lección 2): la herramienta matemática que dice dónde está una cosa respecto a otra.
2. **Denavit-Hartenberg** (lección 3): una receta para describir cada eslabón del robot con 4 números.
3. **Directa en MATLAB** (lección 4): multiplicar las matrices de los eslabones.
4. **Inversa** (lección 5): resolver triángulos para sacar los ángulos.
5. **Jacobiana** (lección 6): un producto vectorial por columna.
6. **RAPID** (lección 7): escribir en papel un programa que mueve un robot ABB por unos puntos.

Antes de seguir, abre MATLAB, ve a la carpeta [`matlab/funciones`](../matlab/funciones) y escribe `rotaZ(90)`. Si te sale una matriz 4x4, estás listo para la lección 2.

## Lección 2: matrices de transformación

### El problema: cada pieza tiene sus propios ejes

Para decir dónde está algo necesitas un **sistema de coordenadas**: un origen (un punto) y tres ejes x, y, z perpendiculares. En robots hay muchos: uno en la base, uno pegado a cada eslabón y uno en la punta de la herramienta. Cuando el robot se mueve, los sistemas pegados a los eslabones se mueven con ellos.

La pregunta clave es siempre: **¿dónde está el sistema B visto desde el sistema A?** Para responderla hacen falta dos cosas:

- **Dónde está su origen** (una posición: 3 números).
- **Hacia dónde apuntan sus ejes** (una orientación).

Una matriz de transformación homogénea guarda las dos cosas en una tabla 4x4.

### Cómo leer una matriz 4x4

```math
T = \begin{pmatrix} \color{red}{x_x} & \color{green}{y_x} & \color{blue}{z_x} & p_x \\ \color{red}{x_y} & \color{green}{y_y} & \color{blue}{z_y} & p_y \\ \color{red}{x_z} & \color{green}{y_z} & \color{blue}{z_z} & p_z \\ 0 & 0 & 0 & 1 \end{pmatrix}
```

- **Columna 1**: hacia dónde apunta el eje x de B, escrito en los ejes de A.
- **Columna 2**: hacia dónde apunta el eje y de B.
- **Columna 3**: hacia dónde apunta el eje z de B.
- **Columna 4**: dónde está el origen de B, medido desde A. **Esto es la posición.**
- **Fila 4**: siempre `0 0 0 1`. Está ahí solo para que las cuentas funcionen.

Ejemplo. Esta matriz:

```
 0  -1   0   100
 1   0   0    50
 0   0   1     0
 0   0   0     1
```

significa: el origen de B está en (100, 50, 0). Su eje x apunta hacia (0, 1, 0), o sea, hacia donde apuntaba el eje y de A. Su eje y apunta hacia (-1, 0, 0), hacia atrás en x. Su eje z apunta igual que el de A. Es decir, B está desplazado y girado 90 grados alrededor de z.

![Leer la matriz: cada columna es una flecha de B vista desde A](img/curso-02.png)

Lee la matriz por columnas: las tres primeras dicen hacia dónde apuntan x, y, z del sistema B, y la cuarta dice dónde está su origen, todo medido en los ejes de A.

### Las cuatro piezas básicas

Toda matriz de transformación se construye multiplicando cuatro piezas. En el examen te las dan como funciones de MATLAB (en grados):

- `trans(x, y, z)`: mueve el origen sin girar. Es la identidad con (x, y, z) en la columna 4.
- `rotaZ(a)`: gira a grados alrededor de z. Mira la matriz: x se va hacia (cos a, sin a, 0).
- `rotaX(a)`: gira alrededor de x.
- `rotaY(a)`: gira alrededor de y.

```math
rotaZ(a)=\begin{pmatrix} \cos a & -\sin a & 0 & 0\\ \sin a & \cos a & 0 & 0\\ 0&0&1&0\\0&0&0&1\end{pmatrix}\quad rotaX(a)=\begin{pmatrix} 1&0&0&0\\ 0&\cos a & -\sin a & 0\\ 0&\sin a&\cos a&0\\0&0&0&1\end{pmatrix}\quad rotaY(a)=\begin{pmatrix} \cos a&0&\sin a&0\\ 0&1&0&0\\ -\sin a&0&\cos a&0\\0&0&0&1\end{pmatrix}
```

Truco para recordarlas: el eje sobre el que giras se queda con un 1 en su sitio y 0 en el resto de su fila y columna. En el cuadrado que queda van cos, -sin, sin, cos. En Y el signo menos cambia de sitio.

### Encadenar: la idea más importante de la asignatura

Si primero haces una cosa y luego otra **respecto a los ejes que acabas de mover**, multiplicas en orden de izquierda a derecha.

`T = rotaZ(30) * trans(300, 0, 0)` significa: "gira 30 grados y luego avanza 300 mm por tu nuevo eje x". Es exactamente lo que hace el primer brazo de un robot RR plano de 300 mm cuando el motor está a 30 grados. Pruébalo en MATLAB:

```matlab
T = rotaZ(30) * trans(300, 0, 0)
```

Resultado:

```
 0.8660  -0.5000   0   259.81
 0.5000   0.8660   0   150.00
 0        0        1     0
 0        0        0     1
```

La punta del brazo está en (259.81, 150, 0). Comprobación con trigonometría de instituto: 300 · cos 30 = 259.81 y 300 · sin 30 = 150.

Ahora añade el segundo brazo de 200 mm con el codo a 45 grados. Desde donde acaba el primero, giras 45 y avanzas 200:

```matlab
T = rotaZ(30) * trans(300,0,0) * rotaZ(45) * trans(200,0,0)
```

Sale la posición (311.57, 343.19, 0). **Eso es una cinemática directa.** El robot entero no es más que esto con más piezas.

![Encadenar = hacer los movimientos uno detrás de otro](img/curso-03.png)

Cada matriz parte de donde dejó la anterior: el segundo giro se mide desde la dirección del primer brazo, no desde el eje x de la base.

### Dos operaciones que vas a usar

- **Componer**: si conoces A→B y B→C, entonces A→C es el producto: `T_AC = T_AB * T_BC`. En robots: base→eslabón 2 = (base→eslabón 1) · (eslabón 1→eslabón 2).
- **Invertir**: si conoces A→B, entonces B→A es `inv(T_AB)`. Si es solo una rotación R (3x3), su inversa es la traspuesta `R'`, que es mucho más fácil.

Para sacar trozos de una matriz en MATLAB:

```matlab
p = T(1:3, 4)       % posición (columna 4, filas 1 a 3)
R = T(1:3, 1:3)     % orientación (la submatriz 3x3)
z = T(1:3, 3)       % hacia dónde apunta el eje z
```

### La orientación en tres números: ángulos de Euler

La orientación R tiene 9 números, pero solo hay 3 giros independientes. Los **ángulos de Euler** resumen R en 3 ángulos. En la asignatura se usa el tipo **RPY** (roll-pitch-yaw, o "Euler III"): un giro en X, uno en Y y uno en Z. La función `rot2euler(R)` hace el cálculo por ti. Solo tienes que pasarle la submatriz 3x3: la oficial devuelve un vector \[rX rY rZ\] ya en grados.

⭐ DE EXAMEN · **Ejercicio (pregunta 1 del Ejemplo de examen).** Las coordenadas de Euler ZXZ son \[90, -90, 180\]. Encuentra la matriz de rotación. *Pista: ZXZ significa girar en Z, luego en X, luego en Z, siempre respecto a los ejes nuevos.*

#### Solución

ZXZ con \[90, -90, 180\] significa tres giros seguidos, cada uno sobre los ejes que han quedado tras el anterior: primero 90° en Z, después -90° en el X nuevo y al final 180° en el Z nuevo. Como cada giro es sobre los ejes nuevos, las matrices se multiplican **de izquierda a derecha en el mismo orden**: R = Rz(90) · Rx(-90) · Rz(180).

**Paso 1: escribir cada giro.** Usamos las fórmulas de la lección 2 (cos 90 = 0, sin 90 = 1, cos(-90) = 0, sin(-90) = -1, cos 180 = -1, sin 180 = 0):

```
Rz(90) = [ 0 -1  0      Rx(-90) = [ 1  0  0      Rz(180) = [-1  0  0
           1  0  0                  0  0  1                  0 -1  0
           0  0  1 ]                0 -1  0 ]                0  0  1 ]
```

**Paso 2: multiplicar las dos primeras.** Cada casilla es fila de la primera por columna de la segunda:

```
Rz(90) · Rx(-90) = [ 0  0 -1
                     1  0  0
                     0 -1  0 ]
```

Por ejemplo, la casilla (1,3) es la fila 1 de Rz(90), (0, -1, 0), por la columna 3 de Rx(-90), (0, 1, 0): 0·0 + (-1)·1 + 0·0 = -1.

**Paso 3: multiplicar por el último giro.** Multiplicar por Rz(180) cambia de signo las columnas 1 y 2 y deja la 3 igual:

En MATLAB se comprueba con `R = rotaZ(90) * rotaX(-90) * rotaZ(180)`. Resultado (3x3):

```
 0   0  -1
-1   0   0
 0   1   0
```

Lectura: el eje x nuevo apunta hacia -y, el y nuevo hacia +z y el z nuevo hacia -x.

![Euler ZXZ (90, -90, 180): tres giros, cada uno sobre los ejes nuevos](img/curso-04.png)

Cada giro se hace sobre los ejes que dejó el giro anterior (en gris). Al final, las columnas de R son las tres flechas del último panel.

### Cuaterniones (solo hacen falta para RAPID)

Es otra forma de escribir la orientación, con 4 números \[q1, q2, q3, q4\]. Un giro de ángulo a alrededor del eje u = (ux, uy, uz) es \[cos(a/2), ux·sin(a/2), uy·sin(a/2), uz·sin(a/2)\]. Con tres casos te apañas en el examen: sin giro \[1,0,0,0\]; herramienta hacia abajo (180 en X) \[0,1,0,0\]; herramienta hacia delante (90 en Y) \[0.7071,0,0.7071,0\].

## Lección 3: Denavit-Hartenberg desde cero

### Para qué sirve

En la lección 2 describiste el robot RR encadenando giros y traslaciones a ojo. Con un robot de 6 ejes en 3D eso es un lío: hay infinitas formas de colocar los ejes. **Denavit-Hartenberg (DH)** es un acuerdo para hacerlo siempre igual. Si sigues las reglas, cada eslabón se describe con solo 4 números, y su matriz siempre se calcula con la misma fórmula:

```math
A_i = rotaZ(\theta_i)\cdot trans(0,0,d_i)\cdot trans(a_i,0,0)\cdot rotaX(\alpha_i)
```

Leído en castellano: para pasar del sistema i-1 al sistema i,

1. **gira θ** alrededor del eje z actual,
2. **sube d** a lo largo de ese mismo z,
3. **avanza a** a lo largo del nuevo eje x,
4. **gira α** alrededor de ese eje x.

Siempre en ese orden, siempre esos cuatro movimientos. La tabla DH es simplemente una fila con estos 4 números por cada eslabón.

![Una fila de la tabla DH = cuatro movimientos de los ejes, en este orden](img/curso-05.png)

Cada panel es el anterior con un solo movimiento más. Fíjate en tres cosas: los giros no mueven el origen, solo cambian hacia dónde apuntan las flechas; las traslaciones mueven el origen sin girar nada; y el paso 3 avanza por la x que ha quedado después del giro θ, no por la x de partida.

**Truco para verlo con tu mano derecha.** Pon el pulgar hacia arriba (es z), el índice hacia delante (es x) y el dedo corazón hacia la izquierda (es y). Ahora haz los cuatro movimientos con la mano:

1. **θ:** gira la mano alrededor del pulgar, como cuando giras el pomo de una puerta. El índice (x) pasa a apuntar a otro sitio y el pulgar no se mueve.
2. **d:** sube la mano a lo largo del pulgar, sin girarla.
3. **a:** desliza la mano hacia donde apunta ahora el índice.
4. **α:** gira la mano alrededor del índice, como cuando giras un destornillador. Ahora es el pulgar (z) el que se inclina. Con α = 90 el pulgar queda horizontal y con α = 180 apunta hacia abajo.

**Ejemplo: la primera fila del SCARA de la práctica, \[q1, 400, 300, 180\].** Empiezas en la base con z hacia arriba. Giras q1 en z (el brazo apunta hacia donde mande el motor 1), subes 400 por la columna, avanzas 300 a lo largo del brazo y, por último, giras 180° en x. Ese último giro deja z apuntando hacia abajo, y por eso en el SCARA la herramienta baja cuando q3 crece.

### Dónde va la variable q

Esta es la parte que importa entender:

- El **eje z(i-1) es el eje de la articulación i**. Es decir, z0 es el eje del motor 1, z1 el del motor 2, etc.
- Si la articulación i es de **revolución**, el motor gira alrededor de z(i-1). Ese giro es θ. Por tanto **q va en θ**.
- Si es **prismática**, el motor desliza a lo largo de z(i-1). Ese desplazamiento es d. Por tanto **q va en d**.
- Los otros tres números de la fila son constantes: medidas del robot.

### Ejemplo 1: el robot RR plano

Dos brazos en el plano de la mesa, de L1 = 300 y L2 = 200 mm. Los dos motores giran alrededor de ejes verticales.

- z0 y z1 son verticales (los ejes de los motores 1 y 2). z2 lo ponemos igual que z1.
- Del sistema 0 al 1: el motor gira q1 (θ = q1), no hay que subir (d = 0), avanzas el brazo (a = 300) y los ejes z siguen paralelos (α = 0).
- Del 1 al 2: lo mismo con q2 y 200.

| Eslabón | θ | d | a | α |
| --- | --- | --- | --- | --- |
| 0→1 | q1 | 0 | 300 | 0 |
| 1→2 | q2 | 0 | 200 | 0 |

Fíjate en que `A1 = rotaZ(q1)*trans(0,0,0)*trans(300,0,0)*rotaX(0)` es lo mismo que escribiste en la lección 2. DH no es magia: es ordenar lo que ya sabes.

![Robot RR plano visto desde arriba: dónde va cada sistema de ejes](img/curso-06.png)

Fíjate en que cada sistema i está al final del eslabón i, con su x a lo largo del eslabón y su z saliendo del papel (el círculo con punto).

### Cómo saber cuánto vale α

α dice cuánto está girado el eje del motor siguiente respecto al actual, girando alrededor de x:

- Los dos ejes de motor paralelos y apuntando igual: α = 0.
- Paralelos pero apuntando al revés (uno arriba, otro abajo): α = 180.
- Perpendiculares (por ejemplo, la base gira en vertical y el hombro en horizontal): α = 90 o -90. Para saber el signo, pon el pulgar derecho en el eje x nuevo: si al cerrar los dedos el z viejo va hacia el z nuevo, es +90. Si no, -90.

### Ejemplo 2: el SCARA de la práctica (el más parecido al examen)

Medidas del simulador: columna l1 = 400, primer brazo l2 = 300, segundo brazo l3 = 200, herramienta l4 = 300. Articulaciones: R (base), R (codo), P (baja la herramienta), R (gira la herramienta).

Vamos eslabón a eslabón:

1. **0→1.** El motor 1 gira en la base (θ = q1). Subes la columna (d = 400) y avanzas el primer brazo (a = 300). En este simulador el eje del motor 2 apunta hacia **abajo** (por eso sale cos(q1 - q2)), así que z1 apunta al revés que z0: α = 180.
2. **1→2.** El motor 2 gira en el codo (θ = q2), avanzas el segundo brazo (a = 200). z2 sigue apuntando abajo, igual que z1: α = 0.
3. **2→3.** La articulación 3 es **prismática**: no gira (θ = 0) y se desliza a lo largo de z2. Como z2 apunta abajo, q3 positivo baja la herramienta: d = q3.
4. **3→4.** El motor 4 gira la herramienta (θ = q4) y bajas hasta la punta (d = 300).

| Eslabón | θ | d | a | α |
| --- | --- | --- | --- | --- |
| 0→1 | q1 | 400 | 300 | 180 |
| 1→2 | q2 | 0 | 200 | 0 |
| 2→3 | 0 | q3 | 0 | 0 |
| 3→4 | q4 | 300 | 0 | 0 |

Comprobación mental con todo a cero: la punta está a 300 + 200 = 500 en x, y a una altura de 400 (columna) - 300 (herramienta) = 100. Con q3 = 50 la herramienta baja 50 y la altura es 50.

![SCARA de la práctica en Home (q = 0): los sistemas de ejes de la tabla DH](img/curso-07.png)

Los ejes z1 y z2 apuntan hacia abajo (por eso α = 180 en la fila 0→1), y la P baja la herramienta a lo largo de esa z.

### Cómo encajar tu tabla con el simulador del examen

El simulador decide hacia dónde gira cada motor, así que tu tabla tiene que coincidir con él. Tres comprobaciones:

1. Pulsa **Home** (todo a cero) y mira dónde está la punta. Tu directa con q = 0 tiene que dar lo mismo.
2. Mueve **solo un slider** un poco en positivo y mira hacia dónde va el robot. Tu directa tiene que hacer lo mismo. Si va al revés, cambia el α anterior (por ejemplo 0 por 180).
3. Si con q = 0 un brazo sale girado 90 grados respecto a lo que esperas, añade un desfase: θ = q + 90 o θ = q - 90.

La casilla **Ejes** del simulador dibuja los sistemas que salen de tu código. Es la mejor forma de ver si estás bien.

**Ejercicio.** Un brazo RRR: la base gira alrededor de un eje vertical y tiene 300 mm de altura hasta el hombro. El hombro y el codo giran alrededor de ejes horizontales y paralelos entre sí. El brazo mide 250 y el antebrazo 200. Escribe la tabla DH.

#### Solución

| Eslabón | θ | d | a | α |
| --- | --- | --- | --- | --- |
| 0→1 | q1 | 300 | 0 | 90 |
| 1→2 | q2 | 0 | 250 | 0 |
| 2→3 | q3 | 0 | 200 | 0 |

El α = 90 de la primera fila tumba el eje z para que pase de vertical (base) a horizontal (hombro). Las dos siguientes son como el RR plano. Está resuelto en `matlab/rrr_3gdl`.

![Brazo RRR con q = (30, 45, -60), visto en su plano vertical](img/curso-08.png)

Visto de lado, hombro y codo son un RR plano: con r y h la inversa del codo y del hombro es la misma que en el RR de la lección 5.

## Lección 4: cinemática directa en MATLAB, línea a línea

### Qué te dan y qué tienes que devolver

En el examen te dan un fichero `cinematicaDirecta.m` con esta cabecera y todo a cero por dentro:

```matlab
function [T, posicionTCP, orientacionEulerTCP, puntoMuneca] = cinematicaDirecta(articulaciones)
```

El simulador llama a tu función con un vector `articulaciones` (por ejemplo `[30 -45 50 20 0 0]`) y espera cuatro cosas de vuelta:

1. **`T`**: una "celda" con 6 matrices. `T{1}` es la matriz de la base al eslabón 1, `T{2}` de la base al eslabón 2, y así. El simulador las usa para dibujar los ejes. Una celda es como un vector, pero cada casilla puede guardar una matriz entera. Se accede con llaves: `T{2}`, no `T(2)`.
2. **`posicionTCP`**: la posición de la punta como columna \[x; y; z\]. robEval la da por mala (0/50) si la devuelves en fila.
3. **`orientacionEulerTCP`**: tres ángulos RPY en grados con la orientación de la punta.
4. **`puntoMuneca`**: la posición de la muñeca. Es el punto donde acaba el brazo y empieza la herramienta. Se calcula retrocediendo desde la punta la longitud de la herramienta en la dirección en la que apunta.

### La receta en 5 pasos

Con la tabla DH ya hecha (lección 3), la función se escribe siempre igual. Este es el SCARA completo, explicado por bloques.

**Paso 1. Las medidas y las variables.** Sacas cada q del vector de entrada para escribir cómodo.

```matlab
l1 = 400; l2 = 300; l3 = 200; l4 = 300;     % medidas del robot (las lees en el simulador)
q1 = articulaciones(1);
q2 = articulaciones(2);
q3 = articulaciones(3);
q4 = articulaciones(4);
```

**Paso 2. Una matriz A por cada fila de la tabla DH.** Copias la fórmula `rotaZ(θ) * trans(0,0,d) * trans(a,0,0) * rotaX(α)` y sustituyes los valores de la fila.

```matlab
A01 = rotaZ(q1) * trans(0,0,l1) * trans(l2,0,0) * rotaX(180);   % fila 0->1: q1, 400, 300, 180
A12 = rotaZ(q2) * trans(0,0,0)  * trans(l3,0,0) * rotaX(0);     % fila 1->2: q2, 0, 200, 0
A23 = rotaZ(0)  * trans(0,0,q3) * trans(0,0,0)  * rotaX(0);     % fila 2->3: 0, q3, 0, 0
A34 = rotaZ(q4) * trans(0,0,l4) * trans(0,0,0)  * rotaX(0);     % fila 3->4: q4, 300, 0, 0
```

**Paso 3. Acumular desde la base.** Cada `T{i}` es la anterior por la nueva `A`. Como el SCARA tiene 4 ejes y la celda tiene 6 casillas, las dos últimas repiten la última matriz.

```matlab
T = cell(1, 6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
T{4} = T{3} * A34;
T{5} = T{4};
T{6} = T{4};
```

**Paso 4. Posición y orientación de la punta.** Las dos salen de la última matriz, T{4}, que es la de la base a la punta. La columna 4 es la posición, y la submatriz 3x3 de arriba a la izquierda es la orientación.

```matlab
posicionTCP = T{4}(1:3, 4);   % columna [x; y; z]
orientacionEulerTCP = rot2euler(T{4}(1:3, 1:3));   % oficial: 1x3, ya en grados
```

**Qué hace cada línea.**

- `T{4}(1:3, 4)`: de la matriz 4x4 coge las filas 1 a 3 de la columna 4. Son la x, la y y la z de la punta. Se deja en columna porque robEval la quiere así.
- `T{4}(1:3, 1:3)`: coge las filas 1 a 3 y las columnas 1 a 3. Es la matriz de rotación R, que dice hacia dónde apuntan los ejes de la herramienta. La fila 4 y la columna 4 no se le pasan porque no son orientación.
- `orientacionEulerTCP = rot2euler(...)`: convierte esos 9 números de R en solo 3 ángulos. La oficial devuelve UN vector \[rX rY rZ\] en grados, así que se asigna directamente. Si pides tres salidas (\[rX, rY, rZ\] = ...) MATLAB da “Too many output arguments”.

**Qué es rot2euler.** Es una de las 5 funciones que te dan en el examen. Su trabajo es el contrario de rotaX, rotaY y rotaZ. Aquellas reciben ángulos y devuelven una matriz; rot2euler recibe una matriz y te dice qué tres giros la forman. Usa el convenio RPY ("Euler III"): R = rotaZ(rZ) · rotaY(rY) · rotaX(rX). Es decir, rX es cuánto gira en X, rY en Y y rZ en Z.

Por dentro hace solo tres atan2 con números de R:

```matlab
rY = atan2(-R(3,1), sqrt(R(1,1)^2 + R(2,1)^2));
rZ = atan2(R(2,1), R(1,1));
rX = atan2(R(3,2), R(3,3));
```

No tienes que saber deducirlas, solo usarla.

**Ejemplo con el SCARA.** En Home (todo a 0), la herramienta apunta hacia abajo, así que R = rotaX(180). Por eso rot2euler da orientacionEulerTCP = \[180 0 0\]. Si ahora giras la base q1 = 30 y lo demás sigue a 0, R = rotaZ(30) · rotaX(180) y sale \[180 0 30\]: la herramienta sigue mirando abajo, pero girada 30° vista desde arriba.

**Grados.** La rot2euler oficial del examen ya devuelve grados: `rot2euler(rotaZ(30))` da `[0 0 30]`. Nada de `* 180/pi`.

**Paso 5. Punto de muñeca.** La herramienta mide l4 y apunta en la dirección del eje z de la punta (columna 3). Retrocedes esa distancia:

```matlab
z4 = T{4}(1:3, 3);
puntoMuneca = [T{4}(1:3, 4) - l4 * z4; 1];   % homogéneas [x; y; z; 1]
```

Y cierras con `end`. Eso es todo.

### Pruébalo con números

En MATLAB, dentro de `matlab/scara` (con `addpath('../toolbox')` antes):

```matlab
[T, p, eul, m] = cinematicaDirecta([30 -45 50 20])
```

Debe salir:

- `p = 311.57  343.19  50`: la punta está a 50 mm de altura porque la herramienta ha bajado 50 (400 - 300 - 50).
- `eul = 180  0  55`: el 180 en X indica que la herramienta apunta hacia abajo. El 55 en Z es el giro total en planta: q1 - q2 - q4 = 30 + 45 - 20.
- `m = 311.57  343.19  350`: la muñeca está 300 mm por encima de la punta, justo encima.

### Antes de nada en el examen: comprueba rot2euler

Escribe en la consola:

```matlab
e = rot2euler(rotaZ(90))   % oficial: e = [0 0 90], un vector en grados
trans(1, 2, 3)             % tiene que existir: 4x4 con 1, 2, 3 en la columna 4
```

Si sale `[0 0 90]`, es la oficial: un vector en grados, sin `* 180/pi`. Si `trans(1,2,3)` da “Undefined function”, te falta trans.m en la carpeta.

**Ejercicio.** Escribe la `cinematicaDirecta` del robot RR plano (L1 = 300, L2 = 200) en una carpeta nueva, partiendo de la plantilla vacía. Con q = \[30 45\] la punta tiene que salir en (311.57, 343.19, 0).

#### Solución

```matlab
function [T, posicionTCP, orientacionEulerTCP, puntoMuneca] = cinematicaDirecta(articulaciones)
L1 = 300; L2 = 200;
q1 = articulaciones(1); q2 = articulaciones(2);
A01 = rotaZ(q1) * trans(0,0,0) * trans(L1,0,0) * rotaX(0);
A12 = rotaZ(q2) * trans(0,0,0) * trans(L2,0,0) * rotaX(0);
T = cell(1,6);
T{1} = A01;  T{2} = T{1} * A12;
for i = 3:6, T{i} = T{2}; end
posicionTCP = T{2}(1:3,4);
orientacionEulerTCP = rot2euler(T{2}(1:3,1:3));   % oficial: 1x3, grados
puntoMuneca = [posicionTCP; 1];    % no tiene herramienta separada
end
```

## Lección 5: cinemática inversa paso a paso

### Por qué es más difícil

La directa siempre tiene una respuesta: pones los motores y la punta acaba en un sitio. La inversa va al revés y es más complicada por dos motivos:

- **Puede haber varias soluciones.** Tu brazo puede tocar el mismo punto con el codo hacia arriba o hacia abajo.
- **No hay una fórmula general.** Hay que mirar la geometría de cada robot y resolver triángulos.

La buena noticia es que casi siempre se usan las mismas dos herramientas.

### Herramienta 1: atan2d, el ángulo de un punto

Si tienes un punto (x, y), el ángulo que forma con el eje x es `atan2d(y, x)`. Por ejemplo, `atan2d(1, 1) = 45` y `atan2d(1, -1) = 135`. **Usa siempre `atan2d(y, x)` y nunca `atand(y/x)`**: la segunda no distingue (1, 1) de (-1, -1) y te da ángulos erróneos en la mitad de los casos. Ojo al orden: primero y, luego x.

### Herramienta 2: el teorema del coseno

En un triángulo con lados L1, L2 y r, si φ es el ángulo entre L1 y L2 visto "desde fuera" (lo que gira el codo):

```math
r^2 = L_1^2 + L_2^2 + 2L_1L_2\cos\varphi \quad\Rightarrow\quad \cos\varphi = \frac{r^2 - L_1^2 - L_2^2}{2L_1L_2}
```

Si conoces lo que miden los dos brazos y la distancia r de la base a la punta, sabes cuánto está doblado el codo.

![Inversa del RR: el triángulo base, codo, punta](img/curso-09.png)

El brazo gris es la solución con el codo a +45; el de línea discontinua es la otra postura (-45), que llega al mismo punto con el codo al otro lado.

### Ejemplo completo: el robot RR plano

Datos: L1 = 300, L2 = 200 y queremos la punta en (311.57, 343.19). Ya sabemos de la lección 2 que la respuesta es q1 = 30, q2 = 45. Vamos a sacarla.

**Paso 1. El codo (q2) con el teorema del coseno.**

- r² = 311.57² + 343.19² = 214855
- cos q2 = (214855 - 300² - 200²) / (2 · 300 · 200) = 84855 / 120000 = 0.7071
- q2 = 45 grados. Bien.

**Paso 2. La base (q1).** Es el ángulo hacia la punta menos el ángulo que "añade" el codo dentro del triángulo:

```math
q_1 = \mathrm{atan2}(p_y, p_x) - \mathrm{atan2}(L_2\sin q_2,\ L_1 + L_2\cos q_2)
```

- atan2d(343.19, 311.57) = 47.76
- atan2d(200 · sin 45, 300 + 200 · cos 45) = atan2d(141.42, 441.42) = 17.76
- q1 = 47.76 - 17.76 = 30 grados. Bien.

En MATLAB:

```matlab
function q_deseada = cinematicaInversa(locDeseada)
L1 = 300; L2 = 200;
px = locDeseada(1,4);                 % la posición deseada está en la columna 4
py = locDeseada(2,4);
c2 = (px^2 + py^2 - L1^2 - L2^2) / (2*L1*L2);
q2 = atan2d(sqrt(1 - c2^2), c2);      % ángulo cuyo coseno es c2
q1 = atan2d(py, px) - atan2d(L2*sind(q2), L1 + L2*cosd(q2));
q_deseada = [q1 q2 0 0 0 0];
end
```

**Las dos soluciones.** `sqrt(1 - c2^2)` es el seno de q2. También vale con signo menos, `-sqrt(1 - c2^2)`, y entonces sale la otra postura del codo. Si el simulador no acepta una, prueba la otra.

### Ejemplo: el SCARA, articulación por articulación

Usamos el mismo SCARA de la lección 4 y vamos al revés: antes metíamos q = \[30, -45, 50, 20\] y salía la punta; ahora nos dan la punta y queremos recuperar esos cuatro números.

**Qué te dan.** La matriz 4x4 deseada (`locDeseada`). De ella sacas cuatro datos:

- px, py, pz: la posición, columna 4. En el ejemplo, (311.57, 343.19, 50).
- θ: hacia dónde apunta la herramienta vista desde arriba, θ = atan2d(R(2,1), R(1,1)). En el ejemplo, θ = 55.

**Por qué se puede ir de uno en uno.** En el SCARA cada articulación hace una cosa distinta y no se estorban:

- q3 (la que baja) solo cambia la altura.
- q1 y q2 (base y codo) solo mueven la punta por encima de la mesa; no cambian la altura.
- q4 solo gira la herramienta sobre sí misma; no mueve la punta de sitio.

Así que primero sacas q3 con la altura, luego q1 y q2 con x e y, y por último q4 con el giro.

![Inversa del SCARA: cada articulación resuelve una cosa](img/curso-10.png)

**Paso 1: q3, la altura.** Mira el dibujo de la izquierda. La punta está a la altura de la columna (400), menos lo que baja la prismática (q3), menos lo que mide la herramienta (300):

z = 400 - q3 - 300  →  q3 = 400 - 300 - pz = 400 - 300 - 50 = **50**

**Paso 2: q1 y q2, la posición vista desde arriba.** Desde arriba el SCARA es el robot RR de antes, con brazos de 300 y 200. Se hace con la misma receta:

1. Ángulo del codo φ, con el teorema del coseno: cos φ = (px² + py² - 300² - 200²) / (2·300·200) = (214855 - 130000) / 120000 = 0.7071, así que **φ = 45**.
2. Base: q1 = atan2d(py, px) - atan2d(200·sin φ, 300 + 200·cos φ) = 47.76 - 17.76 = **30**.
3. El signo de q2. En este simulador el eje z1 apunta hacia abajo (es el α = 180 de la tabla). Un giro positivo alrededor de un eje que apunta hacia abajo, visto desde arriba, va en sentido de las agujas del reloj, al revés que q1. Por eso el motor 2 tiene que girar -45 para que veas el codo doblado 45 hacia la izquierda: **q2 = -φ = -45**.

**Paso 3: q4, el giro de la herramienta.** Desde arriba, el giro total de la herramienta es la suma de los giros de los tres motores rotativos. q1 cuenta en positivo, y q2 y q4 en negativo porque sus ejes miran hacia abajo:

θ = q1 - q2 - q4  →  q4 = q1 - q2 - θ = 30 - (-45) - 55 = **20**

**Resultado:** q = \[30, -45, 50, 20\], justo lo que metimos en la directa de la lección 4. Esa es la forma de comprobar cualquier inversa: mete el resultado en tu directa y mira si vuelve a salir la punta que te pedían.

En MATLAB son esas mismas líneas, en el mismo orden:

```matlab
function q_deseada = cinematicaInversa(locDeseada)
px = locDeseada(1,4); py = locDeseada(2,4); pz = locDeseada(3,4);

q3 = 400 - 300 - pz;                                  % paso 1: altura

c   = (px^2 + py^2 - 300^2 - 200^2) / (2*300*200);    % paso 2: coseno del codo
phi = atan2d(sqrt(1 - c^2), c);                       % ángulo del codo visto desde arriba
q1  = atan2d(py, px) - atan2d(200*sind(phi), 300 + 200*cosd(phi));
q2  = -phi;                                           % z1 mira hacia abajo

theta = atan2d(locDeseada(2,1), locDeseada(1,1));     % paso 3: giro de la herramienta
q4 = q1 - q2 - theta;

q_deseada = [q1 q2 q3 q4 0 0];
end
```

### Robots de 6 ejes: divide y vencerás

En los robots tipo ABB los tres últimos ejes se cruzan en un punto: la muñeca. Eso permite partir el problema en dos:

1. **Posición (q1, q2, q3).** Calcula la muñeca retrocediendo la herramienta: `pm = p - d6 * R(:,3)`. Luego q1 = atan2d(pm\_y, pm\_x) y q2, q3 con el teorema del coseno en el triángulo hombro-codo-muñeca, igual que en el RR.
2. **Orientación (q4, q5, q6).** Con q1, q2, q3 calcula la matriz de la base al eslabón 3 (`T03`, con tu directa). La orientación que falta es `R36 = R03' * R`, y de ahí salen los tres ángulos de la muñeca.

Está resuelto y comentado en `matlab/irb140/cinematicaInversa.m`. Es la parte más difícil del examen. Si el robot del examen es así y vas justo de tiempo, asegura primero la directa y la jacobiana.

![Desacoplo cinemático: primero la muñeca, luego la orientación](img/curso-11.png)

Primero se retrocede la herramienta para hallar la muñeca; con ella, q1, q2 y q3 salen igual que en un RR, y la orientación queda para q4, q5 y q6.

### Cómo comprobar tu inversa en 30 segundos

```matlab
q = [30 -45 50 20 0 0];
[T, p] = cinematicaDirecta(q);        % dónde está la punta con estas q
qi = cinematicaInversa(T{4});         % tu inversa debe recuperar las q
[T2, p2] = cinematicaDirecta(qi);
p - p2                                 % debe salir [0 0 0] o casi
```

**Ejercicio.** Con el RR plano (L1 = 300, L2 = 200), calcula a mano las dos soluciones para llegar a (400, 100).

#### Solución

cos q2 = (400² + 100² - 300² - 200²) / 120000 = 40000 / 120000 = 0.3333.

- Solución 1: q2 = 70.53, q1 = atan2d(100, 400) - atan2d(200 · sin 70.53, 300 + 200 · 0.3333) = 14.04 - 27.22 = -13.18.
- Solución 2: q2 = -70.53, q1 = 14.04 + 27.22 = 41.25.

Las dos llevan la punta a (400, 100). Compruébalo con tu directa.

## Lección 6: la jacobiana

### Qué significa

La jacobiana responde a: **si cada motor se mueve a cierta velocidad, ¿a qué velocidad se mueve la punta?**

```math
\begin{bmatrix} v_x \\ v_y \\ v_z \\ \omega_x \\ \omega_y \\ \omega_z \end{bmatrix} = J \cdot \begin{bmatrix} \dot q_1 \\ \dot q_2 \\ \vdots \end{bmatrix}
```

- Las **filas 1 a 3** dan la velocidad lineal de la punta (en mm/s): hacia dónde se desplaza.
- Las **filas 4 a 6** dan la velocidad angular (rad/s): cómo gira.
- Hay **una columna por articulación**. La columna i dice cómo se movería la punta si solo se moviera el motor i, a velocidad 1.

Esa última idea es la clave: cada columna se calcula por separado y de forma muy fácil.

### La intuición: una puerta que gira

Piensa en una puerta. Si la empujas, gira alrededor de las bisagras y el pomo dibuja un círculo. El pomo se mueve:

- **perpendicular** a la línea bisagra-pomo,
- **más rápido cuanto más lejos** está de la bisagra.

Eso es exactamente un producto vectorial: velocidad = eje de giro × (pomo - bisagra). Con un robot es igual: si solo gira el motor i, la punta gira alrededor del eje de ese motor.

![La puerta: por qué la velocidad sale de un producto vectorial](img/curso-12.png)

La flecha roja es la velocidad del pomo: perpendicular a la puerta y a la bisagra, y más larga cuanto más lejos está el pomo. Eso es el producto vectorial.

### La fórmula, columna a columna

```math
\text{Revolución: } J_i = \begin{bmatrix} z_{i-1}\times(p_e - p_{i-1}) \\ z_{i-1}\end{bmatrix} \qquad \text{Prismática: } J_i = \begin{bmatrix} z_{i-1} \\ 0 \\ 0 \\ 0 \end{bmatrix}
```

Qué es cada cosa y de dónde la sacas (todo sale de la directa que ya tienes):

| Símbolo | Qué es | En MATLAB |
| --- | --- | --- |
| z(i-1) | El eje del motor i | Columna 3 de `T{i-1}`. Para el motor 1: `[0;0;1]` |
| p(i-1) | Un punto de ese eje (el origen de su sistema) | Columna 4 de `T{i-1}`. Para el motor 1: `[0;0;0]` |
| pe | La punta | Columna 4 de `T{n}` (la última) |

- **Revolución:** arriba la velocidad de la puerta (eje × brazo) y abajo el propio eje, porque la punta gira alrededor de él.
- **Prismática:** la punta se desplaza en la dirección del eje y no gira, así que abajo van ceros.

El producto vectorial en MATLAB es `cross(a, b)`.

### Ejemplo con números: el RR plano con q = \[30 45\]

Robot RR plano con L1 = 300 y L2 = 200, en la postura q = \[30, 45\]. Es el mismo de la lección 2 y de la directa. Lo hacemos entero, sin saltarnos ninguna cuenta.

**Qué hay que construir.** La jacobiana tiene 6 filas y una columna por articulación; con 2 articulaciones sale una 6x2. Las 3 filas de arriba son la velocidad de la punta (vx, vy, vz) y las 3 de abajo el giro (ωx, ωy, ωz). Para una articulación de rotación, su columna es:

- arriba: z × (pe - p), el eje del motor por el radio que va del motor a la punta;
- abajo: z, el propio eje del motor.

Para cada motor hacen falta tres cosas: dónde está (p), hacia dónde apunta su eje (z) y dónde está la punta (pe). Todo sale de las matrices de la directa.

**Paso 1: sacar p, z y pe de la directa.**

- Motor 1 (base): está en el origen, p0 = (0, 0, 0). Su eje es el z de la base, z0 = (0, 0, 1), vertical.
- Motor 2 (codo): está al final del primer brazo, columna 4 de T{1} = rotaZ(30)·trans(300,0,0): p1 = (300·cos 30, 300·sin 30, 0) = (259.81, 150, 0). Su eje es la columna 3 de T{1}: z1 = (0, 0, 1); solo se ha girado en z, así que sigue vertical.
- Punta: columna 4 de T{2}. Desde el codo avanzas 200 con el ángulo acumulado 30 + 45 = 75: pe = (259.81 + 200·cos 75, 150 + 200·sin 75, 0) = (259.81 + 51.76, 150 + 193.19, 0) = (311.57, 343.19, 0).

**El producto vectorial, explicado desde cero.**

*Qué es.* Multiplicas dos vectores, a × b, y sale otro vector que cumple tres cosas:

1. Es perpendicular a los dos que has multiplicado.
2. Su longitud es |a| · |b| · sin(ángulo entre ellos). Si a y b son perpendiculares, el seno vale 1 y la longitud es simplemente |a| · |b|.
3. Su sentido lo da la regla de la mano derecha: los dedos van de a hacia b y el pulgar marca hacia dónde sale el resultado.

*Por qué sirve aquí.* Con a = eje del motor (z) y b = radio del motor a la punta (pe - p), las tres cosas son justo la velocidad de la punta cuando gira ese motor (piensa en la puerta). Es perpendicular al eje y al radio, porque la punta se mueve en círculo. Mide 1 · radio, porque z mide 1: a 1 rad/s la punta va a “radio” mm/s. Y el sentido es el del giro positivo del motor.

*Cómo se calcula.* Escribe los dos vectores uno encima del otro y saca cada componente tapando su columna y haciendo un “aspa” con las otras dos:

```
a = ( a1, a2, a3 )
b = ( b1, b2, b3 )

x = a2·b3 - a3·b2     (tapas la columna 1, aspa con la 2 y la 3)
y = a3·b1 - a1·b3     (tapas la columna 2, aspa con la 3 y la 1)
z = a1·b2 - a2·b1     (tapas la columna 3, aspa con la 1 y la 2)
```

El orden de las columnas en cada aspa va siempre en círculo: 2-3, 3-1, 1-2. Si cambias el orden de los vectores, b × a, sale lo mismo con el signo cambiado.

*Ejemplo fácil para fijar la idea.* z × x = (0, 0, 1) × (1, 0, 0):

- x = 0·0 - 1·0 = 0
- y = 1·1 - 0·0 = 1
- z = 0·0 - 0·1 = 0

Sale (0, 1, 0), el eje y. Girar el eje x 90° alrededor de z lo lleva a y, y el producto vectorial hace exactamente ese giro.

*La columna 1 de este ejemplo, cuenta a cuenta.* a = z0 = (0, 0, 1) y b = pe - p0 = (311.57, 343.19, 0):

- x = a2·b3 - a3·b2 = 0·0 - 1·343.19 = **-343.19**
- y = a3·b1 - a1·b3 = 1·311.57 - 0·0 = **311.57**
- z = a1·b2 - a2·b1 = 0·343.19 - 0·311.57 = **0**

Resultado: (-343.19, 311.57, 0).

*Atajo para robots planos.* Cuando el eje es (0, 0, 1) y el radio está en la mesa, (x, y, 0), siempre sale **(-y, x, 0)**: intercambias x e y y le pones un menos a la primera. Es el radio girado 90° en sentido antihorario.

*Dos comprobaciones rápidas* para saber si te ha salido bien:

- Perpendicular: radio · resultado = 311.57·(-343.19) + 343.19·311.57 + 0 = 0. Si este producto escalar no da 0, te has equivocado.
- Longitud: √(343.19² + 311.57²) = 463.5, que es lo mismo que mide el radio. Tiene que coincidir, porque el eje mide 1 y es perpendicular al radio.

**Paso 2: columna 1 (solo gira la base).**

- Radio de la base a la punta: pe - p0 = (311.57, 343.19, 0).
- Velocidad: z0 × radio = (-343.19, 311.57, 0).
- Giro: z0 = (0, 0, 1).
- Columna 1 = \[-343.19; 311.57; 0; 0; 0; 1\].

**Paso 3: columna 2 (solo gira el codo).**

- Radio del codo a la punta: pe - p1 = (311.57 - 259.81, 343.19 - 150, 0) = (51.76, 193.19, 0).
- Velocidad: z1 × radio = (-193.19, 51.76, 0).
- Giro: z1 = (0, 0, 1).
- Columna 2 = \[-193.19; 51.76; 0; 0; 0; 1\].

**Paso 4: juntar las dos columnas.**

```
J = [ -343.19  -193.19
       311.57    51.76
         0        0
         0        0
         0        0
         1        1   ]
```

![Jacobiana del RR en q = (30, 45): qué aporta cada motor a la velocidad de la punta](img/curso-13.png)

Cada columna de la jacobiana es una de estas flechas: el radio desde el motor hasta la punta, girado 90°. El motor de la base tiene el radio más largo y la flecha más larga.

**Paso 5: qué significa con números.** La jacobiana convierte velocidades de los motores (en rad/s) en velocidad de la punta: v = J · q̇. Ejemplos:

- Solo la base a 0.1 rad/s, el codo quieto: v = 0.1 · (-343.19, 311.57) = (-34.3, 31.2) mm/s. Su tamaño es 0.1 · 463.5 = 46.4 mm/s, que es ω · r, igual que el pomo de la puerta (r = 463.5 es la distancia de la base a la punta).
- Solo el codo a 0.1 rad/s: v = 0.1 · (-193.19, 51.76) = (-19.3, 5.2) mm/s. Va más despacio porque su radio es más corto (200).
- Los dos a 0.1 rad/s: se suman las dos columnas, v = 0.1 · (-536.38, 363.33) = (-53.6, 36.3) mm/s, y la herramienta gira a 0.1 + 0.1 = 0.2 rad/s alrededor de z.

**Comprobación derivando.** La x de la punta es x = 300·cos q1 + 200·cos(q1 + q2). Si la derivas respecto a q1 sale -300·sin 30 - 200·sin 75 = -150 - 193.19 = -343.19, el mismo número de arriba a la izquierda de J. Las dos formas dan lo mismo; la del producto vectorial es la que vale para cualquier robot sin tener que derivar.

**Paso 6: en MATLAB.** Son las mismas cuentas, sacando p y z de las matrices T de la directa:

```matlab
p0 = [0; 0; 0];      z0 = [0; 0; 1];        % motor 1: en la base, eje vertical
p1 = T{1}(1:3, 4);   z1 = T{1}(1:3, 3);     % motor 2: columna 4 y columna 3 de T{1}
pe = T{2}(1:3, 4);                          % punta: columna 4 de la última T
J = [cross(z0, pe - p0), cross(z1, pe - p1);   % 3 filas de velocidad
     z0,                 z1];                  % 3 filas de giro
```

`cross` es el producto vectorial de MATLAB. Con q = \[30 45\] te tiene que salir la J de arriba.

Es la jacobiana 6x2 que pide la pregunta 3 del Ejemplo de examen. En símbolos, con s1 = sin q1 y c12 = cos(q1 + q2): la fila 1 es \[-L1·s1 - L2·s12, -L2·s12\] y la fila 2 es \[L1·c1 + L2·c12, L2·c12\].

### El código (sirve para cualquier robot)

```matlab
function J = jacobiana(articulaciones)
[T, ~, ~, ~] = cinematicaDirecta(articulaciones);   % reutiliza tu directa
n  = 4;                          % número de articulaciones (4 en el SCARA)
pe = T{n}(1:3, 4);               % punta
J  = zeros(6, n);               % 6 x número de articulaciones (robEval lo exige)
z = [0;0;1];  p = [0;0;0];       % eje y punto del motor 1
for i = 1:n
    if i == 3                    % la 3 del SCARA es prismática
        J(:, i) = [z; 0; 0; 0];
    else
        J(:, i) = [cross(z, pe - p); z];
    end
    z = T{i}(1:3, 3);            % preparo el eje y el punto del motor siguiente
    p = T{i}(1:3, 4);
end
end
```

### Cómo leer una jacobiana (preguntas de teoría del examen de 2019)

- ¿Qué velocidad tiene la punta en Y si q̇1 = 1 y q̇2 = 1? Suma la fila 2 en las columnas 1 y 2. Con la J del enunciado: 149.25 + 75 = 224.25 mm/s.
- ¿Qué articulaciones hacen girar la pieza alrededor de Z? Las que tienen un número distinto de cero en la fila 6.
- Una prismática tiene ceros en las filas 4 a 6 de su columna, porque no gira nada.

**Ejercicio.** Sin ordenador: la jacobiana del SCARA con q = \[0 0 0 0\]. Recuerda que todo está estirado en el eje x, la punta en (500, 0, 100), el codo en (300, 0, 400) y que z1, z2 y z3 apuntan hacia abajo.

#### Solución

```
J = [   0     0    0    0
      500  -200    0    0
        0     0   -1    0
        0     0    0    0
        0     0    0    0
        1    -1    0   -1 ]
```

- Columna 1: eje (0,0,1), brazo (500, 0, …). La punta se mueve 500 en +Y.
- Columna 2: eje (0,0,-1), brazo (200, 0, …). Se mueve 200 en -Y, porque el eje apunta abajo.
- Columna 3: prismática con eje hacia abajo: (0, 0, -1) y sin giro.
- Columna 4: el eje pasa por la punta, así que el brazo es cero: la punta solo gira (-1 en Z).

### El «Ejemplo de examen», resuelto pregunta a pregunta ⭐

Tiene 4 preguntas y con las lecciones 2 a 6 ya sabes hacerlas todas. Aquí van juntas, cada una con su respuesta.

**Pregunta 1.** Las coordenadas angulares de Euler ZXZ del sistema móvil con respecto al fijo son \[90, -90, 180\]. Encontrar la matriz de rotación que los relaciona.

**Respuesta.** Es el ejercicio resuelto paso a paso en la lección 2 (ángulos de Euler). Resumen: R = Rz(90) · Rx(-90) · Rz(180), multiplicando de izquierda a derecha porque cada giro es sobre los ejes nuevos, y sale:

```
R = [ 0  0 -1
     -1  0  0
      0  1  0 ]
```

**Pregunta 2.** Para el robot RR de 2 grados de movilidad de la imagen (dos eslabones en un plano, unidos por dos articulaciones de giro con el eje saliendo del papel), colocar los sistemas de coordenadas y obtener la tabla de Denavit-Hartenberg. Las longitudes son L1 y L2.

**Respuesta.**

- **Sistemas de coordenadas.** z0 en el eje de la primera articulación, saliendo del papel (los círculos con punto del dibujo indican eso). x0 hacia la derecha. z1 en el eje de la segunda articulación, también saliendo del papel, y x1 a lo largo del primer eslabón (de la articulación 1 a la 2). El sistema 2 va en la punta, con z2 saliendo del papel y x2 a lo largo del segundo eslabón.
- **Tabla.** Para pasar de 0 a 1 giramos q1 y avanzamos L1 por el eslabón. Para pasar de 1 a 2, giramos q2 y avanzamos L2. Como todos los ejes z son paralelos (todos salen del papel), α = 0 y d = 0.

| Eslabón | θ | d | a | α |
| --- | --- | --- | --- | --- |
| 0→1 | q1 | 0 | L1 | 0 |
| 1→2 | q2 | 0 | L2 | 0 |

**Pregunta 3.** Para el mismo robot RR, deducir la matriz jacobiana de 6x2.

**Respuesta.** Las dos articulaciones son de giro, así que cada columna es \[z × (p − pᵢ); z\] (lección 6). Escribimos s1 = sin q1, c1 = cos q1, s12 = sin(q1+q2) y c12 = cos(q1+q2).

- Puntos: la base p0 = (0, 0, 0), el codo p1 = (L1 c1, L1 s1, 0) y la punta p = (L1 c1 + L2 c12, L1 s1 + L2 s12, 0).
- Ejes: z0 = z1 = (0, 0, 1), porque los dos salen del papel.
- **Columna 1:** z0 × (p − p0). El producto vectorial de (0, 0, 1) por un vector (x, y, 0) es (−y, x, 0). Con p entero: (−L1 s1 − L2 s12, L1 c1 + L2 c12, 0). Y la parte de giro es z0 = (0, 0, 1).
- **Columna 2:** z1 × (p − p1). Ahora p − p1 = (L2 c12, L2 s12, 0), así que sale (−L2 s12, L2 c12, 0). La parte de giro es (0, 0, 1).

```
J = [ -L1 s1 - L2 s12    -L2 s12
       L1 c1 + L2 c12     L2 c12
            0                0
            0                0
            0                0
            1                1   ]
```

Las filas 1 a 3 son la velocidad de la punta en x, y, z. Las filas 4 a 6 son el giro alrededor de x, y, z. Este robot solo gira alrededor de z, por eso solo la fila 6 tiene unos.

**Pregunta 4.** Encontrar la cinemática inversa del robot RR: dados (px, py), deducir q1 y q2.

**Respuesta.** Se hace con el teorema del coseno, como en la lección 5.

- **q2.** La distancia de la base a la punta al cuadrado es px² + py². En el triángulo base-codo-punta, con lados L1, L2 y esa distancia: px² + py² = L1² + L2² + 2 L1 L2 cos q2. Despejando:

  cos q2 = (px² + py² − L1² − L2²) / (2 L1 L2)

  q2 = atan2(±√(1 − cos² q2), cos q2). El signo + da una solución (codo hacia un lado) y el − la otra.
- **q1.** Es el ángulo hacia la punta menos lo que el codo desvía el brazo:

  q1 = atan2(py, px) − atan2(L2 sin q2, L1 + L2 cos q2)

Con números (L1 = 300, L2 = 200, punto (400, 100)) está hecho en el ejercicio de la lección 5: q = (−13.18, 70.53) o q = (41.25, −70.53).

### El examen de 2019 (SCARA R6YXG180), resuelto pregunta a pregunta ⭐ (de teoría)

El robot es un SCARA: dos giros en horizontal (q1, q2), una prismática que sube y baja la herramienta (q3) y un giro de la herramienta (q4). Del plano se sacan las medidas: 105 mm del eje 1 al eje 2, 75 mm del eje 2 al eje de la herramienta (alcance total 180, que es la cota "(180)" del dibujo), y la herramienta queda a 47 mm de altura en q = 0 y baja 50 mm como máximo (llega a −3, por eso entra 3 mm en el suelo).

**a) y b) Identificar eslabones y ejes.** Eslabones: la base (fija), el brazo 1 (de 105 mm), el brazo 2 (de 75 mm) y el eje de la herramienta. Ejes: tres ejes verticales (el de la base, el del codo y el de la herramienta). El de la herramienta sirve a la vez para la prismática q3 (sube y baja) y para el giro q4.

**c) Sistemas de referencia.** z0 vertical en el eje de la base, con x0 hacia la herramienta (es el sistema rojo del dibujo). z1 vertical en el eje del codo, con x1 a lo largo del brazo 1. z2 en el eje de la herramienta, apuntando hacia abajo, que es el sentido en que avanza la prismática. z3 y z4 en el mismo eje, en la punta de la herramienta.

**d) Tabla DH.** Una forma válida, poniendo los sistemas 1 y 2 a la altura de la herramienta (47 mm):

| DH | θ | d | a | α |
| --- | --- | --- | --- | --- |
| 1 | q1 | 47 | 105 | 0 |
| 2 | q2 | 0 | 75 | 180 |
| 3 | 0 | q3 | 0 | 0 |
| 4 | q4 | 0 | 0 | 0 |

El α = 180 de la fila 2 da la vuelta al eje z para que apunte hacia abajo, y así q3 positivo hace bajar la herramienta. Hay otras tablas válidas (por ejemplo, poner la altura en la fila 3), y lo que se corrige es que la geometría sea coherente.

**e) Matriz ⁰A₂ con q1 = π/4 y q2 = −π/4** (45° y −45°). Es A1 · A2 con las dos primeras filas:

- A1 = Rz(45) · Tz(47) · Tx(105). Pone el codo en (105 cos 45, 105 sin 45, 47) = (74.25, 74.25, 47).
- A2 = Rz(−45) · Tx(75) · Rx(180). El giro total en z es 45 − 45 = 0, así que el brazo 2 apunta otra vez en x: la punta está en (74.25 + 75, 74.25, 47) = (149.25, 74.25, 47). El Rx(180) da la vuelta a y y a z.

```
⁰A₂ = [ 1   0   0   149.25
        0  -1   0    74.25
        0   0  -1    47
        0   0   0     1    ]
```

**f) ¿Puede alcanzar p = \[200, 0, 0\]?** No. Lo más lejos que llega en horizontal es con el brazo estirado: 105 + 75 = 180 mm, y el punto está a 200 mm del eje de la base. La altura z = 0 sí la alcanzaría (la herramienta va de 47 a −3), pero la distancia no.

**Inversa, apartado a) Dos soluciones.** Es el RR de la pregunta 4 de antes, con a1 = 105 y a2 = 75, más la altura:

|  | Articulación | Valor |
| --- | --- | --- |
| Sol. 1 | q2 | acos((px² + py² − a1² − a2²) / (2 a1 a2)) |
| Sol. 1 | q1 | atan2(py, px) − atan2(a2 sin q2, a1 + a2 cos q2) |
| Sol. 1 | q3 | 47 − pz |
| Sol. 2 | q2 | −acos((px² + py² − a1² − a2²) / (2 a1 a2)) |
| Sol. 2 | q1 | atan2(py, px) − atan2(a2 sin q2, a1 + a2 cos q2) (con el q2 negativo, el segundo atan2 cambia de signo y se suma) |
| Sol. 2 | q3 | 47 − pz |

La q3 es la misma en las dos porque la altura no depende del codo: la herramienta está a 47 con q3 = 0 y baja lo que valga q3.

**b) ¿Qué articulación afecta a la posición en Z?** Solo q3, la prismática. Las otras tres giran alrededor de ejes verticales y no cambian la altura.

**c) ¿Qué articulación afecta a la orientación de la pieza?** q4, que es la que está para eso. Pero ojo: q1 y q2 también la giran, porque arrastran toda la herramienta. El giro de la pieza alrededor de z es una combinación de q1, q2 y q4.

**d) ¿Es posible esa jacobiana para q = 0?** No. La columna 3 es la de la prismática, y una prismática no hace girar nada, así que sus filas 4 a 6 tienen que ser 0. En la matriz del enunciado la columna 3 tiene un 1 en la fila 6. El resto sí cuadra: en q = 0 el brazo está estirado en x, así que q1 mueve la punta 180 en y (todo el brazo) y q2 la mueve 75 en y (solo el brazo 2).

**e) Velocidad en Y con q̇1 = 1 y q̇2 = 1 rad/s.** La velocidad en Y es la fila 2 de J multiplicada por las velocidades: 149.2462 · 1 + 75 · 1 + 0 + 0 = **224.25 mm/s**.

**f) ¿Qué articulaciones afectan al giro de la pieza?** Las que tienen algo distinto de 0 en las filas 4 a 6. Solo la fila 6 tiene valores: 1, 1, 0 y −1. Así que q1, q2 y q4 hacen girar la pieza alrededor de z (q4 en sentido contrario, por eso el −1), y q3 no, porque es la prismática.

## Lección 7: RAPID desde cero

### Qué es

RAPID es el lenguaje con el que se programan los robots ABB. Un programa RAPID es una lista de órdenes del tipo "ve a este punto", "cierra la pinza", "espera medio segundo". El robot se encarga de la cinemática inversa por ti: tú solo dices dónde quieres la herramienta.

En el examen escribes en papel, en 30 minutos, el programa de una tarea. Te dan una hoja con la sintaxis básica, así que no hace falta memorizarla. Lo que tienes que saber es **montar el programa**.

### Estructura de cualquier programa

```
MODULE Examen                         ! empieza el módulo

  ! 1) DECLARACIONES: los puntos a los que vas a ir
  CONST robtarget P1 := [[300,-100,100],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

  ! 2) PROGRAMA PRINCIPAL
  PROC main()
    MoveJ P1, v200, z50, Hta1;
  ENDPROC

ENDMODULE                             ! acaba el módulo
```

Reglas básicas: cada orden acaba en `;`, los comentarios empiezan por `!`, y los bloques (`PROC`, `IF`, `WHILE`, `FOR`) se cierran con su `END` (`ENDPROC`, `ENDIF`...).

### Un punto: el robtarget, pieza a pieza

```
CONST robtarget P1 := [ [300,-100,100], [0,1,0,0], [0,0,0,0], [9E+09,9E+09,9E+09,9E+09,9E+09,9E+09] ];
                        │                │          │          └ ejes externos: no hay, se pone 9E+09
                        │                │          └ configuración: te la dan, casi siempre [0,0,0,0]
                        │                └ orientación de la herramienta (cuaternión)
                        └ posición x, y, z en mm
```

La orientación es lo único que tienes que pensar. Con esta tabla resuelves casi todo:

| La herramienta apunta... | Giro | Cuaternión |
| --- | --- | --- |
| Hacia arriba (como la base) | ninguno | \[1,0,0,0\] |
| Hacia abajo (coger de una mesa) | 180 en X | \[0,1,0,0\] |
| Hacia +X (pared delante del robot) | 90 en Y | \[0.7071,0,0.7071,0\] |
| Hacia -X | -90 en Y | \[0.7071,0,-0.7071,0\] |
| Hacia -Y | 90 en X | \[0.7071,0.7071,0,0\] |
| Hacia +Y | -90 en X | \[0.7071,-0.7071,0,0\] |

![Cuaterniones del robtarget: hacia dónde apunta la herramienta](img/curso-14.png)

**Cómo usar el dibujo en el examen.** Lee en el enunciado hacia dónde tiene que apuntar la herramienta (o el giro que te dan, por ejemplo «rotación de 180 grados en X») y busca el panel que coincide: su cuaternión es el que va en el segundo corchete del robtarget. La flecha azul es la herramienta. Con estos casos cubres casi todos los enunciados: hacia abajo para coger de una mesa, hacia +X para trabajar en una pared que tienes delante, y sin giro para la posición de reposo.

**Truco para el Offs.** El punto de aproximación va siempre al otro lado de la flecha azul: si la herramienta apunta hacia abajo te quedas encima, Offs(P,0,0,100); si apunta hacia +X te quedas atrás, Offs(P,-100,0,0); si apunta hacia -X, Offs(P,100,0,0).

### Las órdenes de movimiento

Todas tienen la misma forma: `Move? punto, velocidad, zona, herramienta;`

- **MoveJ**: el robot va por el camino más cómodo para sus motores. Es rápido pero no va en línea recta. Úsalo para ir de un sitio a otro por el aire.
- **MoveL**: va en línea recta. Úsalo para acercarte o alejarte de una pieza y para escribir o cortar.
- **MoveC**: va en arco. Necesita dos puntos: uno intermedio del arco y el final.
- **Velocidad**: `v10` es 10 mm/s, `v200` es 200 mm/s, etc.
- **Zona**: `fine` (o `z0`) obliga a llegar exactamente al punto y parar. `z50` permite pasar a 50 mm del punto sin parar, redondeando la esquina.
- **Herramienta**: el nombre de la herramienta que lleva el robot (te la dan, por ejemplo `Hta1`).

![Tipos de movimiento y zonas en RAPID](img/curso-15.png)

MoveL va en línea recta, MoveJ hace la curva que le resulta más cómoda al robot, MoveC dibuja un arco por un punto intermedio, y la zona decide si para en el punto o redondea.

### Offs: el truco para acercarse y alejarse

`Offs(P1, dx, dy, dz)` es el punto P1 desplazado (dx, dy, dz) mm en los ejes de la base. Sirve para no tener que declarar los puntos de aproximación.

Regla de oro: **te acercas desde el lado contrario al que apunta la herramienta**.

- Herramienta hacia abajo: te acercas desde arriba, `Offs(P1, 0, 0, 100)`.
- Herramienta hacia +X: te acercas desde -X, `Offs(P1, -100, 0, 0)`.

![Offs: el punto de aproximación según hacia dónde apunta la herramienta](img/curso-16.png)

El punto de aproximación está siempre en sentido contrario a donde apunta la herramienta: encima si apunta abajo, 100 mm antes en X si apunta a +X.

### Entradas, salidas y esperas

```
SetDO DO1, 1;          ! pone la salida digital 1 a 1 (por ejemplo: cerrar la pinza)
SetDO DO1, 0;          ! la pone a 0 (abrir)
WaitTime 0.5;          ! espera medio segundo
WaitDI DI1, 1;         ! espera hasta que la entrada 1 valga 1 (por ejemplo: llega una pieza)
```

### El ejemplo de examen, resuelto paso a paso

Enunciado resumido: coger una herramienta de escritura en (300,-100,100) mirando hacia abajo, escribir una L de 200 de alto y 150 de ancho en una pared empezando en (300,-200,300) con la herramienta apuntando a +X, e ir a reposo en (500,500,500). Solo se pueden declarar 3 puntos.

**1. Declaro los tres puntos.** Para cada uno: posición del enunciado, orientación de la tabla, `[0,0,0,0]` y los 9E+09.

```
CONST robtarget Pcoger := [[300,-100,100],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
CONST robtarget Pletra := [[300,-200,300],[0.7071,0,0.7071,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
CONST robtarget Reposo := [[500,500,500],[1,0,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
```

**2. Coger la herramienta.** El enunciado pide: acercarse a 100 mm con MoveJ v200 z50, bajar con MoveL v10 z0, activar la salida 1, esperar 0,5 s y subir con MoveL v10 z50. La herramienta apunta abajo, así que la aproximación está 100 mm por encima (+Z).

```
    MoveJ Offs(Pcoger,0,0,100), v200, z50, Hta1;
    MoveL Pcoger, v10, z0, Hta1;
    SetDO DO1, 1;
    WaitTime 0.5;
    MoveL Offs(Pcoger,0,0,100), v10, z50, Hta1;
```

**3. Escribir la L.** Ahora la herramienta es Hta2 y apunta a +X, así que la aproximación está 100 mm antes en X (-X). La L baja 200 en Z y luego va 150 en Y. "Parando en la esquina" significa `fine`.

```
    MoveL Offs(Pletra,-100,0,0), v10, z50, Hta2;      ! me acerco a la pared
    MoveL Pletra, v10, z0, Hta2;                      ! toco la pared en el inicio
    MoveL Offs(Pletra,0,0,-200), v10, fine, Hta2;     ! trazo vertical hasta la esquina
    MoveL Offs(Pletra,0,150,-200), v10, fine, Hta2;   ! trazo horizontal
    MoveL Offs(Pletra,-100,150,-200), v10, z50, Hta2; ! me separo de la pared
```

**4. Volver a reposo** con MoveJ v2000 z60:

```
    MoveJ Reposo, v2000, z60, Hta2;
```

Junta los cuatro bloques dentro de `MODULE ... PROC main() ... ENDPROC ... ENDMODULE` y tienes el ejercicio completo. Lo tienes entero, con todas sus líneas, al final del curso (Ejercicio RAPID 1, en la lección 11).

### Más cosas que pueden pedirte

```
IF DI2 = 1 THEN              ! decisión según un sensor
  cortar50;
ELSE
  cortar100;
ENDIF

WHILE TRUE DO                ! repetir siempre
  ...
ENDWHILE

FOR i FROM 0 TO 2 DO         ! repetir 3 veces (i = 0, 1, 2), por ejemplo para paletizar
  MoveL Offs(Ppalet, i*60, 0, 0), v100, fine, pinza;
ENDFOR

PROC cortar50()              ! un procedimiento propio; se llama escribiendo:  cortar50;
  ...
ENDPROC
```

Y la definición de una herramienta, por si te la piden: `PERS tooldata sierra := [TRUE, [[0,0,200],[1,0,0,0]], [2,[0,0,55],[1,0,0,0],0,0,0]];` significa: la lleva el robot (TRUE), su punta está 200 mm por delante de la brida y sin girar, pesa 2 kg y su centro de gravedad está a 55 mm.

### Ejercicio RAPID 2: coger y dejar con sensor

**Enunciado.** Herramienta `pinza` ya definida. La entrada DI1 = 1 indica que hay pieza. La salida DO1 = 1 cierra la pinza.

1. Esperar a que DI1 valga 1.
2. Coger la pieza en (400, 0, 50) con la pinza hacia abajo. Aproximación 80 mm por encima con MoveJ v500 z20, bajar con MoveL v50 fine, cerrar la pinza, esperar 0,3 s y subir 80 mm con MoveL v100 z10.
3. Dejar la pieza en (400, 300, 80) con la pinza hacia abajo pero girada 90° en Z. Misma aproximación y salida. Abrir la pinza.
4. Volver a reposo \[300, 0, 500\] (pinza hacia abajo) con MoveJ v1000 z50.
5. Repetir todo indefinidamente.

#### Solución explicada

**Las orientaciones.**

- Pinza hacia abajo: 180° en X, cuaternión **\[0,1,0,0\]** (igual que en el ejercicio RAPID 1).
- Hacia abajo y girada 90° en Z: es un giro de 90° en Z y luego 180° en X. El cuaternión es **\[0,0.7071,0.7071,0\]**. Este no hace falta deducirlo en el examen: llévalo aprendido de la chuleta de cuaterniones de la lección 7.

**Esperar una entrada:** `WaitDI DI1, 1;` deja el programa parado hasta que DI1 valga 1.

**Repetir indefinidamente:** un bucle `WHILE TRUE DO ... ENDWHILE`. Otra forma, la que sale en la hoja del examen, es poner una etiqueta `inicio:` al principio y `GOTO inicio;` al final.

**Por qué `fine` al bajar:** para coger una pieza el robot tiene que estar parado exactamente en el punto antes de cerrar la pinza. Con una zona como z10 la pinza se cerraría con el robot todavía en marcha.

```
MODULE PickPlace
  CONST robtarget Ppick  :=[[400,0,50],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Pplace :=[[400,300,80],[0,0.7071,0.7071,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Reposo :=[[300,0,500],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

  PROC main()
    WHILE TRUE DO
      WaitDI DI1, 1;                                 ! esperar pieza
      ! coger
      MoveJ Offs(Ppick,0,0,80), v500, z20, pinza;
      MoveL Ppick, v50, fine, pinza;
      SetDO DO1, 1;                                  ! cerrar pinza
      WaitTime 0.3;
      MoveL Offs(Ppick,0,0,80), v100, z10, pinza;
      ! dejar
      MoveJ Offs(Pplace,0,0,80), v500, z20, pinza;
      MoveL Pplace, v50, fine, pinza;
      SetDO DO1, 0;                                  ! abrir pinza
      WaitTime 0.3;
      MoveL Offs(Pplace,0,0,80), v100, z10, pinza;
      MoveJ Reposo, v1000, z50, pinza;
    ENDWHILE
  ENDPROC
ENDMODULE
```

![Demostración del ejercicio RAPID 2: coger, dejar y repetir](img/curso-17.png)

Los pasos 1 a 7 se repiten para siempre gracias al WHILE TRUE. Fíjate en la flecha roja: al dejar, la pinza está girada 90° en Z, y eso es lo único que cambia en el cuaternión de Pplace.

### Ejercicio RAPID 3: paletizado con bucles

**Enunciado.** Colocar 6 piezas en un palet de 2 filas × 3 columnas. La primera posición del palet es (500, -100, 20) con la pinza hacia abajo. Hay 80 mm en X entre filas y 60 mm en Y entre columnas. Las piezas se cogen siempre en (300, 200, 20). Usa dos bucles FOR, un procedimiento `coger` y otro `dejar(num fila, num col)`. Aproximación 100 mm en Z. Velocidades v1000 en el aire y v100 cerca de la pieza, con fine en los puntos de coger y dejar. DO1 es la pinza, con una espera de 0,5 s tras abrir o cerrar.

#### Solución explicada

**La idea:** solo necesitas dos robtargets, el de coger y la primera casilla del palet. Las demás casillas se calculan con Offs: la casilla (fila, col) está en `Offs(Ppalet, fila*80, col*60, 0)`.

Si numeras las filas desde 0, la primera casilla queda sin desplazamiento: fila 0, col 0 → Offs(Ppalet, 0, 0, 0). Por eso los bucles van de 0 a 1 y de 0 a 2.

![Ejercicio RAPID 3: las 6 casillas del palet](img/curso-18.png)

Los números del 1 al 6 son el orden en que el doble FOR llena el palet: primero toda la fila 0, luego la fila 1.

**Los bucles FOR en RAPID:** `FOR fila FROM 0 TO 1 DO ... ENDFOR`. La variable del FOR **no se declara**.

**Llamar a un procedimiento:** sin paréntesis y con los argumentos separados por comas: `dejar fila, col;`. En la definición sí se ponen paréntesis y el tipo: `PROC dejar(num fila, num col)`.

```
MODULE Paletizado
  CONST robtarget Pcoger :=[[300,200,20],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Ppalet :=[[500,-100,20],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

  PROC main()
    FOR fila FROM 0 TO 1 DO
      FOR col FROM 0 TO 2 DO
        coger;
        dejar fila, col;
      ENDFOR
    ENDFOR
  ENDPROC

  PROC coger()
    MoveJ Offs(Pcoger,0,0,100), v1000, z50, pinza;
    MoveL Pcoger, v100, fine, pinza;
    SetDO DO1, 1;
    WaitTime 0.5;
    MoveL Offs(Pcoger,0,0,100), v100, z50, pinza;
  ENDPROC

  PROC dejar(num fila, num col)
    MoveJ Offs(Ppalet, fila*80, col*60, 100), v1000, z50, pinza;
    MoveL Offs(Ppalet, fila*80, col*60, 0), v100, fine, pinza;
    SetDO DO1, 0;
    WaitTime 0.5;
    MoveL Offs(Ppalet, fila*80, col*60, 100), v100, z50, pinza;
  ENDPROC
ENDMODULE
```

**Comprobación:** la última pieza (fila 1, col 2) va a (500 + 80, −100 + 120, 20) = (580, 20, 20).

### Ejercicio RAPID 4: cuadrado y círculo

**Enunciado.** Herramienta `boli` apuntando hacia abajo.

a) Dibuja un cuadrado de 100 mm de lado con esquina en (400, 0, 0) en el plano XY, a v50, parando en cada esquina.

b) Dibuja un círculo de radio 50 con centro en (400, 200, 0) usando dos MoveC.

Aproximación y salida a 50 mm sobre la mesa. Usa un único robtarget por figura y Offs para el resto.

#### Solución explicada

**El cuadrado:** desde la esquina Pcuad recorres (+100, 0), (+100, +100), (0, +100) y vuelves. Cada esquina con `fine`, porque pide parar.

**El círculo con MoveC:** MoveC necesita **dos puntos**: uno por el que pasa el arco y el punto final. Un solo MoveC no puede hacer un círculo entero (el punto final sería el mismo que el inicial), así que se hacen dos semicírculos.

![Ejercicio RAPID 4: el cuadrado y el círculo vistos desde arriba](img/curso-19.png)

El círculo son dos semicírculos: el naranja y el verde, cada uno con su punto intermedio.

Guardamos el **centro** como robtarget y nos movemos alrededor con Offs:

- Empiezo en el punto de la derecha del círculo: centro + (50, 0).
- Primer semicírculo: pasando por centro + (0, 50) hasta centro + (−50, 0).
- Segundo semicírculo: pasando por centro + (0, −50) hasta volver a centro + (50, 0).

```
MODULE Dibujo
  CONST robtarget Pcuad :=[[400,0,0],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Pcirc :=[[400,200,0],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];  ! centro

  PROC main()
    ! a) cuadrado
    MoveJ Offs(Pcuad,0,0,50), v500, z10, boli;
    MoveL Pcuad, v50, fine, boli;
    MoveL Offs(Pcuad,100,0,0), v50, fine, boli;
    MoveL Offs(Pcuad,100,100,0), v50, fine, boli;
    MoveL Offs(Pcuad,0,100,0), v50, fine, boli;
    MoveL Pcuad, v50, fine, boli;
    MoveL Offs(Pcuad,0,0,50), v500, z10, boli;
    ! b) circulo
    MoveJ Offs(Pcirc,50,0,50), v500, z10, boli;
    MoveL Offs(Pcirc,50,0,0), v50, fine, boli;
    MoveC Offs(Pcirc,0,50,0), Offs(Pcirc,-50,0,0), v50, z1, boli;
    MoveC Offs(Pcirc,0,-50,0), Offs(Pcirc,50,0,0), v50, fine, boli;
    MoveL Offs(Pcirc,50,0,50), v500, z10, boli;
  ENDPROC
ENDMODULE
```

El primer MoveC acaba con z1 (una zona pequeña) para que el robot enlace los dos semicírculos sin pararse, y el segundo con fine para acabar justo en el punto de partida.

### Ejercicio RAPID 5: declarar datos y procedimientos con parámetros

**Enunciado.**

a) Escribe la declaración `PERS tooldata` de una herramienta `sierra` que sostiene el robot, con el TCP a 200 mm en Z de la brida y sin giro, masa 2 kg, centro de gravedad a 55 mm en Z y momentos de inercia despreciables.

b) Escribe un speeddata `vcorte` de 5 mm/s (orientación 500, ejes externos 5000 y 1000).

c) Escribe un procedimiento `cortar(num ancho)` que avance en línea recta `ancho` mm en +Y desde el robtarget `Pcorte` a velocidad vcorte, con la salida DO2 (giro de la sierra) activada durante el corte.

d) En main: si DI1 = 0, llama a cortar(50); si no, a cortar(100). Al acabar, pon DO1 = 1.

#### Solución explicada

**a) tooldata**, pieza a pieza: `[robhold, [posición TCP, orientación TCP], [masa, centro de gravedad, ejes de inercia, ix, iy, iz]]`.

- robhold = TRUE porque la herramienta la lleva el robot.
- TCP en \[0,0,200\] sin giro: \[1,0,0,0\].
- Carga: masa 2, centro de gravedad \[0,0,55\], ejes de inercia sin giro \[1,0,0,0\] y momentos 0,0,0.

**b) speeddata:** `[velocidad del TCP en mm/s, velocidad de orientación en °/s, eje externo lineal, eje externo rotativo]`.

**c) Activar la sierra solo durante el corte:** SetDO DO2, 1 justo antes del MoveL que corta y SetDO DO2, 0 justo después. El corte es `Offs(Pcorte, 0, ancho, 0)` porque avanza en +Y.

**d) IF en RAPID:** `IF condición THEN ... ELSE ... ENDIF`. La comparación se escribe con un solo `=`.

```
MODULE Sierra
  PERS tooldata sierra := [TRUE, [[0,0,200],[1,0,0,0]], [2,[0,0,55],[1,0,0,0],0,0,0]];
  CONST speeddata vcorte := [5,500,5000,1000];
  CONST robtarget Pcorte :=[[400,0,100],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

  PROC main()
    IF DI1 = 0 THEN
      cortar 50;
    ELSE
      cortar 100;
    ENDIF
    SetDO DO1, 1;
  ENDPROC

  PROC cortar(num ancho)
    MoveJ Offs(Pcorte,0,0,50), v200, z10, sierra;
    MoveL Pcorte, v50, fine, sierra;
    SetDO DO2, 1;                                    ! sierra en marcha
    MoveL Offs(Pcorte,0,ancho,0), vcorte, fine, sierra;
    SetDO DO2, 0;                                    ! sierra parada
    MoveL Offs(Pcorte,0,ancho,50), v50, z10, sierra;
  ENDPROC
ENDMODULE
```

El enunciado no da la posición de Pcorte. En el examen, si no te dan un dato, invéntalo con un valor razonable y déjalo indicado.

## Lección 8: el día del examen, qué hacer en orden

### Parte 1 (MATLAB, 1 h 30 min)

1. **Minuto 0 a 5. Reconocer el robot.** Abre robEval y elige el robot. Lee las longitudes en el título de la gráfica. Mueve cada slider y apunta: ¿gira o desliza?, ¿hacia dónde va con valores positivos?, ¿dónde está la punta en Home?
2. **Minuto 5. Comprobar las funciones que te dan.** En la consola: `e = rot2euler(rotaZ(90))`. Así sabes si `rot2euler` es la oficial: tiene que salir \[0 0 90\]. Escribe también trans(1,2,3) para ver que existe.
3. **Minuto 5 a 20. Tabla DH en papel.** Dibuja el robot, pon los ejes z en los motores y rellena la tabla (lección 3).
4. **Minuto 20 a 40. Directa.** Escríbela (lección 4), marca la casilla en robEval y actívale **Ejes**. Compara en Home y moviendo cada slider. Si algo va al revés, corrige α o el desfase de θ. No sigas hasta que la directa coincida.
5. **Minuto 40 a 50. Jacobiana.** Copia el bucle de la lección 6, ajusta `n` y marca las prismáticas. Evalúala.
6. **Minuto 50 a 85. Inversa.** Empieza por las articulaciones fáciles (la prismática, la base con `atan2d`), luego el triángulo, y deja la orientación para el final. Pruébala con Generar y Mover y con el truco de las 30 líneas de la lección 5.
7. **Minuto 85 a 90. Entregar.** Pulsa Evaluar código, guarda los tres ficheros y entrégalos con la autoevaluación.

Orden de prioridad si vas mal de tiempo: directa, jacobiana, inversa. La jacobiana sale sola si la directa está bien, así que son dos tercios de la nota con poco esfuerzo.

### Parte 2 (RAPID, 30 min en papel)

1. Subraya en el enunciado los **puntos**, las **orientaciones**, las **velocidades y zonas** de cada movimiento y las **salidas y esperas**.
2. Escribe primero las declaraciones de los robtargets (lección 7).
3. Escribe `PROC main()` y traduce el enunciado línea a línea: cada "acercarse", "ir" o "alejarse" es un `Move`; cada "activar" es un `SetDO`; cada "esperar" es un `WaitTime`.
4. Revisa al final: punto y coma en cada línea, `ENDPROC` y `ENDMODULE`, el `Offs` en el lado correcto y la herramienta correcta en cada movimiento.

### Lo que tienes que poder hacer de memoria

El día del examen no puedes llevar código ni usar IA. Antes de presentarte, comprueba que eres capaz de escribir sin mirar:

- [ ] La fórmula de DH: `rotaZ(θ) * trans(0,0,d) * trans(a,0,0) * rotaX(α)`.
- [ ] La `cinematicaDirecta` del SCARA entera, con las 4 salidas.
- [ ] El bucle de la `jacobiana`.
- [ ] La inversa del RR plano (teorema del coseno y `atan2d`).
- [ ] La inversa del SCARA (q3 por la altura, q1 y q2 como el RR, q4 por la orientación).
- [ ] Un programa RAPID completo con robtargets, `Offs`, `MoveJ`, `MoveL`, `SetDO` y `WaitTime`.

Si puedes marcar las seis, estás preparado. Si te atascas en alguna, pregúntame por esa en concreto y lo vemos con más calma.

## Lección 9: practica con robEval (lo mismo que tendrás en el examen)

robEval es el simulador de la asignatura, el de la práctica 2a. En el examen te sentarás delante de algo muy parecido: un robot dibujado en pantalla, unos paneles con números y un botón de "Evaluar código" que te pone la nota. Esta lección te enseña a usarlo para comprobar todo lo que has aprendido en las lecciones 3 a 6, primero con el SCARA (que ya tienes a 10) y después con cualquier otro robot que te salga.

### Paso 0: preparar la carpeta

En una misma carpeta tienen que estar estos archivos:

| Archivo | Para qué | De dónde sale |
| --- | --- | --- |
| `robEval.p` | El simulador y evaluador | El material de la práctica 2a (la v17) |
| `rotaX.m`, `rotaY.m`, `rotaZ.m`, `trans.m`, `rot2euler.m` | Las funciones que te dan en el examen | El material del examen |
| `angdiff.m` | robEval lo usa al evaluar. Viene con la Robotics Toolbox; si no la tienes, sin él sacas un 0 | La Robotics Toolbox de MATLAB |
| `cinematicaDirecta.m`, `cinematicaInversa.m`, `jacobiana.m` | Tu trabajo | Tú |

En MATLAB, pon esa carpeta como carpeta actual (la barra de arriba) y escribe `robEval`. Te pregunta qué robot quieres. Elige uno y se abre la ventana.

### Paso 1: conocer la ventana

- **Título del gráfico**: pone el nombre del robot y las longitudes de los eslabones, por ejemplo "(Scara) Longitud eslabones: d1 400, d2 300, d3 200, d4 300". Apúntalas: son los números de tu tabla DH.
- **Posición articulaciones (abajo a la izquierda)**: un deslizador por articulación (q1 a q6) con sus límites. **Home** pone todo a cero y **Aleatorias** pone valores al azar.
- **Paneles de la izquierda**: muestran, para la postura actual, la posición del punto de muñeca, la orientación del TCP en cuaternión y en Euler (grados) y la posición del TCP. Estos números son la respuesta correcta. Tu código tiene que dar lo mismo.
- **(A) Cinemática directa**: casilla + botón "Elegir" para escoger tu `cinematicaDirecta.m`. Con la casilla marcada, el robot se dibuja con TU código.
- **Ejes** y **Transp.**: con tu directa activada, dibuja los sistemas de coordenadas de tus matrices `T{1}` a `T{6}` encima del robot. Transp. hace el robot transparente para verlos mejor.
- **(B) Cinemática inversa**: casilla + "Elegir" para tu `cinematicaInversa.m`. **Generar** crea una posición deseada al azar y **Mover** lleva el robot allí usando tu inversa.
- **(C) Jacobiana**: tabla 6 x n con la jacobiana correcta, y casilla + "Elegir" para la tuya.
- **Evaluar código**: prueba tus tres funciones en 50 posturas al azar y te da la nota.

### Paso 2: el formato exacto que quiere el evaluador

Esto es lo que más nota quita sin que te des cuenta, porque si el formato está mal pierdes ese apartado entero. En la v17 el log.txt te enseña cada vector que devuelves y avisa con “ERROR FUNCIÓN”, así que ábrelo siempre después de evaluar.

| Salida | Formato correcto | Ejemplo en MATLAB |
| --- | --- | --- |
| `T` | celda de 1 x 6, cada una una matriz 4x4 desde la base hasta el eslabón i | `T = cell(1,6);` |
| `posicionTCP` | **columna** 3x1 | `posicionTCP = T{n}(1:3,4);` |
| `orientacionEulerTCP` | 3 ángulos RPY en **grados** | `orientacionEulerTCP = rot2euler(R);` |
| `puntoMuneca` | **homogéneo**, columna 4x1 con un 1 al final | `puntoMuneca = [pm; 1];` |
| `q_deseada` (inversa) | vector de 6 en grados (los que sobren, 0) | `q_deseada = [q1 q2 q3 q4 0 0];` |
| `J` (jacobiana) | **6 x número de articulaciones** (SCARA 6x4, no 6x6) | `J = zeros(6, n);` |

Si el robot tiene menos de 6 articulaciones, rellena las celdas que sobran de `T` con la última: `T{5} = T{4}; T{6} = T{4};`.

La rot2euler oficial ya da grados y devuelve un solo vector, así que se escribe `orientacionEulerTCP = rot2euler(R)` sin `*180/pi`. Si `rot2euler(rotaZ(30))` no da `[0 0 30]`, no es la oficial.

### Paso 3: comprobar la directa con números (SCARA)

Haz esto con el SCARA, que ya sabes que está bien, para aprender a comprobar. Luego harás lo mismo con cualquier robot.

1. Pulsa **Home** (todas las q a 0). En la ventana de comandos escribe:

```matlab
[T, p, e, m] = cinematicaDirecta([0 0 0 0 0 0])
```

Tiene que salir `p = [500; 0; 100]`, `e = [180 0 0]` y `m = [500; 0; 400; 1]`. Compáralo con los paneles de la izquierda de robEval: deben coincidir.

¿Por qué esos números? En Home el brazo está estirado en el eje X: l2 + l3 = 300 + 200 = 500. La altura es la columna (400) menos la herramienta que baja (300): 100. La muñeca está justo encima de la punta, 300 más arriba: 400. El 180 en el giro X es porque la herramienta mira hacia abajo.

2. Ahora mueve los deslizadores a q1 = 10, q2 = 20, q3 = 30, q4 = 40 y escribe:

```matlab
[T, p, e, m] = cinematicaDirecta([10 20 30 40 0 0])
```

Tiene que salir `p ≈ [492.40; 17.36; 70]`, `e ≈ [180 0 -50]` y `m ≈ [492.40; 17.36; 370; 1]`. Fíjate en lo que cambia: q3 = 30 baja la herramienta 30 mm (de 100 a 70). El giro Z vale q1 - q2 - q4 = 10 - 20 - 40 = -50. q2 y q4 restan porque, tras el α = 180° del primer eslabón, sus ejes apuntan hacia abajo y giran "al revés" vistos desde arriba.

3. Más pruebas rápidas. Cada una mueve muy pocas articulaciones, así si falla sabes dónde mirar:

| q | posicionTCP | Euler | Qué compruebas |
| --- | --- | --- | --- |
| \[90 0 0 0\] | \[0; 500; 100\] | \[180 0 90\] | q1 gira todo el brazo alrededor de Z |
| \[0 90 50 0\] | \[300; -200; 50\] | \[180 0 -90\] | q2 gira solo el antebrazo; q3 baja 50 |

¿Por qué con q2 = 90 la punta va a y = -200 y no a +200? Porque la primera fila de la tabla DH tiene α = 180°: le da la vuelta al eje Z, y a partir de ahí los giros positivos van al revés. Si en robEval el brazo gira hacia el otro lado que tu cálculo, casi siempre es un α o un signo de θ mal puesto.

4. Activa la casilla (A), elige tu fichero y marca **Ejes**. Comprueba que cada sistema de ejes está donde lo dibujaste en tu papel (lección 3). Si el robot se dibuja "roto" o los ejes salen en otro sitio, el fallo está en la fila de la tabla DH de ese eslabón.

### Paso 4: comprobar la inversa

La forma más rápida, sin robEval, es "ida y vuelta": si la inversa está bien, al meter su resultado en la directa vuelves a la misma matriz.

```matlab
q = [10 20 30 40 0 0];
T = cinematicaDirecta(q);
qi = cinematicaInversa(T{6})
T2 = cinematicaDirecta(qi);
error = norm(T{6} - T2{6})      % tiene que salir casi 0 (menos de 1e-6)
```

Con el SCARA te sale `qi = [-5.96 -20 30 64.04 0 0]`. No es el mismo q que metiste, y está bien: es la otra solución del codo (codo a un lado en vez de al otro). Llega al mismo punto con la misma orientación, y por eso `error` sale 0. robEval también la da por buena, porque compara dónde acaba la punta, no los ángulos.

En robEval: activa la casilla (B), elige tu fichero, pulsa **Generar** y luego **Mover**. El robot tiene que ir exactamente a la posición deseada (los paneles "Actual" y "Deseada" coinciden). Repite Generar y Mover varias veces: las posiciones raras (brazo casi estirado, q negativas) son las que pillan los fallos de atan2d y de signo.

### Paso 5: comprobar la jacobiana

```matlab
J = jacobiana([10 20 30 40 0 0])
```

Compárala con la tabla "Jacobiana" de robEval para esa misma postura. Con el SCARA tiene que salir:

```
  -17.36   -34.73    0    0
  492.40  -196.96    0    0
    0        0      -1    0
    0        0       0    0
    0        0       0    0
    1       -1       0   -1
```

Cómo leerla, columna a columna (lección 6):

- **Columna 1 (q1, rotativa)**: la fila 6 es 1, porque su eje es el Z de la base, hacia arriba. Las filas 1 y 2 dicen cuánto se mueve la punta en X e Y al girar q1.
- **Columna 2 (q2, rotativa)**: la fila 6 es -1. Su eje apunta hacia abajo por el α = 180° del primer eslabón.
- **Columna 3 (q3, prismática)**: solo la fila 3 vale -1. La punta baja en Z y no gira nada.
- **Columna 4 (q4, rotativa)**: solo gira la herramienta, -1 en la fila 6, y no mueve la punta porque su eje pasa justo por ella.

Si tu tabla coincide pero con el signo cambiado en una columna entera, el eje z de esa articulación está al revés en tu tabla DH.

### Paso 6: Evaluar código y qué significa cada fallo

Activa las tres casillas con tus tres ficheros y pulsa **Evaluar código**. La nota sale así:

nota = directa × 0.4 + inversa × 0.45 + jacobiana × 0.1 + punto muñeca × 0.05

La inversa es casi la mitad de la nota. En el examen, si vas justo de tiempo, asegura primero la directa (la necesitas para todo) y luego la inversa. Ojo: robEval calcula tu jacobiana con las q que da tu inversa, así que si la inversa falla, la jacobiana también pierde puntos aunque esté bien escrita.

| Lo que ves | Causa más probable | Solución |
| --- | --- | --- |
| "Undefined function 'rotaZ'" | Las funciones no están en la misma carpeta | Cópialas o usa la carpeta donde están |
| "Las dimensiones de la matriz Jacobiana no son correctas" | Jacobiana 6x6 en un robot de 4 ejes | `J = zeros(6, n)` |
| Todo 0/50 y "Errores código" 50/50, pero en la consola tus funciones van bien | Falta una función que usa robEval (nos pasó con `angdiff`) | Escribe `dbstop if caught error`, evalúa otra vez y lee qué función falta. Al acabar, `dbclear all` |
| Posición o muñeca 0/50 sin errores y los números coinciden | Formato: fila en vez de columna, o muñeca sin el 1 | Mira la tabla del paso 2 |
| Orientación 0/50 | Grados/radianes, o T{6} no es la matriz del extremo | Prueba `rot2euler(rotaZ(30))`; revisa que T{5} y T{6} sean la última |
| Inversa con algunos fallos, no todos | Signo o caso del codo; ángulo fuera de \[-180, 180\] | Prueba ida y vuelta con varias q al azar |

### Paso 7: el método para cualquier robot nuevo

Esto es lo que harás en el examen, y lo que puedes practicar con los otros robots de robEval. Guarda tu SCARA en otra carpeta antes de empezar, para no machacarlo.

1. **Abre robEval y elige el robot.** Apunta las longitudes del título.
2. **Pulsa Home y mueve cada deslizador por separado.** Para cada articulación apunta en un papel: ¿gira o se desliza? ¿Alrededor de qué eje (o a lo largo de cuál)? Si la subes, ¿hacia dónde va?
3. **Dibuja el robot en Home** con los ejes z de cada articulación (lección 3: z sobre el eje de la articulación siguiente, x perpendicular al z anterior).
4. **Escribe la tabla DH** fila a fila: θ, d, a, α. Las q van en θ si la articulación gira y en d si se desliza.
5. **Escribe la directa** con la receta de la lección 4 y compárala con los paneles en Home y en dos posturas más, moviendo pocas articulaciones cada vez. Activa (A) y mira los Ejes.
6. **Escribe la inversa** (lección 5). Robots de hasta 4 ejes: geometría con atan2d y el teorema del coseno. Robots de 6: primero el punto de muñeca con q1, q2 y q3, luego la orientación con q4, q5 y q6. Comprueba con ida y vuelta.
7. **La jacobiana** es el mismo código de la lección 6 para cualquier robot. Solo cambias `n` y qué columnas son prismáticas.
8. **Evaluar código.** Si algo da 0, mira la tabla del paso 6.

Para practicar en serio, haz cada robot dos veces: la primera con calma y apuntes, y la segunda desde la plantilla vacía y cronometrando, sin mirar nada. En el examen tienes 1 h 30 min para un robot, así que tu objetivo es hacerlo en una hora.

### Retos para practicar

1. **SCARA desde cero y con reloj.** Copia las plantillas vacías a una carpeta nueva y rehaz el SCARA sin mirar tu solución. Meta: 10 en menos de una hora.
2. **Los demás robots del menú de robEval.** Para cada uno, sigue el método del paso 7. Empieza por el que tenga menos articulaciones y deja los de 6 ejes para el final.
3. **Sin robEval.** Con el simulador de este repositorio puedes practicar también los robots, y te dice la nota de cada parte. El RRR y el IRB 140 están resueltos paso a paso en la lección 10.

Los robots Aleatorio 1 a 4 de robEval están resueltos paso a paso, con su tabla DH y sus ficheros, en la guía “Robots Aleatorio de robEval: método paso a paso” ([aleatorios.md](aleatorios.md)).

## Lección 10: ejercicios resueltos paso a paso

Aquí tienes ejercicios completos, como los del examen, resueltos paso a paso. Cada apartado va seguido de su solución, con el porqué de cada paso y todas las cuentas, para que solo tengas que leer y entender.


### Ejercicio A: brazo RRR de 3 ejes (directa, inversa y jacobiana)

**Enunciado.** Un brazo de 3 articulaciones, todas de giro. La base gira alrededor de un eje vertical y el hombro está a l1 = 300 mm de altura. El hombro y el codo giran alrededor de ejes horizontales paralelos. El brazo mide l2 = 250 mm y el antebrazo l3 = 200 mm. En Home (todas las q a 0) el brazo está estirado en horizontal hacia +X.

**Apartado 1.** Escribe la tabla DH.

#### Solución, paso 1: la tabla DH

Primero piensa qué hace cada articulación, mirando el robot en Home:

- q1 gira todo el robot alrededor del eje vertical Z de la base. Su eje es z0 = (0, 0, 1).
- q2 (hombro) gira alrededor de un eje horizontal que está a 300 mm de altura. Ese eje es z1.
- q3 (codo) gira alrededor de otro eje horizontal, paralelo al del hombro, 250 mm más allá. Ese eje es z2.

Ahora, fila a fila. Recuerda que cada fila lleva del sistema i-1 al sistema i con cuatro movimientos: girar θ en Z, subir d en Z, avanzar a en X y girar α en X.

- **Fila 0→1**: giramos q1 (θ = q1), subimos 300 hasta el hombro (d = 300), no avanzamos (a = 0) y tenemos que tumbar el eje Z para que quede horizontal, en la dirección del eje del hombro. Eso es girar 90° en X (α = 90).
- **Fila 1→2**: giramos el hombro (θ = q2), no subimos (d = 0) y avanzamos lo que mide el brazo (a = 250). El eje del codo es paralelo al del hombro, así que no hay que girar (α = 0).
- **Fila 2→3**: igual que la anterior con el antebrazo: θ = q3, d = 0, a = 200, α = 0.

| Eslabón | θ | d | a | α |
| --- | --- | --- | --- | --- |
| 0→1 | q1 | 300 | 0 | 90 |
| 1→2 | q2 | 0 | 250 | 0 |
| 2→3 | q3 | 0 | 200 | 0 |

La clave de este robot es el α = 90 de la primera fila. Sin él, los ejes del hombro y del codo serían verticales y el brazo se movería como un RR plano tumbado en la mesa, sin poder subir.

**Apartado 2.** Escribe `cinematicaDirecta` y calcula la posición de la punta con q = \[30 45 -60\].

#### Solución, paso 2: la cinemática directa

Cada fila de la tabla se convierte en una matriz con la receta `rotaZ(θ) * trans(0,0,d) * trans(a,0,0) * rotaX(α)`. Luego se encadenan multiplicando.

```matlab
function [T, posicionTCP, orientacionEulerTCP, puntoMuneca] = cinematicaDirecta(articulaciones)
l1 = 300; l2 = 250; l3 = 200;
q = articulaciones;
A01 = rotaZ(q(1)) * trans(0,0,l1) * trans(0,0,0)  * rotaX(90);
A12 = rotaZ(q(2)) * trans(0,0,0)  * trans(l2,0,0) * rotaX(0);
A23 = rotaZ(q(3)) * trans(0,0,0)  * trans(l3,0,0) * rotaX(0);
T = cell(1,6);
T{1} = A01;
T{2} = T{1} * A12;
T{3} = T{2} * A23;
for i = 4:6, T{i} = T{3}; end              % solo hay 3 articulaciones
posicionTCP = T{3}(1:3,4);                 % columna 3x1
orientacionEulerTCP = rot2euler(T{3}(1:3,1:3));   % oficial: 1x3, grados
puntoMuneca = [posicionTCP; 1];            % no tiene muñeca: la punta
end
```

Con q = \[30 45 -60\] sale:

- `T{1}`: el hombro está en (0, 0, 300). Es lógico: solo hemos subido 300.
- `T{2}`: el codo está en (153.09, 88.39, 476.78). El brazo de 250 sube 45°: horizontalmente avanza 250 · cos 45 = 176.78, que repartido con q1 = 30 da x = 176.78 · cos 30 = 153.09 e y = 176.78 · sin 30 = 88.39. En vertical sube 250 · sin 45 = 176.78, así que z = 300 + 176.78 = 476.78.
- **Punta: (320.40, 184.98, 425.01).** El antebrazo forma 45 - 60 = -15° con la horizontal: baja 200 · sin 15 = 51.76 (476.78 - 51.76 = 425.01) y avanza 200 · cos 15 = 193.19 más en horizontal. Total horizontal 176.78 + 193.19 = 369.96, repartido con q1 = 30: x = 320.40, y = 184.98.

Comprobar así, con trigonometría a mano, es lo que te salva en el examen si dudas de una fila de la tabla.

**Apartado 3.** Calcula a mano la inversa para volver a esa q desde la posición de la punta.

#### Solución, paso 3: la cinemática inversa a mano

Partimos de la punta (px, py, pz) = (320.40, 184.98, 425.01) y queremos encontrar q1, q2 y q3. Con 3 articulaciones solo podemos controlar la posición, no la orientación.

**q1: mirar desde arriba.** Visto desde arriba, el brazo entero apunta hacia la punta, así que:

q1 = atan2d(py, px) = atan2d(184.98, 320.40) = **30**

**Pasar a un problema plano.** Una vez girado q1, el hombro y el codo trabajan en un plano vertical. En ese plano la punta está a:

- distancia horizontal r = sqrt(px² + py²) = 369.96
- altura sobre el hombro h = pz - 300 = 125.01

Ahora es exactamente el RR plano de la lección 5, con l2 = 250 y l3 = 200, y con (r, h) en vez de (x, y).

**q3 con el teorema del coseno:**

cos q3 = (r² + h² - l2² - l3²) / (2 · l2 · l3) = (136873 + 15628 - 62500 - 40000) / 100000 = 0.5

q3 = ±60. Hay dos soluciones (codo arriba y codo abajo). Escogemos **q3 = -60**, codo arriba, porque es la que queremos recuperar.

**q2: ángulo hacia la punta menos la corrección del codo:**

q2 = atan2d(h, r) - atan2d(l3 · sin q3, l2 + l3 · cos q3) = atan2d(125.01, 369.96) - atan2d(200 · (-0.866), 250 + 200 · 0.5) = 18.67 - (-26.33) = **45**

Volvemos a q = \[30 45 -60\]. En MATLAB:

```matlab
function q_deseada = cinematicaInversa(locDeseada)
l1 = 300; l2 = 250; l3 = 200;
px = locDeseada(1,4); py = locDeseada(2,4); pz = locDeseada(3,4);
q1 = atan2d(py, px);
r  = sqrt(px^2 + py^2);
h  = pz - l1;
c3 = (r^2 + h^2 - l2^2 - l3^2) / (2*l2*l3);
c3 = max(min(c3, 1), -1);          % por si el redondeo da 1.0000001
s3 = -sqrt(1 - c3^2);              % '-' codo arriba, '+' codo abajo
q3 = atan2d(s3, c3);
q2 = atan2d(h, r) - atan2d(l3*s3, l2 + l3*c3);
q_deseada = [q1 q2 q3 0 0 0];
end
```

La línea `max(min(...))` evita un error típico: si el punto está justo al límite del alcance, el redondeo puede dar un coseno de 1.0000001 y `sqrt` de un número negativo da un número complejo.

**Apartado 4.** Escribe la jacobiana y explica qué significa cada columna.

#### Solución, paso 4: la jacobiana

Se usa el mismo código de la lección 6. Las tres articulaciones son de giro, así que cada columna es \[z × (punta − p); z\], donde z y p son el eje y el origen de la articulación.

```matlab
function J = jacobiana(articulaciones)
T = cinematicaDirecta(articulaciones);
pe = T{3}(1:3,4);                  % la punta
J = zeros(6,3);
z = [0;0;1]; p = [0;0;0];          % eje y origen de la articulación 1 (la base)
for i = 1:3
    J(:,i) = [cross(z, pe - p); z];
    z = T{i}(1:3,3);               % eje de la articulación siguiente
    p = T{i}(1:3,4);
end
end
```

Con q = \[30 45 -60\]:

```
 -184.98   -108.26    44.83
  320.40    -62.51    25.88
       0    369.96   193.19
       0      0.5      0.5
       0   -0.866   -0.866
       1        0        0
```

Cómo leerla:

- **Columna 1 (base):** el eje es vertical (0, 0, 1), por eso las filas 4 a 6 son (0, 0, 1). Al girar la base, la punta se mueve en horizontal, perpendicular a donde apunta el brazo: (-184.98, 320.40, 0). Fíjate en que es (px, py) girado 90°. La fila 3 vale 0 porque girar la base no cambia la altura.
- **Columna 2 (hombro):** el eje es horizontal, (0.5, -0.866, 0), que es perpendicular al brazo visto desde arriba. Al girar el hombro la punta sube mucho (369.96, la distancia horizontal entera) y se acerca un poco a la base.
- **Columna 3 (codo):** el mismo eje que el hombro, porque son paralelos. Mueve menos la punta porque el codo está más cerca de ella.

### Ejercicio B: robot de 6 ejes tipo ABB IRB 140 (desacoplo cinemático)

**Enunciado.** Un robot industrial de 6 ejes con la tabla DH siguiente (es la del ejemplo de clase del IRB 140):

| Eslabón | θ | d | a | α |
| --- | --- | --- | --- | --- |
| 0→1 | q1 | 352 | 70 | -90 |
| 1→2 | q2 - 90 | 0 | 360 | 0 |
| 2→3 | q3 | 0 | 0 | -90 |
| 3→4 | q4 | 380 | 0 | 90 |
| 4→5 | q5 | 0 | 0 | -90 |
| 5→6 | q6 | 65 | 0 | 0 |

**Apartado 1.** Calcula la posición y la orientación del TCP en Home y con q = \[20 10 30 40 50 60\].

#### Solución, paso 1: la directa y el truco del "-90"

Con 6 filas es más cómodo meter la tabla en una matriz y hacer un bucle:

```matlab
DH = [ 0   352  70 -90;
      -90   0  360   0;
       0    0    0 -90;
       0  380    0  90;
       0    0    0 -90;
       0   65    0   0];
T = cell(1,6);
Tacum = eye(4);
for i = 1:6
    theta = articulaciones(i) + DH(i,1);     % q + offset
    A = rotaZ(theta) * trans(0,0,DH(i,2)) * trans(DH(i,3),0,0) * rotaX(DH(i,4));
    Tacum = Tacum * A;
    T{i} = Tacum;
end
```

**El "q2 - 90".** En DH, con θ = 0 el brazo apuntaría en la dirección de x1, que es horizontal. Pero en el robot real, con q2 = 0 el brazo está vertical. Para que tu q2 sea la misma que la del robot, restas 90° dentro de la fórmula. Eso es un "offset", y en el código se pone en la primera columna de la tabla DH. Si en robEval tu robot sale tumbado cuando el suyo está de pie, te falta un offset.

**Comprobación en Home (q = 0):** TCP en (515, 0, 712) y Euler (0, -90, 0).

- x = 70 (desplazamiento de la base) + 380 (antebrazo) + 65 (herramienta) = 515. El antebrazo y la herramienta apuntan hacia delante.
- z = 352 (base) + 360 (brazo, vertical) = 712.
- Euler (0, -90, 0): la herramienta apunta hacia +X, es decir, girada -90° en Y respecto a la base.

**Con q = \[20 10 30 40 50 60\]:** TCP en (394.15, 177.52, 406.20) y Euler (-170.37, 28.95, -63.84). Esta ya no se comprueba a mano: compárala con los paneles de robEval.

**Apartado 2.** Calcula el punto de muñeca.

#### Solución, paso 2: el punto de muñeca

En un robot de 6 ejes, los ejes 4, 5 y 6 se cruzan en un mismo punto: la muñeca. La herramienta sale de la muñeca 65 mm a lo largo de su propio eje z (z6, la tercera columna de la matriz del TCP). Así que retrocedes 65 mm por ese eje:

pm = p − 65 · z6

```matlab
puntoMuneca = [T{6}(1:3,4) - 65 * T{6}(1:3,3); 1];
```

Con q = \[20 10 30 40 50 60\]: z6 = (-0.060, 0.502, -0.863), así que pm = (394.15, 177.52, 406.20) − 65 · z6 = **(398.06, 144.88, 462.27)**. En Home: pm = (515 − 65, 0, 712) = (450, 0, 712).

¿Por qué importa? Porque la posición de la muñeca **solo depende de q1, q2 y q3**. Las articulaciones 4, 5 y 6 giran alrededor de ella pero no la mueven. Ese es el truco de la inversa.

**Apartado 3.** Resuelve la inversa por desacoplo y comprueba que recuperas la q.

#### Solución, paso 3: la inversa por desacoplo

La idea es partir un problema de 6 incógnitas en dos de 3:

1. Con la **posición** de la muñeca saco q1, q2 y q3 (es un brazo RRR como el del ejercicio A).
2. Con la **orientación** saco q4, q5 y q6.

**Parte 1: q1, q2 y q3 con el punto de muñeca**

Partimos de pm = (398.06, 144.88, 462.27).

- **q1**, visto desde arriba: q1 = atan2d(144.88, 398.06) = **20**.
- **Paso al plano vertical.** El hombro no está en el eje de la base: está 70 mm hacia delante y a 352 de altura. Así que:
  - r = sqrt(398.06² + 144.88²) − 70 = 423.61 − 70 = 353.61
  - h = 462.27 − 352 = 110.27
  - distancia hombro-muñeca s = sqrt(r² + h²) = 370.40
- **El triángulo hombro-codo-muñeca** tiene lados 360 (brazo), 380 (antebrazo) y s = 370.40. Con el teorema del coseno sacamos sus ángulos:
  - α = atan2d(h, r) = 17.32° (inclinación de la línea hombro-muñeca)
  - β = acosd((360² + s² − 380²) / (2 · 360 · s)) = 62.68° (ángulo en el hombro)
  - γ = acosd((360² + 380² − s²) / (2 · 360 · 380)) = 60.00° (ángulo en el codo)
- **q2** = 90 − β − α = 90 − 62.68 − 17.32 = **10**. El 90 aparece porque q2 se mide desde la vertical (el offset del paso 1), y α + β es el ángulo del brazo desde la horizontal.
- **q3** = 90 − γ = **30**. Con q3 = 0 el antebrazo forma 90° con el brazo (en Home el brazo es vertical y el antebrazo horizontal), así que q3 es lo que se aparta de esos 90°.

**Parte 2: q4, q5 y q6 con la orientación**

Ya sabemos q1, q2 y q3, así que podemos calcular T03 = A01 · A12 · A23 con la directa. La orientación total es R = R03 · R36, así que despejamos:

R36 = R03ᵀ · R

(la inversa de una matriz de rotación es su traspuesta, `'` en MATLAB).

R36 es la rotación que tienen que hacer los ejes 4, 5 y 6. Multiplicando sus tres matrices DH sale que:

- R36(3,3) = cos q5
- R36(1,3) = −cos q4 · sin q5 y R36(2,3) = −sin q4 · sin q5
- R36(3,1) = sin q5 · cos q6 y R36(3,2) = −sin q5 · sin q6

Con nuestros números, R36(3,3) = 0.6428, R36(1,3) = −0.5868, R36(2,3) = −0.4924, R36(3,1) = 0.3830 y R36(3,2) = −0.6634, así que:

- q5 = acosd(0.6428) = **50**
- q4 = atan2d(−R36(2,3), −R36(1,3)) = atan2d(0.4924, 0.5868) = **40**
- q6 = atan2d(−R36(3,2), R36(3,1)) = atan2d(0.6634, 0.3830) = **60**

Recuperamos q = \[20 10 30 40 50 60\].

```matlab
function q_deseada = cinematicaInversa(locDeseada)
d1 = 352; a1 = 70; a2 = 360; d4 = 380; d6 = 65;
R = locDeseada(1:3,1:3);
p = locDeseada(1:3,4);
pm = p - d6 * R(:,3);                          % punto de muñeca
q1 = atan2d(pm(2), pm(1));
r  = sqrt(pm(1)^2 + pm(2)^2) - a1;
h  = pm(3) - d1;
s  = sqrt(r^2 + h^2);
alfa  = atan2d(h, r);
beta  = acosd((a2^2 + s^2 - d4^2) / (2*a2*s));
gamma = acosd((a2^2 + d4^2 - s^2) / (2*a2*d4));
q2 = 90 - beta - alfa;
q3 = 90 - gamma;
A01 = rotaZ(q1)      * trans(0,0,d1) * trans(a1,0,0) * rotaX(-90);
A12 = rotaZ(q2 - 90) * trans(a2,0,0);
A23 = rotaZ(q3)      * rotaX(-90);
T03 = A01 * A12 * A23;
R36 = T03(1:3,1:3)' * R;
q5 = acosd(R36(3,3));
q4 = atan2d(-R36(2,3), -R36(1,3));
q6 = atan2d(-R36(3,2),  R36(3,1));
q_deseada = [q1 q2 q3 q4 q5 q6];
end
```

**Cuidado en el examen:** las fórmulas de R36 dependen de los α de las filas 4 a 6. Si tu robot tiene otros, multiplica tú `A34 * A45 * A56` con q4, q5 y q6 a mano (o mira qué posiciones de R36 valen 0 o cos q5 con números) y busca qué casillas te dan cada ángulo. Si q5 sale 0, la muñeca está en una singularidad: q4 y q6 hacen lo mismo y cualquier reparto vale.

## Lección 11: RAPID con la hoja del examen

En la parte 2 te dan una hoja con la sintaxis de los comandos. Esta lección es para usarla bien. Primero, qué te da la hoja y qué tienes que llevar tú. Después, un método para traducir el enunciado línea a línea. Al final, tres ejercicios con el mismo formato que el examen y la solución debajo de cada uno.

### Lo que te da la hoja (no hace falta memorizarlo)

Esto es, resumido, lo que viene en la hoja del ejemplo de examen:

```
CONST robtarget P1:=[[x,y,z],[q1,q2,q3,q4],confdata,extjoint];

MoveJ P1, speeddata, zonedata, tooldata;
MoveL P1, speeddata, zonedata, tooldata;
MoveC P1, P2, speeddata, zonedata, tooldata;
   (en vez de P1 se puede poner Offs(P1,x,y,z))

IF <condición> GOTO L1;
GOTO L1;
L1:

Entrada digital X -> diX
SetDO DO3, 1;     ! pone la salida 3 a 1
WaitTime 0.5;     ! espera medio segundo
```

También te dice la estructura: primero los robtargets y luego el código entre `PROC main()` y `ENDPROC`.

**Ojo con dos erratas de la hoja.** Pone “SetDO3, 1” y “WitTime”. Escríbelo bien: `SetDO DO3, 1;` y `WaitTime 0.5;`, cada uno con su `;` al final.

### Lo que tienes que llevar sabido

**1. Pasar el giro a cuaternión.** La hoja solo dice “\[q1,q2,q3,q4\]”. Llévate estos seis aprendidos (los cinco primeros son los del dibujo de la lección 7):

| Lo que dice el enunciado | Hacia dónde apunta la herramienta | Cuaternión |
| --- | --- | --- |
| sin rotación | arriba (+Z) | \[1,0,0,0\] |
| 180° en X | abajo (−Z) | \[0,1,0,0\] |
| 90° en Y | hacia +X | \[0.7071,0,0.7071,0\] |
| −90° en Y | hacia −X | \[0.7071,0,−0.7071,0\] |
| −90° en X | hacia +Y | \[0.7071,−0.7071,0,0\] |
| 90° en X | hacia −Y | \[0.7071,0.7071,0,0\] |

Si te sale otro giro: q = \[cos(a/2), ux·sin(a/2), uy·sin(a/2), uz·sin(a/2)\], donde a es el ángulo y u el eje. Por ejemplo, −90° en X: a/2 = −45 y u = (1,0,0), así que q = \[0.7071, −0.7071, 0, 0\].

**2. El signo de los Offs.** La aproximación está siempre en el lado contrario al que apunta la herramienta:

| La herramienta apunta a | Aproximación de 100 mm |
| --- | --- |
| −Z (abajo) | `Offs(P, 0, 0, 100)` |
| +X | `Offs(P, -100, 0, 0)` |
| −X | `Offs(P, 100, 0, 0)` |
| +Y | `Offs(P, 0, -100, 0)` |
| −Y | `Offs(P, 0, 100, 0)` |

**3. Los dos datos fijos del robtarget.** Si el enunciado no dice otra cosa, confdata es `[0,0,0,0]` y extjoint es `[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]`.

**4. Bucles y esperas solo con IF y GOTO.** La hoja no trae WHILE, FOR ni WaitDI, así que usa estos tres patrones:

```
! Repetir siempre
inicio:
  ...
  GOTO inicio;

! Esperar a que la entrada 2 valga 1
espera:
  IF di2 = 0 GOTO espera;

! Elegir un camino según la entrada 1
  IF di1 = 1 GOTO grande;
  ...                  ! lo que se hace si di1 = 0
  GOTO fin;
grande:
  ...                  ! lo que se hace si di1 = 1
fin:
```

### El método: del enunciado al código en 5 pasos

1. **Robtargets.** Copia los puntos que da el enunciado, con el cuaternión de su orientación. Declara solo los que te pida (en el ejemplo eran tres). Todo lo demás se saca con Offs.
2. **Una viñeta = una línea.** Cada frase del enunciado se convierte en una orden:
   - “punto a punto” → `MoveJ`
   - “lineal” o “en línea recta” → `MoveL`
   - “parando en…” o “con precisión fine” → zona `fine`
   - “acercarse a d mm en la dirección en que apunta” → `Offs` con d en el lado contrario
   - “activar la salida n” → `SetDO DOn, 1;`
   - “esperar t segundos” → `WaitTime t;`
   - “si la entrada n está activa” → `IF din = 1 GOTO …;`
3. **Velocidad y zona.** Copia las que diga el enunciado. Si no dice nada, usa v1000 y z50 lejos de la pieza, y v10–v50 con fine en la pieza.
4. **Herramienta.** El último dato de cada Move es la tooldata que nombre el enunciado (Hta1, Hta2…). Si cambia de herramienta, cambia ese nombre.
5. **Repaso de 1 minuto.** Comprueba que cada línea acaba en `;`, que hay `ENDPROC`, que cada robtarget tiene los seis 9E+09 y que el signo de cada Offs es el correcto.

### Ejercicio RAPID H: taladrar dos agujeros

**Enunciado.** Un robot con un taladro (tooldata `Taladro`) debe hacer dos agujeros en una mesa. El taladro apunta hacia abajo (rotación de 180° en X) y la configuración es \[0 0 0 0\].

1. El primer agujero está en (400, 0, 50).
   - Acercarse a 50 mm en la dirección en que apunta, punto a punto, a v500 y z20.
   - Encender el taladro (salida 2).
   - Bajar al agujero en línea recta, a v20, parando en el punto.
   - Esperar 2 segundos.
   - Subir 50 mm en línea recta, a v20 y z10.
2. El segundo agujero está 200 mm más allá en +Y. Se hace igual, pero sin volver a encender el taladro.
3. Apagar el taladro e ir a reposo (300, 0, 400), con el taladro hacia abajo, punto a punto, a v1000 y z50.

Solo se pueden declarar dos posiciones: el primer agujero y reposo.

#### Solución

**Robtargets.** Hacia abajo es 180° en X, así que el cuaternión es \[0,1,0,0\] en los dos puntos.

**El segundo agujero.** No se puede declarar, así que se saca con Offs a partir de P1: está 200 mm en +Y, o sea `Offs(P1,0,200,0)`. Su aproximación suma además 50 en Z: `Offs(P1,0,200,50)`.

**Las aproximaciones.** El taladro apunta hacia abajo, así que se llega desde arriba: +50 en Z.

```
CONST robtarget P1:=[[400,0,50],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
CONST robtarget Reposo:=[[300,0,400],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

PROC main()
  ! Agujero 1
  MoveJ Offs(P1,0,0,50), v500, z20, Taladro;      ! 50 mm encima
  SetDO DO2, 1;                                   ! encender taladro
  MoveL P1, v20, fine, Taladro;                   ! bajar y parar
  WaitTime 2;
  MoveL Offs(P1,0,0,50), v20, z10, Taladro;       ! subir
  ! Agujero 2: 200 mm en +Y
  MoveJ Offs(P1,0,200,50), v500, z20, Taladro;
  MoveL Offs(P1,0,200,0), v20, fine, Taladro;
  WaitTime 2;
  MoveL Offs(P1,0,200,50), v20, z10, Taladro;
  ! Terminar
  SetDO DO2, 0;                                   ! apagar taladro
  MoveJ Reposo, v1000, z50, Taladro;
ENDPROC
```

**Fíjate en esto.** Offs admite mover en dos ejes a la vez: `Offs(P1,0,200,50)` es “200 hacia +Y y 50 hacia arriba”. Es la forma de llegar a puntos que no te dejan declarar.

### Ejercicio RAPID I: clasificar piezas con un sensor

**Enunciado.** Un robot con una pinza (tooldata `pinza`) clasifica piezas. La pinza apunta siempre hacia abajo (180° en X). La salida 1 cierra la pinza (1) o la abre (0).

1. Ir a reposo (400, 0, 400) punto a punto, a v1000 y z50.
2. Esperar a que la entrada 2 indique que hay pieza (di2 = 1).
3. Coger la pieza en (500, 0, 100):
   - Aproximación de 100 mm en la dirección en que apunta, punto a punto, a v500 y z50.
   - Bajar en línea recta a v50, parando en el punto.
   - Cerrar la pinza y esperar 0,5 s.
   - Subir 100 mm en línea recta a v50 y z50.
4. Si la entrada 1 está activa (pieza grande), dejarla en (300, 300, 100). Si no, dejarla en (300, −300, 100). Se deja con la misma aproximación y salida que al coger, abriendo la pinza y esperando 0,5 s.
5. Volver al paso 1 y repetir indefinidamente.

#### Solución

**Robtargets.** Hay cuatro puntos: reposo, coger, dejar grande y dejar pequeña. Todos con \[0,1,0,0\], porque la pinza apunta hacia abajo.

**Las tres estructuras de control:**

- **Esperar (paso 2):** la etiqueta `espera:` y la línea `IF di2 = 0 GOTO espera;`. Mientras no haya pieza, el programa vuelve a la misma línea.
- **Elegir (paso 4):** `IF di1 = 1 GOTO grande;`. Si la pieza es grande, salta. Si no, sigue a la línea de abajo, que deja la pieza pequeña.
- **Repetir (paso 5):** `GOTO inicio;` al final de cada camino.

```
CONST robtarget Reposo:=[[400,0,400],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
CONST robtarget Pcoger:=[[500,0,100],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
CONST robtarget Pgrande:=[[300,300,100],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
CONST robtarget Ppeque:=[[300,-300,100],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

PROC main()
inicio:
  MoveJ Reposo, v1000, z50, pinza;
espera:
  IF di2 = 0 GOTO espera;                       ! esperar pieza
  ! Coger
  MoveJ Offs(Pcoger,0,0,100), v500, z50, pinza;
  MoveL Pcoger, v50, fine, pinza;
  SetDO DO1, 1;                                 ! cerrar pinza
  WaitTime 0.5;
  MoveL Offs(Pcoger,0,0,100), v50, z50, pinza;
  ! Decidir
  IF di1 = 1 GOTO grande;
  ! Pieza pequeña
  MoveJ Offs(Ppeque,0,0,100), v500, z50, pinza;
  MoveL Ppeque, v50, fine, pinza;
  SetDO DO1, 0;                                 ! abrir pinza
  WaitTime 0.5;
  MoveL Offs(Ppeque,0,0,100), v50, z50, pinza;
  GOTO inicio;
grande:
  MoveJ Offs(Pgrande,0,0,100), v500, z50, pinza;
  MoveL Pgrande, v50, fine, pinza;
  SetDO DO1, 0;
  WaitTime 0.5;
  MoveL Offs(Pgrande,0,0,100), v50, z50, pinza;
  GOTO inicio;
ENDPROC 
```

**Error típico.** Si olvidas el `GOTO inicio;` del camino de la pieza pequeña, el programa sigue hacia abajo y deja también la pieza en el sitio de las grandes. Cada camino del IF tiene que terminar con su propio salto.

### Ejercicio RAPID J: escribir una T en una pared lateral

**Enunciado.** Un robot con un rotulador (tooldata `Rotulador`) escribe una “T” en una pared vertical que está en Y = 400. El rotulador apunta hacia la pared, en dirección +Y (rotación de −90° en X).

- La esquina superior izquierda de la T es (200, 400, 400). La barra de arriba mide 200 mm hacia +X y el palo baja 200 mm desde el centro de la barra.
- Acercarse a 100 mm de la pared en la dirección en que apunta, punto a punto, a v500 y z50.
- Apoyar el rotulador en línea recta a v10, parando en el punto.
- Escribir a v10, parando en cada extremo. Para pasar de la barra al palo, separarse 50 mm de la pared, moverse a v100 y volver a apoyar.
- Al terminar, separarse 100 mm en línea recta (v10, z50) e ir a reposo (300, 0, 500), con el rotulador hacia abajo, punto a punto, a v1000 y z50.

Solo se pueden declarar dos posiciones.

#### Solución

**Cuaternión.** −90° en X: a/2 = −45° y el eje es X, así que q = \[cos(−45), sin(−45), 0, 0\] = **\[0.7071,−0.7071,0,0\]**. Es el de “hacia +Y” de la tabla de arriba.

**Separarse de la pared.** El rotulador apunta a +Y, así que separarse es ir hacia −Y. Separarse 100 mm es `-100` en Y y separarse 50 mm es `-50` en Y.

**Los puntos de la T, todos desde Ptexto = (200, 400, 400):**

- Barra: de `Ptexto` a `Offs(Ptexto,200,0,0)`, que es 200 hacia +X.
- Centro de la barra: `Offs(Ptexto,100,0,0)`.
- Final del palo: `Offs(Ptexto,100,0,-200)`, que es 200 hacia abajo.

```
CONST robtarget Ptexto:=[[200,400,400],[0.7071,-0.7071,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
CONST robtarget Reposo:=[[300,0,500],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

PROC main()
  MoveJ Offs(Ptexto,0,-100,0), v500, z50, Rotulador;     ! 100 mm antes de la pared
  MoveL Ptexto, v10, fine, Rotulador;                    ! apoyar
  MoveL Offs(Ptexto,200,0,0), v10, fine, Rotulador;      ! barra de la T
  MoveL Offs(Ptexto,200,-50,0), v10, fine, Rotulador;    ! levantar 50
  MoveL Offs(Ptexto,100,-50,0), v100, z10, Rotulador;    ! encima del centro
  MoveL Offs(Ptexto,100,0,0), v10, fine, Rotulador;      ! apoyar en el centro
  MoveL Offs(Ptexto,100,0,-200), v10, fine, Rotulador;   ! palo de la T
  MoveL Offs(Ptexto,100,-100,-200), v10, z50, Rotulador; ! separarse 100
  MoveJ Reposo, v1000, z50, Rotulador;
ENDPROC
```

**Cómo comprobar los signos.** Mira solo el segundo número de cada Offs. Si es 0, estás tocando la pared. Si es negativo, estás separado, porque −Y es hacia atrás, en sentido contrario a donde apunta el rotulador. Nunca debe ser positivo: eso sería atravesar la pared.

### Ejercicio RAPID 1: la letra L (el ejemplo de examen) ⭐

**Enunciado.** Un robot con cambiador de herramientas debe coger una herramienta de escritura, escribir una "L" (200 mm de alto y 150 mm de ancho) en una pared y volver a reposo.

1. Coger la herramienta en (300, -100, 100), con la herramienta hacia abajo (180° en X), confdata \[0,0,0,0\] y herramienta Hta1.
   - Aproximación a 100 mm en la dirección en que apunta la herramienta, con MoveJ, v200, z50.
   - Ir al punto de cogida con MoveL, v10, z0.
   - Activar la salida 1 y esperar 0,5 s.
   - Alejarse 100 mm en línea recta con MoveL, v10, z50.
2. Escribir la letra en la pared vertical empezando en (300, -200, 300), con la herramienta apuntando a +X (90° en Y) y herramienta Hta2.
   - Acercarse a 100 mm de la pared en la dirección en que apunta, v10, z50.
   - Ir al primer punto de la letra con MoveL, v10, z0.
   - Escribir la letra a v10 parando en la esquina.
   - Alejarse 100 mm de la pared en línea recta, v10, z50.
   - Ir a reposo con MoveJ, v2000, z60. Reposo: \[500,500,500\], orientación \[1,0,0,0\], configuración \[0,0,0,0\].

Solo se pueden definir tres robtargets. Las aproximaciones se hacen con Offs. La L baja 200 mm desde el punto inicial y luego va 150 mm hacia +Y.

#### Solución explicada

**Paso 1: los tres robtargets.** Un robtarget tiene cuatro partes: \[posición\], \[orientación en cuaternión\], \[configuración\], \[ejes externos\]. Los ejes externos, si no hay, son siempre `9E+09` seis veces.

- **Pcoger**: posición \[300,-100,100\]. Herramienta hacia abajo = 180° en X. El cuaternión es \[cos(180/2), 1·sin(180/2), 0, 0\] = **\[0,1,0,0\]**. Girar 180° en Y da \[0,0,1,0\] y también deja la herramienta hacia abajo. Pon el eje que diga tu enunciado (aquí X).
- **Pletra**: posición \[300,-200,300\]. Apuntando a +X = 90° en Y. El cuaternión es \[cos 45, 0, sin 45, 0\] = **\[0.7071,0,0.7071,0\]**.
- **Reposo**: lo da el enunciado tal cual.

**Paso 2: la dirección de las aproximaciones.** La pregunta clave es: ¿hacia dónde apunta la herramienta? La aproximación está **detrás** de la punta, en sentido contrario.

- Para coger, la herramienta apunta hacia abajo (−Z). Te acercas desde arriba: `Offs(Pcoger, 0, 0, 100)`.
- Para escribir, apunta hacia la pared (+X). Te acercas desde antes de la pared: `Offs(Pletra, -100, 0, 0)`.

Offs suma en los ejes de la base (X, Y, Z del mundo), no en los de la herramienta.

**Paso 3: la letra.** Desde Pletra, bajar 200 es `Offs(Pletra,0,0,-200)` y luego 150 hacia +Y es `Offs(Pletra,0,150,-200)`. "Parando en la esquina" significa zona `fine`: el robot llega exactamente al punto antes de seguir. Con z50 redondearía la esquina.

![Ejercicio RAPID 1: la L en la pared](img/curso-20.png)

Los dos trazos de la L son dos MoveL con fine; los números entre paréntesis son las coordenadas (Y, Z) de cada punto.

```
MODULE Examen
  CONST robtarget Pcoger :=[[300,-100,100],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Pletra :=[[300,-200,300],[0.7071,0,0.7071,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Reposo :=[[500,500,500],[1,0,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

  PROC main()
    ! 1. Coger la herramienta
    MoveJ Offs(Pcoger,0,0,100), v200, z50, Hta1;     ! aproximacion: 100 por encima
    MoveL Pcoger, v10, z0, Hta1;                     ! bajar en linea recta
    SetDO DO1, 1;                                    ! activar salida 1
    WaitTime 0.5;
    MoveL Offs(Pcoger,0,0,100), v10, z50, Hta1;      ! subir en linea recta

    ! 2. Escribir la L
    MoveL Offs(Pletra,-100,0,0), v10, z50, Hta2;     ! 100 antes de la pared
    MoveL Pletra, v10, z0, Hta2;                     ! tocar la pared
    MoveL Offs(Pletra,0,0,-200), v10, fine, Hta2;    ! trazo vertical, para en la esquina
    MoveL Offs(Pletra,0,150,-200), v10, fine, Hta2;  ! trazo horizontal
    MoveL Offs(Pletra,-100,150,-200), v10, z50, Hta2; ! separarse de la pared
    MoveJ Reposo, v2000, z60, Hta2;
  ENDPROC
ENDMODULE
```

![Demostración del examen de ejemplo: la L, orden por orden](img/curso-21.png)

Sigue los números del dibujo con el código de arriba: en la fase 1 la herramienta apunta hacia abajo, así que todo se acerca desde arriba (Offs en +Z); en la fase 2 apunta a +X, contra la pared, así que se acerca desde −X. La L son los pasos 6 y 7, con fine para parar en la esquina.

**Errores típicos que quitan puntos:** olvidar el `;` al final de cada orden, poner la aproximación en el sentido de la herramienta (+X en la pared sería atravesarla), usar MoveJ donde piden "en línea recta" (eso es MoveL) y olvidar ENDPROC o ENDMODULE.

#### Lo importante de este ejercicio

La solución de arriba ya cumple todo esto.

1. **Lo primero, declarar las tres posiciones.** Al principio del programa, antes de `PROC main()`, van los tres robtarget: punto de cogida de la herramienta, primer punto de la letra y reposo. Ni uno más: todos los demás puntos salen con Offs.
2. **Copia el ejemplo de Reposo y cambia los números.** El enunciado ya trae `CONST robtarget Reposo:=...`. Es CONST porque el dato no cambia. Sus partes: \[x,y,z\] es la posición a la que va el robot; \[q1,q2,q3,q4\] es el cuaternión de orientación; \[0,0,0,0\] es la configuración (el robot puede llegar al mismo punto de hasta 8 formas y esto elige una); los seis 9E+09 son los ejes externos, que se copian y pegan tal cual.
3. **Tienes que saberte los cuaterniones de las rotaciones elementales.** El enunciado solo dice "180° en X" o "90° en Y"; el cuaternión lo pones tú. Hay un ejercicio justo debajo.
4. **Las cuatro partes de un Move:** primero el destino, segundo la velocidad (speeddata: v10, v200…), tercero la zona (zonedata: z50, fine…) y cuarto la herramienta (Hta1, Hta2). Velocidad y zona te las da el enunciado para cada movimiento.
5. **MoveJ o MoveL.** MoveJ es más rápido y siempre llega si el punto de salida y el de llegada están dentro del espacio de trabajo, pero la punta hace una curva que no controlas. MoveL va en línea recta, pero a veces no puede: un eje llegaría a su tope, el robot chocaría consigo mismo o pasaría por una singularidad. Regla práctica: acercamientos largos y vuelta a reposo con MoveJ rápido; lo que pasa cerca de la pieza (bajar a coger, subir, escribir la L, separarse de la pared) con MoveL lento.
6. **Offs.** `Offs(P1,0,0,100)` no va a P1: va a 100 mm por encima de P1, en el eje Z de la base. También admite desplazamientos en X e Y, por eso para la L basta un punto (el primero) y los otros dos son Offs de él.
7. **La herramienta, en vertical para cogerla.** Tiene que apuntar hacia abajo. Se puede hacer de dos formas: 180° en X (\[0,1,0,0\]) y 180° en Y (\[0,0,1,0\]) dejan los dos la herramienta hacia abajo. Usa lo que diga el enunciado.

**Ejercicio.** Escribe el cuaternión \[q1,q2,q3,q4\] de: (a) 180° en X, (b) 180° en Y, (c) 90° en Y, (d) 90° en X, (e) 90° en Z, (f) sin giro.

#### Solución

Regla: un giro de ángulo θ alrededor de un eje es q = \[cos(θ/2), sin(θ/2)·eje\]. El primer número es el coseno de la mitad del ángulo; los otros tres son el seno de la mitad, puesto en la casilla del eje (X, Y o Z).

| Giro | Mitad del ángulo | Cuaternión | Para qué sirve en el examen |
| --- | --- | --- | --- |
| (a) 180° en X | 90°: cos = 0, sin = 1 | \[0, 1, 0, 0\] | Herramienta hacia abajo (este enunciado) |
| (b) 180° en Y | 90°: cos = 0, sin = 1 | \[0, 0, 1, 0\] | Herramienta hacia abajo (otra forma) |
| (c) 90° en Y | 45°: cos = sin = 0.7071 | \[0.7071, 0, 0.7071, 0\] | Herramienta apuntando a +X, contra la pared |
| (d) 90° en X | 45°: cos = sin = 0.7071 | \[0.7071, 0.7071, 0, 0\] | Herramienta apuntando a −Y |
| (e) 90° en Z | 45°: cos = sin = 0.7071 | \[0.7071, 0, 0, 0.7071\] | Gira la herramienta sobre sí misma si ya apunta en Z |
| (f) sin giro | 0°: cos = 1, sin = 0 | \[1, 0, 0, 0\] | La orientación de Reposo |

Comprobación: los cuatro números al cuadrado suman siempre 1 (por ejemplo 0.7071² + 0.7071² = 0.5 + 0.5 = 1). Si no te da 1, te has equivocado.

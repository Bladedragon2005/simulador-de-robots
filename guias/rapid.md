# RAPID para el examen: 7 ejercicios resueltos

Todos los ejercicios del examen son el mismo programa con otros números: declarar puntos, acercarse, actuar y alejarse. Lee la sección 1 y luego los ejercicios en orden; cada uno añade una sola cosa nueva.

## 1. Lo que se repite en todos los ejercicios

Apréndete esta plantilla de memoria. En el examen solo cambian los puntos y los números de `Offs`.

```
MODULE Examen
  CONST robtarget P1 := [[x,y,z],[q1,q2,q3,q4],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

  PROC main()
    MoveJ Offs(P1, ...), v200, z50, Hta1;   ! me acerco
    MoveL P1, v10, z0, Hta1;                ! llego
    SetDO DO1, 1;                           ! actúo
    WaitTime 0.5;
    MoveL Offs(P1, ...), v10, z50, Hta1;    ! me alejo
  ENDPROC
ENDMODULE
```

Un robtarget son cuatro cajas: posición, orientación, configuración y ejes externos. Las dos últimas se copian siempre igual.

### Hacia dónde apunta y desde dónde te acercas

*Diagram: Te acercas siempre desde el lado contrario al que apunta la herramienta (las tres orientaciones, vistas de lado)*

Apunta hacia abajo · Offs(P,0,0,100) · P · mesa · 180° en X: \[0,1,0,0\]\
Apunta de frente (+X) · Offs(P,-100,0,0) · P · pared · 90° en Y: \[0.7071,0,0.7071,0\]\
Apunta a 45° (frente y abajo) · Offs(P,-70.7,0,70.7) · P · mesa y pared · 135° en Y: \[0.3827,0,0.9239,0\]

`Offs` suma milímetros en los ejes de la base, no en los de la herramienta. Por eso el signo depende de hacia dónde apunta:

| Apunta hacia | Giro | Cuaternión | Aproximación a 100 mm |
| --- | --- | --- | --- |
| Abajo | 180° en X | `[0,1,0,0]` | `Offs(P,0,0,100)` |
| +X (pared de enfrente) | 90° en Y | `[0.7071,0,0.7071,0]` | `Offs(P,-100,0,0)` |
| +Y (pared izquierda) | -90° en X | `[0.7071,-0.7071,0,0]` | `Offs(P,0,-100,0)` |
| -Y (pared derecha) | 90° en X | `[0.7071,0.7071,0,0]` | `Offs(P,0,100,0)` |
| Arriba (reposo) | ninguno | `[1,0,0,0]` | no se usa |

Si te piden otro ángulo: el primer número es cos(ángulo/2), y sen(ángulo/2) va en la casilla del eje (2ª = X, 3ª = Y, 4ª = Z).

### Del enunciado al código

| El enunciado dice | Tú escribes |
| --- | --- |
| movimiento punto a punto | `MoveJ` |
| movimiento lineal, en línea recta | `MoveL` |
| arco o círculo | `MoveC` puntoIntermedio, puntoFinal |
| velocidad v10 y precisión z50 | `v10, z50` |
| parando en la esquina | `fine` |
| activar / desactivar la salida 1 | `SetDO DO1, 1;` / `SetDO DO1, 0;` |
| esperar 0,5 segundos | `WaitTime 0.5;` |
| esperar a que se active la entrada 1 | `WaitDI DI1, 1;` |
| repetir si se cumple algo | `IF condición GOTO etiqueta;` |

## Ejercicio 1: letra U en la pared de enfrente

Es el examen de ejemplo con otra letra.

**Enunciado.** Un robot con intercambiador coge un rotulador, escribe una U (alto 200 mm, ancho 100 mm) y vuelve a reposo. Define solo tres posiciones.

1. Coger el rotulador en (300,-200,100), herramienta hacia abajo, datos en `Hta1`.
   - Acercarse a 100 mm con MoveJ, v200, z50. Llegar con MoveL, v10, z0.
   - Activar la salida 1 y esperar 0,5 s.
   - Alejarse 100 mm con MoveL, v10, z50.
2. Escribir la U en la pared x = 400, empezando arriba a la izquierda en (400,50,400). La herramienta apunta a +X, datos en `Hta2`.
   - Acercarse a 100 mm con MoveJ, v200, z50. Llegar con MoveL, v10, z0.
   - Escribir a v10 parando en las esquinas.
   - Alejarse 100 mm con MoveL, v10, z50.
3. Ir a reposo, \[500,500,500\] con orientación \[1,0,0,0\], con MoveJ, v2000, z60.

*Diagram: La U son tres trazos seguidos sin levantar (letra U · 3 trazos)*

Pared x = 400, vista desde el robot\
+Z\
+Y\
1\. Pletra (400,50,400)\
2\. Offs(Pletra,0,0,-200)\
3\. Offs(Pletra,0,-100,-200)\
4\. Offs(Pletra,0,-100,0)\
200\
100

**Cómo se piensa.** Todos los `Offs` se cuentan desde `Pletra`, no desde el punto anterior. Mirando desde el robot, +Y queda a la izquierda, así que ir a la derecha es -100 en Y.

**Solución**

```
MODULE LetraU
  CONST robtarget Pcoger := [[300,-200,100],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Pletra := [[400,50,400],[0.7071,0,0.7071,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Reposo := [[500,500,500],[1,0,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

  PROC main()
    ! 1. Coger el rotulador (apunta hacia abajo: me acerco por arriba)
    MoveJ Offs(Pcoger,0,0,100), v200, z50, Hta1;
    MoveL Pcoger, v10, z0, Hta1;
    SetDO DO1, 1;
    WaitTime 0.5;
    MoveL Offs(Pcoger,0,0,100), v10, z50, Hta1;

    ! 2. Escribir la U (apunta a +X: me acerco desde -X)
    MoveJ Offs(Pletra,-100,0,0), v200, z50, Hta2;
    MoveL Pletra, v10, z0, Hta2;
    MoveL Offs(Pletra,0,0,-200), v10, fine, Hta2;       ! baja 200
    MoveL Offs(Pletra,0,-100,-200), v10, fine, Hta2;    ! 100 a la derecha
    MoveL Offs(Pletra,0,-100,0), v10, fine, Hta2;       ! sube 200
    MoveL Offs(Pletra,-100,-100,0), v10, z50, Hta2;     ! me separo de la pared
    MoveJ Reposo, v2000, z60, Hta2;
  ENDPROC
ENDMODULE
```

**Ojo con el ancho en la L del examen.** El enunciado no dibuja los ejes. Vista desde el robot, la L se lee bien si el ancho va hacia -Y: `Offs(Pletra,0,-150,-200)`. Con +150 (como está en el curso) sale en espejo para quien mira desde el robot. Escribas la que escribas, pon un comentario: `! ancho hacia -Y, vista desde el robot`.

## Ejercicio 2: letra F sobre la mesa

**Lo nuevo:** la letra está en horizontal (plano XY) y hay que levantar el rotulador.

**Enunciado.** El robot ya lleva el rotulador, datos en `Hta2`. Escribe una F sobre una mesa a z = 50, con el palo de 200 mm, la barra de arriba de 100 mm y la del medio de 80 mm. Define solo dos posiciones.

1. Empezar en la base del palo, (400,100,50), con la herramienta hacia abajo. Acercarse a 100 mm con MoveJ, v200, z50.
2. Escribir con MoveL a v20, parando en las esquinas.
3. Entre trazos, levantar 50 mm y moverse a v100, z10.
4. Al acabar, alejarse 100 mm con MoveL, v100, z50, e ir a reposo \[500,500,500\] con MoveJ, v2000, z60.

*Diagram: La F son dos trazos con un salto por el aire entre medias (letra F · 2 trazos y un salto)*

Mesa z = 50, vista desde arriba con el robot abajo\
+X\
+Y\
1\. Pletra (400,100,50)\
2\. Offs(Pletra,200,0,0)\
3\. Offs(Pletra,200,-100,0)\
4\. Offs(Pletra,100,0,0)\
5\. Offs(Pletra,100,-80,0)\
por el aire, 50 por encima

**Cómo se piensa.** En la mesa la letra se mueve en X e Y, y la Z solo sirve para levantar. El salto son tres órdenes: subir, moverse por el aire y bajar.

**Solución**

```
MODULE LetraF
  CONST robtarget Pletra := [[400,100,50],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Reposo := [[500,500,500],[1,0,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

  PROC main()
    ! Primer trazo: palo y barra de arriba
    MoveJ Offs(Pletra,0,0,100), v200, z50, Hta2;
    MoveL Pletra, v20, fine, Hta2;
    MoveL Offs(Pletra,200,0,0), v20, fine, Hta2;        ! palo de 200
    MoveL Offs(Pletra,200,-100,0), v20, fine, Hta2;     ! barra de arriba, 100

    ! Levanto 50, voy por el aire y vuelvo a bajar
    MoveL Offs(Pletra,200,-100,50), v100, z10, Hta2;
    MoveL Offs(Pletra,100,0,50), v100, z10, Hta2;
    MoveL Offs(Pletra,100,0,0), v20, fine, Hta2;

    ! Segundo trazo: barra del medio
    MoveL Offs(Pletra,100,-80,0), v20, fine, Hta2;
    MoveL Offs(Pletra,100,-80,100), v100, z50, Hta2;
    MoveJ Reposo, v2000, z60, Hta2;
  ENDPROC
ENDMODULE
```

## Ejercicio 3: letra D en una pared lateral

**Lo nuevo:** la pared está a la izquierda del robot (+Y) y hay una curva, que se hace con `MoveC`.

**Enunciado.** El robot ya lleva el rotulador, datos en `Hta2`. Escribe una D de 200 mm de alto en la pared y = 500. La curva es media circunferencia de radio 100 mm. Define solo dos posiciones.

1. Empezar arriba, en (200,500,500), con la herramienta apuntando a +Y (rotación de -90° en X). Acercarse a 100 mm con MoveJ, v200, z50, y llegar con MoveL, v10, z0.
2. Escribir a v10 parando en la esquina de abajo.
3. Alejarse 100 mm con MoveL, v10, z50, e ir a reposo \[500,0,500\], orientación \[1,0,0,0\], con MoveJ, v2000, z60.

*Diagram: La D es una recta y un MoveC que vuelve al inicio (letra D · recta y arco)*

Pared y = 500, vista desde el robot (mirando hacia +Y)\
+Z\
+X\
1 y 3. Pletra (200,500,500)\
2\. Offs(Pletra,0,0,-200)\
Offs(Pletra,100,0,-100)\
punto intermedio: solo pasa por aquí\
200

**Cómo se piensa.** `MoveC` lleva dos puntos: uno por el que pasa y otro donde acaba. El inicio del arco no se escribe, porque es donde ya está el robot. El centro de la curva está 100 por debajo de `Pletra`, así que el punto más saliente es `Offs(Pletra,100,0,-100)`.

**Solución**

```
MODULE LetraD
  CONST robtarget Pletra := [[200,500,500],[0.7071,-0.7071,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Reposo := [[500,0,500],[1,0,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

  PROC main()
    MoveJ Offs(Pletra,0,-100,0), v200, z50, Hta2;       ! apunta a +Y: me acerco desde -Y
    MoveL Pletra, v10, z0, Hta2;
    MoveL Offs(Pletra,0,0,-200), v10, fine, Hta2;       ! palo: baja 200
    MoveC Offs(Pletra,100,0,-100), Pletra, v10, fine, Hta2;   ! curva: pasa por el medio y acaba arriba
    MoveL Offs(Pletra,0,-100,0), v10, z50, Hta2;
    MoveJ Reposo, v2000, z60, Hta2;
  ENDPROC
ENDMODULE
```

## Ejercicio 4: círculo completo, con botón de inicio

**Lo nuevo:** esperar una entrada digital y contar los `Offs` desde el centro.

**Enunciado.** El robot ya lleva el rotulador, datos en `Hta2`. Cuando se pulse el botón (entrada 1), dibuja un círculo de radio 80 mm en la pared x = 400, con centro en (400,0,400) y la herramienta apuntando a +X. Define solo dos posiciones.

1. Empezar por el punto más alto. Acercarse a 100 mm con MoveJ, v200, z50, y llegar con MoveL, v10, parando.
2. Dibujar el círculo a v10, en sentido antihorario visto desde el robot.
3. Alejarse 100 mm con MoveL, v10, z50, e ir a reposo \[500,500,500\], orientación \[1,0,0,0\], con MoveJ, v2000, z60.

*Diagram: Un círculo completo son dos MoveC de media vuelta (círculo de radio 80 · 2 medias vueltas)*

Pared x = 400, vista desde el robot\
+Z\
+Y\
Pcentro (400,0,400)\
1\. Offs(Pcentro,0,0,80), inicio y final\
2\. Offs(Pcentro,0,-80,0)\
3\. Offs(Pcentro,0,0,-80)\
4\. Offs(Pcentro,0,80,0)

**Cómo se piensa.** Un solo `MoveC` no puede dar la vuelta entera, porque empezaría y acabaría en el mismo punto. Se hacen dos medias vueltas. `Pcentro` es una referencia: el robot nunca va a él.

**Solución**

```
MODULE Circulo
  CONST robtarget Pcentro := [[400,0,400],[0.7071,0,0.7071,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Reposo := [[500,500,500],[1,0,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

  PROC main()
    WaitDI DI1, 1;                                      ! espero el botón
    MoveJ Offs(Pcentro,-100,0,80), v200, z50, Hta2;     ! delante del punto de arriba
    MoveL Offs(Pcentro,0,0,80), v10, fine, Hta2;        ! toco arriba
    MoveC Offs(Pcentro,0,80,0), Offs(Pcentro,0,0,-80), v10, z0, Hta2;    ! media vuelta: izquierda y abajo
    MoveC Offs(Pcentro,0,-80,0), Offs(Pcentro,0,0,80), v10, fine, Hta2;  ! otra media: derecha y arriba
    MoveL Offs(Pcentro,-100,0,80), v10, z50, Hta2;
    MoveJ Reposo, v2000, z60, Hta2;
  ENDPROC
ENDMODULE
```

## Ejercicio 5: coger la pinza, mover una pieza y devolver la pinza

**Lo nuevo:** dos salidas distintas y dos orientaciones en la misma tarea. No hay nada que dibujar: es la plantilla repetida cuatro veces.

**Enunciado.** Un robot con intercambiador coge una pinza, lleva una pieza de la mesa a un estante y devuelve la pinza a su sitio. La salida 1 engancha la herramienta y la salida 2 cierra la pinza, que al principio está abierta. Define solo cuatro posiciones.

1. Coger la pinza en (300,-300,100), hacia abajo, datos en `Hta1`.
2. Coger la pieza en (400,200,30), hacia abajo, datos en `Hta2`.
3. Dejarla en el estante, en (500,-100,400), apuntando a +X.
4. Devolver la pinza e ir a reposo \[500,500,500\], orientación \[1,0,0,0\], con MoveJ, v2000, z60.

En todos los puntos: acercarse a 100 mm con MoveJ, v200, z50; llegar con MoveL, v10, parando; esperar 0,5 s tras cada salida; alejarse 100 mm con MoveL, v10, z50.

*Diagram: El robot hace cuatro paradas y acaba dejando la pinza donde la cogió (recorrido · pinza, pieza, estante, pinza)*

Vista desde arriba\
robot\
+X\
+Y\
1 y 4. Ppinza (300,-300,100)\
desde arriba, DO1 y Hta1\
2\. Ppieza (400,200,30)\
desde arriba, DO2 a 1\
3\. Pestante (500,-100,400)\
de frente (+X), DO2 a 0

**Cómo se piensa.** `Ppinza` se definió con el robot sin pinza, así que siempre se usa con `Hta1`, también al devolverla. `Ppieza` y `Pestante` son puntos de la punta de la pinza, así que llevan `Hta2`.

**Solución**

```
MODULE CambioHerramienta
  CONST robtarget Ppinza := [[300,-300,100],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Ppieza := [[400,200,30],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Pestante := [[500,-100,400],[0.7071,0,0.7071,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Reposo := [[500,500,500],[1,0,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

  PROC main()
    ! 1. Coger la pinza
    MoveJ Offs(Ppinza,0,0,100), v200, z50, Hta1;
    MoveL Ppinza, v10, fine, Hta1;
    SetDO DO1, 1;                                       ! engancho la pinza
    WaitTime 0.5;
    MoveL Offs(Ppinza,0,0,100), v10, z50, Hta1;

    ! 2. Coger la pieza (por arriba)
    MoveJ Offs(Ppieza,0,0,100), v200, z50, Hta2;
    MoveL Ppieza, v10, fine, Hta2;
    SetDO DO2, 1;                                       ! cierro la pinza
    WaitTime 0.5;
    MoveL Offs(Ppieza,0,0,100), v10, z50, Hta2;

    ! 3. Dejarla en el estante (de frente)
    MoveJ Offs(Pestante,-100,0,0), v200, z50, Hta2;
    MoveL Pestante, v10, fine, Hta2;
    SetDO DO2, 0;                                       ! abro la pinza
    WaitTime 0.5;
    MoveL Offs(Pestante,-100,0,0), v10, z50, Hta2;

    ! 4. Devolver la pinza
    MoveJ Offs(Ppinza,0,0,100), v200, z50, Hta1;
    MoveL Ppinza, v10, fine, Hta1;
    SetDO DO1, 0;                                       ! suelto la pinza
    WaitTime 0.5;
    MoveL Offs(Ppinza,0,0,100), v10, z50, Hta1;
    MoveJ Reposo, v2000, z60, Hta1;
  ENDPROC
ENDMODULE
```

## Ejercicio 6: apilar 3 piezas con sensor, contador y GOTO

**Lo nuevo:** repetir la tarea con una variable, una etiqueta y `IF ... GOTO`, que son las órdenes que trae la hoja del examen.

**Enunciado.** El robot ya lleva la pinza, datos en `Hta2`. Cada vez que el sensor (entrada 1) detecta una pieza en la cinta, la coge y la apila. Repite hasta apilar 3 piezas de 50 mm de alto y va a reposo. La salida 2 cierra la pinza. Define solo tres posiciones.

1. Coger en la cinta, en (450,250,100), hacia abajo.
2. Dejar la primera pieza en (450,-250,50), hacia abajo, y cada pieza siguiente encima.
3. En ambos puntos: acercarse a 100 mm con MoveJ, v500, z50; llegar con MoveL, v50, parando; esperar 0,5 s tras la pinza; alejarse 100 mm con MoveL, v50, z50.
4. Reposo \[500,0,500\], hacia abajo, con MoveJ, v2000, z60.

*Diagram: Cada pieza se deja 50 mm más arriba que la anterior (la pila en las tres vueltas)*

n = 0\
n = 1\
n = 2\
Offs(Ppila,0,0,0)\
Offs(Ppila,0,0,50)\
Offs(Ppila,0,0,100)

**Cómo se piensa.** `n` cuenta las piezas ya apiladas, así que la siguiente va a una altura `n*50`. La aproximación es esa altura más 100. Al final de cada vuelta se suma 1, y si aún no hay 3 se salta a la etiqueta `otra:`.

**Solución**

```
MODULE Apilar
  CONST robtarget Pcinta := [[450,250,100],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Ppila := [[450,-250,50],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Reposo := [[500,0,500],[0,1,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  VAR num n := 0;                                       ! piezas ya apiladas

  PROC main()
    n := 0;
    otra:
    WaitDI DI1, 1;                                      ! espero a que haya pieza

    ! Coger de la cinta
    MoveJ Offs(Pcinta,0,0,100), v500, z50, Hta2;
    MoveL Pcinta, v50, fine, Hta2;
    SetDO DO2, 1;
    WaitTime 0.5;
    MoveL Offs(Pcinta,0,0,100), v50, z50, Hta2;

    ! Dejar en la pila, cada vez 50 más arriba
    MoveJ Offs(Ppila,0,0,n*50+100), v500, z50, Hta2;
    MoveL Offs(Ppila,0,0,n*50), v50, fine, Hta2;
    SetDO DO2, 0;
    WaitTime 0.5;
    MoveL Offs(Ppila,0,0,n*50+100), v50, z50, Hta2;

    n := n + 1;
    IF n < 3 GOTO otra;                                 ! si faltan piezas, repito
    MoveJ Reposo, v2000, z60, Hta2;
  ENDPROC
ENDMODULE
```

**Para no fallar:** la etiqueta lleva dos puntos (`otra:`) y el `GOTO` no. Se asigna con `:=` y se compara con `=` o `<`. Si te piden repetir siempre, quita el contador y termina con `GOTO otra;`.

## Ejercicio 7: soldar un cordón con la antorcha a 45°

**Lo nuevo:** un ángulo que no es 90 ni 180, y una salida que está encendida mientras el robot se mueve. Es el más difícil; déjalo para el final.

**Enunciado.** El robot ya lleva la antorcha, datos en `Hta2`. Suelda la unión entre una mesa y una pared con un cordón recto de 300 mm hacia -Y, empezando en (500,150,200). La antorcha apunta a 45° entre +X y abajo (rotación de 135° en Y). La salida 3 la enciende. Define solo dos posiciones.

1. Acercarse a 100 mm en la dirección de la antorcha con MoveJ, v200, z50, y llegar con MoveL, v50, parando.
2. Encender, esperar 0,5 s, soldar a v10 y apagar al final.
3. Alejarse 100 mm en la dirección de la antorcha con MoveL, v50, z50, e ir a reposo \[500,500,500\], orientación \[1,0,0,0\], con MoveJ, v2000, z60.

*Diagram: 100 mm en diagonal son 70,7 en X y 70,7 en Z (aproximación a 45° y cordón de 300 mm)*

De lado (+X a la derecha, +Z arriba)\
Offs(Pcordon,-70.7,0,70.7)\
70,7\
70,7\
100\
Desde el robot (+Y a la izquierda)\
Pcordon (500,150,200)\
DO3 a 1\
Offs(Pcordon,0,-300,0)\
DO3 a 0

**Cómo se piensa.**

- Cuaternión: 135/2 = 67,5. cos(67,5) = 0,3827 y sen(67,5) = 0,9239. El giro es en Y, así que el seno va en la tercera casilla: `[0.3827,0,0.9239,0]`.
- Aproximación: 100 mm en diagonal son 100 · cos(45) = 70,7 en cada eje. La antorcha apunta hacia +X y -Z, así que te acercas desde -X y +Z.

**Solución**

```
MODULE Soldar
  CONST robtarget Pcordon := [[500,150,200],[0.3827,0,0.9239,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];
  CONST robtarget Reposo := [[500,500,500],[1,0,0,0],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];

  PROC main()
    MoveJ Offs(Pcordon,-70.7,0,70.7), v200, z50, Hta2;     ! 100 mm hacia atrás en diagonal
    MoveL Pcordon, v50, fine, Hta2;
    SetDO DO3, 1;                                          ! enciendo la antorcha
    WaitTime 0.5;
    MoveL Offs(Pcordon,0,-300,0), v10, fine, Hta2;         ! cordón de 300
    SetDO DO3, 0;                                          ! apago
    MoveL Offs(Pcordon,-70.7,-300,70.7), v50, z50, Hta2;   ! me alejo desde el final
    MoveJ Reposo, v2000, z60, Hta2;
  ENDPROC
ENDMODULE
```

## Repaso antes de entregar la hoja

1. Cada robtarget tiene sus cuatro cajas y acaba en `]];`. Al ejemplo de la hoja del examen le falta un corchete al final.
2. Has definido solo las posiciones que pide el enunciado. El resto son `Offs`.
3. Los `Offs` de acercarse y alejarse van en sentido contrario al que apunta la herramienta.
4. Al alejarte, el `Offs` parte del último punto del dibujo, no del primero.
5. Cada movimiento lleva punto, velocidad, zona y herramienta, en ese orden.
6. Pones `fine` donde dice “parando”, y `Hta1` o `Hta2` según lo que lleve el robot.
7. Todas las órdenes acaban en `;`, y están `ENDPROC` y `ENDMODULE`.

En la hoja del examen hay dos erratas: pone `WitTime` y `SetDO3, 1`. Lo correcto es `WaitTime 0.5;` y `SetDO DO3, 1;`.

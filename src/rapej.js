/* ---------- ejercicios de RAPID y su evaluación ---------- */
/* En las soluciones, «!~» al final de una línea dice qué más vale ahí y no se enseña. Los comentarios de línea entera son los pasos */
const COLA=',[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];',pt=(n,p,q)=>`  CONST robtarget ${n} := [[${p}],[${q}]${COLA}`;
const AB='0,1,0,0',FX='0.7071,0,0.7071,0',FY='0.7071,-0.7071,0,0',ARR='1,0,0,0',D45='0.3827,0,0.9239,0';
const prog=(n,ps,x,v='')=>`MODULE ${n}\n${ps.join('\n')}\n${v}\n  PROC main()\n${x.trim().split('\n').map(l=>l.trim()?'    '+l:'').join('\n')}\n  ENDPROC\nENDMODULE`;
const COGER=`! 1. Coger el rotulador
MoveJ Offs(Pcoger,0,0,100), v200, z50, Hta1;   ! 100 por encima
MoveL Pcoger, v10, z0, Hta1;
SetDO DO1, 1;   ! lo engancho
WaitTime 0.5;
MoveL Offs(Pcoger,0,0,100), v10, z50, Hta1;`;
const solL=y=>prog('Examen',[pt('Pcoger','300,-100,100',AB),pt('Pletra','300,-200,300',FX),pt('Reposo','500,500,500',ARR)],`${COGER}

! 2. Escribir la L
MoveL Offs(Pletra,-100,0,0), v10, z50, Hta2;   ! 100 antes de la pared !~k=JL
MoveL Pletra, v10, z0, Hta2;
MoveL Offs(Pletra,0,0,-200), v10, fine, Hta2;   ! baja 200 y para en la esquina
MoveL Offs(Pletra,0,${y},-200), v10, fine, Hta2;   ! 150 de ancho${y<0?', hacia -Y':''} !~z=fine|z0
MoveL Offs(Pletra,-100,${y},-200), v10, z50, Hta2;   ! me separo de la pared

! 3. Ir a reposo
MoveJ Reposo, v2000, z60, Hta2;`);
const REPO=()=>Tx('Ir a reposo, <code>[500,500,500]</code> con orientación <code>[1,0,0,0]</code>, con MoveJ, v2000, z60.');
const caja=(a,b,o)=>({a,b,...o}),MESA=caja([150,-450,-30],[650,450,0]);
const hazEJS=()=>[
{id:'rap-l',n:Tx('Letra L'),max:3,cam:[-58,24],fr:[-90,3],coge:'rotu',cosas:[{t:'rotu',p:[300,-100,100],q:[0,1,0,0],h:100,do:'DO1',con:0}],cajas:[MESA,caja([300,-450,0],[330,100,420],{pared:1})],plano:[0,300],
 en:Tx`<p>Es el ejemplo de examen. Un robot con intercambiador coge un rotulador, escribe una <b>L</b> de 200 mm de alto y 150 mm de ancho en la pared y vuelve a reposo. Solo puedes definir <b>tres posiciones</b>.</p><ol><li>Coger el rotulador en (300,-100,100), con la herramienta hacia abajo y los datos en <code>Hta1</code>. Acercarse a 100 mm con MoveJ, v200, z50. Llegar con MoveL, v10, z0. Activar la salida 1 y esperar 0,5 s. Alejarse 100 mm con MoveL, v10, z50.</li><li>Escribir la L en la pared x = 300, empezando arriba en (300,-200,300), con la herramienta apuntando a +X y los datos en <code>Hta2</code>. Acercarse a 100 mm de la pared a v10, z50. Llegar con MoveL, v10, z0. Escribir a v10 parando en la esquina. Alejarse 100 mm con MoveL, v10, z50.</li><li>${REPO()}</li></ol>`,
 refs:[solL(-150),solL(150)],
 ideas:[Tx('Son tres robtargets: donde coges el rotulador, donde empieza la letra y el reposo. Todo lo demás se cuenta desde ellos con Offs.'),Tx('Te acercas y te alejas por el lado contrario al que apunta la herramienta: si apunta hacia abajo, desde +Z; si apunta a +X, desde -X.'),Tx('Hacia abajo es 180° en X: [0,1,0,0]. Hacia +X son 90° en Y: [0.7071,0,0.7071,0].'),Tx('Todos los Offs de la letra se cuentan desde su primer punto, no desde el anterior. Mirando desde el robot, +Y queda a la izquierda.')],
 no:Tx('El enunciado no dice hacia qué lado va el ancho. Desde el robot, la L se lee bien hacia -Y. Con +150 sale en espejo, como en el curso. Aquí valen las dos.')},
{id:'rap-u',n:Tx('Letra U'),max:3,cam:[-58,24],fr:[-90,3],coge:'rotu',cosas:[{t:'rotu',p:[300,-200,100],q:[0,1,0,0],h:100,do:'DO1',con:0}],cajas:[MESA,caja([400,-250,0],[430,250,520],{pared:1})],plano:[0,400],
 en:Tx`<p>Un robot con intercambiador coge un rotulador, escribe una <b>U</b> de 200 mm de alto y 100 mm de ancho y vuelve a reposo. Define solo <b>tres posiciones</b>.</p><ol><li>Coger el rotulador en (300,-200,100), hacia abajo, datos en <code>Hta1</code>. Acercarse a 100 mm con MoveJ, v200, z50. Llegar con MoveL, v10, z0. Activar la salida 1 y esperar 0,5 s. Alejarse 100 mm con MoveL, v10, z50.</li><li>Escribir la U en la pared x = 400, empezando arriba a la izquierda en (400,50,400), apuntando a +X, datos en <code>Hta2</code>. Acercarse a 100 mm con MoveJ, v200, z50. Llegar con MoveL, v10, z0. Escribir a v10 parando en las esquinas. Alejarse 100 mm con MoveL, v10, z50.</li><li>${REPO()}</li></ol>`,
 refs:[prog('LetraU',[pt('Pcoger','300,-200,100',AB),pt('Pletra','400,50,400',FX),pt('Reposo','500,500,500',ARR)],`${COGER}

! 2. Escribir la U
MoveJ Offs(Pletra,-100,0,0), v200, z50, Hta2;   ! 100 antes de la pared
MoveL Pletra, v10, z0, Hta2;
MoveL Offs(Pletra,0,0,-200), v10, fine, Hta2;   ! baja 200
MoveL Offs(Pletra,0,-100,-200), v10, fine, Hta2;   ! 100 a la derecha
MoveL Offs(Pletra,0,-100,0), v10, fine, Hta2;   ! sube 200 !~z=fine|z0
MoveL Offs(Pletra,-100,-100,0), v10, z50, Hta2;   ! me separo de la pared

! 3. Ir a reposo
MoveJ Reposo, v2000, z60, Hta2;`)],
 ideas:[Tx('La U son tres trazos seguidos, sin levantar: bajar, ir a la derecha y subir.'),Tx('Mirando desde el robot, +Y queda a la izquierda, así que ir a la derecha es restar en Y.'),Tx('Al alejarte de la pared estás en el último punto de la letra, no en el primero.')]},
{id:'rap-f',n:Tx('Letra F'),max:2,cam:[-62,42],fr:[-90,86],lleva:'rotu',cosas:[],cajas:[caja([250,-200,20],[700,300,50])],plano:[2,50],
 en:Tx`<p>El robot ya lleva el rotulador, datos en <code>Hta2</code>. Escribe una <b>F</b> sobre una mesa a z = 50, con el palo de 200 mm hacia +X, la barra de arriba de 100 mm y la del medio de 80 mm, las dos hacia -Y. Define solo <b>dos posiciones</b>.</p><ol><li>Empezar en la base del palo, (400,100,50), con la herramienta hacia abajo. Acercarse a 100 mm con MoveJ, v200, z50.</li><li>Escribir con MoveL a v20, parando en las esquinas y al tocar la mesa.</li><li>La barra del medio sale de la mitad del palo. Entre trazos, levantar 50 mm y moverse con MoveL a v100, z10.</li><li>Al acabar, alejarse 100 mm con MoveL, v100, z50. ${REPO()}</li></ol>`,
 refs:[prog('LetraF',[pt('Pletra','400,100,50',AB),pt('Reposo','500,500,500',ARR)],`! 1. Primer trazo: palo y barra de arriba
MoveJ Offs(Pletra,0,0,100), v200, z50, Hta2;
MoveL Pletra, v20, fine, Hta2;
MoveL Offs(Pletra,200,0,0), v20, fine, Hta2;   ! palo de 200
MoveL Offs(Pletra,200,-100,0), v20, fine, Hta2;   ! barra de arriba, 100

! 2. Levantar 50, ir por el aire y volver a bajar
MoveL Offs(Pletra,200,-100,50), v100, z10, Hta2;
MoveL Offs(Pletra,100,0,50), v100, z10, Hta2;
MoveL Offs(Pletra,100,0,0), v20, fine, Hta2;   !~v=20|100

! 3. Segundo trazo: barra del medio
MoveL Offs(Pletra,100,-80,0), v20, fine, Hta2;
MoveL Offs(Pletra,100,-80,100), v100, z50, Hta2;

! 4. Ir a reposo
MoveJ Reposo, v2000, z60, Hta2;`)],
 ideas:[Tx('En la mesa la letra se mueve en X e Y. La Z solo sirve para levantar el rotulador.'),Tx('Son dos trazos. El palo y la barra de arriba salen seguidos.'),Tx('El salto son tres órdenes: subir, moverse por el aire y bajar.')]},
{id:'rap-d',n:Tx('Letra D'),max:2,cam:[-32,24],fr:[0,3],lleva:'rotu',cosas:[],cajas:[caja([-50,500,0],[500,530,620],{pared:1})],plano:[1,500],
 en:Tx`<p>El robot ya lleva el rotulador, datos en <code>Hta2</code>. Escribe una <b>D</b> de 200 mm de alto en la pared de la izquierda, y = 500. La curva es media circunferencia de radio 100 mm, hacia +X. Define solo <b>dos posiciones</b>.</p><ol><li>Empezar arriba, en (200,500,500), con la herramienta apuntando a +Y (rotación de -90° en X). Acercarse a 100 mm con MoveJ, v200, z50, y llegar con MoveL, v10, z0.</li><li>Bajar el palo y volver arriba con la curva, a v10, parando en la esquina de abajo.</li><li>Alejarse 100 mm con MoveL, v10, z50. Ir a reposo, <code>[500,0,500]</code> con orientación <code>[1,0,0,0]</code>, con MoveJ, v2000, z60.</li></ol>`,
 refs:[prog('LetraD',[pt('Pletra','200,500,500',FY),pt('Reposo','500,0,500',ARR)],`! 1. Acercarse a la pared
MoveJ Offs(Pletra,0,-100,0), v200, z50, Hta2;   ! apunta a +Y: vengo desde -Y
MoveL Pletra, v10, z0, Hta2;

! 2. Escribir la D
MoveL Offs(Pletra,0,0,-200), v10, fine, Hta2;   ! palo: baja 200
MoveC Offs(Pletra,100,0,-100), Pletra, v10, fine, Hta2;   ! pasa por el medio y acaba arriba !~z=fine|z0

! 3. Alejarse e ir a reposo
MoveL Offs(Pletra,0,-100,0), v10, z50, Hta2;
MoveJ Reposo, v2000, z60, Hta2;`)],
 ideas:[Tx('La curva se hace con MoveC, que lleva dos puntos: uno por el que pasa y otro donde acaba. Donde empieza no se escribe, porque el robot ya está ahí.'),Tx('-90° en X es [0.7071,-0.7071,0,0]. Como apunta a +Y, te acercas desde -Y.'),Tx('El centro de la curva está 100 por debajo del primer punto, y el punto más saliente, 100 hacia +X desde ese centro.')]},
{id:'rap-c',n:Tx('Círculo'),max:2,cam:[-58,24],fr:[-90,3],lleva:'rotu',cosas:[],cajas:[caja([400,-250,150],[430,250,600],{pared:1})],plano:[0,400],sentido:1,
 en:Tx`<p>El robot ya lleva el rotulador, datos en <code>Hta2</code>. Cuando se pulse el botón (entrada 1), dibuja un <b>círculo de radio 80 mm</b> en la pared x = 400, con centro en (400,0,400) y la herramienta apuntando a +X. Define solo <b>dos posiciones</b>.</p><ol><li>Esperar al botón y empezar por el punto más alto. Acercarse a 100 mm con MoveJ, v200, z50, y llegar con MoveL, v10, parando.</li><li>Dibujar el círculo a v10, en sentido antihorario visto desde el robot.</li><li>Alejarse 100 mm con MoveL, v10, z50. ${REPO()}</li></ol>`,
 refs:[prog('Circulo',[pt('Pcentro','400,0,400',FX),pt('Reposo','500,500,500',ARR)],`! 1. Esperar al botón y acercarse
WaitDI DI1, 1;
MoveJ Offs(Pcentro,-100,0,80), v200, z50, Hta2;   ! delante del punto de arriba
MoveL Offs(Pcentro,0,0,80), v10, fine, Hta2;

! 2. Dibujar el círculo
MoveC Offs(Pcentro,0,80,0), Offs(Pcentro,0,0,-80), v10, z0, Hta2;   ! por la izquierda hasta abajo !~z=fine|z0|z1|z5
MoveC Offs(Pcentro,0,-80,0), Offs(Pcentro,0,0,80), v10, fine, Hta2;   ! por la derecha hasta arriba !~z=fine|z0

! 3. Alejarse e ir a reposo
MoveL Offs(Pcentro,-100,0,80), v10, z50, Hta2;
MoveJ Reposo, v2000, z60, Hta2;`)],
 ideas:[Tx('El centro es solo una referencia para contar los Offs: el robot nunca va a él.'),Tx('Un solo MoveC no puede dar la vuelta entera, porque acabaría donde empieza. Hacen falta dos medias vueltas.'),Tx('Antihorario visto desde el robot: desde arriba hacia la izquierda, que es +Y.')]},
{id:'rap-p',n:Tx('Cambio de pinza'),max:4,cam:[-58,34],fr:[-90,86],coge:'pinza',cosas:[{t:'pinza',p:[300,-300,100],q:[0,1,0,0],h:100,do:'DO1',con:0},{t:'pieza',p:[400,200,30],q:[0,1,0,0],h:30,do:'DO2',con:1}],cajas:[MESA,caja([500,-175,355],[570,-25,375])],
 en:Tx`<p>Un robot con intercambiador coge una pinza, lleva una pieza de la mesa a un estante y devuelve la pinza a su sitio. La salida 1 engancha la herramienta y la salida 2 cierra la pinza, que al principio está abierta. Define solo <b>cuatro posiciones</b>.</p><ol><li>Coger la pinza en (300,-300,100), hacia abajo, datos en <code>Hta1</code>.</li><li>Coger la pieza en (400,200,30), hacia abajo, datos en <code>Hta2</code>.</li><li>Dejarla en el estante, en (500,-100,400), apuntando a +X.</li><li>Devolver la pinza a su sitio. ${REPO()}</li></ol><p>En todos los puntos: acercarse a 100 mm con MoveJ, v200, z50; llegar con MoveL, v10, parando; esperar 0,5 s después de cada salida; alejarse 100 mm con MoveL, v10, z50.</p>`,
 refs:[prog('CambioHerramienta',[pt('Ppinza','300,-300,100',AB),pt('Ppieza','400,200,30',AB),pt('Pestante','500,-100,400',FX),pt('Reposo','500,500,500',ARR)],`! 1. Coger la pinza
MoveJ Offs(Ppinza,0,0,100), v200, z50, Hta1;
MoveL Ppinza, v10, fine, Hta1;
SetDO DO1, 1;   ! engancho la pinza
WaitTime 0.5;
MoveL Offs(Ppinza,0,0,100), v10, z50, Hta1;

! 2. Coger la pieza
MoveJ Offs(Ppieza,0,0,100), v200, z50, Hta2;
MoveL Ppieza, v10, fine, Hta2;
SetDO DO2, 1;   ! cierro la pinza
WaitTime 0.5;
MoveL Offs(Ppieza,0,0,100), v10, z50, Hta2;

! 3. Dejarla en el estante
MoveJ Offs(Pestante,-100,0,0), v200, z50, Hta2;   ! apunta a +X: vengo desde -X
MoveL Pestante, v10, fine, Hta2;
SetDO DO2, 0;   ! abro la pinza
WaitTime 0.5;
MoveL Offs(Pestante,-100,0,0), v10, z50, Hta2;

! 4. Devolver la pinza
MoveJ Offs(Ppinza,0,0,100), v200, z50, Hta1;
MoveL Ppinza, v10, fine, Hta1;
SetDO DO1, 0;   ! suelto la pinza
WaitTime 0.5;
MoveL Offs(Ppinza,0,0,100), v10, z50, Hta1;

! 5. Ir a reposo
MoveJ Reposo, v2000, z60, Hta1;`)],
 ideas:[Tx('Es el mismo bloque repetido cuatro veces: acercarse, llegar, salida, esperar y alejarse.'),Tx('El sitio de la pinza se midió sin pinza, así que ahí siempre se usa Hta1, también al devolverla.'),Tx('La pieza y el estante son puntos de la punta de la pinza: llevan Hta2.'),Tx('Después de soltar la pinza, el robot se queda otra vez con Hta1.')]},
{id:'rap-a',n:Tx('Apilar piezas'),max:3,cam:[-58,30],fr:[-90,86],lleva:'pinza',cosas:[0,1,2].map(i=>({t:'pieza',p:[450,250,100],q:[0,1,0,0],h:50,do:'DO2',con:1,tras:i})),cajas:[MESA,caja([370,180,0],[530,450,50])],
 en:Tx`<p>El robot ya lleva la pinza, datos en <code>Hta2</code>. Cada vez que el sensor (entrada 1) detecta una pieza en la cinta, la coge y la <b>apila</b>. Repite hasta apilar <b>3 piezas</b> de 50 mm de alto y va a reposo. La salida 2 cierra la pinza. Define solo <b>tres posiciones</b>.</p><ol><li>Coger en la cinta, en (450,250,100), hacia abajo.</li><li>Dejar la primera pieza en (450,-250,50), hacia abajo, y cada pieza siguiente encima de la anterior.</li><li>En los dos sitios: acercarse a 100 mm con MoveJ, v500, z50; llegar con MoveL, v50, parando; esperar 0,5 s después de la pinza; alejarse 100 mm con MoveL, v50, z50.</li><li>Ir a reposo, <code>[500,0,500]</code>, hacia abajo, con MoveJ, v2000, z60.</li></ol>`,
 refs:[prog('Apilar',[pt('Pcinta','450,250,100',AB),pt('Ppila','450,-250,50',AB),pt('Reposo','500,0,500',AB)],`n := 0;
otra:
WaitDI DI1, 1;   ! espero a que haya pieza

! 1. Coger de la cinta
MoveJ Offs(Pcinta,0,0,100), v500, z50, Hta2;
MoveL Pcinta, v50, fine, Hta2;
SetDO DO2, 1;
WaitTime 0.5;
MoveL Offs(Pcinta,0,0,100), v50, z50, Hta2;

! 2. Dejar en la pila, cada vez 50 más arriba
MoveJ Offs(Ppila,0,0,n*50+100), v500, z50, Hta2;
MoveL Offs(Ppila,0,0,n*50), v50, fine, Hta2;
SetDO DO2, 0;
WaitTime 0.5;
MoveL Offs(Ppila,0,0,n*50+100), v50, z50, Hta2;

! 3. Repetir si faltan piezas e ir a reposo
n := n + 1;
IF n < 3 GOTO otra;
MoveJ Reposo, v2000, z60, Hta2;`,'  VAR num n := 0;   ! piezas ya apiladas\n')],
 ideas:[Tx('Necesitas un contador: una variable que diga cuántas piezas llevas. Se declara con VAR num.'),Tx('La altura de cada pieza depende del contador: la primera a 0, la segunda 50 más arriba y la tercera 100 más arriba.'),Tx('Para repetir puedes usar una etiqueta con IF … GOTO, un WHILE o un FOR.'),Tx('El sensor se espera en cada vuelta, no solo al principio.')]},
{id:'rap-s',n:Tx('Soldar a 45°'),max:2,cam:[-50,24],fr:[-90,30],lleva:'antorcha',cosas:[],cajas:[caja([250,-250,170],[500,250,200]),caja([500,-250,170],[530,250,450],{pared:1})],cordon:{x:500,z:200,do:'DO3'},
 en:Tx`<p>El robot ya lleva la antorcha, datos en <code>Hta2</code>. <b>Suelda la unión</b> entre una mesa y una pared con un cordón recto de 300 mm hacia -Y, empezando en (500,150,200). La antorcha apunta a 45°, entre +X y abajo (rotación de 135° en Y). La salida 3 la enciende. Define solo <b>dos posiciones</b>.</p><ol><li>Acercarse a 100 mm en la dirección de la antorcha con MoveJ, v200, z50, y llegar con MoveL, v50, parando.</li><li>Encender, esperar 0,5 s, soldar a v10 parando al final y apagar.</li><li>Alejarse 100 mm en la dirección de la antorcha con MoveL, v50, z50. ${REPO()}</li></ol>`,
 refs:[prog('Soldar',[pt('Pcordon','500,150,200',D45),pt('Reposo','500,500,500',ARR)],`! 1. Acercarse en diagonal
MoveJ Offs(Pcordon,-70.7,0,70.7), v200, z50, Hta2;   ! 100 hacia atrás
MoveL Pcordon, v50, fine, Hta2;

! 2. Soldar
SetDO DO3, 1;   ! enciendo la antorcha
WaitTime 0.5;
MoveL Offs(Pcordon,0,-300,0), v10, fine, Hta2;   ! cordón de 300
SetDO DO3, 0;   ! apago

! 3. Alejarse e ir a reposo
MoveL Offs(Pcordon,-70.7,-300,70.7), v50, z50, Hta2;   ! desde el final del cordón
MoveJ Reposo, v2000, z60, Hta2;`)],
 ideas:[Tx('El cuaternión de un giro: cos(ángulo/2) en la primera casilla y sen(ángulo/2) en la del eje. Aquí el ángulo es 135° y el eje, Y.'),Tx('100 mm en diagonal a 45° son 70,7 mm en cada eje.'),Tx('La antorcha apunta hacia +X y hacia abajo, así que te acercas desde -X y +Z.')]}],EJS=hazEJS();
const MARCA=/[ \t]*!~(.*)$/,limpio=s=>s.split('\n').map(l=>l.replace(MARCA,'')).join('\n');
/* ---------- simulación: del programa a una lista de fotogramas ---------- */
const v3={s:(a,b)=>a.map((x,i)=>x-b[i]),m:(a,d,k)=>a.map((x,i)=>x+d[i]*k),d:(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),l:a=>Math.hypot(...a),x:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]};v3.u=a=>{const n=v3.l(a)||1;return a.map(x=>x/n)};
const zde=q=>RP.qv(RP.qn(q),[0,0,1]);
const gira=(a,b,t)=>{let d=v3.d(a,b);if(d<0){b=b.map(x=>-x);d=-d}if(d>.9995)return RP.qn(a.map((x,i)=>x+(b[i]-x)*t));const o=Math.acos(d),s=Math.sin(o);return a.map((x,i)=>(x*Math.sin((1-t)*o)+b[i]*Math.sin(t*o))/s)};
const LARGO={'':60,rotu:160,pinza:160,antorcha:160};
/* el camino de un movimiento: longitud y punto en cada fracción */
function tramo(e,a){const b=e.p;if(e.k=='C'){const u=v3.s(e.via,a),w=v3.s(b,a),n=v3.x(u,w),n2=v3.d(n,n),c=v3.m(a,v3.m(v3.x(n,u).map(x=>x*v3.d(w,w)),v3.x(w,n),v3.d(u,u)),1/(2*n2)),r=v3.l(v3.s(a,c)),X=v3.u(v3.s(a,c)),Y=v3.x(v3.u(n),X),an=p=>{const d=v3.s(p,c),t=Math.atan2(v3.d(d,Y),v3.d(d,X));return t<1e-9?t+2*Math.PI:t},g=an(b);return{L:r*g,f:t=>v3.m(v3.m(c,X,r*Math.cos(g*t)),Y,r*Math.sin(g*t))}}
 const d=v3.s(b,a),L=v3.l(d);if(e.k=='L'||L<1)return{L,f:t=>v3.m(a,d,t)};
 /* MoveJ: el camino real depende de los motores. Aquí es una curva suave, para que se note que no es recto */
 const u=v3.u(d);let n=v3.m([0,0,1],u,-u[2]);if(v3.l(n)<.3)n=v3.m([0,1,0],u,-u[1]);n=v3.u(n);return{L,f:t=>v3.m(v3.m(a,d,t),n,Math.sin(Math.PI*t)*L*.12)}}
const vista=v=>110*(Math.max(v,1)/10)**.35;/* velocidad en la pantalla: a la de verdad se haría eterno */
function simula(ev,ej){
 const fr=[],hitos=[],dos={};let t=0,hta=ej.lleva||'',q=[0,1,0,0],fl=[220,0,520];
 const cosas=ej.cosas.map(c=>({...c,hist:c.tras?[]:[{t:0,p:c.p,q:c.q}],en:false})),choq=[],muerde=[];
 const punta=(f,q)=>v3.m(f,zde(q),LARGO[hta]),dentro=p=>ej.cajas.find(c=>[0,1,2].every(i=>p[i]>c.a[i]+1.5&&p[i]<c.b[i]-(i==2&&!c.pared||c.pared?1.5:0)));
 const tinta=(p,q)=>ej.cordon?hta=='antorcha'&&!!dos[ej.cordon.do]&&Math.abs(p[0]-ej.cordon.x)<1&&Math.abs(p[2]-ej.cordon.z)<1:hta=='rotu'&&!!ej.plano&&Math.abs(zde(q)[ej.plano[0]])>.3&&Math.abs(p[ej.plano[0]]-ej.plano[1])<1&&ej.cajas.some(c=>[0,1,2].every(i=>i==ej.plano[0]||p[i]>=c.a[i]-1&&p[i]<=c.b[i]+1));
 const mete=(f,q,e,j,mira=true)=>{const p=punta(f,q),i=tinta(p,q);fr.push({t,f,q,p,hta,i,l:e?.l||0,j,k:e?.k,v:e?.v,h:e?.h});if(mira&&e){const c=dentro(p);if(c&&!choq.some(x=>x.l==e.l&&x.c==c))choq.push({l:e.l,c})}};
 mete(fl,q,null,-1);
 const mv=ev.map((e,i)=>'JLC'.includes(e.k)?i:-1).filter(i=>i>=0);
 /* geometría con las esquinas redondeadas por la zona */
 let geo={},pf=fl,pq=q;for(const i of mv){const e=ev[i],a=v3.m(pf,zde(pq),e.hz);geo[i]={a,q0:pq,...tramo(e,a)};pq=e.q;pf=v3.m(e.p,zde(e.q),-e.hz)}
 const corte=i=>{const e=ev[i],n=ev[i+1];if(!n||!geo[i+1]||e.z<=0||n.h!=e.h)return 0;return Math.min(e.z,geo[i].L*.5,geo[i+1].L*.5)};
 ev.forEach((e,i)=>{
  if(geo[i]){const g=geo[i],r1=corte(i),r0=geo[i-1]?corte(i-1):0,L=g.L,ang=2*Math.acos(Math.min(1,Math.abs(v3.d(RP.qn(g.q0),RP.qn(e.q)))))*57.3,ini=L?r0/L:0,fin=L?1-r1/L:1,w=vista(e.v),n=Math.max(1,Math.min(500,Math.ceil(Math.max((fin-ini)*L/4,ang/4)))),du=Math.max((fin-ini)*L/w,ang/120*(1-Math.min(1,L/200)));
   const flan=(p,q)=>v3.m(p,zde(q),-e.hz);
   hitos.push({t,i,l:e.l});
   for(let k=1;k<=n;k++){const s=ini+(fin-ini)*k/n,qq=gira(RP.qn(g.q0),RP.qn(e.q),s);t+=du/n;mete(flan(g.f(s),qq),qq,e,i,e.k!='J'||s>.999)}
   if(r1){const N=geo[i+1],A=g.f(fin),B=N.f(r1/N.L),C=e.p,q1=gira(RP.qn(g.q0),RP.qn(e.q),fin),q2=gira(RP.qn(N.q0),RP.qn(ev[i+1].q),r1/N.L),m=Math.max(2,Math.ceil(r1/3));for(let k=1;k<=m;k++){const s=k/m,p=A.map((x,j)=>x*(1-s)**2+2*C[j]*s*(1-s)+B[j]*s*s),qq=gira(q1,q2,s);t+=2*r1/w/m;mete(flan(p,qq),qq,k<=m/2?e:ev[i+1],k<=m/2?i:i+1,false)}}
   return}
  hitos.push({t,i,l:e.l});const u=fr.at(-1);
  if(e.k=='do'){const antes=dos[e.n]||0;dos[e.n]=e.v;
   for(const c of cosas){if(c.do!=e.n||!c.hist.length)continue;const base=c.con?hta=='pinza':true,pp=v3.m(u.f,zde(u.q),c.con?160:60);
    if(e.v&&!c.en&&base&&(c.con||!hta)&&!cosas.some(o=>o.en&&o.do==c.do)){const h=c.hist.at(-1);if(v3.l(v3.s(pp,h.p))<6&&v3.d(zde(u.q),zde(h.q))>.98){c.en=true;c.hist.push({t,en:true});if(!c.con)hta=c.t;break}}
    else if(!e.v&&c.en){c.en=false;c.hist.push({t,p:pp,q:u.q});if(!c.con)hta='';const s=cosas.find(o=>!o.hist.length);if(s&&c.con)s.hist.push({t,p:s.p,q:s.q});break}}
   t+=antes==e.v?.05:.25}
  else t+=e.k=='wait'?Math.min(e.s,3):e.k=='di'?.6:.1;
  mete(u.f,u.q,{...e,k:u.k,v:u.v,h:u.h},i,false)});
 t+=.3;mete(fr.at(-1).f,fr.at(-1).q,null,ev.length);
 return{fr,hitos,cosas,choq,dur:t,ev}}
const trazas=S=>{const r=[];let a=null;S.fr.forEach((x,k)=>{if(x.i&&a&&a.at(-1).k==k-1)a.push({k,p:x.p});else if(x.i)r.push(a=[{k,p:x.p}])});return r.filter(x=>x.length>1&&v3.l(x.reduce((s,y)=>s.map((v,i)=>Math.max(v,Math.abs(y.p[i]-x[0].p[i]))),[0,0,0]))>10)};
/* ---------- evaluación contra la solución ---------- */
const CATS=[['rec','Recorrido'],['tra','Trazo'],['ori','Orientación'],['tip','Tipo de movimiento'],['vel','Velocidad y precisión'],['her','Herramienta'],['sal','Salidas y esperas'],['pos','Posiciones definidas'],['cho','Sin choques']];
const HACIA=q=>{const z=zde(q),n=[Tx('hacia +X'),Tx('hacia +Y'),Tx('hacia arriba')],m=[Tx('hacia -X'),Tx('hacia -Y'),Tx('hacia abajo')],i=[0,1,2].find(i=>Math.abs(z[i])>.999);return i!=null?(z[i]>0?n:m)[i]:Tx('en diagonal (')+z.map(v=>+v.toFixed(2)).join(', ')+')'};
const xyz=p=>'('+p.map(v=>+v.toFixed(1)).join(', ')+')';
const refs=ej=>ej.R||=ej.refs.map(Tcod).map(c=>{const ls=c.split('\n'),r=RP.corre(limpio(c)),S=simula(r.ev,ej);let paso='';const pasos=ls.map(l=>{const m=/^\s*!\s*(\d.*)$/.exec(l);if(m)paso=m[1];return paso}),notas=ls.map(l=>{const m=MARCA.exec(l),o={};if(m)for(const x of m[1].trim().split(/\s+/)){const[k,v]=x.split('=');o[k]=k=='k'?[...v]:v.split('|')}return o});
 r.ev.forEach(e=>{e.paso=pasos[e.l-1];e.no=notas[e.l-1];e.cod=limpio(ls[e.l-1]).trim()});return{c:limpio(c),ev:r.ev,S,tr:trazas(S)}});
const puntosDe=tr=>tr.flatMap(s=>{const r=[];for(let i=1;i<s.length;i++){const a=s[i-1].p,b=s[i].p,n=Math.max(1,Math.ceil(v3.l(v3.s(b,a))/4));for(let k=0;k<n;k++)r.push(v3.m(a,v3.s(b,a),k/n))}r.push(s.at(-1).p);return r});
const cubre=(A,B,tol)=>{const segs=B.flatMap(s=>s.slice(1).map((x,i)=>[s[i].p,x.p]));return A.filter(p=>segs.some(([a,b])=>{const d=v3.s(b,a),n=v3.d(d,d)||1,t=Math.max(0,Math.min(1,v3.d(v3.s(p,a),d)/n));return v3.l(v3.s(p,v3.m(a,d,t)))<=tol})).length};
function contra(ev,S,pts,suel,ej,Rf){const a=Rf.ev,ia=a.map((e,i)=>'JLC'.includes(e.k)?i:-1).filter(i=>i>=0),ib=ev.map((e,i)=>'JLC'.includes(e.k)?i:-1).filter(i=>i>=0),n=ia.length,m=ib.length,no=[],falla=(c,t,e,l)=>no.push({c,t,paso:e?.paso||'',cod:e?.cod||'',l:l||0,o:e?a.indexOf(e):1e4});
 const vale=(r,u)=>({tip:(r.no.k||[r.k]).includes(u.k),vz:(r.no.v||[r.v]).some(v=>+v==u.v),zz:(r.no.z||[r.zn]).includes(u.zn),her:u.h.toLowerCase()==r.h.toLowerCase(),ori:/reposo/i.test(r.cod)?Math.abs(v3.d(RP.qn(r.q),RP.qn(u.q)))>.9999:v3.d(zde(r.q),zde(u.q))>.9995});
 /* empareja mis movimientos con los suyos, en orden, para que coincidan los más posibles */
 const pun=(i,j)=>{const r=a[ia[i]],u=ev[ib[j]];if(v3.l(v3.s(r.p,u.p))>1)return 0;const x=vale(r,u);return 100+x.tip*4+x.ori*4+x.her*3+x.vz*2+x.zz*2},W=m+1,D=new Float64Array((n+1)*W);
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--){const p=pun(i,j);D[i*W+j]=Math.max(D[(i+1)*W+j],D[i*W+j+1],p?p+D[(i+1)*W+j+1]:0)}
 const par=new Map();for(let i=0,j=0;i<n&&j<m;){const p=pun(i,j);if(p&&D[i*W+j]==p+D[(i+1)*W+j+1]){par.set(ia[i],ib[j]);i++;j++}else if(D[i*W+j]==D[(i+1)*W+j])i++;else j++}
 const T={tip:0,vel:0,her:0,ori:0},NK={J:'MoveJ',L:'MoveL',C:'MoveC'};
 for(const i of ia){const r=a[i];if(!par.has(i)){falla('rec',Tx`El robot no pasa por ${xyz(r.p)}.`,r);continue}const u=ev[par.get(i)],x=vale(r,u),L=Tx('Línea ')+u.l+': ';
  x.tip?T.tip++:falla('tip',Tx`${L}aquí va ${(r.no.k||[r.k]).map(k=>NK[k]).join(Tx(' o '))} y has puesto ${NK[u.k]}.`,r,u.l);
  x.vz&&x.zz?T.vel++:falla('vel',L+[x.vz?'':Tx`la velocidad es v${(r.no.v||[r.v]).join(' o v')} y has puesto v${u.v}`,x.zz?'':Tx`la precisión es ${(r.no.z||[r.zn]).join(Tx(' o '))} y has puesto ${u.zn}`].filter(Boolean).join('; ')+'.',r,u.l);
  x.her?T.her++:falla('her',Tx`${L}aquí va ${r.h} y has puesto ${u.h}.`,r,u.l);
  x.ori?T.ori++:falla('ori',Tx`${L}la herramienta tiene que apuntar ${HACIA(r.q)} y apunta ${HACIA(u.q)}${HACIA(r.q)==HACIA(u.q)?Tx(', pero está girada sobre sí misma'):''}.`,r,u.l)}
 const ult=ia.at(-1);let rec=par.size;if(par.has(ult)&&par.get(ult)!=ib.at(-1)){rec--;falla('rec',Tx('El programa sigue moviendo el robot después de llegar a reposo.'),a[ult],ev[ib.at(-1)].l)}
 /* salidas y esperas: cada una, entre los dos movimientos que le tocan */
 const otros=e=>['do','wait','di'].includes(e.k),igu=(x,y)=>x.k==y.k&&(x.k=='wait'?Math.abs(x.s-y.s)<1e-6:x.n==y.n&&x.v==y.v),dice=e=>e.k=='do'?`SetDO ${e.n}, ${e.v}`:e.k=='di'?`WaitDI ${e.n}, ${e.v}`:`WaitTime ${e.s}`,usado=new Set();let sal=0,NS=0,cur=-1;
 a.forEach((r,i)=>{if(!otros(r))return;NS++;let d=-1,h=ev.length;for(const[x,y]of par){if(x<i)d=Math.max(d,y);else if(x>i)h=Math.min(h,y)}let j=-1;for(let k=Math.max(d,cur)+1;k<h;k++)if(!usado.has(k)&&igu(r,ev[k])){j=k;break}
  if(j>=0){usado.add(j);cur=j;sal++}else{let c=-1;for(let k=d+1;k<h;k++)if(!usado.has(k)&&ev[k].k==r.k){c=k;break}if(c>=0){usado.add(c);falla('sal',Tx`Línea ${ev[c].l}: aquí va ${dice(r)} y has puesto ${dice(ev[c])}.`,r,ev[c].l)}else falla('sal',Tx`Falta ${dice(r)} ${d>=0?Tx('después de la línea ')+ev[d].l:Tx('al principio')}, o no está en su sitio.`,r)}});
 const val={};ev.forEach((e,j)=>{if(e.k!='do')return;if(!usado.has(j)&&(val[e.n]||0)!=e.v){NS++;falla('sal',Tx`Línea ${e.l}: ${dice(e)} sobra o está fuera de su sitio.`,null,e.l)}val[e.n]=e.v});
 /* trazo o piezas */
 const res={},pon=(c,x,N)=>res[c]=[x,N];
 if(Rf.tr.length){const tu=trazas(S),A=puntosDe(Rf.tr),B=puntosDe(tu),c=cubre(A,tu,2),s=B.length-cubre(B,Rf.tr,2);let g=Math.max(0,Math.floor(100*(c-s)/A.length));if(c==A.length&&!s)g=100;else if(g>99)g=99;
  if(g<100){if(c<A.length)falla('tra',c?Tx`Solo cubres el ${Math.floor(100*c/A.length)} % del ${ej.cordon?Tx('cordón'):Tx('dibujo')}.`:ej.cordon?Tx('La antorcha no suelda nada: tiene que ir encendida y pegada a la unión.'):Tx('El rotulador no pinta nada: tiene que llevarlo enganchado y tocar la superficie.'),null);if(s)falla('tra',Tx('Hay trazo donde no toca. Mira en el dibujo dónde se sale o dónde corta la esquina.'),null)}
  if(g==100&&ej.sentido){const ar=x=>x.reduce((t,p,i)=>{const o=x[(i+1)%x.length];return t+p[1]*o[2]-o[1]*p[2]},0);if(ar(A)*ar(B)<0){g=50;falla('tra',Tx('El círculo está bien, pero lo dibujas en el otro sentido.'),null)}}
  pon('tra',g,100)}
 else{let ok=0;const f=S.cosas;Rf.S.cosas.forEach((c,i)=>{const h=c.hist.at(-1),u=f[i].hist.at(-1);if(u&&!u.en&&v3.l(v3.s(h.p,u.p))<2&&v3.d(zde(h.q),zde(u.q))>.999&&f[i].hist.length==c.hist.length)ok++;else falla('tra',Tx`${c.t=='pinza'?Tx('La pinza'):Rf.S.cosas.filter(x=>x.t=='pieza').length>1?Tx('La pieza ')+(i+1):Tx('La pieza')} no acaba en su sitio.`,null)});pon('tra',ok,f.length)}
 pon('rec',Math.max(0,rec),n);for(const k of['ori','tip','vel','her'])pon(k,T[k],n);pon('sal',sal,NS);
 const np=pts.length+suel;pon('pos',np<=ej.max?1:0,1);res.np=np;if(np>ej.max)falla('pos',Tx`Has definido ${np} posiciones y como mucho son ${ej.max}. Las demás se sacan con Offs.`,null);
 pon('cho',S.choq.length?0:1,1);S.choq.forEach(c=>falla('cho',Tx`Línea ${c.l}: la herramienta se mete dentro de la ${c.c.pared?Tx('pared'):Tx('mesa')}.`,null,c.l));
 no.sort((x,y)=>x.o-y.o);const cs=CATS.map(c=>c[0]);return{res,no,ok:!no.length&&cs.every(c=>res[c][0]==res[c][1]),nota:Math.floor(100*cs.reduce((s,c)=>s+res[c][0]/(res[c][1]||1),0)/cs.length)}}
/* si hay varias soluciones, se compara con la que más se parece */
function evalR(ej,src){const r=RP.corre(src),S=simula(r.ev,ej);return refs(ej).map((Rf,i)=>({...contra(r.ev,S,r.pts,r.suel,ej,Rf),i,S,r})).reduce((a,b)=>b.no.length<a.no.length||b.no.length==a.no.length&&b.nota>a.nota?b:a)}

{
const $=i=>document.getElementById(i),rad=Math.PI/180;
/* dibuja al momento y, si llegan más avisos antes de la siguiente imagen de la pantalla, los junta en uno */
const suave=f=>{let t=0,otra=false;const va=()=>{if(t){otra=true;return}t=requestAnimationFrame(()=>{t=0;if(otra){otra=false;va()}});f()};return va};
const S=a=>{const r=((a%360)+360)%360;return r==0||r==180?0:r==90?1:r==270?-1:Math.sin(a*rad)},C=a=>S(a+90),cer=v=>Math.abs(v)<1e-10?0:v;
const mul=(...m)=>m.reduce((A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,v,k)=>s+v*B[k][j],0))));
const rotaX=a=>[[1,0,0,0],[0,C(a),-S(a),0],[0,S(a),C(a),0],[0,0,0,1]],rotaY=a=>[[C(a),0,S(a),0],[0,1,0,0],[-S(a),0,C(a),0],[0,0,0,1]];
const rotaZ=a=>[[C(a),-S(a),0,0],[S(a),C(a),0,0],[0,0,1,0],[0,0,0,1]],tras=(x,y,z)=>[[1,0,0,x],[0,1,0,y],[0,0,1,z],[0,0,0,1]];
const dh=(t,d,a,al)=>mul(rotaZ(t),tras(0,0,d),tras(a,0,0),rotaX(al));
const col=(M,j)=>[M[0][j],M[1][j],M[2][j]],sub=(a,b)=>a.map((v,i)=>v-b[i]),mas=(p,d,k)=>p.map((v,i)=>v+d[i]*k);
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const euler=T=>[Math.atan2(cer(T[2][1]),cer(T[2][2]))/rad,Math.asin(Math.max(-1,Math.min(1,-T[2][0])))/rad,Math.atan2(cer(T[1][0]),cer(T[0][0]))/rad];
const loc=v=>mul(tras(v[0],v[1],v[2]),rotaZ(v[5]),rotaY(v[4]),rotaX(v[3])),vuelta=a=>((a+180)%360+360)%360-180;
const angR=(A,B)=>Math.max(...[0,1,2].map(j=>{const a=col(A,j),b=col(B,j);return Math.atan2(Math.hypot(...cross(a,b)),dot(a,b))/rad}));
const L=[400,50,300,100];
/*RAPEJ*/
/* ---------- robots: f = filas DH (theta, d, a, alpha), t = tipo de cada articulación, m = muñeca ---------- */
const ultimo=k=>T=>col(T[k],3),atras=(l,j)=>T=>mas(col(T.at(-1),3),col(T.at(-1),j),-l);
const ZYZ=()=>Tx('Con q1, q2 y q3 sacas la orientación hasta el sistema 3. <code>R03\'*R</code> es lo que falta por girar, y de esa matriz salen q4, q5 y q6. Si q5 es 0, q4 y q6 giran sobre el mismo eje, así que se pone q4 = 0.');
const hazROB=()=>[
{id:'examen',n:Tx('Examen'),tit:()=>Tx`(Examen) Longitud eslabones: L1 ${L[0]}, L2 ${L[1]}, L3 ${L[2]}, L4 ${L[3]}`,t:'RRPR',lim:[360,360,200,360],y:1,ex:1,c:[0x2f8585,0xb8653f,0x3b2c80,0xa08a30],
 f:q=>[[q[0]+90,0,L[0],0],[q[1],0,L[1],0],[-90,q[2],L[2],0],[q[3],0,L[3],0]],m:ultimo(2),
 tb:[['q1+90','0','L1','0',Tx('El +90 pone la X hacia arriba (hacia la Y del mundo), por donde sube la columna.')],['q2','0','L2','0',Tx('Sigues subiendo L2 en la misma dirección.')],['-90','q3','L3','0',Tx('La prismática avanza por Z. El -90 deja la X hacia delante, por donde avanzas L3.')],['q4','0','L4','0',Tx('El último motor también gira en Z: el tramo final se inclina. Avanzas L4 hasta el TCP.')]],
 no:Tx('Todos los ejes son paralelos, así que α es 0 en todas las filas. La muñeca es el origen de T{3}, donde empieza el último tramo.'),
 inv:[Tx('<b>q3</b> es directamente la Z del TCP: solo la cambia la prismática.'),Tx('Retrocedes L4 por la flecha roja y llegas a la <b>muñeca</b>.'),Tx('Queda un brazo plano de dos tramos: la columna y el codo. La distancia de la base a la muñeca solo depende de <b>q2</b>. Hay dos soluciones, una con el codo a cada lado, y vale cualquiera.'),Tx('<b>q1</b> es la dirección de la muñeca menos lo que desvía el codo.'),Tx('El ángulo de la flecha roja es q1+q2+q4: restando sale <b>q4</b>.')]},
{id:'extra-1',s:'extra1',n:Tx('Cangrejo'),tit:()=>Tx('(Cangrejo) Longitud eslabones: d1 350, d2 250, d3 200'),t:'PRRR',lim:[200,360,360,360],y:1,c:[0x3b2c80,0xb8653f,0,0x2f8585],bar:[[-200,200]],
 f:q=>[[90,q[0],350,0],[q[1]-90,0,250,0],[q[2]+90,0,0,90],[q[3],200,0,-90]],m:ultimo(2),
 tb:[['90','q1','d1','0',Tx('La prismática avanza por la Z, que es lateral. El 90 pone la X hacia arriba para subir d1.')],['q2-90','0','d2','0',Tx('El -90 deshace el giro anterior: en Home el brazo va hacia la X del mundo.')],['q3+90','0','0','90',Tx('No avanzas. El +90 y α = 90 llevan la Z a lo largo del último tramo, que es el eje de q4.')],['q4','d3','0','-90',Tx('Avanzas d3 hasta el TCP. α = -90 devuelve la Z a su dirección lateral.')]],
 no:Tx('Este también está tumbado: la Y del mundo va hacia arriba. La muñeca es el origen de T{3}, en el segundo codo.'),
 inv:[Tx('<b>q1</b> es directamente la Z del TCP: solo la cambia la prismática.'),Tx('El último tramo va al revés que la flecha verde. Su ángulo es <b>q2+q3</b>.'),Tx('Retrocedes d3 por ese tramo y llegas al codo. El ángulo del codo visto desde el hombro es <b>q2</b>, y restando sale <b>q3</b>.'),Tx('Lo que se han inclinado las flechas roja y azul es <b>q4</b>.')]},
{id:'extra-2',s:'extra2',n:Tx('Camaleón'),tit:()=>Tx('(Camaleón) Longitud eslabones: d1 400, d2 350, d3 100'),t:'RRPRRR',lim:[360,360,150,360,360,360],c:[0x4c4166,0,0x4f9aa0,0,0,0xa04550],bar:[0,0,[-500,0]],
 f:q=>[[q[0],400,0,90],[q[1]+90,0,0,90],[0,q[2]+350,0,0],[q[3],0,0,-90],[q[4],0,0,90],[q[5],100,0,0]],m:ultimo(4),
 tb:[['q1','d1','0','90',Tx('Subes d1. El motor 2 es horizontal: α = 90 tumba la Z.')],['q2+90','0','0','90',Tx('No avanzas. El +90 y α = 90 llevan la Z a lo largo del brazo, por donde se estira la prismática.')],['0','q3+d2','0','0',Tx('Avanzas d2 más lo que se estire, hasta la muñeca. q4 gira en ese mismo eje: α = 0.')],['q4','0','0','-90',Tx('La Z pasa al eje de q5.')],['q5','0','0','90',Tx('La Z pasa al eje de la herramienta.')],['q6','d3','0','0',Tx('Avanzas d3 hasta el TCP.')]],
 no:Tx('La muñeca es el origen de T{5}, en la punta del brazo, donde se cruzan q4, q5 y q6.'),
 inv:[Tx('Retrocedes d3 por la flecha azul: ya tienes la <b>muñeca</b>.'),Tx('<b>q1</b> es la dirección de la muñeca vista desde arriba.'),Tx('Mirando el brazo de lado, <b>q2</b> es su inclinación y <b>q3</b> es su longitud menos d2.'),ZYZ()]},
{id:'extra-3',s:'extra3',n:Tx('Grulla'),tit:()=>Tx('(Grulla) Longitud eslabones: d1 400, d2 250, d3 150'),t:'RPPRR',lim:[360,150,150,360,360],c:[0x3f5f7a,0xa08a30,0x4f9aa0,0,0xa04550],bar:[0,[-200,0],[-400,0]],
 f:q=>[[q[0],400,0,0],[90,q[1],0,90],[90,q[2]+250,0,90],[q[3]+90,0,0,-90],[q[4],150,0,0]],m:ultimo(3),
 tb:[['q1','d1','0','0',Tx('Subes d1. La prismática siguiente también es vertical: α = 0.')],['90','q2','0','90',Tx('Subes lo que suba la prismática. El 90 y α = 90 llevan la Z hacia fuera, por donde se estira el brazo.')],['90','q3+d2','0','90',Tx('Avanzas d2 más lo que se estire. El 90 y α = 90 ponen la Z de lado, que es el eje de q4.')],['q4+90','0','0','-90',Tx('No avanzas. El +90 y α = -90 dejan la Z a lo largo de la herramienta, que en Home mira hacia abajo.')],['q5','d3','0','0',Tx('Avanzas d3 hasta el TCP.')]],
 no:Tx('La muñeca es el origen de T{4}, donde se cruzan q4 y q5.'),
 inv:[Tx('Retrocedes d3 por la flecha azul: ya tienes la <b>muñeca</b>.'),Tx('<b>q1</b> es la dirección de la muñeca vista desde arriba. Es única porque el brazo nunca se encoge hasta pasar al otro lado del eje.'),Tx('<b>q2</b> es la altura de la muñeca menos d1, y <b>q3</b> es su distancia al eje menos d2.'),Tx('<b>q4</b> es la inclinación de la flecha azul en el plano del brazo. Vale 0 cuando mira hacia abajo.'),Tx('<b>q5</b> es lo que falta por girar la flecha roja: sale de <code>R04\'*R</code>.')]},
{id:'extra-4',s:'extra4',n:Tx('Koala'),tit:()=>Tx('(Koala) Longitud eslabones: d1 350, d2 250, d3 200, d4 100'),t:'PRRRRR',lim:[200,360,360,360,360,360],c:[0x4c4166,0x2f8a88,0,0xb8653f,0,0x7a7428],bar:[[0,600,1]],
 f:q=>[[0,q[0]+350,0,0],[q[1],0,250,0],[q[2]+90,0,0,90],[q[3],200,0,-90],[q[4],0,0,90],[q[5],100,0,0]],m:ultimo(4),
 tb:[['0','q1+d1','0','0',Tx('El ascensor sube por la Z. q2 gira en ese mismo eje: α = 0.')],['q2','0','d2','0',Tx('Avanzas d2 hasta el codo. Su eje también es vertical: α = 0.')],['q3+90','0','0','90',Tx('No avanzas. El +90 y α = 90 llevan la Z a lo largo del segundo tramo, que es el eje de q4.')],['q4','d3','0','-90',Tx('Avanzas d3 hasta la muñeca. La Z pasa al eje de q5.')],['q5','0','0','90',Tx('La Z pasa al eje de la herramienta.')],['q6','d4','0','0',Tx('Avanzas d4 hasta el TCP.')]],
 no:Tx('La muñeca es el origen de T{5}, donde se cruzan q4, q5 y q6. La columna del dibujo es fija: lo que sube y baja es el brazo.'),
 inv:[Tx('Retrocedes d4 por la flecha azul: ya tienes la <b>muñeca</b>.'),Tx('<b>q1</b> es la altura de la muñeca menos d1: solo la cambia el ascensor.'),Tx('Visto desde arriba queda un brazo plano de dos tramos. El teorema del coseno da el codo, <b>q3</b>, y con él sale <b>q2</b>. Hay dos soluciones, una con el codo a cada lado, y vale cualquiera.'),ZYZ()]},
{id:'aleatorio-1',s:'aleatorio1',n:Tx('Aleatorio 1'),tit:()=>Tx('(Aleatorio1) Longitud eslabones: d1 400, d2 300, d3 200'),t:'RRR',lim:[360,360,360],c:[0x4c4166,0xc0606a,0xb8653f],
 f:q=>[[q[0],400,0,90],[q[1],0,300,90],[q[2],0,200,0]],m:ultimo(2),
 tb:[['q1','d1','0','90',Tx('Subes d1. El motor 2 es horizontal: α = 90 tumba la Z.')],['q2','0','d2','90',Tx('Avanzas d2. En Home, el motor 3 vuelve a ser vertical, pero mirando hacia abajo: otro α = 90.')],['q3','0','d3','0',Tx('Avanzas d3 hasta el TCP. Ya no hay más motores.')]],
 no:Tx('No hay herramienta: la muñeca es el propio TCP.'),
 inv:[Tx('Al TCP le quitas el último brazo (d3 por la flecha roja) y la altura d1. Queda <b>x2</b>, la dirección del brazo de 300.'),Tx('<b>q2</b> sale de la altura de x2 y de la flecha azul.'),Tx('<b>q1</b> es hacia dónde apunta el brazo visto desde arriba.'),Tx('<b>q3</b> es el ángulo entre el último brazo y el de 300.')]},
{id:'aleatorio-2',s:'aleatorio2',n:Tx('Aleatorio 2'),tit:()=>Tx('(Aleatorio2) Longitud eslabones: d1 400, d2 300, d3 200, d4 100'),t:'RRRRRR',lim:[360,360,360,360,360,360],c:[0x0f3a58,0xb85a38,0,0x6b2f7a,0,0x6a2440],
 f:q=>[[q[0],400,0,90],[q[1],0,300,90],[q[2],0,0,90],[q[3],200,0,-90],[q[4],0,0,90],[q[5],100,0,0]],m:ultimo(4),
 tb:[['q1','d1','0','90',Tx('Subes d1 y tumbas la Z para el motor 2.')],['q2','0','d2','90',Tx('Avanzas d2 hasta el codo.')],['q3','0','0','90',Tx('No avanzas. α = 90 pone la Z a lo largo del brazo de 200, que es el eje de q4.')],['q4','d3','0','-90',Tx('Avanzas d3 hasta la muñeca. La Z pasa al eje de q5.')],['q5','0','0','90',Tx('La Z pasa al eje de la herramienta.')],['q6','d4','0','0',Tx('Avanzas d4 hasta el TCP.')]],
 no:Tx('La muñeca es el origen de T{5}, donde se cruzan q4, q5 y q6.'),
 inv:[Tx('Retrocedes d4 por la flecha azul: ya tienes la <b>muñeca</b>.'),Tx('La distancia del hombro a la muñeca solo depende del codo: de ahí sale <b>q3</b>.'),Tx('<b>q2</b> sale de la altura de la muñeca y <b>q1</b> de su dirección vista desde arriba.'),ZYZ()]},
{id:'aleatorio-3',s:'aleatorio3',n:Tx('Aleatorio 3'),tit:()=>Tx('(Aleatorio3) Longitud eslabones: d1 300, d2 40, d3 200, d4 75'),t:'RPRRRR',lim:[360,300,360,360,360,360],c:[0x6b1048,0xa04550,0,0x4a1c22,0,0x6f6a20],
 f:q=>[[q[0]+90,300,0,-90],[0,q[1]+40,0,0],[q[2],0,0,90],[q[3],200,0,-90],[q[4],0,0,90],[q[5],75,0,0]],m:ultimo(4),
 tb:[['q1+90','d1','0','-90',Tx('Subes d1. El +90 y el -90 dejan la Z hacia -X, que es hacia donde avanza la prismática.')],['0','q2+d2','0','0',Tx('La prismática avanza por esa Z. q3 gira en el mismo eje: α = 0.')],['q3','0','0','90',Tx('No avanzas. La Z se pone a lo largo del brazo de 200 (eje de q4).')],['q4','d3','0','-90',Tx('Avanzas d3 hasta la muñeca. La Z pasa al eje de q5.')],['q5','0','0','90',Tx('La Z pasa al eje de la herramienta.')],['q6','d4','0','0',Tx('Avanzas d4 hasta el TCP.')]],
 no:Tx('La muñeca es el origen de T{5}.'),
 inv:[Tx('Retrocedes d4 por la flecha azul hasta la <b>muñeca</b>.'),Tx('La altura de la muñeca solo depende de <b>q3</b>: altura = d1 + d3·cos(q3).'),Tx('Visto desde arriba hay un triángulo rectángulo: un lado es d3·sen(q3) y el otro es lo que ha avanzado la prismática. De ahí salen <b>q2</b> y <b>q1</b>.'),ZYZ()]},
{id:'aleatorio-4',s:'aleatorio4',n:Tx('Aleatorio 4'),tit:()=>Tx('(Aleatorio4) Longitud eslabones: d1 400, d2 300, d3 20, d4 200, d5 100'),t:'RPRR',lim:[360,300,360,360],c:[0xa9a37c,0x6a35a0,0x5d3ba0,0x7a7428],
 f:q=>[[q[0]+90,400,300,90],[0,q[1]+20,0,0],[q[2]+90,0,200,90],[q[3],0,100,0]],m:atras(200,0),
 tb:[['q1+90','l1','l2','90',Tx('Subes l1 y avanzas l2 hacia la Y del mundo: por eso el +90. α = 90 pone la Z en la dirección de la prismática.')],['0','q2+l3','0','0',Tx('La prismática avanza por esa Z. q3 gira en el mismo eje: α = 0.')],['q3+90','0','l4','90',Tx('El +90 hace que el brazo de 200 suba en Home. α = 90 lleva la Z al eje de q4.')],['q4','0','l5','0',Tx('Avanzas l5 hasta el TCP.')]],
 no:Tx('La muñeca está 200 por detrás del TCP, siguiendo la flecha roja.'),
 inv:[Tx('Retrocedes l5 por la flecha roja y llegas al eje del motor 4.'),Tx('El eje de la prismática es horizontal y perpendicular a la flecha azul. De ahí salen <b>dos valores posibles de q1</b>.'),Tx('Para cada uno calculas dónde estaría el carro. Vale el que lo deja a la altura l1 y a la distancia l2.'),Tx('Con ese q1, <b>q2</b> es lo que ha avanzado el carro, <b>q3</b> la inclinación del brazo de 200 y <b>q4</b> el ángulo del último brazo.'),Tx('Ojo: si q3 vale justo 90 o -90, la flecha azul queda vertical y este método no puede saber q1. En posiciones al azar casi nunca pasa.')]},
{id:'cartesiano',s:'cartesiano',n:Tx('Cartesiano'),tit:()=>Tx('(Cartesiano) Longitud eslabones: d1 30, d2 30, d3 30, d4 250'),t:'PPPR',lim:[400,300,200,360],c:[0x6f5c1c,0x4f9aa0,0x332a78,0x9a5a30],bar:[[-400,400],[-300,300],[-200,200]],alto:400,
 f:q=>[[90,q[0]+30,0,90],[90,q[1]+30,0,90],[0,q[2]+30,0,180],[q[3]-90,250,0,0]],m:ultimo(2),
 tb:[['90','q1+l1','0','90',Tx('La primera prismática sube por Z. El 90 y α = 90 llevan la Z a la X del mundo.')],['90','q2+l2','0','90',Tx('La segunda avanza en X. Ahora la Z pasa a la Y del mundo.')],['0','q3+l3','0','180',Tx('La tercera avanza en Y. α = 180 da la vuelta a la Z, porque la herramienta mira hacia -Y.')],['q4-90','l4','0','0',Tx('La herramienta avanza l4 y gira sobre sí misma.')]],
 no:Tx('La muñeca es el origen de T{3}, donde empieza la herramienta.'),
 inv:[Tx('Cada prismática mueve un eje, así que se despejan sueltas: <b>q1</b> con la Z, <b>q2</b> con la X y <b>q3</b> con la Y del TCP.'),Tx('En la Y hay que contar que la herramienta va hacia atrás: por eso se suma l4.'),Tx('<b>q4</b> es el ángulo de la flecha roja, que gira en el plano XZ.')]},
{id:'antropomorfico',s:'antropomorfico',n:Tx('Antropomórfico'),tit:()=>Tx('(Antropomórfico) Longitud eslabones: d1 100, d2 300, d3 200, d4 50'),t:'RRRRRR',lim:[360,360,360,360,360,360],c:[0x2c6676,0x2f8a88,0,0x8fb030,0,0xb39b40],
 f:q=>[[q[0],100,0,90],[q[1]+90,0,300,0],[q[2],0,0,90],[q[3],200,0,-90],[q[4],0,0,90],[q[5],50,0,0]],m:ultimo(4),
 tb:[['q1','l1','0','90',Tx('Subes l1 y tumbas la Z para el hombro.')],['q2+90','0','l2','0',Tx('El +90 pone el brazo vertical en Home. El codo es paralelo al hombro: α = 0.')],['q3','0','0','90',Tx('No avanzas. La Z se pone a lo largo del antebrazo (eje de q4).')],['q4','l3','0','-90',Tx('Avanzas l3 hasta la muñeca. La Z pasa al eje de q5.')],['q5','0','0','90',Tx('La Z pasa al eje de la herramienta.')],['q6','l4','0','0',Tx('Avanzas l4 hasta el TCP.')]],
 no:Tx('La muñeca es el origen de T{5}, donde se cruzan q4, q5 y q6.'),
 inv:[Tx('Retrocedes l4 por la flecha azul hasta la <b>muñeca</b>.'),Tx('<b>q1</b> es la dirección de la muñeca vista desde arriba.'),Tx('Queda un brazo plano de dos tramos (300 y 200). El teorema del coseno da el codo, <b>q3</b>, y con él sale <b>q2</b>.'),ZYZ()]},
{id:'scara',s:'scara_v17',n:'SCARA',tit:()=>Tx('(Scara) Longitud eslabones: d1 400, d2 300, d3 200, d4 300'),t:'RRPR',lim:[360,360,150,360],c:[0xa85a38,0x7d8468,0x1c7d62,0x46154f],
 f:q=>[[q[0],400,300,180],[q[1],0,200,0],[0,q[2],0,0],[q[3],300,0,0]],m:atras(300,2),
 tb:[['q1','l1','l2','180',Tx('Subes l1 y avanzas l2. α = 180 pone la Z hacia abajo.')],['q2','0','l3','0',Tx('Avanzas l3. Todos los ejes siguen paralelos.')],['0','q3','0','0',Tx('La prismática baja por esa Z.')],['q4','l4','0','0',Tx('La herramienta baja l4 y gira sobre sí misma.')]],
 no:Tx('La muñeca está l4 por encima del TCP, siguiendo la flecha azul al revés.'),
 inv:[Tx('<b>q3</b> sale de la altura del TCP.'),Tx('Visto desde arriba es un brazo plano de dos tramos: el teorema del coseno da el codo, <b>q2</b>.'),Tx('<b>q1</b> es la dirección del TCP menos lo que desvía el codo.'),Tx('<b>q4</b> completa el giro de la flecha roja.')]}],ROB=hazROB();
/* referencia: la que mueve el dibujo y corrige tu código */
const ref=(R,q)=>{let A=null;const T=R.f(q).map(r=>A=A?mul(A,dh(...r)):dh(...r));if(R.fin)T[T.length-1]=mul(T.at(-1),R.fin);return T};
const jaco=(R,q)=>{const T=ref(R,q),pe=col(T.at(-1),3),z=[[0,0,1],...T.map(t=>col(t,2))],p=[[0,0,0],...T.map(t=>col(t,3))];
 return{T,pe,z,p,mu:R.m(T),cols:[...R.t].map((t,i)=>t=='P'?[...z[i],0,0,0]:[...cross(z[i],sub(pe,p[i])),...z[i]])}};
const f=(x,d=1)=>{const r=Number(x.toFixed(d));return String(r===0?0:r)},vec=(a,d)=>'('+a.map(x=>f(x,d)).join(', ')+')';
const html=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* ---------- soluciones y plantillas ---------- */
const FIC=[['d','cinematicaDirecta','Directa'],['i','cinematicaInversa','Inversa'],['j','jacobiana','Jacobiana']];
const solEx=k=>({d:`function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
L1=${L[0]}; L2=${L[1]}; L3=${L[2]}; L4=${L[3]};
q1=articulaciones(1); q2=articulaciones(2);
q3=articulaciones(3); q4=articulaciones(4);

% rotaZ(theta) * tras(0,0,d) * tras(a,0,0) * rotaX(alpha)
A01 = rotaZ(q1+90)*tras(0,0,0)    *tras(L1,0,0)*rotaX(0);
A12 = rotaZ(q2)   *tras(0,0,0)    *tras(L2,0,0)*rotaX(0);
A23 = rotaZ(-90)  *tras(0,0,q3)   *tras(L3,0,0)*rotaX(0);
A34 = rotaZ(q4)   *tras(0,0,0)    *tras(L4,0,0)*rotaX(0);

T = cell(1,4);
T{1} = A01;
T{2} = T{1}*A12;
T{3} = T{2}*A23;
T{4} = T{3}*A34;

posicionTCP = T{4}(1:3,4);
orientacionEulerTCP = rot2euler(T{4}(1:3,1:3));
puntoMunyeca = [T{3}(1:3,4); 1];
end`,i:`function q_deseada = cinematicaInversa(locDeseada)
L1=${L[0]}; L2=${L[1]}; L3=${L[2]}; L4=${L[3]};
px = locDeseada(1,4);  py = locDeseada(2,4);  pz = locDeseada(3,4);

q3 = pz;                                          % prismatica
b  = atan2d(locDeseada(2,1), locDeseada(1,1));    % q1+q2+q4, flecha x

wx = px - L4*cosd(b);                             % muneca
wy = py - L4*sind(b);

H  = sqrt(L2^2 + L3^2);                           % del codo a la muneca
k  = (wx^2 + wy^2 - L1^2 - H^2) / (2*L1*H);
k  = max(-1, min(1, k));
q2 = atan2d(L3, L2) - acosd(k);

vx = L3*cosd(q2) - L2*sind(q2);                   % la muneca con q1 = 0
vy = L1 + L3*sind(q2) + L2*cosd(q2);
q1 = atan2d(wy, wx) - atan2d(vy, vx);
q1 = mod(q1 + 180, 360) - 180;                    % entre -180 y 180

q4 = mod(b - q1 - q2 + 180, 360) - 180;

q_deseada = [q1 q2 q3 q4 0 0];
end`,j:`function J = jacobiana(articulaciones)
T = cinematicaDirecta(articulaciones);
z0 = [0;0;1];      p0 = [0;0;0];
z1 = T{1}(1:3,3);  p1 = T{1}(1:3,4);
z2 = T{2}(1:3,3);
z3 = T{3}(1:3,3);  p3 = T{3}(1:3,4);
pe = T{4}(1:3,4);

J = zeros(6,4);
J(:,1) = [cross(z0, pe-p0); z0];   % giro
J(:,2) = [cross(z1, pe-p1); z1];   % giro
J(:,3) = [z2; 0;0;0];              % prismatica
J(:,4) = [cross(z3, pe-p3); z3];   % giro
end`})[k];
/*INVENTA*/
const sol=(R,k)=>Tcod(R.co?R.co[k]:R.s?$('sol-'+R.s+'-'+k).textContent.trim():solEx(k));
/* todos los robots se enseñan con 6 articulaciones: descubrir cuántas tiene de verdad es parte del ejercicio */
const SEIS=[0,1,2,3,4,5],LIM=i=>R.lim[i]??360;
const plan=(R,k,n=6)=>{const qs=SEIS.slice(0,n).map(i=>`q${i+1} = articulaciones(${i+1});`).join('\n');return Tcod(k=='d'?`function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
${qs}

T = cell(1,6);
T{1} = eye(4);

posicionTCP = [0; 0; 0];
orientacionEulerTCP = [0 0 0];
puntoMunyeca = [0; 0; 0; 1];
end`:k=='i'?`function q_deseada = cinematicaInversa(locDeseada)
% locDeseada es la matriz 4x4 del TCP

q_deseada = [0 0 0 0 0 0];
end`:`function J = jacobiana(articulaciones)
T = cinematicaDirecta(articulaciones);

J = zeros(6,${n});${n==6?'   % deja una columna por cada articulacion que tenga el robot':''}
end`)};
/* la plantilla sin tocar no cuenta como código escrito, esté en el idioma que esté */
const MOL={},moldes=(k,n)=>MOL[k+n]||=enCada(()=>(k=='r'?RPLAN():plan(null,k,n)).replace(/\s/g,''));
/* ---------- estado ---------- */
const CL='simulador-robots-1';
let R=ROB[0],q=[0,0,0,0,0,0],sel=-1,des=[0,0,0,0,0,0],hay=false,fic='d',modo='pra',ult=null,malLinea=0;
const COD={};/* 'robot/fichero' -> texto escrito por ti */
/* de cada texto: FE, cuándo lo cambiaste; SB, la última fecha igualada con tu cuenta; COP, la otra versión cuando hubo dos */
const FE={},SB={},COP={},MED='examen/L',L0=L.join(' ');let sinSitio=false;
/* CAR: los archivos cargados, el último primero. Cada uno es {n: su nombre, cs: {'robot/fichero': [lo que había antes, lo que traía]}} */
let CAR=[];
/* RAP: la pestaña de RAPID. on: abierta; e: ejercicio; m: practicar o soluciones; sil: la silueta del dibujo */
/* OSC: modo oscuro. CT elige el color de cada modo, y tono aclara los colores oscuros de las piezas para que se vean sobre fondo negro */
let OSC=false;const CT=(a,b)=>OSC?b:a,tono=c=>{const k=new THREE.Color(c);if(OSC){const h=k.getHSL({});if(h.l<.46)k.setHSL(h.h,h.s*.85,.46)}return k};
const RAP={on:false,e:'rap-l',m:'pra',sil:true};
const PRO={},PROG='progreso/p';/* PRO: robot -> {h: cuándo salió a 50/50, m: mejor nota, t: segundos, p: pistas, v: ha abierto la solución, s: salió con ella vista, x: cuándo se borró} */
const estado=()=>({cod:COD,rob:R.id,modo,fic,L,fe:FE,sb:SB,cop:COP,car:CAR,ejes:ejT,sil,sue,inv:ROB.filter(r=>r.sem).map(r=>r.sem),dht:DHT,pro:PRO,rap:RAP,osc:OSC||undefined,idi:IDI=='es'?undefined:IDI,che:CHE||undefined,simp:SIMP||undefined,salta:SALTA||undefined,ley:VLEY||undefined,ap:AP||undefined,aps:Object.keys(APRE.EST).length?APRE.EST:undefined,tst:Object.keys(APRE.TST).length?APRE.TST:undefined,tve:APRE.VER.t||undefined,smd:APRE.VER.m||undefined,gr:[...ABRE]});
const guarda=()=>{try{localStorage.setItem(CL,JSON.stringify(estado()));sinSitio=false}catch{sinSitio=true}donde();cargados()};
const lleno=(c,t)=>{if(!t||!t.trim())return false;if(c==MED)return t!=L0;if(c==PROG)return t!='{}';const[a,k]=c.split('/'),r=ROB.find(x=>x.id==a),l=x=>x.replace(/\s/g,'');return!moldes(k,6).includes(l(t))&&(k=='r'||!moldes(k,r.t.length).includes(l(t)))};
const escrito=k=>{const c=R.id+'/'+k;return lleno(c,COD[c])?COD[c]:null};
/* ficheros con los que se ejecuta: los tuyos y, si falta la directa, la correcta para que la jacobiana se pueda practicar suelta */
const mios=()=>({cinematicaDirecta:escrito('d')||sol(R,'d'),cinematicaInversa:escrito('i')||'',jacobiana:escrito('j')||''});
let motor=null,motK='';const mot=()=>{const m=mios(),k=JSON.stringify(m);if(k!=motK){motK=k;motor=ML.crea(m)}return motor};
let motS=null,motSK='';const motSol=()=>{const k=R.id+L;if(k!=motSK){motSK=k;motS=ML.crea(Object.fromEntries(FIC.map(([a,n])=>[n,sol(R,a)])))}return motS};
const fila=a=>ML.mat(1,6,[0,1,2,3,4,5].map(i=>a[i]||0)),m44=T=>ML.mat(4,4,[0,1,2,3].flatMap(j=>[0,1,2,3].map(i=>T[i][j]))),a44=m=>[0,1,2,3].map(i=>[0,1,2,3].map(j=>m.d[j*4+i]));
/* ---------- formato, como lo pide robEval ---------- */
const forma=(v,n,ops,dice)=>{if(v&&v.t=='m'&&ops.includes(ML.dim(v)))return'';return Tx`<b>${n}</b> tiene que ser ${dice}, y la tuya es ${v&&v.t=='m'?'de '+ML.dim(v):Tx('una celda')}.`};
const prD=(M,Q)=>{const[T,p,e,m]=M('cinematicaDirecta',[fila(Q)],4);return{T,p,e,m,av:[forma(p,'posicionTCP',['3x1'],Tx('una columna de 3x1')),forma(e,'orientacionEulerTCP',['1x3','3x1'],Tx('un vector de 3 ángulos')),forma(m,'puntoMunyeca',['4x1','3x1'],Tx('una columna, [x; y; z; 1]'))]}};
const prI=(M,T)=>{const v=M('cinematicaInversa',[m44(T)],1)[0];return{v,av:v.t=='m'&&v.d.length==6?'':Tx`<b>q_deseada</b> tiene que tener 6 números (rellena con ceros), y tiene ${v.d.length}.`}};
const prJ=(M,Q,n)=>{const v=M('jacobiana',[fila(Q)],1)[0];return{v,av:forma(v,'J',['6x'+n],Tx('de 6 filas y con una columna por cada articulación que tenga el robot'))+(v.t=='m'&&v.r==6&&v.c!=n?Tx(' Mueve los deslizadores para ver cuáles hacen algo.'):'')}};
const lej=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i])),cerca=(a,b,t)=>lej(a,b)<t;
/* con Y = ±90 los Euler son ambiguos: vale la misma terna que da rot2euler o la misma orientación */
const eulOk=(e,T)=>angR(loc([0,0,0,...e]),T)<.05||euler(T).every((v,i)=>Math.abs(vuelta(v-e[i]))<.05);
const jOk=(d,J)=>J.cols.every((c,i)=>c.every((x,r)=>Math.abs(x-d[i*6+r])<(r<3&&R.t[i]!='P'?.1:.001)));
const alAzar=()=>SEIS.map(i=>{const n=Math.min(LIM(i),180);return -n+Math.random()*2*n}),azar=()=>alAzar().map(v=>+v.toFixed(1));
function evaluar(M,cuales){const N=50,r={N,d:[0,0,0],i:[0,0],j:0,e:{},ne:{d:0,i:0,j:0},av:{}},Qs=[...Array(N)].map(alAzar);
 /* como robEval: si el código da un error o devuelve algo de otro tamaño, esa posición cuenta como error de código y no suma nada */
 for(const k of cuales)for(let n=0;n<N;n++)try{const Q=Qs[n],J=jaco(R,Q),T=J.T.at(-1);
  if(k=='d'){const x=prD(M,Q);r.av.d=x.av.filter(Boolean);if(r.av.d.length){r.ne.d++;continue}if(cerca(x.p.d,J.pe,.05))r.d[0]++;if(eulOk(x.e.d,T))r.d[1]++;if(cerca(x.m.d.slice(0,3),J.mu,.05))r.d[2]++}
  if(k=='i'){const x=prI(M,T);r.av.i=[x.av].filter(Boolean);if(x.av){r.ne.i++;continue}const B=ref(R,x.v.d).at(-1);if(cerca(col(B,3),J.pe,.05))r.i[0]++;if(angR(B,T)<.05)r.i[1]++}
  if(k=='j'){const x=prJ(M,Q,R.t.length);r.av.j=[x.av].filter(Boolean);if(x.av){r.ne.j++;continue}if(jOk(x.v.d,J))r.j++}}catch(e){if(!(e instanceof ML.E))throw e;r.e[k]||=e;r.ne[k]++;if(e.message==Tx('El código tarda demasiado.')){r.ne[k]=N-n+r.ne[k]-1;break}}
 /* la fórmula de robEval. Lo que no está escrito cuenta 0 */
 r.nota=(4*(r.d[0]+r.d[1])/2+4.5*(r.i[0]+r.i[1])/2+r.j+.5*r.d[2])/N;
 return r}
/* la nota no mira los T intermedios: aquí se comparan sus ejes con los de cada motor */
function ejesTuyos(M){const n=R.t.length,Qs=[1,2,3,4,5,6].map(alAzar),res=[];let Ts;
 try{Ts=Qs.map(Q=>M('cinematicaDirecta',[fila(Q)],1)[0])}catch{return''}
 if(Ts.some(T=>T.t!='c'))return Tx('<p><b>T</b> no es una celda, así que no puedo revisar tus ejes.</p>');
 for(let i=1;i<n;i++){let des=0,fuera=0,dir=0,inv=true,falta=false;
  Qs.forEach((Q,k)=>{const m=Ts[k].d[i-1];if(!m||m.t!='m'||m.r!=4||m.c!=4){falta=true;return}const A=a44(m),J=jaco(R,Q),z=J.z[i],u=col(A,2),d=sub(col(A,3),J.p[i]);
   dir=Math.max(dir,Math.hypot(...cross(z,u)));if(dot(z,u)>0)inv=false;des=Math.max(des,Math.hypot(...d));fuera=Math.max(fuera,Math.hypot(...cross(d,z)))});
  const t=`<b>T{${i}}</b>`,qn='q'+(i+1);
  if(falta)res.push([1,Tx`${t} no tiene una matriz 4x4. Si la usas en la jacobiana, fallará.`,1]);
  else if(dir>1e-3)res.push([1,Tx`${t}: su Z no sigue el eje de ${qn}. En la jacobiana no puedes usar su columna 3 para ${qn}.`]);
  else if(inv)res.push([1,Tx`${t}: su Z va por el eje de ${qn}, pero al revés. En la jacobiana, la columna de ${qn} saldría con el signo cambiado.`]);
  else if(R.t[i]!='P'&&fuera>.05)res.push([1,Tx`${t} está fuera del eje de ${qn}, a ${f(fuera)} mm. En la jacobiana, ese punto da mal la columna de ${qn}.`]);
  else if(des>.05)res.push([0,Tx`${t} está desplazado respecto al de la solución, ${R.t[i]=='P'?Tx`pero ${qn} es prismática y solo importa la dirección`:Tx`pero sigue sobre el eje de ${qn}`}. Es válido.`])}
 if(!res.length)return Tx('<p><b class="ok">Tus ejes están bien: los orígenes y las Z coinciden con los de la solución.</b></p>');const mal=res.some(x=>x[0]);
 /* practicando solo se avisa, sin decir cuál es ni por qué; el CSS enseña una cosa o la otra según la pestaña */
 return Tx`<p class="s-pra">${res.some(x=>x[2])?Tx('<b class="bad">La directa está bien, pero a T le falta alguna matriz.</b> La nota no cuenta esto, pero en la jacobiana la necesitas.'):mal?Tx('<b class="bad">La directa está bien, pero algún eje no está bien puesto.</b> Búscalo en el dibujo de tu brazo. La nota no cuenta esto, pero en la jacobiana te daría problemas.'):Tx('<b class="ok">Tus ejes valen, aunque no son los mismos que los de la solución.</b>')}</p><div class="s-sol"><p><b class="${mal?'bad':'ok'}">${mal?Tx('La directa está bien, pero revisa los ejes:'):Tx('Tus ejes no son iguales que los de la solución, pero valen:')}</b></p><ul>${res.map(x=>`<li>${x[1]}</li>`).join('')}</ul><p>Los tienes numerados en el dibujo de tu brazo. La nota no cuenta esto.</p></div>`}
/*BRAZO*/
/*G3D*/
/* ---------- paneles ---------- */
const cab=(id,c,dentro)=>$(id).innerHTML='<thead><tr><th></th>'+c.map(x=>`<th>${x}</th>`).join('')+Tx('</tr></thead><tbody><tr><th>Actual</th>')+'<td class="num"></td>'.repeat(3)+`</tr><tr${dentro}</tr></tbody>`;
const caja=k=>Tx('><th>Deseada</th>')+[0,1,2].map(i=>`<td><input type="number" step="any" id="g-${k+i}" aria-label="${['X','Y','Z',Tx('giro X'),Tx('giro Y'),Tx('giro Z')][k+i]} deseada" value="0"></td>`).join('');
cab('t-mun',['X','Y','Z'],' id="md">');cab('t-tcp',['X','Y','Z'],caja(0));cab('t-eul',['giro X','giro Y','giro Z'],caja(3));
const pon3=(id,v)=>$(id).querySelectorAll('td.num').forEach((c,i)=>{if(i<3)c.textContent=f(v[i])});
function cuat(T){const w=Math.sqrt(Math.max(0,1+T[0][0]+T[1][1]+T[2][2]))/2;let v;
 if(w>1e-6)v=[T[2][1]-T[1][2],T[0][2]-T[2][0],T[1][0]-T[0][1]].map(x=>x/(4*w));
 else{const m=[0,1,2].reduce((a,b)=>T[b][b]>T[a][a]?b:a),x=Math.sqrt(Math.max(0,(1+T[m][m])/2));v=[0,1,2].map(j=>j==m?x:(T[m][j]+T[j][m])/(4*x))}
 const n=Math.hypot(...v);return{q:[w,...v],e:n<1e-9?[1,0,0]:v.map(x=>x/n),a:2*Math.atan2(n,w)/rad};}
function porque(J){const i=sel;if(i<0||modo!='sol')return'';if(!R.t[i])return Tx`q${i+1} no existe en este robot: moverla no cambia nada,\ny por eso su columna es todo ceros.\nEn tu J no pongas esta columna.`;const z=vec(J.z[i],2),c=J.cols[i],e='z'+i;
 if(R.t[i]=='P')return Tx`q${i+1} es prismática: no gira, empuja.\n\n${e} = ${z}\n\nv = ${e} = ${vec(c.slice(0,3),2)}\nw = (0, 0, 0)`;
 const v=c.slice(0,3),nul=Math.hypot(...v)<1e-6;
 return Tx`q${i+1} es un giro: v = cross(${e}, pe-p${i}) y w = ${e}.\n\n${e} = ${z}\np${i} = ${vec(J.p[i])}\npe = ${vec(J.pe)}\npe-p${i} = ${vec(sub(J.pe,J.p[i]))}\n\nv = ${vec(v)}\nw = ${z}`+(nul?Tx('\n\nv es cero porque el TCP está encima del propio eje: gira, pero no se desplaza.'):'')}
function pasos(T){const t=x=>f(x,2),at=(y,x)=>Math.atan2(y,x)/rad,b=at(T[1][0],T[0][0]),wx=T[0][3]-L[3]*C(b),wy=T[1][3]-L[3]*S(b),H=Math.hypot(L[1],L[2]),k=Math.max(-1,Math.min(1,(wx*wx+wy*wy-L[0]**2-H*H)/(2*L[0]*H))),
 q2=at(L[2],L[1])-Math.acos(k)/rad,vx=L[2]*C(q2)-L[1]*S(q2),vy=L[0]+L[2]*S(q2)+L[1]*C(q2),q1=vuelta(at(wy,wx)-at(vy,vx));
return Tx`Con la posición actual del robot:
x = ${vec(col(T,0),2)}   flecha roja
p = ${vec(col(T,3),1)}   TCP

q3 = pz = ${t(T[2][3])}
b  = q1+q2+q4 = atan2d(${t(T[1][0])}, ${t(T[0][0])}) = ${t(b)}
wx = ${t(wx)}   wy = ${t(wy)}
H  = ${t(H)}   k = ${f(k,4)}
q2 = atan2d(L3, L2) - acosd(k) = ${t(q2)}
vx = ${t(vx)}   vy = ${t(vy)}
q1 = atan2d(wy, wx) - atan2d(vy, vx) = ${t(q1)}
q4 = b - q1 - q2 = ${t(vuelta(b-q1-q2))}

Si q2 no es la del robot, es la otra solución del codo.`}
function todo(){const J=jaco(R,q),T=J.T.at(-1),E=cuat(T),n=6;
 q.forEach((v,i)=>{$('s-q'+(i+1)).value=v;const e=$('n-q'+(i+1));if(document.activeElement!=e||Math.abs(+e.value-v)>.01)e.value=f(v,2)});
 pon3('t-mun',J.mu);pon3('t-tcp',J.pe);pon3('t-eul',euler(T));
 const B=loc(des);$('md').innerHTML=Tx('<th>Deseada</th>')+(hay?sub(col(B,3),mul(B,INVM())):[0,0,0]).map(x=>`<td class="num">${f(x,1)}</td>`).join('');
 $('t-qua').innerHTML=Tx`<tbody><tr><th></th><th>x</th><th>y</th><th>z</th><th>Ángulo</th></tr><tr><th>Vector</th>${[...E.e.map(x=>f(x,2)),f(E.a,1)].map(x=>`<td class="num">${x}</td>`).join('')}</tr><tr><th>Cuaternión</th>${E.q.map(x=>`<td class="num">${f(x,4)}</td>`).join('')}</tr></tbody>`;
 $('tj').querySelectorAll('td').forEach((c,k)=>{const i=k%n,r=Math.floor(k/n);c.textContent=f(J.cols[i]?.[r]??0,r<3&&R.t[i]!='P'?1:2);c.className=i==sel?'on':''});
 for(let i=0;i<n;i++)$('b-j'+i).setAttribute('aria-pressed',i==sel);
 $('why').textContent=porque(J);if($('paso'))$('paso').textContent=pasos(T);pintar()}
/* la muñeca está fija respecto al TCP: su vector en ejes del TCP */
const INVM=()=>{const J=jaco(R,R.lim.map(()=>0)),T=J.T.at(-1),v=sub(J.pe,J.mu);return[[dot(col(T,0),v)],[dot(col(T,1),v)],[dot(col(T,2),v)],[0]]};
/* ---------- editor ---------- */
$('fics').innerHTML=FIC.map(([k,n,t])=>`<button role="tab" id="f-${k}" data-f="${k}">${t}</button>`).join('');
$('tec').innerHTML=['(',')','{','}','[',']',';',',','=','*',"'",':','%'].map((c,i)=>`<button data-c="${i}" id="t-${i}">${html(c)}</button>`).join('');
const cod=$('cod');
function lineas(){const n=cod.value.split('\n').length;$('num').innerHTML=[...Array(n)].map((_,i)=>i+1==malLinea?`<b>${i+1}</b>`:i+1).join('\n');$('num').scrollTop=cod.scrollTop}
cod.addEventListener('scroll',()=>$('num').scrollTop=cod.scrollTop);
let espera=0;/* el dibujo se rehace cuando paras de escribir */
let ultT=null;const ponCero=()=>{if(ultT&&(ultT.id!=R.id||DHT[R.id]||FIC.some(([k])=>escrito(k))))ultT=null;$('b-cero').textContent=ultT?Tx('Recuperar los tres'):Tx('Todo el robot de cero')};
const cambia=()=>{const c=R.id+'/'+fic;if(!lleno(c,COD[c]))suelta(c);COD[c]=cod.value;ponCero();toca(c);malLinea=0;ult=null;$('b-vac').textContent=Tx('Empezar de cero');lineas();guarda();if(fic=='d'){if(document.activeElement==cod)diceDH(DHT[R.id]||vaciaDH());clearTimeout(espera);espera=setTimeout(pintar,250)}};
cod.addEventListener('input',cambia);
$('tec').addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()});
$('tec').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cod.focus();cod.setRangeText(b.textContent,cod.selectionStart,cod.selectionEnd,'end');cambia()});
function editor(){chuVa();ponCero();cod.value=COD[R.id+'/'+fic]??plan(R,fic);malLinea=0;ult=null;$('b-vac').textContent=Tx('Empezar de cero');cod.scrollTop=cod.scrollLeft=0;lineas();otra();
 FIC.forEach(([k])=>$('f-'+k).setAttribute('aria-selected',k==fic));$('m-pra').setAttribute('aria-selected',modo=='pra');$('m-sol').setAttribute('aria-selected',modo=='sol');$('sal').classList.toggle('sol',modo=='sol');$('me-s').hidden=modo!='sol';$('b-pis').hidden=modo=='sol';sinPis();pintaDH();explica()}
function explica(){const e=$('exp');if(modo!='sol'){e.innerHTML='';e.hidden=true;return}e.hidden=false;const n=R.t.length;
 const cods=Tx`<h3>Código correcto</h3><pre id="k-sol">${html(sol(R,fic))}</pre><div class="row acc"><button id="b-cop">Copiar</button><button id="b-ves">Evaluar la solución</button></div><p id="r-ves" aria-live="polite"></p>`;
 e.innerHTML=fic=='d'?Tx`<p>Este robot tiene <b>${n} articulaciones</b>: ${[...R.t].map((t,i)=>`q${i+1} ${t=='P'?Tx('prismática'):Tx('de giro')}`).join(', ')}.${n<6?Tx` ${n==5?Tx('La q6 no hace'):Tx`${n==4?Tx("Las q5 y q6"):Tx("De q4 a q6")} no hacen`} nada: están para que lo descubras.`:''}</p><h3>Tabla DH</h3><div class="scroll"><table id="tdh"><thead><tr><th>Paso</th><th>θ</th><th>d</th><th>a</th><th>α</th><th>Por qué</th></tr></thead><tbody>${R.tb.map((r,i)=>`<tr><th>${i<n?i+'-'+(i+1):n+'-TCP'}</th>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p>${R.no}${R.tb.some(r=>r.join().includes('l1'))?Tx(' En este código l1, l2… son los d1, d2… del título.'):''}</p>${cods}`
 :fic=='i'?Tx`<h3>Cómo se saca</h3><ol>${R.inv.map(x=>`<li>${x}</li>`).join('')}</ol>${R.ex?'<div class="pan" style="margin-bottom:14px"><pre id="paso" class="num"></pre></div>':''}${cods}`
 :Tx`<h3>Cómo se saca</h3><ol>${[...R.t].map((t,i)=>t=='P'?Tx`<li>q${i+1} es <b>prismática</b>: arriba va su eje, z${i}, y abajo ceros.</li>`:Tx`<li>q${i+1} <b>gira</b>: arriba va <code>cross(z${i}, pe-p${i})</code> y abajo su eje, z${i}.</li>`).join('')}</ol><p>Cada z${'<sub>i</sub>'} es la columna 3 de T{i}, y cada p${'<sub>i</sub>'} la columna 4. z0 y p0 son los de la base. Para ver las cuentas con números, pulsa una articulación en la tabla «Jacobiana» de arriba.</p>${cods}`}
$('exp').addEventListener('click',async e=>{const b=e.target;if(b.id=='b-cop'){try{await navigator.clipboard.writeText($('k-sol').textContent);b.textContent=Tx('Copiado')}catch{getSelection().selectAllChildren($('k-sol'));b.textContent=Tx('Seleccionado: usa Copiar')}setTimeout(()=>b.textContent=Tx('Copiar'),1800)}
 if(b.id=='b-ves'){const r=evaluar(motSol(),['d','i','j']);$('r-ves').innerHTML=Object.keys(r.e).length?Tx('La solución ha dado un error.'):Tx`Directa ${Math.min(...r.d)}/${r.N}, inversa ${Math.min(...r.i)}/${r.N} y jacobiana ${r.j}/${r.N}.`}});
const errH=(e,k)=>{const n=FIC.find(x=>x[0]==k);const otro=e.fichero&&e.fichero!=n[1];if(!otro&&k==fic){malLinea=e.linea||0;lineas()}return Tx`<p class="err"><b>${Tx(n[2])}: error en la línea ${e.linea}${otro?Tx(' de ')+html(e.fichero):''}.</b> ${html(e.message)}</p>`};
/* la ventana de la nota, con los mismos apartados que robEval. SIMP: modo simplificado, sin ventana y con la tabla debajo del editor */
let SIMP=false,notaM='';const cierraNota=()=>{if($('nota').hidden)return;const f=$('nota').contains(document.activeElement);$('nota').hidden=true;if(f)$(RAP.on?'rb-eva':'b-eva').focus({preventScroll:true})},verNota=h=>{$('nota-c').innerHTML=h;$('nota').hidden=false;$('nota').scrollTop=0;$('nota-x').focus({preventScroll:true})};
function abreNota(fi,r,cu,nt,cn){const td=(x,k,bien)=>cu.includes(k)?`<td class="${bien?'ok':'bad'}">${x}/${r.N}</td>`:Tx('<td>sin escribir</td>');
 notaM=`<table><tbody><tr><th colspan="2" class="gr">${Tx('Aciertos')}</th></tr>${fi.map(([n,x,k])=>`<tr><th>${n}</th>${td(x,k,x==r.N)}</tr>`).join('')}<tr><th colspan="2" class="gr">${Tx('Errores de código')}</th></tr>${[['d',Tx('Directa')],['i',Tx('Inversa')],['j',Tx('Jacobiana')]].map(([k,n])=>`<tr><th>${n}</th>${td(r.ne[k],k,!r.ne[k])}</tr>`).join('')}</tbody></table><p class="nn">${Tx('NOTA')} <b class="${cn}">${nt}</b></p><p class="fo">${Tx('Nota = directa × 0.4 + inversa × 0.45 + jacobiana × 0.1 + muñeca × 0.05')}${cu.length<3?'<br>'+Tx('Lo que no has escrito cuenta 0.'):''}</p>`;verNota(notaM)}
$('nota-x').onclick=cierraNota;document.addEventListener('keydown',e=>{if(e.key=='Escape')cierraNota()});document.addEventListener('pointerdown',e=>{if(!e.target.closest('#nota'))cierraNota()});
$('sal').addEventListener('click',e=>{if(e.target.id=='b-nota')verNota(notaM)});
const ponSimp=()=>$('b-simp').setAttribute('aria-checked',SIMP);$('b-simp').onclick=()=>{SIMP=!SIMP;ponSimp();cierraNota();if($('sal').querySelector('.nt'))$('sal').innerHTML='';if(rRes)tablaR();guarda()};
$('b-eva').onclick=()=>{evalua();baja_($('sal'),'nearest')};
function evalua(){cierraNota();malLinea=0;lineas();const cu=FIC.map(x=>x[0]).filter(escrito);if(!cu.length){$('sal').innerHTML=Tx('<p>Todavía no has escrito nada para este robot. Cambia el código del editor y vuelve a evaluar.</p>');return}
 const r=evaluar(mot(),cu);apunta(r,cu);const m=(x,k)=>!cu.includes(k)?Tx('<td>sin escribir</td>'):r.ne[k]==r.N&&r.e[k]?Tx('<td class="bad">error</td>'):`<td class="${x==r.N?'ok':'bad'}">${x}/${r.N}</td>`;
 const fi=[[Tx('Directa: posición'),r.d[0],'d'],[Tx('Directa: orientación'),r.d[1],'d'],[Tx('Directa: muñeca'),r.d[2],'d'],[Tx('Inversa: posición'),r.i[0],'i'],[Tx('Inversa: orientación'),r.i[1],'i'],[Tx('Jacobiana'),r.j,'j']],nt=f(r.nota,2),cn=r.nota>9.999?'ok':r.nota<5?'bad':'';
 if(!SIMP)abreNota(fi,r,cu,nt,cn);
 $('sal').innerHTML=(SIMP?`<table><tbody>${fi.map(([n,x,k])=>`<tr><th>${n}</th>${m(x,k)}</tr>`).join('')}<tr class="nt"><th>${Tx('Nota')}</th><td class="${cn}">${nt} / 10</td></tr></tbody></table>`:`<p class="nt">${Tx('Nota')}: <b class="${cn}">${nt} / 10</b> <button id="b-nota">${Tx('Ver los resultados')}</button></p>`)
 +cu.map(k=>r.e[k]?errH(r.e[k],k):(r.av[k]||[]).map(a=>`<p class="err">${a}</p>`).join('')).join('')+(cu.includes('d')&&!r.e.d&&r.d.every(x=>x==r.N)?ejesTuyos(mot()):'')+(cu.includes('j')&&!cu.includes('d')?Tx('<p>Como no has escrito la directa, la jacobiana se ha probado con la correcta.</p>'):'')}
$('b-pru').onclick=()=>{prueba();baja_($('sal'),'nearest')};
function prueba(){malLinea=0;lineas();const S_=$('sal');if(!escrito(fic)){S_.innerHTML=Tx('<p>Todavía no has escrito nada en este fichero.</p>');return}
 const J=jaco(R,q),T=J.T.at(-1),M=mot(),bien=o=>o?Tx('<td class="ok">bien</td>'):Tx('<td class="bad">mal</td>'),vs=v=>v&&v.t=='m'?html(v.d.slice(0,3).map(x=>f(x)).join(', ')):'—';
 try{if(fic=='d'){const x=prD(M,q),r=(n,v,c,o)=>`<tr><th>${n}</th><td>${vs(v)}</td><td>${c.map(y=>f(y)).join(', ')}</td>${bien(o)}</tr>`;
  S_.innerHTML=Tx`<table><thead><tr><th></th><th>Tuyo</th><th>Correcto</th><th></th></tr></thead><tbody>${r('TCP',x.p,J.pe,!x.av[0]&&cerca(x.p.d,J.pe,.05))}${r('Euler',x.e,euler(T),!x.av[1]&&eulOk(x.e.d,T))}${r(Tx('Muñeca'),x.m,J.mu,!x.av[2]&&cerca(x.m.d.slice(0,3),J.mu,.05))}</tbody></table>`+x.av.filter(Boolean).map(a=>`<p class="err">${a}</p>`).join('')}
 else if(fic=='j'){const x=prJ(M,q,R.t.length);S_.innerHTML=x.av?`<p class="err">${x.av}</p>`:Tx`<table><thead><tr><th>Tu J</th>${J.cols.map((_,i)=>`<th>q${i+1}</th>`).join('')}</tr></thead><tbody>${['vx','vy','vz','wx','wy','wz'].map((n,r)=>`<tr><th>${n}</th>${J.cols.map((c,i)=>{const v=x.v.d[i*6+r],p=r<3&&R.t[i]!='P';return`<td class="${Math.abs(v-c[r])<(p?.1:.001)?'':'bad'}">${f(v,p?1:2)}</td>`}).join('')}</tr>`).join('')}</tbody></table><p>${jOk(x.v.d,J)?Tx('<b class="ok">Está bien.</b>'):Tx('En rojo, lo que no coincide con la tabla «Jacobiana» de arriba.')}</p>`}
 else{const x=prI(M,T);if(x.av){S_.innerHTML=`<p class="err">${x.av}</p>`;return}const B=ref(R,x.v.d).at(-1),a=lej(col(B,3),J.pe),g=angR(B,T);
  S_.innerHTML=Tx`<table><thead><tr><th></th>${q.map((_,i)=>`<th>q${i+1}</th>`).join('')}</tr></thead><tbody><tr><th>Tuyos</th>${q.map((_,i)=>`<td>${f(x.v.d[i])}</td>`).join('')}</tr><tr><th>Robot</th>${q.map(v=>`<td>${f(v)}</td>`).join('')}</tr></tbody></table><p>${a<.05&&g<.05?Tx('<b class="ok">Está bien.</b> Con tus ángulos el TCP cae en el mismo sitio. Si son distintos de los del robot, es otra solución válida.'):Tx`<b class="bad">No llega.</b> Con tus ángulos el TCP queda a ${f(a)} mm y ${f(g)}°.`}</p>`}
 }catch(e){if(!(e instanceof ML.E))throw e;S_.innerHTML=errH(e,fic)}}
$('b-vac').onclick=()=>{const k=R.id+'/'+fic;if(ult!=null){const u=ult;COD[k]=u;toca(k);editor();guarda();pintar();return}const u=cod.value;delete COD[k];toca(k);editor();ult=u;$('b-vac').textContent=Tx('Deshacer');$('sal').innerHTML='';guarda();pintar()};
/* vacía de una vez los tres ficheros y la tabla DH del robot abierto. Se puede deshacer mientras no escribas nada nuevo en él. El progreso no se toca */
const cierraSeg=()=>{if($('seg').hidden)return;const f=$('seg').contains(document.activeElement);$('seg').hidden=true;if(f)$('b-cero').focus({preventScroll:true})};
$('seg-no').onclick=cierraSeg;$('seg-si').onclick=()=>{cierraSeg();aCero()};document.addEventListener('keydown',e=>{if(e.key=='Escape')cierraSeg()});document.addEventListener('pointerdown',e=>{if(!e.target.closest('#seg'))cierraSeg()});
/* antes de vaciar pregunta. Para recuperar, o si no hay nada que vaciar, no hace falta */
$('b-cero').onclick=()=>{cierraNota();if(ultT||!FIC.some(([k])=>escrito(k))&&!DHT[R.id]){aCero();return}$('seg').hidden=false;$('seg-no').focus({preventScroll:true})};
function aCero(){const ks=FIC.map(([k])=>R.id+'/'+k),u=ultT;
 if(u){for(const k of ks){if(u.cod[k]!=null)COD[k]=u.cod[k];toca(k)}if(u.dh)DHT[R.id]=u.dh;ultT=null}
 else{if(!FIC.some(([k])=>escrito(k))&&!DHT[R.id]){$('sal').innerHTML=Tx('<p>Este robot ya está de cero.</p>');return}
  const cod=Object.fromEntries(ks.map(k=>[k,COD[k]])),dh=DHT[R.id];for(const k of ks){delete COD[k];toca(k)}delete DHT[R.id];ultT={id:R.id,cod,dh}}
 editor();$('sal').innerHTML='';guarda();pintar()}
$('fics').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){fic=b.dataset.f;$('sal').innerHTML='';editor();guarda();todo()}});
const ponModo=m=>{modo=m;if(m=='sol'&&!hechoTodo(R)&&!pro().v){pro().v=1;toca(PROG)}editor();guarda();todo()};$('m-pra').onclick=()=>ponModo('pra');$('m-sol').onclick=()=>ponModo('sol');
/* lo que tapan la barra de arriba y, si va en fila, el índice, cuando se quedan quietos */
const fijo=e=>getComputedStyle(e).position=='sticky',quieto=con=>(fijo($('fija'))?$('fija').offsetHeight:0)+(con&&!$('p-apr').hidden&&fijo($('ap-t'))&&getComputedStyle($('ap-t')).flexDirection!='column'?$('ap-t').offsetHeight:0);
const mideFijo=()=>document.documentElement.style.setProperty('--fij',quieto(false)+'px');const mideFila=()=>document.documentElement.style.setProperty('--tapa',quieto(true)+'px');
{const o=new ResizeObserver(()=>{mideFijo();mideFila()});o.observe($('fija'));o.observe($('ap-t'));addEventListener('resize',()=>{mideFijo();mideFila()})}
const baja_=(e,block='start')=>e.scrollIntoView({block,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('b-ir').onclick=()=>baja_($('sec-k'));
/* ---------- guardar: en este navegador siempre; en tu cuenta, si la página está en Claude; y en un archivo ---------- */
const CLAVES=[...ROB.flatMap(r=>FIC.map(([k])=>r.id+'/'+k)),...EJS.map(e=>e.id+'/r'),MED,PROG],nube={col:null,lista:false,cola:new Set(),ya:false,leyendo:false,mal:false,reloj:0,fallos:0};
const texto=c=>c==MED?L.join(' '):c==PROG?JSON.stringify(PRO):COD[c]??'';
const pon=(c,t)=>{if(c==PROG){try{juntaPro(JSON.parse(t)||{})}catch{}hayFav();progreso();progresoR();pintaEjs();pintaRobs()}else if(c==MED){const v=t.trim().split(/\s+/).map(Number);if(v.length==4&&v.every(x=>x>=0&&x<=2000))v.forEach((x,i)=>{L[i]=x;$('m-L'+(i+1)).value=x})}else if(t)COD[c]=t;else delete COD[c]};
function toca(c){FE[c]=Date.now();nube.cola.add(c);programa(1200)}
function programa(ms){clearTimeout(nube.reloj);if(nube.col)nube.reloj=setTimeout(vacia,ms)}
function donde(){$('sinsit').hidden=!sinSitio||!!nube.col;$('donde').textContent=nube.col&&nube.lista&&!nube.mal?(nube.cola.size?Tx('Guardando…'):Tx('Todo guardado: lo tendrás también si abres esta página en otro dispositivo.'))
 :sinSitio?Tx('Este navegador no guarda nada al cerrar la página: pulsa «Guardar» antes de salir.')
 :nube.mal?Tx('Ahora mismo no se puede guardar en tu cuenta, pero está guardado en este navegador.'):Tx('Lo que escribas se guarda solo, en este navegador.')}
function otra(){$('otra').hidden=!COP[R.id+'/'+fic]}
function refresca(cs){if(cs.has(rc())){editorR();$('rsal').innerHTML='';if(RAP.on)calcula(true)}else otraR();if(cs.has(MED)){$('tit').textContent=R.tit();explica();todo()}if(cs.has(R.id+'/'+fic))editor();else otra();if([...cs].some(c=>c.startsWith(R.id+'/')))pintar();guarda()}
/* sube lo pendiente, de uno en uno */
async function vacia(){if(nube.ya||!nube.col||!nube.lista)return;nube.ya=true;
 try{for(const c of[...nube.cola]){const t=FE[c]||=Date.now();await nube.col.doc(c.replace('/','_')).set({c:texto(c),t});SB[c]=t;if(FE[c]==t)nube.cola.delete(c)}nube.mal=false;nube.fallos=0}
 catch(e){nube.mal=true;if(e?.code!='unavailable'&&e?.code!='resource_exhausted')nube.col=null}
 nube.ya=false;guarda();if(nube.cola.size&&nube.col&&(!nube.mal||nube.fallos++<4))programa(nube.mal?8000:1200)}
/* junta lo de tu cuenta con lo de aquí: gana lo último que escribiste y, si las dos cosas habían cambiado, la otra no se pierde */
async function sincro(){if(!nube.col||nube.leyendo)return;nube.leyendo=true;
 try{const s=await nube.col.get();for(const d of s.docs){const m=/^inv-(\d{4})_[dij]$/.exec(d.id);if(m&&d.data()?.c?.trim())mete(+m[1])}hayFav();pintaRobs();const hay=new Map(s.docs.map(d=>[d.id,d.data()])),cs=new Set();
  for(const c of CLAVES){const r=hay.get(c.replace('/','_')),t=texto(c),l=FE[c]||(lleno(c,t)?1:0),b=SB[c]||0;
   if(!r||typeof r.c!='string'||!(r.t>0)){if(l)nube.cola.add(c);continue}
   if(r.c==t){FE[c]=SB[c]=r.t;nube.cola.delete(c);continue}
   if(r.t>b){if(r.t>=l){if(l>b&&c!=MED&&c!=PROG&&lleno(c,t))COP[c]=t;pon(c,r.c);FE[c]=SB[c]=r.t;nube.cola.delete(c)}
    else{if(c==PROG)pon(c,r.c);else if(c!=MED&&lleno(c,r.c))COP[c]=r.c;SB[c]=r.t;nube.cola.add(c)}cs.add(c)}
   else if(l>r.t)nube.cola.add(c)}
  nube.lista=!s.metadata?.fromCache;nube.mal=false;if(cs.size)refresca(cs)}
 catch(e){nube.mal=true;if(e?.code!='unavailable'&&e?.code!='resource_exhausted')nube.col=null}
 nube.leyendo=false;donde();vacia()}
let baja=null;
async function conecta(){if(!window.claude?.use)return;window.claude.use('downloads').then(d=>baja=d).catch(()=>{});
 try{const[db,us]=await Promise.all([window.claude.use('db'),window.claude.use('user')]),id=db&&us&&await us.id();if(!id)return;nube.col=db.collection('data/users/'+id);await sincro()}catch{nube.col=null;donde()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(nube.reloj);vacia()}else sincro()});
/* archivo de texto: una línea «%PROGRESO» con lo que no es código (notas, tablas DH y respuestas del test) y una línea %=== … (robot/fichero) === delante de cada código. Las versiones anteriores a la 1.20 se saltan la primera */
const LPRO=/^%PROGRESO (\{.*\})[ \t]*$/m,TROZO=/^%=== .*\(([a-z0-9-]+\/[dijLr])\) ===[ \t]*$/m,nom=c=>{const[a,k]=c.split('/');return c==MED?Tx('medidas del examen'):k=='r'?'RAPID, '+EJS.find(e=>e.id==a).n:ROB.find(r=>r.id==a).n+' '+Tx(FIC.find(x=>x[0]==k)[2]).toLowerCase()};
const enTexto=()=>{const cs=CLAVES.filter(c=>c!=PROG&&lleno(c,texto(c))),pro=Object.fromEntries(Object.entries(PRO).filter(([,p])=>p.h||p.m||p.t||p.p||p.v||p.f?.[0])),dh=Object.fromEntries(Object.entries(DHT).filter(([,d])=>d.f.flat().some(x=>x.trim()))),o={};
 if(Object.keys(pro).length)o.pro=pro;if(Object.keys(dh).length)o.dht=dh;if(Object.keys(APRE.TST).length)o.tst=APRE.TST;const hay=Object.keys(o).length;
 return cs.length||hay?Tx('% Tu progreso del simulador de robots. Para recuperarlo, abre los ajustes y pulsa «Cargar».\n% No cambies las líneas que empiezan por %=== ni la de %PROGRESO.\n\n')+(hay?'%PROGRESO '+JSON.stringify(o)+'\n\n':'')+cs.map(c=>`%=== ${nom(c)} (${c}) ===\n${texto(c).trimEnd()}\n`).join('\n'):''};
/* lo que no es código. El archivo puede venir de otra persona, así que solo se aceptan números y los nombres que existen. Se junta con lo que ya hay: nada se pierde */
const numeros=v=>typeof v=='number'?(Number.isFinite(v)?v:undefined):v===true?1:Array.isArray(v)?v.slice(0,4).map(x=>+x||0):v&&typeof v=='object'?Object.fromEntries(Object.entries(v).filter(([k])=>/^[a-z]$/.test(k)).map(([k,x])=>[k,numeros(x)]).filter(([,x])=>x!==undefined)):undefined;
const ponDHT=(d,si=()=>true)=>{for(const[k,v]of Object.entries(d||{}))if(si(k)&&Array.isArray(v?.f)&&v.f.length==7&&v.f.every(r=>Array.isArray(r)&&r.length==4))DHT[k]={f:v.f.map(r=>r.map(String)),m:String(v.m),l:String(v.l)}},ponTST=o=>{if(o&&typeof o=='object')for(const k in o)if(APRE.PRG[k]&&[0,1,2,3].includes(o[k]))APRE.TST[k]=o[k]};
function cargaPro(o){if(!o||typeof o!='object')return false;const antes=JSON.stringify([PRO,DHT,APRE.TST]),pro={};
 for(const[id,b]of Object.entries(o.pro&&typeof o.pro=='object'?o.pro:{})){const n=/^[a-z][a-z0-9-]*$/.test(id)&&b&&typeof b=='object'&&!Array.isArray(b)&&numeros(b);if(!n)continue;for(const c of'hmts')if(n[c]!=null&&typeof n[c]!='object')delete n[c];for(const c of'pvnx')if(typeof n[c]=='object')delete n[c];if(!Array.isArray(n.f))delete n.f;/* lo que cargas a propósito vuelve aunque lo hubieras borrado */if(PRO[id]){if(PRO[id].x)n.x=PRO[id].x;else delete n.x}pro[id]=n}
 juntaPro(pro);hayFav();ponDHT(o.dht,k=>ROB.some(r=>r.id==k));ponTST(o.tst);if(JSON.stringify([PRO,DHT,APRE.TST])==antes)return false;
 toca(PROG);progreso();progresoR();pintaRobs();pintaEjs();pintaDH();if(AP=='t')APRE.pintaAp('t');return true}
function dice(t,copiar){$('gmsg').textContent=t;$('b-copt').hidden=!copiar}
$('b-gar').onclick=async()=>{const t=enTexto(),n='progreso_robots.txt';if(!t){dice(Tx('Todavía no hay nada que guardar.'));return}
 if(!window.claude?.use){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);dice(Tx('Busca ')+n+Tx(' en tus descargas.'));return}
 if(!baja){dice(Tx('Aquí no se pueden guardar archivos. Copia el texto y pégalo en una nota.'),true);return}
 try{await baja.save({filename:n,data:t});dice(Tx('Guardado como ')+n+'.')}catch(e){if(e?.code=='declined')dice(Tx('No se ha guardado.'));else if(e?.code=='rate_limited')dice(Tx('Espera un momento y vuelve a pulsar.'));else dice(Tx('Esta app no deja guardar archivos. Copia el texto y pégalo en una nota, o abre el simulador en el navegador.'),true)}};
$('b-copt').onclick=async()=>{try{await navigator.clipboard.writeText(enTexto());dice(Tx('Copiado. Para recuperarlo, pégalo entero en el editor.'))}catch{dice(Tx('No se ha podido copiar.'))}};
const esMod=t=>/^\s*(%%%[^]*?%%%\s*)?(!.*\n\s*)*module\b/i.test(t);
/* de qué fichero es un .m suelto: por el nombre de su primera función o, si no, por el del archivo */
const cual=(t,n)=>{const m=/^[ \t]*function\b([^\n(]*(?:\([^\n)]*\))?[^\n(]*)/m.exec(t.replace(/\.\.\.[^\n]*\n/g,' '));if(!m)return null;const f=x=>/directa/i.test(x)?'d':/inversa/i.test(x)?'i':/jacob/i.test(x)?'j':null;return f(m[1].split('=').pop())||f(n)};
function carga(as){const fs=[],no=[];let pro=false,visto=false;
 for(let[t,n]of as){t=t.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');const lp=LPRO.exec(t);for(const m of t.matchAll(/^%=== .*\(inv-(\d{4})\/[dij]\) ===/gm))mete(+m[1]);pintaRobs();const p=t.split(TROZO),cs=new Map();for(let i=1;i<p.length;i+=2)if(CLAVES.includes(p[i])&&p[i+1].trim())cs.set(p[i],p[i+1].trim());
  let o=null;if(lp){try{o=JSON.parse(lp[1])}catch{}if(o){visto=true;if(cargaPro(o))pro=true}}
  /* un .m suelto va al robot abierto. Un .mod, al ejercicio de su nombre o, si no lo dice, al abierto */
  if(p.length<3&&!lp){if(esMod(t)){const e=/^ejercicio_([a-z])\.mod/i.exec(n);cs.set((e&&EJS.find(x=>x.id=='rap-'+e[1].toLowerCase())||EJ).id+'/r',t.replace(/^\s*%%%[^]*?%%%\s*/,'').trim())}else{const k=cual(t,n);if(k)cs.set(R.id+'/'+k,t.trim())}}if(cs.size)fs.push([n,cs,p.length>2]);else if(!o)no.push(n)}
 const mal=no.length?(as.length>1?Tx('No he reconocido ')+no.join(', ')+'.':Tx('No reconozco ese archivo. Tiene que ser uno guardado aquí, un .m con la función cinematicaDirecta, cinematicaInversa o jacobiana, o un .mod de RAPID.')):'';
 if(!fs.length&&!visto){dice(mal);return}
 const nuevos=new Set();
 for(const[n,cs,p]of fs){const e={n,cs:{},p:p||undefined};
  for(const[c,x]of cs){const a=texto(c),de=CAR.find(f=>f.cs[c]),v=de?.cs[c],igual=a.trim()==x,intacto=v&&a.trim()==v[1];
   if(igual&&c==MED&&!v)continue;
   /* si lo que hay viene de otro archivo y no lo has tocado, «antes» es lo que había antes de aquel */
   const antes=intacto?v[0]:igual?COP[c]||'':c==MED||lleno(c,a)?a:'';
   /* lo que venía de un archivo de progreso es trabajo del usuario: se guarda como la otra versión aunque no lo haya tocado */
   if(!igual){if(c!=MED&&lleno(c,a)&&(!intacto||de.p))COP[c]=a;pon(c,x);toca(c);nuevos.add(c)}
   suelta(c);e.cs[c]=[antes,x]}
  if(Object.keys(e.cs).length)CAR.unshift(e)}
 const mio=[...nuevos].filter(c=>c.startsWith(R.id+'/')&&c!=MED);if(mio.length&&!mio.includes(R.id+'/'+fic))fic=mio[0].slice(-1);
 $('sal').innerHTML='';refresca(nuevos);const lis=[...(pro?[Tx('tu progreso')]:[]),...(nuevos.size>4?[nuevos.size+Tx(' códigos')]:[...nuevos].map(nom))];dice((lis.length?Tx('Cargado: ')+lis.join(', ')+'.':Tx('Ya tenías todo lo que hay ahí.'))+(mal?' '+mal:''))}
/* la lista de archivos cargados. Uno deja de salir cuando ya no queda nada suyo: lo has vaciado o has cargado otro encima */
const suelta=c=>{CAR.forEach(f=>delete f.cs[c]);CAR=CAR.filter(f=>Object.keys(f.cs).length)},queda=f=>Object.keys(f.cs).filter(c=>c==MED?texto(c)==f.cs[c][1]:lleno(c,texto(c)));
function cargados(){const h=CAR.map((f,i)=>{const cs=queda(f);return cs.length?Tx`<li><span>${html(f.n)}<br><small>${cs.length>3?cs.length+Tx(' códigos'):cs.map(nom).join(', ')}</small></span><button data-q="${i}" aria-label="Quitar ${html(f.n)}">Quitar</button></li>`:''}).join('');pinTexto('cargados',h&&Tx`<p>Código que has cargado</p><ul>${h}</ul>`)}
/* quitar un archivo deja cada código como estaba antes de cargarlo. Si lo habías cambiado después, tus cambios quedan en «Hay otra versión» */
function quita(i){const f=CAR[i];if(!f)return;const cs=new Set(queda(f));let vuelve=false,tuyos=false;
 for(const c of cs){const[a,x]=f.cs[c],t=texto(c),tr=t.trim();
  if(c!=MED&&tr!=x&&tr!=a.trim()){COP[c]=t;tuyos=true}else if(COP[c]&&[x,a.trim()].includes(COP[c].trim()))delete COP[c];
  if(c!=MED&&a)vuelve=true;if(tr!=a.trim()){pon(c,a);toca(c)}}
 CAR.splice(i,1);$('sal').innerHTML='';refresca(cs);dice(Tx`Quitado: ${f.n}.${vuelve?Tx(' Vuelve el código que tenías antes.'):''}${tuyos?Tx(' Lo que cambiaste después de cargarlo no se pierde: está en «Cambiar a esa», debajo del editor.'):''}`);$('b-car').focus({preventScroll:true})}
$('cargados').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b)quita(+b.dataset.q)});
$('b-car').onclick=()=>$('i-car').click();
/* MATLAB antiguo guarda las tildes en windows-1252 */
const lee1=async a=>{const b=await a.arrayBuffer();try{return new TextDecoder('utf-8',{fatal:true}).decode(b)}catch{return new TextDecoder('windows-1252').decode(b)}};
$('i-car').onchange=async e=>{const as=[...e.target.files];e.target.value='';if(!as.length)return;if(as.some(a=>a.size>2e6)){dice(Tx('Ese archivo es demasiado grande para ser código.'));return}try{carga(await Promise.all(as.map(async a=>[await lee1(a),a.name])))}catch{dice(Tx('No se ha podido leer el archivo.'))}};
cod.addEventListener('paste',e=>{const t=e.clipboardData?.getData('text')||'';if(TROZO.test(t)||LPRO.test(t)){e.preventDefault();verAj();carga([[t,Tx('Texto pegado')]])}});
$('b-otra').onclick=()=>{const c=R.id+'/'+fic,a=COD[c]??'',b=COP[c];if(lleno(c,a))COP[c]=a;else delete COP[c];pon(c,b);toca(c);editor();guarda();pintar()};
$('b-quita').onclick=()=>{delete COP[R.id+'/'+fic];otra();guarda()};
/* ---------- robot elegido ---------- */
$('ms').innerHTML=['L1, columna','L2, subida','L3, adelante','L4, tramo final'].map((t,i)=>Tx`<label>${t} (mm)<input type="number" inputmode="numeric" id="m-L${i+1}" min="0" max="2000" step="10" value="${L[i]}"></label>`).join('');
function elige(r){R=r;const g=grupo(r);if(g!='ex'&&!ABRE.has(g)||ROB.some(x=>!$('r-'+x.id))){ABRE.add(g);pintaRobs()}q=SEIS.map(()=>0);sel=-1;hay=false;des=[0,0,0,0,0,0];anim++;for(let i=0;i<6;i++)$('g-'+i).value=0;pintaRobot()}
function pintaRobot(){cierraNota();cierraSeg();$('msg').textContent='';$('sal').innerHTML='';
 ROB.forEach(x=>$('r-'+x.id).setAttribute('aria-selected',x==R));aLaVista($('r-'+R.id));
 $('tit').textContent=R.tit();$('tk').textContent=Tx('Tu código: ')+R.n;$('sec-m').hidden=!R.ex;$('b-quinv').hidden=!R.sem;noBorro();$('n-alto').hidden=!R.alto;pintaFav();
 $('qs').innerHTML=SEIS.map(i=>{const m=LIM(i),n='q'+(i+1);return Tx`<div class="q"><label for="n-${n}">${n}</label><input type="number" id="n-${n}" step="any" min="${-m}" max="${m}" value="0"><span>${-m}</span><button data-d="-1" data-i="${i}" id="d-${n}" aria-label="Bajar ${n}">◀</button><input type="range" id="s-${n}" aria-label="${n}" min="${-m}" max="${m}" step="1" value="0"><button data-d="1" data-i="${i}" id="u-${n}" aria-label="Subir ${n}">▶</button><span>${m}</span></div>`}).join('');
 $('tj').innerHTML='<thead><tr><th></th>'+SEIS.map(i=>`<th><button data-j="${i}" id="b-j${i}">q${i+1}</button></th>`).join('')+'</tr></thead><tbody>'+['v<sub>x</sub>','v<sub>y</sub>','v<sub>z</sub>','w<sub>x</sub>','w<sub>y</sub>','w<sub>z</sub>'].map(n=>`<tr><th>${n}</th>${SEIS.map(()=>'<td></td>').join('')}</tr>`).join('')+'</tbody>';
 colores();editor();todo()}
$('robs').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;const r=ROB[+b.dataset.r];if(r==R)return;elige(r);guarda();if(location.hash.slice(1)!=r.id)location.hash=r.id});
/* un enlace con #inv-1234 abre ese robot inventado */
const deHash=()=>{const h=location.hash.slice(1),m=/^inv-([1-9]\d{3})$/.exec(h);if(m&&!ROB.some(r=>r.id==h)){mete(+m[1]);pintaRobs()}return ROB.find(r=>r.id==h)};
addEventListener('hashchange',()=>{const r=deHash();if(r&&r!=R){elige(r);guarda()}});
document.querySelectorAll('[role=tablist]').forEach(t=>t.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const b=[...t.querySelectorAll('[role=tab]')].filter(x=>!x.closest('[hidden]')),i=b.indexOf(document.activeElement);if(i<0)return;e.preventDefault();const n=b[(i+d+b.length)%b.length];n.focus();n.click()}));
/*MEJORAS*/
/* en qué pestaña de estudio estás: b, d, j o i; vacío si estás en MATLAB o en RAPID */
let AP='';const NOMAP={e:'ejercicios',b:'basicos',d:'directa',j:'jacobiana',i:'inversa',p:'practica',t:'test'},apHash=()=>{const m=/^(ejercicios|basicos|directa|jacobiana|inversa|practica|test)(?:-(\w+))?$/.exec(location.hash.slice(1));return m&&[Object.keys(NOMAP).find(k=>NOMAP[k]==m[1]),m[2]]};
/*APRENDE*/
/*RAPID*/
/*CHULETA*/
/*AJUSTES*/
/*ACTUALIZA*/
/* ---------- modo oscuro ---------- */
function ponOsc(){if(OSC)document.documentElement.dataset.tema='oscuro';else delete document.documentElement.dataset.tema;$('b-osc').setAttribute('aria-checked',OSC)}
$('b-osc').onclick=()=>{OSC=!OSC;ponOsc();colores();pintar();RE3.tema(OSC);if(rV&&!rV.mal){rV.tema();if(SIM)cambiaSim()}guarda()};
/* ---------- movimiento ---------- */
let anim=0;
const alMover=suave(todo);
$('qs').addEventListener('input',e=>{const m=/^[sn]-q(\d)$/.exec(e.target.id),v=e.target.valueAsNumber;if(!m||Number.isNaN(v))return;const i=m[1]-1;anim++;q[i]=Math.max(-LIM(i),Math.min(LIM(i),v));alMover()});
$('qs').addEventListener('focusout',todo);
$('qs').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b){const i=+b.dataset.i;anim++;q[i]=Math.max(-LIM(i),Math.min(LIM(i),q[i]+ +b.dataset.d));todo()}});
L.forEach((_,i)=>$('m-L'+(i+1)).addEventListener('input',e=>{const v=e.target.valueAsNumber;if(!(v>=0&&v<=2000))return;const de=codigoDH(DHT[R.id]||vaciaDH()).t;L[i]=v;toca(MED);$('tit').textContent=R.tit();if(de&&de==COD['examen/d']){COD['examen/d']=codigoDH(DHT[R.id]).t;toca('examen/d');if(fic=='d')editor()}explica();todo();guarda()}));
$('b-home').onclick=()=>{anim++;q=q.map(()=>0);todo()};$('b-azar').onclick=()=>{anim++;q=azar();todo()};
const ponTapar=()=>{const h=document.body.classList.contains('hide');$('b-tapar').setAttribute('aria-pressed',h);$('b-tapar').textContent=h?Tx('Ver resultados'):Tx('Tapar resultados')};$('b-tapar').onclick=()=>{document.body.classList.toggle('hide');ponTapar()};
$('tj').addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(b){const j=+b.dataset.j;sel=sel==j?-1:j;todo()}});
const ejesMios=()=>{ejT=!ejT;pintar();guarda()};$('b-ejt').onclick=ejesMios;$('b-ejes').onclick=()=>{if(mia)ejesMios();else{ejR=!ejR;pintar()}};
$('b-sue').onclick=()=>{sue=!sue;pintar();guarda()};
$('b-sil').onclick=$('b-sil2').onclick=()=>{sil=!sil;pintar();guarda()};
$('v-rob').onclick=()=>{ver='rob';pintar()};$('v-tuy').onclick=()=>{ver='tuy';pintar()};
$('b-otp').onclick=()=>$('b-azar').click();$('b-hom').onclick=()=>$('b-home').click();
$('b-gra').onclick=()=>{ver='tuy';pintar();baja_($('fig'))};
$('b-ley').onclick=$('rb-ley').onclick=()=>{VLEY=!VLEY;ponLey();guarda()};
$('b-vista').onclick=()=>{[cam.a,cam.e]=INI;pintar()};$('b-frente').onclick=()=>{cam.a=0;cam.e=.03;pintar()};
const lee=()=>{for(let i=0;i<6;i++){const v=$('g-'+i).valueAsNumber;des[i]=Number.isNaN(v)?0:v}hay=true;$('msg').textContent='';todo()};
for(let i=0;i<6;i++)$('g-'+i).addEventListener('input',lee);
$('b-gen').onclick=()=>{const T=ref(R,azar()).at(-1);[...col(T,3),...euler(T)].forEach((v,i)=>$('g-'+i).value=f(v,2));lee()};
$('b-mov').onclick=()=>{lee();const T=loc(des);let v,mia=!!escrito('i');
 try{const x=prI(mia?mot():motSol(),T);if(x.av){$('msg').innerHTML=x.av;return}v=x.v.d}catch(e){if(!(e instanceof ML.E))throw e;$('msg').textContent=Tx`Tu inversa da un error en la línea ${e.linea}: ${e.message}`;return}
 if(v.some(x=>!Number.isFinite(x))){$('msg').textContent=Tx('La inversa ha dado un número imposible (NaN o infinito).');return}
 const ini=[...q],fin=SEIS.map(i=>R.t[i]=='P'?Math.max(-LIM(i),Math.min(LIM(i),v[i])):vuelta(v[i])),B=ref(R,fin).at(-1),mm=lej(col(B,3),col(T,3)),gr=angR(B,T),yo=++anim,t0=performance.now(),dur=matchMedia('(prefers-reduced-motion:reduce)').matches?0:700;
 const paso=t=>{if(yo!=anim)return;const a=dur?Math.max(0,Math.min(1,(t-t0)/dur)):1;q=fin.map((x,i)=>a<1?ini[i]+(x-ini[i])*a:+f(x,2));todo();if(a<1)requestAnimationFrame(paso);else $('msg').textContent=(mia?Tx('Con tu inversa: '):Tx('Con la inversa correcta, porque aún no has escrito la tuya: '))+(mm<1&&gr<.1?Tx('ha llegado a la posición deseada.'):Tx`se queda a ${f(mm)} mm y ${f(gr)}°.`+(mia?'':Tx(' El robot no puede llegar ahí con esa orientación.')))};paso(t0)};
/* ---------- arranque ---------- */
function start(d){let g={};try{g=JSON.parse(localStorage.getItem(CL))||{}}catch{}
 if(d&&d.cod)g=d;Object.assign(COD,g.cod||{});Object.assign(FE,g.fe||{});Object.assign(SB,g.sb||{});Object.assign(COP,g.cop||{});if(Array.isArray(g.L)&&g.L.length==4)g.L.forEach((v,i)=>{if(v>=0&&v<=2000){L[i]=v;$('m-L'+(i+1)).value=v}});
 if(Array.isArray(g.inv))g.inv.forEach(s=>s>=1000&&s<=9999&&mete(+s));ponDHT(g.dht);juntaPro(g.pro||{});hayFav();
 /* los inventados sin estrella y sin nada escrito no pasan a la siguiente sesión, salvo el que tengas abierto al recargar */
 for(const r of ROB.filter(r=>r.sem&&!guardado(r)&&r.id!=location.hash.slice(1)))saca(r);if(g.rap&&typeof g.rap=='object'){RAP.on=!!g.rap.on;RAP.m=g.rap.m=='sol'?'sol':'pra';RAP.sil=g.rap.sil!==false;EJ=EJS.find(e=>e.id==g.rap.e)||EJ}{const e=ejHash();if(e){EJ=e;RAP.on=true}else if(ROB.some(r=>r.id==location.hash.slice(1)))RAP.on=false}
 if(Array.isArray(g.car))CAR=g.car.filter(f=>typeof f?.n=='string'&&f.cs&&Object.entries(f.cs).every(([c,v])=>CLAVES.includes(c)&&Array.isArray(v)&&v.length==2&&v.every(x=>typeof x=='string')));
 if(g.ley===true)VLEY=true;if(g.aps)for(const k in NOMAP)if(typeof g.aps[k]=='string')APRE.EST[k]=g.aps[k];ponTST(g.tst);APRE.VER.t=g.tve===true;APRE.VER.m=g.smd===true;if(NOMAP[g.ap]&&!location.hash)AP=g.ap;{const h=apHash();if(h){AP=h[0];if(h[1])APRE.EST[AP]=h[1]}else if(NOMAP[g.ap]&&location.hash.slice(1)==(NOMAP[g.ap]))AP=g.ap}if(g.ejes===false)ejT=false;if(g.sil===false)sil=false;if(g.sue===true)sue=true;if(g.modo=='sol')modo='sol';if('dij'.includes(g.fic||'x'))fic=g.fic;
 OSC=g.osc===true;ponOsc();recogeTextos();if(IDIOMAS.includes(g.idi)&&g.idi!='es'){IDI=g.idi;textosFijos();rehazDatos()}$('s-idi').value=IDI;CHE=g.che===true;SIMP=g.simp===true;ponSimp();
 try{montar(V)}catch(e){VIS.length=0;V.textContent='';const p=document.createElement('p');p.id='sin3d';p.style.padding='20px';p.textContent=Tx('Este navegador no puede mostrar el 3D. Los números y tu código sí funcionan.');V.append(p)}
 if(VIS.length)try{montar($('mini'),true)}catch(e){VIS.length=1}
 $('mini').parentNode.hidden=VIS.length<2;
 pintaRobs();elige(deHash()||ROB.find(x=>x.id==g.rob)||ROB[0]);if(Array.isArray(g.gr)){ABRE.clear();g.gr.forEach(x=>GRU.some(y=>y[0]==x)&&ABRE.add(x));pintaRobs();aLaVista($('r-'+R.id))}
 if(g.q&&g.q.length==q.length){q=g.q;todo()}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)pintar()});
 window.claude?.hot?.snapshot?.(()=>({...estado(),q}));progreso();progresoR();parte(AP||(RAP.on?2:1));chuVa();ponChe();if(esVer(g.salta))SALTA=g.salta;pintaVer();guarda();conecta();miraVer()}
window.sim={APRE,RP,EJS,refs,evalR,RAP,rap:()=>({EJ,SIM,rT,rRes,rPlay}),rT:t=>{rPara();rT=t*SIM.dur;pintaR()},inventa,PRO,DHT,ROB,L,jaco,ref,evaluar,elige,sol,plan,COD,euler,motSol,mot,brazo,cuenta,sinPistas,mias,piezas,pon:v=>{q=v;todo()},est:()=>R,q:()=>q,mia:()=>mia};
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start(window.claude?.hot?.data);
}

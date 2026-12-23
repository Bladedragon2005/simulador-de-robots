/* ---------- tu brazo: el que sale de los T{i} de tu directa ---------- */
const invR=A=>{const p=col(A,3);return[...[0,1,2].map(i=>[A[0][i],A[1][i],A[2][i],-dot(col(A,i),p)]),[0,0,0,1]]};
const angV=(a,b)=>Math.atan2(Math.hypot(...cross(a,b)),dot(a,b))/rad,sep=(A,B)=>[lej(col(A,3),col(B,3)),angR(A,B)],igual=(A,B,t=.05)=>sep(A,B).every(v=>v<t);
const finita=A=>A.flat().every(Number.isFinite);
const rigida=A=>finita(A)&&[0,1,2].every(i=>[0,1,2].every(j=>Math.abs(dot(col(A,i),col(A,j))-(i==j))<1e-4))&&dot(cross(col(A,0),col(A,1)),col(A,2))>0&&A[3].every((v,j)=>Math.abs(v-(j==3))<1e-6);
/* tu directa en una posición: los T{i} seguidos que sirven, por qué se para ahí (pega), el TCP y la muñeca que devuelve.
   sale: ya hay un posicionTCP escrito, porque la plantilla trae [0; 0; 0]. av: no tiene la forma que pide robEval */
function tuya(M,Q){let s;/* si aún faltan salidas por escribir, se piden menos */
 for(const n of[4,3,1])try{s=M('cinematicaDirecta',[fila(Q)],n);break}catch(e){if(!(e instanceof ML.E)||n==1)throw e}
 const[t,p,e,u]=s,T=[];let pega='',tcp=null;
 if(t.t!='c')pega='celda';else for(const m of t.d.slice(0,6)){if(m.t=='m'&&!m.d.length)break;if(m.t!='m'||m.r!=4||m.c!=4){pega='forma';break}
  const A=a44(m);if(!rigida(A)){pega=finita(A)?'rara':'nan';break}T.push(A)}
 const sale=!!p&&p.t=='m'&&p.d.some(c=>c),av=sale&&e?forma(p,'posicionTCP',['3x1'],Tx('una columna de 3x1'))||forma(e,'orientacionEulerTCP',['1x3','3x1'],Tx('un vector de 3 ángulos')):'';
 if(sale&&e&&!av){const v=[...p.d,...e.d];if(v.every(Number.isFinite))/* con Y = ±90, la terna que da rot2euler no dice la orientación entera: se toma la de la matriz que da esa terna */
  tcp=[T.at(-1),jaco(R,Q).T.at(-1)].find(A=>A&&lej(col(A,3),p.d)<.05&&euler(A).every((x,i)=>Math.abs(vuelta(x-e.d[i]))<.05))||loc(v)}
 const hay=!!u&&u.t=='m'&&u.d.slice(0,3).some(c=>c),avm=hay?forma(u,'puntoMunyeca',['4x1','3x1'],Tx('una columna, [x; y; z; 1]')):'';
 return{T,m:T.length,pega,tcp,sale,av,avm,mu:hay&&!avm&&u.d.every(Number.isFinite)?u.d.slice(0,3):null}}
/* Busca el primer sistema que falla. Se prueba en una posición cualquiera y luego moviendo las articulaciones de una en una:
   T{i} tiene que ir pegado al eslabón i, y su Z tiene que caer en el eje de la articulación siguiente. Así valen también otras tablas DH distintas de la mía */
const PRU=[23.7,-41.3,57.9,-33.1,68.2,19.4];
function examina(M){const n=R.t.length,Qs=[PRU,...SEIS.map(j=>PRU.map((v,i)=>i==j?v+37:v))],U=Qs.map(Q=>tuya(M,Q)),J=Qs.map(Q=>jaco(R,Q));
 const m=Math.min(...U.map(u=>u.T.length)),pega=U.find(u=>u.T.length==m).pega,Mi=(k,i)=>U[k].T[i],Re=(k,i)=>J[k].T[i];
 const paso=(k,i)=>i?mul(invR(Mi(k,i-1)),Mi(k,i)):Mi(k,i),pegado=(k,i)=>mul(invR(Re(k,i)),Mi(k,i)),usa=(i,j)=>!igual(Mi(0,i),Mi(j+1,i));
 const tipos=[...Array(m)].map((_,i)=>{let t='F';for(const j of SEIS){const[d,g]=sep(paso(0,i),paso(j+1,i));if(g>.05)return'R';if(d>.05)t='P'}return t});
 let nu=m;while(nu>1&&U.every((u,k)=>igual(Mi(k,nu-1),Mi(k,nu-2))))nu--;/* los T repetidos del final no cuentan */
 let r=null,ip=0,ir=0;/* desde qué sistema no coincide con el mío, en posición o en giro: el fallo puede venir de ahí */
 for(let i=0;i<Math.min(m,n)&&!r;i++){const[dp,dg]=sep(Mi(0,i),Re(0,i));ip=dp<.05&&dg<.05?0:ip||i+1;ir=dg<.05?0:ir||i+1;
  if(SEIS.some(j=>!igual(pegado(0,i),pegado(j+1,i)))){const h={tipo:'mueve',i:i+1,de:i+1,q:i+1},an=SEIS.find(j=>j<i&&usa(i-1,j)&&!usa(i,j)),ot=SEIS.find(j=>j>i&&usa(i,j));
   if(an!==undefined)h.como='suelto';else if(!usa(i,i))h.como='falta';else if(ot!==undefined){h.como='otra';h.q=ot+1}
   else{const mv=(A,B)=>mul(B,invR(A)),mio=mv(Mi(0,i),Mi(i+1,i)),su=mv(Re(0,i),Re(i+1,i)),gira=X=>angR(X,rotaX(0))>.05;h.como=igual(mio,invR(su))?'reves':gira(mio)!=gira(su)?(gira(mio)?'gira':'desliza'):'mal'}
   r=h;break}
  if(i==n-1)break;
  const z=J[0].z[i+1],a=angV(z,col(Mi(0,i),2)),fu=R.t[i+1]=='P'?0:Math.hypot(...cross(sub(col(Mi(0,i),3),J[0].p[i+1]),z));
  if(a>.05||fu>.05)r={tipo:'eje',i:i+1,q:i+2,a,fu,de:(a>.05?ir:ip)||i+1}}
 if(U.every((u,k)=>u.tcp&&igual(u.tcp,Re(k,n-1))))return{tipos,nu,ok:true,pero:r||(m<n-1?{tipo:'vacia',i:m+1}:null),avm:U[0].avm,mu:U.every(u=>u.mu)?Math.max(...U.map((u,k)=>lej(u.mu,J[k].mu))):-1};
 if(r)return{tipos,nu,...r};
 if(m<n)return{tipos,nu,tipo:pega||'sigue',i:m+1};
 if(igual(Mi(0,n-1),Re(0,n-1))){if(U.some((u,k)=>u.T.slice(n).some(A=>!igual(A,Mi(k,n-1)))))return{tipos,nu,tipo:'sobra',i:n+1};
  const e=U[0].tcp&&sep(U[0].tcp,Re(0,n-1));return{tipos,nu,tipo:'salida',av:U[0].av,mm:e?e[0]:0,gr:e?e[1]:0,hay:!!e}}
 const[mm,gr]=sep(U[0].tcp||Mi(0,n-1),Re(0,n-1));return{tipos,nu,tipo:'tcp',i:n,mm,gr,de:(gr>.05?ir:ip)||n}}
/* tu brazo en la posición Q. Mientras escribes, el código pasa ratos sin funcionar: se sigue viendo el último que funcionó */
let bu=null,roto=null;
function brazo(Q){const t=escrito('d');if(!t){bu=roto=null;return{no:Tx('Escribe tu directa y aquí irá saliendo tu brazo, fila a fila.')}}
 const k=R.id+'|'+L+'|'+t;if(bu&&bu.id!=R.id)bu=null;let er=null;
 if(!bu||bu.k!=k){if(roto&&roto.k==k)er=roto.e;else try{const M=mot();bu={id:R.id,k,M,ex:examina(M)};roto=null}catch(e){if(!(e instanceof ML.E))throw e;roto={k,e};er=e}}
 if(bu)try{const x=tuya(bu.M,Q);x.T.length=Math.min(x.T.length,bu.ex.nu);return{...x,ex:bu.ex,er}}catch(e){if(!(e instanceof ML.E))throw e;er=e}
 return{er,no:Tx`Tu directa todavía no se puede ejecutar: hay un error en la línea ${er.linea}.`}}
const erNuevo=b=>b.er?Tx`<span class="err">Ahora hay un error en la línea ${b.er.linea}, así que ves el último brazo que funcionó.</span> `:'';
const LEY=()=>Tx('En color, tu brazo. La silueta gris es el robot. ');
/* Lo que se dice en «Practicar»: qué es cada cosa del dibujo y, si algo no se puede dibujar, por qué. Nada de si va bien o mal ni de qué arreglar: el usuario no quiere pistas ahí */
function sinPistas(b){if(b.no)return b.no;const t=`<b>T{${b.m+1}}</b>`,no={celda:Tx('No se puede dibujar, porque <b>T</b> no es una celda.'),forma:Tx`${t} no se dibuja, porque no es una matriz de 4x4.`,rara:Tx`${t} no se dibuja, porque no es una matriz de giros y traslaciones.`,nan:Tx`${t} no se dibuja, porque tiene números imposibles (NaN o infinito).`}[b.pega];
 return erNuevo(b)+(b.m?(sil?LEY():Tx('Este es tu brazo, el que sale de tu directa. '))+(sue&&R.ex?Tx('Piezas sueltas: el codo va pegado a T{1}, y la prismática y la punta a T{3}. '):''):no?'':Tx('Rellena <b>T{1}</b> y aquí irá saliendo tu brazo, fila a fila.'))+(no||'')}
/* Lo que se dice en «Soluciones y explicaciones»: el primer sistema que falla y dónde mirar */
const fi=i=>Tx`la fila ${i-1}-${i}`,mira=(x,c='')=>Tx`Mira ${c}${x.de<x.i?Tx`${c&&' '}desde ${fi(x.de)} hasta la ${x.i-1}-${x.i}`:`${c&&Tx(' en ')}${fi(x.i)}`}`;
function motivo(x){const q='q'+x.q;
 if(x.tipo=='eje'){const z=x.a>179.9?Tx('va al revés'):Tx`está girada ${f(x.a)}°`;return x.fu>.05?Tx`está a ${f(x.fu)} mm del eje de ${q}`+(x.a>.05?Tx` y su Z ${z}`:''):Tx`su Z ${z} respecto al eje de ${q}`}
 return{suelto:Tx`no va detrás del sistema ${x.i-1}`,falta:Tx`no cambia con ${q}`,otra:Tx`cambia con ${q}, y no debería`,reves:Tx`con ${q} se mueve al revés que el robot`,gira:Tx`con ${q} el robot se desliza, y tu sistema gira`,desliza:Tx`con ${q} el robot gira, y tu sistema se desliza`,mal:Tx`con ${q} no se mueve como el robot`}[x.como]}
function consejo(x){const q='q'+x.q;
 if(x.tipo=='eje')return mira(x,x.a>.05?x.fu>.05?'':Tx('θ y α'):Tx('θ, d y a'))+'.';
 return{suelto:Tx`¿Has puesto T{${x.i}} = T{${x.i-1}}*…?`,falta:Tx`Falta ${q} en ${fi(x.i)}.`,reves:Tx`Mira el signo de ${q} en ${fi(x.i)}.`,gira:Tx`Mira si ${q} va en θ o en d en ${fi(x.i)}.`,desliza:Tx`Mira si ${q} va en θ o en d en ${fi(x.i)}.`}[x.como]||mira(x)+'.'}
const morada=()=>ejT?Tx(' (la línea morada)'):'';
function cuenta(b,J){if(b.no)return b.no;const x=b.ex,t=i=>`<b>T{${i}}</b>`,falla=s=>Tx`<b class="bad">Falla ${s}:</b> `;let h;
 if(x.ok)h=x.pero?.tipo=='vacia'?Tx`<b class="ok">El TCP llega bien</b>, pero ${t(x.pero.i)} no tiene una matriz de 4x4, y hace falta para la jacobiana.`:x.pero?Tx`<b class="ok">El TCP llega bien</b>, pero ojo con el sistema ${x.pero.i}: ${motivo(x.pero)}${x.pero.tipo=='eje'?morada():''}. En la jacobiana te daría problemas.`:Tx('<b class="ok">Tu brazo coincide con el robot')+(x.avm?Tx('</b>, pero ')+x.avm:x.mu<0?Tx('.</b> Falta la muñeca, <b>puntoMunyeca</b>.'):x.mu>.05?Tx`</b>, pero tu muñeca está a ${f(lej(b.mu||J.mu,J.mu))} mm de la buena.`:'.</b>');
 else h={celda:()=>Tx('<b>T</b> tiene que ser una celda: T = cell(1,6); T{1} = …'),forma:()=>Tx`${t(x.i)} tiene que ser una matriz de 4x4.`,rara:()=>Tx`${t(x.i)} no es una matriz de giros y traslaciones. Mira si falta algún «*».`,nan:()=>Tx`${t(x.i)} tiene números imposibles (NaN o infinito).`,
  sigue:()=>x.i==1?Tx`Rellena ${t(1)} y aquí irá saliendo tu brazo, fila a fila.`:x.i==2?Tx`El sistema 1 va bien. Sigue con ${t(2)}.`:Tx`Hasta el sistema ${x.i-1} va bien. Sigue con ${t(x.i)}.`,
  eje:()=>falla(Tx('el sistema ')+x.i)+motivo(x)+morada()+'. '+consejo(x),mueve:()=>falla(Tx('el sistema ')+x.i)+motivo(x)+'. '+consejo(x),
  tcp:()=>falla(Tx('el TCP'))+Tx`los ejes van bien, pero queda ${[x.mm>.05&&Tx`a ${f(x.mm)} mm`,x.gr>.05&&Tx`girado ${f(x.gr)}°`].filter(Boolean).join(Tx(' y '))}. ${mira(x,x.gr>.05?x.mm>.05?'':Tx('θ y α'):Tx('d y a'))}${x.gr>.05?Tx(', o el giro fijo del final si lo lleva'):''}.`,
  sobra:()=>Tx`Tu brazo llega bien al TCP, pero después sigue: ${t(x.i)} sobra.`,
  salida:()=>Tx('Tu brazo llega bien')+(x.av?Tx(', pero ')+x.av:!x.hay?Tx('. Falta sacar <b>posicionTCP</b> y <b>orientacionEulerTCP</b> de la última T.'):x.mm>.05?Tx`, pero <b>posicionTCP</b> está a ${f(x.mm)} mm de su punta.`:Tx`, pero <b>orientacionEulerTCP</b> no es la de la última T: está girada ${f(x.gr)}°.`)}[x.tipo]();
 if(x.tipo=='mueve'&&b.T[x.i-1]&&igual(b.T[x.i-1],J.T[x.i-1],1))h+=Tx(' En esta posición no se nota: mueve las articulaciones.');
 return erNuevo(b)+h}

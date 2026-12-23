/* ---------- robots inventados: de un número sale siempre el mismo robot, con su solución ---------- */
/* se junta uno de seis brazos (los tres primeros motores, que colocan la muñeca) con una de cuatro muñecas (de 0 a 3 giros). De cada parte se sabe despejar la inversa, así que la solución es exacta */
const BICHOS=['Lince','Tejón','Pulpo','Erizo','Halcón','Mantis','Zorro','Nutria','Búho','Gecko','Delfín','Alce','Tucán','Panda','Morsa','Hormiga','Jirafa','Puma','Avestruz','Flamenco','Foca','Mapache','Colibrí','Iguana'];
const TONOS=[0x2f8585,0xb8653f,0x3b2c80,0xa08a30,0x7a2f55,0x3f5f7a,0x4c4166,0x4f9aa0,0xa04550,0x5d7a2f,0x8a5aa8,0x2c6676];
const RUMBO=v=>{const i=v.findIndex(x=>Math.abs(x)>.9);return i<0?'':(v[i]>0?'+':'-')+'XYZ'[i]};
const sg=(e,o)=>o?`${e}${o>0?'+':'-'}${Math.abs(o)}`:e,menos=(e,o)=>o?`${e} ${o>0?'-':'+'} ${Math.abs(o)}`:e;
function inventa(sem){let s=sem*2654435761>>>0;const az=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},de=a=>a[Math.floor(az()*a.length)];
 for(let v=0;v<400;v++){const r=intento();if(r)return r}
 function intento(){const Ls=[],lar=(a,b)=>{const v=a+50*Math.floor(az()*((b-a)/50+1)),n='d'+(Ls.length+1);Ls.push([n,v]);return[n,v]},F=[];
  /* fila: tipo, ángulo fijo, d fija, a, alfa */
  const fi=(t,o,d,a,al)=>F.push({t,o,d,a,al}),B=de(['RRR','RRP','RPP','PRR','PPP','SCA']),W=de([0,1,1,2,2,3,3]),plano=B=='PRR'||B=='SCA',tum=plano&&az()<.4;
  const codo=B=='RRR'||B=='PRR',o2=de([0,0,90]),o3=de([0,90,-90]),c3=de([0,0,90]),al3=W?de([0,90,-90]):0;let ante=null,l1,l2,la,lb,lc,s2=1;
  if(codo){if(B=='RRR'){la=lar(200,400);fi('R',de([0,0,90]),la,0,90)}else{la=tum?null:lar(200,400);fi('P',0,la,0,0)}
   l1=lar(150,350);fi('R',tum?90:o2,0,l1,0);l2=lar(150,300);if(W){fi('R',o3+90,0,0,90);ante=l2}else fi('R',o3,0,l2,0)}
  else if(B=='RRP'){la=lar(200,400);fi('R',de([0,0,90]),la,0,90);fi('R',de([90,90,180]),0,0,90);lc=lar(250,350)}
  else if(B=='RPP'){la=lar(200,400);fi('R',de([0,0,90]),la,0,0);lb=null;fi('P',90,lb,0,90);lc=lar(250,350)}
  else if(B=='PPP'){la=lar(200,350);fi('P',90,la,0,90);lb=lar(200,300);fi('P',90,lb,0,90);lc=lar(200,300)}
  else{la=tum?null:lar(250,400);l1=lar(200,350);fi('R',tum?90:de([0,0,90]),la,l1,0);l2=lar(150,300);s2=de([1,-1]);fi('R',tum?de([0,-90]):de([0,0,90,-90]),0,l2,s2<0?180:0);lc=null}
  const her=()=>lar(50,150);let hv,he;
  if(!codo){if(!W){hv=her();he=1}fi('P',c3,lc,W?0:hv,al3)}
  if(W==1){hv=her();he=1;fi('R',de([0,90,-90]),ante,hv,0)}
  if(W==2){fi('R',de([0,0,90,-90]),ante,0,-90);hv=her();he=1;fi('R',de([0,90,-90]),0,hv,0)}
  if(W==3){fi('R',0,ante,0,-90);fi('R',de([0,90,-90]),0,0,90);hv=her();he=3;fi('R',0,hv,0,0)}
  const n=F.length,V=x=>x?x[1]:0,N=x=>x?x[0]:'0',filas=q=>F.map((r,i)=>[r.t=='R'?q[i]+r.o:r.o,V(r.d)+(r.t=='P'?q[i]:0),V(r.a),r.al]);
  let A=null;const H=filas(F.map(()=>0)).map(r=>A=A?mul(A,dh(...r)):dh(...r)),pts=[[0,0,0],...H.map(T=>col(T,3))],alto=tum?1:2,tr=[];
  /* que en Home quede un brazo razonable: que no se meta en el suelo, no se doble sobre sí mismo ni quede hecho una bola */
  F.forEach((r,i)=>{const z=i?col(H[i-1],2):[0,0,1];if(V(r.d))tr.push(z.map(x=>x*V(r.d)));if(V(r.a))tr.push(col(H[i],0).map(x=>x*V(r.a)))});
  const un=v=>{const m=Math.hypot(...v);return v.map(x=>x/m)},fin=pts.at(-1);
  if(tr.some((t,i)=>i&&dot(un(t),un(tr[i-1]))<-.5)||pts.some(p=>p[alto]<-10||Math.abs(p[0])>1000||Math.abs(p[1])>1000)||Math.hypot(...fin)<250||fin[alto]<80&&!tum||new Set(tr.map(t=>RUMBO(un(t)))).size<2)return null;
  for(let i=2;i<pts.length;i++)for(let j=0;j<i-1;j++)if(lej(pts[i],pts[j])<60&&lej(pts[i],pts[i-1])>1)return null;
  const nom=Tx(de(BICHOS))+' '+sem,mun=W==0&&codo?null:hv,Lt=Ls.map(([a,b])=>`${a} = ${b};`).join(' '),T0=['T{0}'],eje=he==3?'azul':'roja',ejeT=Tx(eje);
  const th=(r,i)=>r.t=='R'?sg('q'+(i+1),r.o):String(r.o),dd=(r,i)=>r.t=='P'?'q'+(i+1)+(r.d?'+'+r.d[0]:''):N(r.d);
  const an=(l)=>Math.max(...l.map(x=>x.length)),wt=an(F.map(th)),wd=an(F.map(dd)),wa=an(F.map(r=>N(r.a)));
  const cab=`${Lt}\n`,qs=F.map((_,i)=>`q${i+1} = articulaciones(${i+1});`).reduce((a,x,i)=>a+x+(i%3==2&&i<n-1?'\n':' '),'').trimEnd();
  const d=`function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
${cab}${qs}

% DH (theta, d, a, alpha)
${F.map((r,i)=>`A${i}${i+1} = rotaZ(${th(r,i)})${' '.repeat(wt-th(r,i).length)} * tras(0,0,${dd(r,i)})${' '.repeat(wd-dd(r,i).length)} * tras(${N(r.a)},0,0)${' '.repeat(wa-N(r.a).length)} * rotaX(${r.al});`).join('\n')}

T = cell(1,${n});
${F.map((_,i)=>`T{${i+1}} = ${i?`T{${i}} * `:''}A${i}${i+1};`).join('\n')}

posicionTCP = T{${n}}(1:3,4);
orientacionEulerTCP = rot2euler(T{${n}}(1:3,1:3));
puntoMunyeca = [${mun?`posicionTCP - ${mun[0]}*T{${n}}(1:3,${he})`:'posicionTCP'}; 1];
end`;
  /* jacobiana, columna a columna */
  const zs=F.map((r,i)=>i?`z${i} = T{${i}}(1:3,3);`+(r.t=='R'?`  p${i} = T{${i}}(1:3,4);`:''):'z0 = [0;0;1];      p0 = [0;0;0];');
  const j=`function J = jacobiana(articulaciones)
T = cinematicaDirecta(articulaciones);
${zs.join('\n')}
pe = T{${n}}(1:3,4);

J = zeros(6,${n});
${F.map((r,i)=>r.t=='P'?`J(:,${i+1}) = [z${i}; 0;0;0];`.padEnd(36)+'% prismatica':`J(:,${i+1}) = [cross(z${i}, pe-p${i}); z${i}];`.padEnd(36)+'% giro').join('\n')}
end`;
  /* inversa: primero la muñeca y luego lo que falta por girar */
  const o=i=>F[i].o,dos=['RRR','RRP'].includes(B),cods=codo||B=='SCA',busca=n<6&&(dos||cods),sa=busca&&dos?' + g':'',sr=busca&&dos?'cosd(g)*':'',se=busca&&cods?'s*':'';
  const ele=(r,h)=>[`c = (${r}^2 + ${h}^2 - ${l1[0]}^2 - ${l2[0]}^2) / (2*${l1[0]}*${l2[0]});`,`e = ${se}acosd(max(-1, min(1, c)));          % angulo del codo`,`b = atan2d(${h}, ${r}) - atan2d(${l2[0]}*sind(e), ${l1[0]} + ${l2[0]}*cosd(e));`];
  const q3=codo?menos('e',W?o(2)-90:o(2)):'',brazo={
   RRR:()=>[`q1 = ${menos('atan2d(pw(2), pw(1))'+sa,o(0))};`,`r  = ${sr}sqrt(pw(1)^2 + pw(2)^2);`,`h  = pw(3) - ${la[0]};`,...ele('r','h'),`q2 = ${menos('b',o(1))};`,`q3 = ${q3};`],
   PRR:()=>[`q1 = pw(3)${la?' - '+la[0]:''};`,...ele('pw(1)','pw(2)'),`q2 = ${menos('b',o(1))};`,`q3 = ${q3};`],
   RRP:()=>[`q1 = ${menos('atan2d(pw(2), pw(1))'+sa,o(0))};`,`r  = ${sr}sqrt(pw(1)^2 + pw(2)^2);`,`h  = pw(3) - ${la[0]};`,`q2 = ${menos('atan2d(h, r)',o(1)-90)};`,`q3 = sqrt(r^2 + h^2) - ${lc[0]};`],
   RPP:()=>[`q1 = ${menos('atan2d(pw(2), pw(1))',o(0))};`,`q2 = pw(3) - ${la[0]};`,`q3 = sqrt(pw(1)^2 + pw(2)^2) - ${lc[0]};`],
   PPP:()=>[`q1 = pw(3) - ${la[0]};`,`q2 = pw(1) - ${lb[0]};`,`q3 = pw(2) - ${lc[0]};`],
   SCA:()=>[...ele('pw(1)','pw(2)'),`q1 = ${menos('b',o(0))};`,`q2 = ${menos('e',o(1))};`,`q3 = ${s2<0?(la?la[0]+' - ':'-')+'pw(3)':'pw(3)'+(la?' - '+la[0]:'')};`]}[B]();
  const resto=W?['T  = cinematicaDirecta([q1 q2 q3 0 0 0]);',`rr = T{3}(1:3,1:3)' * R;`,...(W==1?[`q4 = ${menos('atan2d(rr(2,1), rr(1,1))',o(3))};`]:W==2?[`q4 = ${menos('atan2d(-rr(1,3), rr(2,3))',o(3))};`,`q5 = ${menos('atan2d(-rr(3,1), -rr(3,2))',o(4))};`]:
   ['if sqrt(rr(1,3)^2 + rr(2,3)^2) < 1e-9     % q4 y q6 giran sobre el mismo eje',`    q4 = 0;  q5 = ${menos('atan2d(0, rr(3,3))',o(4))};  q6 = atan2d(rr(2,1), rr(1,1));`,'else',`    q5 = ${menos('atan2d(sqrt(rr(1,3)^2 + rr(2,3)^2), rr(3,3))',o(4))};`,'    q4 = atan2d(rr(2,3), rr(1,3));','    q6 = atan2d(rr(3,2), -rr(3,1));','end'])]:[];
  const giros=F.map((r,i)=>r.t=='R'?i+1:0).filter(Boolean),qv='['+SEIS6.map(i=>i<n?'q'+(i+1):'0').join(' ')+']',cuerpo=[...brazo,...resto],sangra=(l,k)=>l.map(x=>' '.repeat(k)+x).join('\n');
  const ini=`function q_deseada = cinematicaInversa(locDeseada)\n${cab}R = locDeseada(1:3,1:3);\np = locDeseada(1:3,4);\n\n${mun?`pw = p - ${mun[0]}*R(:,${he});`.padEnd(36)+`% muneca: retrocedo ${mun[0]} por la flecha ${eje}`:'pw = p;                             % no hay herramienta'}\n\n`,nor=giros.map(i=>`q${i} = mod(q${i} + 180, 360) - 180;`).join('\n');
  const abre=[dos&&'for g = [0 180]',cods&&'for s = [1 -1]'].filter(Boolean),k=4*abre.length;
  const inv=busca?`${ini}% hay varias posturas que ponen la muneca ahi: me quedo con la que da la orientacion pedida\nmejor = Inf;\n${abre.map((x,i)=>' '.repeat(4*i)+x).join('\n')}\n${sangra(cuerpo,k)}\n\n${sangra([`T = cinematicaDirecta(${qv});`,`fallo = sum(abs(T{${n}}(1:3,4) - p)) + 100*sum(abs(T{${n}}(1:3,1) - R(:,1))) + 100*sum(abs(T{${n}}(1:3,3) - R(:,3)));`,'if fallo < mejor',`    mejor = fallo;  q_deseada = ${qv};`,'end'],k)}\n${abre.map((_,i)=>' '.repeat(k-4-4*i)+'end').join('\n')}\nend`
   :`${ini}${sangra(cuerpo,0)}\n\n${nor?nor+'\n\n':''}q_deseada = ${qv};\nend`;
  /* explicaciones: salen de las direcciones de los ejes en Home */
  const por=(r,i)=>{const X=RUMBO(col(H[i],0)),Z=RUMBO(col(H[i],2)),Z0=i?RUMBO(col(H[i-1],2)):'+Z',l=[r.t=='P'?Tx`q${i+1} es prismática y va en d.`:Tx`q${i+1} gira y va en θ.`];
   if(r.o)l.push(Tx`El ${r.t=='R'&&r.o>0?'+':''}${r.o} deja la X hacia ${X}.`);if(r.d)l.push(Tx`Avanzas ${r.d[0]} por la Z, hacia ${Z0}.`);if(r.a)l.push(Tx`Avanzas ${r.a[0]} por la X, hacia ${X}.`);
   if(i<n-1)l.push(r.al?Tx`α = ${r.al} lleva la Z hacia ${Z}, que es el eje de q${i+2}.`:Tx`El eje de q${i+2} es paralelo: α = 0.`);return l.join(' ')};
  const tI=[mun?Tx`Retrocedes ${mun[0]} por la flecha ${ejeT} y llegas a la <b>muñeca</b>.`:Tx('No hay herramienta: la muñeca es el propio TCP.'),...{
   RRR:[Tx('<b>q1</b> es la dirección de la muñeca vista desde arriba.'),Tx('Queda un brazo plano de dos tramos. El teorema del coseno da el codo, <b>q3</b>, y con él sale <b>q2</b>.')],
   PRR:[Tx('<b>q1</b> es la coordenada Z de la muñeca: solo la cambia la prismática.'),Tx('En el plano XY queda un brazo de dos tramos. El teorema del coseno da el codo, <b>q3</b>, y con él sale <b>q2</b>.')],
   RRP:[Tx('<b>q1</b> es la dirección de la muñeca vista desde arriba.'),Tx('Mirando el brazo de lado, <b>q2</b> es su inclinación y <b>q3</b> su longitud menos la parte fija.')],
   RPP:[Tx('<b>q1</b> es la dirección de la muñeca vista desde arriba.'),Tx('<b>q2</b> es su altura y <b>q3</b> su distancia al eje, quitando las partes fijas.')],
   PPP:[Tx('Cada prismática mueve una coordenada de la muñeca: se despejan sueltas.')],
   SCA:[Tx('<b>q3</b> sale de la Z de la muñeca: solo la cambia la prismática.'),Tx('En el plano XY queda un brazo de dos tramos. El teorema del coseno da el codo, <b>q2</b>, y con él sale <b>q1</b>.')]}[B],
   ...(W?[W==3?ZYZ():Tx`<code>R03'*R</code> es lo que falta por girar. De ahí ${W==1?Tx('sale <b>q4</b>'):Tx('salen <b>q4</b> y <b>q5</b>')}.`]:[]),...(busca?[Tx('Hay varias posturas que llegan a la muñeca, pero solo una da también la orientación: se prueban y se elige esa.')]:[])];
  const ton=TONOS.map(c=>[az(),c]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),bar=F.map((r,i)=>r.t!='P'?0:i==0&&!tum?[0,V(r.d)+200,1]:i==0||B=='SCA'?[-150,150]:[-(V(r.d)||50)-150,0]);
  return{id:'inv-'+sem,sem,n:nom,tit:()=>Tx`(${nom}) Longitud eslabones: ${Ls.map(x=>x.join(' ')).join(', ')}`,t:F.map(r=>r.t).join(''),lim:F.map(r=>r.t=='R'?360:150),y:tum?1:0,c:ton.slice(0,6),bar,f:filas,
   m:T=>mun?mas(col(T.at(-1),3),col(T.at(-1),he-1),-mun[1]):col(T.at(-1),3),tb:F.map((r,i)=>[th(r,i),dd(r,i),N(r.a),String(r.al),por(r,i)]),
   no:mun?Tx`La muñeca está ${mun[0]} por detrás del TCP, siguiendo la flecha ${ejeT} al revés.`:Tx('No hay herramienta: la muñeca es el propio TCP.'),inv:tI,co:{d,i:inv,j}}}}
const SEIS6=[0,1,2,3,4,5];

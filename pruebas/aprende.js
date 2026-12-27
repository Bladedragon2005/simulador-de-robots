// pestañas de estudio: cada robot, por caminos que no comparten cuentas (letras, tabla DH, derivada y giros alrededor de los ejes de verdad),
// las inversas de ida y vuelta, los resultados escritos a mano, y la página en los tres idiomas
require('./lib.js')(async({abre})=>{const mal=[];let n=0;const ok=(x,t)=>{n++;x||mal.push(t)};const p=await abre(1366,900,1,mal,null);
const r=await p.evaluate(()=>{const {RB,SR,jacN,vale,num,dosT,placa,camara,EUL,RBent}=sim.APRE,mal=[];let n=0;const G=Math.PI/180,c=a=>Math.cos(a*G),s=a=>Math.sin(a*G),at=(y,x)=>Math.atan2(y,x)/G,cer=(a,b,t,e=1e-6)=>{n++;const A=[a].flat(9),B=[b].flat(9);if(A.length!=B.length||A.some((v,i)=>!(Math.abs(v-B[i])<e)))mal.push(t+' '+JSON.stringify([A,B]).slice(0,240))};
 const mul=(A,B)=>A.map(f=>B[0].map((_,j)=>f.reduce((x,v,k)=>x+v*B[k][j],0))),az=(a,b)=>a+(b-a)*Math.random();
 // movimiento alrededor de una recta (dirección w, punto o) con la fórmula de Rodrigues, o a lo largo de ella
 const mueve=(t,w,o,q)=>{if(t=='P')return[[1,0,0,w[0]*q],[0,1,0,w[1]*q],[0,0,1,w[2]*q],[0,0,0,1]];const K=[[0,-w[2],w[1]],[w[2],0,-w[0]],[-w[1],w[0],0]],K2=mul(K,K),R=K.map((f,i)=>f.map((v,j)=>(i==j)+s(q)*v+(1-c(q))*K2[i][j])),d=o.map((v,i)=>v-R[i].reduce((x,y,k)=>x+y*o[k],0));return[...R.map((f,i)=>[...f,d[i]]),[0,0,0,1]]};
 // los ejes tal como los cuenta cada enunciado, con el robot a cero, y dónde queda P. Nada de esto sale de la tabla
 const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],men=v=>v.map(x=>-x),FIS={
  rr:l=>[[[Z,[0,0,0]],[Z,[l[0],0,0]]],[l[0]+l[1],0,0]],
  codo:l=>[[[Z,[0,0,0]],[X,[0,0,l[0]]],[X,[0,l[1],l[0]]]],[0,l[1]+l[2],l[0]]],
  cil:l=>[[[Z,[0,0,0]],[Z],[Y]],[0,l[2],l[0]+l[1]]],
  esf:l=>[[[Z,[0,0,0]],[Y,[0,0,l[0]]],[X]],[0,0,l[0]]],
  scara:l=>[[[Z,[0,0,0]],[Z,[l[1],0,0]],[men(Z)],[men(Z),[l[1]+l[2],0,0]]],[l[1]+l[2],0,l[0]-l[3]]],
  rprp:l=>[[[Z,[0,0,0]],[Z],[men(Y),[l[2],0,l[0]+l[1]]],[X]],[l[2]+l[3],0,l[0]+l[1]]],
  prpr:l=>[[[Z],[men(Y),[l[1],0,l[0]]],[men(Y)],[men(Y),[l[1],0,l[0]+l[4]]]],[l[1],-l[2]-l[3],l[0]+l[4]+l[5]]],
  rpr:l=>[[[Z,[0,0,0]],[Z],[men(Y),[l[2],0,l[0]+l[1]]]],[l[2]+l[3],0,l[0]+l[1]]],
  mun:l=>[[[Z,[0,0,0]],[men(Y),[0,0,l[0]]],[X,[0,0,l[0]]]],[l[1],0,l[0]]]};
 // tablas de los ejercicios resueltos de clase
 const TAB={rr:'q1 0 l1 0|q2 0 l2 0',codo:'q1+90 l1 0 90|q2 0 l2 0|q3 0 l3 0',cil:'q1 l1 0 0|0 l2+q2 0 -90|0 l3+q3 0 0',esf:'q1 l1 0 -90|q2-90 0 0 -90|0 q3 0 0',rprp:'q1 l1 0 0|0 l2+q2 l3 90|q3+90 0 0 90|0 l4+q4 0 0',rpr:'q1 l1 0 0|0 l2+q2 l3 90|q3 0 l4 0',mun:'q1+180 l1 0 -90|q2-90 0 0 90|q3 l2 0 0'};
 for(const[k,t]of Object.entries(TAB)){n++;if(RB[k].dh.map(f=>f.join(' ')).join('|')!=t)mal.push('tabla '+k)}
 for(const[k,r]of Object.entries(RB)){for(let v=0;v<150;v++){const l=v<20?r.l:r.l.map(x=>x*az(.4,1.7)),R={...r,l},q=v?[...r.T].map(t=>t=='R'?az(-180,180):az(-1,2)*Math.max(...l)):r.q,e=RBent(R,q),S=SR(R,q),T=S.at(-1),P=[0,1,2].map(i=>T[i][3]),tam=Math.max(...l);
   cer(r.p.map(x=>vale(x,e)),P,k+' posición con letras',1e-7*tam);
   const[ej,P0]=FIS[k](l);let M=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]];ej.forEach(([w,o],i)=>M=mul(M,mueve(r.T[i],w,o,q[i])));cer(mul(M,[...P0.map(x=>[x]),[1]]).slice(0,3),P,k+' posición física',1e-7*tam);
   // orientación: la de la tabla es la física por una fija, la del robot a cero
   const T0=SR(R,q.map(()=>0)).at(-1),r3=A=>A.slice(0,3).map(f=>f.slice(0,3));cer(mul(r3(M),r3(T0)),r3(T),k+' orientación física',1e-7);
   if(r.J){const J=jacN(R,q);cer(r.J.map(f=>f.map(x=>vale(x,e))),J,k+' jacobiana con letras',1e-7*tam);
    const D=q.map((_,i)=>{const h=r.T[i]=='R'?1e-3:1e-5*tam,hh=r.T[i]=='R'?h*G:h,f=g=>SR(R,q.map((x,j)=>x+(j==i)*g)).at(-1),A=f(h),B=f(-h),W=mul(A.slice(0,3).map((x,a)=>x.slice(0,3).map((y,b)=>(y-B[a][b])/(2*hh))),[0,1,2].map(a=>[0,1,2].map(b=>T[b][a])));return[0,1,2].map(a=>(A[a][3]-B[a][3])/(2*hh)).concat([W[2][1],W[0][2],W[1][0]])});cer(D,J,k+' jacobiana derivando',1e-4*tam)}
   if(r.R)cer(r.R.map(f=>f.map(x=>vale(x,e))),r3(T),k+' matriz de giro')}}
 // inversas: las fórmulas de la página, copiadas a mano; tienen que devolver el punto en los dos casos
 const ir=(k,q,l)=>{const T=SR({...RB[k],l},q).at(-1);return[0,1,2].map(i=>T[i][3])},rr=(x,y,a,b,g)=>{const C=(x*x+y*y-a*a-b*b)/(2*a*b),q=g*Math.acos(C)/G;return[at(y,x)-at(b*s(q),a+b*c(q)),q]};
 for(let v=0;v<200;v++){const a=az(.5,2),b=az(.5,2),h=az(.5,2),R=az(Math.abs(a-b)+.01,a+b-.01),g=az(-180,180);
  for(const u of[1,-1]){let x=R*c(g),y=R*s(g);cer(ir('rr',rr(x,y,a,b,u),[a,b]),[x,y,0],'inversa rr');cer(dosT(a,b,[x,y],u),rr(x,y,a,b,u),'dibujo rr');
   {const ph=az(-80,80),w=R*c(ph),z=h+R*s(ph),X=w*c(g),Yy=w*s(g);cer(ir('codo',[at(-X,Yy),...rr(Math.hypot(X,Yy),z-h,a,b,u)],[h,a,b]),[X,Yy,z],'inversa codo');
    cer(ir('codo',[at(-X,Yy)+180,...rr(-Math.hypot(X,Yy),z-h,a,b,u)],[h,a,b]),[X,Yy,z],'codo hacia atrás')}
   {const rs=az(31,179),X=rs*c(g),Yy=rs*s(g),pz=az(-3,47),A=Math.acos((X*X+Yy*Yy-105**2-75**2)/(2*105*75))/G,q1=u>0?at(Yy,X)-at(75*s(A),105+75*c(A)):at(Yy,X)+at(75*s(A),105+75*c(A));cer(ir('scara',[q1,u*A,47-pz,az(-90,90)],RB.scara.l),[X,Yy,pz],'inversa scara',1e-5)}}
  // RPR: las cuatro ramas; las que valen llegan al punto y son distintas
  {const l3=az(.5,2),l4=az(.5,2),L=[a,b,l3,l4],Q0=[az(-180,180),az(-2,2),az(-180,180)],D=ir('rpr',Q0,L);let k=0,vuelve=false;for(const sr of[1,-1])for(const sq of[1,-1]){const r=sr*Math.hypot(D[0],D[1]),C=(r-l3)/l4;if(Math.abs(C)>1)continue;k++;const q3=sq*Math.acos(C)/G,Q=[at(D[1]/r,D[0]/r),D[2]-a-b-l4*s(q3),q3];cer(ir('rpr',Q,L),D,'inversa rpr');if(Q.every((v,i)=>Math.abs(i==1?v-Q0[i]:s((v-Q0[i])/2))<1e-5))vuelve=true}n++;if(k<2||!vuelve)mal.push('rpr: falta la solución de partida')}
  {const x=az(-3,3),y=az(-3,3),z=az(-3,3),S=Math.hypot(x,y);cer(ir('cil',[at(-x,y),z-a-b,S-h],[a,b,h]),[x,y,z],'inversa cil');cer(ir('esf',[at(y,x),-at(z-a,S),Math.hypot(S,z-a)],[a]),[x,y,z],'inversa esf')}
  {const q=[az(-180,180),az(-89,89),az(-180,180)],M=SR(RB.mun,q).at(-1),q5=Math.asin(M[2][2])/G,Q=[at(M[1][2],M[0][2]),q5,at(-M[2][1],M[2][0])];cer(Q,q,'muñeca',1e-5);cer(SR(RB.mun,[Q[0]+180,180-q5,Q[2]+180]).at(-1).slice(0,3).map(f=>f.slice(0,3)),M.slice(0,3).map(f=>f.slice(0,3)),'muñeca, la otra')}}
 // resultados resueltos a mano
 const q2=Math.SQRT2,q3=Math.sqrt(3),pos=k=>ir(k,RB[k].q,RB[k].l);
 for(const[k,v]of Object.entries({rr:[1,2,0],codo:[-1,0,2],cil:[-2,0,3],esf:[0,2,1],scara:[105*q2/2+75,105*q2/2,47],rprp:[0,1,1],prpr:[2,-3,3],rpr:[0,1,4]}))cer(pos(k),v,'P de '+k);
 {const S=SR(RB.prpr,RB.prpr.q);cer([0,1,2].map(i=>S[3][i][2]),[0,-1,0],'z3 prpr');cer([0,1,2].map(i=>SR(RB.rprp,RB.rprp.q)[2][i][3]),[0,1,3],'o2 rprp');cer(SR(RB.scara,RB.scara.q)[2],[[1,0,0,105*q2/2+75],[0,-1,0,105*q2/2],[0,0,-1,119],[0,0,0,1]],'0A2 scara');cer(+(105*q2/2+75).toFixed(2),149.25,'149.25');const J=jacN(RB.scara,RB.scara.q);cer(J[0][1]+J[1][1],224.246,'vy scara',1e-3);cer(jacN(RB.scara,[0,0,0,0]).map(x=>x[1]),[180,75,0,0],'fila y a cero')}
 cer(ir('rpr',[90,3,-90],[1,1,1,1]),[0,1,4],'rpr b');
 cer(ir('codo',[90,0,60],[1,1,1]),[-1.5,0,1+q3/2],'codo a');cer(ir('codo',[90,60,-60],[1,1,1]),[-1.5,0,1+q3/2],'codo b');cer(ir('cil',[90,1,1],[1,1,1]),[-2,0,3],'cil n');cer(ir('esf',[90,-45,q2],[1]),[0,1,2],'esf n');cer(ir('scara',[0,90,27,0],RB.scara.l),[105,75,20],'scara n1');cer(ir('scara',[dosT(105,75,[105,75],-1)[0],-90,27,0],RB.scara.l),[105,75,20],'scara n2');cer(ir('rr',[0,60],[1,1]),[1.5,q3/2,0],'rr a');cer(ir('rr',[60,-60],[1,1]),[1.5,q3/2,0],'rr b');
 for(const[y,x,v]of[[1,1,45],[1,q3,30],[q3,1,60],[1,0,90],[0,-1,180]])cer(at(y,x),v,'atan2');
 // modelo de los dos puntos: la velocidad sale de mover el robot un poco
 {const f=(p,h)=>[c(h/G)*p[0]-s(h/G)*p[1]+h*c(h/G),s(h/G)*p[0]+c(h/G)*p[1]+h*s(h/G),p[2]],v=p=>f(p,1e-5).map((x,i)=>(x-f(p,-1e-5)[i])/2e-5);cer(v([2,0,1]),[1,2,0],'vB');cer(v([2,1,1]),[0,2,0],'vP')}
 cer(EUL().r.slice(0,3).map(f=>f.slice(0,3)),[[0,0,-1],[-1,0,0],[0,1,0]],'Euler');
 {const M=placa()[3],V=(x,y)=>[0,1,2].map(i=>M[i][0]*x+M[i][1]*y+M[i][3]);cer([V(0,0),V(3,0),V(3,1),V(1,3)],[[-1,0,-3],[-1,3,-3],[-1,3,-4],[-1,1,-6]],'placa')}
 {const C=camara();cer([0,1,2].map(i=>C.bp[i][3]),[0,1,-2],'cámara a');cer([0,1,2].map(i=>C.bf[i][3]),[0,1,-1],'cámara b');cer(mul(C.b,C.bp),C.wp,'cámara, vuelta');cer(mul(C.bf,C.h),C.bp,'brida · útil')}
 for(const[v,t]of[[q3/2,'√3/2'],[-q2/2,'−√2/2'],[.5,'1/2'],[1.5,'3/2'],[2*q3,'2√3'],[0,'0'],[-0,'0'],[149.2462,'149.25'],[-1,'−1']]){n++;if(num(v)!=t)mal.push('num '+v+' '+num(v))}
 return{n,mal}});n+=r.n;mal.push(...r.mal.slice(0,12));
// calculadora para leer lo que pone en la página: números, raíces, vectores, senos y atan2. Si hay letras sin valor, null
const valor=t=>{const K=t.replace(/−/g,'-').match(/sen|cos|atan2|arccos|\d+(?:\.\d+)?|[-+·×\/(),√²°]|\S/g)||[];let i=0;const D=Math.PI/180,uno=v=>{if(v.length!=1)throw 0;return v[0]};
 const lista=()=>{if(K[i++]!='(')throw 0;const l=[sum()];while(K[i]==','){i++;l.push(sum())}if(K[i++]!=')')throw 0;return l},at=()=>{const k=K[i];if(k=='-'){i++;return at().map(x=>-x)}if(k=='√'){i++;return[Math.sqrt(uno(at()))]}if(k=='('){const l=lista();return l.length==1?l[0]:l.map(uno)}i++;if(k=='sen'||k=='cos'){const a=uno(lista()[0])*D;return[k=='cos'?Math.cos(a):Math.sin(a)]}if(k=='atan2'){const[y,x]=lista().map(uno);return[Math.atan2(y,x)/D]}if(!/^\d/.test(k||''))throw 0;return[+k]},pos=()=>{let v=at();while(K[i]=='²'||K[i]=='°'||K[i]=='√'){if(K[i]=='²')v=[uno(v)**2];else if(K[i]=='√'){i++;v=[uno(v)*Math.sqrt(uno(at()))];continue}i++}return v};
 const ter=()=>{let v=pos();for(;;){const k=K[i];if(k=='·'||k=='/'){i++;const b=pos();v=k=='/'?[uno(v)/uno(b)]:v.length==1?b.map(x=>x*v[0]):v.map(x=>x*uno(b))}else if(k=='×'){i++;const b=pos();if(v.length!=3||b.length!=3)throw 0;v=[v[1]*b[2]-v[2]*b[1],v[2]*b[0]-v[0]*b[2],v[0]*b[1]-v[1]*b[0]]}else return v}},sum=()=>{let v=ter();while(K[i]=='+'||K[i]=='-'){const g=K[i++]=='+'?1:-1,b=ter();if(b.length!=v.length)throw 0;v=v.map((x,j)=>x+g*b[j])}return v};try{const v=sum();return i==K.length?v:null}catch(e){return null}};
// la página: todas las secciones en los tres idiomas y en oscuro, sin textos sin traducir ni nada fuera de sitio
const idi=async(p,l)=>{await p.evaluate(l=>{const s=document.getElementById('s-idi');s.value=l;s.dispatchEvent(new Event('change',{bubbles:true}))},l)};
for(const w of[1366,390]){const q=w==1366?p:await abre(w,844,1,mal,null);for(const l of['es','va','en']){await q.evaluate(()=>window.sinTraducir=new Set());await idi(q,l);let k=0;
 for(const t of['b','d','j','i']){await q.click('#pt-'+t);const S=await q.$$eval('#ap-t button',b=>b.map(x=>x.dataset.s));for(const s of S){await q.click('#ap-'+s);k++;const e=await q.evaluate(()=>{const c=document.getElementById('ap-c');return{an:document.documentElement.scrollWidth-innerWidth,nan:/NaN|undefined|null|\{\}/.test(c.innerHTML),h:c.innerText.length,svg:[...c.querySelectorAll('svg text')].filter(t=>{const a=t.getBoundingClientRect(),b=t.ownerSVGElement.getBoundingClientRect();return a.width&&(a.left<b.left-2||a.right>b.right+2||a.top<b.top-3||a.bottom>b.bottom+3)}).map(t=>t.textContent).join()}});ok(e.an<=0,`${w} ${l} ${t}-${s} ancho ${e.an}`);ok(!e.nan&&e.h>150,`${l} ${t}-${s} contenido`);ok(!e.svg,`${w} ${l} ${t}-${s} letras cortadas: ${e.svg}`)}}
 ok(k==37,'secciones '+k);const f=await q.evaluate(()=>[...window.sinTraducir].filter(x=>!/^(Offs\(|MoveJ|MoveL|MoveC|sin)$/.test(x)));ok(l=='es'||!f.length,l+' sin traducir: '+f.slice(0,4).join(' | '))}
 // las cuentas escritas «a + d·z + a·x» dan el origen de la última columna
 await idi(q,'es');if(w==1366)for(const h of['d-rr','d-codo','d-cil','d-esf','d-scara','d-rprp','d-prpr','i-rpr']){await q.click('#pt-'+h[0]);await q.click('#ap-'+h.slice(2));const M=await q.evaluate(()=>{const n=t=>{t=t.replace('−','-').trim();const m=/^(-?)(\d*\.?\d*)(?:√(\d))?(?:\/(\d))?$/.exec(t);return(m[1]?-1:1)*(m[2]===''?1:+m[2])*Math.sqrt(m[3]||1)/(m[4]||1)},v=t=>t.replace(/[()]/g,'').split(',').map(n);const T=[...document.querySelectorAll('#ap-c table.apt')].find(t=>t.rows[0].cells.length==5&&/origen/i.test(t.rows[0].cells[4].textContent));return[...T.rows].slice(2).map(r=>{const s=[0,0,0];for(const x of r.cells[3].textContent.split(' + ')){const[k,u]=x.includes('·')?x.split('·'):['1',x];v(u).forEach((y,i)=>s[i]+=n(k)*y)}return Math.hypot(...v(r.cells[4].textContent).map((y,i)=>y-s[i]))})});ok(M.length>1&&M.every(x=>x<.02),h+' orígenes '+M)}
 // todas las igualdades escritas en las cuentas: los dos lados, calculados aparte, tienen que valer lo mismo
 if(w==1366){let m=0;for(const t of['b','d','j','i']){await q.click('#pt-'+t);for(const s of await q.$$eval('#ap-t button',b=>b.map(x=>x.dataset.s))){await q.click('#ap-'+s);const L=await q.evaluate(()=>[...document.querySelectorAll('#ap-c .cta,#ap-c .ec,#ap-c .apt td')].flatMap(e=>e.classList.contains('cta')?e.innerHTML.split('<br>').map(h=>{const d=document.createElement('p');d.innerHTML=h;return d.textContent}):e.querySelector('.mx')?[]:[e.textContent]));
  for(const l of L)for(const c of l.split(/ \/ (?=.*°)/)){const v=c.replace(/^[xyz]: /,'').replace(/[.]$/,'').split(' = ').map(valor).filter(x=>x!=null);if(v.length<2)continue;m++;const g=Math.max(1,...v.flat().map(Math.abs));ok(v.every(x=>x.length==v[0].length&&x.every((y,i)=>Math.abs(y-v[0][i])<(g>20?.01:1e-6))),`cuenta ${t}-${s}: ${c}`)}}}ok(m>200,'cuentas leídas '+m)}
 // enlaces, recuerdo al volver, deslizadores y chuleta
 await idi(q,'es');await q.click('#pt-d');await q.click('#ap-rprp');ok(await q.evaluate(()=>location.hash)=='#directa-rprp','enlace');await q.click('.viva [data-p="1"]');ok(/P = \(0, 1, 1\)/.test(await q.innerText('.viva .liv')),'datos del problema');await q.$eval('.viva input',e=>{e.value=0;e.dispatchEvent(new Event('input',{bubbles:true}))});ok(!/P = \(0, 1, 1\)/.test(await q.innerText('.viva .liv')),'deslizador');
 await q.reload();await q.waitForTimeout(300);ok(await q.isVisible('#p-apr')&&await q.getAttribute('#ap-rprp','aria-selected')=='true','se recuerda');
 await q.click('#pt-1');ok(await q.isVisible('#p-rob')&&!await q.isVisible('#p-apr'),'vuelve a MATLAB');await q.click('#pt-2');ok(await q.isVisible('#p-rap')&&!await q.isVisible('#p-apr'),'RAPID')}
console.log(mal.length?'MAL\n'+mal.join('\n'):`pestañas de estudio: ${n} comprobaciones, todo bien`)});

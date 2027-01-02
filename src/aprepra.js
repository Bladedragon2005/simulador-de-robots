/* ---------- «Practica tú»: problemas sin resolver, con pista y solución escondidas, y botón para cambiar los números ---------- */
/* PRA: los datos de cada problema. PAB: qué pistas y soluciones están abiertas, para no perderlas al ir a la teoría y volver */
const xt=(k,...v)=>{let i=0;return xp(k).replace(/\{\}/g,()=>v[i++])},azar=l=>l[Math.floor(Math.random()*l.length)],gir4=['x','y','z'].flatMap(e=>[90,-90,180].map(a=>[e,a]));
const PRA={mov:{a:-90,p:[0,2,1],m:[['T','x',1,0],['R','y',90,1],['R','z',90,0]]},cam:{c:[['z',90],['x',180]],pc:[3,1,3],b:[['x',90],['z',0]],pb:[1,0,1],r:['y',90],pp:[1,2,1],h:1},eul:{t:'ZYZ',a:[90,90,-90]},
 prr:[1,90,-90],pol:[90,1,90],tum:[1,90,1,-90],jprr:[1,0,90],jpol:[180,1,90],jtum:[0,90,1,90],irr:{l:2,al:60,q:120},ipol:{q:[30,1,0]}},PAB={};
const nuevaQ=T=>{let q;do q=[...T].map(t=>t=='R'?azar([-90,0,90,180]):azar([0,1,2]));while(q.filter(Boolean).length<T.length-1||[...T].every((t,i)=>t=='P'||q[i]%180==0));return q};
const NUEVO={mov:()=>{const g=azar(gir4),f=azar(gir4),t=['T',azar(['x','y','z']),azar([1,2,-1]),azar([0,1])],m=[['R',...g,1],['R',...f,0],t].sort(()=>Math.random()-.5);return{a:azar([0,90,-90,180]),p:[0,0,0].map(()=>azar([0,1,2])),m}},
 cam:()=>{const g=()=>[azar([['z',0],['z',90],['z',-90]]),azar([['x',90],['x',-90],['x',180],['y',90]])];return{c:g(),pc:[azar([2,3]),azar([0,1]),azar([2,3])],b:g(),pb:[azar([0,1]),azar([0,1]),azar([0,1])],r:azar(gir4),pp:[0,1,2].map(()=>azar([0,1,2])),h:azar([1,2])}},
 eul:()=>({t:azar(['ZXZ','ZYZ','XYZ','ZYX']),a:[0,1,2].map(()=>azar([90,-90,180]))}),
 irr:()=>{const q=azar([60,90,120]);return{l:azar([1,2]),al:azar(q==90?[0,45,90,135,-45]:[0,30,60,90,120,150,-30]),q}},
 ipol:()=>({q:[azar([0,30,45,60,90,120,135,150,180,-90,-45]),azar([1,2,3]),azar([0,0,180,180,90,-90])]})};
for(const k of['prr','pol','tum'])NUEVO[k]=NUEVO['j'+k]=()=>nuevaQ(RB[k].T);
/* botones de pista y solución, y un apartado del enunciado con los suyos */
const plie=(c,k,h)=>`<details class="pli ${c}"><summary>${xp(k)}</summary><div>${h}</div></details>`;
const apar=(l,pu,en,pi,so)=>`<section class="pap"><h3>${l?xp('Pa')+' '+l:Tx('Lo que piden')} <small>${pu=='1'?Tx('1 punto'):Tx`${pu} puntos`}</small></h3>${P(en)}${plie('pst','Pp',P(pi))}${plie('sol','Ps',so)}</section>`;
const otros=k=>`<div class="row otr"><button data-otros="${k}">${xp('Pn')}</button></div>`;
const gir2=(g,p)=>T0(mulM(rot(...g[0]),rot(...g[1])),p),gn=a=>num(a),npq=v=>/^\d+$/.test(num(v))?num(v):`(${num(v)})`;
/* 1. mover una pieza. Las matrices, tras cada movimiento */
const PZ4={p:[[0,0],[2,0],[2,1],[0,1]],n:['P','Q','R','S']};
const movT=d=>{const M=[T0(rot('z',d.a),d.p)];for(const[t,e,v,m]of d.m){const A=t=='R'?rot(e,v):tra(...['x','y','z'].map(x=>x==e?v:0)),B=M.at(-1);M.push(m?mulM(B,A):mulM(A,B))}return M};
const praMov=()=>{const d=PRA.mov,M=movT(d),F=M.at(-1),v={a:32,e:22},tam=Math.max(3.4,...M.flatMap(m=>PZ4.p.map(([x,y])=>.7*largo(mas(mas(colM(m,3),colM(m,0),x),colM(m,1),y))))),f=(T,o={})=>figT([{T:I4(),n:0,k:.9},{T,n:'A',k:.72}],{pieza:{T,...PZ4},W:330,H:270,min:tam,v,...o}),
 le=([t,e,a,m])=>xt(t=='R'?(m?'E7':'E8'):(m?'E9':'E10'),gn(a),m?e:e.toUpperCase()),ma=([t,e,a])=>`${t}<sub>${e}</sub>(${gn(a)})`,pr=d.m.reduce((s,m)=>m[3]?[...s,ma(m)]:[ma(m),...s],['<i>T</i><sub>0</sub>']).join(' · ');
 return situMov()+enun(xp('E1'))+`<div class="dosc"><div class="fg">${f(M[0],{W:440,H:320})}</div><div>${ec(letr('<i>T</i><sub>0</sub> = '),T4(M[0]))+P(xp('E2'))}<ol class="rec">${d.m.map(m=>`<li>${le(m)}.</li>`).join('')}</ol></div></div>`+
 apar('a','1,5',xp('E3'),xp('E5')+te('ord'),`<ol class="rec">${d.m.map(m=>`<li>${le(m)}. ${xp(m[3]?'E11':'E12')}</li>`).join('')}</ol>`+ec(letr(`<i>T</i> = ${pr}`))+P(xp('E13')+te('mat'))+tira(...d.m.map((m,i)=>tarj(`${i+1}. ${ma(m)}`,f(M[i+1]),ec(T4(M[i+1])))))+ec(letr('<i>T</i> = '),T4(F)))+
 apar('b','1',xp('E4'),xp('E6'),tabla([xp('E15'),Tx('en {A}'),xp('h4'),Tx('en el sistema fijo')],PZ4.p.map(([x,y],i)=>[PZ4.n[i],`(${x}, ${y}, 0)`,sumaP(colM(F,3),[x,colM(F,0)],[y,colM(F,1)]),vec(mas(mas(colM(F,3),colM(F,0),x),colM(F,1),y))]))+`<div class="fg fg1">${f(F,{W:440,H:320})}</div>`+ojo(xp('E14')))+otros('mov')};
/* 2. cámara, base, pieza y útil */
const camT=d=>{const c=gir2(d.c,d.pc),b=gir2(d.b,d.pb),p=mulM(tra(...d.pp),rot(...d.r)),wp=mulM(c,p),bi=invT(b),bp=mulM(bi,wp);return{c,b,p,wp,bi,bp,bf:mulM(bp,tra(0,0,-d.h))}};
const praCam=()=>{const d=PRA.cam,t=camT(d),k=(a,b)=>`<sup>${a}</sup><i>T</i><sub>${b}</sub>`,m=(a,b,T)=>ec(letr(k(a,b)+' = '),T4(T)),L=[t.c,t.b,t.wp].map(T=>.62*largo(colM(T,3)));
 return situCam(t.c)+enun(xp('C1'))+ec(letr(k('W','C')+' = '),T4(t.c),letr(k('W','B')+' = '),T4(t.b))+P(xp('C2'))+m('C','P',t.p)+P(xt('C3',d.h))+
 apar('a','1,5',`${xp('C4')} ${k('B','P')} = ?`,xp('C6')+te('cad'),pasosCad()+ec(letr(`${k('B','P')} = (${k('W','B')})<sup>−1</sup> · ${k('W','C')} · ${k('C','P')}`))+P(xp('C8')+te('inv'))+cuentaInv(t.b,t.bi)+m('B','W',t.bi)+P(xp('C9')+te('mat'))+ec(letr(k('W','P')+' = '),T4(t.c),letr('·'),T4(t.p),letr('='),T4(t.wp))+P(xp('C10'))+ec(letr(k('B','P')+' = '),T4(t.bi),letr('·'),T4(t.wp),letr('='),T4(t.bp))+
  `<div class="fg gr fg1">${figT([{T:I4(),n:'W'},{T:t.c,n:'C'},{T:t.b,n:'B'},{T:t.wp,n:'P'}],{W:640,H:400,l:.8,min:Math.max(3.8,...L.map(x=>x+1.2)),v:{a:-55,e:26},alt:Tx('Los cuatro sistemas en el mundo')})}</div>`)+
 apar('b','1',`${xp('C5')} ${k('B','F')} = ?`,xp('C7')+te('hom'),pasosBri()+P(xt('C11',d.h))+cuen(`${vec(colM(t.bp,3))} − ${d.h}·${vec(colM(t.bp,2))} = ${vec(colM(t.bf,3))}`)+m('B','F',t.bf))+otros('cam')};
/* 3. Euler */
const eulT=d=>{const M=[I4()];[...d.t.toLowerCase()].forEach((e,i)=>M.push(mulM(M[i],rot(e,d.a[i]))));return M};
const praEul=()=>{const d=PRA.eul,e=[...d.t.toLowerCase()],M=eulT(d),R=i=>rot(e[i],d.a[i]),n=i=>`R<sub>${e[i]}</sub>(${gn(d.a[i])})`,f=i=>figT([{T:M[i],g:1},{T:M[i+1]}],{W:340,H:230,min:2.2});
 return situEul()+enun(xt('O1',d.t,...d.a.map(gn)))+apar('','2,5',Tx('Da la matriz final.'),xp('O2')+te('eul'),ec(letr(`<i>R</i> = ${n(0)} · ${n(1)} · ${n(2)}`))+P(xp('O3')+te('mat'))+tira(tarj(n(0),f(0),ec(R3(M[1]))),tarj(`· ${n(1)}`,f(1),ec(R3(M[1]),letr('·'),R3(R(1)))+ec(letr('='),R3(M[2]))),tarj(`· ${n(2)}`,f(2),ec(R3(M[2]),letr('·'),R3(R(2)))+ec(letr('='),R3(M[3]))))+ec(letr('<i>R</i> = '),R3(M[3])))+otros('eul')};
/* 4 a 9. robots nuevos. Por qué va así cada sistema, mirando cómo quedan las dos z con el robot a cero */
const porque=(r,i)=>{const S=SR(r,r.q0),a=colM(S[i],2),b=colM(S[i+1],2),d=mas(colM(S[i+1],3),colM(S[i],3),-1),par=largo(cruz(a,b))<1e-9,t=r.dh[i],f=[];
 f.push(i==r.dh.length-1?'W.f':par?largo(cruz(a,d))<1e-9?'W.m':'W.p':'W.c');const h=f.map(k=>xp(k));if(r.T[i]=='P')h.push(xp('W.i'));const m=/^q\d([+-]\d+)$/.exec(t[0]);if(m)h.push(xt('W.g',gn(+m[1])));else if(/^\d+$/.test(t[0])&&t[0]!='0')h.push(xt('W.j',t[0]));if(t[3]!='0')h.push(xt('W.h',gn(+t[3])));return h.join(' ')};
const conQs=(id,q)=>{const r=RB[id];return q.map((v,i)=>`${Q('q'+(i+1))} = ${num(v)}${r.T[i]=='R'?'°':''}`).join(', ')},enD=(id,que)=>enun(xp(id+'.e'))+que()+`<div class="fg gr fg1">${fig(RB[id],RB[id].q0,{qs:1,cotas:1,P:1,sr:[0],lar:2,W:600,H:420,alt:Tx('El robot en 3D')})}</div>`+cajaL([[[...RB[id].T].map((_,i)=>Q('q'+(i+1))).join(', '),`${xp('Lq')} / ${xp('Lp')}`],...filEl(id)]);
const praDir=id=>{const r=RB[id],q=PRA[id],S=SR(r,q);r.q=q;return enD(id,queD)+
 apar('a','1,5',xp('D.a'),xp('D.c')+te('ejx'),tira(...r.dh.map((f,i)=>tarj(Tx`Fila ${i+1}: del ${i} al ${i+1}`,fig(r,r.q0,{W:340,H:265,sr:[i,i+1],foco:i,op:.32,alt:Tx`Sistemas ${i} y ${i+1}`}),P(porque(r,i)))))+tDH(r)+P(xp('D.e')+te('tab')))+
 apar('b','1',xt('D.b',conQs(id,q)),xp('D.d')+te('mfi'),andar(r,q)+P(`<b><i>P</i> = ${vec(colM(S.at(-1),3))}</b>`)+`<h4>${xp('D.f')}</h4>`+viva(id,'d'))+otros(id)};
const praJac=id=>{const r=RB[id],q=PRA['j'+id],S=SR(r,q),J=jacN(r,q),p=colM(S.at(-1),3),s=[0,1,2,3,4,5].map(k=>red(J.reduce((a,c)=>a+c[k],0))),c6=c=>`(${c.map(num).join(', ')})`;r.q=q;
 return enD(id,queJ)+P(xp('J.0'))+tDH(r)+
 apar('a','1,25',xt('J.a',conQs(id,q)),xp('J.d')+te('jac'),PX('Q.j3','J.h')+tabla([Tx('Motor'),Tx('Tipo'),Tx('su z'),Tx('su origen')],[...r.T].map((t,i)=>[i+1,t=='R'?Tx('giro'):Tx('corredera'),`${z_(i)} = ${vec(colM(S[i],2))}`,`${o_(i)} = ${vec(colM(S[i],3))}`]))+P(`<i>p</i> = ${vec(p)}`)+P(xp('J.i')+te('cru'))+
  tira(...[...r.T].map((t,i)=>{const z=colM(S[i],2),d=mas(p,colM(S[i],3),-1);return tarj(Tx`Columna ${i+1}`,fig(r,q,{W:340,H:265,col:i,op:.4,alt:Tx`Movimiento del motor ${i+1}`}),t=='R'?cuen(`<i>p</i> − ${o_(i)} = ${vec(d)}`,`${v_(i+1)} = ${z_(i)} × (<i>p</i> − ${o_(i)}) = ${vec(z)} × ${vec(d)}`,...cruzP(z,d),`${v_(i+1)} = ${vec(cruz(z,d))}`,`${w_(i+1)} = ${z_(i)} = ${vec(z)}`):cuen(`${v_(i+1)} = ${z_(i)} = ${vec(z)}`,`${w_(i+1)} = (0, 0, 0)`))}))+ec(letr('<i>J</i> = '),mat([0,1,2,3,4,5].map(k=>J.map(c=>c[k])))))+
 apar('b','0,25',xp('J.b'),xp('J.e')+te('usa'),P(xp('J.g'))+cuen(`${J.map(c6).join(' + ')} = ${c6(s)}`,`<i>v</i> = ${vec(s.slice(0,3))}`,`<i>ω</i> = ${vec(s.slice(3))}`))+
 apar('c','1',xp('J.c'),xp('J.f')+te('der'),leyenda(id,'j')+ec(letr('<i>J</i> = '),mat([0,1,2,3,4,5].map(k=>r.J.map(c=>c[k])),x=>pinta1(x)))+(r.def?P(Tx('donde ')+Object.entries(r.def).map(([k,v])=>`<i>${k}</i> = ${Q(v)}`).join(', ')+'.'):'')+jacLetras(id))+otros('j'+id)};
/* 10. RR con los dos tramos iguales */
const a180=a=>red(((a%360)+540)%360-180)||0,rrS=d=>[1,-1].map(s=>[a180(d.al-s*d.q/2),s*d.q].map(x=>x==-180?180:x)),rrP=d=>[cosd(d.al),sind(d.al)].map(x=>red(2*d.l*cosd(d.q/2)*x));
const praRR=()=>{const d=PRA.irr,p=rrP(d),S=rrS(d),l=d.l,r2=red(p[0]**2+p[1]**2),R=2*l,q=n=>Q('q'+n),g=x=>num(x)+'°',c=(r2-2*l*l)/(2*l*l),u=S[0],tri=s=>triang({l1:l,l2:l,p,s:[s],q:true,W:360,H:300,box:[-1.05*R,1.05*R,-1.02*R,1.02*R],alt:Tx(s>0?'Solución 1':'Solución 2')});
 return enun(xt('I.a',l,...p.map(num)))+queI('Q.i1')+cajaL([[`${q(1)}, ${q(2)}`,xp('Lq')],...filEl('rr')])+apar('','2,5',Tx('Da la solución con los pasos.'),xp('I.b')+te('cos'),P(xp('I.c')+te('pit'))+cuen(`<i>r</i>² = ${npq(p[0])}² + ${npq(p[1])}² = ${num(r2)}`)+P(xp('I.d')+te('cos','arc').replace(/<\/a> <a/,'</a> · <a'))+cuen(`cos ${q(2)} = (<i>r</i>² − ${Q('l1')}² − ${Q('l2')}²) / (2·${Q('l1')}·${Q('l2')}) = (${num(r2)} − ${l*l} − ${l*l}) / ${2*l*l} = ${num(c)}`,`${q(2)} = ${g(d.q)} / ${g(-d.q)}`)+
  P(xp('I.e')+te('atan'))+cuen(`α = atan2(${num(p[1])}, ${num(p[0])}) = ${g(d.al)}`,`β = ${q(2)} / 2`)+P(xp('I.f'))+cuen(...S.map(([,b])=>`${q(1)} = ${g(d.al)} − ${b<0?`(${g(b/2)})`:g(b/2)} = ${g(red(d.al-b/2))}${Math.abs(d.al-b/2)>180.01?` = ${g(a180(d.al-b/2))}`:''}`.replace(/ = (\S+) = (\S+)$/,(m,a,b)=>`; ${b}`)))+P(`<b>${xp('I.r')}: ${S.map(s=>`(${s.map(g).join(', ')})`).join(', ')}.</b>`)+
  tira(tarj(Tx('Solución 1'),tri(1),''),tarj(Tx('Solución 2'),tri(-1),''))+P(xp('I.g')+te('cor'))+cuen(...[['x','cos',0],['y',Tx('sen'),1]].map(([n,f,i])=>`<i>${n}</i> = ${l}·${f}(${g(u[0])}) + ${l}·${f}(${g(red(u[0]+u[1]))}) = ${num(p[i])}`)))+otros('irr')};
/* 11. RPR: el robot de la directa 5, al revés. Todas las cotas valen 1 */
const polS=p=>{const s=red(p[2]-1),r=Math.hypot(p[0],p[1]),a=Math.asin(Math.max(-1,Math.min(1,s)))/G,L=[...new Set([a,180-a].map(x=>num(a180(x)==-180?180:a180(x))))].map(x=>+x.replace('−','-'));return{s,r,q1:red(Math.atan2(red(p[1]),red(p[0]))/G),t:L.map(q3=>[q3,red(r-1-cosd(q3))])}};
const praPol=()=>{const r=RB.pol,p=colM(SR(r,PRA.ipol.q).at(-1),3),v=polS(p),q=n=>Q('q'+n),g=x=>num(x)+'°',ok=v.t.filter(x=>x[1]>=0),R=num(v.r);
 return enun(xp('I.h')+ec(letr('<i>P</i> = '),mat([['(1+q2+c3)*c1'],['(1+q2+c3)*s1'],['1+s3']],x=>pinta1(x)))+xt('I.i',...p.map(num)))+queI('Q.i1')+cajaL([[`${q(1)}, ${q(3)}`,xp('Lq')],[q(2),xp('Lp')],...filTri(['c1','c3']),['<i>P</i>',xp('LP')]])+`<div class="fg gr fg1">${fig(r,r.q0,{qs:1,P:1,sr:[0],W:560,H:360,alt:Tx('El robot en 3D')})}</div>`+
 apar('','2,5',Tx('Da la solución con los pasos.'),xp('I.j')+te('sen'),P(xp('I.k')+te('sen'))+cuen(`${Tx('sen')} ${q(3)} = <i>z</i> − 1 = ${num(p[2])} − 1 = ${num(v.s)}`,`${q(3)} = ${v.t.map(x=>g(x[0])).join(' / ')}`)+(v.t.length<2?P(xp('I.p')):'')+
  P(xp('I.l')+te('atan'))+cuen(`<i>r</i> = √(${npq(p[0])}² + ${npq(p[1])}²) = ${R}`,`${q(1)} = atan2(${num(p[1])}, ${num(p[0])}) = ${g(v.q1)}`)+P(xp('I.m')+te('sen'))+cuen(`<i>r</i> = 1 + ${q(2)} + cos ${q(3)}`,...v.t.map(([a,b])=>`${q(2)} = ${R} − 1 − cos(${g(a)}) = ${num(b)}${b<0?`; ${xp('I.n')}`:''}`))+
  P(`<b>${xp('I.q')}: ${ok.map(([a,b])=>`(${g(v.q1)}, ${num(b)}, ${g(a)})`).join(', ')}.</b>`)+tira(...ok.map(([a,b],i)=>tarj(Tx(i?'Solución 2':'Solución 1'),fig(r,[v.q1,b,a],{P:1,W:360,H:280,alt:Tx(i?'Solución 2':'Solución 1')}),'')))+ojo(xp('I.o')))+otros('ipol')};
const APP=()=>[['uso',xp('Pu'),PX('Pu1','Pu2')+`<ol class="rec">${['Pu3','Pu4','Pu5'].map(k=>`<li>${xp(k)}</li>`).join('')}</ol>`+ojo(xp('Pu6'))],
 ...[['mov',praMov],['cam',praCam],['eul',praEul],...['prr','pol','tum'].map(k=>[k,()=>praDir(k)]),...['prr','pol','tum'].map(k=>['j'+k,()=>praJac(k)]),['irr',praRR],['ipol',praPol]].map(([k,f],i)=>[k,xp('P'+(i+1)),EST.p==k?f():''])];/* solo se dibuja el que se ve */
APR.p=[()=>xp('Pt'),APP];
/* se guarda lo abierto y, al volver a pintar, se abre igual */
const abrePl=k=>{const a=PAB[k+EST[k]]||[];$('ap-c').querySelectorAll('.pli').forEach((d,i)=>d.open=a.includes(i))};
$('ap-c').addEventListener('toggle',e=>{if(!e.target.isConnected||!e.target.matches?.('.pli'))return;PAB[AP+EST[AP]]=[...$('ap-c').querySelectorAll('.pli')].flatMap((d,i)=>d.open?[i]:[])},true);
$('ap-c').addEventListener('click',e=>{const b=e.target.closest('[data-otros]');if(!b)return;const k=b.dataset.otros,a=JSON.stringify(PRA[k]);for(let i=0;i<20&&JSON.stringify(PRA[k])==a;i++)PRA[k]=NUEVO[k]();PAB[AP+EST[AP]]=[];pintaAp(AP,true)});

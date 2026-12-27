/* ---------- las respuestas, tal como las pide cada ejercicio: de qué examen sale, apartado, puntos y resultado ---------- */
/* de dónde sale cada problema: pestaña.apartado y el texto con su título. Los de examen llevan ★ */
const FUENTE={'b.euler':'fe1','b.homog':'f1m1','b.cadena':'f1m2','d.rr':'fe2','d.codo':'fcd','d.cil':'fcd','d.esf':'fcd','d.scara':'f19d','d.rprp':'f2m1','d.prpr':'f2m2','j.rr':'fe3','j.codo':'fpr','j.cil':'fpr','j.esf':'fpr','j.scara':'f19i','j.rprp':'fpr','j.prpr':'fpr','j.rp':'f4m1','i.rr':'fe4','i.codo':'fci','i.cil':'fci','i.esf':'fci','i.scara':'f19i','i.rpr':'f3m1','i.mun':'fci'};
const deExamen=k=>/^f(\d|e)/.test(FUENTE[k]||'');
const RESP=(()=>{
 const px='<i>p</i><sub>x</sub>',py='<i>p</i><sub>y</sub>',q=n=>Q('q'+n),l=n=>Q('l'+n),x='<i>x</i>',y='<i>y</i>',z='<i>z</i>',se=()=>Tx('sen');
 const pos=id=>{const r=RB[id];return`<i>P</i> = ${vec(colM(SR(r,r.q).at(-1),3))}`},letP=id=>{const r=RB[id];return ec(letr('<i>P</i> = '),mat(r.p.map(v=>[v]),v=>pinta1(v)))+donde(r)};
 const donde=r=>r.def?P(Tx('donde ')+Object.entries(r.def).map(([k,v])=>`<i>${k}</i> = ${Q(v)}`).join(', ')+'.'):'';
 const ejes=(T,n)=>[n,...[3,0,1,2].map(j=>vec(colM(T,j)))],cab=()=>[xp('sis'),Tx('Origen'),x,y,z];
 /* los sistemas de un robot parado en q: dibujo y una fila por sistema */
 const dibu=(id,q0)=>{const r=RB[id];return`<div class="fg">${fig(r,q0,{sr:r.dh.map((_,i)=>i).concat(r.dh.length),op:.3,lar:1.9,alt:xp('q8')})}</div>`};
 const sist=(id,q0)=>{const r=RB[id];return dibu(id,q0)+tabla([xp('sis'),Tx('Origen'),x,z],SR(r,q0).map((T,i)=>[i,...[3,0,2].map(j=>vec(colM(T,j)))]))};
 const razon=(...k)=>PX('q11')+`<ul class="rec">${k.map(v=>`<li>${xp(v)}</li>`).join('')}</ul>`;
 const Jlet=r=>ec(letr('<i>J</i> = '),mat([0,1,2,3,4,5].map(k=>r.J.map(c=>c[k])),v=>pinta1(v)))+donde(r),Jnum=r=>ec(letr('<i>J</i> = '),mat([0,1,2,3,4,5].map(k=>jacN(r,r.q).map(c=>c[k])),num));
 const clase=id=>()=>[['x0','',xp('q9'),tDH(RB[id])],['x5','',xp('q12'),letP(id)+P(pos(id))]],prac=id=>()=>[['x6','',xp('q33'),Jlet(RB[id])+P(`${qs(RB[id])}; ${ls(RB[id])}:`)+Jnum(RB[id])]];
 const a=Tx,uno=()=>a('1 punto'),med=()=>a('0,5 puntos');
 return{
 'b.euler':()=>[['x0','',xp('q1'),ec(letr('<i>R</i> = R<sub>z</sub>(90) · R<sub>x</sub>(−90) · R<sub>z</sub>(180) = '),R3(EUL().r))]],
 'b.homog':()=>{const T=placa()[3],v=(X,Y)=>vec([0,1,2].map(i=>T[i][0]*X+T[i][1]*Y+T[i][3])),f=p=>`<div class="fg">${figT([{T:I4(),n:0,k:.9},{T,n:'A',k:1.1}],{...(p?{pieza:{T,...PZ}}:{}),W:400,H:290,min:4.5,v:{a:32,e:20}})}</div>`;return[
  ['a',uno(),xp('q2'),ec(letr('<sup>0</sup><i>T</i><sub>A</sub> = R<sub>y</sub>(180) · T<sub>z</sub>(2) · T(1, 0, 1) · R<sub>z</sub>(90) · R<sub>x</sub>(90)'))+ec(letr('<sup>0</sup><i>T</i><sub>A</sub> = '),T4(T))],
  ['b',uno(),xp('q3'),P(`P = ${v(0,0)}, Q = ${v(3,0)}, R = ${v(3,1)}, U = ${v(1,3)}`)+PX('q3b')+P(`S = ${v(1,1)}, V = ${v(0,3)}`)+f(1)],
  ['c',med(),xp('q4'),PX('q4b')+tabla(cab(),[ejes(T,'{A}')])+f(0)]]},
 'b.cadena':()=>{const c=camara(),wf=mulM(c.c,mulM(c.p,invT(c.h)));return[
  ['a',uno(),xp('q5'),ec(letr('<sup>B</sup><i>T</i><sub>P</sub> = (<sup>W</sup><i>T</i><sub>B</sub>)<sup>−1</sup> · <sup>W</sup><i>T</i><sub>C</sub> · <sup>C</sup><i>T</i><sub>P</sub> = '),T4(c.bp))],
  ['b',uno(),xp('q6'),ec(letr('<sup>B</sup><i>T</i><sub>F</sub> = <sup>B</sup><i>T</i><sub>P</sub> · (<sup>F</sup><i>T</i><sub>H</sub>)<sup>−1</sup> = '),T4(c.bf))],
  ['c',med(),xp('q7'),PX('q7b')+tabla(cab(),[ejes(c.c,'{C}'),ejes(c.b,'{B}'),ejes(c.wp,'{P} = {H}'),ejes(wf,'{F}')])+`<div class="fg">${figT([{T:I4(),n:'W'},{T:c.c,n:'C'},{T:c.b,n:'B'},{T:c.wp,n:'P'},{T:wf,n:'F'}],{W:640,H:400,l:.7,min:3.5,v:{a:-55,e:26},alt:xp('q7')})}</div>`]]},
 'd.rr':()=>[['x0','',xp('q8')+' '+xp('q9'),dibu('rr',RB.rr.q0)+tDH(RB.rr)],['x5','',xp('q12')+' '+xp('x4')+'.',letP('rr')+P(pos('rr'))]],
 'd.codo':clase('codo'),'d.cil':clase('cil'),'d.esf':clase('esf'),
 'd.scara':()=>[['a','10 %',xp('q14'),PX('q14b')],['b','10 %',xp('q15'),PX('q15b')],['c','30 %',xp('q16'),PX('q10c')+sist('scara',RB.scara.q0)],
  ['d','20 %',xp('q17'),tabla(['','θ','d','a','α'],[[1,q(1),119,105,'0°'],[2,q(2),0,75,'180°'],[3,'0°',`72 + ${q(3)}`,0,'0°'],[4,q(4),0,0,'0°']])],
  ['e','20 %',xp('q18'),ec(letr(A_(0,2)+' = '),T4(SR(RB.scara,RB.scara.q)[2]))],['f','10 %',xp('q25'),P(Tx('No. Con el brazo estirado llega a 105 + 75 = 180 mm, y 200 es más. La altura sí la alcanza, bajando la corredera 47 mm.'))]],
 'd.rprp':()=>[['a',a('1,5 puntos'),xp('q10'),tDH(RB.rprp)+razon('r1','r2','r3','r4')+PX('q10b')+sist('rprp',RB.rprp.q0)],['b',uno(),xp('q12'),P(`${qs(RB.rprp)}:`)+P(pos('rprp'))]],
 'd.prpr':()=>[['a',a('1,5 puntos'),xp('q10'),tDH(RB.prpr)+razon('r5','r6','r7','r8')+PX('q10b')+sist('prpr',RB.prpr.q0)],['b',uno(),xp('q13'),P(`${qs(RB.prpr)}:`)+P(pos('prpr'))+P(`${xp('q13b')} ${z_(3)} = ${vec(colM(SR(RB.prpr,RB.prpr.q)[3],2))}`)]],
 'j.rr':()=>[['x0','',xp('q19'),Jlet(RB.rr)]],
 'j.codo':prac('codo'),'j.cil':prac('cil'),'j.esf':prac('esf'),'j.rprp':prac('rprp'),'j.prpr':prac('prpr'),
 'j.scara':()=>[['d','10 %',xp('q24'),ec(letr('<i>J</i> = '),mat([['0','0','0','0'],['180','75','0','0'],['0','0','−1','0'],['0','0','0','0'],['0','0','0','0'],['1','1','1','−1']],v=>v))+P(Tx('No. La tercera columna es de una corredera y tiene un 1 en la última fila, como si girara. Una corredera siempre lleva (0, 0, 0) abajo. El resto está bien: 180 es 105 + 75.'))],
  ['e','10 %',xp('q26'),PX('q26b')+Jnum(RB.scara)+P(Tx('Multiplicas la segunda fila por las velocidades (1, 1, 0, 0):'))+P(Tx('149.25 · 1 + 75 · 1 = 224.25 mm/s.'))],
  ['f','10 %',xp('q27'),P(Tx('Los que no tienen ceros en las tres últimas filas: el 1, el 2 y el 4. El giro total es q₁ + q₂ − q₄. La corredera solo cambia la altura.'))]],
 'j.rp':()=>{const{B,P:p,z:e,x:u}=BP,b=BP.v('B'),v=BP.v('P'),J=(n,w)=>letr(`<i>J</i><sub>${n}</sub> = `)+mat([...w.map((t,i)=>[t,u[i]]),[0,0],[0,0],[1,0]]),d=mas(p,B,-1);return[
  ['a',a('1,25 puntos'),xp('q30'),`<div class="ec">${J('B',b)}${J('P',v)}</div>`+PX('bp11')],
  ['b',uno(),xp('q31'),P(`${v_('B')} = ${vec(mas(b,u))}, ${v_('P')} = ${vec(mas(v,u))}`)+cuen(`${v_('P')} − ${v_('B')} = ${vec(mas(v,b,-1))}`,`<i>ω</i> × (<i>P</i> − <i>B</i>) = ${vec(e)} × ${vec(d)} = ${vec(cruz(e,d))}`)],['c',a('0,25 puntos'),xp('q32'),PX('bp17')]]},
 'i.rr':()=>[['x0','',xp('q20'),tabla(null,[[q(2),`± arccos((${px}² + ${py}² − ${l(1)}² − ${l(2)}²) / (2·${l(1)}·${l(2)}))`],[q(1),`atan2(${py}, ${px}) − atan2(${l(2)}·${se()} ${q(2)}, ${l(1)} + ${l(2)}·cos ${q(2)})`]])+PX('q20b')]],
 'i.codo':()=>[['x0','',xp('q34'),tabla(null,[[q(1),`atan2(−${x}, ${y})`],['<i>s</i>',`√(${x}² + ${y}²)`],['<i>h</i>',`${z} − ${l(1)}`],[q(3),`± arccos((<i>s</i>² + <i>h</i>² − ${l(2)}² − ${l(3)}²) / (2·${l(2)}·${l(3)}))`],[q(2),`atan2(<i>h</i>, <i>s</i>) − atan2(${l(3)}·${se()} ${q(3)}, ${l(2)} + ${l(3)}·cos ${q(3)})`]])],['x5','','(−3/2, 0, 1 + √3/2)',P(Tx('(90°, 0°, 60°) con el codo abajo y (90°, 60°, −60°) con el codo arriba.'))]],
 'i.cil':()=>[['x0','',xp('q34'),tabla(null,[[q(1),`atan2(−${x}, ${y})`],[q(2),`${z} − ${l(1)} − ${l(2)}`],[q(3),`√(${x}² + ${y}²) − ${l(3)}`]])],['x5','','(−2, 0, 3)',P(`${q(1)} = 90°, ${q(2)} = 1, ${q(3)} = 1`)]],
 'i.esf':()=>[['x0','',xp('q34'),tabla(null,[[q(1),`atan2(${y}, ${x})`],['<i>s</i>',`√(${x}² + ${y}²)`],['<i>h</i>',`${z} − ${l(1)}`],[q(2),'−atan2(<i>h</i>, <i>s</i>)'],[q(3),'√(<i>s</i>² + <i>h</i>²)']])],['x5','','(0, 1, 2)',P(`${q(1)} = 90°, ${q(2)} = −45°, ${q(3)} = √2`)]],
 'i.scara':()=>{const A='<i>a</i><sub>1</sub>',B='<i>a</i><sub>2</sub>',D=`((${px}² + ${py}² − ${A}² − ${B}²) / (2·${A}·${B}))`,f=s=>`atan2(${py}, ${px}) ${s} atan2(${B}·${se()}|${q(2)}|, ${A} + ${B}·cos ${q(2)})`,h='47 − <i>p</i><sub>z</sub>';return[
  ['a','50 %',xp('q21'),tabla(['',Tx('Solución 1'),Tx('Solución 2')],[[q(1),f('−'),f('+')],[q(2),`arccos${D}`,`−arccos${D}`],[q(3),h,h]])],['b','10 %',xp('q22'),PX('q22b')],['c','10 %',xp('q23'),PX('q23b')]]},
 'i.rpr':()=>[['x7','',xp('q28'),letP('rpr')],['x8','',xp('q29'),tabla(null,[['<i>r</i>',`± √(${x}² + ${y}²)`],[q(1),`atan2(${y}/<i>r</i>, ${x}/<i>r</i>)`],[q(3),`± arccos((<i>r</i> − ${l(3)}) / ${l(4)})`],[q(2),`${z} − ${l(1)} − ${l(2)} − ${l(4)}·${se()} ${q(3)}`]])+PX('q29b')]],
 'i.mun':()=>[['x0','',xp('q35'),tabla(['','θ','d','a','α'],[[4,`${q(4)} + 180°`,l(4),0,'−90°'],[5,`${q(5)} − 90°`,0,0,'90°'],[6,q(6),l(6),0,0]])+tabla(null,[[q(5),`${Tx('arcsen')} <i>r</i><sub>33</sub>`],[q(4),'atan2(<i>r</i><sub>23</sub>, <i>r</i><sub>13</sub>)'],[q(6),'atan2(−<i>r</i><sub>32</sub>, <i>r</i><sub>31</sub>)']])]]}})();
const NOTAS={'j.scara':'x3','i.scara':'x2','i.rpr':'x1'};
/* la caja del final de cada problema */
const cajaResp=k=>{if(!RESP[k])return'';const L={a:()=>Tx('Apartado a'),b:()=>Tx('Apartado b'),c:()=>Tx('Apartado c'),d:()=>Tx('Apartado d'),e:()=>Tx('Apartado e'),f:()=>Tx('Apartado f')};return`<div class="resu exa"><h3>${Tx('Respuestas')}. ${xp(FUENTE[k])}</h3>${NOTAS[k]?PX(NOTAS[k]):''}${RESP[k]().map(([n,pt,pide,h])=>`<div class="apa"><h4>${L[n]?L[n]():xp(n)}${pt?` <small>${pt}</small>`:''}</h4><p class="pide">${pide}</p>${h}</div>`).join('')}</div>`};

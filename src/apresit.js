/* ---------- la situación de los ejercicios de espacial: qué es cada sistema, cómo se lee una matriz y qué hay que hacer ---------- */
const TWC=(a,b)=>`<sup>${a}</sup><i>T</i><sub>${b}</sub>`;
/* caja con lo que hay que saber antes del enunciado y la lista de lo que se pide */
const situ=(h,q)=>`<div class="situ"><h3>${xp('S.h')}</h3>${h}<h3>${xp('S.q')}</h3>${q}</div>`;
const pide=(...x)=>`<ol class="rec abc">${x.map(t=>`<li>${t}</li>`).join('')}</ol>`;
/* hacia qué eje del mundo mira una columna de una matriz de giros de 90° */
const ejeDe=c=>{const i=c.findIndex(v=>Math.abs(v)>.5);return(c[i]<0?'−':'')+'xyz'[i]};
const figSit=()=>{const t=(x,y,s,a='middle',c='var(--ink)')=>`<text x="${x}" y="${y}" style="text-anchor:${a};fill:${c};font:700 21px sans-serif;stroke:none">${s}</text>`,
 l=(d,c='var(--ink)',w=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${o}/>`,
 pun=(x,y,a,c)=>`<path d="M0 0L-12 -5.5L-12 5.5Z" transform="translate(${x} ${y}) rotate(${a})" fill="${c}"/>`,K='var(--blue)',Q='var(--mag)',caja='fill="var(--pan)" stroke="var(--ink)" stroke-width="2"',
 n={W:Tx('mundo'),C:Tx('cámara'),B:Tx('base'),P:Tx('pieza'),F:Tx('brida'),H:Tx('útil')},e=k=>`{${k}} ${n[k]}`;
 return`<svg viewBox="0 0 712 345" role="img" aria-label="${xp('S.alt')}">`+
 l('M20 300H660','var(--line)')+
 l('M50 300V245M50 300H105')+pun(50,240,-90,'var(--ink)')+pun(110,300,0,'var(--ink)')+`<circle cx="50" cy="300" r="5" fill="var(--ink)"/>`+t(20,332,e('W'),'start')+
 `<path d="M215 300L228 262H272L285 300Z" ${caja}/>`+l('M250 262L270 160L385 125V150','var(--ink)',17)+l('M250 262L270 160L385 125V150','var(--pan)',13)+[[250,256],[270,160],[385,125]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" ${caja}/>`).join('')+t(250,332,e('B'))+
 `<rect x="362" y="150" width="46" height="9" rx="2" ${caja}/>`+t(414,162,e('F'),'start')+
 l('M385 160V176M369 200V176H401V200','var(--ink)',5)+t(414,198,e('H'),'start')+
 `<rect x="505" y="262" width="110" height="8" ${caja}/>`+l('M517 270V300M603 270V300')+`<rect x="543" y="232" width="34" height="30" ${caja}/>`+t(560,332,e('P'))+
 l('M540 84L515 230M580 84L605 230','var(--line)',1.5,'stroke-dasharray="3 5"')+`<rect x="534" y="40" width="52" height="30" rx="4" ${caja}/><path d="M549 70H571L578 84H542Z" ${caja}/>`+t(596,60,e('C'),'start')+
 l('M64 288C120 60 330 25 520 53',K,3)+pun(530,55,8,K)+l('M118 288C145 268 180 268 206 284',K,3)+pun(214,290,34,K)+l('M560 92V216',K,3)+pun(560,226,90,K)+
 l('M292 288C370 232 450 222 526 243',Q,3,'stroke-dasharray="9 6"')+pun(537,247,17,Q)+
`</svg>`};
/* cámara, robot y útil: c es la matriz de la cámara vista desde el mundo */
const situCam=c=>situ(P(xp('S.0'))+`<div class="fg fg1">${figSit()}</div><p class="leys"><span>${xp('S.k')}</span><span>${xp('S.p')}</span></p>`+tabla(null,['W','C','B','P','F','H'].map(k=>[`{${k}}`,xp('S.'+k)]))+P(`${TWC('W','C')} ${xp('S.l')} ${xt('S.m',vec(colM(c,3)),ejeDe(colM(c,2)))}`),
 P(xp('S.1'))+pide(`${xp('S.a')} ${TWC('B','P')}.`,`${xp('S.b')} ${TWC('B','F')}.`));
const situMov=()=>situ(P(xp('S.v0'))+P(`<i>T</i><sub>0</sub> ${xp('S.v1')}`)+P(xp('S.no')),pide(xp('S.va'),xp('S.vb')));
const situEul=()=>situ(P(xp('S.e0')),P(xp('S.e1')));
/* los pasos para escribir la cadena: el camino de la base a la pieza. Azul, la flecha que te dan; morado, la que se recorre en contra */
const figCad=()=>{const N=[['B',Tx('base')],['W',Tx('mundo')],['C',Tx('cámara')],['P',Tx('pieza')]],X=i=>62+i*146,t=(x,y,s,c='var(--ink)',z=18)=>`<text x="${x}" y="${y}" style="text-anchor:middle;fill:${c};font:700 ${z}px sans-serif;stroke:none">${s}</text>`;
 return`<svg viewBox="0 0 562 150" role="img" aria-label="${xp('N.alt')}">`+[0,1,2].map(i=>{const no=!i,c=no?'var(--mag)':'var(--blue)',a=X(i)+32,b=X(i+1)-32,p=no?a:b,d=no?1:-1;return`<path d="M${no?a+10:a} 70H${no?b:b-10}" stroke="${c}" stroke-width="3" fill="none"/><path d="M${p} 70l${13*d} -6.5v13Z" fill="${c}"/>`+t((a+b)/2,48,xp(no?'N.no':'N.si'),c,16)}).join('')+
 N.map(([k,n],i)=>`<circle cx="${X(i)}" cy="70" r="25" fill="var(--pan)" stroke="var(--ink)" stroke-width="2"/>`+t(X(i),77,k,'var(--ink)',21)+t(X(i),122,n)).join('')+`</svg>`};
const invX=x=>`(${x})<sup>−1</sup>`,tramos=f=>tabla(['N.t','N.d','N.v','N.e'].map(k=>xp(k)),f.map(([t,m,si])=>[t,m,xp(si?'N.si':'N.no'),si?m:invX(m)]));
const pasosCad=()=>`<h4>${xp('N.h')}</h4><ol class="rec">${[1,2,3,4,5].map(i=>`<li>${xp('N.'+i)}</li>`).join('')}</ol><div class="fg fg1">${figCad()}</div>`+tramos([['B → W',TWC('W','B'),0],['W → C',TWC('W','C'),1],['C → P',TWC('C','P'),1]])+ojo(xp('N.w'));
const pasosBri=()=>P(xp('N.b'))+tramos([['B → P',TWC('B','P'),1],['H → F',TWC('F','H'),0]])+ec(letr(`${TWC('B','F')} = ${TWC('B','P')} · ${invX(TWC('F','H'))}`));
/* la posición de la inversa de la base: de qué columna sale cada número y por qué. b es la matriz de la base y bi, su inversa */
const cuentaInv=(b,bi)=>{const p=colM(b,3);return P(xp('V.0'))+P(xp('V.1'))+`<div class="cols">${tabla([TWC('W','B'),...[...'xyz'].map(e=>xt('V.c',e)),xp('V.o')],[0,1,2].map(i=>['xyz'[i],...[0,1,2,3].map(j=>num(b[i][j]))]))}</div>`+P(xt('V.5',vec(colM(b,1)),ejeDe(colM(b,1))))+P(xp('V.6'))+tabla(['V.f','V.e','V.p'].map(k=>xp(k)),[0,1,2].map(i=>['xyz'[i],vec(colM(b,i)),vec(p)]))+P(xp('V.2'))+cuen(...[0,1,2].map(i=>`${'xyz'[i]}: −(${[0,1,2].map(j=>`${np(bi[i][j])}·${np(p[j])}`).join(' + ')}) = ${num(bi[i][3])}`))+ojo(xp('V.3'))+P(xp('V.4'))};
/* qué hay que hacer, en corto, debajo del enunciado de cada problema de directa, jacobiana e inversa */
const quehacer=(...p)=>`<div class="situ"><h3>${xp('S.q')}</h3>${p.join('')}</div>`,pasosQ=(...k)=>`<ol class="rec">${k.map(x=>`<li>${xp(x)}</li>`).join('')}</ol>`;
const queD=()=>quehacer(P(xp('Q.d0')),pasosQ('Q.d1','Q.d2'),P(xp('Q.co'))),queJ=()=>quehacer(P(xp('Q.j0')),pasosQ('Q.j1','Q.j2')),queI=k=>quehacer(P(xp(k)));
const situPla=()=>situ(P(xp('S.g0'))+P(xp('S.no')),pide(xp('S.va'),xp('S.vb')));

/* ---------- enlaces a la teoría: «(ir a la teoría)» en cada cálculo, y un botón que devuelve al mismo punto del ejercicio ---------- */
/* nombre corto: pestaña, apartado y ancla dentro de él */
const TEO={eul:['b','euler'],sen:['b','trig'],n90:['b','trig','n90'],cor:['b','trig','cor'],sum:['b','trig','sum'],uno:['b','trig','uno'],tra:['b','tramo'],pit:['b','trian','pit'],cos:['b','trian','cos'],atan:['b','trian','atan'],arc:['b','trian','arc'],mat:['b','matr'],gir:['b','giros'],ord:['b','orden'],hom:['b','homog'],cad:['b','cadena'],inv:['b','cadena','inv'],cru:['b','cruz'],der:['b','deriv'],tab:['d','receta','tab'],ejx:['d','receta','ejx'],mfi:['d','receta','mfi'],jac:['j','receta'],usa:['j','receta','usa']};
/* textos que llevan enlace siempre, los ponga quien los ponga */
const TEOX={d1:'gir',d2:'tab',d3:'tab',d4:'hom',d5:'cru',D1:'tra',D2:'tab',D6:'sum',D7:'uno',D13:'n90',D12:'mfi',D5:'cru',s2:'sen',j1:'jac',c2:'cru',c3:'cru',K3:'cru',K7:'der',m1:'mat',e1:'gir',h1:'ord',k2:'inv',k3:'mat',I1:'cos',pr8:'uno',pr9:'atan',pr11:'arc',v1:'atan',v2:'atan',v3:'arc',I3:'mat',bp6:'cru',bp13:'usa',irr:'cos',q4b:'hom',q11:'ejx',Lc:'cor',Lt:'tab',Lk:'cru',Lat:'atan',Lar:'arc',LT:'inv',LJ:'jac'};
const te=(...k)=>k.map(x=>` <a class="teo" href="#${NOMAP[TEO[x][0]]}-${TEO[x][1]}" data-te="${x}">(${xp('V0')})</a>`).join('');
const ancla=(id,h)=>`<div class="anc" data-an="${id}">${h}</div>`;
/* explicación sencilla, con un ejemplo */
const facil=(k,f='')=>`<div class="facil${f?' cf':''}">${f?`<div class="fg">${f}</div>`:''}<div><b>${xp('Fz')}.</b> ${xp('F.'+k)}</div></div>`;
/* dibujos de la teoría */
const figCruz=()=>{const L=lienzo({a:-60,e:38},440,280,2.2),z=[0,0,1];for(const r of[1,2]){let a=[r,0,0];for(let g=10;g<=360;g+=10){const b=[r*cosd(g),r*sind(g),0];L.linea(a,b,'fd');a=b}}L.flecha([0,0,0],[0,0,1.5],'cm','z',3);L.flecha([0,0,0],[2,0,0],'cg','',1.8);L.texto([1.5,0,0],'r','cg',0,16);for(const r of[1,2]){L.flecha([r,0,0],[r,r*.75,0],'cv',r==2?'v':'',3.2);L.bola([r,0,0],'fp',5)}return L.fin(1,xp('H.fc'))};
const figDer=()=>plano2(440,280,-.4,1.7,-.35,1.15,D=>{D.f([-.3,0],[1.6,0],'cg','x',1.4);D.f([0,-.25],[0,1.1],'cg','y',1.4);for(let g=0;g<90;g+=5)D.l([cosd(g),sind(g)],[cosd(g+5),sind(g+5)],'cg',1.4,'4 4');D.l([0,0],[1,0],'te1',6);D.l([0,0],[cosd(18),sind(18)],'te1',2.5,'6 4');D.f([1,0],[1,.62],'cv','',3);D.t([1,.4],Tx('sube'),'cv',26);D.b([0,0],7);D.b([1,0],5,'fp');D.b([cosd(18),sind(18)],4,'fp')},xp('H.fd'));
const figCor=()=>plano2(440,300,-.3,2.6,-.3,2,D=>{D.f([-.2,0],[2.4,0],'cg','x',1.4);const c=[1.2*cosd(30),1.2*sind(30)],p=[c[0],c[1]+1.1];D.l(c,[c[0]+.8*cosd(30),c[1]+.8*sind(30)],'cg',1.4,'6 4');D.l(c,[c[0]+.95,c[1]],'cg',1.4,'2 4');D.l([0,0],c,'te1',8);D.l(c,p,'te2',8);D.a([0,0],52,0,30,'cz','30°',1.4);D.a(c,46,30,90,'cz','60°',1.4);D.a(c,82,0,90,'cv','90°',1.17);D.b([0,0],8);D.b(c,7);D.b(p,5,'fp')},xp('H.fs'));
/* apartado nuevo de los conceptos básicos: las reglas de derivar que hacen falta */
const secDer=()=>['deriv',xp('H.der'),facil('deriv',figDer())+PX('H.der1')+tabla([xp('H.der2'),xp('H.der3'),xp('H.der4')],[[`cos ${Q('q1')}, ${Q('c1')}`,`−${Tx('sen')} ${Q('q1')}, ${Q('-s1')}`,`${Q('l1*c1')} ${xp('K10')} ${Q('-l1*s1')}`],[`${Tx('sen')} ${Q('q1')}, ${Q('s1')}`,`cos ${Q('q1')}, ${Q('c1')}`,`${Q('l1*s1')} ${xp('K10')} ${Q('l1*c1')}`],[xp('H.der5'),'0',`${Q('l1')} ${xp('K10')} 0`],[xp('H.der6'),'1',`${Q('l2+q2')} ${xp('K10')} 1`]])+PX('H.der7','H.der8')+`<ol class="rec">${['H.der9','H.der10','H.der11'].map(k=>`<li>${xp(k)}</li>`).join('')}</ol>`];
/* de dónde se viene. Cada paso guarda el apartado, el enlace pulsado y a qué altura de la pantalla estaba */
let VOL=[];
const volver=$('vol'),deTeoria=v=>v.k=='b'||v.s=='receta';
/* un enlace que lleva al propio apartado sobra */
const podaTeo=(k,s)=>$('ap-c').querySelectorAll('.teo').forEach(a=>{const t=TEO[a.dataset.te];if(t[0]==k&&t[1]==s)a.remove()});
const pintaVol=()=>{while(VOL.length&&VOL.at(-1).k==AP&&VOL.at(-1).s==EST[AP])VOL.pop();const v=VOL.at(-1);volver.hidden=!v;$('p-apr').classList.toggle('conv',!!v);if(!v)return;const t=APR[v.k][1]().find(x=>x[0]==v.s)[1];$('vol-b').innerHTML=`<b>← ${v.k=='e'?Tx('Volver al examen'):xp(deTeoria(v)?'V2':'V1')}</b><small>${APR[v.k][0]()}: ${t}</small>`;$('vol-x').setAttribute('aria-label',xp('V3'))};
const vePagina=(k,s)=>{EST[k]=s;if(k!=AP)parte(k);else pintaAp(k);location.hash=NOMAP[k]+'-'+s;guarda()},brilla=e=>{e.classList.remove('brilla');void e.offsetWidth;e.classList.add('brilla')};
const irTeo=a=>{const[k,s,an]=TEO[a.dataset.te];VOL.push({k:AP,s:EST[AP],i:[...$('ap-c').querySelectorAll('.teo')].indexOf(a),y:a.getBoundingClientRect().top});vePagina(k,s);const e=an?$('ap-c').querySelector(`[data-an="${an}"]`):$('ap-c').querySelector('h2');scrollTo({top:Math.max(0,e.getBoundingClientRect().top+scrollY-quieto(true)-24),behavior:'instant'});e.tabIndex=-1;e.focus({preventScroll:true});if(an)brilla(e)};
$('ap-c').addEventListener('click',e=>{const a=e.target.closest('.teo');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();irTeo(a)});
$('vol-b').addEventListener('click',()=>{const v=VOL.pop();vePagina(v.k,v.s);const a=v.r?$('ap-c').querySelector(`[data-ir="${v.r}"]`):$('ap-c').querySelectorAll('.teo')[v.i];if(!a)return;scrollTo({top:a.getBoundingClientRect().top+scrollY-v.y,behavior:'instant'});a.focus({preventScroll:true});brilla(a)});
$('vol-x').addEventListener('click',()=>{VOL=[];pintaVol()});
/* ---------- ángulos de Euler: qué son, de los ángulos a la matriz y al revés ---------- */
/* el producto con letras de los giros Z, X, Z */
const MZXZ=[['cα·cγ − sα·cβ·sγ','−cα·sγ − sα·cβ·cγ','sα·sβ'],['sα·cγ + cα·cβ·sγ','−sα·sγ + cα·cβ·cγ','−cα·sβ'],['sγ·sβ','cγ·sβ','cβ']];
/* las dos ternas ZXZ que dan una matriz de giro, con β distinta de 0° y 180° */
const deZXZ=R=>[1,-1].map(s=>{const b=s*Math.acos(R[2][2]),d=Math.sin(b),at=(y,x)=>Math.atan2(red(y/d),red(x/d));return[at(R[0][2],-R[1][2]),b,at(R[2][0],R[2][1])].map(x=>red(x/G))});
const RL=(e,a)=>{const c='c'+a,s='s'+a,m='−'+s;return mat(e=='x'?[['1','0','0'],['0',c,m],['0',s,c]]:[[c,m,'0'],[s,c,'0'],['0','0','1']],x=>x,RGBO)};
const secEul=()=>{const e=EUL(),R=M3(e.r),pr=(...a)=>a.map(([x,n])=>`R<sub>${x}</sub>(${n})`).join(' · '),gr=t=>pr(...[...t.toLowerCase()].map((x,i)=>[x,'αβγ'[i]])),
 des=v=>{const[a,b,g]=v,s=red(sind(b)),n=x=>num(red(x));return cuen(`β = ${num(b)}°, sβ = ${n(s)}`,`α = atan2(r₁₃ / sβ, −r₂₃ / sβ) = atan2(${n(R[0][2]/s)}, ${n(-R[1][2]/s)}) = ${num(a)}°`,`γ = atan2(r₃₁ / sβ, r₃₂ / sβ) = atan2(${n(R[2][0]/s)}, ${n(R[2][1]/s)}) = ${num(g)}°`)};
 return['euler',xp('U.t'),PX('U.1')+facil('euler')+
 enun(Tx('Los ángulos de Euler ZXZ del sistema móvil respecto al fijo son [90, −90, 180]. Encuentra la matriz de rotación.'))+
 `<h3>${xp('U.2')}</h3>`+PX('U.3')+tabla([xp('U.4'),xp('U.5'),xp('U.6')],[['Z','α = 90°',xp('U.7')],['X','β = −90°',xp('U.8')],['Z','γ = 180°',xp('U.9')]])+
 `<h3>${xp('U.17')}</h3><div class="viva" data-v="euler"><div class="fg gr"></div><div class="man">${PX('U.18')}<div class="des"></div><div class="row"><button data-p="0">α = β = γ = 0°</button><button data-p="1">${xp('U.34')}</button></div><div class="liv"></div></div></div>`+
 `<h3>${xp('U.10')}</h3>`+P(xp('U.11')+te('ord'))+tabla([xp('U.12'),xp('U.13')],[['ZXZ',gr('ZXZ')],['ZYZ',gr('ZYZ')],['XYZ',gr('XYZ')],[xp('U.14'),gr('ZYX')]])+PX('U.15')+ojo(xp('U.16'))+
 `<h3>${xp('U.19')}</h3>`+P(Tx('Euler gira siempre sobre los ejes que se van moviendo, así que cada giro va detrás del anterior: R = Rz(90) · Rx(−90) · Rz(180).')+te('mat'))+PX('m1')+
 tira(tarj('Rz(90)',figT([{T:I4(),g:1},{T:e.a}],{W:340,H:230,min:2.2}),PX('e1')+ec(R3(e.a))),tarj(Tx('luego Rx(−90)'),figT([{T:e.a,g:1},{T:e.ab}],{W:340,H:230,min:2.2}),PX('e2')+ec(R3(e.a),letr('·'),R3(e.b))+ec(letr('='),R3(e.ab))+PX('e3')),tarj(Tx('luego Rz(180)'),figT([{T:e.ab,g:1},{T:e.r}],{W:340,H:230,min:2.2}),PX('e4')+ec(R3(e.ab),letr('·'),R3(e.c))+ec(letr('='),R3(e.r))))+
 ec(letr('<i>R</i> = '),R3(e.r))+ojo(Tx('Comprobación rápida: en una matriz de giro cada columna mide 1, y la tercera es la primera × la segunda.'))+
 `<h3>${xp('U.20')}</h3>`+PX('U.21','U.22')+ec(letr('<i>R</i> = '),RL('z','α'),letr('·'),RL('x','β'),letr('·'),RL('z','γ'))+ec(letr('<i>R</i> = '),mat(MZXZ,x=>x,RGBO))+PX('U.23')+
 `<ol class="rec"><li>${xp('U.24')}${te('arc')}</li><li>${xp('U.25')}${te('atan')}</li><li>${xp('U.26')}</li></ol>`+PX('U.27')+ec(letr('<i>R</i> = '),R3(e.r))+deZXZ(R).map(des).join('')+PX('U.28')+ojo(xp('U.29'))+PX('U.30')]};

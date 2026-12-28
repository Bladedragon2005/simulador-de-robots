/* ---------- la página: fila de apartados, dibujos que se mueven y botones de anterior y siguiente ---------- */
const EST={},CAMS=new WeakMap();let secs=[];
const secDe=k=>secs.find(s=>s[0]==EST[k])||secs[0];
function pintaAp(k,sube){if(k!='t')RE3.calienta();secs=APR[k][1]();const s=secDe(k),i=secs.indexOf(s),r=k+'.'+s[0];EST[k]=s[0];const foco=$('ap-t').contains(document.activeElement);
 $('ap-t').innerHTML=secs.map(x=>`<button role="tab" id="ap-${x[0]}" data-s="${x[0]}" aria-selected="${x==s}">${deExamen(k+'.'+x[0])?'★ ':''}${x[1]}</button>`).join('');const b=$('ap-'+s[0]);if(foco)b.focus({preventScroll:true});$('ap-t').scrollLeft=b.offsetLeft-$('ap-t').offsetLeft-60;$('ap-t').scrollTop=b.offsetTop-$('ap-t').offsetTop-160;
 $('ap-c').innerHTML=`<p class="papel">${k=='t'?xp('n.pap'):Tx('Para el examen de problemas, en papel. Aquí no se programa nada: todas las cuentas se hacen a mano. ★ = de un examen o de un modelo de examen.')}</p><h2>${s[1]}</h2>${FUENTE[r]?`<p class="modelo">${deExamen(r)?'★ ':''}${xp(FUENTE[r])}</p>`:''}${s[2]}${cajaResp(r)}<div class="row sig">${i?`<button data-s="${secs[i-1][0]}">← ${secs[i-1][1]}</button>`:''}${secs[i+1]?`<button class="pri" data-s="${secs[i+1][0]}">${secs[i+1][1]} →</button>`:''}</div>`;
 abrePl(k);podaTeo(k,s[0]);pintaVol();$('ap-c').querySelectorAll('.viva').forEach(enciende);if(sube)arriba()}
/* al principio de la página abierta, sin que lo tape la barra de arriba */
const arriba=()=>scrollTo({top:Math.max(0,$('p-apr').getBoundingClientRect().top+scrollY-(quieto(false)||70)),behavior:'instant'});
/* arrastrar para girar la vista */
function gira(e,cam,dib){let a=null;const hazlo=suave(dib);e.classList.add('gira');e.addEventListener('pointerdown',v=>{a=[v.clientX,v.clientY];e.setPointerCapture(v.pointerId)});e.addEventListener('pointermove',v=>{if(!a)return;cam.a-=(v.clientX-a[0])*.5;cam.e=Math.max(2,Math.min(88,cam.e+(v.clientY-a[1])*.4));a=[v.clientX,v.clientY];hazlo()});for(const n of['pointerup','pointercancel'])e.addEventListener(n,()=>a=null)}
const desli=(n,min,max,paso,v,u)=>`<label class="dz"><span>${n}</span><input type="range" min="${min}" max="${max}" step="${paso}" value="${v}"><output>${num(v)}${u}</output></label>`;
function enciende(v){if(v.dataset.v=='pid')return enciendePid(v);const g=v.querySelector('.fg'),liv=v.querySelector('.liv'),k=v.dataset.v,des=v.querySelector('.des');
 if(k=='giro'){let e='z',a=90;const cam={a:32,e:24},hz=()=>{g.innerHTML=figT([{T:I4(),g:1},{T:rot(e,a)}],{min:2.3,H:300},cam);liv.innerHTML=ec(letr(`R<sub>${e}</sub>(${num(a)}°) = `),R3(rot(e,a)));v.querySelectorAll('[data-e]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.e==e));v.querySelectorAll('[data-a]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==a))};v.addEventListener('click',x=>{const b=x.target.closest('button');if(!b)return;if(b.dataset.e)e=b.dataset.e;else a=+b.dataset.a;hz()});gira(g,cam,hz);hz();return}
 if(k=='euler'){const cam={a:32,e:24},hz=()=>{const a=val();des.querySelectorAll('output').forEach((o,i)=>o.textContent=num(a[i])+'°');const T=mulM(mulM(rot('z',a[0]),rot('x',a[1])),rot('z',a[2]));g.innerHTML=figT([{T:I4(),g:1},{T}],{min:2.3,H:320,alt:xp('U.18')},cam);liv.innerHTML=ec(letr('<i>R</i> = '),R3(T))},val=()=>[...des.querySelectorAll('input')].map(x=>+x.value),pon=q=>{des.querySelectorAll('input').forEach((x,i)=>x.value=q[i]);hz()};des.innerHTML=['α','β','γ'].map(n=>desli(n,-180,180,15,0,'°')).join('');des.addEventListener('input',hz);v.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b)pon(b.dataset.p=='1'?[90,-90,180]:[0,0,0])});gira(g,cam,hz);hz();return}
 const lee=()=>[...des.querySelectorAll('input')].map(x=>+x.value),pon=q=>des.querySelectorAll('input').forEach((x,i)=>{x.value=q[i];x.exacto=q[i]}),val=()=>[...des.querySelectorAll('input')].map(x=>x.exacto??+x.value);
 if(k=='inv'){const PS=[PUN,[1,1],[0,Math.sqrt(3)]];des.innerHTML=desli('p<sub>x</sub>',-2,2,.05,0,'')+desli('p<sub>y</sub>',-2,2,.05,0,'');const hz=()=>{const p=val(),a=dosT(1,1,p,1),b=dosT(1,1,p,-1),n=largo(p)<1e-6;des.querySelectorAll('output').forEach((o,i)=>o.textContent=num(p[i]));g.innerHTML=triang({l1:1,l2:1,p,s:n?[]:[1,-1],q:true,W:innerWidth<600?360:460,H:innerWidth<600?320:380,box:[-2.1,2.1,-2.05,2.05],alt:Tx('Las dos soluciones')});const ang=x=>num(+(((x+180)%360+360)%360-180).toFixed(6))+'°';
   liv.innerHTML=n?P(Tx('Con la punta en la base vale cualquier q₁, con q₂ = 180°.')):!a?P(Tx`Está a ${num(largo(p))} de la base y el brazo solo llega a 2.`):tabla(['','q₁','q₂'],[[Tx('Solución 1'),...a.map(ang)],[Tx('Solución 2'),...b.map(ang)]])};
  des.addEventListener('input',e=>{delete e.target.exacto;hz()});v.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){pon(PS[+b.dataset.p]);hz()}});pon(PUN);hz();return}
 const r=RB[k],m=v.dataset.m,cam={a:r.a,e:r.e},lim=r===RB.scara?50:r===RB.esf?2:1;des.innerHTML=[...r.T].map((t,i)=>desli(Q('q'+(i+1)),t=='R'?-180:0,t=='R'?180:Math.max(lim,r.q[i]),t=='R'?5:r===RB.scara?2.5:.1,0,t=='R'?'°':'')).join('');
 /* el robot va hacia lo que piden los mandos sin saltos; los números salen ya con el valor final */
 g.innerHTML='<canvas class="vivo" aria-hidden="true"></canvas><div></div>';const[lz,cp]=g.children;let ya=null,pide=0;
 const pinta=()=>{cp.innerHTML=fig(r,ya,{vivo:lz,qs:1,cotas:m=='d',P:1,W:innerWidth<600?380:560,H:innerWidth<600?300:400,sr:m=='d'?[0]:null,alt:Tx('El robot en 3D')},cam)};
 const ir=()=>{const q=val();if(!ya||matchMedia('(prefers-reduced-motion:reduce)').matches){ya=q;return pinta()}if(pide)return;let t0=performance.now();const paso=t=>{pide=0;if(!g.isConnected)return;const q=val(),k=1-Math.exp(-Math.min(50,Math.max(0,t-t0))/55);t0=t;let falta=false;ya=ya.map((v,i)=>{const d=q[i]-v,f=Math.abs(d)>(r.T[i]=='R'?.15:(r===RB.scara?.1:.002));falta||=f;return f?v+d*k:q[i]});pinta();if(falta)pide=requestAnimationFrame(paso)};pide=requestAnimationFrame(paso)};
 const hz=()=>{const q=val();des.querySelectorAll('output').forEach((o,i)=>o.textContent=num(q[i])+(r.T[i]=='R'?'°':''));ir();const S=SR(r,q),p=colM(S.at(-1),3),J=m=='j'&&jacN(r,q);liv.innerHTML=m=='d'?ec(letr(`${A_(0,r.dh.length)} = `),T4(S.at(-1)))+P(`<i>P</i> = ${vec(p)}`):ec(letr('<i>J</i> = '),mat([0,1,2,3,4,5].map(i=>J.map(c=>c[i]))))};
 des.addEventListener('input',e=>{delete e.target.exacto;hz()});v.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){pon(b.dataset.p=='1'?r.q:r.q0);hz()}});gira(g,cam,pinta);pon(m=='j'?r.q:r.q0);hz()}
$('p-apr').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const k=AP;if(EST[k]==b.dataset.s)return arriba();EST[k]=b.dataset.s;pintaAp(k,true);location.hash=NOMAP[k]+'-'+EST[k];guarda()});
/* hoja para la chuleta: solo lo general */
const hojaP=()=>[Tx('Problemas'),[
 [Tx('Senos y cosenos'),tabla(['','cos',Tx('sen')],[0,30,45,60,90,180].map(a=>[num(a)+'°',num(Math.cos(a*G)),num(Math.sin(a*G))]))],
 [xp('T1'),tabla(null,filTri(['c1','c12']))],
 [Tx('Sumar 90°'),tabla(['','cos',Tx('sen')],[['q + 90°',Tx('−sen q'),'cos q'],['q − 90°',Tx('sen q'),Tx('−cos q')]])],
 [Tx('Giros'),Tx('Las columnas son los ejes ya girados. Sobre los ejes de la pieza, detrás. Sobre los fijos, delante.')],
 ['Euler ZXZ',P('R = R<sub>z</sub>(α) · R<sub>x</sub>(β) · R<sub>z</sub>(γ)')+PX('U.35')],
 [Tx('Fila de la tabla DH'),Tx('θ y d, sobre la z de antes. a y α, sobre la x nueva.')],
 [Tx('Matriz de la fila'),`<div class="ec">${mat([['cθ','−sθcα','sθsα','a·cθ'],['sθ','cθcα','−cθsα','a·sθ'],['0','sα','cα','d'],['0','0','0','1']],x=>x,RGBO)}</div>`],
 [Tx('Columna de la jacobiana'),tabla(null,[[Tx('Giro'),'z<sub>i−1</sub> × (p − o<sub>i−1</sub>)<br>z<sub>i−1</sub>'],[Tx('Corredera'),'z<sub>i−1</sub><br>(0, 0, 0)']])],
 [Tx('Producto vectorial'),'<p>(0, 0, 1) × (x, y, z) = (−y, x, 0)</p>'],
 [Tx('Teorema del coseno'),'<p>c² = a² + b² − 2ab cos γ</p>'],
 [Tx('Dos tramos, a la inversa'),Tx('cos q₂ = (r² − ℓ₁² − ℓ₂²) / (2ℓ₁ℓ₂), con + y −. q₁ = atan2(y, x) − atan2(ℓ₂ sen q₂, ℓ₁ + ℓ₂ cos q₂).')]]];

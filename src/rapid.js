/* ---------- parte 2: RAPID. Pestaña con su editor, su robot en 3D y su corrección ---------- */
let EJ=EJS[0],SIM=null,rT=0,rPlay=0,rUlt=null,rLin=0,rEsp=0,rRes=null,rPis={k:'',n:0},rCam={a:0,e:0},rV=null;
const rcod=$('rcod'),rc=()=>EJ.id+'/r',RPLAN=()=>Tcod('MODULE Examen\n  ! Hta1 y Hta2 ya están definidas\n\n\n  PROC main()\n\n  ENDPROC\nENDMODULE'),rpro=()=>PRO[EJ.id]||={},RESM=matchMedia('(prefers-reduced-motion:reduce)');
/* tres bloques arriba: 1, prácticas (MATLAB y RAPID); 2, problemas; 3, test. UB: la última pestaña abierta en cada uno */
const UB={1:1,2:'b',3:'t'},bloque=n=>n==1||n==2?1:n=='t'?3:2;
$('bloques').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const q=b.id.slice(3);if(b.getAttribute('aria-selected')!='true'){parte(UB[q],true);guarda()}scrollTo({top:0,behavior:'instant'})});
/* en qué parte estás: 1, MATLAB; 2, RAPID; una letra, estudio */
function parte(n,hash){cierraNota();cierraSeg();AP=NOMAP[n]?n:'';RAP.on=n==2;chuVa();$('p-rob').hidden=RAP.on||!!AP;$('p-rap').hidden=!RAP.on;$('p-apr').hidden=!AP;{const q=bloque(n);UB[q]=n;for(const b of $('bloques').children)b.setAttribute('aria-selected',b.id=='bl-'+q);$('parte').hidden=q==3;for(const b of $('parte').children){b.setAttribute('aria-selected',b.id=='pt-'+n);b.hidden=bloque(b.id.slice(3))!=q}const b=$('pt-'+n);$('parte').scrollLeft=b.offsetLeft-$('parte').offsetLeft-40}
 if(AP){APRE.pintaAp(AP);rPara();if(hash)location.hash=NOMAP[AP]+'-'+APRE.EST[AP];return}
 if(RAP.on){if(!rV){try{rV=montaR($('rv'))}catch(e){rV={mal:true};$('rv').textContent=Tx('Este navegador no puede mostrar el 3D. Tu código y la corrección sí funcionan.');$('rv').style.cssText='height:auto;padding:16px'}}abreEj(EJ)}else rPara();
 if(hash)location.hash=RAP.on?EJ.id:R.id}
$('parte').addEventListener('click',e=>{const b=e.target.closest('button');const n=b?.id.slice(3);if(b&&n!=(AP||(RAP.on?2:1))){parte(NOMAP[n]?n:+n,true);guarda();scrollTo({top:0,behavior:'instant'})}});
const ejHash=()=>{const h=location.hash.slice(1);return h=='rapid'?EJ:EJS.find(e=>e.id==h)};
addEventListener('hashchange',()=>{const h=apHash();if(h){if(h[0]!=AP||h[1]&&h[1]!=APRE.EST[AP]){if(h[1])APRE.EST[h[0]]=h[1];parte(h[0]);guarda()}return}const e=ejHash();if(e){if(!RAP.on||e!=EJ){EJ=e;RAP.e=e.id;parte(2);guarda()}}else if((RAP.on||AP)&&ROB.some(r=>r.id==location.hash.slice(1))){parte(1);guarda()}});
function pintaEjs(){$('rejs').innerHTML=EJS.map((e,i)=>`<button role="tab" id="e-${e.id}" data-e="${i}" aria-selected="${e==EJ}">${e.n}${PRO[e.id]?.h?.r?Tx(' <span class="ok" aria-label="conseguido">✓</span>'):''}</button>`).join('')}
$('rejs').addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(!b||EJS[+b.dataset.e]==EJ)return;abreEj(EJS[+b.dataset.e]);guarda();location.hash=EJ.id});
function abreEj(e){cierraNota();rPara();EJ=e;RAP.e=e.id;const foco=$('rejs').contains(document.activeElement);pintaEjs();const b=$('e-'+e.id);if(foco)b.focus({preventScroll:true});$('rejs').scrollLeft=b.offsetLeft-$('rejs').offsetLeft-60;$('r-tit').textContent=e.n;$('r-en').innerHTML=e.en;$('rsal').innerHTML='';rRes=null;rFre=false;[rCam.a,rCam.e]=e.cam.map(x=>x*rad);editorR();calcula(true)}
/* ---------- editor ---------- */
function lineasR(){const n=rcod.value.split('\n').length,l=SIM&&!SIM.sol&&(rPlay||rT>0&&rT<SIM.dur)?lineaDe(rT):0;$('rnum').innerHTML=[...Array(n)].map((_,i)=>i+1==rLin?`<b>${i+1}</b>`:i+1==l?`<i>${i+1}</i>`:i+1).join('\n');$('rnum').scrollTop=rcod.scrollTop}
rcod.addEventListener('scroll',()=>$('rnum').scrollTop=rcod.scrollTop);
$('rtec').innerHTML=[';',',',':=','[',']','(',')','!','\\','Offs(','MoveJ ','MoveL ','MoveC '].map((c,i)=>`<button id="rt-${i}" data-c="${c}">${c.trim()}</button>`).join('');
$('rtec').addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()});
$('rtec').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;rcod.focus();rcod.setRangeText(b.dataset.c,rcod.selectionStart,rcod.selectionEnd,'end');cambiaR()});
function editorR(){rcod.value=COD[rc()]??RPLAN();rLin=0;rUlt=null;$('rb-vac').textContent=Tx('Empezar de cero');rcod.scrollTop=rcod.scrollLeft=0;lineasR();otraR();$('rm-pra').setAttribute('aria-selected',RAP.m=='pra');$('rm-sol').setAttribute('aria-selected',RAP.m=='sol');$('rb-pis').hidden=RAP.m=='sol';$('rpis').hidden=true;$('rb-pis').textContent=Tx('Dame una pista');rPis={k:'',n:0};explicaR()}
const otraR=()=>$('rotra').hidden=!COP[rc()];
const cambiaR=()=>{const c=rc();if(!lleno(c,COD[c]))suelta(c);COD[c]=rcod.value;toca(c);rLin=0;rUlt=null;$('rb-vac').textContent=Tx('Empezar de cero');rPara();lineasR();guarda();clearTimeout(rEsp);rEsp=setTimeout(()=>calcula(),350)};
rcod.addEventListener('input',cambiaR);
/* Intro deja la línea nueva con el mismo margen que la de arriba */
rcod.addEventListener('keydown',e=>{if(e.key!='Enter'||e.shiftKey||e.isComposing||rcod.selectionStart!=rcod.selectionEnd)return;const p=rcod.selectionStart,m=/^[ \t]*/.exec(rcod.value.slice(rcod.value.lastIndexOf('\n',p-1)+1,p))[0];if(!m)return;e.preventDefault();rcod.setRangeText('\n'+m,p,p,'end');cambiaR()});
rcod.addEventListener('paste',e=>{const t=e.clipboardData?.getData('text')||'';if(TROZO.test(t)){e.preventDefault();carga([[t,Tx('Texto pegado')]])}});
$('rb-vac').onclick=()=>{const k=rc();if(rUlt!=null){COD[k]=rUlt;toca(k);editorR();guarda();calcula(true);return}const u=rcod.value;delete COD[k];toca(k);editorR();rUlt=u;$('rb-vac').textContent=Tx('Deshacer');$('rsal').innerHTML='';guarda();calcula(true)};
$('rb-otra').onclick=()=>{const c=rc(),a=COD[c]??'',b=COP[c];if(lleno(c,a))COP[c]=a;else delete COP[c];pon(c,b);toca(c);editorR();guarda();calcula(true)};
$('rb-quita').onclick=()=>{delete COP[rc()];otraR();guarda()};
function modoR(m){RAP.m=m;if(m=='sol'&&!rpro().h?.r&&!rpro().v){rpro().v=1;toca(PROG)}$('rpis').hidden=true;$('rb-pis').hidden=m=='sol';$('rm-pra').setAttribute('aria-selected',m=='pra');$('rm-sol').setAttribute('aria-selected',m=='sol');explicaR();if(rRes)tablaR();if(m=='pra'&&SIM?.sol){rPara();calcula(true)}guarda()}
$('rm-pra').onclick=()=>modoR('pra');$('rm-sol').onclick=()=>modoR('sol');
/* ---------- soluciones ---------- */
const APUNTA=[['Abajo','180° en X','[0,1,0,0]','Offs(P,0,0,100)'],['+X, la pared de enfrente','90° en Y','[0.7071,0,0.7071,0]','Offs(P,-100,0,0)'],['+Y, la pared izquierda','-90° en X','[0.7071,-0.7071,0,0]','Offs(P,0,-100,0)'],['-Y, la pared derecha','90° en X','[0.7071,0.7071,0,0]','Offs(P,0,100,0)'],['A 45°, +X y abajo','135° en Y','[0.3827,0,0.9239,0]','Offs(P,-70.7,0,70.7)'],['Arriba','ninguno','[1,0,0,0]','']];
function explicaR(){const e=$('rexp');if(RAP.m!='sol'){e.innerHTML='';e.hidden=true;return}e.hidden=false;const s=refs(EJ)[RAP.v&&refs(EJ)[1]?1:0].c;
 e.innerHTML=Tx`<h3>Cómo se piensa</h3><ol>${EJ.ideas.map(x=>`<li>${x}</li>`).join('')}</ol>${EJ.no?`<p>${EJ.no}</p>`:''}<h3>Código correcto</h3><pre id="rk-sol">${html(s)}</pre><div class="row acc"><button id="rb-cop">Copiar</button><button id="rb-ves">Ver cómo lo hace el robot</button></div><h3>Hacia dónde apunta y desde dónde te acercas</h3><div class="scroll"><table class="apu"><thead><tr><th>Apunta hacia</th><th>Giro</th><th>Orientación</th><th>Acercarse a 100 mm</th></tr></thead><tbody>${APUNTA.map(r=>`<tr>${r.map((x,i)=>i>1?x:Tx(x)).map((x,i)=>i?`<td>${x&&i>1?`<code>${x}</code>`:x}</td>`:`<th>${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`}
$('rexp').addEventListener('click',async e=>{const b=e.target;if(b.id=='rb-cop'){try{await navigator.clipboard.writeText($('rk-sol').textContent);b.textContent=Tx('Copiado')}catch{getSelection().selectAllChildren($('rk-sol'));b.textContent=Tx('Seleccionado: usa Copiar')}setTimeout(()=>b.textContent=Tx('Copiar'),1800)}
 if(b.id=='rb-ves'){clearTimeout(rEsp);SIM=refs(EJ)[0].S;SIM.sol=true;SIM.ink=trazas(SIM);cambiaSim();baja_($('rfig'));rAnda(0)}});
/* ---------- calcular y evaluar ---------- */
/* mientras escribes se rehace el dibujo, sin decir nada de si está bien */
function calcula(nuevo){const t=rcod.value;let S=null;try{const r=RP.corre(t);if(r.ev.some(e=>'JLC'.includes(e.k)))S=simula(r.ev,EJ)}catch(e){if(!(e instanceof RP.E))throw e;if(!nuevo&&SIM&&!SIM.sol){SIM.viejo=true;estadoR();return}}
 SIM=S||simula([],EJ);SIM.vacio=!S;SIM.ink=trazas(SIM);rT=SIM.dur;cambiaSim()}
function errorR(e){rLin=e.linea||0;lineasR();$('rsal').innerHTML=Tx`<p class="err"><b>Error en la línea ${e.linea}.</b> ${html(e.message)}</p>`;const h=parseFloat(getComputedStyle(rcod).lineHeight);rcod.scrollTop=Math.max(0,(e.linea-6)*h)}
const vacioR=()=>{if(lleno(rc(),rcod.value))return false;$('rsal').innerHTML=Tx('<p>Todavía no has escrito nada en este ejercicio.</p>');return true};
$('rb-ver').onclick=()=>{if(vacioR())return;clearTimeout(rEsp);try{RP.corre(rcod.value)}catch(e){if(!(e instanceof RP.E))throw e;errorR(e);baja_($('rsal'),'nearest');return}rLin=0;$('rsal').innerHTML='';rRes=null;calcula(true);if(SIM.vacio){$('rsal').innerHTML=Tx('<p>El programa funciona, pero todavía no mueve el robot.</p>');return}baja_($('rfig'),'nearest');rAnda(0)};
$('rb-eva').onclick=()=>{evaluaR();baja_($('rsal'),'nearest')};
function evaluaR(){cierraNota();rRes=null;if(vacioR())return;clearTimeout(rEsp);rPara();let r;try{r=evalR(EJ,rcod.value)}catch(e){if(!(e instanceof RP.E))throw e;errorR(e);notaR(0,false);return}
 rLin=0;rRes=r;SIM=r.S;SIM.ink=trazas(SIM);SIM.vacio=!r.r.ev.length;SIM.var=r.i;rT=SIM.dur;cambiaSim();lineasR();notaR(r.nota,r.ok);const h=tablaR();if(!SIMP)verNota(h)}
function notaR(n,ok){const p=rpro();(p.m||={}).r=Math.max(p.m.r||0,n);if(ok&&!p.h?.r){(p.h||={}).r=Date.now();if(p.v)(p.s||={}).r=1;const y=$('rejs').scrollLeft;pintaEjs();$('rejs').scrollLeft=y}toca(PROG);guarda();progresoR()}
/* practicando solo salen los números, como en robEval. Con las soluciones a la vista, también qué falla */
function tablaR(){const r=rRes,c=r.res,cel=(k,[a,b])=>`<td class="${a==b?'ok':'bad'}">${k=='tra'&&b==100&&EJ.id!='rap-p'&&EJ.id!='rap-a'?a+' %':k=='pos'?Tx`${c.np} de ${EJ.max}`:k=='cho'?(a?Tx('bien'):Tx('mal')):a+'/'+b}</td>`,pieza=!refs(EJ)[0].tr.length;
 const fi=CATS.map(([k,n])=>`<tr><th>${k=='tra'?pieza?Tx('Piezas en su sitio'):EJ.cordon?Tx('Cordón'):Tx('Dibujo'):Tx(n)}</th>${cel(k,c[k])}</tr>`).join(''),nt=f(r.nota/10,2),cn=r.nota==100?'ok':r.nota<50?'bad':'';
 $('rsal').innerHTML=(SIMP?`<table><tbody>${fi}<tr class="nt"><th>${Tx('Nota')}</th><td class="${cn}">${nt} / 10</td></tr></tbody></table>`:`<p class="nt">${Tx('Nota')}: <b class="${cn}">${nt} / 10</b> <button id="rb-nota">${Tx('Ver los resultados')}</button></p>`)+(r.ok?Tx('<p><b class="ok">Todo bien.</b> Este programa resuelve el ejercicio.</p>'):RAP.m=='sol'?`<ul>${r.no.slice(0,12).map(x=>`<li>${html(x.t)}</li>`).join('')}${r.no.length>12?Tx`<li>Y ${r.no.length-12} más.</li>`:''}</ul>`:'');
 return`<table><tbody>${fi}</tbody></table><p class="nn">${Tx('NOTA')} <b class="${cn}">${nt}</b></p><p class="fo">${Tx('Es orientativa: todos los apartados valen lo mismo. En el examen, RAPID lo corrige el profesor.')}</p>`}
$('rsal').addEventListener('click',e=>{if(e.target.id=='rb-nota'&&rRes)verNota(tablaR())});
/* ---------- pistas, solo si se piden ---------- */
function pistasR(){if(!lleno(rc(),rcod.value))return['ini',EJ.ideas];let r;try{r=evalR(EJ,rcod.value)}catch(e){if(!(e instanceof RP.E))throw e;return['er'+e.linea+e.message,[Tx`Hay un error de escritura en la línea ${e.linea}.`,html(e.message)]]}
 if(r.ok)return['ok',[Tx('Tu programa está bien: no hay nada que arreglar.')]];const x=r.no[0],nom={tra:refs(EJ)[0].tr.length?Tx('el trazo'):Tx('las piezas'),rec:Tx('el recorrido'),tip:Tx('el tipo de movimiento'),ori:Tx('la orientación'),vel:Tx('la velocidad y precisión'),her:Tx('la herramienta')}[x.c];
 return[x.c+x.t,[x.c=='cho'?Tx('La herramienta choca con algo.'):x.c=='sal'?Tx`Mira las salidas y las esperas${x.paso?Tx`, en el paso «${html(x.paso)}»`:''}.`:x.c=='pos'?Tx('Sobran posiciones definidas.'):Tx`Mira ${nom}${x.paso?Tx`, en el paso «${html(x.paso)}»`:''}.`,html(x.t),...(x.cod?[Tx`En la solución, esa línea es <code>${html(x.cod.replace(/\s*!.*$/,''))}</code>`]:[])]]}
$('rb-pis').onclick=()=>{const[k,l]=pistasR();if(rPis.k!=k)rPis={k,n:0};if(rPis.n<l.length){rPis.n++;if(k!='ok'){const p=rpro();p.p=(p.p||0)+1;toca(PROG);guarda();progresoR()}}
 const b=$('rpis');b.hidden=false;$('rb-pis').textContent=rPis.n<l.length?Tx('Otra pista'):Tx('Dame una pista');b.innerHTML=Tx`<p><b>Pista ${rPis.n} de ${l.length}</b></p><ol>${l.slice(0,rPis.n).map(x=>`<li>${x}</li>`).join('')}</ol><button id="rb-pisx">Ocultar pistas</button>`;baja_(b,'nearest')};
$('rpis').addEventListener('click',e=>{if(e.target.id=='rb-pisx'){$('rpis').hidden=true;rPis={k:'',n:0};$('rb-pis').textContent=Tx('Dame una pista')}});
/* ---------- progreso ---------- */
function progresoR(){const f=EJS.map(e=>{const p=PRO[e.id]||{};return`<tr><th>${e.n}</th>${p.h?.r?`<td class="ok">✓${p.t?.r?' '+dura(p.t.r):''}${p.s?.r?Tx('<br><small>con la solución vista</small>'):''}</td>`:`<td>${p.m?.r!=null?p.m.r+' %':p.t?.r?dura(p.t.r):''}</td>`}<td>${p.p||''}</td></tr>`});
 $('rpr-r').textContent=Tx`${EJS.filter(e=>PRO[e.id]?.h?.r).length} de ${EJS.length} ejercicios completos.`;$('rpr-t').innerHTML=Tx`<thead><tr><th>Ejercicio</th><th>RAPID</th><th>Pistas</th></tr></thead><tbody>${f.join('')}</tbody>`}
let rSeg=0;setInterval(()=>{if(document.hidden||!RAP.on||RAP.m!='pra'||Date.now()-toque>12e4||rpro().h?.r||!lleno(rc(),COD[rc()]))return;const t=rpro().t||={};t.r=(t.r||0)+1;if(++rSeg%30==0){toca(PROG);guarda();progresoR()}},1000);
/* ---------- archivos ---------- */
$('rb-mod').onclick=async()=>{const n=EJ.id.replace('rap-','ejercicio_')+'.mod',t=rcod.value;if(vacioR())return;const di=m=>$('rgmsg').textContent=m;
 if(!window.claude?.use){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);di(Tx('Busca ')+n+Tx(' en tus descargas.'));return}
 if(!baja){di(Tx('Aquí no se pueden guardar archivos. Copia el código y pégalo en una nota.'));return}
 try{await baja.save({filename:n+'.txt',data:t});di(Tx('Guardado como ')+n+'.txt.')}catch(e){di(e?.code=='declined'?Tx('No se ha guardado.'):Tx('Esta app no deja guardar archivos. Copia el código y pégalo en una nota.'))}};
$('rb-car').onclick=()=>$('ri-car').click();
$('ri-car').onchange=async e=>{const a=e.target.files[0];e.target.value='';if(!a)return;const di=m=>$('rgmsg').textContent=m;if(a.size>2e6){di(Tx('Ese archivo es demasiado grande para ser código.'));return}let t;try{t=(await lee1(a)).replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')}catch{di(Tx('No se ha podido leer el archivo.'));return}
 if(TROZO.test(t)){carga([[t,a.name]]);di($('gmsg').textContent);return}if(!/^\s*(%%%[^]*?%%%\s*)?(!.*\n\s*)*module\b/i.test(t)){di(Tx('No reconozco ese archivo. Tiene que ser un módulo de RAPID, que empieza por MODULE.'));return}
 t=t.replace(/^\s*%%%[^]*?%%%\s*/,'');const c=rc(),x=COD[c]??'';if(lleno(c,x)&&x.trim()!=t.trim())COP[c]=x;pon(c,t.trimEnd());toca(c);editorR();$('rsal').innerHTML='';guarda();calcula(true);di(Tx`Cargado ${a.name} en «${EJ.n}».`)};
/* ---------- animación ---------- */
const fotR=t=>{const f=SIM.fr;let a=0,b=f.length-1;while(a<b){const m=(a+b+1)>>1;f[m].t<=t+1e-9?a=m:b=m-1}return a};
const lineaDe=t=>{let l=0;for(const h of SIM.hitos){if(h.t<=t+1e-9)l=h.l;else break}return l};
function rPara(){cancelAnimationFrame(rPlay);rPlay=0;$('rb-play').textContent=Tx('Ver otra vez');$('rb-play').setAttribute('aria-pressed',false)}
function rAnda(t0){rPara();rT=t0;if(RESM.matches){rT=SIM.dur;pintaR();lineasR();return}$('rb-play').textContent=Tx('Pausa');$('rb-play').setAttribute('aria-pressed',true);let a=0;const paso=t=>{if(a)rT=Math.min(SIM.dur,rT+Math.min(.1,(t-a)/1000)*+$('r-vel').value);a=t;const fin=rT>=SIM.dur;if(fin)rPara();else rPlay=requestAnimationFrame(paso);marcaR();pintaR()};rPlay=requestAnimationFrame(paso)}
let rMar=-1;const marcaR=()=>{const l=rPlay||rT<SIM.dur?lineaDe(rT):0;if(l==rMar)return;rMar=l;lineasR();if(l&&rPlay&&!SIM.sol){const h=parseFloat(getComputedStyle(rcod).lineHeight),y=(l-1)*h;if(y<rcod.scrollTop+h||y>rcod.scrollTop+rcod.clientHeight-3*h)rcod.scrollTop=y-rcod.clientHeight/2}};
$('rb-play').onclick=()=>{if(rPlay){rPara();$('rb-play').textContent=Tx('Seguir');marcaR();return}rAnda(rT>=SIM.dur?0:rT)};
const enT=suave(pintaR);
$('r-t').addEventListener('input',e=>{const v=+e.target.value;rPara();rT=SIM.dur*v/1000;if(rT<SIM.dur)$('rb-play').textContent=Tx('Seguir');marcaR();enT()});
$('rb-vis').onclick=()=>{rFre=false;[rCam.a,rCam.e]=EJ.cam.map(x=>x*rad);pintaR()};$('rb-fre').onclick=()=>{rFre=true;[rCam.a,rCam.e]=EJ.fr.map(x=>x*rad);pintaR()};
$('rb-sil').onclick=()=>{RAP.sil=!RAP.sil;guarda();pintaR()};
function estadoR(){const S=SIM,x=S.fr[fotR(rT)],v='';let ln='';for(const h of S.hitos)if(h.t<=rT+1e-9)ln=h.l;const p=v3.m(x.f,zde(x.q),{Hta1:60,Hta2:160,hta1:60,hta2:160}[x.h]??LARGO[x.hta]);
 $('r-est').textContent=S.vacio?Tx('Escribe el programa y mira aquí cómo lo hace el robot.'):S.viejo?Tx('El dibujo es el de antes: el programa todavía no está completo.'):Tx`${S.sol?Tx('Solución. '):''}Punta en ${xyz(p.map(v=>Math.round(v)))}, ${HACIA(x.q).includes('(')?Tx('en diagonal'):HACIA(x.q)}.${rT<S.dur&&ln&&!S.sol?Tx` Línea ${ln}.`:''}`}
/* ---------- dibujo ---------- */
function brazoR(x){const z=zde(x.q),hom=[0,0,330],mu=v3.m(x.f,z,-75),d=v3.s(mu,hom),L=v3.l(d)||1,A=Math.max(430,L/2+1),e=d.map(v=>v/L),h=[d[0],d[1],0],hu=v3.l(h)>25?v3.u(h):[1,0,0],n=v3.x(hu,[0,0,1]);let per=v3.u(v3.x(n,e));const cod=v3.m(v3.m(hom,d,.5),per,Math.sqrt(Math.max(0,A*A-L*L/4)));return{hom,mu,cod}}
let rFre=false;/* de frente, el robot se vuelve casi transparente para no tapar la pieza */
function montaR(V){const Ren=new THREE.WebGLRenderer({antialias:true,alpha:true}),H=document.createElement('canvas');Ren.setPixelRatio(Math.min(devicePixelRatio,2));V.append(Ren.domElement,H);H.style.pointerEvents='none';
 const sc=new THREE.Scene(),cm=new THREE.OrthographicCamera(-1,1,1,-1,1,30000);sc.add(new THREE.AmbientLight(0xffffff,.5));const luz=new THREE.DirectionalLight(0xffffff,.8);sc.add(luz);sc.add(luz.target);
 const w=p=>new THREE.Vector3(p[0],p[2],-p[1]),oct=new THREE.CylinderGeometry(1,1,1,8),cono=new THREE.CylinderGeometry(.12,1,1,16),cubo=new THREE.BoxGeometry(1,1,1),mat=(c,o)=>new THREE.MeshPhongMaterial({color:c,specular:0x555555,shininess:20,flatShading:true,...o}),up=new THREE.Vector3(0,1,0);
 const barra=(g,c)=>{const m=new THREE.Mesh(g,mat(c));m.base=c;sc.add(m);return m},put=(m,a,b,r)=>{const A=w(a),B=w(b),d=B.clone().sub(A),n=d.length();m.visible=n>1e-6;if(!m.visible)return;m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(up,d.normalize());m.scale.set(r,n,r)};
 const rob=[0x3a3f45,0x2f8585,0xb8653f,0x3b2c80,0xa08a30,0x333333].map(c=>barra(oct,c)),her=Array.from({length:5},()=>barra(oct,0x444444)),punta=barra(cono,0x1b3a8a);
 const linea=(c,d)=>{const l=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:c,transparent:!!d,opacity:d||1}));l.frustumCulled=false;sc.add(l);return l},cinta=(c,o)=>{const m=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide,transparent:!!o,opacity:o||1,depthWrite:!o,polygonOffset:true,polygonOffsetFactor:o?-1:-3,polygonOffsetUnits:o?-1:-3}));m.frustumCulled=false;m.renderOrder=o?2:3;sc.add(m);return m};
 const g={V,H,Ren,sc,cm,luz,w,put,rob,her,punta,todo:linea(0x7d8790,.55),ido:linea(0x0072bd),sil:cinta(0x5b6670,.32),tin:cinta(0x1433a8),fijo:new THREE.Group(),cos:[],cubo,mat,visto:true};sc.add(g.fijo);
 g.tema=()=>{[...rob,...her,punta].forEach(m=>m.material.color.copy(tono(m.base)));g.todo.material.color.set(CT(0x7d8790,0x8d979f));g.ido.material.color.set(CT(0x0072bd,0x5cb0ea));g.sil.material.color.set(CT(0x5b6670,0x7b858f))};g.tema();
 Ren.domElement.addEventListener('webglcontextrestored',()=>setTimeout(pintaR));new ResizeObserver(()=>pintaR()).observe(V);
 let ar=null;const alMover=suave(pintaR);V.addEventListener('pointerdown',e=>{ar=[e.clientX,e.clientY];V.setPointerCapture(e.pointerId)});V.addEventListener('pointermove',e=>{if(!ar)return;rFre=false;rCam.a-=(e.clientX-ar[0])*.008;rCam.e=Math.max(.03,Math.min(1.55,rCam.e+(e.clientY-ar[1])*.006));ar=[e.clientX,e.clientY];alMover()});['pointerup','pointercancel'].forEach(n=>V.addEventListener(n,()=>ar=null));
 return g}
/* una cinta plana que sigue el trazo, pegada a la superficie; ks: hasta qué triángulo hay que pintar en cada fotograma */
function hazCinta(m,tr,an){const v=[],ks=[],eje=EJ.plano?.[0],n=EJ.cordon?v3.u([-1,0,1]):[0,1,2].map(i=>i==eje?(eje==2?1:-1):0),tri=(k,...ps)=>{for(const p of ps){const x=rV.w(v3.m(p,n,.6));v.push(x.x,x.y,x.z)}ks.push(k)};
 for(const s of tr)for(let i=0;i<s.length;i++){const p=s[i].p,k=s[i].k;let c0=null;const r=an/2;const u=v3.u(Math.abs(n[2])>.9?v3.x(n,[1,0,0]):v3.x(n,[0,0,1])),o=v3.x(n,u);
   for(let j=0;j<=8;j++){const a=j*Math.PI/4,c=v3.m(v3.m(p,u,r*Math.cos(a)),o,r*Math.sin(a));if(c0)tri(k,p,c0,c);c0=c}
   if(i<s.length-1){const b=s[i+1].p,d=v3.s(b,p);if(v3.l(d)>1e-6){const l=v3.x(n,v3.u(d)),A=v3.m(p,l,r),B=v3.m(p,l,-r),C=v3.m(b,l,r),D=v3.m(b,l,-r);tri(s[i+1].k,A,B,C);tri(s[i+1].k,B,D,C)}}}
 m.geometry.dispose();m.geometry=new THREE.BufferGeometry();m.geometry.setAttribute('position',new THREE.Float32BufferAttribute(v,3));m.ks=ks}
function cambiaSim(){const g=rV;rMar=-1;if(!g||g.mal){estadoR();return}
 g.fijo.children.slice().forEach(o=>{g.fijo.remove(o);o.geometry!=g.cubo&&o.geometry.dispose();o.material.dispose()});
 for(const c of EJ.cajas){const t=v3.s(c.b,c.a),m=new THREE.Mesh(g.cubo,new THREE.MeshBasicMaterial({color:c.pared?CT(0xe6ecef,0x2b3238):CT(0xd9eae8,0x263a39),transparent:true,opacity:c.pared?.72:.8,depthWrite:!c.pared})),p=g.w(c.a.map((x,i)=>(x+c.b[i])/2));m.position.copy(p);m.scale.set(t[0],t[2],t[1]);m.renderOrder=c.pared?1:0;g.fijo.add(m);
  const e=new THREE.LineSegments(new THREE.EdgesGeometry(g.cubo),new THREE.LineBasicMaterial({color:CT(0x7f8b92,0x7d8890)}));e.position.copy(p);e.scale.copy(m.scale);g.fijo.add(e)}
 g.cos.forEach(o=>{g.sc.remove(o);o.material.dispose()});g.cos=SIM.cosas.map((c,i)=>{const m=c.t=='pieza'?new THREE.Mesh(g.cubo,g.mat([0xd98b2b,0x3f8f5a,0x9a4f8f][i%3])):new THREE.Mesh(g.rob[0].geometry,g.mat(tono(c.t=='rotu'?0x1b3a8a:0x555555)));g.sc.add(m);return m});
 const R0=refs(EJ),v=SIM.var??RAP.v??0;hazCinta(g.sil,EJ.cordon||R0[0].tr.length?R0[Math.min(v,R0.length-1)].tr:[],EJ.cordon?16:15);hazCinta(g.tin,SIM.ink,9);g.tin.material.color.set(EJ.cordon?CT(0xd95319,0xff8a4a):CT(0x1433a8,0x7da2ff));
 const ps=SIM.fr.map(f=>g.w(v3.m(f.f,zde(f.q),LARGO[f.hta])));for(const l of[g.todo,g.ido]){l.geometry.dispose();l.geometry=new THREE.BufferGeometry().setFromPoints(ps)}
 /* encuadre fijo durante toda la animación */
 const q=[[-90,-90,0],[90,90,0],[0,0,420],...EJ.cajas.flatMap(c=>{const r=[];for(let i=0;i<8;i++)r.push([0,1,2].map(k=>(i>>k&1?c.b:c.a)[k]));return r}),...SIM.fr.filter((_,i)=>i%6==0).flatMap(f=>[f.f,v3.m(f.f,zde(f.q),LARGO[f.hta]),brazoR(f).cod,brazoR(f).mu]),...R0[0].S.fr.filter((_,i)=>i%12==0).map(f=>f.f)];g.marco=q.map(p=>p.map(v=>Math.max(-1800,Math.min(1800,v)))).map(p=>[p[0],p[2],-p[1]]);pintaR()}
function pintaR(){const g=rV;if(!SIM)return;$('r-t').value=Math.round(1000*rT/SIM.dur);estadoR();$('rb-sil').textContent=RAP.sil?Tx('Ocultar silueta'):Tx('Ver silueta');$('rb-sil').hidden=!refs(EJ)[0].tr.length;$('ley-t').hidden=!refs(EJ)[0].tr.length;$('ley-o').hidden=!refs(EJ)[0].tr.length||!RAP.sil;$('ley-t').classList.toggle('cor',!!EJ.cordon);ponLey();if(!g||g.mal||!g.marco)return;const V=g.V,W=V.clientWidth,Hh=V.clientHeight;if(!W||!Hh)return;
 const k=fotR(rT),x=SIM.fr[k],z=zde(x.q),{put}=g;
 /* robot: columna, dos brazos y muñeca. Es un dibujo orientativo, no un modelo concreto */
 const{hom,mu,cod}=brazoR(x);
 put(g.rob[0],[0,0,0],[0,0,60],70);put(g.rob[1],[0,0,60],v3.m(hom,[0,0,1],24),38);put(g.rob[2],hom,cod,28);put(g.rob[3],cod,mu,24);put(g.rob[4],v3.m(mu,z,-14),x.f,20);put(g.rob[5],x.f,v3.m(x.f,z,14),24);
 /* herramienta: el cambiador y lo que lleve enganchado */
 const X=RP.qv(RP.qn(x.q),[1,0,0]),P=(l,a=0)=>v3.m(v3.m(x.f,z,l),X,a);g.her.forEach(m=>m.visible=false);g.punta.visible=false;put(g.her[0],P(14),P(x.hta?70:60),13);
 if(x.hta=='rotu'){put(g.her[1],P(60),P(135),9);g.her[1].material.color.copy(tono(0x1b3a8a));put(g.punta,P(135),P(160),9)}
 else if(x.hta=='antorcha'){put(g.her[1],P(60),P(130),11);g.her[1].material.color.copy(tono(0x5a5a5a));put(g.punta,P(130),P(160),9)}
 else if(x.hta=='pinza'){const c=SIM.cosas.some(c=>c.con&&c.hist.filter(h=>h.t<=rT+1e-9).at(-1)?.en)?27:42;g.her[1].material.color.copy(tono(0x555555));put(g.her[1],P(60),P(105),16);put(g.her[2],P(105,-c-5),P(105,c+5),8);put(g.her[3],P(105,-c),P(175,-c),6);put(g.her[4],P(105,c),P(175,c),6)}
 /* piezas y herramientas en su soporte */
 SIM.cosas.forEach((c,i)=>{const m=g.cos[i],u=c.hist.filter(h=>h.t<=rT+1e-9).at(-1);m.visible=!!u&&!(u.en&&!c.con);if(!m.visible)return;const p=u.en?v3.m(x.f,z,160):u.p,q=u.en?x.q:u.q,zz=zde(q);if(c.t=='pieza'){const ce=v3.m(p,zz,c.h/2);m.position.copy(g.w(ce));const Q=RP.qn(q),ej=[[1,0,0],[0,0,1],[0,-1,0]].map(v=>g.w(RP.qv(Q,v)));m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(...ej));m.scale.set(50,c.h,50)}else put(m,p,v3.m(p,zz,c.h),c.t=='rotu'?9:16)});
 [...g.rob,...g.her,g.punta].forEach(m=>{const t=m.material;if(t.transparent!=rFre){t.transparent=rFre;t.opacity=rFre?.16:1;t.depthWrite=!rFre;t.needsUpdate=true}m.renderOrder=rFre?6:0});
 g.todo.geometry.setDrawRange(0,SIM.fr.length);g.ido.geometry.setDrawRange(0,k+1);g.todo.visible=g.ido.visible=!SIM.vacio;g.sil.visible=RAP.sil;let nt=0;const ks=g.tin.ks;while(nt<ks.length&&ks[nt]<=k)nt++;g.tin.geometry.setDrawRange(0,nt*3);
 /* cámara */
 const sa=Math.sin(rCam.a),ca=Math.cos(rCam.a),se=Math.sin(rCam.e),ce=Math.cos(rCam.e),r=[ca,0,-sa],u=[-se*sa,ce,-se*ca],dd=[ce*sa,se,ce*ca],xs=g.marco.map(p=>v3.d(p,r)),ys=g.marco.map(p=>v3.d(p,u)),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),s=Math.min((W-44)/(x1-x0),(Hh-44)/(y1-y0)),cx=W/2-s*(x0+x1)/2,cy=Hh/2+s*(y0+y1)/2,pr=p=>{const q=[p[0],p[2],-p[1]];return[cx+s*v3.d(q,r),cy-s*v3.d(q,u)]};
 const Z=g.Ren.getSize(new THREE.Vector2());if(Z.x!=W||Z.y!=Hh)g.Ren.setSize(W,Hh);const cm=g.cm;cm.left=-cx/s;cm.right=(W-cx)/s;cm.top=cy/s;cm.bottom=-(Hh-cy)/s;cm.position.set(...dd.map(v=>v*12000));cm.up.set(0,1,0);cm.lookAt(0,0,0);cm.updateProjectionMatrix();g.luz.position.set(...[0,1,2].map(i=>dd[i]*2+u[i]*1.6-r[i]*1.1));g.Ren.render(g.sc,cm);
 /* carteles: ejes de la base y señales encendidas */
 const D=Math.min(devicePixelRatio,2),H=g.H;if(H.width!=Math.round(W*D)||H.height!=Math.round(Hh*D)){H.width=Math.round(W*D);H.height=Math.round(Hh*D);H.style.width=W+'px';H.style.height=Hh+'px'}const c=H.getContext('2d');c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,Hh);c.font='bold 12px Arial,Helvetica,sans-serif';c.textAlign='center';c.textBaseline='middle';
 [['X',CT('#d00000','#ff7a7a'),[1,0,0]],['Y',CT('#0a8a0a','#6fcf6f'),[0,1,0]],['Z',CT('#0000e0','#8aa2ff'),[0,0,1]]].forEach(([t,co,v])=>{const o=[48,Hh-38],a=pr(v.map(x=>x*100)),b=pr([0,0,0]),q=[(a[0]-b[0])/s*.24,(a[1]-b[1])/s*.24];c.strokeStyle=c.fillStyle=co;c.lineWidth=2;c.beginPath();c.moveTo(...o);c.lineTo(o[0]+q[0],o[1]+q[1]);c.stroke();const l=Math.hypot(...q);if(l>7)c.fillText('+'+t,o[0]+q[0]*(1+11/l),o[1]+q[1]*(1+11/l))});
 const on={};for(const h of SIM.hitos){const e=SIM.ev?.[h.i];if(e&&h.t<=rT+1e-9&&(e.k=='do'||e.k=='di'))on[e.n]=e.v}
 let y=16;for(const n in on){const t=`${n} = ${on[n]}`,a=c.measureText(t).width+12;c.fillStyle=on[n]?'#137333':'#6b7378';c.fillRect(W-a-8,y-9,a,18);c.fillStyle='#fff';c.fillText(t,W-8-a/2,y+.5);y+=22}}

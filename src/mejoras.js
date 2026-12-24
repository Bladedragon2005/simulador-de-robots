/* ---------- pestañas de robots, con los inventados ---------- */
let quitando=0,quiId='';/* quiId: qué se está a punto de borrar; hay que pulsar dos veces si se pierde código */
/* los robots van en grupos que se abren y se cierran. ABRE: los que están abiertos. El del examen va suelto */
const GRU=[['xt',()=>Tx('Extras')],['or',()=>Tx('Originales')],['in',()=>Tx('Inventados')]],ABRE=new Set(),grupo=r=>r.sem?'in':r.id=='examen'?'ex':r.id.startsWith('extra-')?'xt':'or';
/* favoritos: PRO[id].f = [sí o no, cuándo]. Van con el progreso, así que también se guardan en la cuenta */
const esFav=r=>!!PRO[r.id]?.f?.[0],guardado=r=>esFav(r)||conCod(r)||!!PRO[r.id]?.h&&Object.keys(PRO[r.id].h).length>0;
const hayFav=()=>{for(const id in PRO){const m=/^inv-([1-9]\d{3})$/.exec(id);if(m&&PRO[id].f?.[0])mete(+m[1])}};
function pintaRobs(){const t=r=>`<button role="tab" id="r-${r.id}" data-r="${ROB.indexOf(r)}" aria-selected="${r==R}">${r.n}${hechoTodo(r)?Tx(' <span class="ok" aria-label="completado">✓</span>'):PRO[r.id]?.n!=null?` <small title="${Tx('Tu mejor nota')}">${f(PRO[r.id].n,2)}</small>`:''}</button>`,inv=ROB.filter(r=>r.sem).sort((a,b)=>esFav(b)-esFav(a)),sin=inv.filter(r=>!esFav(r));
 const ti=r=>t(r)+`<button class="cie est" data-es="${r.sem}" id="es-${r.id}" aria-pressed="${esFav(r)}" title="${Tx('Guardar en favoritos')}" aria-label="${Tx('Guardar en favoritos')}: ${r.n}">${esFav(r)?'★':'☆'}</button>`+Tx`<button class="cie" data-x="${r.sem}" id="x-${r.id}" title="Borrar ${r.n}" aria-label="Borrar ${r.n}">${quiId==r.id?Tx('¿Borrar?'):'×'}</button>`;
 $('robs').innerHTML=t(ROB.find(r=>r.id=='examen'))+GRU.map(([g,n])=>{const rs=g=='in'?inv:ROB.filter(r=>grupo(r)==g),v=ABRE.has(g),h=rs.filter(hechoTodo).length,aqui=grupo(R)==g;
  return`<button class="gr${aqui&&!v?' aqui':''}" id="gr-${g}" data-g="${g}" aria-expanded="${v}" aria-controls="gc-${g}">${n()}${aqui&&!v?': '+R.n:''}${rs.length?` <small${h==rs.length?' class="ok"':''} title="${Tx('Completados')}">${h}/${rs.length}</small>`:''}<i aria-hidden="true"></i></button><span class="grp" id="gc-${g}"${v?'':' hidden'}>${g=='in'?Tx('<button id="b-inv" class="nuevo">+ Inventar robot</button>')+rs.map(ti).join('')+(sin.length>1?`<button id="b-xinv" class="nuevo borra">${quiId=='todos'?Tx`¿Borrar los ${sin.length}, con su código?`:sin.length<inv.length?Tx('Borrar los que no tienen estrella'):Tx('Borrar los inventados')}</button>`:''):rs.map(t).join('')}</span>`}).join('')}
const aLaVista=b=>{const e=b.closest('.grp[hidden]');if(e)b=e.previousElementSibling;$('robs').scrollLeft=b.offsetLeft-$('robs').offsetLeft-60};
const pintaFav=()=>{$('b-fav').hidden=!R.sem;$('b-fav').textContent=esFav(R)?Tx('★ En favoritos'):Tx('☆ Guardar en favoritos');$('b-fav').setAttribute('aria-pressed',esFav(R))};
function ponFav(r){(PRO[r.id]||={}).f=[esFav(r)?0:1,Date.now()];$('msg').textContent='';toca(PROG);repinta();pintaFav();guarda()}
$('b-fav').onclick=()=>ponFav(R);
const conCod=r=>FIC.some(([k])=>lleno(r.id+'/'+k,COD[r.id+'/'+k]));
function repinta(){const e=$('robs'),x=e.scrollLeft,f=e.contains(document.activeElement)&&document.activeElement.id;pintaRobs();e.scrollLeft=x;if(f&&$(f))$(f).focus({preventScroll:true})}
const noBorro=()=>{clearTimeout(quitando);quitando=0;if(quiId){quiId='';repinta()}$('b-quinv').textContent=Tx('Borrar este robot')};
/* la primera pulsación pregunta y la segunda borra. Si no hay nada escrito, no hace falta preguntar */
function pideBorrar(id,rs,pregunta){if(pregunta&&quiId!=id){noBorro();quiId=id;repinta();if(id==R.id)$('b-quinv').textContent=conCod(R)?Tx('Pulsa otra vez: se borra también tu código'):Tx('Pulsa otra vez para borrarlo');quitando=setTimeout(noBorro,4000);return}
 clearTimeout(quitando);quitando=0;quiId='';let pr=false;for(const r of rs){for(const[k]of FIC){const c=r.id+'/'+k;if(COD[c]){delete COD[c];toca(c)}delete COP[c]}if(PRO[r.id]){PRO[r.id]={x:Date.now()};pr=true}saca(r)}if(pr)toca(PROG);
 const fuera=rs.includes(R);repinta();if(fuera){elige(ROB[0]);location.hash=R.id}$('b-quinv').textContent=Tx('Borrar este robot');guarda();progreso()}
function mete(sem){let r=ROB.find(x=>x.sem==sem);if(r)return r;r=inventa(sem);if(!r)return null;ROB.push(r);CLAVES.push(...FIC.map(([k])=>r.id+'/'+k));return r}
/* al inventar otro se van los inventados sin estrella en los que no has escrito nada */
function otroRobot(){for(let i=ROB.length-1;i>=0;i--){const r=ROB[i];if(r.sem&&!guardado(r))saca(r)}
 let r=null;while(!r){const s=1000+Math.floor(Math.random()*9000);if(!ROB.some(x=>x.sem==s))r=mete(s)}ABRE.add('in');pintaRobs();elige(r);guarda();location.hash=r.id;$('msg').textContent=Tx('Pulsa la estrella para guardar este robot. Si no, se irá al cerrar la página, a no ser que le escribas código.')}
function saca(r){ROB.splice(ROB.indexOf(r),1);for(const[k]of FIC){const c=r.id+'/'+k,i=CLAVES.indexOf(c);if(i>=0)CLAVES.splice(i,1);suelta(c)}delete DHT[r.id]}
$('robs').addEventListener('click',e=>{const x=e.target.closest('[data-x]');if(e.target.closest('#b-inv'))otroRobot();else if(e.target.closest('#b-xinv'))pideBorrar('todos',ROB.filter(r=>r.sem&&!esFav(r)),true);else if(x){const r=ROB.find(r=>r.sem==x.dataset.x);pideBorrar(r.id,[r],conCod(r)||esFav(r))}
 else{const s=e.target.closest('[data-es]'),g=e.target.closest('[data-g]')?.dataset.g;if(s)ponFav(ROB.find(r=>r.sem==s.dataset.es));else if(g){ABRE.has(g)?ABRE.delete(g):ABRE.add(g);repinta();guarda();const b=$('gr-'+g),x=$('robs');if(ABRE.has(g)){const c=$('gc-'+g).lastElementChild;if(c.offsetLeft+c.offsetWidth-x.offsetLeft>x.scrollLeft+x.clientWidth)x.scrollLeft=b.offsetLeft-x.offsetLeft-8}}}});
$('b-quinv').onclick=()=>pideBorrar(R.id,[R],conCod(R)||esFav(R));
/* ---------- tabla DH para rellenar ---------- */
const DHT={};/* robot -> {f: 7 filas de 4 casillas, m: de dónde sale la muñeca, l: cuánto se retrocede} */
const nomL=()=>[...R.tit().split(':').pop().matchAll(/([A-Za-z]\d) (\d+)/g)].map(m=>[m[1],m[2]]),vaciaDH=()=>({f:[...Array(7)].map(()=>['','','','']),m:'X',l:''});
function limpia(x){let mal='';const t=x.trim().replace(/,/g,'.').replace(/°/g,'').replace(/[−–]/g,'-').replace(/[A-Za-z]\w*/g,w=>{if(/^q[1-6]$/i.test(w))return w.toLowerCase();const l=nomL().find(n=>n[0].toLowerCase()==w.toLowerCase());if(l)return l[0];mal=w;return w});
 if(mal)return[null,Tx`«${mal}» no existe en este robot. Puedes usar q1 a q6 y ${nomL().map(l=>l[0]).join(', ')}.`];if(!t)return['0',''];
 try{if(!/^[\w\s.+\-*/()]+$/.test(t))throw 0;const v=ML.crea({prueba:`function y = prueba()\ny = ${t.replace(/[A-Za-z]\w*/g,'7')};\nend`})('prueba',[],1)[0];if(v.t!='m'||v.d.length!=1)throw 0}catch{return[null,Tx`No entiendo «${x}».`]}return[t,'']}
function codigoDH(D){const c=[];let mal='';D.f.forEach((r,i)=>r.forEach((x,j)=>{const[t,m]=limpia(x);(c[i]||=[])[j]=t;if(m)mal||=Tx`Fila ${i<6?i+'-'+(i+1):Tx('fija')}: ${m}`}));let[l,ml]=limpia(D.l);if(ml)mal||=Tx('Muñeca: ')+ml;if(mal)return{mal};
 let n=0;D.f.slice(0,6).forEach((r,i)=>{if(r.some(x=>x.trim()))n=i+1});if(!n)return{n};const fija=D.f[6].some(x=>x.trim());
 const A=r=>`rotaZ(${r[0]}) * tras(0,0,${r[1]}) * tras(${r[2]},0,0) * rotaX(${r[3]})`,k='XYZ'.indexOf(D.m)+1;
 return{n,t:`function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(articulaciones)
${nomL().map(l=>`${l[0]} = ${l[1]};`).join(' ')}
${SEIS.map(i=>`q${i+1} = articulaciones(${i+1});`).join('\n')}

% rotaZ(theta) * tras(0,0,d) * tras(a,0,0) * rotaX(alpha)
${c.slice(0,n).map((r,i)=>`A${i}${i+1} = ${A(r)};`).join('\n')}${fija?`\nAfija = ${A(c[6])};`:''}

T = cell(1,6);
${c.slice(0,n).map((_,i)=>`T{${i+1}} = ${i?`T{${i}} * `:''}A${i}${i+1}${fija&&i==n-1?' * Afija':''};`).join('\n')}

posicionTCP = T{${n}}(1:3,4);
orientacionEulerTCP = rot2euler(T{${n}}(1:3,1:3));
puntoMunyeca = [${k?l=='0'?'posicionTCP':`posicionTCP - (${l})*T{${n}}(1:3,${k})`:`T{${D.m}}(1:3,4)`}; 1];
end`}}
function pintaDH(){$('dhp').hidden=fic!='d';const D=DHT[R.id]||vaciaDH(),ls=nomL().map(l=>l[0]).join(', ');
 $('dh-t').innerHTML=Tx('<thead><tr><th>Paso</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody>')+D.f.map((r,i)=>`<tr><th>${i<6?i+'-'+(i+1):Tx('Fija')}</th>${r.map((x,j)=>`<td><input id="dh-${i}-${j}" value="${html(x)}" placeholder="0" aria-label="${['theta','d','a','alfa'][j]}, ${i<6?Tx('paso ')+i+'-'+(i+1):Tx('fila fija')}" autocomplete="off" autocapitalize="off" spellcheck="false"></td>`).join('')}</tr>`).join('')+'</tbody>';
 $('dh-m').innerHTML=['X','Y','Z'].map(x=>Tx`<option value="${x}">el TCP, retrocediendo por su ${x}</option>`).join('')+SEIS.map(i=>Tx`<option value="${i+1}">el origen de T{${i+1}}</option>`).join('');$('dh-m').value=D.m;$('dh-l').value=D.l;$('dh-lw').hidden=!'XYZ'.includes(D.m);
 $('dh-a').textContent=Tx`Usa q1 a q6 y las longitudes ${ls}. Las casillas vacías valen 0 y las filas de abajo que no uses se quedan en blanco. La fila fija es por si hace falta un giro sin motor al final.`;diceDH(D)}
function diceDH(D){const g=codigoDH(D),e=$('dh-e');e.textContent=g.mal||(g.t&&COD[R.id+'/d']!=g.t?Tx('El código de abajo ya no es el de esta tabla. Si cambias una casilla, se vuelve a escribir, y lo que tengas queda en «Cambiar a esa».'):'');e.className=g.mal?'err':'';return g}
function deDH(){const D=DHT[R.id]||=vaciaDH(),c=R.id+'/d',antes=codigoDH(D);D.f=D.f.map((r,i)=>r.map((_,j)=>$(`dh-${i}-${j}`).value));D.m=$('dh-m').value;D.l=$('dh-l').value;$('dh-lw').hidden=!'XYZ'.includes(D.m);
 const g=codigoDH(D);if(g.t&&fic=='d'&&g.t!=COD[c]){if(lleno(c,COD[c])&&COD[c]!=antes.t&&COD[c]!=ultDH)COP[c]=COD[c];const y=cod.scrollTop;cod.value=ultDH=g.t;cambia();cod.scrollTop=y;otra()}else guarda();diceDH(D)}
let ultDH='';
['dh-t','dh-m','dh-l'].forEach(i=>$(i).addEventListener('input',deDH));
$('dh-t').addEventListener('keydown',e=>{const m=/^dh-(\d)-(\d)$/.exec(e.target.id),d={ArrowUp:-1,ArrowDown:1,Enter:1}[e.key];if(!m||!d)return;const s=$(`dh-${+m[1]+d}-${m[2]}`);if(s){e.preventDefault();s.focus();s.select()}});
$('b-dhv').onclick=()=>{delete DHT[R.id];pintaDH();guarda()};
/* ---------- pistas, solo si se piden ---------- */
let PIS={k:'',n:0,de:''};
function listaPistas(){const n=R.t.length,tipo=i=>Tx`q${i} ${R.t[i-1]=='P'?Tx('es prismática: va en d'):Tx('gira: va en θ')}.`,suf=i=>Tx`En la solución, la fila ${i-1}-${i} es así: ${R.tb[i-1][4]}`;
 if(fic=='i')return['i',R.inv];
 if(fic=='j')return['j',[Tx('Solo hay una columna por cada articulación que exista. Mueve los deslizadores y cuéntalas.'),Tx`Este robot tiene ${n}: tu J es de 6x${n}.`,...[...R.t].map((t,i)=>t=='P'?Tx`Columna ${i+1}: q${i+1} es prismática. Arriba va su eje, z${i}, y abajo ceros.`:Tx`Columna ${i+1}: q${i+1} gira. Arriba va cross(z${i}, pe-p${i}) y abajo z${i}.`)]];
 const b=brazo(q);if(b.no&&b.er)return['er'+b.er.linea,[b.no,html(b.er.message)]];
 if(b.no)return['0',[Tx('Pulsa las columnas de la tabla «Jacobiana»: las tres filas de abajo son el eje de cada articulación, y si son cero, es prismática o no existe.'),Tx('Mueve los deslizadores de uno en uno y cuenta cuántos hacen algo.'),Tx`Hay ${n} articulaciones.`,tipo(1),suf(1)]];
 const x=b.ex;if(b.er)return['er'+b.er.linea,[Tx`Hay un error en la línea ${b.er.linea}.`,html(b.er.message)]];
 if(x.ok&&!x.pero)return x.mu<0||x.mu>.05||x.avm?['mu',[Tx('El TCP y los ejes van bien. Lo que falla es la muñeca.'),R.no]]:['ok',[Tx('Tu directa está bien: no hay nada que arreglar.')]];
 const y=x.ok?x.pero:x,k=y.tipo+y.i+(y.como||'')+x.ok;
 if(y.tipo=='sigue'||y.tipo=='vacia')return[k,[y.i==1?Tx('Empieza por T{1}.'):Tx`Vas bien hasta T{${y.i-1}}. Ahora toca T{${y.i}}.`,tipo(y.i),y.i<n?Tx`La Z del sistema ${y.i} tiene que quedar sobre el eje de q${y.i+1}.`:Tx('Es la última fila: tiene que acabar en el TCP.'),suf(y.i)]];
 if(y.tipo=='eje'||y.tipo=='mueve')return[k,[x.ok?Tx('El TCP llega bien, pero hay un eje mal puesto.'):Tx('Falla uno de los ejes intermedios, antes de llegar al TCP.'),Tx`El primero que falla es el sistema ${y.i}.`,Tx`El sistema ${y.i}: ${motivo(y)}.`,consejo(y),suf(y.de<y.i&&y.tipo=='eje'?y.de:y.i)]];
 if(y.tipo=='tcp')return[k,[Tx('Los ejes van bien. Lo que falla es el final, el TCP.'),y.mm>.05?y.gr>.05?Tx('Falla la posición y también la orientación.'):Tx('Falla la posición, no la orientación.'):Tx('Falla la orientación, no la posición.'),cuenta(b,jaco(R,q)),suf(n)]];
 return[k,[cuenta(b,jaco(R,q))]]}
function pintaPistas(l){$('pis').hidden=!l;$('b-pis').textContent=l&&PIS.n<l.length?Tx('Otra pista'):Tx('Dame una pista');if(l)$('pis').innerHTML=Tx`<p><b>Pista ${PIS.n} de ${l.length}</b></p><ol>${l.slice(0,PIS.n).map(x=>`<li>${x}</li>`).join('')}</ol><button id="b-pisx">Ocultar pistas</button>`}
const sinPis=()=>{PIS={k:'',n:0,de:''};pintaPistas(null)};
$('b-pis').onclick=()=>{const de=R.id+'/'+fic,[k,l]=listaPistas();if(PIS.de!=de||PIS.k!=k)PIS={k,n:0,de};if(PIS.n<l.length){PIS.n++;if(k!='ok'){const p=pro();p.p=(p.p||0)+1;toca(PROG);guarda();progreso()}}pintaPistas(l);baja_($('pis'),'nearest')};
$('pis').addEventListener('click',e=>{if(e.target.id=='b-pisx'){pintaPistas(null)}});
/* ---------- tu progreso: tiempo practicando, pistas y lo que ya sale a 50/50 ---------- */
const pro=()=>PRO[R.id]||={},hechoTodo=r=>['d','i','j'].every(k=>PRO[r.id]?.h?.[k]);
let toque=0,seg=0;['pointerdown','keydown','input'].forEach(e=>document.addEventListener(e,()=>toque=Date.now(),{passive:true}));
/* el reloj solo corre en «Practicar», con la página a la vista, si has tocado algo hace menos de 2 minutos y aún no tienes ese fichero a 50/50 */
setInterval(()=>{if(document.hidden||modo!='pra'||$('p-rob').hidden||Date.now()-toque>12e4)return;const p=PRO[R.id];if(p?.h?.[fic]||!lleno(R.id+'/'+fic,COD[R.id+'/'+fic]))return;const t=pro().t||={};t[fic]=(t[fic]||0)+1;if(++seg%30==0){toca(PROG);guarda();progreso()}},1000);
function apunta(r,cu){const p=pro(),h=p.h||={},m=p.m||={},v={d:Math.min(...r.d),i:Math.min(...r.i),j:r.j};let nuevo=false;for(const k of cu){const x=r.e[k]?0:v[k];m[k]=Math.max(m[k]||0,x);if(x==r.N&&!h[k]){h[k]=Date.now();if(p.v)(p.s||={})[k]=1;nuevo=true}}if(r.nota>(p.n??-1)){p.n=Math.round(r.nota*100)/100;nuevo=true}toca(PROG);guarda();progreso();if(nuevo){const y=$('robs').scrollLeft;pintaRobs();$('robs').scrollLeft=y}}
const dura=s=>s<60?Tx('menos de 1 min'):s<3600?Math.round(s/60)+' min':Math.floor(s/3600)+' h '+Math.round(s%3600/60)+' min';
function progreso(){const cel=(p,k)=>p.h?.[k]?`<td class="ok">✓${p.t?.[k]?' '+dura(p.t[k]):''}${p.s?.[k]?Tx('<br><small>con la solución vista</small>'):''}</td>`:p.m?.[k]!=null?`<td>${p.m[k]}/50</td>`:p.t?.[k]?`<td>${dura(p.t[k])}</td>`:'<td></td>',fs=ROB.filter(r=>!r.sem||PRO[r.id]?.m||PRO[r.id]?.t),t=ROB.filter(hechoTodo).length;
 $('pr-r').textContent=Tx`${t} de ${fs.length} robots completos.`;$('pr-t').innerHTML=Tx('<thead><tr><th>Robot</th><th>Directa</th><th>Inversa</th><th>Jacobiana</th><th>Pistas</th></tr></thead><tbody>')+fs.map(r=>{const p=PRO[r.id]||{};return`<tr><th>${r.n}</th>${cel(p,'d')}${cel(p,'i')}${cel(p,'j')}<td>${p.p||''}</td></tr>`}).join('')+'</tbody>'}
/* «Borrar progreso», uno en cada parte: solo borra lo de la suya y no toca el código */
function botonPro(id,mia){let t=0;const b=$(id),n=()=>{clearTimeout(t);t=0;b.textContent=Tx('Borrar progreso')};b.onclick=()=>{if(!t){t=setTimeout(n,4000);b.textContent=Tx('Pulsa otra vez para borrarlo');return}n();for(const k in PRO)if(mia(k))PRO[k]={x:Date.now(),f:PRO[k].f};toca(PROG);guarda();progreso();progresoR();pintaRobs();pintaEjs()}}
botonPro('b-prx',k=>!k.startsWith('rap-'));botonPro('rb-prx',k=>k.startsWith('rap-'));
/* junta el progreso de dos sitios: lo mejor de cada uno, salvo lo anterior a un borrado (x) */
function juntaPro(o){for(const[id,b]of Object.entries(o)){if(!b||typeof b!='object')continue;const a=PRO[id];if(a?.f&&b.f)a.f=b.f=a.f[1]>b.f[1]?a.f:b.f;if(!a||(b.x||0)>(a.x||0)){PRO[id]=b;continue}if((a.x||0)>(b.x||0))continue;
 for(const[c,f]of[['h',Math.min],['m',Math.max],['t',Math.max],['s',Math.max]])if(b[c]){const d=a[c]||={};for(const k in b[c])d[k]=d[k]==null?b[c][k]:f(d[k],b[c][k])}if(b.p)a.p=Math.max(a.p||0,b.p);if(b.v)a.v=1;if(b.n!=null)a.n=Math.max(a.n??0,b.n);if(b.f)a.f=b.f}}

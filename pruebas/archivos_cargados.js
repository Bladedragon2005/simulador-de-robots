// botones de ejes y silueta, y archivos cargados: cargar, quitar, editar después, cargar encima, recargar la página
const fs=require('fs'),D=__dirname+'/salidas/car/';fs.mkdirSync(D,{recursive:true});
require('./lib.js')(async({abre})=>{const mal=[],p=await abre(1360,900,1,mal);let n=0;
const ok=(c,t)=>{n++;if(!c)mal.push(t)},T=s=>p.innerText(s),val=()=>p.inputValue('#cod');
const S=(id,k='d')=>p.evaluate(([id,k])=>sim.sol(sim.ROB.find(r=>r.id==id),k),[id,k]);
const plan=(id,k='d')=>p.evaluate(([id,k])=>sim.plan(sim.ROB.find(r=>r.id==id),k),[id,k]);
const pon=async c=>{await p.fill('#cod',c);await p.waitForTimeout(300)};
const arch=(f,t)=>{fs.writeFileSync(D+f,t);return D+f};
const sube=async(...f)=>{await p.setInputFiles('#i-car',f);await p.waitForTimeout(150)};
const lista=()=>p.$$eval('#cargados li span',e=>e.map(x=>[...x.childNodes].map(y=>y.nodeName=='BR'?' · ':y.textContent).join('')));
const quita=async(i=0)=>{if(await p.isHidden('#aj'))await p.click('#b-aj');const b=await p.$$('#cargados button');await b[i].click();await p.waitForTimeout(60)};
// colores que se ven en un dibujo: ejes (rojo, verde y azul puros), gris de la silueta y números de encima
const colores=id=>p.evaluate(id=>{const V=document.getElementById(id),[F,G,H]=V.querySelectorAll('canvas'),lee=X=>{const c=document.createElement('canvas');c.width=X.width;c.height=X.height;const x=c.getContext('2d');x.drawImage(X,0,0);return x.getImageData(0,0,c.width,c.height).data};
 sim.pon(sim.q());const d=lee(G);let ejes=0,gris=0,otros=0,num=0;
 for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2],a=d[i+3];if(a<40)continue;
  if((r>240&&g<20&&b<20)||(r<20&&g>210&&b<20)||(r<20&&g<20&&b>240))ejes++;else if((a>=104&&a<=110)||(a>=178&&a<=184&&b>=g-6&&r<190))gris++;else otros++}
 const e=lee(H);for(let i=3;i<e.length;i+=4)if(e[i])num++;return{ejes,gris,otros,num}},id);
const J=JSON.stringify;

// --- ejes y silueta
await p.click('#r-extra-3');const g=await S('extra-3');await pon(g.replace(/rotaX\((-?\d+)\)/,(_,v)=>`rotaX(${+v+90})`));
ok(await T('#b-ejt')=='Ocultar ejes'&&await T('#b-sil')=='Ocultar silueta','rótulos');
let c=await colores('mini');ok(c.ejes>30&&c.gris>200&&c.num>50,'con todo: '+J(c));console.log('mini con todo      ',J(c));
await p.click('#b-ejt');c=await colores('mini');ok(c.ejes==0&&c.num==0&&c.gris>200&&c.otros>200,'sin ejes: '+J(c));ok(await T('#b-ejt')=='Ver ejes','rótulo ver ejes');console.log('sin ejes           ',J(c));
await p.click('#b-sil');c=await colores('mini');ok(c.ejes==0&&c.gris<40&&c.otros>200,'sin nada: '+J(c));ok(await T('#b-sil')=='Ver silueta','rótulo ver silueta');
ok(await T('#mini-t')=='Este es tu brazo, el que sale de tu directa.','texto sin silueta: '+await T('#mini-t'));console.log('sin ejes ni silueta',J(c));
await p.click('#b-gra');await p.waitForTimeout(100);let v=await colores('view');ok(v.num==0&&v.gris<60,'en grande, igual: '+J(v));
ok(await p.isVisible('#b-sil2')&&await T('#b-sil2')=='Ver silueta','botón de arriba');ok(await p.getAttribute('#b-ejes','aria-pressed')=='false','botón Ejes de arriba');
await p.reload();await p.waitForTimeout(400);ok(await T('#b-ejt')=='Ver ejes'&&await T('#b-sil')=='Ver silueta','se recuerda al recargar');c=await colores('mini');ok(c.ejes==0&&c.gris<40,'recargado: '+J(c));
await p.click('#b-ejt');c=await colores('mini');ok(c.ejes>30&&c.gris<40&&c.num>50,'solo ejes: '+J(c));
await p.click('#v-tuy');await p.click('#b-sil2');v=await colores('view');ok(v.gris>100,'silueta desde arriba: '+J(v));await p.locator('#mini').scrollIntoViewIfNeeded();await p.waitForTimeout(150);c=await colores('mini');ok(c.gris>200,'y en el pequeño: '+J(c));
await p.click('#b-ejes');ok(await T('#b-ejt')=='Ver ejes','Ejes de arriba cambia los dos');await p.click('#b-ejes');
await p.click('#v-rob');ok(!await p.isVisible('#b-sil2'),'sin botón de silueta con El robot');const r1=await colores('view');await p.click('#b-ejt');const r2=await colores('view');ok(r1.ejes==r2.ejes&&r1.otros==r2.otros,'El robot no cambia con los botones de tu brazo');await p.click('#b-ejt');
await p.click('#m-sol');ok(/la línea morada/.test(await T('#mini-t')),'soluciones con ejes: '+await T('#mini-t'));await p.click('#b-ejt');ok(!/línea morada/.test(await T('#mini-t'))&&/Falla el sistema/.test(await T('#mini-t')),'soluciones sin ejes: '+await T('#mini-t'));await p.click('#b-ejt');await p.click('#m-pra');

// --- archivos
await p.click('#r-scara');ok(!(await T('#cargados')),'sin lista al principio');
const sd=await S('scara'),sj=await S('scara','j'),P0=await plan('scara'),A=arch('cinematicaDirecta.m',sd+'\n'),Jm=arch('jacobiana.m',sj),B=arch('mi_directa_buena.m',sd.replace('T = cell','% otra\nT = cell'));
await sube(A);ok(await val()==sd,'carga');ok((await lista()).join()=='cinematicaDirecta.m · SCARA directa','lista: '+await lista());await p.click('#b-eva');ok(/50\/50/.test(await T('#sal')),'nota');
await quita();ok(await val()==P0,'quitar deja la plantilla: '+(await val()).slice(0,80));ok((await lista()).length==0&&await T('#sal')==''&&!await p.isVisible('#otra'),'lista vacía');
ok(await T('#gmsg')=='Quitado: cinematicaDirecta.m.','mensaje: '+await T('#gmsg'));ok(/Escribe tu directa/.test(await T('#mini-t')),'el dibujo se vacía');
// con código mío antes
const mio=sd.replace('T = cell','% lo mío\nT = cell');await pon(mio);await sube(A);ok(await val()==sd&&await p.isVisible('#otra'),'carga sobre lo mío');
await quita();ok(await val()==mio&&!await p.isVisible('#otra'),'vuelve lo mío');ok(/Vuelve el código que tenías antes/.test(await T('#gmsg')),'mensaje 2');
// cambiado después de cargar: no se pierde
await sube(A);await pon(sd+'\n% cambio');await quita();ok(await val()==mio&&await p.isVisible('#otra'),'editado: vuelve lo mío y queda la otra');ok(/no se pierde/.test(await T('#gmsg')),'mensaje 3: '+await T('#gmsg'));
await p.click('#b-otra');ok((await val()).endsWith('% cambio'),'recuperar lo cambiado');await p.click('#b-otra');await p.click('#b-quita');
// uno encima de otro: solo sale el último y al quitarlo vuelve lo mío, no el primero
await sube(A);await sube(B);ok((await lista()).join()=='mi_directa_buena.m · SCARA directa','encima: '+await lista());await quita();ok(await val()==mio&&(await lista()).length==0,'quitar el de encima');
// varios a la vez y en varios robots; se recuerdan al recargar
await sube(A,Jm);ok((await lista()).join('|')=='jacobiana.m · SCARA jacobiana|cinematicaDirecta.m · SCARA directa','varios: '+(await lista()).join('|'));
await p.click('#r-extra-1');await sube(arch('grua.m',await S('extra-1')));await p.reload();await p.waitForTimeout(400);ok((await lista()).length==3&&(await lista())[0]=='grua.m · Cangrejo directa','tras recargar: '+(await lista()).join('|'));
await quita(2);ok((await lista()).length==2&&await p.evaluate(()=>sim.COD['scara/d'])==mio,'quitar uno de otro robot');await quita(1);ok(await p.evaluate(()=>sim.COD['scara/j'])===undefined,'quitar la jacobiana');ok(await val()==await S('extra-1'),'el robot abierto no cambia');
// quitar la directa con otra pestaña abierta: el dibujo se entera
await p.click('#f-j');await quita();ok((await lista()).length==0&&/Escribe tu directa/.test(await T('#mini-t')),'dibujo al quitar desde otra pestaña: '+await T('#mini-t'));await p.click('#f-d');ok(await val()==await plan('extra-1'),'plantilla');
// empezar de cero, deshacer y escribir encima
await sube(D+'grua.m');await p.click('#b-vac');ok((await lista()).length==0,'vaciado: fuera de la lista');await p.click('#b-vac');ok((await lista()).length==1,'deshacer: vuelve a la lista');
await p.click('#b-vac');await pon('function x\n');ok((await lista()).length==0,'escrito a mano: ya no es del archivo');await p.click('#b-vac');
// el mismo archivo otra vez (o cargado antes de que existiera la lista)
await pon(await S('extra-1'));ok((await lista()).length==0,'a mano no sale');await sube(D+'grua.m');ok(/Ya tenías todo/.test(await T('#gmsg'))&&(await lista()).length==1,'el mismo otra vez se puede quitar');await quita();ok(await val()==await plan('extra-1'),'y se quita');
// copia con varios códigos y las medidas del examen
await p.click('#r-examen');const ex=await S('examen');
await sube(arch('mi_codigo_robots.txt','% x\n\n%=== a (examen/d) ===\n'+ex+'\n\n%=== b (examen/j) ===\n'+await S('examen','j')+'\n\n%=== c (scara/i) ===\n'+await S('scara','i')+'\n\n%=== d (extra-2/d) ===\n'+await S('extra-2')+'\n\n%=== m (examen/L) ===\n350 60 280 90\n'));
ok((await lista()).join()=='mi_codigo_robots.txt · 5 códigos'&&await p.inputValue('#m-L1')=='350','copia: '+await lista());
await quita();ok(await p.inputValue('#m-L1')=='400'&&await val()==await plan('examen')&&await p.evaluate(()=>!sim.COD['scara/i']&&!sim.COD['extra-2/d']&&!!sim.COD['scara/d']),'quitar la copia entera');
// nombres raros y archivos que no son
await sube(arch('a&b \'x.m',ex));ok((await lista())[0].startsWith('a&b \'x.m'),'nombre raro: '+(await lista())[0]);await quita();await sube(arch('basura.txt','hola'));ok(/No reconozco/.test(await T('#gmsg'))&&(await lista()).length==0,'basura');
// dos archivos para el mismo hueco a la vez: los dos se reconocen
await sube(B,A);ok(!/No he reconocido/.test(await T('#gmsg'))&&(await lista()).length==1,'dos para el mismo hueco: '+await T('#gmsg')+(await lista()).join('|'));await quita();
// memoria estropeada: no rompe la página
await p.evaluate(()=>{const k='simulador-robots-1',g=JSON.parse(localStorage.getItem(k));g.car=[null,{n:3},{n:'x',cs:{zz:['','']}},{n:'y',cs:{'scara/d':'a'}},{n:'<img src=x>',cs:{'scara/d':['','q']}}];localStorage.setItem(k,JSON.stringify(g))});
await p.reload();await p.waitForTimeout(400);ok((await lista()).length==1&&(await lista())[0].startsWith('<img'),'memoria rara: '+(await lista()).join('|'));
console.log(mal.length?'MAL\n'+mal.join('\n'):'ejes, silueta y archivos: todo bien ('+n+')')});

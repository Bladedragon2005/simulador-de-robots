// tabla DH, pistas a petición, progreso e inventados, vistos desde la página
const fs=require('fs');
require('./lib.js')(async({abre})=>{const mal=[],p=await abre(1366,900,1,mal);let n=0;const ok=(c,t)=>{n++;if(!c)mal.push(t)},T=s=>p.innerText(s),val=()=>p.inputValue('#cod'),w=t=>p.waitForTimeout(t);
// --- tabla DH: con la de la solución de cada robot tiene que dar 50/50
await p.click('#dhp summary');
for(const id of await p.evaluate(()=>sim.ROB.map(r=>r.id))){await p.click('#r-'+id);const tb=await p.evaluate(()=>sim.est().tb.map(r=>r.slice(0,4)));
 const r=await p.evaluate(({tb})=>{const pon=(i,v)=>{const e=document.getElementById(i);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))};const ls=sim.est().tit().match(/([A-Za-z])1 /)[1];
  tb.forEach((f,i)=>f.forEach((x,j)=>x!='0'&&pon(`dh-${i}-${j}`,x.replace(/l(\d)/g,ls+'$1'))));return[document.getElementById('dh-e').textContent,sim.evaluar(sim.mot(),['d'])]},{tb});ok(!r[0]&&r[1].d[0]==50&&r[1].d[1]==50,'DH '+id+': '+JSON.stringify(r))}
await p.click('#r-scara');await p.selectOption('#dh-m','Z');await p.fill('#dh-l','d4');await w(300);await p.click('#b-eva');ok(((await T('#sal')).match(/50\/50/g)||[]).length==3,'scara con muñeca: '+await T('#sal'));
await p.fill('#dh-0-1','hola');ok(/«hola» no existe/.test(await T('#dh-e')),'casilla mala: '+await T('#dh-e'));await p.fill('#dh-0-1','d1+');ok(/No entiendo/.test(await T('#dh-e')),'a medias');await p.fill('#dh-0-1','D1');ok(!await T('#dh-e'),'mayúsculas');
await p.fill('#cod',(await val())+'\n% mío');await w(300);ok(/ya no es el de esta tabla/.test(await T('#dh-e')),'aviso de cambio');await p.fill('#dh-0-2','d2+1');ok(await p.isVisible('#otra')&&!/mío/.test(await val()),'lo mío queda en la otra versión');await p.click('#b-otra');ok(/mío/.test(await val()),'vuelve');await p.fill('#dh-0-2','d2');
await p.locator('#sec-k').scrollIntoViewIfNeeded();await p.evaluate(()=>document.getElementById('sec-k').scrollIntoView());await w(300);await p.screenshot({path:'i1.png'});
await p.click('#f-j');ok(!await p.isVisible('#dhp'),'solo en la directa');await p.click('#f-d');await p.reload();await w(400);ok(await p.inputValue('#dh-0-0')=='q1'||await p.inputValue('#dh-0-0')=='q1','se recuerda '+await p.inputValue('#dh-0-0'));
// --- progreso
ok(/✓/.test(await p.locator('#pr-t tr',{hasText:'SCARA'}).innerText()),'progreso scara: '+await p.locator('#pr-t tr',{hasText:'SCARA'}).innerText());
// --- pistas
await p.click('#r-extra-3');const s=await p.evaluate(()=>sim.sol(sim.est(),'d'));const pide=async()=>{const l=[];for(let i=0;i<8;i++){await p.click('#b-pis');const t=await p.$$eval('#pis li',e=>e.map(x=>x.innerText));if(t.length==l.length&&i)break;l.splice(0,9,...t)}return l};
ok(!await p.isVisible('#pis'),'sin pistas hasta que se piden');await p.click('#dhp summary').catch(()=>{});await p.fill('#cod','');console.log('vacío',await pide());
for(const[q,a,b]of[['giro','rotaX(90)','rotaX(0)'],['distancia','d3 = 150','d3 = 90'],['a medias',/T\{3\} = [^]*?\n\n/,'\n'],['error','T{2} = T{1}','T{2} = = T{1}'],['bien','d1','d1']]){const c=s.replace(a,b);if(c==s&&q!='bien')ok(0,'no cambia '+q);await p.fill('#cod',c);await w(300);const l=await pide();console.log(q,l);ok(l.length&&!/undefined|NaN/.test(l.join()),'pistas '+q)}
await p.click('#b-pisx');ok(!await p.isVisible('#pis'),'ocultar');await p.fill('#cod',s.replace('rotaX(90)','rotaX(0)'));await w(300);await p.click('#b-pis');await p.evaluate(()=>document.getElementById('b-eva').scrollIntoView({block:'center'}));await w(400);await p.screenshot({path:'i2.png'});
await p.click('#f-i');console.log('inversa',(await pide()).length);await p.click('#f-j');console.log('jacobiana',(await pide()).length);await p.click('#f-d');await p.click('#m-sol');ok(!await p.isVisible('#b-pis'),'sin botón en soluciones');await p.click('#m-pra');
// --- inventados
await p.click('#b-inv');const h=await p.evaluate(()=>[sim.est().id,sim.est().n]);ok(/^inv-\d{4}$/.test(h[0]),'inventa');await p.click('#b-inv');const h2=await p.evaluate(()=>[sim.est().id,sim.ROB.filter(r=>r.sem).length]);ok(h2[1]==1&&h2[0]!=h[0],'sin código se cambia');
for(const f of['d','i','j']){await p.click('#f-'+f);await p.fill('#cod',await p.evaluate(f=>sim.sol(sim.est(),f),f))}await p.click('#b-eva');ok(((await T('#sal')).match(/50\/50/g)||[]).length==6,'inventado 50/50');ok(/✓/.test(await T('#r-'+h2[0])),'marca en la pestaña');
await p.reload();await w(400);ok(await p.evaluate(()=>sim.est().id)==h2[0],'se recuerda');await p.click('#b-inv');ok(await p.evaluate(()=>sim.ROB.filter(r=>r.sem).length)==2,'con código no se pierde');
await p.evaluate(()=>location.hash='inv-1234');await w(200);ok(await p.evaluate(()=>sim.est().id)=='inv-1234','por enlace');await p.click('#b-quinv');await p.click('#b-quinv');ok(await p.evaluate(()=>!sim.ROB.some(r=>r.id=='inv-1234')),'quitar');
// guardar en archivo y cargar en limpio
const[dw]=await Promise.all([p.waitForEvent('download'),p.click('#b-gar')]);await dw.saveAs(__dirname+'/car/copia.txt');const q=await abre(390,844,1,mal);await q.setInputFiles('#i-car',__dirname+'/car/copia.txt');await q.waitForTimeout(300);ok(await q.evaluate(id=>sim.ROB.some(r=>r.id==id)&&!!sim.COD[id+'/d'],h2[0]),'cargar un inventado');
ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'ancho móvil');await q.click('#dhp summary');await q.evaluate(()=>document.getElementById('sec-k').scrollIntoView());await q.waitForTimeout(200);ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'ancho móvil con la tabla');await q.screenshot({path:'i3.png'});
await p.evaluate(()=>document.getElementById('sec-p').scrollIntoView());await w(200);await p.screenshot({path:'i4.png'});await p.click('#b-prx');await p.click('#b-prx');ok(!/✓/.test(await T('#pr-t')),'borrar progreso');await p.reload();await w(300);ok(!/✓/.test(await T('#pr-t')),'sigue borrado');
console.log(mal.length?'MAL\n'+mal.join('\n'):'mejoras: todo bien ('+n+')')});

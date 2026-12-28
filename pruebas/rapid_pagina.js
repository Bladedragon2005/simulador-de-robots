// pestaña de RAPID: escribir, evaluar, pistas, soluciones, guardar, archivos, enlaces y anchos
const fs=require('fs');require('./lib.js')(async({abre,b,URL_})=>{const mal=[];let n=0;const ok=(x,t)=>{n++;x||mal.push(t)},p=await abre(1280,900,1,mal),tx=s=>p.textContent(s),sol=(id,i=0)=>p.evaluate(([id,i])=>sim.refs(sim.EJS.find(x=>x.id==id))[i].c,[id,i]);
const ids=await p.evaluate(()=>sim.EJS.map(e=>e.id));
ok(await p.isHidden('#p-rap')&&await p.isVisible('#p-rob'),'empieza en MATLAB');await p.click('#pt-2');ok(await p.isVisible('#p-rap')&&await p.isHidden('#p-rob'),'cambia');
ok(p.url().endsWith('#rap-l'),'enlace '+p.url());
await p.click('#rb-eva');ok(/Todavía no/.test(await tx('#rsal')),'vacío');await p.click('#rb-ver');ok(/Todavía no/.test(await tx('#rsal')),'vacío ver');
// practicar no da pistas: ni solución ni qué falla
for(const id of ids){await p.click('#e-'+id);ok(await p.isHidden('#rexp'),id+' solución escondida');const s=await sol(id);await p.fill('#rcod',s.replace(/MoveL/,'MoveJ').replace(/v2000/,'v1000'));await p.click('#rb-eva');const t=await tx('#rsal');ok(!/Línea|Todo bien|aquí va/.test(t)&&/\d\/\d/.test(t),id+' practicar '+t);
 await p.click('#rm-sol');ok(/aquí va MoveL/.test(await tx('#rsal'))&&/v2000/.test(await tx('#rsal')),id+' soluciones dice qué');ok((await tx('#rk-sol'))==s&&!/!~/.test(s),id+' código');await p.click('#rm-pra');ok(!/Línea/.test(await tx('#rsal')),id+' vuelve a callar');
 const g=[];for(let i=0;i<4;i++){await p.click('#rb-pis');g.push(await tx('#rpis'))}ok(/Pista 1 de 3/.test(g[0])&&!/Línea/.test(g[0])&&/Línea/.test(g[1])&&/En la solución/.test(g[2])&&g[3]==g[2],id+' pistas '+g[0]+g[2]);await p.click('#rb-pisx');
 await p.fill('#rcod',s);await p.click('#rb-eva');ok(/Todo bien/.test(await tx('#rsal')),id+' bien');ok(/✓/.test(await tx('#e-'+id)),id+' marcado');
 await p.click('#rb-pis');ok(/está bien/.test(await tx('#rpis')),id+' pista bien');await p.click('#rb-pisx')}
ok(/8 de 8/.test(await tx('#rpr-r')),'progreso');
// error de escritura
await p.click('#e-rap-u');await p.fill('#rcod',(await sol('rap-u')).replace('WaitTime 0.5;','WaitTime 0.5'));await p.click('#rb-eva');ok(/Error en la línea 11/.test(await tx('#rsal'))&&(await tx('#rnum b'))=='11','error '+await tx('#rsal'));await p.click('#rb-ver');ok(/Error en la línea 11/.test(await tx('#rsal')),'error ver');
// deshacer
await p.click('#rb-vac');ok((await p.inputValue('#rcod')).length<130,'vaciar');await p.click('#rb-vac');ok(/WaitTime 0.5\n/.test(await p.inputValue('#rcod')),'deshacer');
// dibujo al escribir y animación
await p.fill('#rcod',await sol('rap-u'));await p.waitForTimeout(500);let r=await p.evaluate(()=>{const r=sim.rap();return[r.SIM.ink.length,r.rT==r.SIM.dur]});ok(r[0]==1&&r[1],'dibuja al escribir '+r);
await p.click('#rb-ver');await p.waitForTimeout(900);r=await p.evaluate(()=>{const r=sim.rap();return[!!r.rPlay,r.rT>0&&r.rT<r.SIM.dur]});ok(r[0]&&r[1],'anima');ok(await p.locator('#rnum i').count()==1,'línea marcada');await p.click('#rb-play');ok((await tx('#rb-play'))=='Seguir','pausa');const t0=await p.evaluate(()=>sim.rap().rT);await p.waitForTimeout(200);ok(t0==await p.evaluate(()=>sim.rap().rT),'parado');
await p.selectOption('#r-vel','2.5');await p.click('#rb-play');await p.waitForTimeout(7000);ok(await p.evaluate(()=>{const r=sim.rap();return!r.rPlay&&r.rT==r.SIM.dur}),'acaba');ok((await tx('#rb-play'))=='Ver otra vez','fin');
await p.evaluate(()=>{const e=document.getElementById('r-t');e.value=500;e.dispatchEvent(new Event('input',{bubbles:true}))});ok(/Línea \d/.test(await tx('#r-est')),'barra');
await p.click('#rb-sil');ok((await tx('#rb-sil'))=='Ver silueta','silueta');await p.click('#rb-fre');await p.click('#rb-vis');
// Intro con margen y símbolos
await p.click('#rb-vac');await p.evaluate(()=>{const c=document.getElementById('rcod');c.focus();const i=c.value.indexOf('PROC main()')+11;c.setSelectionRange(i,i)});await p.keyboard.press('Enter');ok(/main\(\)\n  \n/.test(await p.inputValue('#rcod')),'margen');await p.click('#rt-10');ok(/  MoveJ \n/.test(await p.inputValue('#rcod')),'botón MoveJ');
// ver la solución
await p.click('#rm-sol');await p.click('#rb-ves');await p.waitForTimeout(400);ok(/Solución/.test(await tx('#r-est')),'ver solución');await p.click('#rm-pra');
// L al revés: la silueta se cambia de lado
await p.click('#e-rap-l');await p.fill('#rcod',await sol('rap-l',1));await p.click('#rb-eva');ok(/Todo bien/.test(await tx('#rsal')),'L +150');
// guardar y volver
await p.reload();await p.waitForTimeout(400);ok(await p.isVisible('#p-rap')&&(await p.inputValue('#rcod'))==await sol('rap-l',1),'recuerda');ok(await p.isVisible('#rb-sil')&&(await tx('#rb-sil'))=='Ver silueta','recuerda silueta');
// archivo con todo, y .mod suelto
await p.click('#pt-1');const[d]=await Promise.all([p.waitForEvent('download'),p.click('#b-gar')]),f=fs.readFileSync(await d.path(),'utf8');ok(/RAPID, Letra L \(rap-l\/r\)/.test(f)&&/RAPID, Letra U/.test(f),'archivo');
const q=await abre(390,800,1,mal);await q.setInputFiles('#i-car',{name:'todo.txt',mimeType:'text/plain',buffer:Buffer.from(f)});await q.waitForTimeout(300);ok(/tu progreso, 8 códigos/.test(await q.textContent('#gmsg')),'carga todo '+await q.textContent('#gmsg'));await q.click('#pt-2');await q.click('#e-rap-d');ok((await q.inputValue('#rcod')).trim()==(await sol('rap-d')).trim(),'d cargado');
await q.setInputFiles('#i-car',{name:'x.mod',mimeType:'text/plain',buffer:Buffer.from('%%%\n VERSION:1\n LANGUAGE:ENGLISH\n%%%\n\n'+await sol('rap-c'))});await q.waitForTimeout(200);ok(/^MODULE Circulo/.test(await q.inputValue('#rcod'))&&await q.isVisible('#rotra'),'mod');await q.click('#rb-otra');ok(/^MODULE LetraD/.test(await q.inputValue('#rcod')),'vuelve lo mío');
await q.setInputFiles('#i-car',{name:'x.m',mimeType:'text/plain',buffer:Buffer.from('function a')});await q.waitForTimeout(200);ok(/No reconozco/.test(await q.textContent('#gmsg')),'no es mod');
// anchos
for(const w of[320,390,768,1024]){await q.setViewportSize({width:w,height:800});for(const id of ids){await q.click('#e-'+id);for(const m of['sol','pra']){await q.click('#rm-'+m);const x=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);ok(x<=0,`ancho ${w} ${id} ${m} ${x}`)}}}
await q.setViewportSize({width:390,height:800});await q.evaluate(()=>scrollTo(0,0));await q.screenshot({path:'ra2.png',fullPage:true});
// enlaces
await q.evaluate(()=>location.hash='scara');await q.waitForTimeout(100);ok(await q.isVisible('#p-rob')&&await q.evaluate(()=>sim.est().n)=='SCARA','enlace robot');await q.evaluate(()=>location.hash='rap-s');await q.waitForTimeout(100);ok(await q.isVisible('#p-rap')&&(await q.textContent('#r-tit'))=='Soldar a 45°','enlace rapid');
// borrar el progreso de los robots no toca el de RAPID
await p.click('#b-prx');await p.click('#b-prx');ok(/8 de 8/.test(await p.evaluate(()=>document.getElementById('rpr-r').textContent)),'progreso separado');
await p.click('#b-eva').catch(()=>{});await p.click('#pt-2');await p.click('#e-rap-l');const co=await p.inputValue('#rcod');await p.click('#rb-prx');ok(/8 de 8/.test(await tx('#rpr-r')),'pregunta antes');await p.click('#rb-prx');ok(/0 de 8/.test(await tx('#rpr-r'))&&!/✓/.test(await tx('#rejs')),'progreso RAPID borrado');ok(await p.inputValue('#rcod')==co&&co.length>300,'el código sigue');await p.reload();await p.waitForTimeout(300);ok(/0 de 8/.test(await tx('#rpr-r')),'sigue borrado');await p.click('#rb-eva');ok(/1 de 8/.test(await tx('#rpr-r')),'vuelve a contar');
const all=await p.evaluate(()=>document.querySelector('main').innerText);ok(!/undefined|NaN|\[object|Claude/.test(all),'texto raro');
console.log(mal.length?'MAL\n'+mal.join('\n'):`rapid en la página: todo bien (${n})`)})

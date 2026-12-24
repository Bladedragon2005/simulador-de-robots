// borrar robots inventados
require('./lib.js')(async({abre})=>{const mal=[];let n=0;const ok=(x,t)=>{n++;x||mal.push(t)},p=await abre(1280,900,1,mal),inv=()=>p.evaluate(()=>sim.ROB.filter(r=>r.sem).map(r=>r.id)),tot=()=>p.evaluate(()=>sim.ROB.length),act=()=>p.evaluate(()=>sim.est().id);
ok(await tot()==12&&await p.locator('[data-x]').count()==0,'los originales no se borran');
const ir=async h=>{await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(80)},esc=async()=>{await p.fill('#cod',(await p.evaluate(()=>sim.sol(sim.est(),'d')))+'\n% mio')};
for(const s of[1111,2222,3333,4444]){await ir('inv-'+s);await esc()}ok((await inv()).length==4,'cuatro');ok(await p.locator('[data-x]').count()==4,'cuatro X');
await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:'bo.png',clip:{x:0,y:0,width:1280,height:140}});
await p.click('#x-inv-2222');ok((await p.textContent('#x-inv-2222'))=='¿Borrar?'&&(await inv()).length==4,'pregunta');await p.click('#x-inv-3333');ok((await p.textContent('#x-inv-2222'))=='×'&&(await inv()).length==4,'cambia la pregunta');await p.click('#x-inv-3333');ok(!(await inv()).includes('inv-3333')&&await act()=='inv-4444','borra otro y sigo en el mío');
await p.click('#x-inv-4444');await p.waitForTimeout(4300);ok((await p.textContent('#x-inv-4444'))=='×','se arrepiente');await p.click('#x-inv-4444');await p.click('#x-inv-4444');ok(await act()=='examen'&&(await inv()).length==2,'borra el abierto');
await ir('inv-5555');await p.click('#x-inv-5555');ok(!(await inv()).includes('inv-5555'),'sin código, a la primera');
await ir('scara');await esc();await p.click('#b-xinv');ok(/Borrar los 2/.test(await p.textContent('#b-xinv')),'pregunta todos');await p.click('#b-xinv');ok(await tot()==12&&(await inv()).length==0&&await p.locator('#b-xinv').count()==0,'todos');ok(await act()=='scara'&&/% mio/.test(await p.inputValue('#cod')),'lo de los originales sigue');
await p.reload();await p.waitForTimeout(300);ok(await tot()==12,'no vuelven');await ir('inv-1111');ok(!/% mio/.test(await p.inputValue('#cod')),'su código se fue');
await p.focus('#r-inv-1111');await p.keyboard.press('ArrowLeft');ok((await tot())==13&&await act()=='scara','flechas');
await p.click('#b-inv');ok((await inv()).length==1,'inventar');await p.click('#b-quinv');ok((await inv()).length==0,'botón de abajo');
console.log(mal.length?'MAL\n'+mal.join('\n'):`borrar: todo bien (${n})`)})

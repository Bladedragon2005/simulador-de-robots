// ajustes e idiomas: toda la página sale en valenciano y en inglés, las soluciones siguen valiendo y al volver al castellano queda igual
const T=require('../src/textos.json');
require('./lib.js')(async({abre})=>{const mal=[];let n=0;const ok=(x,t)=>{n++;x||mal.push(t)},p=await abre(1366,900,1,mal),idi=async l=>{await p.evaluate(()=>{const e=document.getElementById('aj');if(e.hidden)document.getElementById('b-aj').click()});await p.selectOption('#s-idi',l);await p.keyboard.press('Escape')};
// el diccionario: dos idiomas por frase, con los mismos datos y las mismas etiquetas
const cu=(s,r)=>(s.match(r)||[]).sort().join();for(const[k,v]of Object.entries(T)){ok(v.length==2&&v.every(x=>x.trim()),'vacía: '+k);for(const x of v){ok(cu(k,/\{\}/g)==cu(x,/\{\}/g),'datos: '+k);ok(cu(k,/<[^>]*>/g)==cu(x,/<[^>]*>/g),'etiquetas: '+k)}}
ok(await p.evaluate(()=>document.documentElement.lang)=='es'&&await p.inputValue('#s-idi')=='es','castellano al empezar');
// algo de progreso en las dos partes
await p.click('#r-scara');await p.fill('#cod',await p.evaluate(()=>sim.sol(sim.est(),'d')));await p.click('#b-eva');await p.click('#pt-2');await p.fill('#rcod',await p.evaluate(()=>sim.refs(sim.EJS[0])[0].c));await p.click('#rb-eva');await p.click('#pt-1');await idi('en');
// borrar todo: dos pulsaciones, las dos partes a la vez y el código sigue
await p.reload();await p.waitForTimeout(300);ok(await p.inputValue('#s-idi')=='en'&&/Practise/.test(await p.textContent('#m-pra')),'se recuerda el idioma');
const pr=()=>p.evaluate(()=>Object.entries(sim.PRO).filter(([k,v])=>v.h||v.m||v.t||v.p).map(x=>x[0]));let a=await pr();ok(a.some(k=>k.startsWith('rap-'))&&a.some(k=>!k.startsWith('rap-')),'hay progreso de los dos');
await p.click('#b-aj');await p.click('#b-todo');ok((await pr()).length==a.length,'la primera pregunta');await p.click('#b-todo');ok(!(await pr()).length&&!/✓|\/50/.test(await p.textContent('#pr-t'))&&!/✓|%/.test(await p.textContent('#rpr-t')),'borra las dos');ok(/rotaZ/.test(await p.inputValue('#cod')),'el código sigue');
await p.mouse.click(300,600);ok(await p.isHidden('#aj'),'se cierra al pulsar fuera');
// volver al castellano deja la página como estaba
await idi('es');await p.fill('#cod','');await p.evaluate(()=>{localStorage.clear()});
const o=await abre(1366,900,1,mal),b=()=>o.evaluate(()=>document.querySelector('main').innerText+[...document.querySelectorAll('textarea')].map(e=>e.value));const b0=await b();for(const l of['en','va','es'])await o.evaluate(l=>{const s=document.getElementById('s-idi');s.value=l;s.onchange({target:s})},l);const b1=await b();ok(b0==b1,'castellano igual que al empezar');if(b0!=b1){const x=b0.split('\n'),y=b1.split('\n');mal.push(x.map((t,i)=>t!=y[i]?t+' | '+y[i]:'').filter(Boolean).slice(0,5).join('\n'))}
console.log(mal.length?'MAL\n'+[...new Set(mal)].join('\n'):`idiomas: todo bien (${n})`)})

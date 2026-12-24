// leyenda de colores (MATLAB y RAPID), líneas entre bloques y «monyica» en valenciano
require('./lib.js')(async({abre})=>{const mal=[];let n=0;const ok=(x,t)=>{n++;x||mal.push(t)};
for(const w of[1366,390]){const p=await abre(w,900,1,mal,null),ver=s=>p.isVisible(s),T=s=>p.innerText(s);
 ok(!await ver('#ley')&&await T('#b-ley')=='Ver leyenda','al empezar, escondida');await p.click('#b-ley');
 ok(await ver('#ley')&&/X, rojo[^]*Y, verde[^]*Z, azul/.test(await T('#ley'))&&await T('#b-ley')=='Ocultar leyenda','se abre');ok(!await ver('#ley-s'),'sin silueta con «El robot»');
 await p.click('#f-d');await p.fill('#cod',await p.evaluate(()=>sim.sol(sim.est(),'d')));await p.waitForTimeout(400);ok(await ver('#ley-s'),'la silueta sale con «Tu brazo»');await p.click('#b-sil');ok(!await ver('#ley-s'),'y se va al ocultarla');
 await p.locator('#ley').scrollIntoViewIfNeeded();await p.screenshot({path:`ley${w}.png`});
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no se sale de ancho '+w);
 await p.reload();await p.waitForTimeout(300);ok(await ver('#ley'),'se recuerda');
 await p.click('#pt-2');await p.waitForTimeout(300);ok(await ver('#rley')&&await ver('#ley-t')&&await ver('#ley-o'),'en RAPID, la misma opción');await p.click('#rb-sil');ok(!await ver('#ley-o'),'RAPID sin silueta');
 for(const e of await p.evaluate(()=>sim.EJS.map(e=>[e.id,!!sim.refs(e)[0].tr.length]))){await p.click('#e-'+e[0]);await p.waitForTimeout(80);ok(await ver('#ley-t')==e[1],'trazo en '+e[0])}
 await p.click('#rb-ley');ok(!await ver('#rley')&&await T('#rb-ley')=='Ver leyenda','se cierra');
 // una línea encima de cada bloque, también del de guardar, que va a todo el ancho
 for(const[b,c]of[['#pt-1','#p-rob'],['#pt-2','#p-rap']]){await p.click(b);const r=await p.evaluate(c=>[...document.querySelectorAll(`${c} section,${c} .gua,.pie`)].filter(e=>e.offsetParent).map(e=>[getComputedStyle(e).backgroundImage.includes('gradient'),e.offsetWidth]),c);ok(r.length>=4&&r.every(x=>x[0]&&x[1]==r[0][1]),'líneas '+c+' '+JSON.stringify(r))}
 await p.click('#pt-1');await p.click('#b-aj');await p.selectOption('#s-idi','va');await p.click('#aj-x');const t=await p.evaluate(()=>document.querySelector('main').innerText);ok(/monyica/i.test(t)&&!/canell/i.test(t)&&/Vore llegenda/.test(t),'valenciano')}
console.log(mal.length?'MAL\n'+mal.join('\n'):`leyenda y líneas: ${n} comprobaciones, todo bien`)});

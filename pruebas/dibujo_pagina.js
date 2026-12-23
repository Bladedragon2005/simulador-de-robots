// el dibujo de tu brazo visto desde la página: escribir, equivocarse, cambiar de robot, botones, recargar
const PARTE=process.argv[2]||'123';/* 1: escribir línea a línea; 2: botones y errores; 3: anchos */
require('./lib.js')(async({b,abre,three,URL_})=>{const mal=[],p=await abre(1360,900,1,mal);let n=0;
const ok=(c,t)=>{n++;if(!c)mal.push(t)},T=s=>p.textContent(s),ap=s=>p.getAttribute(s,'aria-pressed'),es=(id,k='d')=>p.evaluate(([id,k])=>sim.sol(sim.ROB.find(r=>r.id==id),k),[id,k]);
const pon=async c=>{await p.fill('#cod',c);await p.waitForTimeout(330)};
// lo único que se puede leer practicando: qué es cada color, los errores de MATLAB y por qué algo no se dibuja
const PERMITIDO=/^(Escribe tu directa y aquí irá saliendo tu brazo, fila a fila\.|Tu directa todavía no se puede ejecutar: hay un error en la línea \d+\.|(Ahora hay un error en la línea \d+, así que ves el último brazo que funcionó\. )?(En color, tu brazo\. La silueta gris es el robot\. ?|Rellena T\{1\} y aquí irá saliendo tu brazo, fila a fila\.)?(No se puede dibujar, porque T no es una celda\.|T\{\d\} no se dibuja, porque (no es una matriz de 4x4|no es una matriz de giros y traslaciones|tiene números imposibles \(NaN o infinito\))\.)?)$/;
const pra=async q=>{for(const s of['#mini-t','#dif']){const t=await T(s);ok(PERMITIDO.test(t),'practicando, pista en '+s+' ('+q+'): '+t)}return T('#mini-t')};
const sol=async()=>{await p.click('#m-sol');const t=await T('#mini-t');await p.click('#m-pra');return t};
// sin código: robot arriba, y en pequeño el robot en gris
ok(await ap('#v-rob')=='true'&&await ap('#v-tuy')=='false','al abrir se ve el robot');ok(/Escribe tu directa/.test(await T('#mini-t')),'aviso sin código');ok(await T('#dif')=='','sin texto arriba');
await p.click('#v-tuy');ok(/Escribe tu directa/.test(await T('#dif')),'tu brazo sin código');await p.click('#v-rob');ok(await T('#dif')=='','vuelve al robot');
await p.reload();await p.waitForTimeout(300);
if(PARTE.includes('1')){
// escribir la directa línea a línea, como un alumno: nunca falla la página y el mensaje siempre se entiende
for(const id of['examen','extra-4','scara']){await p.click('#r-'+id);const ls=(await es(id)).split('\n'),vis=[];for(let i=1;i<=ls.length;i++){await p.evaluate(t=>{const c=document.getElementById('cod');c.value=t;c.dispatchEvent(new Event('input'))},ls.slice(0,i).join('\n'));await p.waitForTimeout(270);const t=await T('#mini-t');if(!vis.includes(t))vis.push(t);await pra(id+' línea '+i)}
 console.log(id+':\n   '+vis.join('\n   '));ok(/^En color, tu brazo\. La silueta gris es el robot\. $/.test(vis.at(-1)),id+' al acabar');ok(/coincide/.test(await sol()),id+' al acabar, en soluciones')}
}
await p.evaluate(()=>{});if(PARTE.includes('2')){for(const id of['examen','scara']){await p.click('#r-'+id);await pon(await es(id))}
// con código entero manda tu brazo; con las soluciones, el robot; y se puede elegir
await p.click('#r-scara');ok(await ap('#v-tuy')=='true'&&await ap('#b-ejes')=='true','con la directa escrita se ve tu brazo');
await p.click('#m-sol');ok(await ap('#v-rob')=='true','en soluciones se ve el robot');await p.click('#b-ejes');ok(/de la solución/.test(await T('#av')),'ejes de la solución: '+await T('#av'));await p.click('#b-ejes');await p.click('#m-pra');
await p.click('#v-rob');await p.click('#b-ejes');ok(/de tu directa/.test(await T('#av')),'ejes de tu directa sobre el robot');await p.click('#b-ejes');ok(await T('#av')=='','quitar ejes');
await p.click('#r-examen');ok(await ap('#v-rob')=='true','la elección se queda al cambiar de robot');await p.click('#b-gra');ok(await ap('#v-tuy')=='true','ver en grande');await p.click('#r-scara');
// un error de escritura no borra el dibujo
const s=await es('scara');await pon(s.replace('rotaX(180)','rotaX(180'));ok(/error en la línea 7.*último brazo que funcionó/.test(await T('#mini-t')),'error al escribir: '+await T('#mini-t'));await pra('error al escribir');await pon(s);ok(await T('#mini-t')=='En color, tu brazo. La silueta gris es el robot. ','se arregla');ok(await sol()=='Tu brazo coincide con el robot.','se arregla, en soluciones');
await pon(s.replace('T = cell(1,6);','while true\nend\nT = cell(1,6);'));await p.waitForTimeout(1500);ok(/error en la línea/.test(await T('#mini-t')),'bucle sin fin: '+await T('#mini-t'));
await p.reload();await p.waitForTimeout(1500);ok(/todavía no se puede ejecutar/.test(await T('#mini-t'))&&await ap('#v-rob')=='true','abrir con código roto: '+await T('#mini-t'));
// formas raras de T y de las salidas
const casos=[['T = cell(1,6);\nT{1} = A01;','T = A01;\nT0 = cell(1,6); T0{1} = A01;',/error en la línea|celda/],['T{2} = T{1} * A12;','T{2} = T{1} + A12;',/T\{2\} no es una matriz de giros/],['T{2} = T{1} * A12;','T{2} = T{1}(1:3,1:3);',/T\{2\} tiene que ser|error en la línea/],['T{3} = T{2} * A23;','T{3} = T{2} * A23 * [1 0 0 0;0 1 0 0;0 0 1 1/0;0 0 0 1];',/T\{3\}|línea/],['posicionTCP = T{4}(1:3,4);',"posicionTCP = T{4}(1:3,4)';",/posicionTCP tiene que ser una columna de 3x1, y la tuya es de 1x3/],['posicionTCP = T{4}(1:3,4);','posicionTCP = T{1}(1:3,4);',/posicionTCP está a/],['orientacionEulerTCP = rot2euler(T{4}(1:3,1:3));','orientacionEulerTCP = rot2euler(T{1}(1:3,1:3));',/orientacionEulerTCP no es la de la última T/],['T{5} = T{4};  T{6} = T{4};','T{5} = T{4}*tras(0,0,50);  T{6} = T{5};',/coincide|sobra/],['posicionTCP = T{4}(1:3,4);','posicionTCP = [0;0;0];',/Falta sacar posicionTCP/]];
for(const[a,c,re]of casos){if(!s.includes(a)){mal.push('no está: '+a);continue}await pon(s.replace(a,c));const x=await pra(c),t=await sol();ok(re.test(t),c.split('\n')[0]+' -> '+t);console.log('·',c.split('\n')[0],'\n     practicar:',x,'\n     soluciones:',t)}
// vaciar y deshacer
await pon(s);await p.click('#b-vac');ok(/Escribe tu directa/.test(await T('#mini-t')),'vaciar');await p.click('#b-vac');ok(/En color/.test(await T('#mini-t')),'deshacer');
// evaluar y probar enseñan el resultado; los botones del dibujo pequeño mueven el robot
await p.setViewportSize({width:1366,height:640});await p.evaluate(()=>document.getElementById('sec-k').scrollIntoView());await p.waitForTimeout(700);await p.click('#b-eva');await p.waitForTimeout(800);ok(await p.evaluate(()=>{const r=document.getElementById('sal').getBoundingClientRect();return r.bottom<=innerHeight+2&&r.top>=-2}),'el resultado se ve al evaluar');ok(((await T('#sal')).match(/50\/50/g)||[]).length==3,'nota');
await p.click('#b-otp');ok(await p.evaluate(()=>sim.q().some(v=>v)),'otra posición');ok(/coincide/.test(await sol()),'bien en otra posición');await p.click('#b-hom');ok(await p.evaluate(()=>sim.q().every(v=>!v)),'home');
// girar la vista desde el dibujo pequeño
await p.locator('#mini').scrollIntoViewIfNeeded();await p.waitForTimeout(150);
const c1=await p.evaluate(()=>document.querySelector('#mini canvas').toDataURL().length),bx=await(await p.$('#mini')).boundingBox();await p.mouse.move(bx.x+100,bx.y+100);await p.mouse.down();await p.mouse.move(bx.x+220,bx.y+130,{steps:4});await p.mouse.up();const c2=await p.evaluate(()=>document.querySelector('#mini canvas').toDataURL().length);ok(c1!=c2,'girar en el pequeño');await p.click('#b-vista');
// inversa y jacobiana: el dibujo pequeño sigue ahí y no cambia
for(const f of['i','j']){await p.click('#f-'+f);await pon(await es('scara',f));ok(/En color/.test(await T('#mini-t')),'pestaña '+f+': '+await T('#mini-t'));ok(/coincide/.test(await sol()),'pestaña '+f+' en soluciones')}await p.click('#b-eva');ok(((await T('#sal')).match(/50\/50/g)||[]).length==6,'las tres');
await p.click('#f-d');
// medidas del examen: tu código lleva las suyas, así que al cambiarlas deja de coincidir
await p.click('#r-examen');await p.fill('#m-L1','300');await pra('cambiar L1');ok(/Falla el sistema/.test(await sol()),'cambiar L1');await p.fill('#m-L1','400');ok(/coincide/.test(await sol()),'volver a 400');
}
if(PARTE.includes('3')){
// anchos
for(const w of[320,360,390,768,1024,1366,1920]){await p.setViewportSize({width:w,height:800});for(const id of['examen','extra-2','cartesiano']){await p.click('#r-'+id);await pon((await es(id)).replace(/rotaX\((-?\d+)\)/,(_,v)=>`rotaX(${+v+90})`));const x=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);ok(x<=0,'ancho '+w+' '+id+' '+x)}}
}
console.log(mal.length?'MAL\n'+mal.join('\n'):'tu brazo: todo bien ('+n+' comprobaciones)');
});

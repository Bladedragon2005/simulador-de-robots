const {chromium}=require('../node_modules/playwright-core'),fs=require('fs');(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const three=fs.readFileSync(__dirname+'/../node_modules/three/build/three.min.js','utf8');
const abre=async(w,h,s=1)=>{const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:s})).newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
await require('./lib_simple.js')(p);await p.route('**/*',r=>{const u=r.request().url();return u.includes('three.min')?r.fulfill({contentType:'text/javascript',body:three}):u.startsWith('file')?r.continue():r.abort()});await p.goto('file://'+(process.env.SIM||require('path').resolve(__dirname,'../simulador-pc-movil/index.html')));await p.waitForTimeout(300);return p};
const p=await abre(1280,900);
const mal=[],ids=await p.evaluate(()=>sim.ROB.map(r=>r.id)),vis=q=>q.evaluate(()=>document.querySelector('main').innerText);
// 1. en Practicar no se dice cuantas articulaciones hay ni se ve la solucion
for(const id of ids){await p.click('#r-'+id);await p.click('#m-pra');for(const f of ['d','i','j']){await p.click('#f-'+f);const t=await vis(p);if(/prismática[^ s]|tiene \d articul|Tabla DH|Código correcto/i.test(t.replace(/que la prismática avance|Rellenar con una tabla DH/g,'')))mal.push(id+f+' pista: '+(t.match(/.{30}(prismática[^ s]|tiene \d articul|Tabla DH|Código correcto).{20}/i)||[])[0]);if(/NaN|undefined|null|\[object/.test(t))mal.push(id+f+' texto raro')}}
// 2. extremos de los deslizadores y del dibujo
// 3. medidas del examen raras
await p.click('#r-examen');for(const v of ['0','2000','-5','','400']){await p.fill('#m-L1',v);await p.fill('#m-L4',v==''?'100':v);if(/NaN|undefined/.test(await vis(p)))mal.push('medida '+v)}
await p.fill('#m-L1','400');await p.fill('#m-L4','100');
// 4. codigos de alumno
const pr=async(n,id,f,c,re)=>{await p.click('#r-'+id);await p.click('#f-'+f);await p.fill('#cod',c);await p.click('#b-pru');const a=await p.textContent('#sal');await p.click('#b-eva');const b=await p.textContent('#sal');if(!re.test(a+b))mal.push(n+': '+a+' || '+b);else console.log('ok',n,'|',b.slice(-150));await p.click('#b-vac')};
const S=(id,k)=>p.evaluate(([id,k])=>sim.sol(sim.ROB.find(r=>r.id==id),k),[id,k]);
const d=await S('extra-3','d'),j=await S('extra-3','j'),i4=await S('extra-4','i');
await pr('seis filas con sobrantes','extra-3','d',d.replace('T = cell(1,5);','q6 = articulaciones(6);\nT = cell(1,6);').replace('\nposicionTCP','\nT{6} = T{5};\nposicionTCP'),/50\/50.*50\/50.*50\/50/);
// 5. estado guardado de versiones antiguas
const c=await b.newContext({viewport:{width:390,height:800}}),o=await c.newPage();require('./lib_grupos.js')(o);o.on('pageerror',e=>mal.push('ERR viejo '+e.message));await o.route('**/*',r=>{const u=r.request().url();return u.includes('three.min')?r.fulfill({contentType:'text/javascript',body:three}):u.startsWith('file')?r.continue():r.abort()});
const U='file://'+(process.env.SIM||require('path').resolve(__dirname,'../simulador-pc-movil/index.html'));await o.goto(U);const vieja=await o.evaluate(()=>sim.plan(sim.ROB.find(r=>r.id=='scara'),'j',4));
await o.evaluate(([v,d])=>localStorage.setItem('simulador-robots-1',JSON.stringify({cod:{'scara/j':v,'extra-1/d':d},rob:'extra-1',modo:'pra',fic:'d',L:[400,50,300,100],q:[1,2,3,4]})),[vieja,await S('extra-1','d')]);await o.reload();await o.waitForTimeout(300);await o.evaluate(()=>{for(const g of['xt','or','in'])document.querySelector(`#gr-${g}[aria-expanded=false]`)?.click()});
if(await o.evaluate(()=>sim.est().n)!='Cangrejo')mal.push('no recuerda robot');await o.click('#b-eva');if(((await o.textContent('#nota')).match(/50\/50/g)||[]).length<3)mal.push('codigo viejo');await o.click('#r-scara');await o.click('#b-eva');if(!/Todavía no/.test(await o.textContent('#sal')))mal.push('plantilla vieja');
// 6. anchos
for(const w of [320,360,390,768,1024,1280]){await o.setViewportSize({width:w,height:800});for(const id of ids){await o.click('#r-'+id);for(const m of ['pra','sol']){await o.click('#m-'+m);const x=await o.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(x>0)mal.push('ancho '+w+id+m+x)}}}
// 7. clics al azar
const B=['b-gen','b-mov','b-home','b-azar','b-ejes','b-tapar','b-eva','b-pru','b-vac','m-pra','m-sol','f-d','f-i','f-j','b-vista','b-frente',...ids.map(x=>'r-'+x),'b-j0','b-j5','u-q6','d-q1'];
await p.evaluate(B=>{for(let k=0;k<1500;k++){const e=document.getElementById(B[Math.floor(Math.random()*B.length)]);e&&e.id!='b-eva'?e.click():k%10==0&&e.click()}},B);await p.waitForTimeout(900);if(/NaN|undefined/.test(await vis(p)))mal.push('azar');
console.log(mal.length?'MAL\n'+mal.join('\n'):'repaso: todo bien');
const m=await abre(390,800,1);await m.click('#r-extra-4');await m.click('#m-sol');await m.click('#b-azar');await m.click('#b-ejes');await m.click('#b-j1');await m.screenshot({path:'m1.jpg',type:'jpeg'});
await b.close()})()

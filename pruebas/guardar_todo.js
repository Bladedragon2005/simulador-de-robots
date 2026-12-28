// un solo «Guardar» y un solo «Cargar»: el archivo lleva código, tablas DH, notas, favoritos y test, y en otro navegador sale todo igual
const fs=require('fs');require('./lib.js')(async({abre,b,three,URL_})=>{const mal=[];let n=0;const ok=(x,t)=>{n++;x||mal.push(t)},p=await abre(1366,900,1,mal),T=(q,s)=>q.textContent(s);
const est=q=>q.evaluate(()=>{const g=JSON.parse(localStorage.getItem('simulador-robots-1')),sin=o=>Object.fromEntries(Object.entries(o||{}).filter(([,v])=>v&&Object.keys(v).length).map(([k,v])=>[k,{...v,x:undefined}]));return{cod:Object.fromEntries(Object.entries(g.cod).map(([k,v])=>[k,v.trim()]).filter(([,v])=>v)),dht:g.dht,pro:sin(g.pro),tst:g.tst,L:g.L}});
const orden=o=>JSON.stringify(o,(k,v)=>v&&typeof v=='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort()):v);
const baja=async q=>{const[d]=await Promise.all([q.waitForEvent('download'),q.click('#b-gar')]);ok(d.suggestedFilename()=='progreso_robots.txt','nombre');return fs.readFileSync(await d.path(),'utf8')},sube=async(q,t,name='progreso_robots.txt')=>{await q.setInputFiles('#i-car',{name,mimeType:'text/plain',buffer:Buffer.from(t)});await q.waitForTimeout(250);return T(q,'#gmsg')};
/* los botones: uno de cada, y solo en los ajustes */
ok(await p.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>/^(guardar|cargar)/i.test(e.textContent.trim())).map(e=>e.id).join())=='b-gar,b-car','un botón de cada');ok(await p.evaluate(()=>document.querySelectorAll('input[type=file]').length)==1,'una sola entrada de archivos');
ok(await p.isHidden('#aj'),'cerrada');await p.click('#b-gar');ok(/no hay nada/.test(await T(p,'#gmsg')),'vacío '+await T(p,'#gmsg'));
await p.keyboard.press('Escape');ok(await p.isHidden('#aj')&&await p.getAttribute('#b-aj','aria-expanded')=='false','Escape cierra');await p.click('#b-aj');await p.mouse.click(5,400);ok(await p.isHidden('#aj'),'pulsar fuera cierra');
/* un poco de todo */
await p.click('#r-scara');for(const f of['d','i','j']){await p.click('#f-'+f);await p.fill('#cod',await p.evaluate(f=>sim.sol(sim.est(),f),f))}await p.click('#b-eva');
await p.click('#r-extra-1');await p.click('#f-d');await p.click('#dhp summary');await p.fill('#dh-0-0','q1');await p.fill('#dh-0-1','l1');await p.evaluate(()=>{location.hash='inv-1234'});await p.waitForTimeout(200);await p.click('#b-fav');
await p.click('#r-examen');await p.fill('#m-L1','450');await p.click('#pt-2');await p.fill('#rcod',await p.evaluate(()=>sim.refs(sim.rap().EJ)[0].c));await p.click('#rb-eva');
await p.click('#pt-t');await p.click('#ap-t button:nth-child(3)');for(const i of[0,1,2])await p.locator('#ap-c .preg').nth(i).locator('[data-o]').nth(i).click();await p.waitForTimeout(200);
const A=await est(p),f=await baja(p);ok(A.cod['scara/d']&&A.cod['rap-l/r']&&Object.keys(A.tst||{}).length==3&&A.dht['extra-1']&&A.pro.scara?.h?.d&&A.pro['rap-l']&&A.L[0]==450,'estado de partida '+JSON.stringify([Object.keys(A.cod),A.tst,Object.keys(A.dht),A.pro,A.L]).slice(0,600));
/* en otro navegador, con la página en Test */
const q=await abre(390,844,1,mal);await q.click('#pt-t');const m=await sube(q,f);ok(/Cargado: tu progreso/.test(m),'mensaje '+m);const B=await est(q);for(const k in A)ok(orden(A[k])==orden(B[k]),`${k} igual\n${orden(A[k]).slice(0,300)}\n${orden(B[k]).slice(0,300)}`);
ok(/Ya tenías todo/.test(await sube(q,f)),'dos veces no cambia nada '+await T(q,'#gmsg'));ok(orden(await est(q))==orden(B),'dos veces, igual');await q.reload();await q.waitForTimeout(300);ok(orden(await est(q))==orden(B),'se queda');
/* borrar y volver a cargar lo recupera */
await q.click('#b-todo');await q.click('#b-todo');ok(!(await est(q)).tst&&!(await est(q)).pro.scara?.h,'borrado');await sube(q,f);const C=await est(q);ok(orden(C.tst)==orden(A.tst)&&orden(C.pro)==orden(A.pro),'recuperado\n'+orden(A.pro)+'\n'+orden(C.pro));
/* lo que ya había no se pierde */
const r=await abre(1366,900,1,mal);await r.click('#r-scara');await r.click('#f-d');await r.fill('#cod','T{1} = eye(4); % mio');await sube(r,f);await r.click('#r-scara');await r.click('#f-d');ok((await r.inputValue('#cod')).trim()==A.cod['scara/d']&&await r.isVisible('#otra'),'lo mío queda en la otra versión');
/* un archivo roto o con trampa no rompe nada ni mete etiquetas */
const t=await abre(1366,900,1,mal),X='<img src=x onerror=window.mal=1>';ok(/No reconozco/.test(await sube(t,'%PROGRESO {roto}')),'roto');await sube(t,'%PROGRESO '+JSON.stringify({pro:{scara:{m:{d:X},h:{d:5,[X]:3},t:X,p:X},[X]:{h:{d:1}},__proto__x:{p:2}},dht:{scara:{f:Array(7).fill([X,'"','',X]),m:X,l:X},[X]:{f:Array(7).fill(['','','','']),m:'X',l:''}},tst:{[X]:1,zz:9}}));
await t.click('#r-scara');await t.click('#f-d');await t.waitForTimeout(200);ok(await t.evaluate(()=>!window.mal&&!document.querySelector('img[src=x]')),'sin etiquetas');await t.reload();await t.waitForTimeout(300);ok(await t.evaluate(()=>!window.mal&&!document.querySelector('img[src=x]')),'sin etiquetas al volver');
/* sin sitio para guardar, se avisa fuera de los ajustes */
const s=await b.newPage();await s.addInitScript(()=>{Storage.prototype.setItem=()=>{throw new Error('no')}});await s.route('**/three.min*',r=>r.fulfill({contentType:'text/javascript',body:three}));await s.goto(URL_);await s.waitForTimeout(300);ok(await s.isVisible('#sinsit'),'aviso de que no se guarda');ok(await p.isHidden('#sinsit'),'y si se guarda, no sale');
/* un archivo de antes de la 1.20 */
const v=await abre(1366,900,1,mal);ok(/^Cargado: (?!tu progreso)/.test(await sube(v,f.replace(/^%PROGRESO.*\n\n/m,'')))&&orden((await est(v)).cod)==orden(A.cod),'archivo antiguo '+await T(v,'#gmsg'));
fs.mkdirSync(__dirname+'/salidas',{recursive:true});fs.writeFileSync(__dirname+'/salidas/progreso.txt',f);
console.log(mal.length?'MAL\n'+mal.join('\n'):`guardar todo: ${n} comprobaciones, todo bien`)});

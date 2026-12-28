const {chromium}=require('../node_modules/playwright-core'),fs=require('fs');(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const three=fs.readFileSync(__dirname+'/../node_modules/three/build/three.min.js','utf8');
const abre=async(w,h,s=1)=>{const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:s})).newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
await require('./lib_simple.js')(p);await p.route('**/*',r=>{const u=r.request().url();return u.includes('three.min')?r.fulfill({contentType:'text/javascript',body:three}):u.startsWith('file')?r.continue():r.abort()});await p.goto('file://'+(process.env.SIM||require('path').resolve(__dirname,'../simulador-pc-movil/index.html')));await p.waitForTimeout(300);return p};
const mal=[],U='file://'+(process.env.SIM||require('path').resolve(__dirname,'../simulador-pc-movil/index.html')),di=(o,t)=>{if(!o)mal.push(t)};
// imitación de la cuenta: un almacén común para varios dispositivos
const DB=new Map();let caido=false,escr=0;
const disp=async(o={})=>{const c=o.ctx||await b.newContext({viewport:{width:390,height:800},acceptDownloads:true}),p=await c.newPage();p.on('pageerror',e=>mal.push('ERR '+e.message));
 await require('./lib_simple.js')(p);await p.route('**/*',r=>{const u=r.request().url();return u.includes('three.min')?r.fulfill({contentType:'text/javascript',body:three}):u.startsWith('file')||u.startsWith('blob')?r.continue():r.abort()});
 if(!o.local){await p.exposeFunction('_get',()=>{if(caido)return null;return[...DB]});await p.exposeFunction('_set',(k,v)=>{if(caido)return false;escr++;DB.set(k,v);return true});await p.exposeFunction('_save',(n,t)=>{p.bajado=[n,t];return o.baja||''});
 await p.addInitScript(o=>{const E=c=>Object.assign(new Error(c),{code:c});window.claude={use:async n=>{await new Promise(r=>setTimeout(r,o.lento||50));
  if(n=='user')return{id:async()=>o.anon?null:'u_1'};if(n=='downloads')return o.sinBaja?null:{save:async({filename,data})=>{const e=await _save(filename,data);if(e)throw E(e);return{status:'saved'}}};
  if(n=='db')return{collection:p=>{if(p.split('/').length%2==0)throw new TypeError(p);return{get:async()=>{const d=await _get();if(!d)throw E('unavailable');return{docs:d.map(([id,v])=>({id,exists:true,data:()=>Object.freeze(v)})),metadata:{fromCache:false}}},doc:id=>{if(!/^[\w.~:@+-]+$/.test(id))throw new TypeError(id);return{set:async v=>{if(!await _set(id,v))throw E('unavailable')}}}}}}}}},o)}
 await p.goto(U);await p.waitForTimeout(o.espera??400);p.c=c;return p};
const S=(p,id,k)=>p.evaluate(([id,k])=>sim.sol(sim.ROB.find(r=>r.id==id),k),[id,k]),ir=async(p,id,f)=>{await p.click('#r-'+id);await p.click('#f-'+f)},don=p=>p.textContent('#donde'),val=p=>p.inputValue('#cod');
// A. móvil escribe, ordenador lo ve
const a=await disp();di(/Todo guardado/.test(await don(a)),'A0 '+await don(a));di(DB.size==0,'escribe sin que toques nada '+[...DB.keys()]);
await ir(a,'scara','d');const sd=await S(a,'scara','d');await a.fill('#cod',sd);di(/Guardando/.test(await don(a)),'A1 '+await don(a));await a.waitForTimeout(1600);di(DB.get('scara_d')?.c==sd,'no sube');di(/Todo guardado/.test(await don(a)),'A2');
for(let i=0;i<15;i++)await a.type('#cod','x');escr=0;await a.waitForTimeout(1700);di(escr==1,'escrituras por ráfaga '+escr);await a.fill('#cod',sd);await a.waitForTimeout(1500);
const o=await disp();await ir(o,'scara','d');di(await val(o)==sd,'B no lo ve');await o.click('#b-eva');di((await o.textContent('#sal')).match(/50\/50/g)?.length==3,'B eval');
// B. el ordenador lo cambia y el móvil vuelve a primer plano
await o.fill('#cod',sd+'\n% ordenador');await o.waitForTimeout(1500);await a.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await a.waitForTimeout(300);di((await val(a)).endsWith('% ordenador'),'A no se pone al día');di(await a.isHidden('#otra'),'aviso de más');
// C. dos cambios a la vez, sin conexión
caido=true;await a.fill('#cod',sd+'\n% movil');await a.waitForTimeout(1500);di(/no se puede guardar en tu cuenta/.test(await don(a)),'C1 '+await don(a));caido=false;
await o.fill('#cod',sd+'\n% ordenador 2');await o.waitForTimeout(1500);await a.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await a.waitForTimeout(400);
di((await val(a)).endsWith('% ordenador 2'),'C2 '+(await val(a)).slice(-20));di(await a.isVisible('#otra'),'C3 sin aviso');await a.click('#b-otra');di((await val(a)).endsWith('% movil'),'C4');await a.waitForTimeout(1500);di(DB.get('scara_d').c.endsWith('% movil'),'C5');await a.click('#b-quita');di(await a.isHidden('#otra'),'C6');
// D. empezar de cero llega al otro; deshacer también
await a.click('#b-vac');await a.waitForTimeout(1500);await o.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await o.waitForTimeout(300);di(/zeros|eye\(4\)/.test(await val(o))&&!(await val(o)).includes('d1'),'D1');await a.click('#b-vac');await a.waitForTimeout(1500);di(DB.get('scara_d').c.endsWith('% movil'),'D2');
// E. código guardado antes de esta versión: sube sin perderse
DB.clear();const c=await b.newContext(),v=await disp({ctx:c,local:true});const ej=await S(v,'examen','j');await v.evaluate(j=>localStorage.setItem('simulador-robots-1',JSON.stringify({cod:{'examen/j':j},rob:'examen',modo:'pra',fic:'j',L:[500,50,300,100]})),ej);await v.close();
const w=await disp({ctx:c});await w.waitForTimeout(300);di(await val(w)==ej,'E1');di(DB.get('examen_j')?.c==ej,'E2');di(DB.get('examen_L')?.c=='500 50 300 100','E3');di(DB.size==2,'E4 '+[...DB.keys()]);
const w2=await disp();di((await w2.textContent('#tit')).includes('L1 500'),'E5');di(await w2.inputValue('#m-L1')=='500','E6');
// F. archivo: guardar y cargar en otro sitio, con la página en Claude
await ir(w,'extra-4','i');await w.fill('#cod',await S(w,'extra-4','i'));await w.click('#b-gar');await w.waitForTimeout(150);di(w.bajado?.[0]=='mi_codigo_robots.txt','F1');di(/Guardado como/.test(await w.textContent('#gmsg')),'F2');
fs.writeFileSync('copia.txt',w.bajado[1].replace(/\n/g,'\r\n'));const z=await disp({local:true});di(/en este navegador/.test(await don(z)),'F3 '+await don(z));
await z.setInputFiles('#i-car','copia.txt');await z.waitForTimeout(200);console.log(await z.textContent('#gmsg'));await ir(z,'extra-4','i');di(await val(z)==await S(z,'extra-4','i'),'F4');await ir(z,'examen','j');di(await val(z)==ej,'F5');di(await z.inputValue('#m-L1')=='500','F6');
// G. en el archivo independiente
await z.fill('#cod',ej+'\n% otra');await z.setInputFiles('#i-car','copia.txt');await z.waitForTimeout(200);di(await val(z)==ej,'G1');di(await z.isVisible('#otra'),'G2');await z.click('#b-otra');di((await val(z)).endsWith('% otra'),'G3');
const[dl]=await Promise.all([z.waitForEvent('download'),z.click('#b-gar')]);di(dl.suggestedFilename()=='mi_codigo_robots.txt','G4');const txt=fs.readFileSync(await dl.path(),'utf8');di(txt.includes('% otra')&&txt.includes('(extra-4/i)'),'G5');
fs.writeFileSync('jacobiana.m',ej+'\n% de matlab');await z.setInputFiles('#i-car','jacobiana.m');await z.waitForTimeout(200);di((await val(z)).endsWith('% de matlab'),'G6');fs.writeFileSync('basura.txt','hola <b>x</b>');await z.setInputFiles('#i-car','basura.txt');await z.waitForTimeout(200);di(/No reconozco/.test(await z.textContent('#gmsg')),'G7');
await z.reload();await z.waitForTimeout(300);di((await val(z)).endsWith('% de matlab'),'G8');
// H. la app no deja bajar archivos: copiar y pegar
const h=await disp({baja:'host_unavailable'});await ir(h,'examen','j');await h.click('#b-gar');await h.waitForTimeout(150);di(await h.isVisible('#b-copt'),'H1');console.log(await h.textContent('#gmsg'));
await h.fill('#cod','');await h.evaluate(t=>{const d=new DataTransfer();d.setData('text',t);document.getElementById('cod').dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}))},w.bajado[1]);di(await val(h)==ej,'H2');
// I. sin sesión y tecleando antes de que conteste la cuenta
const n=await disp({anon:true});di(/en este navegador/.test(await don(n)),'I1');DB.set('scara_d',{c:sd+'\n% buena',t:Date.now()-1000});const e=await disp({lento:900,espera:50});await ir(e,'scara','d');await e.type('#cod','%');await e.waitForTimeout(2600);di(await e.isVisible('#otra'),'I2');await e.click('#b-otra');di((await val(e)).endsWith('% buena'),'I3');
for(const x of[320,390]){await e.setViewportSize({width:x,height:800});di(await e.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'ancho '+x)}
await(await e.$('.dos')).screenshot({path:'gu.png'});await e.setViewportSize({width:1280,height:900});await(await e.$('.dos')).screenshot({path:'gu2.png'});
console.log(mal.length?'MAL\n'+mal.join('\n'):'guardado: todo bien');
await b.close()})()

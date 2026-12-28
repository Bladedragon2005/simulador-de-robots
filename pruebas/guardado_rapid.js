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

await a.click('#pt-2');await a.click('#e-rap-c');const rs=await a.evaluate(()=>sim.refs(sim.EJS[4])[0].c);await a.fill('#rcod',rs);await a.click('#rb-eva');await a.waitForTimeout(2500);console.log('sube',DB.get('rap-c_r')?.c==rs,/Todo guardado/.test(await a.textContent('#rdonde')));
const z=await disp();await z.click('#pt-2');await z.click('#e-rap-c');console.log('baja',await z.inputValue('#rcod')==rs,'progreso',/1 de 8/.test(await z.textContent('#rpr-r')),/✓/.test(await z.textContent('#e-rap-c')));process.exit()})()
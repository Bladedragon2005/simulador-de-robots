const {chromium}=require('../node_modules/playwright-core'),fs=require('fs');(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const three=fs.readFileSync(__dirname+'/../node_modules/three/build/three.min.js','utf8');
const abre=async(w,h,s=1)=>{const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:s})).newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
await require('./lib_simple.js')(p);await p.route('**/*',r=>{const u=r.request().url();return u.includes('three.min')?r.fulfill({contentType:'text/javascript',body:three}):u.startsWith('file')?r.continue():r.abort()});await p.goto('file://'+(process.env.SIM||require('path').resolve(__dirname,'../simulador-pc-movil/index.html')));await p.waitForTimeout(300);return p};
const p=await abre(1280,900);
console.log(await p.evaluate(()=>sim.ROB.map(R=>{sim.elige(R);const e=sim.evaluar(sim.motSol(),['d','i','j']),J=sim.jaco(R,R.lim.map(()=>0)),r=x=>x.map(v=>Math.round(v)||0).join(',');return R.n+' '+JSON.stringify([e.d,e.i,e.j,Object.values(e.e).map(x=>x.message),e.av])+'\n  TCP '+r(J.pe)+' mu '+r(J.mu)+' eul '+r(sim.euler(J.T.at(-1)))+' J '+J.cols.map(r).join(' | ')}).join('\n')));
for(const id of ['examen','aleatorio-1','aleatorio-2','aleatorio-3','aleatorio-4','cartesiano','antropomorfico','scara']){await p.click('#r-'+id);await(await p.$('.fig')).screenshot({path:'f-'+id+'.png'})}

console.log(await p.evaluate(()=>sim.ROB.map(R=>{sim.elige(R);let m=[50,50,50,50,50,50],e=0;for(let k=0;k<60;k++){const r=sim.evaluar(sim.motSol(),['d','i','j']);[...r.d,...r.i,r.j].forEach((v,i)=>m[i]=Math.min(m[i],v));e+=Object.keys(r.e).length}return R.n+' min de 60 rondas '+m+' errores '+e}).join('\n')));
await b.close()})()

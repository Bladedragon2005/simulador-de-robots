const {chromium}=require('../node_modules/playwright-core'),fs=require('fs');(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const three=fs.readFileSync(__dirname+'/../node_modules/three/build/three.min.js','utf8');
const abre=async(w,h,s=1)=>{const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:s})).newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
await require('./lib_simple.js')(p);await p.route('**/*',r=>{const u=r.request().url();return u.includes('three.min')?r.fulfill({contentType:'text/javascript',body:three}):u.startsWith('file')?r.continue():r.abort()});await p.goto('file://'+(process.env.SIM||require('path').resolve(__dirname,'../simulador-pc-movil/index.html')));await p.waitForTimeout(300);return p};
const p=await abre(1280,900);

const ev=async(n,c)=>{await p.fill('#cod',c);await p.click('#b-eva');const t=await p.textContent('#sal');console.log('\n#',n,'|',(t.match(/\d+\/50/g)||[]).join(' '),'|',t.slice(t.search(/T no es|Tus ejes|La directa está bien|error/)))};
for(const R of await p.evaluate(()=>sim.ROB.map(r=>r.id))){await p.click('#r-'+R);await ev(R,await p.evaluate(()=>sim.sol(sim.est(),'d')))}
await p.click('#r-examen');const s=await p.evaluate(()=>sim.sol(sim.est(),'d')),cam=(a)=>s.replace(/A01 = [\s\S]*?A34 = [^\n]*/,a);
await ev('codo en la prismatica',cam(`A01 = rotaZ(q1)*tras(0,L1,0);
A12 = rotaZ(q2)*tras(L3,L2,0);
A23 = tras(0,0,q3);
A34 = rotaZ(q4)*tras(L4,0,0);`));
await ev('rotaX(q4)',cam(`A01 = rotaZ(q1)*tras(0,L1,0);
A12 = rotaZ(q2)*tras(L3,L2,0)*rotaX(90);
A23 = tras(0,q3,0);
A34 = rotaX(-90)*rotaZ(q4)*tras(L4,0,0);`));
await ev('T1 fuera',cam(`A01 = rotaZ(q1);
A12 = tras(0,L1,0)*rotaZ(q2)*tras(L3,L2,0);
A23 = tras(0,0,q3);
A34 = rotaZ(q4)*tras(L4,0,0);`));await p.screenshot({path:'l.jpg',type:'jpeg',fullPage:true});
await b.close()})()

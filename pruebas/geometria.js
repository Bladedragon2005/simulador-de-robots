const {chromium}=require('../node_modules/playwright-core'),fs=require('fs');(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const three=fs.readFileSync(__dirname+'/../node_modules/three/build/three.min.js','utf8');
const abre=async(w,h,s=1)=>{const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:s})).newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
await require('./lib_simple.js')(p);await p.route('**/*',r=>{const u=r.request().url();return u.includes('three.min')?r.fulfill({contentType:'text/javascript',body:three}):u.startsWith('file')?r.continue():r.abort()});await p.goto('file://'+(process.env.SIM||require('path').resolve(__dirname,'../simulador-pc-movil/index.html')));await p.waitForTimeout(300);return p};
const p=await abre(1280,900);

console.log(await p.evaluate(()=>sim.ROB.map(R=>{let m=0;for(let k=0;k<200;k++){const q=R.lim.map(l=>(Math.random()*2-1)*Math.min(l,180)),J=sim.jaco(R,q),T=J.T.at(-1);
 q.forEach((_,i)=>{const h=1e-3,a=[...q],b=[...q];a[i]-=h;b[i]+=h;const A=sim.ref(R,a).at(-1),B=sim.ref(R,b).at(-1),d=2*h*(R.t[i]=='P'?1:Math.PI/180),D=[0,1,2].map(r=>[0,1,2,3].map(c=>(B[r][c]-A[r][c])/d)),W=(r,c)=>[0,1,2].reduce((s,x)=>s+D[r][x]*T[c][x],0);[D[0][3],D[1][3],D[2][3],W(2,1),W(0,2),W(1,0)].forEach((v,r)=>m=Math.max(m,Math.abs(v-J.cols[i][r])))})}return R.n+' dif. jacobiana/derivada '+m.toExponential(1)}).join('\n')));
const ids=await p.evaluate(()=>sim.ROB.map(r=>r.id));
for(const id of ['extra-3','extra-4']){await p.click('#r-'+id);await(await p.$('.fig')).screenshot({path:'f-'+id+'.png'});await p.click('#b-azar');await(await p.$('.fig')).screenshot({path:'g-'+id+'.png'})}
await p.click('#m-sol');await p.click('#r-extra-3');await p.click('#b-home');await p.click('#b-ejes');await p.screenshot({path:'l.jpg',type:'jpeg',fullPage:true});
// movil estrecho: todos los robots, ficheros y botones
const m=await abre(360,740,1);let mal=[];await m.click('#m-sol');
for(const id of ids){await m.click('#r-'+id);for(const f of ['d','i','j']){await m.click('#f-'+f);await m.fill('#cod',await m.evaluate(k=>sim.sol(sim.est(),k),f));await m.click('#b-azar');await m.click('#b-pru');const t=await m.textContent('#sal');if(!/bien/.test(t)||/mal|No llega|error/i.test(t))mal.push(id+f+t);if(await m.evaluate(()=>document.documentElement.scrollWidth>innerWidth))mal.push('ancho '+id+f)}
 await m.click('#b-eva');const t=await m.textContent('#sal');if((t.match(/50\/50/g)||[]).length!=6)mal.push(id+t);
 for(let k=0;k<1;k++){await m.click('#b-gen');await m.click('#b-mov');await m.waitForTimeout(800);const s=await m.textContent('#msg');if(!/ha llegado/.test(s))mal.push(id+' '+s+JSON.stringify(await m.evaluate(()=>[0,1,2,3,4,5].map(i=>document.getElementById('g-'+i).value))))}
 await m.click('#b-home');await m.click('#b-pru');const h=await m.textContent('#sal');if(/mal|No llega|error/.test(h))mal.push('home '+id+h);await m.click('#b-ejes');await m.click('#b-j0')}
console.log('movil',mal.length?mal.join('\n'):'todo bien');
await b.close()})()

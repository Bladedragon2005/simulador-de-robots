const {chromium}=require('../node_modules/playwright-core'),fs=require('fs');(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const three=fs.readFileSync(__dirname+'/../node_modules/three/build/three.min.js','utf8');
const abre=async(w,h,s=1)=>{const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:s})).newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
await require('./lib_simple.js')(p);await p.route('**/*',r=>{const u=r.request().url();return u.includes('three.min')?r.fulfill({contentType:'text/javascript',body:three}):u.startsWith('file')?r.continue():r.abort()});await p.goto('file://'+(process.env.SIM||require('path').resolve(__dirname,'../simulador-pc-movil/index.html')));await p.waitForTimeout(300);return p};
const p=await abre(1280,900);
const mal=[];
for(const [id,n] of await p.evaluate(()=>sim.ROB.map(r=>[r.id,r.t.length]))){await p.click('#r-'+id);await p.click('#m-pra');await p.click('#f-d');
 const c=await p.evaluate(()=>[document.querySelectorAll('#qs input[type=range]').length,document.querySelectorAll('#tj thead button').length,document.querySelectorAll('#tj td').length]);if(c+''!='6,6,36')mal.push(id+c);
 for(let i=1;i<=6;i++){await p.click('#b-home');const a=await p.textContent('#t-tcp')+await p.textContent('#t-eul');await p.fill('#n-q'+i,'37');const d=await p.textContent('#t-tcp')+await p.textContent('#t-eul');
  const z=await p.evaluate(i=>[...document.querySelectorAll('#tj td')].filter((_,k)=>k%6==i-1).every(x=>x.textContent=='0'),i);
  if((i>n)!=(a==d)||(i>n)!=z)mal.push(id+' q'+i+(a==d)+z);await p.click('#b-j'+(i-1))}
 await p.click('#b-home');await p.click('#b-eva');if(!/Todavía no/.test(await p.textContent('#sal')))mal.push(id+' plantilla');
 for(const f of ['d','i','j']){await p.click('#f-'+f);await p.fill('#cod',await p.evaluate(k=>sim.sol(sim.est(),k),f))}
 await p.click('#b-eva');if(((await p.textContent('#sal')).match(/50\/50/g)||[]).length!=6)mal.push(id+' sol');
 if(n<6){const j=await p.inputValue('#cod');await p.fill('#cod',j.replace(/\nend\s*$/,'\nJ=[J zeros(6,1)];\nend'));await p.click('#b-eva');const t=await p.textContent('#sal');if(!/Mueve los deslizadores/.test(t))mal.push(id+t);if(id=='examen')console.log(t)}
 if(id=='examen'){await p.click('#m-sol');await p.click('#f-d');await p.click('#b-j4');console.log(await p.textContent('#why'),'\n',(await p.textContent('#exp')).slice(0,200));await p.screenshot({path:'l.jpg',type:'jpeg',fullPage:true})}}
console.log(mal.length?mal.join('\n'):'seis: todo bien');
const m=await abre(360,740,2);await m.click('#b-azar');await m.screenshot({path:'m1.jpg',type:'jpeg',fullPage:true});
await b.close()})()

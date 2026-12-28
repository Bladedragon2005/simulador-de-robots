const {chromium}=require('../node_modules/playwright-core'),fs=require('fs');(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const three=fs.readFileSync(__dirname+'/../node_modules/three/build/three.min.js','utf8');
const abre=async(w,h,s=1)=>{const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:s})).newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
await p.route('**/*',r=>{const u=r.request().url();return u.includes('three.min')?r.fulfill({contentType:'text/javascript',body:three}):u.startsWith('file')?r.continue():r.abort()});await p.goto('file://'+(process.env.SIM||require('path').resolve(__dirname,'../simulador-pc-movil/index.html')));await p.waitForTimeout(300);return p};

const U='file://'+require('path').resolve(__dirname,'../simulador-pc-movil/simulador_robots.html');
for(const js of[false,true]){const p=await(await b.newContext({viewport:{width:390,height:800},javaScriptEnabled:js})).newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(U);await p.waitForTimeout(500);console.log('js',js,'aviso visible:',await p.isVisible('#sinjs'),'deslizadores:',await p.locator('#qs input[type=range]').count());await p.screenshot({path:'sj'+js+'.png'})}
await b.close()})()

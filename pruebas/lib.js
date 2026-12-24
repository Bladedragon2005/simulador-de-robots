// abre una copia de la página en Chrome para probarla. La ruta sale de SIM o es la del proyecto
const {chromium}=require('../node_modules/playwright-core'),fs=require('fs');
const URL_='file://'+(process.env.SIM||require('path').resolve(__dirname,'../simulador/index.html'));
const three=fs.readFileSync(__dirname+'/../node_modules/three/build/three.min.js','utf8');
module.exports=async f=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const abre=async(w,h,s=1,mal,simple=true)=>{const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:s})).newPage();p.on('pageerror',e=>{console.log('ERR',e.message,(e.stack||'').split('\n').slice(1,3).join(' '));mal&&mal.push('ERR '+e.message)});
  if(simple)require('./lib_simple.js')(p);else if(simple===false)require('./lib_grupos.js')(p);await p.route('**/*',r=>{const u=r.request().url();return u.includes('three.min')?r.fulfill({contentType:'text/javascript',body:three}):u.startsWith('file')||u.startsWith('blob')?r.continue():r.abort()});await p.goto(URL_);await p.waitForTimeout(300);return p};
 try{await f({b,abre,three,URL_})}finally{await b.close()}};

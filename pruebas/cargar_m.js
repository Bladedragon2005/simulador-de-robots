const {chromium}=require('../node_modules/playwright-core'),fs=require('fs');(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const three=fs.readFileSync(__dirname+'/../node_modules/three/build/three.min.js','utf8');
const abre=async(w,h,s=1)=>{const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:s})).newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
await require('./lib_simple.js')(p);await p.route('**/*',r=>{const u=r.request().url();return u.includes('three.min')?r.fulfill({contentType:'text/javascript',body:three}):u.startsWith('file')?r.continue():r.abort()});await p.goto('file://'+(process.env.SIM||require('path').resolve(__dirname,'../simulador-pc-movil/index.html')));await p.waitForTimeout(300);return p};
const CAR={'extra1': 'cangrejo', 'extra2': 'camaleon', 'extra3': 'grulla', 'extra4': 'koala', 'scara_v17': 'scara'};
const mal=[],M=__dirname+'/../matlab/',p=await abre(390,800);p.on('pageerror',e=>mal.push('ERR '+e.message));
const sube=async f=>{await p.setInputFiles('#i-car',f);await p.waitForTimeout(120);return p.textContent('#gmsg')},ev=async()=>{await p.click('#b-eva');const t=await p.textContent('#sal');return[(t.match(/50\/50/g)||[]).length,t]};
// los tres .m de cada robot a la vez
for(const r of await p.evaluate(()=>sim.ROB.filter(r=>r.s).map(r=>[r.id,r.s]))){await p.click('#r-'+r[0]);const g=await sube(['cinematicaDirecta','cinematicaInversa','jacobiana'].map(n=>M+(CAR[r[1]]||r[1])+'/'+n+'.m'));const e=await ev();if(e[0]!=6)mal.push(r+' '+g+' '+e[1])}
console.log(await p.textContent('#gmsg'));
// variantes de alumno
await p.click('#r-scara');const d=fs.readFileSync(M+'scara/cinematicaDirecta.m','utf8'),V=async(n,t,arch,re,ok=6)=>{fs.mkdirSync('sub',{recursive:true});fs.writeFileSync('sub/'+arch,t);const g=await sube('sub/'+arch),e=await ev();if(!re.test(g)||e[0]!=ok)mal.push(n+': '+g+' | '+e[1]);else console.log('ok',n,'|',g)};
await V('nombre cambiado',d.replace('= cinematicaDirecta(','= miDirecta2('),'miDirecta2.m',/SCARA directa/);
await V('cabecera partida con ...',d.replace('orientacionEulerTCP, puntoMuneca]','orientacionEulerTCP, ...\n   puntoMuneca]'),'a.m',/SCARA directa/);
await V('comentario delante y tildes antiguas',Buffer.from('% posición del robot, muñeca\r\n'+d.replace(/\n/g,'\r\n'),'latin1'),'b.m',/SCARA directa/);if(!(await p.inputValue('#cod')).startsWith('% posición del robot, muñeca'))mal.push('tildes');
await V('nombre raro de funcion, archivo claro',d.replace('= cinematicaDirecta(','= f('),'cinematicaDirecta (1).m',/SCARA directa/);
await V('funcion auxiliar del toolbox',fs.readFileSync(M+'funciones/rotaX.m'),'rotaX.m',/No reconozco/);
await V('script sin funcion','q1 = 3;\nclc','prueba.m',/No reconozco/);
console.log(mal.length?'MAL\n'+mal.join('\n'):'subir .m: todo bien');
await b.close()})()

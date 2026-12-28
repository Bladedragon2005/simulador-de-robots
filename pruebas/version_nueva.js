// aviso de versión nueva en el simulador descargado: cuándo sale, qué enlaza, «Ahora no» y que sin internet o con respuestas raras no pase nada
const fs=require('fs'),os=require('os'),path=require('path'),R=path.resolve(__dirname,'..');require('./lib.js')(async({b,three})=>{const mal=[];let n=0;const ok=(x,t)=>{n++;x||mal.push(t)};
const V=JSON.parse(fs.readFileSync(R+'/package.json')).version,[a,m]=V.split('.').map(Number),SIG=`${a}.${m+1}.0`,SIG2=`${a}.${m+2}.3`;
ok(fs.readFileSync(R+'/CHANGELOG.md','utf8').match(/^## (\d[\d.]*)/m)[1]==V.replace(/\.0$/,''),'package.json y CHANGELOG no llevan la misma versión');
const html=R+'/simulador-pc-movil/simulador_robots.html',dir=fs.mkdtempSync(os.tmpdir()+'/ver-'),exe=dir+'/SimuladorRobots/simulador.html';fs.mkdirSync(dir+'/SimuladorRobots');fs.copyFileSync(html,exe);
const abre=async(resp,o={})=>{const c=o.ctx||await b.newContext({viewport:{width:o.w||1366,height:850},deviceScaleFactor:o.s||1});if(o.sin)await c.setOffline(true);const p=await c.newPage();p.pide=[];p.on('pageerror',e=>mal.push('ERR '+e.message));await p.route(/^https?:/,r=>{p.pide.push(r.request());return resp==null?r.abort():resp=='404'?r.fulfill({status:404,headers:{'access-control-allow-origin':'*'},body:'no'}):r.fulfill({headers:{'access-control-allow-origin':'*'},body:resp})});await p.goto('file://'+(o.f||html));await p.waitForTimeout(500);return p};
const j=v=>JSON.stringify({version:v}),T=(p,s)=>p.textContent(s);
/* hay una nueva, en el archivo suelto */
const p=await abre(j(SIG));ok(await p.isVisible('#nueva'),'sale el aviso');ok((await T(p,'#nu-t')).includes(`la ${a}.${m+1}. Tú tienes la ${a}.${m}.`),'texto '+await T(p,'#nu-t'));ok((await p.getAttribute('#nu-baja','href')).endsWith('/simulador-pc-movil/simulador_robots.zip'),'enlace del zip');
ok(p.pide.length==1&&p.pide[0].method()=='GET'&&!p.pide[0].url().includes('?')&&!p.pide[0].postData(),'solo pide el número');
await p.screenshot({path:__dirname+'/salidas/version.png'});await p.click('#b-aj');ok(/Ya está la/.test(await T(p,'#ver-t'))&&await p.isVisible('#ver-baja'),'en los ajustes');await p.keyboard.press('Escape');
for(const[l,t]of[['va','Hi ha una versió nova'],['en','There is a new version'],['es','Hay una versión nueva']]){await p.evaluate(l=>{const s=document.getElementById('s-idi');s.value=l;s.dispatchEvent(new Event('change'))},l);ok((await T(p,'#nu-t')).includes(t),'idioma '+l)}
/* «Ahora no» se recuerda, pero no para la siguiente */
await p.click('#nu-no');ok(await p.isHidden('#nueva'),'se quita');const p2=await abre(j(SIG),{ctx:p.context()});ok(await p2.isHidden('#nueva'),'sigue quitado');await p2.click('#b-aj');ok(await p2.isVisible('#ver-baja'),'pero en los ajustes sigue');const p3=await abre(j(SIG2),{ctx:p.context()});ok(await p3.isVisible('#nueva')&&(await T(p3,'#nu-t')).includes(SIG2),'otra más nueva vuelve a avisar');
/* desde la carpeta del .exe se baja el .exe */
const x=await abre(j(SIG),{f:exe,w:390});ok((await x.getAttribute('#nu-baja','href')).endsWith('/SimuladorRobots.exe')&&/Descarga el programa/.test(await T(x,'#nu-c')),'enlace del exe');ok(await x.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'cabe en el móvil');await x.screenshot({path:__dirname+'/salidas/version_movil.png'});
/* la misma, una anterior, sin red, y respuestas raras */
const g=await abre(j(V));ok(await g.isHidden('#nueva')&&/Es la última/.test(await T(g,'#ver-t')),'al día '+await T(g,'#ver-t'));
for(const[t,r]of[['anterior',j('1.9.9')],['sin respuesta',null],['404','404'],['no es JSON','<html>'],['nulo','null'],['texto raro',j('9<img src=x>.0.0')],['número',j(9)],['larguísima',j('99999.0.0')]]){const q=await abre(r);ok(await q.isHidden('#nueva')&&!await q.evaluate(()=>document.querySelector('img[src=x]'))&&await q.isVisible('#b-eva'),t);await q.close()}
const s=await abre(j(SIG),{sin:true});ok(!s.pide.length&&await s.isHidden('#nueva')&&/^Versión [\d.]+$/.test((await T(s,'#ver-t')).trim()),'sin internet no pide nada '+await T(s,'#ver-t'));
/* en una página web (como la de Claude) no se mira */
const w=await(await b.newContext()).newPage();let pidio=0;await w.route('**/*',r=>{const u=r.request().url();if(u.includes('raw.github'))pidio++;return u=='https://pagina.test/'?r.fulfill({contentType:'text/html',body:fs.readFileSync(html)}):r.abort()});await w.goto('https://pagina.test/');await w.waitForTimeout(500);ok(!pidio&&await w.isHidden('#nueva'),'en la web no se mira');
fs.rmSync(dir,{recursive:true});console.log(mal.length?'MAL\n'+mal.join('\n'):`versión nueva: ${n} comprobaciones, todo bien`)});

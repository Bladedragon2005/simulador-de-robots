// pestaña «Examen»: los cuatro ejercicios en orden, cada enlace lleva al apartado que dice y el botón de volver devuelve al mismo sitio, en tres idiomas y anchos
require('./lib.js')(async({abre})=>{const mal=[];let n=0;const ok=(x,t)=>{n++;x||mal.push(t)};
await Promise.all([[1366,900,'es'],[390,844,'va'],[1000,800,'en']].map(async([w,h,l])=>{const p=await abre(w,h,1,mal,null);await p.evaluate(l=>{window.sinTraducir=new Set();const s=document.getElementById('s-idi');s.value=l;s.dispatchEvent(new Event('change',{bubbles:true}))},l);
 await p.click('#bl-2');ok(await p.evaluate(()=>location.hash)=='#ejercicios-inicio',l+' no se abre en Examen');
 const T=await p.$$eval('.exs h3',a=>a.map(x=>x.textContent));ok(T.length==4&&T.every((t,i)=>t.includes(' '+(i+1)+'. ')),l+' '+T);
 if(l=='es')ok(['espacial','directa','inversa','Jacobiana'].every((x,i)=>T[i].includes(x)),'orden '+T);
 ok(await p.isHidden('[data-imp]')&&await p.isHidden('#ap-t'),l+' sobran botones');ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),l+' ancho');
 const R=await p.$$eval('[data-ir]',a=>a.map(x=>[x.dataset.ir,x.textContent.replace('★ ',''),x.getAttribute('href')]));ok(R.length==47&&new Set(R.map(x=>x[0])).size==R.length,l+' enlaces '+R.length);
 for(const[r,t,h]of R){const y=await p.$eval(`[data-ir="${r}"]`,e=>{e.scrollIntoView({block:'center',behavior:'instant'});return e.getBoundingClientRect().top});await p.$eval(`[data-ir="${r}"]`,e=>e.click());
  const e=await p.evaluate(()=>({h:location.hash,t:document.querySelector('#ap-c h2').textContent,p:document.querySelector('#parte [aria-selected=true]').id,v:!document.getElementById('vol').hidden,y:document.querySelector('#ap-c h2').getBoundingClientRect().top}));
  ok(e.h==h&&e.t==t&&e.p=='pt-'+r[0]&&e.v&&e.y>0&&e.y<500,`${l} ${r} ${t}: `+JSON.stringify(e));
  await p.click('#vol-b');const z=await p.evaluate(r=>[location.hash,document.querySelector(`[data-ir="${r}"]`)?.getBoundingClientRect().top,document.getElementById('vol').hidden,document.activeElement.dataset.ir],r);ok(z[0]=='#ejercicios-inicio'&&Math.abs(z[1]-y)<3&&z[2]&&z[3]==r,`${l} volver ${r} ${y} ${z}`)}
 const teo=await p.$$eval('.exg>div:nth-child(3) [data-ir]',a=>a.map(x=>x.dataset.ir));
 for(const[r,,h]of R){const alli=r=>{const e=document.querySelector(`#ap-c [data-alex]`);return e&&e.dataset.alex};await p.evaluate(h=>location.hash=h,h);await p.waitForFunction(r=>document.getElementById('pt-'+r[0]).getAttribute('aria-selected')=='true'&&document.getElementById('ap-'+r.slice(2))?.getAttribute('aria-selected')=='true',r);const eje=await p.evaluate(alli);const debe=!teo.includes(r);ok(!!eje==debe&&(!debe||eje==r),`${l} botón de arriba ${r}`);
  if(debe){await p.click('[data-alex]');const z=await p.evaluate(r=>{const a=document.querySelector(`[data-ir="${r}"]`),y=a?.getBoundingClientRect();return[location.hash,!!y&&y.top>=0&&y.bottom<=innerHeight,document.activeElement==a,document.getElementById('vol').hidden]},r);ok(z[0]=='#ejercicios-inicio'&&z[1]&&z[2]&&z[3],`${l} vuelta de arriba ${r} ${z}`)}}
 await p.evaluate(()=>location.hash='#practica-cam');await p.waitForSelector('[data-alex="p.cam"]');await p.reload();ok(await p.isVisible('[data-alex]'),l+' botón tras recargar');await p.click('[data-alex]');
 await p.reload();ok(await p.$$eval('.exs',a=>a.length)==4,l+' al recargar');const f=await p.evaluate(()=>[...window.sinTraducir||[]]);ok(!f.length,l+' sin traducir '+f)}));
console.log(mal.length?'MAL\n'+mal.join('\n'):`examen: ${n} comprobaciones, todo bien`)});

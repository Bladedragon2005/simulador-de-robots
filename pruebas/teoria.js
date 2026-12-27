// enlaces «(ir a la teoría)» de las pestañas de estudio: todos llevan a su explicación, y el botón de volver devuelve al mismo sitio exacto
require('./lib.js')(async({abre})=>{const mal=[];let n=0;const ok=(x,t)=>{n++;x||mal.push(t)};
await Promise.all([[1366,900,'es',0],[390,844,'va',1],[1000,800,'en',1]].map(async([w,h,l,che])=>{const p=await abre(w,h,1,mal,null);if(l!='es'){await p.evaluate(l=>{const s=document.querySelector('#s-idi');s.value=l;s.dispatchEvent(new Event('change',{bubbles:true}))},l).catch(()=>mal.push('idioma '+l));await p.waitForTimeout(300)}
 if(che)await p.evaluate(()=>document.querySelector('#b-che').click());
 const r=await p.evaluate(async()=>{const mal=[],A=sim.APRE,nom={b:'basicos',d:'directa',j:'jacobiana',i:'inversa',p:'practica',t:'test'},$=x=>document.querySelector(x),vol=$('#vol'),esp=()=>new Promise(r=>setTimeout(r)),ver=async h=>{location.hash=h;await esp();await esp()};let n=0;const ok=(x,t)=>{n++;x||mal.push(t)};const usados=new Set;
  const sitio=()=>location.hash;
  for(const k of'djibpt')for(const s of A.APR[k][1]().map(x=>x[0])){const H='#'+nom[k]+'-'+s;await ver(H);document.querySelectorAll('.pli').forEach(x=>x.open=true);await esp();await esp();const N=document.querySelectorAll('#ap-c .teo').length;
   if(!/[bp]/.test(k)&&!/receta|fallos/.test(s))ok(k=='t'||N>2,'pocos enlaces en '+H+': '+N);
   ok(!document.querySelector('#ap-c .teo[href="'+H+'"]'),'enlace a sí mismo en '+H);
   for(let i=0;i<N;i++){const a=document.querySelectorAll('#ap-c .teo')[i];a.scrollIntoView({block:'center',behavior:'instant'});const y=a.getBoundingClientRect().top,te=a.dataset.te,href=a.getAttribute('href');usados.add(te);
    a.click();await esp();ok(sitio()==href,`${H} ${te}: acaba en ${sitio()}`);ok(!vol.hidden,`${H} ${te}: sin botón`);const an=A.TEO[te][2],d=an?$(`[data-an="${an}"]`):$('#ap-c h2');ok(d,`${te}: no existe el sitio`);
    if(d){const t=d.getBoundingClientRect().top;ok(t>=-1&&t<innerHeight*.75,`${te}: el sitio queda en ${t|0}`)}
    $('#vol-b').click();await esp();ok(sitio()==H,`${H} ${te}: vuelve a ${sitio()}`);const b=document.querySelectorAll('#ap-c .teo')[i],y2=b.getBoundingClientRect().top;ok(Math.abs(y2-y)<2,`${H} ${te}: vuelve a otra altura, ${y|0} y ${y2|0}`);ok(document.activeElement==b,`${H} ${te}: el foco no vuelve`);ok(vol.hidden,`${H} ${te}: el botón se queda`)}}
  for(const t in A.TEO)ok(usados.has(t),'nadie enlaza '+t);
  // dos saltos seguidos, y se deshacen de uno en uno
  await ver('#jacobiana-rr');const a=document.querySelector('.teo[data-te=jac]');a.click();await esp();const b=document.querySelector('#ap-c .teo');ok(b,'la receta no enlaza a los básicos');b.click();await esp();ok(location.hash.startsWith('#basicos'),'segundo salto');$('#vol-b').click();await esp();ok(location.hash=='#jacobiana-receta'&&!vol.hidden,'primera vuelta '+location.hash);$('#vol-b').click();await esp();ok(location.hash=='#jacobiana-rr'&&vol.hidden,'segunda vuelta');
  // volver a mano quita el botón, la × también, y en MATLAB no se ve
  document.querySelector('#ap-c .teo').click();await esp();await ver('#jacobiana-rr');ok(vol.hidden,'volviendo a mano se queda el botón');
  document.querySelector('#ap-c .teo').click();await esp();$('#vol-x').click();ok(vol.hidden,'la × no lo quita');
  await ver('#jacobiana-rr');document.querySelector('#ap-c .teo').click();await esp();return{mal,n}});
 r.mal.slice(0,12).forEach(x=>mal.push(l+' '+x));n+=r.n;
 await p.waitForTimeout(400);const g=await p.evaluate(()=>{const v=document.querySelector('#vol').getBoundingClientRect(),c=document.querySelector('#chu').getBoundingClientRect();return{t:document.querySelector('#vol-b').innerText,den:v.left>=0&&v.right<=innerWidth&&v.bottom<=innerHeight,toca:c.width&&v.right>c.left&&v.left<c.right&&v.bottom>c.top&&v.top<c.bottom,ancho:document.documentElement.scrollWidth<=innerWidth}});
 ok(g.den&&g.ancho,l+' botón fuera de la pantalla');ok(!g.toca,l+' el botón tapa la chuleta');ok(g.t.includes({es:'Volver al ejercicio',va:"Tornar a l'exercici",en:'Back to the exercise'}[l]),l+' texto: '+g.t);
 await p.screenshot({path:'teoria_'+l+'.png'});
 await p.click('#pt-1').catch(()=>{});ok(!await p.isVisible('#vol'),l+' el botón sale en MATLAB')}));
console.log(mal.length?'MAL\n'+mal.join('\n'):`enlaces a la teoría: ${n} comprobaciones, todo bien`)});

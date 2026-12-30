/* ---------- imprimir un tema, o guardarlo en PDF: una hoja aparte, siempre en claro, sin menús, botones ni mandos ----------
   «Practica tú» y «Test» van sin resolver, y las soluciones salen al final en otra página */
const conHoja=()=>AP&&AP!='e'&&!(AP=='t'&&(EST.t||'inicio')=='inicio');
/* un dibujo de los que se mueven pasa a dibujo fijo: el robot con los datos del problema y, los demás, como estén en la pantalla */
function quieta(v){const k=v.dataset.v,r=RB[k],m=v.dataset.m,d=document.createElement('div');d.className='fg gr';
 if(r)d.innerHTML=fig(r,r.q,{qs:1,cotas:m=='d',P:1,W:560,H:360,sr:m=='d'?[0]:null,alt:Tx('El robot en 3D')});
 else{const p=$('ap-c').querySelector(`.viva[data-v="${k}"]`);if(!p)return v.remove();d.innerHTML=p.querySelector('.fg').innerHTML;const l=p.querySelector('.liv');if(l){const x=document.createElement('div');x.innerHTML=l.innerHTML;v.after(x)}}
 v.replaceWith(d)}
/* preguntas del test: sin nada marcado, con las letras en el mismo orden que en la pantalla */
const pregH=(id,n)=>{const[t,i]=PRG[id],[q,a]=PREG[t]()[i];return`<div class="hq"><b>${n}. ${abajo(q)}</b><ol type="a">${orden(id).map(o=>`<li>${abajo(a[o])}</li>`).join('')}</ol></div>`};
const soluH=(id,n)=>{const[t,i]=PRG[id],[,a,w]=PREG[t]()[i];return`<p><b>${n}. ${'abcd'[orden(id).indexOf(0)]})</b> ${abajo(a[0])}. ${abajo(w)}</p>`.replace(/\.\. /g,'. ')};
function hojaI(){const k=AP,os=OSC,h=document.createElement('div');h.id='hoja';OSC=false;
 try{const s=APR[k][1]().find(x=>x[0]==EST[k]),r=k+'.'+s[0],nom=APR[k][0]();let c=s[2],sol='';
  if(k=='t'){const l=s[0]=='mez'?MEZ.l:PREG[s[0]]().map((_,i)=>s[0]+i);c=(s[0]=='mez'?'':RESU[s[0]]()+detD(s[0])+`<h3>${xp('n.preg')}</h3>`)+l.map((x,i)=>pregH(x,i+1)).join('');sol=l.map((x,i)=>soluH(x,i+1)).join('')}
  h.innerHTML=`<table class="hoja"><thead><tr><td></td></tr></thead><tbody><tr><td><p class="hc">${nom=='Test'?Tx('Test de teoría'):nom}</p><h2>${s[1]}</h2>${FUENTE[r]?`<p class="modelo">${xp(FUENTE[r])}</p>`:''}<div class="hd">${c}${cajaResp(r)}</div><div class="hs"></div></td></tr></tbody><tfoot><tr><td></td></tr></tfoot></table>`;
  const D=h.querySelector('.hs');if(k=='p'){h.querySelectorAll('.pap').forEach(p=>{const t=p.querySelector('h3').cloneNode(true),x=[...p.querySelectorAll('.pli')];D.append(t);for(const e of x){const b=document.createElement('h4');b.textContent=e.matches('.sol')?Tx('Solución'):Tx('Pista');D.append(b,...e.lastElementChild.childNodes);e.remove()}p.insertAdjacentHTML('beforeend','<div class="hueco"></div>')}),[...h.querySelectorAll('.hueco')].pop()?.remove()}
  if(sol)D.innerHTML=sol;if(D.firstChild)D.insertAdjacentHTML('afterbegin',`<h2>${Tx('Soluciones')}</h2>`);else D.remove();
  h.querySelectorAll('.viva').forEach(v=>{if(k!='p'&&v.dataset.v!='euler')return quieta(v);/* sin mandos no dice nada: se quita con su título */if(v.previousElementSibling?.matches('h3,h4'))v.previousElementSibling.remove();v.remove()});
  h.querySelectorAll('.teo,.row,button,input,.ayu').forEach(e=>e.remove());h.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));return h}finally{OSC=os}}
/* los dibujos son imágenes: hay que esperar a que estén listas o salen en blanco */
const listas=h=>Promise.all([...h.querySelectorAll('image')].map(e=>{const i=new Image;i.src=e.getAttribute('href');return i.decode().catch(()=>{})}));
let imprimiendo=false;const nomH=()=>`${APR[AP][0]()} - ${secDe(AP)[1]}`.replace(/[\\/:*?"<>|]/g,' ');
async function imprime(){if(imprimiendo||!conHoja())return;imprimiendo=true;const av=t=>{const e=$('imp-m');if(e)e.textContent=t};av('');let h;
 try{h=hojaI();const n=nomH();
  /* la página de Claude no deja imprimir: se guarda la hoja como archivo, y al abrirlo se imprime */
  if(window.claude?.use){if(!baja){av(Tx('Aquí no se puede imprimir. Ábrelo en el simulador descargado.'));return}
   const css=[...document.querySelectorAll('style')].map(e=>e.textContent).join('\n');
   try{await baja.save({filename:n+'.html',data:`<!DOCTYPE html><html lang="${document.documentElement.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${html(n)}</title><style>${css}</style></head><body class="suelta">${h.outerHTML}<script>addEventListener('load',()=>setTimeout(print,300))<\/script></body></html>`});av(Tx('Abre el archivo que se ha descargado y saldrá la ventana de imprimir.'))}
   catch(e){av(e?.code=='declined'?Tx('No se ha guardado.'):Tx('Aquí no se puede imprimir. Ábrelo en el simulador descargado.'))}return}
  document.querySelectorAll('#hoja').forEach(e=>e.remove());document.body.append(h);await listas(h);
  const t=document.title,fin=()=>{h.remove();document.title=t;ponOsc();document.documentElement.classList.remove('imp')};addEventListener('afterprint',fin,{once:true});
  document.title=n;delete document.documentElement.dataset.tema;document.documentElement.classList.add('imp');print()}
 finally{imprimiendo=false}}
$('ap-c').addEventListener('click',e=>{if(e.target.closest('[data-imp]'))imprime()});
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&e.key.toLowerCase()=='p'&&conHoja()){e.preventDefault();imprime()}});

/* ---------- idiomas: el texto en castellano es la clave, y textos.json guarda [valenciano, inglés] de cada una ----------
   Tx('texto') o Tx`texto ${dato}` lo devuelve en el idioma elegido. En la clave, cada dato es {}. Si falta una traducción, sale en castellano */
const IDIOMAS=['es','va','en'];let IDI='es';
const YA={va:new Map(),en:new Map()};
const falta=t=>{if(typeof window!='undefined'&&window.sinTraducir&&/[a-záéíóúñ]{2}/i.test(t))window.sinTraducir.add(t);return t};
const busca=k=>Object.hasOwn(TEXTOS,k)?TEXTOS[k][IDIOMAS.indexOf(IDI)-1]:null;
function trad(k){if(IDI=='es')return k;const y=YA[IDI];if(!y.has(k))y.set(k,busca(k)??(/[<>]/.test(k)?porTrozos(k):falta(k)));return y.get(k)}
/* una plantilla con etiquetas que no está entera se traduce trozo a trozo, sin tocar las etiquetas */
const suelto=t=>{const m=/^(\s*)([^]*?)(\s*)$/.exec(t);return m[2]?m[1]+(busca(m[2])??(/[a-záéíóúñ]{2}/i.test(m[2])?falta(m[2]):m[2]))+m[3]:t};
const porTrozos=k=>k.replace(/<[^>]*>|[^<>]+/g,t=>t[0]=='<'?t.replace(/(aria-label|title|placeholder)="([^"]+)"/g,(_,a,v)=>`${a}="${suelto(v)}"`):suelto(t));
function Tx(k,...x){if(typeof k=='string')return trad(k);let i=0;return trad(k.join('{}')).replace(/\{\}/g,()=>x[i++])}
/* comentarios de un código (% en MATLAB, ! en RAPID). Lo demás del código no cambia. «d1» o «l4» se guardan como {} si hace falta */
const Tcod=c=>IDI=='es'?c:c.split('\n').map(l=>l.replace(/([%!])([ \t]*)(?!~)([^]*?)([ \t]*!~.*)?$/,(m,s,e,t,z='')=>{let v=busca('%'+t);if(v==null){const n=[],k=t.replace(/\b[dlL]\d\b/g,w=>{n.push(w);return'{}'});v=busca('%'+k)?.replace(/\{\}/g,()=>n.shift())}return s+e+(v==null?/[a-z]{3}/i.test(t)?falta(t):t:v.slice(1))+z})).join('\n');
/* lo que da f en cada idioma */
const enCada=f=>{const i=IDI;try{return IDIOMAS.map(x=>{IDI=x;return f()})}finally{IDI=i}};
/* textos fijos de la página: se guardan en castellano al empezar y se cambian en su sitio */
const FIJOS=[];
function recogeTextos(){const mira=e=>{if(e.id=='s-idi')return;for(const a of['aria-label','title','placeholder'])if(e.getAttribute(a))FIJOS.push([v=>e.setAttribute(a,v),e.getAttribute(a)]);if(/^(SCRIPT|STYLE|TEXTAREA|CANVAS)$/.test(e.tagName))return;
  const h=e.innerHTML.trim();if(e.children.length&&Object.hasOwn(TEXTOS,h)){FIJOS.push([v=>e.innerHTML=v,h]);return}
  for(const n of e.childNodes)if(n.nodeType==1)mira(n);else if(n.nodeType==3&&/[a-záéíóúñ]{2}/i.test(n.data)){const m=/^(\s*)([^]*?)(\s*)$/.exec(n.data);FIJOS.push([v=>n.data=m[1]+v+m[3],m[2]])}};mira(document.querySelector('main'))}
const textosFijos=()=>{document.title=trad('Simulador de robots');document.documentElement.lang=IDI=='va'?'ca-valencia':IDI;for(const[pon,k]of FIJOS)pon(trad(k))};

/* intérprete de un trozo de RAPID: lee un módulo, lo ejecuta y devuelve la lista de lo que haría el robot */
const RP=(()=>{
class E extends Error{constructor(m,linea){super(m);this.linea=linea}}
const G=Math.PI/180,low=s=>s.toLowerCase(),num=v=>typeof v=='number';
/* ---------- giros ---------- */
const qm=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const qn=q=>{const n=Math.hypot(...q)||1;return q.map(v=>v/n)},qv=(q,v)=>{const r=qm(qm(q,[0,...v]),[q[0],-q[1],-q[2],-q[3]]);return r.slice(1)};
const giro=(e,g)=>{const s=Math.sin(g*G/2);return[Math.cos(g*G/2),e==0?s:0,e==1?s:0,e==2?s:0]};
/* ---------- tipos ---------- */
const FORMA={pos:['num','num','num'],orient:['num','num','num','num'],confdata:['num','num','num','num'],extjoint:Array(6).fill('num'),robjoint:Array(6).fill('num'),robtarget:['pos','orient','confdata','extjoint'],jointtarget:['robjoint','extjoint'],pose:['pos','orient'],loaddata:['num','pos','orient','num','num','num'],tooldata:['bool','pose','loaddata'],wobjdata:['bool','bool','string','pose','pose'],speeddata:Array(4).fill('num'),zonedata:['bool',...Array(6).fill('num')]};
const CAMPO={pos:['x','y','z'],orient:['q1','q2','q3','q4'],confdata:['cf1','cf4','cf6','cfx'],extjoint:['eax_a','eax_b','eax_c','eax_d','eax_e','eax_f'],robtarget:['trans','rot','robconf','extax'],jointtarget:['robax','extax'],robjoint:['rax_1','rax_2','rax_3','rax_4','rax_5','rax_6'],pose:['trans','rot'],loaddata:['mass','cog','aom','ix','iy','iz'],tooldata:['robhold','tframe','tload'],wobjdata:['robhold','ufprog','ufmec','uframe','oframe'],speeddata:['v_tcp','v_ori','v_leax','v_reax'],zonedata:['finep','pzone_tcp','pzone_ori','pzone_eax','zone_ori','zone_leax','zone_reax']};
const TIPOS=['num','dnum','bool','string',...Object.keys(FORMA)],PARTES={robtarget:'cuatro cajas: posición, orientación, configuración y ejes externos',pos:'tres números: x, y, z',orient:'cuatro números, el cuaternión',confdata:'cuatro números, la configuración',extjoint:'seis números, los ejes externos'};
const copia=v=>Array.isArray(v)?v.map(copia):v;
const vacio=t=>FORMA[t]?FORMA[t].map(vacio):t=='bool'?false:t=='string'?'':0;
function encaja(v,t,l,n){
 if(t=='dnum')t='num';if(!FORMA[t]){const ok=t=='num'?num(v):t=='bool'?typeof v=='boolean':typeof v=='string';if(!ok)throw new E(Tx`${n} tiene que ser ${t=='num'?Tx('un número'):t=='bool'?Tx('TRUE o FALSE'):Tx('un texto entre comillas')}.`,l);return}
 if(!Array.isArray(v))throw new E(Tx`${n} tiene que ser un ${t}, entre corchetes.`,l);
 if(v.length!=FORMA[t].length)throw new E(Tx`${n}: un ${t} lleva ${PARTES[t]?Tx(PARTES[t]):FORMA[t].length+Tx(' datos')}. Aquí hay ${v.length}. Revisa los corchetes y las comas.`,l);
 FORMA[t].forEach((x,i)=>encaja(v[i],x,l,n));
 if(t=='orient'&&Math.abs(Math.hypot(...v)-1)>.002&&(!v.every(x=>x==0)))throw new E(Tx`${n}: la orientación [${v.join(',')}] no vale, porque sus cuatro números al cuadrado tienen que sumar 1.`,l)}
/* ---------- palabras ---------- */
const VEL=[5,10,20,30,40,50,60,80,100,150,200,300,400,500,600,800,1000,1500,2000,2500,3000,4000,5000,6000,7000],ZON=[0,1,5,10,15,20,30,40,50,60,80,100,150,200],RES=new Set('module endmodule proc endproc func endfunc const pers var local task if then elseif else endif for from to step do endfor while endwhile test case default endtest goto return true false not and or xor div mod exit'.split(' '));
const MANDA='movej movel movec moveabsj setdo set reset pulsedo waittime waitdi waitdo waituntil tpwrite tperase stop incr decr add clear confl confj singarea accset velset gripload activunit deactunit'.split(' ');
function palabras(s){const T=[];let l=1,i=0;
 while(i<s.length){const c=s[i];if(c=='\n'){l++;i++;continue}if(/\s/.test(c)){i++;continue}
  if(c=='!'){while(i<s.length&&s[i]!='\n')i++;continue}
  let m;const r=s.slice(i,i+400);
  if(m=/^(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?/.exec(r)){T.push({t:'n',v:+m[0],l,s:m[0]});i+=m[0].length;if(/[A-Za-z_]/.test(s[i]||''))throw new E(Tx`No entiendo «${/^\w+/.exec(r)[0]}». Un nombre no puede empezar por un número.`,l);continue}
  if(m=/^[A-Za-z_\u00c0-\u024f]\w*[\u00c0-\u024f\w]*/.exec(r)){if(/[\u00c0-\u024f]/.test(m[0]))throw new E(Tx`RAPID no admite tildes ni eñes en los nombres: «${m[0]}».`,l);T.push({t:'i',v:low(m[0]),s:m[0],l});i+=m[0].length;continue}
  if(c=='"'){const f=s.indexOf('"',i+1),n=s.indexOf('\n',i);if(f<0||n>=0&&n<f)throw new E(Tx('Falta cerrar las comillas.'),l);T.push({t:'s',v:s.slice(i+1,f),l,s:s.slice(i,f+1)});i=f+1;continue}
  if(m=/^(:=|<>|<=|>=|[-+*\/()\[\]{},;:<>=.\\?])/.exec(r)){T.push({t:'x',v:m[0],l,s:m[0]});i+=m[0].length;continue}
  if(c=='%')throw new E(Tx('Los comentarios de RAPID empiezan por «!», no por «%».'),l);
  throw new E(Tx`No entiendo el símbolo «${c}».`,l)}
 T.push({t:'fin',v:'',s:Tx('el final'),l});return T}
/* ---------- lectura ---------- */
function lee(s){const T=palabras(s);let p=0,uso=[];
 const y=()=>T[p],es=v=>T[p].v===v&&T[p].t!='s'&&T[p].t!='n',come=v=>es(v)&&(p++,true),mal=(m,l=y().l)=>{throw new E(m,l)};
 const pide=(v,tras)=>{if(come(v))return;const a=T[p-1]||y();mal(Tx`Falta «${v}»${tras?' '+tras:Tx` después de «${a.s}»`}${y().t=='fin'?'':Tx`, antes de «${y().s}»`}.`,a.l)};
 const fin=()=>{if(come(';'))return;const a=T[p-1];if(y().l>a.l||y().t=='fin')mal(Tx('Falta el punto y coma al final de la línea.'),a.l);mal(Tx`No esperaba «${y().s}» aquí. ¿Falta una coma o un punto y coma?`)};
 const nombre=q=>{const t=y();if(t.t!='i'||RES.has(t.v))mal(Tx`Falta ${q}${t.t=='fin'?'':Tx` antes de «${t.s}»`}.`,(t.l>(T[p-1]||t).l?T[p-1]:t).l);p++;return t};
 /* expresiones */
 const nivel=(ops,sig)=>()=>{let a=sig();for(;;){const t=y();if((t.t=='x'||t.t=='i')&&ops.includes(t.v)){p++;a={k:'op',o:t.v,a,b:sig(),l:t.l}}else return a}};
 const uno=()=>{const t=y();if(t.v==='-'&&t.t=='x'||t.v==='+'&&t.t=='x'){p++;return{k:'u',o:t.v,a:uno(),l:t.l}}if(es('not')){p++;return{k:'u',o:'not',a:uno(),l:t.l}}return pie()};
 const pie=()=>{let a=atomo();for(;;){if(es('.')){p++;const c=y();if(c.t!='i')mal(Tx('Falta el nombre del campo después del punto.'));p++;a={k:'c',a,c:c.v,l:c.l}}else if(es('{')){p++;const i=[expr()];while(come(','))i.push(expr());pide('}');a={k:'ix',a,i,l:y().l}}else return a}};
 const atomo=()=>{const t=y();
  if(t.t=='n'||t.t=='s'){p++;return{k:'v',v:t.v}}
  if(es('true')||es('false')){p++;return{k:'v',v:t.v=='true'}}
  if(come('(')){const a=expr();pide(')');return a}
  if(come('[')){const v=[];if(!es(']'))do v.push(expr());while(come(','));if(!es(']')){const a=T[p-1];mal(y().l>a.l||es(';')||y().t=='fin'?Tx('Falta cerrar un corchete «]».'):Tx`Falta una coma o un «]» antes de «${y().s}».`,a.l)}p++;return{k:'l',v,l:t.l}}
  if(t.t=='i'&&!RES.has(t.v)){p++;if(come('(')){const v=[],o={};let ya=es(')');while(!ya){if(come('\\')){const n=nombre(Tx('el nombre de la opción')).v;o[n]=come(':=')?expr():null;ya=es(')');if(!ya&&!es('\\'))come(',')||pide(')')}else{v.push(expr());if(!es('\\'))ya=!come(',')}if(es(')'))ya=true}pide(')',Tx`para cerrar «${t.s}(»`);return{k:'f',n:t.v,s:t.s,v,o,l:t.l}}
   uso.push(t);return{k:'n',n:t.v,s:t.s,l:t.l}}
  const a=T[p-1]||t;mal(t.v==':='?Tx('Para comparar se usa «=». El «:=» es para dar un valor.'):t.t=='fin'||t.l>a.l||es(';')?Tx`Falta algo después de «${a.s}».`:Tx`No esperaba «${t.s}» aquí.`,(t.l>a.l?a:t).l)};
 const mult=nivel(['*','/','div','mod'],uno),suma=nivel(['+','-'],mult),comp=nivel(['=','<>','<','>','<=','>='],suma),y_=nivel(['and'],comp),expr=nivel(['or','xor'],y_);
 /* órdenes */
 const opciones=o=>{while(come('\\')){const n=nombre(Tx('el nombre de la opción')).v;o[n]=come(':=')?expr():true}return o};
 const args=()=>{const v=[],o={};if(es(';'))return{v,o};opciones(o);come(',');if(es(';'))return{v,o};for(;;){v.push(expr());opciones(o);if(!come(','))break;opciones(o)&&come(',')}return{v,o}};
 const bloque=(...h)=>{const b=[];while(!h.some(es)){if(y().t=='fin')mal(Tx`Falta «${h[0].toUpperCase()}».`,T[p-1].l);if(es('endproc')||es('endmodule')||es('proc'))mal(Tx`Falta «${h[0].toUpperCase()}» antes de «${y().s}».`);b.push(orden())}return b};
 const sobra=()=>{if(es(';'))mal(Tx('Ahí no va punto y coma.'))};
 function orden(){const t=y(),l=t.l;
  if(t.t!='i')mal(Tx`No esperaba «${t.s}» al principio de una orden.`);
  if(['var','const','pers','local'].includes(t.v))return{k:'decl',d:decl(true),l};
  if(come('if')){const c=expr();if(es(':='))mal(Tx('Para comparar se usa «=». El «:=» es para dar un valor.'));if(!come('then')){if(es(';'))mal(Tx('Al IF le falta la orden o el THEN.'));if(y().l>T[p-1].l)mal(Tx('Falta «THEN» después de la condición.'),T[p-1].l);return{k:'if',r:[[c,[orden()]]],l}}sobra();const r=[[c,bloque('endif','elseif','else')]];let n=null;
   for(;;){if(come('elseif')){const d=expr();pide('then');sobra();r.push([d,bloque('endif','elseif','else')])}else if(come('else')){sobra();n=bloque('endif')}else{pide('endif');come(';');return{k:'if',r,n,l}}}}
  if(come('for')){const v=nombre(Tx('la variable del FOR')).v;pide('from');const a=expr();pide('to');const b=expr(),c=come('step')?expr():null;pide('do');sobra();const x=bloque('endfor');pide('endfor');come(';');return{k:'for',v,a,b,c,x,l}}
  if(come('while')){const c=expr();pide('do');sobra();const x=bloque('endwhile');pide('endwhile');come(';');return{k:'while',c,x,l}}
  if(come('test')){const e=expr(),r=[];let n=null;while(!es('endtest')){if(come('case')){const v=[expr()];while(come(','))v.push(expr());pide(':');r.push([v,bloque('endtest','case','default')])}else if(come('default')){pide(':');n=bloque('endtest','case','default')}else mal(Tx('Dentro de TEST van CASE o DEFAULT.'))}p++;come(';');return{k:'test',e,r,n,l}}
  if(come('goto')){const n=nombre(Tx('el nombre de la etiqueta'));if(es(':'))mal(Tx('En el GOTO la etiqueta va sin los dos puntos.'));fin();return{k:'goto',n:n.v,s:n.s,l}}
  if(come('return')){const e=es(';')?null:expr();fin();return{k:'return',e,l}}
  if(come('exit')){fin();return{k:'exit',l}}
  if(RES.has(t.v))mal(Tx`No esperaba «${t.s}» aquí.`);
  p++;if(es(':')){p++;return{k:'et',n:t.v,s:t.s,l}}
  if(es(':=')||es('.')||es('{')||es('=')){let a={k:'n',n:t.v,s:t.s,l};uso.push(t);while(!es(':=')){if(come('.')){const c=y();if(c.t!='i')mal(Tx('Falta el nombre del campo.'));p++;a={k:'c',a,c:c.v,l}}else if(come('{')){const i=[expr()];pide('}');a={k:'ix',a,i,l}}else if(es('='))mal(Tx('Para dar un valor se usa «:=», no «=».'));else pide(':=')}p++;const e=expr();fin();return{k:'da',a,e,l}}
  if(es('('))mal(Tx`En RAPID las órdenes no llevan paréntesis: «${t.s} …;».`);
  if(!es(';')&&y().l>l)mal(Tx('Falta el punto y coma al final de la línea.'),l);const a=args();fin();return{k:'ll',n:t.v,s:t.s,...a,l}}
 function decl(dentro){const l=y().l;come('local')||come('task');const m=T[p++].v,ti=y();if(!TIPOS.includes(ti.v))mal(ti.t=='i'?Tx`No conozco el tipo «${ti.s}».`:Tx('Falta el tipo, por ejemplo robtarget o num.'));p++;const n=nombre(Tx('el nombre'));if(n.s.length>32)mal(Tx`«${n.s}» es demasiado largo: como mucho 32 letras.`,n.l);
  let d=null;if(come('{')){d=expr();pide('}')}if(es('='))mal(Tx('Para dar un valor se usa «:=», no «=».'));const e=come(':=')?expr():null;if(!e&&m!='var')mal(Tx`A «${n.s}» le falta su valor: ${m.toUpperCase()} siempre lleva «:=».`,n.l);fin();return{m,t:ti.v,n:n.v,s:n.s,d,e,l}}
 /* módulo */
 const D=[],P={};if(y().t=='fin')mal(Tx('El programa está vacío.'));if(!come('module'))mal(Tx('El programa empieza por «MODULE» y un nombre.'));nombre(Tx('el nombre del módulo'));if(come('(')){while(!come(')')){if(y().t=='fin')mal(Tx('Falta «)».'));p++}}if(es(';'))mal(Tx('MODULE no lleva punto y coma.'));
 while(!es('endmodule')){const t=y();if(t.t=='fin')mal(Tx('Falta «ENDMODULE» al final.'),T[p-1].l);if(es('local')&&['proc','func'].includes(T[p+1].v))p++;
  if(['var','const','pers','local','task'].includes(y().v)){D.push(decl());continue}
  if(es('proc')||es('func')){const f=es('func'),l=y().l;p++;let ti=null;if(f){ti=y().v;if(!TIPOS.includes(ti))mal(Tx('Falta el tipo que devuelve la función.'));p++}const n=nombre(Tx('el nombre del procedimiento'));if(!es('('))mal(Tx`Faltan los paréntesis: «PROC ${n.s}()».`,n.l);p++;const a=[];if(!es(')'))do{come('var')||come('inout')||come('pers');const q=y().v;if(!TIPOS.includes(q))mal(Tx('Falta el tipo del parámetro.'));p++;a.push({t:q,n:nombre(Tx('el nombre del parámetro')).v})}while(come(','));pide(')');sobra();
   const x=[];const cie=f?'endfunc':'endproc';while(!es(cie)){if(y().t=='fin'||es('endmodule')||es('proc')||es('func'))mal(Tx`Falta «${cie.toUpperCase()}» al final de «${n.s}».`,T[p-1].l);x.push(orden())}p++;come(';');if(P[n.v])mal(Tx`Hay dos procedimientos que se llaman «${n.s}».`,l);P[n.v]={a,x,l,s:n.s,f:ti};continue}
  if(t.t=='i'&&!RES.has(t.v))mal(Tx`«${t.s}» está fuera de un PROC. Las órdenes van entre PROC y ENDPROC.`);mal(Tx`No esperaba «${t.s}» aquí.`)}
 p++;if(y().t!='fin')mal(Tx`Hay algo después de ENDMODULE: «${y().s}».`);
 if(!P.main)mal(Tx('Falta «PROC main()», que es por donde empieza el robot.'),1);
 return{D,P}}
/* ---------- ejecución ---------- */
const pose0=[[0,0,0],[1,0,0,0]],carga0=[0,[0,0,0],[1,0,0,0],0,0,0];
const herr=z=>[true,[[0,0,z],[1,0,0,0]],copia(carga0)];
function corre(src,op={}){const{D,P}=lee(src),ev=[],glob=new Map(),avis=[];let pasos=0,cur=null,dos={},dis={};
 const LIB=new Map();const fija=(n,t,v,s)=>LIB.set(low(n),{m:'const',t,v,s:s||n,lib:true});
 VEL.forEach(v=>fija('v'+v,'speeddata',[v,500,5000,1000]));fija('vmax','speeddata',[5000,500,5000,1000]);
 ZON.forEach(z=>fija('z'+z,'zonedata',[false,z||.3,z||.3,z||.3,1,z||.3,1]));fija('fine','zonedata',[true,0,0,0,0,0,0]);fija('pi','num',Math.PI);
 fija('tool0','tooldata',herr(0));fija('wobj0','wobjdata',[false,true,'',copia(pose0),copia(pose0)]);(op.hta||['Hta1','Hta2']).forEach((h,i)=>fija(h,'tooldata',herr(i?160:60)));
 const senal=(a,q,l)=>{if(a?.k!='n')throw new E(Tx`Aquí va el nombre de la ${q=='d'?Tx('salida, por ejemplo DO1'):Tx('entrada, por ejemplo DI1')}.`,l);const m=/^d([oi])([1-8])$/.exec(a.n);if(!m)throw new E(Tx`No existe la señal «${a.s}». Las salidas son DO1 a DO8 y las entradas DI1 a DI8.`,l);if(q=='d'&&m[1]!='o')throw new E(Tx`${a.s} es una entrada: el robot la lee, no la puede cambiar.`,l);return a.n.toUpperCase()};
 const bus=(n,M)=>{for(let m=M;m;m=m.de)if(m.v.has(n))return m.v.get(n);return LIB.get(n)};
 const nombre=(a,M)=>{const x=bus(a.n,M);if(x)return x;const m=/^d([oi])([1-8])$/.exec(a.n);if(m)return{t:'num',v:(m[1]=='o'?dos:dis)[a.n.toUpperCase()]||0,m:'const'};
  if(P[a.n])throw new E(Tx`«${a.s}» es un procedimiento: se llama escribiendo solo «${a.s};».`,a.l);
  throw new E(/^v\d+$/.test(a.n)?Tx`La velocidad ${a.s} no existe. Hay v5, v10, v20, v30, v40, v50, v60, v80, v100, v150, v200, v300…`:/^z\d+$/.test(a.n)?Tx`La zona ${a.s} no existe. Hay fine, z0, z1, z5, z10, z15, z20, z30, z40, z50, z60, z80, z100…`:Tx`«${a.s}» no está definido.`,a.l)};
 const N=(a,M,q)=>{const v=ex(a,M);if(!num(v))throw new E(Tx`${q||Tx('Aquí')} hace falta un número.`,a.l||lin);return v},Bo=(a,M,l)=>{const v=ex(a,M);if(typeof v!='boolean')throw new E(Tx('La condición tiene que ser verdadera o falsa, por ejemplo n < 3.'),a.l||l);return v};
 let lin=1;
 const tipoDe=v=>num(v)?'num':typeof v=='boolean'?'bool':typeof v=='string'?'string':v.length==4&&Array.isArray(v[0])?'robtarget':v.length==3?'pos':v.length==4?'orient':v.length==2?'pose':'?';
 function tex(a,M){/* valor y tipo, para los campos */
  if(a.k=='n'){const x=nombre(a,M);if(x.v===undefined)throw new E(Tx`«${a.s}» todavía no tiene valor.`,a.l);return[x.v,x.d?'['+x.t:x.t]}
  if(a.k=='c'){const[v,t]=tex(a.a,M),i=CAMPO[t]?.indexOf(a.c)??-1;if(i<0)throw new E(Tx`Un ${t} no tiene «.${a.c}».`,a.l);return[v[i],FORMA[t][i]]}
  if(a.k=='ix'){const[v,t]=tex(a.a,M),i=N(a.i[0],M);if(t[0]!='[')throw new E(Tx('Eso no es una lista: no lleva llaves.'),a.l);if(!Number.isInteger(i)||i<1||i>v.length)throw new E(Tx`La lista tiene ${v.length} datos y pides el ${i}.`,a.l);return[v[i-1],t.slice(1)]}
  const v=ex(a,M);return[v,tipoDe(v)]}
 const T_=(a,M,t,l,q)=>{const v=ex(a,M);if(['speeddata','zonedata','tooldata'].includes(t))try{encaja(v,t,l,'')}catch{throw new E(q,l)}else encaja(v,t,a?.l||l,q);return v};
 function ex(a,M){switch(a.k){case'v':return a.v;case'l':return a.v.map(x=>ex(x,M));case'n':case'c':case'ix':return tex(a,M)[0];
  case'u':{if(a.o=='not')return!Bo(a.a,M,a.l);const v=ex(a.a,M);if(Array.isArray(v)&&v.every(num))return v.map(x=>a.o=='-'?-x:x);if(!num(v))throw new E(Tx`El «${a.o}» va delante de un número.`,a.l);return a.o=='-'?-v:v}
  case'op':{const o=a.o;if(o=='and')return Bo(a.a,M,a.l)&&Bo(a.b,M,a.l);if(o=='or')return Bo(a.a,M,a.l)||Bo(a.b,M,a.l);if(o=='xor')return Bo(a.a,M,a.l)!=Bo(a.b,M,a.l);
   const x=ex(a.a,M),z=ex(a.b,M);if(o=='='||o=='<>'){if(typeof x!=typeof z)throw new E(Tx('No se pueden comparar dos cosas de distinto tipo.'),a.l);const i=JSON.stringify(x)==JSON.stringify(z);return o=='='?i:!i}
   if(o=='+'&&typeof x=='string'&&typeof z=='string')return x+z;
   if(Array.isArray(x)&&Array.isArray(z)&&x.length==3&&z.length==3&&'+-'.includes(o))return x.map((v,i)=>o=='+'?v+z[i]:v-z[i]);
   if(!num(x)||!num(z))throw new E(Tx`Con «${o.toUpperCase()}» hacen falta dos números.`,a.l);
   if((o=='/'||o=='div'||o=='mod')&&z==0)throw new E(Tx('No se puede dividir entre cero.'),a.l);
   return{'+':x+z,'-':x-z,'*':x*z,'/':x/z,div:Math.trunc(x/z),mod:x%z,'<':x<z,'>':x>z,'<=':x<=z,'>=':x>=z}[o]}
  case'f':return fun(a,M)}}
 function fun(a,M){const n=a.n,l=a.l,k=(c,t)=>{if(a.v.length!=c)throw new E(Tx`${a.s} lleva ${t}. Aquí hay ${a.v.length}.`,l)},n1=()=>(k(1,Tx('un número')),N(a.v[0],M,a.s+':'));
  switch(n){
  case'offs':{k(4,Tx('un punto y tres números: Offs(punto, x, y, z)'));const b=copia(T_(a.v[0],M,'robtarget',l,Tx('Lo primero de Offs')));for(let i=0;i<3;i++)b[0][i]+=N(a.v[i+1],M,Tx('En Offs'));return b}
  case'reltool':{k(4,Tx('un punto y tres números: RelTool(punto, x, y, z)'));const b=copia(T_(a.v[0],M,'robtarget',l,Tx('Lo primero de RelTool'))),d=[1,2,3].map(i=>N(a.v[i],M,Tx('En RelTool'))),q=qn(b[1]),v=qv(q,d);b[0]=b[0].map((x,i)=>x+v[i]);b[1]=qn(['rx','ry','rz'].reduce((c,o,i)=>a.o[o]?qm(c,giro(i,N(a.o[o],M))):c,q));return b}
  case'orientzyx':{k(3,Tx('tres ángulos: OrientZYX(z, y, x)'));const[z,y,x]=a.v.map(v=>N(v,M));return qn(qm(qm(giro(2,z),giro(1,y)),giro(0,x)))}
  case'crobt':if(!cur)throw new E(Tx('El robot todavía no se ha movido.'),l);return[copia(cur.p),copia(cur.q),[0,0,0,0],Array(6).fill(9e9)];
  case'cpos':if(!cur)throw new E(Tx('El robot todavía no se ha movido.'),l);return copia(cur.p);
  case'distance':{k(2,Tx('dos posiciones'));const x=T_(a.v[0],M,'pos',l,'Distance'),z=T_(a.v[1],M,'pos',l,'Distance');return Math.hypot(...x.map((v,i)=>v-z[i]))}
  case'abs':return Math.abs(n1());case'sqrt':{const v=n1();if(v<0)throw new E(Tx('No hay raíz de un número negativo.'),l);return Math.sqrt(v)}
  case'sin':return Math.sin(n1()*G);case'cos':return Math.cos(n1()*G);case'tan':return Math.tan(n1()*G);case'atan':return Math.atan(n1())/G;case'asin':return Math.asin(n1())/G;case'acos':return Math.acos(n1())/G;
  case'atan2':k(2,Tx('dos números'));return Math.atan2(N(a.v[0],M),N(a.v[1],M))/G;case'pow':k(2,Tx('dos números'));return N(a.v[0],M)**N(a.v[1],M);
  case'round':case'trunc':{const d=10**(a.o.dec?N(a.o.dec,M):0),v=n1();return(n=='round'?Math.round(v*d):Math.trunc(v*d))/d}
  case'numtostr':k(2,Tx('un número y los decimales'));return N(a.v[0],M).toFixed(N(a.v[1],M));case'valtostr':k(1,Tx('un dato'));return JSON.stringify(ex(a.v[0],M));
  case'dinput':case'testdi':{k(1,Tx('una entrada'));const v=dis[senal(a.v[0],'i',l)]||0;return n=='testdi'?v==1:v}case'doutput':k(1,Tx('una salida'));return dos[senal(a.v[0],'d',l)]||0}
  const p=P[n];if(p?.f){const r=llama(p,a.v.map(v=>ex(v,M)),l,a.s);if(!r||!('r'in r))throw new E(Tx`«${a.s}» no devuelve nada: falta RETURN.`,l);return r.r}
  throw new E(Tx`No conozco la función «${a.s}».`,l)}
 function guarda(M,d){if(M.v.has(d.n))throw new E(Tx`«${d.s}» está definido dos veces.`,d.l);let v;if(d.d){const c=N(d.d,M);if(!(c>=1&&c<=1000&&Number.isInteger(c)))throw new E(Tx('El tamaño de la lista no vale.'),d.l);if(d.e){v=ex(d.e,M);if(!Array.isArray(v)||v.length!=c)throw new E(Tx`«${d.s}» tiene que llevar ${c} datos.`,d.l);v.forEach(x=>encaja(x,d.t,d.l,d.s))}else v=Array.from({length:c},()=>vacio(d.t))}
  else if(d.e){v=ex(d.e,M);encaja(v,d.t,d.l,d.s)}else v=vacio(d.t);M.v.set(d.n,{m:d.m,t:d.t,v:copia(v),s:d.s,d:!!d.d,l:d.l})}
 let hondo=0;
 function llama(p,v,l,s){if(v.length!=p.a.length)throw new E(Tx`«${s}» lleva ${p.a.length?p.a.length+Tx(' datos'):Tx('cero datos')} y le has puesto ${v.length}.`,l);if(++hondo>60)throw new E(Tx`«${s}» se llama a sí mismo sin parar.`,l);const M={v:new Map(),de:raiz};p.a.forEach((a,i)=>{encaja(v[i],a.t,l,s);M.v.set(a.n,{m:'var',t:a.t,v:copia(v[i])})});const r=lista(p.x,M);if(r?.g)throw new E(Tx`No hay ninguna etiqueta «${r.s}:» a la que saltar.`,r.l);hondo--;return r?.fin?r:r||null}
 /* un salto (GOTO) sube de bloque en bloque hasta el que tiene la etiqueta */
 function lista(x,M,i=0){for(;i<x.length;i++){const r=hace(x[i],M);if(!r)continue;if(r.g){const j=x.findIndex(o=>o.k=='et'&&o.n==r.g);if(j<0)return r;i=j;continue}return r}return null}
 function hace(o,M){lin=o.l;if(++pasos>20000||ev.length>2500)throw new E(Tx('El programa no acaba nunca: revisa el contador o la condición de repetir.'),o.l);
  switch(o.k){
  case'et':return;case'decl':{const m=M;if(m.v.has(o.d.n)&&m.v.get(o.d.n).l==o.d.l)m.v.delete(o.d.n);guarda(m,o.d);return}
  case'da':{let r=o.a;while(r.k!='n')r=r.a;const x=nombre(r,M);if(x.lib||x.m=='const')throw new E(Tx`«${r.s}» es ${x.m=='const'&&!x.lib&&x.s?Tx('CONST: no se puede cambiar. Si tiene que cambiar, decláralo como VAR.'):Tx('algo fijo y no se puede cambiar.')}`,o.l);const v=ex(o.e,M);
   if(o.a.k=='n'){if(x.d)throw new E(Tx('A una lista se le cambia un dato cada vez, con llaves.'),o.l);encaja(v,x.t,o.l,r.s);x.v=copia(v)}else{const[,t]=tex(o.a,M),[d]=tex(o.a.a,M);encaja(v,t,o.l,Tx('Ese campo'));d[o.a.k=='c'?CAMPO[tex(o.a.a,M)[1]].indexOf(o.a.c):N(o.a.i[0],M)-1]=copia(v)}return}
  case'if':for(const[c,b]of o.r)if(Bo(c,M,o.l))return lista(b,M);return o.n?lista(o.n,M):null;
  case'for':{const a=N(o.a,M),b=N(o.b,M),s=o.c?N(o.c,M):a<=b?1:-1;if(!s)throw new E(Tx('El STEP no puede ser 0.'),o.l);for(let i=a;s>0?i<=b+1e-9:i>=b-1e-9;i+=s){const m={v:new Map([[o.v,{m:'const',t:'num',v:i,s:o.v}]]),de:M};const r=lista(o.x,m);if(r)return r;if(++pasos>20000)throw new E(Tx('El FOR no acaba nunca.'),o.l)}return}
  case'while':while(Bo(o.c,M,o.l)){if(++pasos>20000)throw new E(Tx('El WHILE no acaba nunca: su condición siempre se cumple.'),o.l);const r=lista(o.x,M);if(r)return r}return;
  case'test':{const v=JSON.stringify(ex(o.e,M));for(const[c,b]of o.r)if(c.some(x=>JSON.stringify(ex(x,M))==v))return lista(b,M);return o.n?lista(o.n,M):null}
  case'goto':return{g:o.n,s:o.s,l:o.l};case'return':return o.e?{fin:1,r:ex(o.e,M)}:{fin:1};case'exit':return{sale:1};
  case'll':return manda(o,M)}}
 function manda(o,M){const n=o.n,l=o.l,v=o.v,k=(a,b,t)=>{if(v.length<a||v.length>b)throw new E(Tx`${o.s} lleva ${t}. Aquí hay ${v.length} ${v.length==1?'dato':'datos'}.`,l)};
  if(['movej','movel','movec'].includes(n)){const c=n=='movec',q=c?2:1;k(q+3,q+3,(c?Tx('dos puntos'):Tx('un punto'))+Tx(', velocidad, zona y herramienta, en ese orden'));
   const pt=v.slice(0,q).map((a,i)=>T_(a,M,'robtarget',l,c&&!i?Tx('El punto intermedio'):Tx('El punto'))),vel=T_(v[q],M,'speeddata',l,Tx('Después del punto va la velocidad, por ejemplo v10.')),z=T_(v[q+1],M,'zonedata',l,Tx('Después de la velocidad va la precisión, por ejemplo z50 o fine.')),h=T_(v[q+2],M,'tooldata',l,Tx('Lo último es la herramienta, por ejemplo Hta1.'));
   const w=o.o.wobj&&o.o.wobj!==true?T_(o.o.wobj,M,'wobjdata',l,Tx('El WObj')):null;for(const x in o.o)if(!['wobj','conc','v','t','z','id','inpos','corr'].includes(x))throw new E(Tx`${o.s} no tiene la opción «\\${x}».`,l);
   const mun=t=>{let p=t[0],r=qn(t[1]);if(w)for(const f of[w[4],w[3]]){const g=qn(f[1]);p=qv(g,p).map((x,i)=>x+f[0][i]);r=qm(g,r)}return{p:p.map(x=>+x.toFixed(6)),q:r}},P_=pt.map(mun),hn=v[q+2].k=='n'?bus(v[q+2].n,M).s||v[q+2].s:'?',zn=v[q+1].k=='n'?low(v[q+1].s):null;
   const f=P_.at(-1);if(f.p.some(x=>!Number.isFinite(x)||Math.abs(x)>1e5))throw new E(Tx('Ese punto está fuera del mundo.'),l);
   if(!pt.at(-1)[1].some(x=>x))throw new E(Tx('La orientación del punto es todo ceros.'),l);
   if(c){if(!cur)throw new E(Tx('El primer movimiento no puede ser un MoveC: el arco empieza donde ya está el robot.'),l);const a=cur.p,b=P_[0].p,d=f.p,s=(x,y)=>x.map((t,i)=>t-y[i]),L=x=>Math.hypot(...x),u=s(b,a),w2=s(d,a),cr=[u[1]*w2[2]-u[2]*w2[1],u[2]*w2[0]-u[0]*w2[2],u[0]*w2[1]-u[1]*w2[0]];
    if(L(w2)<.1)throw new E(Tx('El MoveC acaba donde empieza. Un círculo completo se hace con dos MoveC.'),l);if(L(u)<.1||L(s(b,d))<.1)throw new E(Tx('El punto intermedio del MoveC coincide con uno de los extremos.'),l);if(L(cr)/L(w2)<.05)throw new E(Tx('Los tres puntos del MoveC están en línea recta: así no hay arco.'),l)}
   const ide=v[q-1],e={k:n[4].toUpperCase(),p:f.p,q:f.q,via:c?P_[0].p:null,v:vel[0],z:z[0]?-1:z[1],zn:zn||(z[0]?'fine':'z'+z[1]),h:hn,hz:LIB.has(low(hn))&&!op.sin?LIB.get(low(hn)).v[1][0][2]:h[1][0][2],l};ev.push(e);cur=e;return}
  const val=(a,M)=>{if(a?.k=='n'&&(a.n=='high'||a.n=='low'))return a.n=='high'?1:0;const x=N(a,M,o.s+':');if(x!=0&&x!=1)throw new E(Tx('Una señal digital solo vale 0 o 1.'),l);return x},pone=(s,x)=>{dos[s]=x;ev.push({k:'do',n:s,v:x,l})};
  switch(n){
  case'setdo':k(2,2,Tx('la salida y su valor, como en SetDO DO1, 1'));pone(senal(v[0],'d',l),val(v[1],M));return;
  case'set':case'reset':k(1,1,Tx('solo la salida'));pone(senal(v[0],'d',l),n=='set'?1:0);return;
  case'pulsedo':{k(1,1,Tx('la salida'));const s=senal(v[0],'d',l);pone(s,1);pone(s,0);return}
  case'waittime':{k(1,1,Tx('los segundos, como en WaitTime 0.5'));const s=N(v[0],M,'WaitTime:');if(s<0)throw new E(Tx('El tiempo no puede ser negativo.'),l);ev.push({k:'wait',s,l});return}
  case'waitdi':{k(2,2,Tx('la entrada y su valor, como en WaitDI DI1, 1'));const s=senal(v[0],'i',l);if(s[1]!='I')throw new E(Tx`${s} es una salida. Para esperarla está WaitDO.`,l);dis[s]=val(v[1],M);ev.push({k:'di',n:s,v:dis[s],l});return}
  case'waitdo':{k(2,2,Tx('la salida y su valor'));const s=senal(v[0],'d',l);if((dos[s]||0)!=val(v[1],M))throw new E(Tx`El robot se queda esperando para siempre: ${s} vale ${dos[s]||0}.`,l);return}
  case'waituntil':{k(1,1,Tx('una condición, como en WaitUntil DI1 = 1'));const c=v[0],s=x=>x&&(x.k=='n'&&/^di[1-8]$/.test(x.n)||x.k=='f'&&['dinput','testdi'].includes(x.n))?senal(x.k=='n'?x:x.v[0],'i',l):null;
   if(c.k=='op'&&c.o=='='&&s(c.a)){const d=s(c.a);dis[d]=val(c.b,M);ev.push({k:'di',n:d,v:dis[d],l});return}if(s(c)&&c.k=='f'){const d=s(c);dis[d]=1;ev.push({k:'di',n:d,v:1,l});return}
   if(!Bo(c,M,l))throw new E(Tx('El robot se queda esperando para siempre: esa condición no se cumple.'),l);return}
  case'tpwrite':{k(1,1,Tx('un texto'));const t=ex(v[0],M);if(typeof t!='string')throw new E(Tx('TPWrite lleva un texto entre comillas.'),l);ev.push({k:'tp',t:t+(o.o.num&&o.o.num!==true?ex(o.o.num,M):''),l});return}
  case'incr':case'decr':case'clear':case'add':{k(n=='add'?2:1,n=='add'?2:1,n=='add'?Tx('una variable y un número'):Tx('una variable'));return hace({k:'da',a:v[0],e:n=='clear'?{k:'v',v:0}:{k:'op',o:n=='decr'?'-':'+',a:v[0],b:n=='add'?v[1]:{k:'v',v:1},l},l},M)}
  case'stop':case'tperase':case'confl':case'confj':case'singarea':case'accset':case'velset':case'gripload':case'activunit':case'deactunit':return;
  case'moveabsj':throw new E(Tx('Aquí no se puede simular MoveAbsJ: usa MoveJ con un robtarget.'),l)}
  const p=P[n];if(p){if(p.f)throw new E(Tx`«${o.s}» es una función: su resultado hay que usarlo.`,l);const r=llama(p,v.map(a=>ex(a,M)),l,o.s);return r?.sale?r:null}
  throw new E(Tx`No conozco la orden «${o.s}».`,l)}
 const raiz={v:new Map(),de:null};
 /* las constantes pueden usar otras que están más abajo */
 let pend=[...D];while(pend.length){const q=[];let er=null;for(const d of pend){try{lin=d.l;guarda(raiz,d)}catch(e){if(!(e instanceof E)||!/no está definido/.test(e.message))throw e;er=e;q.push(d)}}if(q.length==pend.length)throw er;pend=q}
 /* saltos a etiquetas que no existen, aunque no se llegue a pasar por ellos */
 for(const p of Object.values(P)){const mira=(x,et)=>{const q=[...et];x.forEach(o=>{if(o.k=='et'){if(x.some(z=>z!=o&&z.k=='et'&&z.n==o.n))throw new E(Tx`Hay dos etiquetas «${o.s}:».`,o.l);q.push(o.n)}});x.forEach(o=>{if(o.k=='goto'&&!q.includes(o.n))throw new E(Tx`No hay ninguna etiqueta «${o.s}:» a la que saltar.`,o.l);if(o.k=='ll'&&!MANDA.includes(o.n)&&!P[o.n])throw new E(Tx`No conozco la orden «${o.s}».`,o.l);(o.r||[]).forEach(r=>mira(r[1],q));if(o.n&&Array.isArray(o.n))mira(o.n,q);if(Array.isArray(o.x))mira(o.x,q)})};mira(p.x,[])}
 llama(P.main,[],1,'main');
 const pts=[];const ve=x=>x.forEach(d=>{if(d.t=='robtarget')pts.push({n:d.s,l:d.l,c:d.d?1:0})});ve(D);const hon=x=>x.forEach(o=>{if(o.k=='decl')ve([o.d]);(o.r||[]).forEach(r=>hon(r[1]));if(Array.isArray(o.n))hon(o.n);if(Array.isArray(o.x))hon(o.x)});Object.values(P).forEach(p=>hon(p.x));
 /* robtargets escritos a pelo dentro de un movimiento */
 const dir=x=>x.reduce((s,o)=>s+(o.k=='ll'?o.v.filter(function f(a){return a&&(a.k=='l'&&a.v.length==4&&a.v[0]?.k=='l'||(a.v||[]).some?.(f))}).length:0)+(o.r||[]).reduce((t,r)=>t+dir(r[1]),0)+(Array.isArray(o.n)?dir(o.n):0)+(Array.isArray(o.x)?dir(o.x):0),0);
 const suel=Object.values(P).reduce((s,p)=>s+dir(p.x),0);
 return{ev,pts,suel,val:n=>raiz.v.get(low(n))?.v}}
return{E,lee,corre,qv,qn,qm}})();

/* ---------- intérprete pequeño de MATLAB: solo lo que hace falta para estos ficheros ---------- */
const ML=(()=>{
class E extends Error{constructor(m,l){super(m);this.linea=l}}
const mat=(r,c,d)=>({t:'m',r,c,d}),num=x=>mat(1,1,[x]),cel=(r,c,d)=>({t:'c',r,c,d});
const dim=a=>a.r+'x'+a.c;
/* --- léxico --- */
function lex(src){
 src=src.replace(/\r\n?/g,'\n').replace(/[\u2018\u2019\u00b4]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2212\u2013]/g,'-').replace(/\u00a0/g,' ');
 const T=[],st=[];let i=0,l=1;const n=src.length;
 const fin=t=>t&&(t.k=='num'||t.k=='id'||t.k=='str'||t.k=='fin'||[')',']','}',"'",".'"].includes(t.v)&&t.k=='op');
 const add=(k,v)=>T.push({k,v,l});
 while(i<n){let ch=src[i],esp=false;
  if(ch=='%'&&src[i+1]=='{'&&/^[ \t]*%\{[ \t]*(\n|$)/.test(src.slice(src.lastIndexOf('\n',i-1)+1))){const m=/\n[ \t]*%\}[ \t]*(?=\n|$)/.exec(src.slice(i));const j=m?i+m.index+m[0].length:n;l+=src.slice(i,j).split('\n').length-1;i=j;continue}
  while(ch==' '||ch=='\t'){esp=true;ch=src[++i]}
  if(i>=n)break;
  if(ch=='.'&&src.startsWith('...',i)){while(i<n&&src[i]!='\n')i++;i++;l++;if(st.length&&st.at(-1)!='('&&fin(T.at(-1))){let j=i;while(src[j]==' '||src[j]=='\t')j++;if(/[\w([{'@]/.test(src[j]||''))add('op',',')}continue}
  if(ch=='%'){while(i<n&&src[i]!='\n')i++;continue}
  const lit=st.length&&st.at(-1)!='(',p=T.at(-1);
  if(ch=='\n'){if(lit){if(p&&p.v!=';'&&p.v!='['&&p.v!='{')add('op',';')}else if(st.length)throw new E(Tx('Falta cerrar un paréntesis.'),l);else add('nl','\n');i++;l++;continue}
  if(lit&&esp&&fin(p)){const s=src[i+1];
   if(/[\w([{@"']/.test(ch)||(ch=='.'&&/\d/.test(s||''))||((ch=='+'||ch=='-')&&s!=' '&&s!='\t')||(ch=='~'&&s!='='))add('op',',')}
  const q=T.at(-1);
  let m;
  if(m=/^(\d+\.?\d*|\.\d+)([eEdD][+-]?\d+)?/.exec(src.slice(i,i+40))){let s=m[0];if(/\.$/.test(s)&&/[*\/^']/.test(src[i+s.length]||''))s=s.slice(0,-1);add('num',parseFloat(s.replace(/[dD]/,'e')));i+=s.length;continue}
  if(m=/^[A-Za-z_]\w*/.exec(src.slice(i,i+80))){const w=m[0];if(w=='end'&&st.length)add('fin',w);else add(['function','if','elseif','else','end','for','while','return','break','continue','switch','case','otherwise','try','catch'].includes(w)?'kw':'id',w);i+=w.length;continue}
  if(/[áéíóúñÁÉÍÓÚÑ]/.test(ch))throw new E(Tx`MATLAB no admite la letra «${ch}» en los nombres.`,l);
  if((ch=="'"&&!(fin(q)&&!(lit&&esp)))||ch=='"'){let j=i+1,s='';for(;;){if(j>=n||src[j]=='\n')throw new E(Tx('Falta cerrar las comillas.'),l);if(src[j]==ch){if(src[j+1]==ch){s+=ch;j+=2;continue}break}s+=src[j++]}add('str',s);i=j+1;continue}
  const o=['&&','||','==','~=','<=','>=','.*','./','.^',".'"].find(x=>src.startsWith(x,i))||ch;
  if(!"()[]{}+-*/^',;=<>~:&|@.\\".includes(o[0]))throw new E(Tx`No entiendo el símbolo «${ch}».`,l);
  if(o=='('||o=='['||o=='{')st.push(o=='{'&&fin(q)&&!(lit&&esp)?'(':o);
  if(o==')'||o==']'||o=='}'){if(!st.length)throw new E(Tx`Sobra un «${o}».`,l);st.pop();if(q&&q.k=='op'&&q.v==','&&o!=')')T.pop()}
  add('op',o);i+=o.length}
 if(st.length)throw new E(Tx`Falta cerrar un «${st.at(-1)}».`,l);
 add('eof','');return T}
/* --- sintaxis --- */
function parse(src){const T=lex(src);let i=0;
 const at=v=>(T[i].k=='op'||T[i].k=='kw')&&T[i].v===v,L=()=>T[i].l,falla=m=>{throw new E(m,L())};
 const ver=()=>T[i].k=='eof'?Tx('el final'):T[i].k=='nl'?Tx('el final de la línea'):`«${T[i].v}»`;
 const come=v=>{if(!at(v))falla(Tx`Esperaba «${v}» y hay ${ver()}.`);i++};
 const sep=()=>{while(T[i].k=='nl'||at(';')||at(','))i++};
 const bin=(sig,ops)=>()=>{let a=sig();while(T[i].k=='op'&&ops.includes(T[i].v)){const o=T[i].v,l=L();i++;a={k:'bin',o,a,b:sig(),l}}return a};
 const args=c=>{const r=[];while(!at(c)){if(at(':')&&T[i+1].k=='op'&&[',',c].includes(T[i+1].v)){r.push({k:'todo',l:L()});i++}else r.push(expr());if(!at(c))come(',')}i++;return r};
 function base(){const t=T[i],l=t.l;
  if(t.k=='num'){i++;return{k:'num',v:t.v,l}}if(t.k=='str'){i++;return{k:'str',v:t.v,l}}if(t.k=='fin'){i++;return{k:'fin',l}}
  if(t.k=='id'){i++;return{k:'id',v:t.v,l}}
  if(at('(')){i++;const e=expr();come(')');return{k:'par',e,l}}
  if(at('[')||at('{')){const c=t.v=='['?']':'}';i++;const f=[];let r=[];while(!at(c)){if(at(';')){i++;if(r.length)f.push(r);r=[]}else if(at(','))i++;else r.push(expr())}i++;if(r.length)f.push(r);return{k:c==']'?'mat':'cel',f,l}}
  if(at('@')){i++;if(at('(')){i++;const p=[];while(!at(')')){if(at('~'))p.push('~');else if(T[i].k=='id')p.push(T[i].v);else falla(Tx('Función anónima mal escrita.'));i++;if(!at(')'))come(',')}i++;return{k:'anon',p,e:expr(),l}}const v=T[i++].v;return{k:'ref',v,l}}
  falla(Tx`No esperaba ${ver()} aquí.`)}
 function post(){let a=base();for(;;){const l=L();
  if((at('(')||at('{'))&&!['id','lla'].includes(a.k))throw new E(Tx('MATLAB no deja coger un trozo de un resultado directamente. Guárdalo antes en una variable: A = ...; y luego A(1:3,4).'),l);
  if(at('(')){i++;a={k:'ind',a,x:args(')'),l}}else if(at('{')){i++;a={k:'lla',a,x:args('}'),l}}
  else if(at("'")||at(".'")){i++;a={k:'tr',a,l}}
  else if(at('.')&&T[i+1].k=='id')falla(Tx('Las estructuras (a.b) no están disponibles aquí.'));else return a}}
 function un(){const l=L();if(at('-')||at('+')||at('~')){const o=T[i++].v;return{k:'un',o,a:un(),l}}return pot()}
 function pot(){let a=post();while(at('^')||at('.^')){const o=T[i].v,l=L();i++;let b;if(at('-')||at('+')||at('~')){const u=T[i++].v;b={k:'un',o:u,a:post(),l}}else b=post();a={k:'bin',o,a,b,l}}return a}
 const mu=bin(un,['*','/','.*','./','\\']),su=bin(mu,['+','-']);
 const ra=()=>{const l=L();let a=su();if(at(':')&&!(T[i+1].k=='op'&&[')',','].includes(T[i+1].v))){i++;let b=su(),c=null;if(at(':')){i++;c=su()}a=c?{k:'ran',a,p:b,b:c,l}:{k:'ran',a,p:null,b,l}}return a};
 const cm=bin(ra,['==','~=','<','>','<=','>=']),an=bin(cm,['&']),or=bin(an,['|']),aa=bin(or,['&&']),expr=bin(aa,['||']);
 function bloque(...fin){const r=[];for(;;){sep();if(T[i].k=='eof'||T[i].k=='kw'&&(fin.includes(T[i].v)||T[i].v=='function'))return r;r.push(sent())}}
 const cierra=q=>{if(!at('end'))falla(Tx`Falta el «end» de ${q}.`);i++};
 function finS(){if(!(T[i].k=='nl'||T[i].k=='eof'||at(';')||at(',')||T[i].k=='kw'))falla(Tx`No esperaba ${ver()} aquí. ¿Falta un operador o un «;»?`)}
 function sent(){const l=L(),t=T[i];
  if(t.k=='kw'){
   if(at('if')){i++;const r=[];let no=null;let c=expr();r.push([c,bloque('elseif','else','end')]);while(at('elseif')){i++;c=expr();r.push([c,bloque('elseif','else','end')])}if(at('else')){i++;no=bloque('end')}cierra('if');return{k:'if',r,no,l}}
   if(at('while')){i++;const c=expr(),b=bloque('end');cierra('while');return{k:'while',c,b,l}}
   if(at('for')){i++;const pa=at('(');if(pa)i++;if(T[i].k!='id')falla(Tx('Falta la variable del for.'));const v=T[i++].v;come('=');const e=expr();if(pa)come(')');const b=bloque('end');cierra('for');return{k:'for',v,e,b,l}}
   if(['return','break','continue'].includes(t.v)){i++;return{k:t.v,l}}
   if(at('switch')){i++;const c=expr(),r=[];let no=null;sep();while(at('case')){i++;const v=expr();r.push([v,bloque('case','otherwise','end')])}if(at('otherwise')){i++;no=bloque('end')}cierra('switch');return{k:'sw',c,r,no,l}}
   if(at('end'))falla(Tx('Sobra un «end».'));falla(Tx`«${t.v}» no está disponible aquí.`)}
  if(t.k=='id'&&['clc','clear','close','format','hold','clearvars'].includes(t.v)&&T[i+1].v!='='){while(!(T[i].k=='nl'||T[i].k=='eof'||at(';')))i++;return{k:'nada',l}}
  if(at('[')){let j=i,p=0;do{if(T[j].k=='op'){if('[({'.includes(T[j].v))p++;if('])}'.includes(T[j].v))p--}j++}while(p&&T[j].k!='eof');
   if(T[j].k=='op'&&T[j].v=='='){i++;const o=[];while(!at(']')){if(at(',')){i++;continue}if(at('~')){i++;o.push(null)}else o.push(post())}i++;come('=');const e=expr();finS();o.forEach(x=>x&&esL(x));return{k:'asig',o,e,l}}}
  const e=expr();if(at('=')){i++;esL(e);const v=expr();finS();return{k:'asig',o:[e],e:v,l}}finS();return{k:'exp',e,l}}
 const esL=x=>{let a=x;while(a.k=='ind'||a.k=='lla')a=a.a;if(a.k!='id')throw new E(Tx('Lo que hay a la izquierda del «=» no es una variable.'),x.l)};
 const F=[];sep();
 if(T[i].k=='eof')throw new E(Tx('Todavía no hay código.'),1);
 while(T[i].k!='eof'){if(!at('function'))falla(F.length?Tx('Hay código fuera de la función. ¿Sobra un «end»?'):Tx('El fichero tiene que empezar por «function».'));const l=L();i++;let out=[];
  const nom=()=>{if(T[i].k!='id')falla(Tx`Falta un nombre y hay ${ver()}.`);return T[i++].v};
  if(at('[')){i++;while(!at(']')){if(at(',')){i++;continue}out.push(nom())}i++;come('=')}else if(T[i+1].k=='op'&&T[i+1].v=='='){out=[nom()];i++}
  const n=nom(),p=[];if(at('(')){i++;while(!at(')')){if(at('~')){i++;p.push('~')}else p.push(nom());if(!at(')'))come(',')}i++}
  const b=bloque('end');if(at('end'))i++;F.push({n,p,out,b,l});sep()}
 return F}
/* --- cálculo --- */
const vale=(a,l,q=Tx('Aquí'))=>{if(a.t=='c')throw new E(Tx`${q} hay una celda: usa llaves, T{1}, para sacar la matriz.`,l);if(a.t!='m')throw new E(Tx`${q} hace falta un número o una matriz.`,l);return a};
const op2=(a,b,f,o,l)=>{vale(a,l);vale(b,l);const r=Math.max(a.r,b.r),c=Math.max(a.c,b.c);if(!((a.r==b.r||a.r==1||b.r==1)&&(a.c==b.c||a.c==1||b.c==1)))throw new E(Tx`Tamaños incompatibles en «${o}»: ${dim(a)} con ${dim(b)}.`,l);
 if(!a.d.length||!b.d.length)return mat(Math.min(a.r,b.r),Math.min(a.c,b.c),[]);
 const d=new Array(r*c);for(let j=0;j<c;j++)for(let i=0;i<r;i++)d[j*r+i]=f(a.d[(a.c==1?0:j)*a.r+(a.r==1?0:i)],b.d[(b.c==1?0:j)*b.r+(b.r==1?0:i)]);return mat(r,c,d)};
const prod=(a,b,l)=>{vale(a,l);vale(b,l);if(a.d.length==1||b.d.length==1)return op2(a,b,(x,y)=>x*y,'*',l);if(a.c!=b.r)throw new E(Tx`No se puede multiplicar ${dim(a)} por ${dim(b)}: no cuadran las dimensiones.`,l);
 const d=new Array(a.r*b.c).fill(0);for(let j=0;j<b.c;j++)for(let k=0;k<a.c;k++)for(let i=0;i<a.r;i++)d[j*a.r+i]+=a.d[k*a.r+i]*b.d[j*b.r+k];return mat(a.r,b.c,d)};
const tras_=a=>{const d=[];for(let i=0;i<a.r;i++)for(let j=0;j<a.c;j++)d.push(a.d[j*a.r+i]);return{t:a.t,r:a.c,c:a.r,d}};
const inv=(a,l)=>{vale(a,l);const n=a.r;if(n!=a.c)throw new E(Tx('La inversa necesita una matriz cuadrada.'),l);const M=[...Array(n)].map((_,i)=>[...Array(2*n)].map((_,j)=>j<n?a.d[j*n+i]:+(j-n==i)));
 for(let c=0;c<n;c++){let p=c;for(let r=c;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;if(Math.abs(M[p][c])<1e-14)throw new E(Tx('Esa matriz no tiene inversa.'),l);[M[c],M[p]]=[M[p],M[c]];const v=M[c][c];M[c]=M[c].map(x=>x/v);for(let r=0;r<n;r++)if(r!=c){const f=M[r][c];if(f)M[r]=M[r].map((x,j)=>x-f*M[c][j])}}
 const d=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++)d.push(M[i][n+j]);return mat(n,n,d)};
const BIN={'+':(x,y)=>x+y,'-':(x,y)=>x-y,'.*':(x,y)=>x*y,'./':(x,y)=>x/y,'.^':(x,y)=>x**y,'==':(x,y)=>+(x==y),'~=':(x,y)=>+(x!=y),'<':(x,y)=>+(x<y),'>':(x,y)=>+(x>y),'<=':(x,y)=>+(x<=y),'>=':(x,y)=>+(x>=y),'&':(x,y)=>+(!!x&&!!y),'|':(x,y)=>+(!!x||!!y)};
const G=Math.PI/180,sd=a=>{const r=((a%360)+360)%360;return r==0||r==180?0:r==90?1:r==270?-1:Math.sin(a*G)},cd=a=>sd(a+90);
const filas=(...f)=>{const r=f.length,c=f[0].length,d=[];for(let j=0;j<c;j++)for(let i=0;i<r;i++)d.push(f[i][j]);return mat(r,c,d)};
const pega=(xs,hor,l)=>{xs=xs.filter(x=>x.d.length||x.t=='c');if(!xs.length)return mat(0,0,[]);if(hor){xs.forEach(x=>{if(x.r!=xs[0].r)throw new E(Tx`Al juntar con comas no cuadran las filas: ${dim(xs[0])} y ${dim(x)}.`,l)});return mat(xs[0].r,xs.reduce((s,x)=>s+x.c,0),xs.flatMap(x=>x.d))}
 return tras_(pega(xs.map(x=>{if(x.c!=xs[0].c)throw new E(Tx`Al juntar con «;» no cuadran las columnas: ${dim(xs[0])} y ${dim(x)}.`,l);return tras_(x)}),true,l))};
const u1=f=>[1,1,(a,l)=>mat(a.r,a.c,a.d.map(x=>f(x)))],u2=(f,n)=>[2,2,(a,b,l)=>op2(a,b,f,n,l)];
const esc=(a,l,n)=>{vale(a,l);if(a.d.length!=1)throw new E(Tx`${n} necesita números sueltos, y le ha llegado algo de ${dim(a)}.`,l);return a.d[0]};
const red=(f,n)=>[1,1,(a)=>{if(a.r==1||a.c==1)return num(f(a.d));const d=[];for(let j=0;j<a.c;j++)d.push(f(a.d.slice(j*a.r,j*a.r+a.r)));return mat(1,a.c,d)}];
const mm=(g,n)=>[1,2,(a,b,l)=>b?op2(a,b,(x,y)=>g(x,y),n,l):red(v=>v.reduce((x,y)=>g(x,y)))[2](a)];
const lleno=v=>[0,2,(a,b,l)=>{let r,c;if(!a)r=c=1;else if(!b&&a.d.length==2)[r,c]=a.d;else{r=esc(a,l,Tx('El tamaño'));c=b?esc(b,l,Tx('El tamaño')):r}return mat(r,c,Array(r*c).fill(v))}];
const vec3=(a,l,n)=>{vale(a,l);if(a.d.length!=3)throw new E(Tx`${n} necesita vectores de 3 números, y ha recibido uno de ${dim(a)}.`,l);return a.d};
const mueve=n=>[3,3,(x,y,z,l)=>{const v=[x,y,z].map(q=>esc(q,l,n));return filas([1,0,0,v[0]],[0,1,0,v[1]],[0,0,1,v[2]],[0,0,0,1])}];
const mod=(x,y)=>y==0?x:x-Math.floor(x/y)*y;
const aPi=x=>x>=-Math.PI&&x<=Math.PI?x:mod(x+Math.PI,2*Math.PI)-Math.PI;
const LO=(d,a)=>Object.assign(mat(a.r,a.c,d),{lo:true});/* verdadero/falso: como índice elige, no numera */
const FN={
 rotaX:[1,1,(a,l)=>{const q=esc(a,l,'rotaX'),c=cd(q),s=sd(q);return filas([1,0,0,0],[0,c,-s,0],[0,s,c,0],[0,0,0,1])}],
 rotaY:[1,1,(a,l)=>{const q=esc(a,l,'rotaY'),c=cd(q),s=sd(q);return filas([c,0,s,0],[0,1,0,0],[-s,0,c,0],[0,0,0,1])}],
 rotaZ:[1,1,(a,l)=>{const q=esc(a,l,'rotaZ'),c=cd(q),s=sd(q);return filas([c,-s,0,0],[s,c,0,0],[0,0,1,0],[0,0,0,1])}],
 trans:mueve('trans'),tras:mueve('tras'),
 rot2euler:[1,1,(R,l)=>{if(R.r<3||R.c<3)throw new E(Tx`rot2euler necesita una matriz 3x3, y le ha llegado una de ${dim(R)}.`,l);const g=(i,j)=>{const v=R.d[j*R.r+i];return Math.abs(v)<1e-10?0:v};return mat(1,3,[Math.atan2(g(2,1),g(2,2))/G,Math.asin(Math.max(-1,Math.min(1,-g(2,0))))/G,Math.atan2(g(1,0),g(0,0))/G])}],
 sin:u1(Math.sin),cos:u1(Math.cos),tan:u1(Math.tan),asin:u1(Math.asin),acos:u1(Math.acos),atan:u1(Math.atan),
 sind:u1(sd),cosd:u1(cd),tand:u1(x=>sd(x)/cd(x)),asind:u1(x=>Math.asin(x)/G),acosd:u1(x=>Math.acos(x)/G),atand:u1(x=>Math.atan(x)/G),
 atan2:u2(Math.atan2,'atan2'),atan2d:u2((y,x)=>Math.atan2(y,x)/G,'atan2d'),hypot:u2(Math.hypot,'hypot'),
 sqrt:[1,1,(a,l)=>mat(a.r,a.c,a.d.map(x=>{if(x<0)throw new E(Tx('Raíz de un número negativo: en MATLAB saldría un número complejo.'),l);return Math.sqrt(x)}))],
 abs:u1(Math.abs),exp:u1(Math.exp),log:u1(Math.log),round:[1,2,(a,n,l)=>{const p=10**(n?esc(n,l,'round'):0);return mat(a.r,a.c,a.d.map(x=>Math.sign(x)*Math.round(Math.abs(x)*p)/p))}],floor:u1(Math.floor),ceil:u1(Math.ceil),fix:u1(Math.trunc),sign:u1(Math.sign),real:u1(x=>x),
 deg2rad:u1(x=>x*G),rad2deg:u1(x=>x/G),mod:u2(mod,'mod'),rem:u2((x,y)=>x%y,'rem'),
 wrapTo180:u1(x=>x>=-180&&x<=180?x:mod(x+180,360)-180),wrapTo360:u1(x=>x>=0&&x<=360?x:mod(x,360)),
 max:mm((x,y)=>x>y||y!==y?x:y,'max'),min:mm((x,y)=>x<y||y!==y?x:y,'min'),sum:red(v=>v.reduce((x,y)=>x+y,0)),prod:red(v=>v.reduce((x,y)=>x*y,1)),
 any:red(v=>+v.some(x=>x)),all:red(v=>+v.every(x=>x)),not:[1,1,a=>LO(a.d.map(x=>+!x),a)],isnan:[1,1,a=>LO(a.d.map(x=>+(x!==x)),a)],
 norm:[1,1,(a,l)=>{if(a.r>1&&a.c>1)throw new E(Tx('norm aquí solo vale para vectores.'),l);return num(Math.hypot(...a.d))}],
 cross:[2,2,(a,b,l)=>{const x=vec3(a,l,'cross'),y=vec3(b,l,'cross');return mat(a.r==1&&b.r==1?1:3,a.r==1&&b.r==1?3:1,[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]])}],
 dot:[2,2,(a,b,l)=>{vale(a,l);vale(b,l);if(a.d.length!=b.d.length)throw new E(Tx('dot necesita dos vectores igual de largos.'),l);return num(a.d.reduce((s,x,i)=>s+x*b.d[i],0))}],
 eye:[0,2,(a,b,l)=>{const r=a?a.d[0]:1,c=b?b.d[0]:a&&a.d.length>1?a.d[1]:r,d=Array(r*c).fill(0);for(let i=0;i<Math.min(r,c);i++)d[i*r+i]=1;return mat(r,c,d)}],
 zeros:lleno(0),ones:lleno(1),inv:[1,1,inv],transpose:[1,1,tras_],trace:[1,1,a=>num([...Array(Math.min(a.r,a.c))].reduce((s,_,i)=>s+a.d[i*a.r+i],0))],
 det:[1,1,(a,l)=>{const n=a.r;if(n!=a.c)throw new E(Tx('det necesita una matriz cuadrada.'),l);const M=[...Array(n)].map((_,i)=>[...Array(n)].map((_,j)=>a.d[j*n+i]));let D=1;for(let c=0;c<n;c++){let p=c;for(let r=c;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;if(!M[p][c])return num(0);if(p!=c){[M[c],M[p]]=[M[p],M[c]];D=-D}D*=M[c][c];for(let r=c+1;r<n;r++){const f=M[r][c]/M[c][c];for(let j=c;j<n;j++)M[r][j]-=f*M[c][j]}}return num(D)}],
 cell:[1,2,(a,b,l)=>{const r=a.d[0],c=b?b.d[0]:a.d.length>1?a.d[1]:r;return cel(r,c,Array.from({length:r*c},()=>mat(0,0,[])))}],
 size:[1,2,(a,b)=>b?num(b.d[0]==1?a.r:a.c):mat(1,2,[a.r,a.c])],length:[1,1,a=>num(a.d.length?Math.max(a.r,a.c):0)],numel:[1,1,a=>num(a.d.length)],isempty:[1,1,a=>num(+!a.d.length)],
 diag:[1,1,a=>{if(a.r>1&&a.c>1)return mat(Math.min(a.r,a.c),1,[...Array(Math.min(a.r,a.c))].map((_,i)=>a.d[i*a.r+i]));const n=a.d.length,d=Array(n*n).fill(0);a.d.forEach((x,i)=>d[i*n+i]=x);return mat(n,n,d)}],
 fliplr:[1,1,a=>{const d=[];for(let j=a.c;j--;)d.push(...a.d.slice(j*a.r,j*a.r+a.r));return mat(a.r,a.c,d)}],mean:red(v=>v.reduce((x,y)=>x+y,0)/v.length),isequal:[2,2,(a,b)=>num(+(a.r==b.r&&a.c==b.c&&a.d.every((x,i)=>x==b.d[i])))],
 repmat:[2,3,(a,m,n,l)=>{const r=m.d[0],c=n?n.d[0]:m.d.length>1?m.d[1]:r;const f=pega(Array(c).fill(a),true,l);return pega(Array(r).fill(f),false,l)}],
 linspace:[2,3,(a,b,n,l)=>{const x=esc(a,l,'linspace'),y=esc(b,l,'linspace'),k=n?Math.floor(esc(n,l,'linspace')):100;if(k>1e5)throw new E(Tx('linspace: son demasiados puntos.'),l);return mat(1,Math.max(1,k),k<2?[y]:Array.from({length:k},(_,i)=>i==k-1?y:x+(y-x)*i/(k-1)))}],
 reshape:[2,3,(a,m,n,l)=>{const[r,c]=n?[esc(m,l,'reshape'),esc(n,l,'reshape')]:m.d;if(r*c!=a.d.length)throw new E(Tx`reshape: ${dim(a)} no cabe en ${r}x${c}.`,l);return mat(r,c,a.d.slice())}],
 cumsum:[1,1,a=>{const n=a.r==1?a.c:a.r;let s=0;return mat(a.r,a.c,a.d.map((x,i)=>s=(i%n?s:0)+x))}],
 sort:[1,1,a=>{const n=a.r==1?a.c:a.r,d=[];for(let i=0;i<a.d.length;i+=n)d.push(...a.d.slice(i,i+n).sort((x,y)=>x-y));return mat(a.r,a.c,d)}],
 find:[1,1,a=>{const d=a.d.flatMap((x,i)=>x?[i+1]:[]);return a.r==1&&a.c!=1?mat(1,d.length,d):mat(d.length,1,d)}],
 cat:[1,99,(q,...x)=>{const l=x.pop(),k=esc(q,l,'cat');if(k!=1&&k!=2)throw new E(Tx('cat aquí solo junta en filas (1) o en columnas (2).'),l);return pega(x.filter(Boolean),k==2,l)}],
 blkdiag:[1,99,(...x)=>{x.pop();x=x.filter(Boolean);const r=x.reduce((s,a)=>s+a.r,0),c=x.reduce((s,a)=>s+a.c,0),d=Array(r*c).fill(0);let i=0,j=0;for(const a of x){a.d.forEach((v,k)=>d[(j+Math.floor(k/a.r))*r+i+k%a.r]=v);i+=a.r;j+=a.c}return mat(r,c,d)}],
 power:u2((x,y)=>x**y,'power'),times:u2((x,y)=>x*y,'times'),double:u1(x=>x),logical:[1,1,a=>LO(a.d.map(x=>+!!x),a)],
 wrapToPi:u1(aPi),angdiff:[1,2,(a,b,l)=>{if(b)return op2(a,b,(x,y)=>aPi(y-x),'angdiff',l);const d=a.d.slice(1).map((x,i)=>aPi(x-a.d[i]));return a.r==1?mat(1,d.length,d):mat(d.length,1,d)}],
 num2str:[1,2,a=>a.t=='s'?a:txt(a.d.map(x=>+x.toFixed(4)).join('  '))],mat2str:[1,2,a=>a.t=='s'?a:txt(a.d.length==1?''+a.d[0]:'['+[...Array(a.r)].map((_,i)=>[...Array(a.c)].map((_,j)=>a.d[j*a.r+i]).join(' ')).join(';')+']')],
 sprintf:[1,99,(a)=>a.t=='s'?a:txt('')],
 pi:[0,0,()=>num(Math.PI)],eps:[0,0,()=>num(2**-52)],Inf:[0,0,()=>num(Infinity)],inf:[0,0,()=>num(Infinity)],NaN:[0,0,()=>num(NaN)],true:[0,0,()=>LO([1],num(1))],false:[0,0,()=>LO([0],num(0))],
 horzcat:[0,99,(...x)=>{const l=x.pop();return pega(x.filter(Boolean),true,l)}],vertcat:[0,99,(...x)=>{const l=x.pop();return pega(x.filter(Boolean),false,l)}]};
const MUDO=['disp','fprintf','display','warning','figure','plot3','grid','tic','toc'];
const TEXTO=['num2str','mat2str','sprintf'],txt=v=>({t:'s',v,r:1,c:v.length,d:[...v]});
const CELDA=['size','length','numel','isempty','transpose'];
const cierto=(a,l)=>{vale(a,l);return a.d.length>0&&a.d.every(x=>x!=0)};
/* fich: {nombre: texto}. La primera función de cada fichero se puede llamar por el nombre del fichero. */
function crea(fich){const arb={},cache=f=>{if(!(f in arb)){try{arb[f]=parse(fich[f])}catch(e){if(!(e instanceof E))throw e;arb[f]=e}}if(arb[f]instanceof E)throw Object.assign(new E(arb[f].message,arb[f].linea),{fichero:f});return arb[f]};
 let pasos=0,prof=0;
 function busca(n,f){if(f){const x=cache(f).find(g=>g.n==n);if(x)return[x,f]}if(Object.hasOwn(fich,n))return[cache(n)[0],n];return null}
 function llama(n,args,nout,l,f){
  const u=busca(n,f);if(u)return corre(u[0],args,nout,l,u[1]);
  if(Object.hasOwn(FN,n)){const[a,b,g]=FN[n];if(args.length>b)throw new E(Tx`${n} admite ${b} ${b==1?Tx('dato'):Tx('datos')} como mucho, y le has pasado ${args.length}.`,l);if(args.length<a)throw new E(Tx`A ${n} le faltan datos: necesita ${a}.`,l);
   if(nout>1){if((n=='max'||n=='min')&&nout==2&&args.length==1){const v=args[0].d,m=Math[n](...v);return[num(m),num(v.indexOf(m)+1)]}if(n=='size'&&nout==2)return[num(args[0].r),num(args[0].c)];throw new E(Tx`${n} devuelve un solo resultado, y le pides ${nout}.`+(n=='rot2euler'?Tx(' Escribe: orientacionEulerTCP = rot2euler(R).'):''),l)}
   if(!CELDA.includes(n)&&!TEXTO.includes(n))args.forEach(x=>vale(x,l,Tx('En ')+n));while(args.length<b&&b<50)args.push(undefined);return[g(...args,l)]}
  if(MUDO.includes(n))return[];
  throw new E(Tx`No existe la variable o función «${n}». Revisa si está bien escrita (mayúsculas incluidas) o si la usas antes de crearla. Si es una función de MATLAB, puede que este editor no la tenga.`,l)}
 function corre(F,args,nout,l,f){if(args.length>F.p.length)throw new E(Tx`Le pasas ${args.length} datos a ${F.n}, y solo admite ${F.p.length}.`,l);if(nout>F.out.length&&nout>1)throw new E(Tx`Le pides ${nout} salidas a ${F.n}, y solo tiene ${F.out.length}.`,l);
  if(++prof>60)throw new E(Tx`${F.n} se llama a sí misma sin parar.`,l);const V=Object.create(null);args.forEach((a,i)=>V[F.p[i]]=a);V.nargin=num(args.length);
  try{bloque(F.b,V,f)}catch(e){prof--;if(e instanceof E&&!e.fichero)e.fichero=f;throw e}prof--;
  return F.out.slice(0,Math.max(1,nout)).map((o,i)=>{if(!V[o]){if(i==0&&nout==0)return;throw Object.assign(new E(Tx`La función ${F.n} termina sin dar valor a «${o}».`,F.l),{fichero:f})}return V[o]})}
 function bloque(B,V,f){for(const s of B){if(++pasos>400000)throw new E(Tx('El código no termina nunca. Revisa los bucles.'),s.l);let r;
  switch(s.k){
   case'exp':{const e=s.e;if(e.k=='id'&&V[e.v])break;if(e.k=='id'||e.k=='ind')multi(e,V,f,0);else ev(e,V,f);break}
   case'asig':{if(s.o.length==1&&s.o[0].k=='ind'&&s.e.k=='mat'&&!s.e.f.length){quita(s.o[0],V,f)}else if(s.o.length==1){const v=ev(s.e,V,f);pon(s.o[0],v,V,f)}else{const r=multi(s.e,V,f,s.o.length);s.o.forEach((o,i)=>o&&pon(o,r[i],V,f))}break}
   case'if':{let h=false;for(const[c,b]of s.r)if(cierto(ev(c,V,f),s.l)){h=true;r=bloque(b,V,f);break}if(!h&&s.no)r=bloque(s.no,V,f);if(r)return r;break}
   case'sw':{const x=ev(s.c,V,f),igual=y=>y.t=='c'?y.d.some(igual):x.t=='s'||y.t=='s'?x.t==y.t&&x.v===y.v:y.d.length>0&&vale(y,s.l).d[0]===vale(x,s.l).d[0];let b=s.no;for(const[v,q]of s.r)if(igual(ev(v,V,f))){b=q;break}if(b&&(r=bloque(b,V,f)))return r;break}
   case'while':while(cierto(ev(s.c,V,f),s.l)){if(++pasos>400000)throw new E(Tx('El while no termina nunca.'),s.l);r=bloque(s.b,V,f);if(r=='break')break;if(r=='return')return r}break;
   case'for':{const e=ev(s.e,V,f);for(let j=0;j<(e.d.length?e.c:0);j++){V[s.v]=e.t=='c'?cel(e.r,1,e.d.slice(j*e.r,j*e.r+e.r)):mat(e.r,1,e.d.slice(j*e.r,j*e.r+e.r));r=bloque(s.b,V,f);if(r=='break')break;if(r=='return')return r}break}
   case'return':case'break':case'continue':return s.k}}}
 function multi(e,V,f,n){if((e.k=='id'||e.k=='ind'&&e.a.k=='id')&&n==0){const m=e.k=='id'?e.v:e.a.v;if(MUDO.includes(m)&&!V[m])return[]}if(e.k=='id'&&!V[e.v])return llama(e.v,[],n,e.l,f);if(e.k=='ind'&&e.a.k=='id'){const h=V[e.a.v];if(!h)return llama(e.a.v,e.x.map(x=>ev(x,V,f)),n,e.l,f);if(h.t=='f')return aplica(h,e.x.map(x=>ev(x,V,f)),n,e.l,f)}
  if(n>1)throw new E(Tx`Le pides ${n} resultados a algo que solo da uno.`,e.l);return[ev(e,V,f)]}
 const aplica=(h,a,n,l,f)=>{if(h.n)return llama(h.n,a,n,l,h.f);const V=Object.assign(Object.create(null),h.V);h.p.forEach((p,i)=>{if(a[i])V[p]=a[i]});return multi(h.e,V,h.f,n)};
 function ind(x,V,f,A,pos,tot){if(x.k=='todo')return null;const F_=V['#fin'];V['#fin']=A?(tot==1?A.d.length:pos==0?A.r:A.c):undefined;const v=ev(x,V,f);V['#fin']=F_;vale(v,x.l,Tx('En el índice'));
  if(v.lo){if(v.d.length>A.d.length&&v.d.slice(A.d.length).some(k=>k))throw new E(Tx`Ese filtro tiene ${v.d.length} valores y aquí solo hay ${A.d.length}.`,x.l);const s=v.d.flatMap((k,i)=>k?[i+1]:[]);return v.r==1&&v.c!=1?mat(1,s.length,s):mat(s.length,1,s)}
  v.d.forEach(k=>{if(!(k>=1)||k%1)throw new E(Tx`Un índice vale ${+k.toFixed(4)}, y en MATLAB se cuenta desde 1.`,x.l)});return v}
 function saca(A,xs,V,f,l,n){if(A.t!='m'&&A.t!='c')throw new E(Tx('Eso no se puede indexar.'),l);const mk=(r,c,d)=>({t:A.t,r,c,d}),fuera=t=>{throw new E(Tx`Pides ${t} de ${n?`«${n}»`:Tx('algo')}, que mide ${dim(A)}.`,l)};
  if(xs.length==1){const I=ind(xs[0],V,f,A,0,1);if(!I)return mk(A.d.length,1,A.d.slice());const d=I.d.map(k=>k>A.d.length?fuera(Tx('el elemento ')+k):A.d[k-1]);return I.r==1&&I.c==1?mk(1,1,d):(I.r==1||I.c==1)&&(A.r==1||A.c==1)?(A.r==1?mk(1,d.length,d):mk(d.length,1,d)):mk(I.r,I.c,d)}
  if(xs.length!=2)throw new E(Tx('Solo se admiten uno o dos índices.'),l);
  const I=ind(xs[0],V,f,A,0,2),J=ind(xs[1],V,f,A,1,2),R=I?I.d:[...Array(A.r)].map((_,i)=>i+1),C=J?J.d:[...Array(A.c)].map((_,i)=>i+1),d=[];
  for(const c of C)for(const r of R){if(r>A.r)fuera(Tx('la fila ')+r);if(c>A.c)fuera(Tx('la columna ')+c);d.push(A.d[(c-1)*A.r+r-1])}return mk(R.length,C.length,d)}
 function mete(A,xs,v,V,f,l){const nul=A.t=='c'?()=>mat(0,0,[]):()=>0;let{r,c}=A,d=A.d.slice();const crece=(R,C)=>{if(R<=r&&C<=c)return;const nr=Math.max(r,R),nc=Math.max(c,C),q=Array.from({length:nr*nc},nul);for(let j=0;j<c;j++)for(let i=0;i<r;i++)q[j*nr+i]=d[j*r+i];d=q;r=nr;c=nc};
  if(xs.length==1){const I=ind(xs[0],V,f,A,0,1),K=I?I.d:d.map((_,i)=>i+1);if(v.d.length!=1&&v.d.length!=K.length)throw new E(Tx`Quieres meter ${v.d.length} valores en ${K.length} huecos.`,l);const m=Math.max(0,...K);if(m>d.length){if(r>1&&c>1)throw new E(Tx`El índice ${m} se sale de la matriz de ${dim(A)}.`,l);c==1&&r>1?crece(m,1):crece(1,m)}K.forEach((k,i)=>d[k-1]=v.d[v.d.length==1?0:i]);return{t:A.t,r,c,d}}
  if(xs.length!=2)throw new E(Tx('Solo se admiten uno o dos índices.'),l);
  const I=ind(xs[0],V,f,A,0,2),J=ind(xs[1],V,f,A,1,2),nJ=J?J.d.length:c||v.c,nI=I?I.d.length:r||(v.d.length/Math.max(1,nJ)),R=I?I.d:[...Array(nI)].map((_,i)=>i+1),C=J?J.d:[...Array(nJ)].map((_,i)=>i+1);
  if(v.d.length!=1&&!(v.d.length==nI*nJ&&(v.r==nI||nI==1||nJ==1)))throw new E(Tx`No cabe: el hueco es de ${nI}x${nJ} y le metes algo de ${dim(v)}.`,l);
  crece(Math.max(0,...R),Math.max(0,...C));let n=0;for(const k of C)for(const i of R)d[(k-1)*r+i-1]=v.d[v.d.length==1?0:n++];return{t:A.t,r,c,d}}
 /* a(2) = [] borra elementos; A(:,2) = [], filas o columnas enteras */
 function quita(o,V,f){const A=o.a.k=='id'?V[o.a.v]:ev(o.a,V,f),l=o.l,x=o.x;if(!A)throw new E(Tx('No puedes borrar elementos de algo que todavía no existe.'),l);
  const I=x.map((q,i)=>ind(q,V,f,A,i,x.length)),mide=x.length==1?[A.d.length]:[A.r,A.c],fuera=I.map(q=>new Set(q?q.d:[]));I.forEach((q,i)=>q&&q.d.forEach(k=>{if(k>mide[i])throw new E(Tx`No puedes borrar el elemento ${k}: solo hay ${mide[i]}.`,l)}));
  let r,c,d;if(x.length==1){if(!I[0])[r,c,d]=[0,0,[]];else{d=A.d.filter((_,i)=>!fuera[0].has(i+1));[r,c]=A.c==1&&A.r!=1?[d.length,1]:[1,d.length]}}
  else if(x.length==2&&(!I[0]||!I[1])){const col=!I[0],q=I[col?1:0];d=A.d.filter((_,i)=>q?!fuera[col?1:0].has((col?Math.floor(i/A.r):i%A.r)+1):false);const n=q?fuera[col?1:0].size:mide[col?1:0];[r,c]=col?[A.r,A.c-n]:[A.r-n,A.c]}
  else throw new E(Tx('Solo se pueden borrar filas o columnas enteras: A(2,:) = [] o A(:,2) = [].'),l);
  pon(o.a,{t:A.t,r,c,d},V,f)}
 function pon(o,v,V,f){if(!v)throw new E(Tx('A la derecha del «=» no hay ningún resultado.'),o.l);
  if(o.k=='id'){V[o.v]=v;return}
  const B=o.a.k=='id'?V[o.a.v]:ev(o.a,V,f);
  if(o.k=='lla'){const A=B||cel(0,0,[]);if(A.t!='c'){if(A.d.length)throw new E(Tx('Usas llaves { } con algo que no es una celda.'),o.l)}pon(o.a,mete(A.t=='c'?A:cel(0,0,[]),o.x,{d:[v],r:1,c:1},V,f,o.l),V,f)}
  else{const A=B||mat(0,0,[]);if(A.t=='c'&&v.t!='c')throw new E(Tx('Para guardar una matriz en una celda usa llaves: T{1} = ...'),o.l);if(A.t=='m')vale(v,o.l);pon(o.a,mete(A,o.x,v,V,f,o.l),V,f)}}
 function ev(e,V,f){if(++pasos>2e6)throw new E(Tx('El código tarda demasiado.'),e.l);
  switch(e.k){
   case'num':return num(e.v);case'str':return{t:'s',v:e.v,r:1,c:e.v.length,d:[...e.v]};case'par':return ev(e.e,V,f);
   case'fin':if(V['#fin']===undefined)throw new E(Tx('«end» solo vale dentro de un índice.'),e.l);return num(V['#fin']);
   case'todo':throw new E(Tx('No esperaba «:» aquí.'),e.l);
   case'id':case'ind':{if(e.k=='id'&&V[e.v])return V[e.v];
    if(e.k=='ind'){const A=e.a.k=='id'?V[e.a.v]:ev(e.a,V,f);if(A&&A.t!='f')return saca(A,e.x,V,f,e.l,e.a.v);if(A)return aplica(A,e.x.map(x=>ev(x,V,f)),1,e.l,f)[0]}
    const r=multi(e,V,f,1)[0];if(!r)throw new E(Tx('Esa función no devuelve nada.'),e.l);return r}
   case'lla':{const A=ev(e.a,V,f);if(A.t!='c')throw new E(Tx('Usas llaves { } con algo que no es una celda.'),e.l);const r=saca(A,e.x,V,f,e.l,e.a.v);if(r.d.length!=1)throw new E(Tx('Con llaves saca las celdas de una en una.'),e.l);return r.d[0]}
   case'tr':return tras_(ev(e.a,V,f));
   case'un':{const a=vale(ev(e.a,V,f),e.l);if(e.o=='+')return a;const s=mat(a.r,a.c,a.d.map(e.o=='-'?x=>-x:x=>+!x));if(e.o=='~')s.lo=true;return s}
   case'bin':{const o=e.o;if(o=='&&'||o=='||'){const a=cierto(ev(e.a,V,f),e.l);return num(+(o=='&&'?a&&cierto(ev(e.b,V,f),e.l):a||cierto(ev(e.b,V,f),e.l)))}
    const a=ev(e.a,V,f),b=ev(e.b,V,f);if(o=='*')return prod(a,b,e.l);
    if(o=='/'){vale(a,e.l);vale(b,e.l);return b.d.length==1?op2(a,b,(x,y)=>x/y,o,e.l):prod(a,inv(b,e.l),e.l)}
    if(o=='\\')return prod(inv(vale(a,e.l),e.l),b,e.l);
    if(o=='^'){vale(a,e.l);vale(b,e.l);if(a.d.length==1&&b.d.length==1)return num(a.d[0]**b.d[0]);if(a.r!=a.c||b.d.length!=1||b.d[0]%1)throw new E(Tx('Con vectores usa «.^» en vez de «^».'),e.l);let n=b.d[0],m=n<0?inv(a,e.l):a,r=FN.eye[2](num(a.r));for(n=Math.min(200,Math.abs(n));n--;)r=prod(r,m,e.l);return r}
    const s=op2(a,b,BIN[o],o,e.l);if(!/^[-+.]/.test(o))s.lo=true;return s}
   case'ran':{const a=esc(ev(e.a,V,f),e.l,Tx('El rango')),p=e.p?esc(ev(e.p,V,f),e.l,Tx('El rango')):1,b=esc(ev(e.b,V,f),e.l,Tx('El rango')),d=[];const n=Math.floor((b-a)/p+1e-10);if(n>1e5)throw new E(Tx('Ese rango es demasiado largo.'),e.l);for(let i=0;i<=n;i++)d.push(a+i*p);return mat(1,d.length,d)}
   case'mat':{const m=e.f.map(r=>r.map(x=>ev(x,V,f)));if(m.length==1&&m[0].some(x=>x.t=='s'))return txt(m[0].map(x=>x.t=='s'?x.v:vale(x,e.l,Tx('Dentro de los corchetes')).d.map(k=>String.fromCharCode(k)).join('')).join(''));
    const s=pega(m.map((r,i)=>pega(r.map((x,j)=>vale(x,e.f[i][j].l,Tx('Dentro de los corchetes'))),true,e.l)),false,e.l);if(m.length&&m.flat().every(x=>x.lo))s.lo=true;return s}
   case'cel':{const r=e.f.length,c=r?e.f[0].length:0,d=[];e.f.forEach(x=>{if(x.length!=c)throw new E(Tx('Las filas de la celda no son iguales.'),e.l)});for(let j=0;j<c;j++)for(let i=0;i<r;i++)d.push(ev(e.f[i][j],V,f));return cel(r,c,d)}
   case'ref':return{t:'f',n:e.v,f};case'anon':return{t:'f',p:e.p,e:e.e,V:{...V},f}}}
 return(n,args,nout)=>{pasos=0;prof=0;return corre(cache(n)[0],args,nout,1,n)}}
return{crea,mat,E,dim}})();

/* ---------- aprender: tres pestañas de estudio (directa, jacobiana e inversa) para resolver problemas a mano ----------
   Los robots van aquí por su tabla DH, escrita con letras. De ella salen el dibujo, las cuentas con números y las comprobaciones de pruebas/aprende.js */
const G=Math.PI/180,red=v=>Math.abs(v)<1e-9?0:v,cosd=a=>red(Math.cos(a*G)),sind=a=>red(Math.sin(a*G));
const mas=(a,b,k=1)=>a.map((v,i)=>v+k*b[i]),por=(a,k)=>a.map(v=>v*k),punto=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]].map(red),largo=a=>Math.hypot(...a),uni=a=>por(a,1/(largo(a)||1));
const mulM=(A,B)=>A.map(f=>B[0].map((_,j)=>red(f.reduce((s,v,k)=>s+v*B[k][j],0)))),colM=(A,j)=>[0,1,2].map(i=>A[i][j]),I4=()=>[0,1,2,3].map(i=>[0,1,2,3].map(j=>+(i==j)));
const rot=(e,a)=>{const c=cosd(a),s=sind(a);return e=='x'?[[1,0,0,0],[0,c,-s,0],[0,s,c,0],[0,0,0,1]]:e=='y'?[[c,0,s,0],[0,1,0,0],[-s,0,c,0],[0,0,0,1]]:[[c,-s,0,0],[s,c,0,0],[0,0,1,0],[0,0,0,1]]},tra=(x,y,z)=>[[1,0,0,x],[0,1,0,y],[0,0,1,z],[0,0,0,1]];
const invT=T=>{const R=[0,1,2].map(i=>[0,1,2].map(j=>T[j][i])),p=colM(T,3);return[...R.map(f=>[...f,red(-punto(f,p))]),[0,0,0,1]]};

/* expresiones con letras: q1, l1, s1 (seno de q1), c12 (coseno de q1+q2), + - * y paréntesis */
const trozos=s=>s.match(/[a-zA-Z]+\d*|\d+(\.\d+)?|[-+*()]/g)||[];
function vale(s,e){const t=trozos(s);let i=0;const at=()=>{const x=t[i++];if(x=='('){const v=su();i++;return v}if(x=='-')return-at();if(/^\d/.test(x))return+x;if(e.def?.[x])return vale(e.def[x],e);const m=/^([a-z])(\d+)$/.exec(x);if(!m)throw Error('letra '+x);const n=[...m[2]].map(Number);return m[1]=='l'?e.l[n[0]-1]:m[1]=='q'?e.q[n[0]-1]:(m[1]=='s'?sind:cosd)(n.reduce((a,k)=>a+e.q[k-1],0))},pr=()=>{let v=at();while(t[i]=='*'){i++;v*=at()}return v},su=()=>{let v=pr();while(t[i]=='+'||t[i]=='-')v+=t[i++]=='+'?pr():-pr();return v};return red(su())}
const pinta1=(s,gr)=>trozos(s).map((x,i,t)=>{if(x=='*')return'·';if(x=='-')return i&&t[i-1]!='('?' − ':'−';if(x=='+')return' + ';if(/^\d/.test(x))return x+(gr&&x!='0'?'°':'');const m=/^([a-zA-Z]+)(\d+)$/.exec(x);return m?`<i>${m[1]=='l'?'ℓ':m[1]}</i><sub>${m[2]}</sub>`:x=='('||x==')'?x:`<i>${x}</i>`}).join('').replace(/·(?=[(<])/g,'\u2009');
/* un número como se deja en el papel: entero, medio, o con raíz de 2 o de 3 */
function num(v){v=red(v);const s=v<0?'−':'',a=Math.abs(v);for(const[r,t]of[[1,''],[Math.SQRT2,'√2'],[Math.sqrt(3),'√3']])for(const d of[1,2]){const k=a/r*d,n=Math.round(k);if(Math.abs(k-n)<1e-7&&n<1e4)return n==0?'0':s+(t?(n==1?'':n)+t:n)+(d==2?'/2':'')}return s+a.toFixed(2)}
const vec=v=>`(${v.map(num).join(', ')})`;
/* matriz con corchetes. cls: clase de cada columna; pinta: cómo se escribe cada casilla */
const mat=(F,p=num,cls=[])=>`<span class="mx"><table>${F.map(f=>`<tr>${f.map((v,j)=>`<td class="${cls[j]||''}">${p(v)}</td>`).join('')}</tr>`).join('')}</table></span>`,RGBO=['cx','cy','cz','co'],ec=(...x)=>`<div class="ec">${x.join('')}</div>`,letr=t=>`<span class="nom">${t}</span>`;

/* los robots. dh: θ, d, a, α. T: tipo de cada articulación. q: posición del ejemplo con números; q0: la del dibujo de los ejes. u: hacia arriba; h: hacia dónde mira la cámara cuando a = 0 */
const RB={
 rr:{T:'RR',l:[2,1],dh:[['q1','0','l1','0'],['q2','0','l2','0']],q:[90,-90],q0:[20,40],a:-90,e:90,
  p:['l1*c1+l2*c12','l1*s1+l2*s12','0'],J:[['-l1*s1-l2*s12','l1*c1+l2*c12','0','0','0','1'],['-l2*s12','l2*c12','0','0','0','1']]},
 codo:{T:'RRR',l:[1,1,1],dh:[['q1+90','l1','0','90'],['q2','0','l2','0'],['q3','0','l3','0']],q:[90,0,90],q0:[0,0,0],a:32,e:22,def:{r:'l2*c2+l3*c23'},
  p:['-s1*r','c1*r','l1+l2*s2+l3*s23'],J:[['-c1*r','-s1*r','0','0','0','1'],['s1*(l2*s2+l3*s23)','-c1*(l2*s2+l3*s23)','r','c1','s1','0'],['s1*l3*s23','-c1*l3*s23','l3*c23','c1','s1','0']]},
 cil:{T:'RPP',l:[1,1,1],dh:[['q1','l1','0','0'],['0','l2+q2','0','-90'],['0','l3+q3','0','0']],q:[90,1,1],q0:[0,0,0],a:32,e:22,
  p:['-s1*(l3+q3)','c1*(l3+q3)','l1+l2+q2'],J:[['-c1*(l3+q3)','-s1*(l3+q3)','0','0','0','1'],['0','0','1','0','0','0'],['-s1','c1','0','0','0','0']]},
 esf:{T:'RRP',l:[1],dh:[['q1','l1','0','-90'],['q2-90','0','0','-90'],['0','q3','0','0']],q:[90,0,2],q0:[0,0,1.6],a:-58,e:20,
  p:['c1*c2*q3','s1*c2*q3','l1-s2*q3'],J:[['-s1*c2*q3','c1*c2*q3','0','0','0','1'],['-c1*s2*q3','-s1*s2*q3','-c2*q3','-s1','c1','0'],['c1*c2','s1*c2','-s2','0','0','0']]},
 scara:{T:'RRPR',l:[119,105,75,72],dh:[['q1','l1','l2','0'],['q2','0','l3','180'],['0','l4+q3','0','0'],['q4','0','0','0']],q:[45,-45,0,0],q0:[0,0,0,0],a:-62,e:24,
  p:['l2*c1+l3*c12','l2*s1+l3*s12','l1-l4-q3'],J:[['-l2*s1-l3*s12','l2*c1+l3*c12','0','0','0','1'],['-l3*s12','l3*c12','0','0','0','1'],['0','0','-1','0','0','0'],['0','0','0','0','0','-1']]},
 rprp:{T:'RPRP',l:[1,1,1,1],dh:[['q1','l1','0','0'],['0','l2+q2','l3','90'],['q3+90','0','0','90'],['0','l4+q4','0','0']],q:[90,1,-90,1],q0:[0,0,0,0],u:[-1,0,0],h:[0,0,1],a:-60,e:24,def:{L:'l4+q4',r:'l3+L*c3'},
  p:['r*c1','r*s1','l1+l2+q2+L*s3'],J:[['-r*s1','r*c1','0','0','0','1'],['0','0','1','0','0','0'],['-L*s3*c1','-L*s3*s1','L*c3','s1','-c1','0'],['c3*c1','c3*s1','s3','0','0','0']]},
 prpr:{T:'PRPR',l:[1,1,1,1,1,1],lad:{0:-1,2:-1},dh:[['0','l1+q1','l2','90'],['q2+90','l3','0','0'],['0','l4+q3','l5','0'],['q4','0','l6','0']],q:[1,-90,1,90],q0:[0,0,0,0],u:[0,1,0],h:[0,0,1],a:-60,e:24,
  p:['l2-l5*s2-l6*s24','-l3-l4-q3','l1+q1+l5*c2+l6*c24'],J:[['0','0','1','0','0','0'],['-l5*c2-l6*c24','0','-l5*s2-l6*s24','0','-1','0'],['0','-1','0','0','0','0'],['-l6*c24','0','-l6*s24','0','-1','0']]},
 rpr:{T:'RPR',l:[1,1,1,1],dh:[['q1','l1','0','0'],['0','l2+q2','l3','90'],['q3','0','l4','0']],q:[90,1,90],q0:[0,0,0],u:[-1,0,0],h:[0,0,1],a:-60,e:24,def:{r:'l3+l4*c3'},
  p:['r*c1','r*s1','l1+l2+q2+l4*s3'],J:[['-r*s1','r*c1','0','0','0','1'],['0','0','1','0','0','0'],['-l4*s3*c1','-l4*s3*s1','l4*c3','s1','-c1','0']]},
 mun:{T:'RRR',l:[1,1],dh:[['q1+180','l1','0','-90'],['q2-90','0','0','90'],['q3','l2','0','0']],q:[90,0,90],q0:[0,0,0],a:-62,e:22,p:['l2*c1*c2','l2*s1*c2','l1+l2*s2'],
  R:[['s1*s3-c1*s2*c3','s1*c3+c1*s2*s3','c1*c2'],['-c1*s3-s1*s2*c3','-c1*c3+s1*s2*s3','s1*c2'],['c2*c3','-c2*s3','s2']]},
 /* los de «Practica tú» */
 prr:{T:'PRR',l:[1,1,1],dh:[['0','l1+q1','0','0'],['q2','0','l2','0'],['q3','0','l3','0']],q:[1,90,-90],q0:[0,0,0],a:-62,e:24,
  p:['l2*c2+l3*c23','l2*s2+l3*s23','l1+q1'],J:[['0','0','1','0','0','0'],['-l2*s2-l3*s23','l2*c2+l3*c23','0','0','0','1'],['-l3*s23','l3*c23','0','0','0','1']]},
 pol:{T:'RPR',l:[1,1,1],dh:[['q1+90','l1','0','90'],['90','l2+q2','0','-90'],['q3-90','0','l3','0']],q:[90,1,90],q0:[0,0,0],a:-62,e:22,def:{r:'l2+q2+l3*c3'},
  p:['r*c1','r*s1','l1+l3*s3'],J:[['-r*s1','r*c1','0','0','0','1'],['c1','s1','0','0','0','0'],['-l3*s3*c1','-l3*s3*s1','l3*c3','s1','-c1','0']]},
 tum:{T:'PRPR',l:[1,1,1,1],dh:[['0','l1+q1','0','0'],['q2+90','l2','0','90'],['0','l3+q3','0','-90'],['q4-90','0','l4','0']],q:[1,90,1,-90],q0:[0,0,0,0],u:[-1,0,0],h:[0,0,1],a:-60,e:24,def:{L:'l3+q3'},
  p:['L*c2+l4*c24','L*s2+l4*s24','l1+q1+l2'],J:[['0','0','1','0','0','0'],['-L*s2-l4*s24','L*c2+l4*c24','0','0','0','1'],['c2','s2','0','0','0','0'],['-l4*s24','l4*c24','0','0','0','1']]}};
const ent=(r,q)=>({q,l:r.l,def:r.def}),filaN=(r,i,q)=>r.dh[i].map(s=>vale(s,ent(r,q))),Adh=([t,d,a,al])=>mulM(mulM(rot('z',t),tra(0,0,d)),mulM(tra(a,0,0),rot('x',al)));
/* sistemas 0..n en la base, y la jacobiana geométrica por la regla z × (p − o) */
const SR=(r,q)=>{const S=[I4()];r.dh.forEach((_,i)=>S.push(mulM(S[i],Adh(filaN(r,i,q)))));return S};
const jacN=(r,q)=>{const S=SR(r,q),p=colM(S.at(-1),3);return[...r.T].map((t,i)=>{const z=colM(S[i],2),o=colM(S[i],3);return t=='P'?[...z,0,0,0]:[...cruz(z,mas(p,o,-1)),...z]})};

/* ---------- dibujo en 3D con SVG: caras ordenadas de lejos a cerca y, encima, ejes, flechas y letras ---------- */
const sub=(a,n)=>`${a}<tspan dy="3.5" font-size="10">${n}</tspan>`,cota=s=>trozos(s).map((x,i,t)=>{const m=/^([a-z])(\d)$/.exec(x);return m?`${m[1]=='l'?'ℓ':'q'}<tspan dy="3.5" font-size="10">${m[2]}</tspan>${i<t.length-1?'<tspan dy="-3.5">\u200a</tspan>':''}`:x}).join('');
/* si una letra cae encima de otra, la segunda se aparta lo justo. El ancho se calcula por el número de letras */
function separa(svg,W,H){const ya=[];return svg.replace(/(<text class="[^"]*" x=")([-\d.]+)(" y=")([-\d.]+)("[^>]*>)([^]*?)<\/text>/g,(m,a,x,b,y,c,t)=>{x=+x;y=+y;const sb=/font-size/.test(t),w=(t.replace(/<tspan[^>]*font-size[^>]*>[^<]*<\/tspan>/g,s=>{const n=s.replace(/<[^>]*>/g,'').length;return'i'.repeat(Math.round(n*.7))}).replace(/<[^>]*>|\u200a/g,'').length*8+2)/2,
  pisa=(X,Y)=>ya.some(([p,q,v,s])=>Math.abs(X-p)<w+v-1&&Math.abs(Y-q)<(sb||s?15:12)),cabe=(X,Y)=>X>w&&X<W-w&&Y>12&&Y<H-4;let X=x,Y=y;
  if(pisa(x,y))busca:for(const r of[9,13,17,21,26,32])for(const g of[0,180,90,270,35,145,215,325]){const p=x+r*1.15*cosd(g),q=y+r*sind(g);if(cabe(p,q)&&!pisa(p,q)){X=+p.toFixed(1);Y=+q.toFixed(1);break busca}}
  ya.push([X,Y,w,sb]);return a+X+b+Y+c+t+'</text>'})}
function lienzo({u=[0,0,1],h=[1,0,0],a,e},W,H,min=0){const k=cruz(u,h),ho=mas(por(h,cosd(a)),k,sind(a)),der=cruz(u,ho),cam=mas(por(ho,cosd(e)),u,sind(e)),arr=cruz(cam,der),caras=[],enc=[],P=[],pr=p=>[punto(p,der),-punto(p,arr)],ve=p=>(P.push(pr(p)),p);
 const luz=uni(mas(mas(cam,u,.9),der,-.5)),cara=(ps,c,n)=>{if(punto(n,cam)<=1e-6)return;ps.forEach(ve);caras.push({z:Math.max(...ps.map(p=>punto(p,cam)))*.35+ps.reduce((s,p)=>s+punto(p,cam),0)/ps.length*.65,ps,c,l:.62+.38*Math.max(0,punto(n,luz))})};
 const lados=d=>{const z=uni(d),x=uni(cruz(Math.abs(z[0])<.9?[1,0,0]:[0,1,0],z));return[x,cruz(z,x),z]};
 const L={u,cam,der,ve,pr,
  prisma(A,B,w,c,n=4){const d=mas(B,A,-1);if(largo(d)<1e-6)return;const[x,y,z]=lados(d),m=n==4?Math.max(1,Math.round(largo(d)/(w*3))):1,pt=(Q,i)=>{const t=(i+.5)*2*Math.PI/n;return mas(mas(Q,x,w*Math.cos(t)),y,w*Math.sin(t))};
   for(let s=0;s<m;s++){const a0=mas(A,d,s/m),b0=mas(A,d,(s+1)/m);for(let i=0;i<n;i++){const t=(i+1)*2*Math.PI/n;cara([pt(a0,i),pt(a0,i+1),pt(b0,i+1),pt(b0,i)],c,mas(por(x,Math.cos(t)),y,Math.sin(t)))}}
   cara([...Array(n).keys()].map(i=>pt(B,i)),c,z);cara([...Array(n).keys()].map(i=>pt(A,i)),c,por(z,-1))},
  poli(ps,c,n){cara(ps,c,n);cara(ps,c,por(n,-1))},
  linea(A,B,cl,ex=''){ve(A);ve(B);enc.push(q=>{const a=q(A),b=q(B);return`<path class="${cl}" d="M${a}L${b}" ${ex}/>`})},
  flecha(A,B,cl,t='',g=2.4,al=11){ve(A);ve(B);enc.push(q=>{const a=q(A),b=q(B),d=[b[0]-a[0],b[1]-a[1]],n=Math.hypot(...d);if(n<5){return`<g class="${cl}"><circle cx="${a[0]}" cy="${a[1]}" r="5.5" fill="var(--bg)" stroke="var(--c)" stroke-width="2"/><circle cx="${a[0]}" cy="${a[1]}" r="1.8" fill="var(--c)"/></g>`+(t?`<text class="${cl}" x="${a[0]-13}" y="${a[1]+17}">${t}</text>`:'')}const w=d.map(v=>v/n),f=Math.min(9,n*.45),c=[b[0]-w[0]*f,b[1]-w[1]*f];return`<g class="${cl}"><path d="M${a}L${c}" stroke="var(--c)" stroke-width="${g}" fill="none"/><path d="M${b}L${c[0]-w[1]*f*.45},${c[1]+w[0]*f*.45}L${c[0]+w[1]*f*.45},${c[1]-w[0]*f*.45}Z" fill="var(--c)"/></g>`+(t?`<text class="${cl}" x="${b[0]+w[0]*al}" y="${b[1]+w[1]*al+4}">${t}</text>`:'')})},
  arco(O,z,r,t,desde=0){const[x,y]=lados(z);/* la x del arco mira a la cámara, para que se vea la flecha */const v=mas(cam,por(z,punto(cam,z)),-1),x2=largo(v)>.05?uni(v):x,y2=cruz(z,x2),ps=[];for(let g=-60;g<=190;g+=10)ps.push(ve(mas(mas(O,x2,r*cosd(g+desde)),y2,r*sind(g+desde))));enc.push(q=>{const s=ps.map(q),b=s.at(-1),a=s.at(-3),d=[b[0]-a[0],b[1]-a[1]],n=Math.hypot(...d)||1,w=d.map(v=>v/n);return`<g class="fq"><path d="M${s.slice(0,-1).join('L')}" fill="none" stroke="var(--c)" stroke-width="2"/><path d="M${b[0]+w[0]*4},${b[1]+w[1]*4}L${b[0]-w[0]*6-w[1]*4.5},${b[1]-w[1]*6+w[0]*4.5}L${b[0]-w[0]*6+w[1]*4.5},${b[1]-w[1]*6-w[0]*4.5}Z" fill="var(--c)"/></g><text class="fq" x="${s[9][0]+(s[9][0]-q(O)[0])*.35}" y="${s[9][1]+(s[9][1]-q(O)[1])*.35+4}">${t}</text>`})},
  texto(A,t,cl,dx=0,dy=0){ve(A);enc.push(q=>{const a=q(A);return`<text class="${cl}" x="${a[0]+dx}" y="${a[1]+dy+4}">${t}</text>`})},
  bola(A,cl,r=4){ve(A);enc.push(q=>{const a=q(A);return`<circle class="${cl}" cx="${a[0]}" cy="${a[1]}" r="${r}"/>`})},
  fin(op=1,alt='',foto){const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),m=26,s=Math.min((W-2*m)/Math.max(x1-x0,min),(H-2*m)/Math.max(y1-y0,min*H/W)),q=p=>{const v=pr(p);return[+((v[0]-(x0+x1)/2)*s+W/2).toFixed(1),+((v[1]-(y0+y1)/2)*s+H/2).toFixed(1)]};const o0=q([0,0,0]),im=foto&&foto({der,arr,cam,s,ox:o0[0],oy:o0[1],W,H})/* true: ya está pintado en su lienzo, debajo */;caras.sort((a,b)=>a.z-b.z);
   return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${alt}"><g opacity="${op}">${im===true?'':im?`<image style="pointer-events:none" data-f="${im[1]}" width="${W}" height="${H}" href="${im[0]}"/>`:caras.map(c=>`<path class="${c.c}" d="M${c.ps.map(q).join('L')}Z" style="--l:${Math.round(c.l*100)}%"/>`).join('')}</g>${separa(enc.map(f=>f(q)).join(''),W,H)}</svg>`}};return L}
/* un robot. o: qs (flechas de q), cotas, z (los ejes z), sr (sistemas que se dibujan), foco (fila de la tabla), col (columna de la jacobiana), op (cuerpo) */
function fig(r,q,o={},cam={}){const W=o.W||460,H=o.H||330,S=SR(r,q),O=S.map(s=>colM(s,3)),al=r.l.reduce((a,b)=>a+b,0)+(r===RB.esf?1.4:0),U=al/(r.l.length>3?13:11),n=r.dh.length,pf=O[n],L=lienzo({...r,...cam},W,H,al*.62),eje=(i,k)=>colM(S[i],k);
 /* las cajas sencillas (L.prisma) dan el encuadre y se ven solo si no hay 3D. pz son las piezas del robot en 3D, en los mismos puntos: cilindro azul lo que gira; funda naranja con una barra de acero que la atraviesa, lo que desliza. La barra mide siempre lo mismo. En la primera articulación la barra está fija a la base y es la funda la que corre */
 const pz=[],z0=eje(0,2),pb=mas(O[0],z0,-U*1.35),cil=(t,a,b,r)=>largo(mas(b,a,-1))>1e-6&&pz.push({t,a,b,r:U*r}),igual=(a,b)=>largo(mas(a,b,-1))<1e-6;L.prisma(pb,mas(pb,z0,U*.45),U*1.25,'fb');pz.push({t:'base',a:pb,b:mas(pb,z0,U*.36),r:U*1.15,e:eje(0,0)});if(r.T[0]=='R')cil('tramo',pb,O[0],.25);
 r.dh.forEach((f,i)=>{const[,d,a]=filaN(r,i,q),z=eje(i,2),x=eje(i+1,0),A=mas(O[i],z,d),t=r.T[i];if(Math.abs(d)>1e-6)L.prisma(O[i],A,U*.36,'fe'+i%4);if(Math.abs(a)>1e-6)L.prisma(A,O[i+1],U*.36,'fe'+i%4);
  /* el brazo es una barra plana con las puntas redondas */
  if(Math.abs(a)>1e-6){pz.push({t:'barra',a:A,b:O[i+1],r:U*.27,e:z});for(const p of[A,O[i+1]])cil('tramo',mas(p,z,-U*.27),mas(p,z,U*.27),.27)}
  if(t=='R'){cil('tramo',O[i],A,.25);const fin=i&&igual(O[i],pf);cil('gira',mas(O[i],z,U*(fin?-1.3:-.62)),mas(O[i],z,U*(fin?-.8:.62)),fin?.4:.42);/* un cilindro liso gira sin que se note: lleva dos dedos, y P queda entre las puntas */if(fin)for(const s of[-1,1]){const c=mas(O[i],x,s*U*.27);pz.push({t:'dedo',a:mas(c,z,-U*.85),b:c,r:U*.1,e:x})}L.prisma(mas(O[i],z,-U*.7),mas(O[i],z,U*.7),U*.72,'fj',14)}
  else{const Q=Math.max(r===RB.scara?50:r===RB.esf?2:1,r.q?.[i]??0,q[i]),l=d-q[i],pon=(t,a,b,r)=>cil(t,mas(O[i],z,a),mas(O[i],z,b),r);
   if(!i){const s=r.T[1]=='R';const fi=l+Q+U*(!s?.7:/^0$/.test(r.dh[1][2])?0:.9);pon('acero',-U*1.2,fi,.17);L.ve(mas(O[i],z,fi));pon('funda',d-U*(s?1.7:.75),d+U*(s?-.5:.75),.38)}
   else{const junto=r.T[i-1]=='R'&&igual(O[i],O[i-1]),h=U*(junto?1.6:.75),ini=d-l-Q-U*.95+(junto?U*.6:0);pon('acero',ini,d-(r.T[i+1]=='R'&&igual(O[i+1],pf)?U*.9:0),.17);pon('funda',junto?U*.35:-h,h,.38);if(!igual(O[i-1],O[i])&&Math.abs(punto(uni(mas(O[i],O[i-1],-1)),z))<.99)L.ve(mas(O[i],z,ini));if(junto)L.ve(mas(O[i],z,ini))}
   const m=Math.max(U*1.1,Math.min(U*2.4,d*.62));L.prisma(mas(O[i],z,d*.5-m/2),mas(O[i],z,d*.5+m/2),U*.72,'fj')}});
 const zf=eje(n,2);L.bola(pf,'fp',4.5);
 if(o.z)for(let i=0;i<n;i++)L.linea(mas(O[i],eje(i,2),-U*2.6),mas(O[i],eje(i,2),U*3.6),'fd');
 if(o.cotas)r.dh.forEach((f,i)=>{const[,d,a]=filaN(r,i,q),z=eje(i,2),A=mas(O[i],z,d);if(/l/.test(f[1])&&Math.abs(d)>.1)L.texto(mas(O[i],z,d*(r.T[i]=='P'?.86:.6)),cota(f[1]),'fl med',r.T[i]=='P'&&r.T[i+1]=='R'&&igual(O[i+1],pf)?38:15,-10);if(/l/.test(f[2]))L.texto(mas(A,eje(i+1,0),a*.55),cota(f[2]),'fl med',4,-15)});
 if(o.qs)[...r.T].forEach((t,i)=>{const z=eje(i,2);if(t=='R')L.arco(mas(O[i],z,U*(r===RB.rr?0:1.25)),z,U*1.35,sub('q',i+1));else{const d=filaN(r,i,q)[1],s=uni(cruz(z,L.cam)),A=mas(mas(O[i],z,d*.5-U*.9),s,-U*1.25*(r.lad?.[i]||1));L.flecha(A,mas(A,z,U*2),'fq',sub('q',i+1))}});
 if(o.foco!=null){const i=o.foco,[,d]=filaN(r,i,q),A=mas(O[i],eje(i,2),d);L.linea(O[i],A,'fdd');L.linea(A,O[i+1],'faa')}
 const pe=(i,g,l=2.5,et=true)=>{for(const[k,c]of[[2,'cz'],[0,'cx'],[1,'cy']])if(k!=1||o.y||n==0)L.flecha(O[i],mas(O[i],eje(i,k),U*l),c,et?sub('xyz'[k],i):'',g)};
 const lis=o.sr||[];/* en cada fila salen los dos sistemas que la definen; los demás no estorban */lis.forEach((i,k)=>pe(i,o.lar||(o.foco!=null&&i==o.foco?1.8:2.8),o.foco!=null&&i==o.foco?2.1:2.7));
 if(o.zs)for(let i=0;i<=n;i++){const igual=i&&i<n+1&&largo(mas(O[i],O[i-1],-1))<1e-6&&Math.abs(punto(eje(i,2),eje(i-1,2)))>.99;if(i==n||igual)continue;L.flecha(O[i],mas(O[i],eje(i,2),U*2.7),'cz',sub('z',i))}
 if(o.col!=null){const i=o.col,J=jacN(r,q)[i],z=eje(i,2),v=J.slice(0,3),m=Math.max(...jacN(r,q).map(c=>largo(c.slice(0,3))),1e-9);L.linea(mas(O[i],z,-U*2.6),mas(O[i],z,U*3.2),'fm','stroke-dasharray="6 4"');L.flecha(O[i],mas(O[i],z,U*2.6),'cm',sub('z',i),3);if(r.T[i]=='R'&&largo(mas(pf,O[i],-1))>1e-6)L.flecha(O[i],pf,'cg','',1.8);if(largo(v)>1e-9)L.flecha(pf,mas(pf,v,U*3.6/(r.T[i]=='P'?1:m)),'cv',sub('v',i+1),3.2);else L.texto(pf,sub('v',i+1)+'<tspan dy="-3.5"> = 0</tspan>','cv',-28,-14)}
 if(o.P)L.texto(pf,'P','fl',12,14);
 const u=r.u||[0,0,1];return L.fin(o.op??1,o.alt||'',v=>{const a=[pz,u,r.h||[1,0,0],v,OSC,punto(z0,u)>.99?pb:null];return o.vivo?RE3.vivo(o.vivo,...a):RE3.foto(...a)})}
/* solo ejes: varios sistemas {T,n,g}, y una pieza si la hay */
function figT(Ts,o={},cam={}){const L=lienzo({a:32,e:24,...o.v,...cam},o.W||460,o.H||330,o.min||2.6),l=o.l||1;if(o.pieza){const T=o.pieza.T,p=o.pieza.p.map(x=>mas(mas(colM(T,3),colM(T,0),x[0]),colM(T,1),x[1]));L.poli(p,'fpz',colM(T,2));o.pieza.n.forEach((t,i)=>t&&L.texto(p[i],t,'fl',i%2?-9:9,-9))}
 for(const t of Ts){const O=colM(t.T,3);[['cx','x'],['cy','y'],['cz','z']].forEach(([c,k],j)=>L.flecha(O,mas(O,colM(t.T,j),l*(t.k||1)),c+(t.g?' tenue':''),t.n==null?k:sub(k,t.n),t.g?1.8:2.8));if(t.t)L.texto(O,t.t,'fl',-16,14)}
 (o.lin||[]).forEach(([a,b])=>L.linea(a,b,'fd'));return L.fin(1,o.alt||'')}

/* ---------- dibujos planos para la inversa ---------- */
function plano2(W,H,x0,x1,y0,y1,f,alt=''){const m=30,s=Math.min((W-2*m)/(x1-x0),(H-2*m)/(y1-y0)),X=x=>+(W/2+(x-(x0+x1)/2)*s).toFixed(1),Y=y=>+(H/2-(y-(y0+y1)/2)*s).toFixed(1);let o='';const D={X,Y,
 l(a,b,c,w=2,d=''){o+=`<path class="${c}" d="M${X(a[0])},${Y(a[1])}L${X(b[0])},${Y(b[1])}" fill="none" stroke="var(--c)" stroke-width="${w}" ${d?`stroke-dasharray="${d}"`:''} stroke-linecap="round"/>`},
 f(a,b,c,t='',w=2){const A=[X(a[0]),Y(a[1])],B=[X(b[0]),Y(b[1])],n=Math.hypot(B[0]-A[0],B[1]-A[1]),u=[(B[0]-A[0])/n,(B[1]-A[1])/n],C=[B[0]-u[0]*9,B[1]-u[1]*9];o+=`<g class="${c}"><path d="M${A}L${C}" stroke="var(--c)" stroke-width="${w}"/><path d="M${B}L${C[0]-u[1]*4},${C[1]+u[0]*4}L${C[0]+u[1]*4},${C[1]-u[0]*4}Z" fill="var(--c)"/></g>`+(t?`<text class="${c}" x="${B[0]+u[0]*12}" y="${B[1]+u[1]*12+4}">${t}</text>`:'')},
 b(a,r=6,c='nudo'){o+=`<circle class="${c}" cx="${X(a[0])}" cy="${Y(a[1])}" r="${r}"/>`},
 t(a,t,c='fl',dx=0,dy=0){o+=`<text class="${c}" x="${X(a[0])+dx}" y="${Y(a[1])+dy+4}">${t}</text>`},
 a(c,r,g0,g1,cl,t='',k=1.32){const p=g=>[X(c[0])+r*cosd(g),Y(c[1])-r*sind(g)],n=Math.max(2,Math.ceil(Math.abs(g1-g0)/6)),ps=[...Array(n+1).keys()].map(i=>p(g0+(g1-g0)*i/n)),m=(g0+g1)/2;if(Math.abs(g1-g0)<1)return;o+=`<path class="${cl}" d="M${ps.map(v=>v.map(x=>x.toFixed(1))).join('L')}" fill="none" stroke="var(--c)" stroke-width="2"/>`+(t?`<text class="${cl}" x="${X(c[0])+r*k*cosd(m)}" y="${Y(c[1])-r*k*sind(m)+4}">${t}</text>`:'')}};
 f(D);return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${alt}">${separa(o,W,H)}</svg>`}
/* los dos tramos y su triángulo. p: punto; s: +1 codo a un lado, −1 al otro */
const dosT=(l1,l2,p,s=1)=>{const r2=p[0]**2+p[1]**2,c=(r2-l1*l1-l2*l2)/(2*l1*l2);if(Math.abs(c)>1+1e-9)return null;const q2=s*Math.acos(Math.max(-1,Math.min(1,c)))/G,q1=(Math.atan2(p[1],p[0])-Math.atan2(l2*sind(q2),l1+l2*cosd(q2)))/G;return[q1,q2]};
function triang(o){const{l1,l2,p}=o,W=o.W||440,H=o.H||320,R=l1+l2,al=Math.atan2(p[1],p[0])/G;return plano2(W,H,...(o.box||[-.25*R,R*1.02,-.2*R,R*.86]),D=>{D.f([0,0],[R*.98,0],'cg',o.ex||'x',1.4);if(!o.sinY)D.f([0,0],[0,R*.8],'cg',o.ey||'y',1.4);
  for(const s of o.s||[1]){const v=dosT(l1,l2,p,s);if(!v)continue;const[q1,q2]=v,c=[l1*cosd(q1),l1*sind(q1)],g=o.s&&s!=o.s[0];D.l([0,0],c,g?'te2 tenue':'te1',g?4:8);D.l(c,p,g?'te2 tenue':'te2',g?4:8);if(!g){D.l(c,[c[0]*(1+.34*R/l1),c[1]*(1+.34*R/l1)],'cg',1.4,'5 4');
    if(o.tri){D.l([0,0],p,'cv',2.2,'7 4');D.t([p[0]*.62,p[1]*.62],o.tri,'cv',12,14);const b=al-q1;D.a([0,0],o.al?70:64,q1,al,'cm','β',1.2);const gi=Math.atan2(-c[1],-c[0])/G,gf=Math.atan2(p[1]-c[1],p[0]-c[0])/G;let d=gf-gi;d=((d+540)%360)-180;D.a(c,20,gi,gi+d,'cy','γ',1.75)}
    if(o.q!==false){if(!o.tri||o.q)D.a([0,0],o.tri?34:42,0,q1,'cz',o.n1||'q₁',1.45);if(o.al)D.a([0,0],50,0,al,'cx','α',1.18);D.a(c,36,q1,q1+q2,'cz',o.n2||'q₂',1.45)}o.al?D.t([c[0]*.74,c[1]*.74],o.L1||'ℓ₁','fl',9,15):D.t([c[0]/2,c[1]/2],o.L1||'ℓ₁','fl',-12,-13);D.t([(c[0]+p[0])/2,(c[1]+p[1])/2],o.L2||'ℓ₂','fl',15,-9)}D.b(c,g?4:7)}
  D.b([0,0],8);D.b(p,5,'fp');D.t(p,o.P||'P','fl',14,-8)},o.alt)}
/*APRETXT*/
/*APRELETR*/
/*APRETEO*/
/*APRESIT*/
/*APREMAS*/
/*APREPROB*/
/*APREPRA*/
/*PREGUNTAS*/
/*DETALLES*/
/*APRETEST*/
/*APRERES*/
/*APREPAG*/
/*APREEXA*/
/*IMPRIME*/

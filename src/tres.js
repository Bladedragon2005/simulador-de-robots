/* ---------- 3D con el aspecto de robEval ---------- */
/* hay dos dibujos con la misma cámara y la misma posición: el grande y, junto al código, el de tu brazo */
const V=$('view'),VIS=[],INI=[-37.5*rad,30*rad],cam={a:INI[0],e:INI[1]};
/* la leyenda de colores: la misma opción vale para el dibujo de MATLAB y el de RAPID */
let VLEY=false;const ponLey=()=>{for(const[b,l]of[['b-ley','ley'],['rb-ley','rley']]){$(l).hidden=!VLEY;$(b).textContent=VLEY?Tx('Ocultar leyenda'):Tx('Ver leyenda');$(b).setAttribute('aria-expanded',VLEY)}};
let ver='auto',ejR=false,ejT=true,sil=true,sue=false,mia=false;const pistas=()=>modo=='sol';/* ver: 'auto', 'rob' o 'tuy'; ejR y ejT: «Ejes» en cada uno; sil: la silueta gris del robot; sue: piezas sueltas, solo en el del examen; mia: arriba se ve tu brazo */
function montar(V,chico){
 const Ren=new THREE.WebGLRenderer({antialias:true,alpha:true}),F=document.createElement('canvas'),H=document.createElement('canvas');Ren.setPixelRatio(Math.min(devicePixelRatio,2));V.append(F,Ren.domElement,H);
 const sc=new THREE.Scene(),cm=new THREE.OrthographicCamera(-1,1,1,-1,1,30000);
 sc.add(new THREE.AmbientLight(0xffffff,.42));const luz=new THREE.DirectionalLight(0xffffff,.85);sc.add(luz);sc.add(luz.target);
 const oct=new THREE.CylinderGeometry(1,1,1,8),fino=new THREE.CylinderGeometry(1,1,1,8),con=new THREE.ConeGeometry(1,1,16),up=new THREE.Vector3(0,1,0);
 const pieza=(c,o)=>new THREE.MeshPhongMaterial({color:c,specular:0x777777,shininess:28,transparent:true,flatShading:true,...o});
 const plano=(c,o)=>new THREE.MeshBasicMaterial({color:c,...o});
 const add=(g,m)=>{const x=new THREE.Mesh(g,m);sc.add(x);return x},tri=ms=>ms.map(m=>add(fino,m));
 /* e: una dirección pegada a la pieza, para que la barra gire también sobre sí misma */
 const put=(m,a,b,r,e)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),n=d.length();m.visible=n>1e-6;if(!m.visible)return;m.position.copy(A).addScaledVector(d,.5);d.normalize();if(e){const x=new THREE.Vector3(...e);x.addScaledVector(d,-x.dot(d)).normalize();m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,d,x.clone().cross(d)))}else m.quaternion.setFromUnitVectors(up,d);m.scale.set(r,n,r)};
 const M=[0,0,0,0,0,0,0x262626].map(c=>pieza(c)),RGB=[0xff0000,0x00e000,0x0000ff],rgb=RGB.map(c=>plano(c)),mag=plano(0xa2149e),ora=plano(0xd95319);
 /* encima: tus ejes, que no se esconden dentro de las barras. gris: el robot de verdad, detrás de tu brazo */
 const encima=RGB.map(c=>plano(c,{transparent:true,depthTest:false})),claro=[0xff9a9a,0x8fe08f,0x9a9aff].map(c=>plano(c)),gris=pieza(0x6f7a85,{opacity:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2});
 const suelo=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0xcfe4e2,transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false}));suelo.rotation.x=-Math.PI/2;sc.add(suelo);
 const P={seg:Array.from({length:30},()=>add(oct,M[0])),som:Array.from({length:16},()=>add(oct,gris)),fr:Array.from({length:8},()=>tri(rgb)),re:tri(claro),ob:tri(rgb),axis:add(fino,mag),v:add(fino,ora),vh:add(con,ora)};
 const g={V,chico,visto:!chico,F,H,Ren,sc,cm,P,M,rgb,encima,put,luz,suelo,gris,claro,mag};VIS.push(g);
 /* el móvil puede tirar el 3D al dejar la página en segundo plano: se vuelve a pintar al regresar */
 Ren.domElement.addEventListener('webglcontextrestored',()=>setTimeout(pintar));new ResizeObserver(()=>pintar()).observe(V);
 if(chico){if(window.IntersectionObserver)new IntersectionObserver(es=>{if(g.visto=es.at(-1).isIntersecting)pintar()}).observe(V);else g.visto=true}
 let ar=null;const alMover=suave(pintar);V.addEventListener('pointerdown',e=>{ar=[e.clientX,e.clientY];V.setPointerCapture(e.pointerId)});
 V.addEventListener('pointermove',e=>{if(!ar)return;cam.a-=(e.clientX-ar[0])*.008;cam.e=Math.max(.03,Math.min(1.5,cam.e+(e.clientY-ar[1])*.006));ar=[e.clientX,e.clientY];alMover()});
 ['pointerup','pointercancel'].forEach(n=>V.addEventListener(n,()=>ar=null));
}
const colores=()=>VIS.forEach(g=>{g.M.forEach((m,i)=>m.color.copy(tono(i<6?R.c[i]||0x888888:CT(0x262626,0x9aa3ab))));[g.rgb,g.encima].forEach(v=>v[2].color.set(CT(0x0000ff,0x6d8cff)));g.gris.color.set(CT(0x6f7a85,0xaab4be));g.claro.forEach((m,i)=>m.color.set(CT([0xff9a9a,0x8fe08f,0x9a9aff],[0x9c4a4a,0x3f8a3f,0x5560b0])[i]));g.mag.color.set(CT(0xa2149e,0xe070dc));g.suelo.material.color.set(CT(0xcfe4e2,0x2f4a48))});
/* vw pasa del mundo del robot al del dibujo, que tiene la vertical en Y. robEval dibuja el Cartesiano girado y a 400 mm del suelo (medido en su captura) */
const vw=p=>R.alto?[p[0],p[1]+R.alto,p[2]]:R.y?p:[p[0],p[2],-p[1]];
/* tramos que siguen los sistemas T, fila a fila: primero lo que se avanza por la Z anterior y luego el resto. Cada uno es [desde, hasta, articulación] */
function cadena(T,g,tipo,mio){const s=[],tr=[];let O=[0,0,0],z=[0,0,1];
 T.forEach((A,i)=>{const e=col(A,3),d=dot(sub(e,O),z),mid=mas(O,z,d),a=lej(e,mid)>1e-6;
  if(tipo[i]=='P'){const l=R.ex?200*g/17:Math.min(300,R.lim[i]),b=R.t[i]!='P'?[-150,150]:R.bar?R.bar[i]:[-l,l],o=b[2]?O:mid,h=b[2]?d:-d;/* b[2]: guía fija, no se mueve con la articulación */
   s.push([mas(o,z,b[0]),mas(o,z,b[1]),i,g*(R.ex?.92:1.04)]);if(mio&&(h<b[0]||h>b[1]))s.push([O,mid,i,g*.5]);if(a)tr.push([mid,e,i])}
  else{if(Math.abs(d)>1e-6)tr.push([O,mid,i]);if(a)tr.push([mid,e,i])}
  O=e;z=col(A,2)});
 return[s,tr]}
/* une los tramos y pone la pinza en el último; w es hacia dónde se abre */
function remate(s,u,T,k,w){const g=17*k;
 if(u){const[ini,fin,c]=u,d=sub(fin,ini),n=Math.hypot(...d)||1,e=d.map(v=>v/n),l=Math.min(40*k,n*.5),b=mas(fin,e,-l);
  s.push([ini,b,c,g],[mas(b,w,11*k),mas(fin,w,11*k),c,6*k],[mas(b,w,-11*k),mas(fin,w,-11*k),c,6*k],[mas(ini,w,g*.93),mas(b,w,g*.93),6,g*.16])}/* la raya enseña el giro de todo el tramo */
 /* cada barra va pegada al sistema de su articulación (el índice de color) */
 return s.map(([a,b,c,r])=>{const e=sub(b,a),n=Math.hypot(...e)||1,M=T[Math.min(c,T.length-1)],ls=[0,1,2].map(j=>[Math.abs(dot(col(M,j),e))/n,col(M,j)]);return[a,b,c,r,ls.reduce((x,y)=>y[0]<x[0]-1e-6?y:x)[1]]})}
const esquinas=(s,tr,g)=>{let pd=null;tr.forEach(([a,b,c])=>{const d=sub(b,a),n=Math.hypot(...d),e=d.map(v=>v/n);s.push([pd&&Math.abs(dot(pd,e))<.99?mas(a,e,-g*.9):a,b,c,g]);pd=e})};
/* barras del robot: [desde, hasta, color, grosor, lado] */
function piezas(T,k,mio){const g=17*k,w=col(T.at(-1),1);
 if(R.ex){const T1=mul(rotaZ(q[0]),tras(0,L[0],0)),T2=mul(T1,rotaZ(q[1]),tras(L[2],L[1],0)),p1=col(T1,3),x=col(T2,0),y=col(T2,1),p2=col(T2,3),cod=mas(p1,y,L[1]),p3=mas(p2,[0,0,1],q[2]);
  return remate([[[0,0,0],p1,0,g],[p1,cod,1,g],[L[1]>0?mas(cod,x,-g*.9):cod,p2,1,g],[mas(p3,[0,0,1],-200*k),mas(p3,[0,0,1],200*k),2,g*.92]],[p3,col(T[3],3),3],T,k,w)}
 const[s,tr]=cadena(T,g,R.t,mio),u=tr.pop();esquinas(s,tr,g);return remate(s,u,T,k,w)}
/* tu brazo: lo mismo, pero siguiendo los sistemas de tu directa */
function mias(b,k,J){const T=b.T,g=17*k,[s,tr]=cadena(T,g,b.ex.tipos,true);if(!T.length)return[];
 /* en el examen el tramo L3 va delante de la prismática, aunque en la tabla sea la «a» de su fila */
 if(R.ex&&T.length>2&&b.ex.tipos[2]=='P'){const e2=col(T[1],3),v=sub(col(T[2],3),e2),z=col(T[1],2),p=mas(v,z,-dot(v,z)),i=tr.findIndex(t=>t[2]==2);
  if(i>=0&&Math.hypot(...p)>1e-6){s.filter(x=>x[2]==2).forEach(x=>{x[0]=mas(x[0],p,1);x[1]=mas(x[1],p,1)});tr[i]=[e2,mas(e2,p,1),1]}}
 const fin=col(T.at(-1),3),w=b.sale?col(b.tcp&&lej(col(b.tcp,3),fin)<.05?b.tcp:T.at(-1),1):null,u=w&&tr.pop();esquinas(s,tr,g);return remate(s,u,T,k,w)}
/* piezas sueltas: la pieza de cada articulación, pegada a un sistema: la columna a la base, el codo a T{1} y la prismática y la punta a T{3}. Al usuario robEval le dibujó así el robot del examen, con una pieza separada y la nota bien */
const sueltas=(real,b,J)=>real.flatMap(([a,z,c,r,e])=>{const i=[0,1,3,3][Math.min(c,3)];if(i&&!b.T[i-1])return[];if(!i)return[[a,z,c,r,e]];
 const G=mul(b.T[i-1],invR(J.T[i-1])),pt=p=>[0,1,2].map(k=>dot(G[k].slice(0,3),p)+G[k][3]),o=pt([0,0,0]);return[[pt(a),pt(z),c,r,sub(pt(e),o)]]});
/* sistemas que enseña «Ejes» sobre el robot: los correctos con las soluciones a la vista y, si no, los de tu directa */
function sistemas(J,b){if(!ejR)return[[],''];if(modo=='sol')return[J.T,Tx('Estos son los sistemas de la solución.')];
 return b.T?[b.T,Tx('Estos son los sistemas de tu directa.')]:[[],b.er?b.no:Tx('«Ejes» enseña los sistemas T{1}, T{2}… de tu directa. Escríbela, o abre las soluciones.')]}
const pinTexto=(id,h)=>{const e=$(id);if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}};
function pintar(){const J=jaco(R,q),b=brazo(q);mia=ver=='tuy'||ver=='auto'&&modo!='sol'&&!!b.sale;const[sis,av]=mia?[ejT&&b.T||[],'']:sistemas(J,b);
 const t=pistas()?cuenta(b,J):sinPistas(b),ley=!pistas()||!sil||b.T&&b.ex.ok&&!b.ex.pero?'':LEY();pinTexto('av',av);pinTexto('dif',mia?ley+t:'');pinTexto('mini-t',t);
 pinTexto('b-ejt',ejT?Tx('Ocultar ejes'):Tx('Ver ejes'));for(const i of['b-sil','b-sil2'])pinTexto(i,sil?Tx('Ocultar silueta'):Tx('Ver silueta'));$('b-sil2').hidden=!mia;$('ley-s').hidden=!mia||!sil;ponLey();pinTexto('b-sue',sue?Tx('Unir piezas'):Tx('Soltar piezas'));$('b-sue').hidden=!R.ex;
 $('v-rob').setAttribute('aria-pressed',!mia);$('v-tuy').setAttribute('aria-pressed',mia);$('b-ejes').setAttribute('aria-pressed',mia?ejT:ejR);
 VIS.forEach(g=>{if(g.visto)g.chico?pinta(g,J,b,true,ejT&&b.T||[]):pinta(g,J,b,mia,sis)})}
function pinta(g,J,b,mio,sis){const{V,F,H,Ren,sc,cm,P,M,luz,suelo,chico}=g,put=(m,a,b,r,e)=>g.put(m,vw(a),vw(b),r,e&&sub(vw(mas(a,e,1)),vw(a))),T=J.T,O=[0,0,0],pe=J.pe;
 const w=V.clientWidth,h=V.clientHeight;if(!w||!h)return;
 const k=R.ex?Math.max(.3,(L[0]+L[1]+L[2]+L[3])/850):1,real=piezas(T,k,mio),bien=mio&&!!b.T&&b.ex.ok&&!b.ex.pero;
 /* con otra tabla DH que también valga, tu brazo se dibuja con la forma del robot. Practicando, el gris sale siempre: si solo saliera cuando algo falla, sería una pista */
 const otra=bien&&b.T.some((A,i)=>!T[i]||!igual(A,T[i])),seg=mio&&sue&&R.ex&&b.T?sueltas(real,b,J):!mio||otra?real:b.T?mias(b,k,J):[],gris=mio&&sil&&!(bien&&pistas()),som=gris?real:[];
 /* límites de la caja: los de robEval, y crecen si el robot se sale. El dibujo pequeño se ajusta al brazo */
 const lo=chico?[-200,0,-200]:[-600,-100,-600],hi=chico?[200,300,200]:[600,900,600],tope=p=>p.map(v=>Math.max(-3000,Math.min(3000,v)));
 const pts=[...real.flatMap(s=>[s[0],s[1]]),...seg.flatMap(s=>[tope(s[0]),tope(s[1])]),...(hay&&!chico?[tope(des.slice(0,3))]:[])].map(vw);pts.forEach(p=>p.forEach((v,i)=>{
  if(chico){lo[i]=Math.min(lo[i],Math.floor((v-(i==1?-1:120))/100)*100);hi[i]=Math.max(hi[i],Math.ceil((v+120)/100)*100)}
  else{if(v<lo[i]-20)lo[i]=Math.floor(v/200)*200;if(v>hi[i]+20)hi[i]=Math.ceil(v/200)*200}}));
 const sa=Math.sin(cam.a),ca=Math.cos(cam.a),se=Math.sin(cam.e),ce=Math.cos(cam.e);
 const r=[ca,0,-sa],u=[-se*sa,ce,-se*ca],d=[ce*sa,se,ce*ca];
 const esq=chico?pts:[];if(!chico)for(const x of[lo[0],hi[0]])for(const y of[lo[1],hi[1]])for(const z of[lo[2],hi[2]])esq.push([x,y,z]);
 const xs=esq.map(p=>dot(p,r)),ys=esq.map(p=>dot(p,u)),mg=chico?140*k:0,x0=Math.min(...xs)-mg,x1=Math.max(...xs)+mg,y0=Math.min(...ys)-mg,y1=Math.max(...ys)+mg;
 const peq=w<560||chico,ml=chico?10:peq?46:62,mr=chico?10:peq?32:44,mt=chico?10:8,mb=chico?10:peq?34:46,s=Math.min((w-ml-mr)/(x1-x0),(h-mt-mb)/(y1-y0));
 const cx=ml+(w-ml-mr)/2-s*(x0+x1)/2,cy=mt+(h-mt-mb)/2+s*(y0+y1)/2,pr=p=>[cx+s*dot(p,r),cy-s*dot(p,u)];
 /* fondo: paredes, rejilla, marcas */
 const D=Math.min(devicePixelRatio,2),lienzo=X=>{if(X.width!=Math.round(w*D)||X.height!=Math.round(h*D)){X.width=Math.round(w*D);X.height=Math.round(h*D);X.style.width=w+'px';X.style.height=h+'px'}const c=X.getContext('2d');c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,w,h);return c};
 const c=lienzo(F);
 const lin=(a,b,st,lw=1,ds=[])=>{const A=pr(a),B=pr(b);c.strokeStyle=st;c.lineWidth=lw;c.setLineDash(ds);c.beginPath();c.moveTo(...A);c.lineTo(...B);c.stroke()};
 if(!chico){
 const near=[d[0]>0?hi[0]:lo[0],0,d[2]>0?hi[2]:lo[2]],far=[d[0]>0?lo[0]:hi[0],0,d[2]>0?lo[2]:hi[2]],Y=lo[1];
 const marcas=(i,p)=>{const m=[];for(let v=Math.ceil(lo[i]/p)*p;v<=hi[i];v+=p)m.push(v);return m};
 const px=Math.max(hi[0],hi[2],-lo[0],-lo[2])>1000?400:200,py=s*ce*100<(peq?14:15)||hi[1]-lo[1]>1200?200:100;
 const gr=CT('#dcdcdc','#363d44'),ne=CT('#262626','#c3cad1');
 marcas(0,px).forEach(x=>{lin([x,Y,lo[2]],[x,Y,hi[2]],gr);lin([x,Y,far[2]],[x,hi[1],far[2]],gr)});
 marcas(2,px).forEach(z=>{lin([lo[0],Y,z],[hi[0],Y,z],gr);lin([far[0],Y,z],[far[0],hi[1],z],gr)});
 marcas(1,py).forEach(y=>{lin([lo[0],y,far[2]],[hi[0],y,far[2]],gr);lin([far[0],y,lo[2]],[far[0],y,hi[2]],gr)});
 c.font=(peq?11:12)+'px Arial,Helvetica,sans-serif';c.fillStyle=ne;c.textBaseline='middle';
 const eje=(i,a,b,out,name,paso)=>{const A=pr(a),B=pr(b),len=Math.hypot(B[0]-A[0],B[1]-A[1]);lin(a,b,ne);if(len<70)return;
  const o=[dot(out,r),-dot(out,u)],n=Math.hypot(...o)||1,ox=o[0]/n,oy=o[1]/n,al=ox<-.35?'right':ox>.35?'left':'center';
  marcas(i,paso).forEach(v=>{const p=a.slice();p[i]=v;const t=pr(p);c.strokeStyle=ne;c.setLineDash([]);c.beginPath();c.moveTo(...t);c.lineTo(t[0]+ox*6,t[1]+oy*6);c.stroke();c.textAlign=al;c.fillText(i==2&&!R.y?-v||0:v,t[0]+ox*10,t[1]+oy*12+(Math.abs(oy)>.3?3:0))});
  const m=[(A[0]+B[0])/2,(A[1]+B[1])/2],dd=peq?28:46;c.textAlign=al;c.fillText(Tx`Eje ${name}`+(peq?'':' (mm)'),m[0]+ox*dd,m[1]+oy*dd+(peq?8:10))};
 eje(0,[lo[0],Y,near[2]],[hi[0],Y,near[2]],[0,0,Math.sign(near[2])],'X',px);
 eje(2,[near[0],Y,lo[2]],[near[0],Y,hi[2]],[Math.sign(near[0]),0,0],R.y?'Z':'Y',px);
 const ea=[near[0],Y,far[2]],eb=[far[0],Y,near[2]],ev=pr(ea)[0]<pr(eb)[0]?ea:eb,tv=ev.slice();tv[1]=hi[1];lin(ev,tv,ne);
 marcas(1,py).forEach(v=>{const t=pr([ev[0],v,ev[2]]);c.strokeStyle=ne;c.setLineDash([]);c.beginPath();c.moveTo(...t);c.lineTo(t[0]-6,t[1]-3);c.stroke();c.textAlign='right';c.fillText(v,t[0]-9,t[1]-4)});
 {const a=pr(ev),b=pr(tv);c.save();c.translate(a[0]-(peq?39:50),(a[1]+b[1])/2);c.rotate(-Math.PI/2);c.textAlign='center';c.fillText(R.y?Tx('Eje Y (mm)'):Tx('Eje Z (mm)'),0,0);c.restore()}}
 const cu=[0,2].map(i=>chico?Math.round((hi[i]-lo[i])/100):4);[0,2].forEach((i,k)=>{for(let j=0;j<=cu[k];j++){const v=lo[i]+(hi[i]-lo[i])*j/cu[k];i?lin([lo[0],0,v],[hi[0],0,v],chico?CT('#b9cfcd','#3f5654'):CT('#111','#8d979f'),1,chico?[]:[2,3]):lin([v,0,lo[2]],[v,0,hi[2]],chico?CT('#b9cfcd','#3f5654'):CT('#111','#8d979f'),1,chico?[]:[2,3])}});
 c.setLineDash([]);
 /* robot */
 suelo.scale.set(hi[0]-lo[0],hi[2]-lo[2],1);suelo.position.set((hi[0]+lo[0])/2,0,(hi[2]+lo[2])/2);
 const tr=!mio&&sis.length>0;M.forEach(m=>{m.opacity=tr?.5:1;m.depthWrite=!tr});
 P.seg.forEach((m,i)=>{const s=seg[i];m.visible=!!s;if(s){m.material=M[s[2]];put(m,s[0],s[1],s[3],s[4])}});
 P.som.forEach((m,i)=>{const s=som[i];m.visible=!!s;if(s)put(m,s[0],s[1],s[3]*.9,s[4])});
 const x=mio&&pistas()&&b.T&&(b.ex.ok?b.ex.pero:b.ex),malo=x&&x.i&&!['sigue','vacia'].includes(x.tipo)?x.i:0,punta=mio?b.tcp:T.at(-1);
 const la=150*k,I4=[[1,0,0,0],[0,1,0,0],[0,0,1,0]],ejs=(ms,A,l,w)=>ms.forEach((m,j)=>{m.visible=!!A;if(A)put(m,col(A,3),mas(col(A,3),col(A,j),l),w/s)}),con=!mio||ejT;
 P.fr.forEach((fr,i)=>{fr.forEach((m,j)=>{m.material=mio?g.encima[j]:g.rgb[j];m.renderOrder=mio?5:0});i==0?ejs(fr,con&&I4,la,mio?1:1.5):i==7?ejs(fr,con&&punta,la,1):ejs(fr,sis[i-1],la*(mio?.6:.55),i==malo?1.8:1.2)});
 ejs(P.re,gris&&ejT&&T.at(-1),la,.9);ejs(P.ob,!chico&&hay&&loc(des),la,1.8);
 [P.axis,P.v,P.vh].forEach(m=>m.visible=false);
 const enEje=i=>R.ex&&i>1?J.mu:J.p[i];/* un punto del eje de la articulación i */
 if(J.cols[sel]&&!chico){const pa=enEje(sel);put(P.axis,mas(pa,J.z[sel],-330*k),mas(pa,J.z[sel],330*k),1.3/s);
  const v=J.cols[sel].slice(0,3),n=Math.hypot(...v);if(n>1e-6){const l=R.t[sel]=='P'?160*k:Math.max(70*k,Math.min(n*.4,240*k)),e=v.map(x=>x/n),f1=mas(pe,e,l-26*k);put(P.v,pe,f1,1.8/s);put(P.vh,f1,mas(pe,e,l),9*k)}}
 const W=Ren.getSize(new THREE.Vector2());if(W.x!=w||W.y!=h)Ren.setSize(w,h);
 cm.left=-cx/s;cm.right=(w-cx)/s;cm.top=cy/s;cm.bottom=-(h-cy)/s;cm.position.set(...d.map(v=>v*12000));cm.up.set(0,1,0);cm.lookAt(0,0,0);cm.updateProjectionMatrix();
 luz.position.set(...mas(mas(d.map(v=>v*2),u,1.6),r,-1.1));luz.target.position.set(0,0,0);Ren.render(sc,cm);
 /* por encima: el número de cada sistema y, con las soluciones a la vista, el eje donde tendría que ir la Z del que falla */
 const n=lienzo(H),pw=p=>pr(vw(p)),et=[];n.font=`bold ${peq?11:12}px Arial,Helvetica,sans-serif`;n.textBaseline='middle';n.textAlign='center';
 const cajas=[],cartel=(ts,x,y)=>{const as=ts.map(t=>n.measureText(t[0]).width+7),a=as.reduce((p,c)=>p+c);x=Math.max(a/2+1,Math.min(w-a/2-1,x));y=Math.max(9,Math.min(h-9,y));cajas.push([x,y,a]);
  let z=x-a/2;ts.forEach(([t,fo,co],i)=>{n.fillStyle=fo;n.fillRect(z,y-8,as[i]+.5,16);n.fillStyle=co;n.fillText(t,z+as[i]/2,y+.5);z+=as[i]})},BL=CT('rgba(255,255,255,.85)','rgba(21,24,28,.85)');
 /* un eje entero, con la flecha en su sentido positivo */
 const raya=(p,e,co,t)=>{const A=pw(mas(p,e,-330*k)),B=pw(mas(p,e,330*k)),l=lej(A,B)||1,x=(B[0]-A[0])/l,y=(B[1]-A[1])/l;n.strokeStyle=n.fillStyle=co;n.lineWidth=2;n.setLineDash([7,5]);n.beginPath();n.moveTo(...A);n.lineTo(...B);n.stroke();n.setLineDash([]);
  n.beginPath();n.moveTo(B[0]+x*9,B[1]+y*9);n.lineTo(B[0]-y*5,B[1]+x*5);n.lineTo(B[0]+y*5,B[1]-x*5);n.fill();cartel([[t,BL,co]],B[0]+x*(16+n.measureText(t).width*Math.abs(x)/2),B[1]+y*20)};
 if(malo&&x.tipo=='eje'&&sis[malo-1]){raya(enEje(malo),J.z[malo],CT('#a2149e','#e884e4'),Tx('eje de q')+x.q);if(x.a>.05)raya(col(sis[malo-1],3),col(sis[malo-1],2),CT('#0000ff','#8aa2ff'),Tx('tu Z'))}
 if(bien&&pistas()&&b.ex.mu>.05&&b.mu)[[J.mu,CT('#444','#c3cad1'),Tx('muñeca')],[b.mu,CT('#b3141f','#ff8a8a'),Tx('tu muñeca')]].forEach(([p,co,t],i)=>{const[x,y]=pw(tope(p));n.strokeStyle=co;n.lineWidth=2.5;n.beginPath();n.arc(x,y,6,0,7);n.stroke();cartel([[t,BL,co]],x,y+(i?18:-18))});
 if(sis.length){const grupo=(t,A,m)=>{const o=col(A,3),P=pw(o);let v=[0,0];[0,1,2].forEach(j=>{const e=pw(mas(o,col(A,j),50));v=[v[0]+e[0]-P[0],v[1]+e[1]-P[1]]});const c=m?[t,'#b3141f','#fff']:[t,BL,CT('#1c1c1c','#e6e9ec')],y=et.find(e=>lej(e.P,P)<9);y?y.ts.push(c):et.push({ts:[c],P,g:Math.atan2(-v[1],-v[0])})};
  grupo('0',I4);sis.forEach((A,i)=>grupo(String(i+1),A,i+1==malo));if(punta)grupo('TCP',punta,mio&&['tcp','salida'].includes(x&&x.tipo));
  /* cada cartel, al lado contrario de sus flechas; si pisa a otro, se busca un hueco cerca */
  et.forEach(e=>{const a=e.ts.reduce((s,t)=>s+n.measureText(t[0]).width+7,0),hueco=[17,30,44].flatMap(r=>[0,1,-1,2,-2,3,-3,4].map(i=>[e.P[0]+Math.cos(e.g+i*Math.PI/4)*(r+a/2-6),e.P[1]+Math.sin(e.g+i*Math.PI/4)*r])).find(([x,y])=>x>a/2&&x<w-a/2&&y>9&&y<h-9&&cajas.every(c=>Math.abs(c[0]-x)>(c[2]+a)/2+1||Math.abs(c[1]-y)>17));
   if(!hueco)return;n.strokeStyle=n.fillStyle=CT('#444','#a9b1b9');n.lineWidth=1;n.beginPath();n.moveTo(...e.P);n.lineTo(...hueco);n.stroke();n.beginPath();n.arc(...e.P,2.2,0,7);n.fill();cartel(e.ts,...hueco)})}}

/* ---------- robots en 3D para los dibujos de «Problemas» ----------
   foto() dibuja el robot con three.js y devuelve una imagen; aprende.js la pone debajo de los ejes, las flechas y las letras. Los dibujos que se mueven no pasan por imagen: vivo() pinta directamente en su lienzo. Sin WebGL devuelven null y se quedan las cajas sencillas */
const RE3=(()=>{
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],mas=(a,b,k=1)=>a.map((v,i)=>v+k*b[i]),lar=(a,b)=>Math.hypot(...mas(b,a,-1)),uni=(a,b)=>{const n=lar(a,b)||1;return mas(b,a,-1).map(v=>v/n)};
const lineal=c=>new THREE.Color(c).convertSRGBToLinear();
const GEO=new Map(),geo=(k,f)=>{let x=GEO.get(k);if(!x){if(GEO.size>240){GEO.forEach(v=>v.dispose());GEO.clear()}GEO.set(k,x=f())}return x};
/* pieza torneada: perfil de [radio, altura] con las esquinas redondeadas (radio b) */
function torno(ps,b,n=48){const o=[];ps.forEach((p,i)=>{const a=ps[i-1],c=ps[i+1];if(!a||!c){o.push(new THREE.Vector2(...p));return}
  const u=[a[0]-p[0],a[1]-p[1]],v=[c[0]-p[0],c[1]-p[1]],lu=Math.hypot(...u),lv=Math.hypot(...v),r=Math.min(b,lu*.45,lv*.45),A=[p[0]+u[0]/lu*r,p[1]+u[1]/lu*r],C=[p[0]+v[0]/lv*r,p[1]+v[1]/lv*r];
  for(let j=0;j<=5;j++){const t=j/5,s=1-t;o.push(new THREE.Vector2(s*s*A[0]+2*s*t*p[0]+t*t*C[0],s*s*A[1]+2*s*t*p[1]+t*t*C[1]))}});return new THREE.LatheGeometry(o,n)}
/* perfil cuadrado de esquinas redondas, de lado 2 y largo 1, a lo largo de Y */
function cuadro(b){const s=new THREE.Shape(),l=1-b;s.absarc(l,l,b,0,Math.PI/2);s.absarc(-l,l,b,Math.PI/2,Math.PI);s.absarc(-l,-l,b,Math.PI,Math.PI*1.5);s.absarc(l,-l,b,Math.PI*1.5,Math.PI*2);const g=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:8});g.translate(0,0,-.5);g.rotateX(-Math.PI/2);return g}
/* un estudio con paneles de luz: es lo que se refleja en la pintura y en el metal */
function estudio(Ren){const s=new THREE.Scene(),caja=new THREE.BoxGeometry(),m=(c,l)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(l),side:THREE.DoubleSide}),pon=(x,p,t)=>{const o=new THREE.Mesh(caja,x);o.position.set(...p);o.scale.set(...t);s.add(o)};
 pon(m(0x8d949b,.62),[0,0,0],[20,14,20]);pon(m(0xffffff,6),[0,6.8,0],[9,.1,5]);pon(m(0xfff4e4,5),[-9.8,2,3],[.1,5,4]);pon(m(0xe6f0ff,4),[9.8,2,-3],[.1,6,5]);pon(m(0xffffff,3),[2,3,9.8],[7,3,.1]);pon(m(0x33373b,.5),[0,-6.8,0],[19,.1,19]);
 const p=new THREE.PMREMGenerator(Ren),t=p.fromScene(s,.03).texture;p.dispose();return t}
/* un solo motor 3D para todos los dibujos: el navegador limita cuántos puede haber */
let T=null;
function taller(){let Ren;try{Ren=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch{return T=false}
 Ren.debug.checkShaderErrors=false;/* preguntar por los errores obliga a esperar a la tarjeta */
 const sc=new THREE.Scene(),gr=new THREE.Group(),cm=new THREE.OrthographicCamera(-1,1,1,-1,1,9000),mat=(c,o)=>new THREE.MeshStandardMaterial({color:lineal(c),roughness:.6,metalness:0,envMapIntensity:.62,...o});sc.add(gr);sc.environment=estudio(Ren);
 Ren.outputEncoding=THREE.sRGBEncoding;Ren.toneMapping=THREE.ACESFilmicToneMapping;Ren.toneMappingExposure=1.05;Ren.shadowMap.enabled=true;Ren.shadowMap.type=THREE.PCFSoftShadowMap;
 const sol=new THREE.DirectionalLight(0xffffff,1.15);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);sol.shadow.radius=3;sol.shadow.normalBias=1.5;sc.add(sol,sol.target);
 const som=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShadowMaterial({opacity:.24,depthWrite:false}));som.rotation.x=-Math.PI/2;som.receiveShadow=true;sc.add(som);
 T={Ren,sc,gr,cm,sol,som,fotos:new Map(),verde:mat(0x3fae9c,{roughness:.42}),azul:mat(0x2463b4,{roughness:.36}),nar:mat(0xe8791a,{roughness:.36}),acero:mat(0xc4ccd2,{roughness:.25,metalness:.75}),osc:mat(0x59636c)};
 Ren.domElement.addEventListener('webglcontextlost',()=>{T=null;GEO.clear()});return T}
/* piezas: una lista de {t: 'tramo' | 'barra' | 'gira' | 'funda' | 'acero' | 'base' | 'dedo', a, b, r, e} en unidades del dibujo. u: hacia arriba; h: hacia dónde mira la cámara; v: {der, arr, cam, s, ox, oy, W, H} */
const hay3=()=>T!==false&&typeof THREE!='undefined'&&!!(T||taller());
function pinta(piezas,u,h,v,noche,suelo,D){
 const K=100,k=[u[1]*h[2]-u[2]*h[1],u[2]*h[0]-u[0]*h[2],u[0]*h[1]-u[1]*h[0]],w=p=>[dot(p,k)*K,dot(p,u)*K,dot(p,h)*K],{gr,cm,Ren,sol,som,verde,azul,nar,acero,osc}=T,up=new THREE.Vector3(0,1,0);gr.clear();
 /* largo: null, la pieza mide lo que haya de a a b y ya está hecha a medida; si no, se estira */
 const pon=(g,m,a,b,r,e,y)=>{const A=new THREE.Vector3(...w(a)),d=new THREE.Vector3(...w(b)).sub(A),n=d.length(),R=r*K;if(n<1e-6)return;const o=new THREE.Mesh(g,m);o.position.copy(A).addScaledVector(d,.5);d.normalize();let x=e&&new THREE.Vector3(...w(e));if(x){x.addScaledVector(d,-x.dot(d));if(x.length()<1e-3)x=null}
  if(x){x.normalize();o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,d,x.clone().cross(d)))}else o.quaternion.setFromUnitVectors(up,d);o.scale.set(R,y?R:n,R);o.castShadow=o.receiveShadow=true;gr.add(o)};
 const cil=(m,a,b,r,bo=.1)=>{const q=Math.round(lar(a,b)/r*50)/100;if(q>0)pon(geo('c'+q+'_'+bo,()=>torno([[0,-q],[1,-q],[1,q],[0,q]],bo)),m,a,b,r,null,true)};
 for(const{t,a,b,r,e}of piezas){
  if(t=='tramo')cil(verde,a,b,r,.1);
  if(t=='barra')pon(geo('cuadro',()=>{const g=cuadro(.12);g.scale(1,1,.68);return g}),verde,a,b,r,e);
  if(t=='dedo')pon(geo('dedo',()=>cuadro(.25)),osc,a,b,r,e);
  if(t=='gira')cil(azul,a,b,r,.1);
  if(t=='acero')cil(acero,a,b,r,.25);
  /* la funda es un tubo: se ve el hueco por el que pasa la barra */
  if(t=='funda'){const q=Math.round(lar(a,b)/r*50)/100;pon(geo('f'+q,()=>torno([[.5,0],[.5,-q],[1,-q],[1,q],[.5,q],[.5,0]],.1)),nar,a,b,r,null,true)}
  if(t=='base')cil(osc,a,b,r,.06)}
 const cj=new THREE.Box3().setFromObject(gr),ce=cj.getCenter(new THREE.Vector3()),R0=cj.getSize(new THREE.Vector3()).length()/2*1.05,C=sol.shadow.camera;sol.target.position.copy(ce);sol.position.set(ce.x-R0*.5,ce.y+R0*1.9,ce.z+R0*.6);C.left=C.bottom=-R0;C.right=C.top=R0;C.near=1;C.far=R0*4;C.updateProjectionMatrix();
 som.visible=!!suelo;if(suelo){som.position.set(ce.x,w(suelo)[1],ce.z);som.scale.set(R0*5,R0*5,1);som.material.opacity=noche?.45:.13}
 /* visto desde arriba, el panel del techo se refleja de lleno: se baja la luz para que no se coma los colores */
 const ar=Math.max(0,Math.abs(dot(v.cam,u))-.6)/.4;sol.intensity=1.15-.45*ar;for(const m of[verde,azul,nar,acero,osc])m.envMapIntensity=.62-.3*ar;
 /* la misma cámara que el dibujo de encima: v.s píxeles por unidad y el origen en (ox, oy) */
 const f=K/v.s,Z=Ren.getSize(new THREE.Vector2());if(Z.x!=v.W||Z.y!=v.H||Ren.getPixelRatio()!=D)Ren.setDrawingBufferSize(v.W,v.H,D);
 cm.left=-v.ox*f;cm.right=(v.W-v.ox)*f;cm.top=v.oy*f;cm.bottom=-(v.H-v.oy)*f;const q=w(v.cam),L=R0*3+ce.length();cm.near=1;cm.far=L*2;cm.position.set(...q.map(x=>x*L/K));cm.up.set(...w(v.arr).map(x=>x/K));cm.lookAt(0,0,0);cm.updateProjectionMatrix();
 Ren.render(T.sc,cm);return Ren.domElement}
function foto(p,u,h,v,noche,suelo){if(!hay3())return null;const clave=JSON.stringify([p,v,noche],(_,x)=>typeof x=='number'?+x.toFixed(4):x),y=T.fotos.get(clave);if(y)return y;
 const x=pinta(p,u,h,v,noche,suelo,Math.min(2,Math.max(1.5,devicePixelRatio))).toDataURL('image/webp',.92);if(T.fotos.size>80)T.fotos.clear();T.fotos.set(clave,x);return x}
/* el dibujo que se mueve: se copia al lienzo c, con los puntos justos para el tamaño que tiene en la pantalla */
function vivo(c,...a){if(!hay3())return false;const v=a[3],k=Math.min(c.clientWidth/v.W,c.clientHeight/v.H)||1,D=Math.round(Math.max(1,Math.min(3,k*devicePixelRatio))*50)/50,o=pinta(...a,D);if(c.width!=o.width||c.height!=o.height){c.width=o.width;c.height=o.height}const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(o,0,0);c.hecho=a;return true}
/* prepara el 3D un poco antes de que haga falta, porque la primera vez es la que tarda */
let listo=false;const calienta=()=>{if(listo)return;listo=true;setTimeout(()=>{if(!T&&hay3()){const p=[0,0,0],q=[0,0,1];pinta(['tramo','barra','gira','funda','acero','base'].map(t=>({t,a:p,b:q,r:.2,e:[1,0,0]})),q,[1,0,0],{der:[0,1,0],arr:q,cam:[1,0,0],s:100,ox:100,oy:200,W:460,H:330},false,p,1.5)}},250)};
/* cada imagen recuerda con qué se hizo, para repintarla al cambiar de modo oscuro sin tocar el resto de la página */
let num=0;const HE=new Map(),haz=(p,u,h,v,o,s)=>{const x=foto(p,u,h,v,o,s);if(!x)return null;if(HE.size>300)HE.delete(HE.keys().next().value);HE.set(++num,[p,u,h,v,s]);return[x,num]};
const tema=o=>{document.querySelectorAll('canvas.vivo').forEach(c=>{const a=c.hecho;if(a){a[4]=o;vivo(c,...a)}});document.querySelectorAll('image[data-f]').forEach(e=>{const a=HE.get(+e.dataset.f),x=a&&foto(...a.slice(0,4),o,a[4]);if(x)e.setAttribute('href',x)})};
return{foto:haz,vivo,calienta,tema}})();

// robot del examen con q4 en Z: geometría aparte, inversa, piezas sueltas y la tabla con signos menos que da la figura del examen
const fs=require('fs');
require('./lib.js')(async({abre})=>{const mal=[],p=await abre(1366,900,1,mal);let n=0;const ok=(c,t)=>{n++;if(!c)mal.push(t)},T=s=>p.innerText(s);
await p.click('#r-examen');const s=await p.evaluate(()=>sim.sol(sim.est(),'d'));
const g=await p.evaluate(()=>{const R=sim.ROB[0],r=Math.PI/180,[a,b,c,d]=sim.L;let m=0;for(let i=0;i<300;i++){const q=[0,0,0,0].map(()=>Math.random()*360-180),J=sim.jaco(R,q),w=(x,y,t)=>[x*Math.cos(t*r)-y*Math.sin(t*r),x*Math.sin(t*r)+y*Math.cos(t*r)],A=w(0,a,q[0]),B=w(c,b,q[0]+q[1]),D=w(d,0,q[0]+q[1]+q[3]);
 const P=[A[0]+B[0]+D[0],A[1]+B[1]+D[1],q[2]],M=[A[0]+B[0],A[1]+B[1],q[2]];m=Math.max(m,...P.map((v,i)=>Math.abs(v-J.pe[i])),...M.map((v,i)=>Math.abs(v-J.mu[i])))}
 const h=sim.jaco(R,[0,0,0,0]);return{m,pe:h.pe,mu:h.mu,e:sim.euler(h.T[3])}});console.log('geometría',JSON.stringify(g));ok(g.m<1e-9,'geometría');
const m=s.replace(/A01 = [^\n]*/,'A01 = rotaZ(q1-90)*tras(0,0,0)    *tras(-L1,0,0)*rotaX(0);').replace(/A12 = [^\n]*/,'A12 = rotaZ(q2)   *tras(0,0,0)    *tras(-L2,0,0)*rotaX(0);').replace(/A23 = [^\n]*/,'A23 = rotaZ(90)   *tras(0,0,q3)   *tras(L3,0,0) *rotaX(0);');
const f=__dirname+'/../matlab/examen/directa_figura_en_home.m';fs.writeFileSync(f,m+'\n');
await p.setInputFiles('#i-car',f);await p.waitForTimeout(200);
await p.click('#f-j');await p.fill('#cod',await p.evaluate(()=>sim.sol(sim.est(),'j')));await p.click('#f-i');await p.fill('#cod',await p.evaluate(()=>sim.sol(sim.est(),'i')));await p.click('#f-d');await p.waitForTimeout(300);
await p.click('#b-eva');ok(((await T('#sal')).match(/50\/50/g)||[]).length==6,'nota '+await T('#sal'));console.log((await T('#sal')).split('\n').slice(-2).join(' '));
const foto=async(sel,f)=>{await p.locator(sel).scrollIntoViewIfNeeded();await p.waitForTimeout(200);await p.locator(sel).screenshot({path:f})};
await p.click('#b-gra');await p.waitForTimeout(500);await foto('#view','h1.png');await p.click('#b-sue');console.log(await T('#dif'));await p.click('#b-ejes');await p.click('#b-sil2');await foto('#view','h3.png');await p.click('#b-ejes');await p.click('#b-sil2');
await p.reload();await p.waitForTimeout(400);ok(await T('#b-sue')=='Unir piezas','se recuerda');
await p.evaluate(s=>{sim.COD['examen/d']=s},s);await p.click('#v-tuy');
const d=await p.evaluate(()=>{const V=document.querySelectorAll('#view canvas')[1],b=document.getElementById('b-sue'),F=()=>{sim.pon(sim.q());const c=document.createElement('canvas');c.width=V.width;c.height=V.height;const x=c.getContext('2d');x.drawImage(V,0,0);return x.getImageData(0,0,c.width,c.height).data},r=[];
 for(const Q of[[0,0,0,0,0,0],[30,-50,80,40,0,0],[-100,70,-90,-30,0,0]]){sim.pon(Q);const a=F();b.click();const z=F();b.click();let n=0;for(let i=0;i<a.length;i++)if(Math.abs(a[i]-z[i])>40)n++;r.push(n)}return r});console.log('soltar con la solución',d);ok(Math.max(...d)<400,'la solución se rompe: '+d);
await p.click('#m-sol');await p.click('#f-i');await p.evaluate(()=>sim.pon([20,-30,40,25,0,0]));console.log(await T('#paso'));await p.click('#v-rob');await p.evaluate(()=>sim.pon([0,0,0,40,0,0]));await foto('#view','h4.png');
await p.click('#r-scara');ok(!await p.isVisible('#b-sue'),'solo en el examen');
console.log(mal.length?'MAL\n'+mal.join('\n'):'examen: todo bien ('+n+')')});

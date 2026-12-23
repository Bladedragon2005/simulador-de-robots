// el dibujo de tu brazo: se estropea cada dato de cada tabla DH y se mira si el simulador lo ve y señala la fila
require('./lib.js')(async({abre})=>{const p=await abre(1280,900);
const r=await p.evaluate(()=>{const out=[],mal=[],azar=a=>a[Math.floor(Math.random()*a.length)];let casos=0,igualesN=0,tMax=0;const cuentaTipos={},textos=new Set();
 const plano=s=>s.replace(/<[^>]*>/g,''),I=[0,1,2,3,4,5];
 for(const R of sim.ROB){sim.elige(R);const n=R.t.length,z=I.map(()=>0),B=R.f(z);
  const filas=B.map((b,i)=>{const e=z.map((_,j)=>+(j==i)),f=R.f(e)[i];return{t0:b[0],tq:f[0]-b[0],d0:b[1],dq:f[1]-b[1],a:b[2],al:b[3],q:i+1}});
  const cod=(F,o={})=>'function [T, posicionTCP, orientacionEulerTCP, puntoMunyeca] = cinematicaDirecta(q)\nT = cell(1,6);\n'+F.map((f,i)=>`A = rotaZ(${f.tq}*q(${f.q})+${f.t0})*tras(0,0,${f.dq}*q(${f.q})+${f.d0})*tras(${f.a},0,0)*rotaX(${f.al});\nT{${i+1}} = ${i&&o.suelto!=i?`T{${i}}*`:''}A;`).join('\n')+`\nposicionTCP = T{${n}}(1:3,4);\norientacionEulerTCP = rot2euler(T{${n}});\npuntoMunyeca = [posicionTCP; 1];\nend`;
  const mira=(c,Q=z)=>{sim.COD[R.id+'/d']=c;const t=performance.now(),b=sim.brazo(Q);tMax=Math.max(tMax,performance.now()-t);if(b.no)return{b,no:b.no};const J=sim.jaco(R,Q),k=1;const pra=plano(sim.sinPistas(b)).trim();if(pra!='En color, tu brazo. La silueta gris es el robot.')mal.push(R.n+' practicando dice: '+pra);textos.add(pra);return{b,J,txt:plano(sim.cuenta(b,J)),arm:sim.mias(b,k,J)}};
  const nota=c=>{sim.COD[R.id+'/d']=c;const r=sim.evaluar(sim.mot(),['d']);return r.e.d?'error '+r.e.d.message:Math.min(r.d[0],r.d[1])};
  // bien: la solución oficial y la misma tabla escrita de otra forma
  for(const c of[sim.sol(R,'d'),cod(filas)]){const x=mira(c);if(x.no||!x.b.ex.ok||x.b.ex.pero||nota(c)!=50)mal.push(R.n+' correcta: '+(x.no||x.txt))
   else{// con la tabla correcta tu brazo ocupa lo mismo que el robot
    for(let v=0;v<20;v++){sim.pon(I.map(i=>+((Math.random()*2-1)*Math.min(R.lim[i]??180,180)).toFixed(1)));const Q=sim.q(),y=mira(c,Q),ref=sim.piezas(y.J.T,R.ex?.0+ (850/850):1);
     const lejos=(A,B)=>Math.max(...A.map(s=>Math.min(...B.map(t=>[0,.5,1].reduce((m,u)=>Math.max(m,Math.min(...[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1].map(w=>Math.hypot(...[0,1,2].map(i=>s[0][i]+(s[1][i]-s[0][i])*u-(t[0][i]+(t[1][i]-t[0][i])*w)))))),0)))));
     const d=lejos(ref,y.arm);if(d>60){mal.push(R.n+' dibujo distinto con la tabla buena: '+d.toFixed(1)+' '+JSON.stringify(Q));break}}sim.pon(z)}}
  // una cosa mal cada vez
  const prueba=(que,i,F,o)=>{casos++;const c=cod(F,o),x=mira(c),nt=nota(c),et=`${R.n} fila ${i}-${i+1} ${que}`;if(x.no){mal.push(et+' '+x.no);return}
   const e=x.b.ex,txt=x.txt;if(/undefined|NaN|null|\[object/.test(txt))mal.push(et+' texto: '+txt);if(x.arm.flat(2).some(v=>typeof v=='number'&&!Number.isFinite(v)))mal.push(et+' NaN en el dibujo');
   if(nt==50){igualesN++;if(!e.ok)mal.push(et+' da 50/50 y dice: '+txt);return}
   if(e.ok){mal.push(et+' da '+nt+'/50 y dice que está bien');return}
   cuentaTipos[e.tipo+(e.como?'-'+e.como:'')]=(cuentaTipos[e.tipo+(e.como?'-'+e.como:'')]||0)+1;
   if(!(e.de<=i+1&&i+1<=e.i))mal.push(et+` señala ${e.de}..${e.i}: `+txt);
   else if(e.i-e.de>1||Math.random()<.02)out.push(et+' -> '+txt);
   // se tiene que ver en alguna posición
   let ve=0;for(let v=0;v<4&&!ve;v++){const Q=I.map(()=>Math.random()*160-80),y=mira(c,Q),S=y.b.T,D=(A,B)=>Math.max(...[0,1,2].flatMap(r=>[0,1,2,3].map(c=>Math.abs(A[r][c]-B[r][c])/(c==3?100:1))));if(S.some((A,k)=>D(A,y.J.T[k])>.03)||y.b.tcp&&D(y.b.tcp,y.J.T.at(-1))>.03)ve=1}if(!ve)mal.push(et+' no se ve')};
  filas.forEach((f,i)=>{const con=x=>filas.map((g,j)=>j==i?{...g,...x}:g);
   for(const v of[90,-90,180])prueba('θ'+(v>0?'+':'')+v,i,con({t0:f.t0+v}));for(const v of[90,-90,180])prueba('α'+(v>0?'+':'')+v,i,con({al:f.al+v}));
   for(const v of[50,-70])prueba('d'+(v>0?'+':'')+v,i,con({d0:f.d0+v}));prueba('a+50',i,con({a:f.a+50}));if(f.a)prueba('a=0',i,con({a:0}));if(f.d0)prueba('d=0',i,con({d0:0}));
   prueba('signo',i,con({tq:-f.tq,dq:-f.dq}));prueba('sin q',i,con({tq:0,dq:0}));prueba('q en el otro sitio',i,con({tq:f.dq,dq:f.tq}));prueba('otra q',i,con({q:(i+1)%n+1}));prueba('doble q',i,con({tq:2*f.tq,dq:2*f.dq}));if(i)prueba('suelto',i,filas,{suelto:i})});
  delete sim.COD[R.id+'/d']}
 return{textos:[...textos],casos,igualesN,cuentaTipos,tMax:tMax.toFixed(1),mal:mal.slice(0,60),nmal:mal.length,out:out.slice(0,45)}});
console.log(JSON.stringify({...r,mal:0,out:0}));console.log('--- MAL',r.nmal);console.log(r.mal.join('\n'));console.log('--- ejemplos');console.log(r.out.join('\n'));
});

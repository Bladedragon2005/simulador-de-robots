// robots inventados: node t24.js [desde] [cuántos]. Cada uno con su solución a 50/50 y la J contra la derivada numérica
const de=+process.argv[2]||1000,cu=+process.argv[3]||300;
require('./lib.js')(async({abre})=>{const p=await abre(1100,900);const r=await p.evaluate(([de,cu])=>{const mal=[],tip={};let n=0,err=0;const t0=performance.now();
 for(let s=de;s<de+cu;s++){let R;try{R=sim.inventa(s)}catch(e){mal.push(s+' '+e.message);continue}if(!R){mal.push(s+' no sale');continue}n++;tip[R.t]=(tip[R.t]||0)+1;
  sim.ROB.push(R);try{sim.elige(R);const e=sim.evaluar(sim.motSol(),['d','i','j']),v=[...e.d,...e.i,e.j];if(Object.keys(e.e).length||v.some(x=>x!=50))mal.push(s+' '+R.t+' '+v+' '+Object.values(e.e).map(x=>x.linea+': '+x.message));
   const Q=R.lim.map(l=>(Math.random()*2-1)*Math.min(l,170)),J=sim.jaco(R,Q),h=1e-4;R.lim.forEach((_,i)=>{const a=[...Q],b=[...Q];a[i]+=h;b[i]-=h;const A=sim.jaco(R,a).pe,B=sim.jaco(R,b).pe,k=2*h*(R.t[i]=='P'?1:Math.PI/180);A.forEach((x,j)=>{const d=Math.abs((x-B[j])/k-J.cols[i][j]);err=Math.max(err,d);if(d>1e-2)mal.push(s+' J '+i)})});
   if(/undefined|NaN|null/.test(JSON.stringify([R.tb,R.inv,R.co,R.no])))mal.push(s+' texto')}catch(e){mal.push(s+' '+R.t+' '+e.message)}sim.ROB.pop()}sim.elige(sim.ROB[0]);
 return{n,tip,err,ms:(performance.now()-t0)/n,mal:mal.slice(0,12),nm:mal.length}},[de,cu]);console.log(JSON.stringify(r))});

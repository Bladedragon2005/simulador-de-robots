// con la tabla buena, tu brazo y el robot en gris tienen que ocupar exactamente lo mismo: si no, el gris asomaría y parecería que algo falla
require('./lib.js')(async({abre})=>{const p=await abre(1280,900);
const r=await p.evaluate(()=>{const mal=[],I=[0,1,2,3,4,5];let n=0;const peor={};
 for(const[R,l]of[...sim.ROB.map(r=>[r]),[sim.ROB[0],[250,120,180,60]],[sim.ROB[0],[600,0,300,250]]]){const L0=sim.L&&[...sim.L];sim.elige(R);if(l)l.forEach((x,i)=>sim.L[i]=x);const k=R.ex?Math.max(.3,sim.L.reduce((a,b)=>a+b)/850):1,c=sim.sol(R,'d');sim.COD[R.id+'/d']=c;let pe=0,dif='';
  for(let v=0;v<40;v++){sim.pon(I.map(i=>v?+((Math.random()*2-1)*(R.lim[i]??180)).toFixed(1):0));const Q=sim.q(),b=sim.brazo(Q),J=sim.jaco(R,Q);if(b.no||!b.ex.ok||b.ex.pero){mal.push(R.n+' '+(b.no||JSON.stringify(b.ex)));break}
   const A=sim.mias(b,k,J),B=sim.piezas(J.T,k,true);n++;
   // cada pieza tuya, con la más parecida de las del robot, y al revés
   const D=(s,t)=>Math.max(Math.hypot(...[0,1,2].map(j=>s[0][j]-t[0][j])),Math.hypot(...[0,1,2].map(j=>s[1][j]-t[1][j])))+(s[2]!=t[2]?1e4:0)+Math.abs(s[3]-t[3])*100;
   for(const[X,Y,q]of[[A,B,'tuya'],[B,A,'del robot']])X.forEach((s,i)=>{const d=Math.min(...Y.map(t=>D(s,t)));if(d>pe){pe=d;dif=`pieza ${q} ${i} de ${X.length}/${Y.length}: ${JSON.stringify(s.map(z=>Array.isArray(z)?z.map(w=>+w.toFixed(1)):z))} en ${JSON.stringify(Q)}`}})}
  peor[R.n+(l?' '+l:'')]=pe.toFixed(4)+(pe>.01?' · '+dif:'');sim.pon(I.map(()=>0));delete sim.COD[R.id+'/d'];if(l)L0.forEach((x,i)=>sim.L[i]=x)}
 return{n,peor,mal}});console.log(JSON.stringify(r,null,1))});

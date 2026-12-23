// cuánto tarda: mover un deslizador, escribir y un bucle sin fin (con el procesador frenado 4 veces, como un móvil)
require('./lib.js')(async({abre})=>{const p=await abre(390,800,2);const cdp=await p.context().newCDPSession(p);
const med=async()=>p.evaluate(()=>{const R=sim.ROB.find(r=>r.id=='aleatorio-2');sim.elige(R);const s=sim.sol(R,'d'),t=f=>{const a=performance.now();f();return +(performance.now()-a).toFixed(1)},r={};
 sim.COD['aleatorio-2/d']=s.replace('rotaX(90)','rotaX(0)');r.examinar=t(()=>sim.brazo([1,2,3,4,5,6]));const a=[];for(let i=0;i<30;i++)a.push(t(()=>sim.brazo([i,2,3,4,5,6])));a.sort((x,y)=>x-y);r.brazo=a[15];const b=[];for(let i=0;i<20;i++)b.push(t(()=>sim.pon([i,20,30,40,50,60])));b.sort((x,y)=>x-y);r.moverTodo=b[10];
 sim.COD['aleatorio-2/d']=s.replace('T = cell(1,6);','while true\nend\nT = cell(1,6);');r.bucle=t(()=>sim.brazo([1,2,3,4,5,6]));r.bucleOtra=t(()=>sim.brazo([1,2,3,4,5,7]));delete sim.COD['aleatorio-2/d'];return r});
console.log('normal',JSON.stringify(await med()));await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});console.log('frenado x4',JSON.stringify(await med()))});

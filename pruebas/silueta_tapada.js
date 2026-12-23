// con la directa buena, la silueta gris queda tapada del todo por tu brazo; con una tabla mal, se tiene que ver
require('./lib.js')(async({abre})=>{const mal=[],p=await abre(1100,900,1,mal);const res=await p.evaluate(()=>{
 const V=document.getElementById('view'),out={},boton=document.getElementById('b-sil');document.getElementById('v-tuy').click();
 const foto=()=>{const G=V.querySelectorAll('canvas')[1],c=document.createElement('canvas');sim.pon(sim.q());c.width=G.width;c.height=G.height;const x=c.getContext('2d');x.drawImage(G,0,0);return x.getImageData(0,0,c.width,c.height).data};
 const dif=()=>{const a=foto();boton.click();const b=foto();boton.click();let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])+Math.abs(a[i+3]-b[i+3])>24)n++;return n};
 for(const R of sim.ROB){sim.elige(R);const s=sim.sol(R,'d'),m=s.replace(/rotaX\((-?\d+)\)/,(_,v)=>`rotaX(${+v+90})`),r=[[],[]];
  [s,m].forEach((c,k)=>{sim.COD[R.id+'/d']=c;for(const Q of[[0,0,0,0,0,0],[35,-50,60,40,-70,25],[-120,80,-90,-30,45,100]]){sim.pon(Q.map((v,i)=>Math.max(-(R.lim[i]??360),Math.min(R.lim[i]??360,v))));r[k].push(dif())}});delete sim.COD[R.id+'/d'];out[R.n]=r}
 return out});
for(const[n,[b,m]]of Object.entries(res)){console.log(n.padEnd(16),'bien:',b.join(' '),'  mal:',m.join(' '));if(Math.max(...b)>12)mal.push(n+' asoma el gris con la tabla buena: '+b);if(Math.max(...m)<100)mal.push(n+' no se ve la silueta con la tabla mal: '+m)}
console.log(mal.length?'MAL\n'+mal.join('\n'):'silueta: todo bien')});

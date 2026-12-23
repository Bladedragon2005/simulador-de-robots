// practicando no se escapa ninguna pista: ni en los textos, ni en lo que se pinta encima del dibujo, ni al evaluar. En las soluciones siguen estando
require('./lib.js')(async({abre})=>{const mal=[],p=await abre(1360,900,1,mal);let n=0;const ok=(c,t)=>{n++;if(!c)mal.push(t)};
// las suposiciones del robot del examen dicen qué articulación tiene: solo con las soluciones
ok(!/prismática avance/.test(await p.innerText('#sec-m')),'medidas: pista practicando');await p.click('#m-sol');ok(/prismática avance/.test(await p.innerText('#sec-m')),'medidas: falta en soluciones');await p.click('#m-pra');
await p.evaluate(()=>{window.pint=[];const f=CanvasRenderingContext2D.prototype.fillText,a=CanvasRenderingContext2D.prototype.arc,d=CanvasRenderingContext2D.prototype.setLineDash;
 CanvasRenderingContext2D.prototype.fillText=function(t,...r){if(!/^bold/.test(this.font))return f.call(this,t,...r);pint.push([String(t),this.fillStyle]);return f.call(this,t,...r)};
 CanvasRenderingContext2D.prototype.fillRect=(g=>function(...r){if(/^bold/.test(this.font))pint.push(['caja',this.fillStyle]);return g.apply(this,r)})(CanvasRenderingContext2D.prototype.fillRect);
 CanvasRenderingContext2D.prototype.setLineDash=function(x){if(x.join()=='7,5')pint.push(['raya',this.strokeStyle]);return d.call(this,x)};
 CanvasRenderingContext2D.prototype.arc=function(x,y,r,...z){if(r==6)pint.push(['aro',this.strokeStyle]);return a.call(this,x,y,r,...z)}});
const PISTA=/Falla|Mira|fila \d|Sigue|girad|al revés|eje de q|línea morada|sobra|coincide|a \d+[.,]?\d* mm|T\{\d\}: su Z|está fuera|desplazad|va bien|llega bien/;
const vis=async q=>{const t=await p.evaluate(()=>[...['mini-t','dif','sal','av'].map(i=>document.getElementById(i).innerText)].join(' | '));return t};
const errores=[[/rotaX\((-?\d+)\)/,(_,v)=>`rotaX(${+v+90})`],[/rotaZ\(q1/,'rotaZ(-q1'],[/tras\(0, ?0, ?/,'tras(0,0,37+'],[/puntoMunyeca = [^\n]*/,'puntoMunyeca = [1;2;3;1];']];
let raras=0,conPista=0;
for(const id of await p.evaluate(()=>sim.ROB.map(r=>r.id))){await p.click('#r-'+id);const s=await p.evaluate(()=>sim.sol(sim.est(),'d'));
 for(const e of[null,...errores]){const c=e?s.replace(e[0],e[1]):s;if(e&&c==s)continue;raras++;
  await p.click('#m-pra');await p.fill('#cod',c);await p.waitForTimeout(290);await p.evaluate(()=>{pint.length=0});await p.click('#v-tuy');await p.click('#b-eva');await p.evaluate(()=>sim.pon([20,-30,40,25,-15,60]));
  const t=await vis(),x=await p.evaluate(()=>pint.splice(0)),q=id+' '+(e?String(e[1]).slice(0,30):'bien');
  ok(!PISTA.test(t.replace(/Tus ejes están bien: [^|]*/,'')),'texto '+q+': '+t.slice(0,300));ok(x.length>0&&x.every(([a,b])=>/^(\d|TCP|caja)$/.test(a)&&!/b3141f|a2149e/.test(b)),'dibujo '+q+': '+JSON.stringify(x.filter(([a,b])=>!/^(\d|TCP|caja)$/.test(a)||/b3141f|a2149e/.test(b)).slice(0,4)));
  await p.click('#m-sol');const ts=await vis(),y=await p.evaluate(()=>{pint.length=0;sim.pon([20,-30,40,25,-15,61]);return pint.splice(0)});
  if(e){if(PISTA.test(ts))conPista++;else mal.push('en soluciones falta la pista '+q+': '+ts)}else ok(/coincide/.test(ts),'bien '+q);
  if(e&&/rotaX/.test(String(e[0])))ok(y.some(([a])=>/^eje de q|^caja$/.test(a)),'dibujo en soluciones '+q);
  await p.click('#m-pra');const tv=await vis();ok(!PISTA.test(tv.replace(/Tus ejes están bien: [^|]*/,'')),'al volver '+q+': '+tv)}
 await p.click('#v-rob')}
console.log(mal.length?'MAL '+mal.length+'\n'+mal.slice(0,25).join('\n'):`practicar sin pistas: todo bien (${n} comprobaciones, ${raras} directas, ${conPista} con pista solo en soluciones)`)});

// 50/50 con un eje mal puesto: practicando se avisa sin decir cuál; en las soluciones sale la lista. El resultado no se borra al cambiar de pestaña
require('./lib.js')(async({abre})=>{const mal=[],p=await abre(1360,900,1,mal);let n=0;const ok=(c,t)=>{n++;if(!c)mal.push(t)};
await p.click('#r-examen');const s=await p.evaluate(()=>sim.sol(sim.est(),'d')),cam=a=>s.replace(/A01 = [\s\S]*?A34 = [^\n]*/,a);
const casos={'codo en la prismática (vale)':[cam(`A01 = rotaZ(q1)*tras(0,L1,0);
A12 = rotaZ(q2)*tras(L3,L2,0);
A23 = tras(0,0,q3);
A34 = rotaZ(q4)*tras(L4,0,0);`),/Tus ejes valen/],
'Z tumbada':[cam(`A01 = rotaZ(q1)*tras(0,L1,0);
A12 = rotaZ(q2)*tras(L3,L2,0)*rotaX(90);
A23 = tras(0,q3,0);
A34 = rotaX(-90)*rotaZ(q4)*tras(L4,0,0);`),/algún eje no está bien puesto/],
'T1 fuera':[cam(`A01 = rotaZ(q1);
A12 = tras(0,L1,0)*rotaZ(q2)*tras(L3,L2,0);
A23 = tras(0,0,q3);
A34 = rotaZ(q4)*tras(L4,0,0);`),/algún eje no está bien puesto/],
'falta T2':[s.replace(/T\{2\} = T\{1\}\*A12;/,'T{3} = T{1}*A12;').replace(/T\{3\} = T\{2\}\*A23;/,'T{3} = T{3}*A23;'),/le falta alguna matriz/],
'la buena':[s,/Tus ejes están bien/]};
for(const[q,[c,re]]of Object.entries(casos)){await p.fill('#cod',c);await p.waitForTimeout(300);await p.click('#b-eva');const a=await p.innerText('#sal'),d=await p.innerText('#mini-t');ok(re.test(a),'aviso '+q+': '+a.slice(-300));ok((a.match(/50\/50/g)||[]).length==3,'nota '+q);ok(q=='la buena'||!/T\{\d\}|q\d|mm/.test(a),'dice cuál '+q+': '+a);ok(d=='En color, tu brazo. La silueta gris es el robot.','texto '+q+': '+d);
 await p.click('#m-sol');const b=await p.innerText('#sal');ok(q=='la buena'?re.test(b):/T\{\d\}/.test(b)&&(b.match(/50\/50/g)||[]).length==3,'soluciones '+q+': '+b.slice(-300));console.log('·',q,'\n   practicar:',a.split('\n').slice(-2).join(' ').trim(),'\n   soluciones:',b.split('\n').slice(6).join(' ').trim(),'\n   dibujo:',await p.innerText('#mini-t'));await p.click('#m-pra');ok(await p.innerText('#sal')==a,'al volver '+q);
 if(q=='Z tumbada'){await p.evaluate(()=>document.getElementById('sec-k').scrollIntoView());await p.screenshot({path:'v1.png'})}}
console.log(mal.length?'MAL\n'+mal.join('\n'):'avisos al evaluar: todo bien ('+n+')')});

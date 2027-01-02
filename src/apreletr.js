/* ---------- cuentas con letras: qué significa cada una, la posición fila a fila y la jacobiana por los dos caminos ---------- */
/* una expresión es una lista de sumandos {k: número, f: factores}. lee: de texto a lista; esc: de lista a texto */
const TRI=x=>/^[sc]\d/.test(x),peso=x=>x[0]=='l'?0:x[0]=='q'?1:2,ordF=(a,b)=>peso(a)-peso(b)||a.slice(1).localeCompare(b.slice(1))||a.localeCompare(b);
const junta=p=>{const m=new Map();for(const{k,f}of p){const g=[...f].sort(ordF),i=g.join('*'),v=m.get(i);v?v.k+=k:m.set(i,{k,f:g})}return[...m.values()].filter(t=>t.k)};
const masL=(...p)=>junta(p.flat()),porL=(a,b)=>junta(a.flatMap(x=>b.map(y=>({k:x.k*y.k,f:[...x.f,...y.f]})))),negL=p=>p.map(t=>({...t,k:-t.k}));
const leeL=(s,def={})=>{const t=trozos(s);let i=0;const at=()=>{const x=t[i++];if(x=='('){const v=su();i++;return v}if(x=='-')return negL(at());return/^\d/.test(x)?junta([{k:+x,f:[]}]):def[x]?leeL(def[x],def):[{k:1,f:[x]}]},pr=()=>{let v=at();while(t[i]=='*'){i++;v=porL(v,at())}return v},su=()=>{let v=pr();while(t[i]=='+'||t[i]=='-')v=t[i++]=='+'?masL(v,pr()):masL(v,negL(pr()));return v};return su()};
const escL=p=>p.length?p.map(({k,f},i)=>(k<0?'-':i?'+':'')+[...(Math.abs(k)!=1||!f.length?[Math.abs(k)]:[]),...f].join('*')).join(''):'0';
/* s² + c² = 1 */
const pitL=p=>{p=junta(p);for(const a of p)for(const x of new Set(a.f.filter(x=>x[0]=='s'&&TRI(x)))){const c='c'+x.slice(1),sin=(f,y)=>{const g=[...f];for(let n=0;n<2;n++){const i=g.indexOf(y);if(i<0)return null;g.splice(i,1)}return g},r=sin(a.f,x);if(!r)continue;const b=p.find(t=>t.k==a.k&&(z=>z&&z.join()==r.join())(sin(t.f,c)));if(b)return pitL([...p.filter(t=>t!=a&&t!=b),{k:a.k,f:r}])}return p};
/* derivada respecto a q_i. En cada sumando solo hay un factor con esa q */
const conQ=(x,i)=>x=='q'+i||TRI(x)&&x.slice(1).includes(i),derL=(t,i)=>{const j=t.f.findIndex(x=>conQ(x,i));if(j<0)return null;const x=t.f[j],f=[...t.f];if(x[0]=='q')f.splice(j,1);else f[j]=(x[0]=='s'?'c':'s')+x.slice(1);return{k:x[0]=='c'?-t.k:t.k,f:f.sort(ordF)}};
const cruL=(a,b)=>[[1,2],[2,0],[0,1]].map(([i,j])=>masL(porL(a[i],b[j]),negL(porL(a[j],b[i]))));
const vL=v=>`(${v.map(p=>Q(typeof p=='string'?p:escL(p))).join(', ')})`,uL=p=>{const t=Q(escL(p));return p.length>1||p[0]?.k<0?`(${t})`:t};
/* ejes x y z de cada sistema, con letras. La prueba los compara con las matrices */
const EJL={
 rr:{x:['c1 s1 0','c12 s12 0'],z:['0 0 1','0 0 1']},
 codo:{x:['-s1 c1 0','-s1*c2 c1*c2 s2','-s1*c23 c1*c23 s23'],z:['c1 s1 0','c1 s1 0','c1 s1 0']},
 cil:{x:['c1 s1 0','c1 s1 0','c1 s1 0'],z:['0 0 1','-s1 c1 0','-s1 c1 0']},
 esf:{x:['c1 s1 0','c1*s2 s1*s2 c2','c1*s2 s1*s2 c2'],z:['-s1 c1 0','c1*c2 s1*c2 -s2','c1*c2 s1*c2 -s2']},
 scara:{x:['c1 s1 0','c12 s12 0','c12 s12 0','c12*c4+s12*s4 s12*c4-c12*s4 0'],z:['0 0 1','0 0 -1','0 0 -1','0 0 -1']},
 rprp:{x:['c1 s1 0','c1 s1 0','-s3*c1 -s3*s1 c3','-s3*c1 -s3*s1 c3'],z:['0 0 1','s1 -c1 0','c3*c1 c3*s1 s3','c3*c1 c3*s1 s3']},
 prpr:{x:['1 0 0','-s2 0 c2','-s2 0 c2','-s24 0 c24'],z:['0 -1 0','0 -1 0','0 -1 0','0 -1 0']},
 rpr:{x:['c1 s1 0','c1 s1 0','c3*c1 c3*s1 s3'],z:['0 0 1','s1 -c1 0','s1 -c1 0']},
 prr:{x:['1 0 0','c2 s2 0','c23 s23 0'],z:['0 0 1','0 0 1','0 0 1']},
 pol:{x:['-s1 c1 0','0 0 1','c3*c1 c3*s1 s3'],z:['c1 s1 0','s1 -c1 0','s1 -c1 0']},
 tum:{x:['1 0 0','-s2 c2 0','-s2 c2 0','c24 s24 0'],z:['0 0 1','c2 s2 0','0 0 1','0 0 1']}};
/* todos los sistemas de un robot con letras: x, y, z, origen */
const sisL=id=>{const r=RB[id],v=s=>s.split(' ').map(x=>leeL(x)),S=[{x:v('1 0 0'),y:v('0 1 0'),z:v('0 0 1'),o:v('0 0 0')}];r.dh.forEach((f,i)=>{const x=v(EJL[id].x[i]),z=v(EJL[id].z[i]),d=leeL(f[1]),a=leeL(f[2]),A=S[i];S.push({x,z,y:cruL(z,x).map(pitL),d,a,o:A.o.map((o,k)=>masL(o,porL(d,A.z[k]),porL(a,x[k])))})});return S};
/* coseno y seno de θ, que es q, q + 90° o q − 90° */
const csL=t=>{const m=/^q(\d)([+-]90)?$/.exec(t),n=m[1];return m[2]=='+90'?['-s'+n,'c'+n]:m[2]=='-90'?['s'+n,'-c'+n]:['c'+n,'s'+n]};
const igL=(a,b)=>a.map(escL).join()==b.map(escL).join();
/* la posición con letras, de un sistema al siguiente */
const pasoLetras=id=>{const r=RB[id],S=sisL(id),n=r.dh.length,ej=(l,i)=>`<i>${l}</i><sub>${i}</sub>`,cosL=t=>`cos(${t})`,senL=t=>`${Tx('sen')}(${t})`,P0=r.p.map(s=>leeL(s,r.def)),igual=S[n].o.every((o,k)=>escL(o)==escL(leeL(r.p[k])));
 return`<h4>${xp('D0')}</h4>`+facil('d5')+PX('D1','D2')+`<ol class="rec">${r.dh.map(([t,d,a,al],i)=>{const A=S[i],B=S[i+1],T=`<b>${Tx`Fila ${i+1}: del ${i} al ${i+1}`}.</b> `;if(d=='0'&&a=='0'&&i==n-1)return`<li>${T}${xp('D8')}</li>`;let h='';
  if(t=='0')h+=P(xp('D3'))+cuen(`${ej('x',i+1)} = ${ej('x',i)} = ${vL(B.x)}`);
  else{const[c,s]=csL(t).map(x=>leeL(x)),X=[0,1,2].map(k=>masL(porL(c,A.x[k]),porL(s,A.y[k]))),R=X.map(pitL),L=[`cos θ = ${cosL(Qg(t))} = ${Q(escL(c))}`,`${Tx('sen')} θ = ${senL(Qg(t))} = ${Q(escL(s))}`],dif=!igL(R,B.x);if(i)L.push(`${ej('y',i)} = ${ej('z',i)} × ${ej('x',i)} = ${vL(A.y)}`);L.push(`${ej('x',i+1)} = ${uL(c)}·${vL(A.x)} + ${uL(s)}·${vL(A.y)} = ${vL(R)}`);if(dif)L.push(`${ej('x',i+1)} = ${vL(B.x)}`);h+=P(`θ = ${Qg(t)}.`)+cuen(...L)+(/90/.test(t)?PX('D13'):'')+(i&&cruL(A.z,A.x).some((p,k)=>escL(p)!=escL(A.y[k]))?PX('D7'):'')+(dif?PX('D6'):'')}
  if(al=='0')h+=P(`${xp('D4')} ${z_(i+1)} = ${vL(B.z)}`);else if(al=='180')h+=P(xp('l180'))+cuen(`${z_(i+1)} = ${vL(B.z)}`);else h+=P(`${xp('D5')} α = ${al.replace('-','−')}°.${te('cru')}`)+cuen(`${z_(i+1)} = ${al=='90'?`${ej('x',i+1)} × ${z_(i)} = ${vL(B.x)} × ${vL(A.z)}`:`${z_(i)} × ${ej('x',i+1)} = ${vL(A.z)} × ${vL(B.x)}`} = ${vL(B.z)}`)+(cruL(al=='90'?B.x:A.z,al=='90'?A.z:B.x).some((p,k)=>escL(p)!=escL(B.z[k]))?PX('D7'):'');
  const M=[];if(d!='0')M.push([B.d,A.z]);if(a!='0')M.push([B.a,B.x]);
  h+=M.length?P(xp('D9'))+cuen(`${o_(i+1)} = ${o_(i)}${d!='0'?` + d·${z_(i)}`:''}${a!='0'?` + a·${ej('x',i+1)}`:''}`,`${o_(i+1)} = ${[vL(A.o),...M.map(([k,v])=>`${uL(k)}·${vL(v)}`)].join(' + ')}`,`${o_(i+1)} = ${vL(B.o)}`):P(xp('a0'));return`<li>${T}${h}</li>`}).join('')}</ol>`+(igual?PX('D11'):PX('D10')+cuen(`<i>P</i> = ${vL(r.p)}`,...Object.entries(r.def||{}).map(([k,v])=>`<i>${k}</i> = ${Q(v)}`)))};
/* la jacobiana con letras, por los dos caminos */
const jacLetras=id=>{const r=RB[id],S=sisL(id),n=r.dh.length,p=S[n].o,xyz='xyz',fin=(q,s)=>escL(q)==escL(leeL(s))?'':` = ${Q(s)}`,abr=Object.entries(r.def||{}).map(([k,v])=>`<i>${k}</i> = ${Q(v)}`);
 return`<h3>${xp('K0')}</h3>`+PX('K1')+tabla([Tx('Motor'),Tx('su z'),Tx('su origen')],[...r.T].map((_,i)=>[i+1,`${z_(i)} = ${vL(S[i].z)}`,`${o_(i)} = ${vL(S[i].o)}`]))+P(`<i>p</i> = ${vL(p)}`)+(abr.length?P(`${xp('La').replace(/^./,c=>c.toUpperCase())}: ${abr.join(', ')}`):'')+
 `<h4>${xp('K2')}</h4>`+PX('K3')+`<ol class="rec">${[...r.T].map((t,i)=>{const z=S[i].z,T=`<b>${Tx`Columna ${i+1}`}.</b> `;if(t=='P')return`<li>${T}${xp('K4')}${cuen(`${v_(i+1)} = ${z_(i)} = ${vL(z)}`,`${w_(i+1)} = (0, 0, 0)`)}</li>`;
  const d=p.map((q,k)=>pitL(masL(q,negL(S[i].o[k])))),C=cruL(z,d),R=C.map(pitL),pit=C.some((c,k)=>escL(c)!=escL(R[k]));
  return`<li>${T}${cuen(`<i>p</i> − ${o_(i)} = ${vL(d)}`,`${v_(i+1)} = ${z_(i)} × (<i>p</i> − ${o_(i)})`,...[[1,2],[2,0],[0,1]].map(([a,b],k)=>`${xyz[k]}: ${uL(z[a])}·${uL(d[b])} − ${uL(z[b])}·${uL(d[a])} = ${Q(escL(R[k]))}${fin(R[k],r.J[i][k])}`),`${w_(i+1)} = ${z_(i)} = ${vL(z)}`)}${pit?PX('D7'):''}</li>`}).join('')}</ol>`+
 `<h4>${xp('K5')}</h4>`+PX('K6')+cuen(...p.map((q,k)=>`<i>${xyz[k]}</i> = ${Q(escL(q))}`))+PX('K7')+(r.T.includes('P')?PX('K12'):'')+`<ol class="rec">${[...r.T].map((_,i)=>`<li><b>${Tx`Columna ${i+1}`}, ${Q('q'+(i+1))}.</b>${cuen(...p.map((q,k)=>{const D=q.map(t=>derL(t,i+1)),R=D.filter(Boolean);if(!R.length)return`${xyz[k]}: ${xp('K11')}`;return`${xyz[k]}: ${q.map((t,j)=>D[j]?`${Q(escL([t]))} ${xp('K10')} ${Q(escL([D[j]]))}`:'').filter(Boolean).join('; ')}. ${xp('K9')[0].toUpperCase()+xp('K9').slice(1)} ${Q(escL(junta(R)))}${fin(junta(R),r.J[i][k])}`}))}</li>`).join('')}</ol>`+PX('K8')};
/* qué significa cada letra. kind: d directa, j jacobiana; solo salen las que se usan en ese problema */
const TEOL=()=>new Map(['Lt','Lk','Lat','Lar','LT','LJ'].map(k=>[xp(k),TEOX[k]])),cajaL=f=>{const m=TEOL();return`<h3>${xp('L0')}</h3>`+tabla(null,f.map(([a,b])=>[a,b+(m.has(b)?te(m.get(b)):/^<i>c<\/i>/.test(a)?te('cor'):/^<i>s²/.test(a)?te('uno'):'')]))};
const filTri=t=>{const s=[...new Set(t.flatMap(trozos).filter(TRI).map(x=>x.slice(1)))].sort((a,b)=>a.length-b.length||a-b);return s.map((n,i)=>{const a=[...n].map(k=>Q('q'+k)).join(' + ');return[`${Q('c'+n)}, ${Q('s'+n)}`,`${n.length>1||!i?xp('Lc').replace(/^./,x=>x.toUpperCase())+' ':''}${Q('c'+n)} = cos${n.length>1?`(${a})`:' '+a}, ${Q('s'+n)} = ${Tx('sen')}${n.length>1?`(${a})`:' '+a}.${n.length>1?' '+Tx`El ${n} no es un solo número: son el ${n[0]} y el ${n[1]}. Quiere decir que sumas esos dos ángulos antes de hacer el coseno o el seno.`:''}`]})};
const filEl=id=>RB[id].l.map((_,i)=>[Q('l'+(i+1)),xp(EXPL[id+'.l'+(i+1)]?id+'.l'+(i+1):'rprp.l'+(i+1))]);
const leyenda=(id,k)=>{const r=RB[id],g=t=>[...r.T].map((x,i)=>x==t?Q('q'+(i+1)):'').filter(Boolean).join(', '),f=[[g('R'),xp('Lq')]],E=EJL[id];if(g('P'))f.push([g('P'),xp('Lp')]);const tr=[...r.p,...E.x.slice(0,r.dh.at(-1)[1]=='0'&&r.dh.at(-1)[2]=='0'?-1:undefined),...E.z,...Object.values(r.def||{}),...r.J.flat(),...(k=='d'?r.dh.filter((h,i)=>/q/.test(h[0])&&(h[1]!='0'||h[2]!='0'||i<r.dh.length-1)).flatMap(h=>csL(h[0])):[])].flatMap(s=>s.split(' '));
 const tt=id=='cil'||id=='esf'?null:id=='tum'?null:id=='pol'?['l3*c3','l3','c3',3]:id=='codo'||id=='prr'?['l2*c2','l2','c2',2]:id=='prpr'?['l5*c2','l5','c2',2]:id=='scara'?['l2*c1','l2','c1',1]:id=='rr'?['l1*c1','l1','c1',1]:['l4*c3','l4','c3',3];
 f.push(...filEl(id),...filTri(tr));if(tt)f.push([Q(tt[0]),`${xp('Lm')} ${Q(tt[1])} · cos ${Q('q'+tt[3])}`]);for(const[a,v]of Object.entries(r.def||{}))f.push([`<i>${a}</i>`,`${xp('La')}: ${Q(v)}`]);
 if(k=='d')f.push(['θ, d, a, α',xp('Lt')],['<i>x</i><sub>1</sub>, <i>z</i><sub>1</sub>, <i>o</i><sub>1</sub>…',xp('Lx')],['<sup>0</sup><i>A</i><sub>1</sub>…',xp('Q.A')],['<i>P</i>',xp('LP')]);
 else f.push(['<i>z</i>, <i>o</i>',xp('Lz')],['<i>p</i>',xp('Lpp')],['×',xp('Lk')],['<i>v</i>, <i>ω</i>',xp('Lv')],['<i>J</i>',xp('LJ')]);return cajaL(f)};
/* las letras de los problemas de inversa */
const LEYI={
 rr:()=>[[`<i>p</i><sub>x</sub>, <i>p</i><sub>y</sub>`,xp('Lxy')],[`${Q('q1')}, ${Q('q2')}`,xp('Lq')],...filEl('rr'),['<i>r</i>',xp('Lr')],['α, β, γ',xp('Lab')],...arcs()],
 codo:()=>[['<i>x</i>, <i>y</i>, <i>z</i>',xp('Lxy')],[`${Q('q1')}, ${Q('q2')}, ${Q('q3')}`,xp('Lq')],...filEl('codo'),['<i>s</i>',xp('Lss')],['<i>h</i>',xp('Lh')],['<i>r</i>',xp('Lr2')],['α, β, γ',xp('Lab')],...arcs()],
 cil:()=>[['<i>x</i>, <i>y</i>, <i>z</i>',xp('Lxy')],[Q('q1'),xp('Lq')],[`${Q('q2')}, ${Q('q3')}`,xp('Lp')],...filEl('cil'),['<i>s</i>',xp('Lss')],arcs()[0]],
 esf:()=>[['<i>x</i>, <i>y</i>, <i>z</i>',xp('Lxy')],[`${Q('q1')}, ${Q('q2')}`,xp('Lq')],[Q('q3'),xp('Lp')],...filEl('esf'),['<i>s</i>',xp('Lss')],['<i>h</i>',xp('Lh')],arcs()[0]],
 scara:()=>[['<i>p</i><sub>x</sub>, <i>p</i><sub>y</sub>, <i>p</i><sub>z</sub>',xp('Lxy')],[`${Q('q1')}, ${Q('q2')}`,xp('Lq')],[Q('q3'),xp('Lp')],['<i>a</i><sub>1</sub>, <i>a</i><sub>2</sub>',xp('La1')],[`|${Q('q2')}|`,xp('Labs')],...arcs()],
 mun:()=>[[`${Q('q4')}, ${Q('q5')}, ${Q('q6')}`,xp('Lq')],[`${Q('l4')}, ${Q('l6')}`,xp('L46')],['<i>p</i><sub>m</sub>',xp('Lpm')],['<i>R</i><sub>03</sub>, <i>R</i><sub>36</sub>, <i>R</i>',xp('LR')],['ᵀ',xp('LT')],['<i>r</i><sub>23</sub>',xp('Lrr')],...filTri(['c4','c5','c6']),['<i>p</i>, <i>z</i>',xp('Q.mz')],[Tx('arcsen'),xp('Q.as')],arcs()[0]]};
const arcs=()=>[['atan2(a, b)',xp('Lat')],['± arccos',xp('Lar')]];
/* el teorema del coseno, despejado sin saltarse pasos */
const despeja=(r2,a,b,q)=>PX('I1')+cuen(`<i>r</i>² = ${a}² + ${b}² − 2·${a}·${b}·cos γ`,`γ = 180° − ${q}, cos γ = −cos ${q}`,`<i>r</i>² = ${a}² + ${b}² + 2·${a}·${b}·cos ${q}`,`<i>r</i>² = ${r2}`)+PX('I2')+cuen(`2·${a}·${b}·cos ${q} = <i>r</i>² − ${a}² − ${b}²`,`cos ${q} = (<i>r</i>² − ${a}² − ${b}²) / (2·${a}·${b})`);

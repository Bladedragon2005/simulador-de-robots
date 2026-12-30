/* ---------- «Examen»: los cuatro ejercicios en el orden en que caen, con enlaces a lo que ya hay para practicar cada uno ----------
   Los títulos son los mismos textos que los de cada apartado. No se piden a APR porque dibujaría todas las pestañas; examen.js comprueba que coinciden */
const EXA=()=>[
[Tx('Representación espacial'),Tx('Girar y mover piezas, ángulos de Euler y pasar de un sistema a otro.'),
 [['p.mov',Tx('1. Espacial: mover una pieza')],['p.cam',Tx('2. Espacial: cámara, robot y útil')],['p.eul',Tx('3. Espacial: Euler')]],
 [['b.euler',Tx('7. Ángulos de Euler')],['b.homog',Tx('8. Giro y posición juntos')],['b.cadena',Tx('9. Pasar de un sistema a otro')]],
 [['b.matr',Tx('4. Multiplicar matrices')],['b.giros',Tx('5. Matrices de giro')],['b.orden',Tx('6. Varios giros seguidos')]]],
[Tx('Cinemática directa DH'),Tx('Colocar los ejes, sacar la tabla DH y calcular dónde está la punta.'),
 [['p.prr',Tx('4. Directa: robot PRR')],['p.pol',Tx('5. Directa: robot RPR')],['p.tum',Tx('6. Directa: robot PRPR tumbado')]],
 [['d.rr',Tx('1. Robot RR plano')],['d.codo',Tx('2. Brazo con codo (RRR)')],['d.cil',Tx('3. Cilíndrico (RPP)')],['d.esf',Tx('4. Esférico (RRP)')],['d.scara',Tx('5. SCARA, el del examen de 2019')],['d.rprp',Tx('6. RPRP con giro y corredera en el mismo eje')],['d.prpr',Tx('7. PRPR con tres motores en vertical')]],
 [['d.receta',Tx('La receta')],['d.fallos',Tx('Fallos que quitan puntos')]]],
[Tx('Cinemática inversa'),Tx('Te dan el punto y despejas cuánto se mueve cada motor, con todas las soluciones.'),
 [['p.irr',Tx('10. Inversa: robot RR')],['p.ipol',Tx('11. Inversa: robot RPR')]],
 [['i.rr',Tx('1. Robot RR plano')],['i.codo',Tx('2. Brazo con codo (RRR)')],['i.cil',Tx('3. Cilíndrico (RPP)')],['i.esf',Tx('4. Esférico (RRP)')],['i.scara',Tx('5. SCARA, el del examen de 2019')],['i.rpr',Tx('6. RPR con giro y corredera, el modelo de este año')],['i.mun',Tx('7. Robot de 6 motores: separar la muñeca')]],
 [['i.receta',Tx('La receta')],['b.trian',Tx('3. Triángulos para la inversa')]]],
[Tx('Jacobiana de un robot'),Tx('Sacar una columna por motor y usarlas para calcular velocidades.'),
 [['p.jprr',Tx('7. Jacobiana: robot PRR')],['p.jpol',Tx('8. Jacobiana: robot RPR')],['p.jtum',Tx('9. Jacobiana: robot PRPR tumbado')]],
 [['j.rr',Tx('1. Robot RR plano')],['j.codo',Tx('2. Brazo con codo (RRR)')],['j.cil',Tx('3. Cilíndrico (RPP)')],['j.esf',Tx('4. Esférico (RRP)')],['j.scara',Tx('5. SCARA, con las preguntas del examen de 2019')],['j.rprp',Tx('6. RPRP con giro y corredera en el mismo eje')],['j.prpr',Tx('7. PRPR con tres motores en vertical')],['j.rp',Tx('8. RP con dos puntos, el modelo de este año')]],
 [['j.receta',Tx('La receta')],['j.fallos',Tx('Cómo comprobarla')],['b.cruz',Tx('10. Producto vectorial')],['b.deriv',Tx('11. Derivar lo justo')]]]];
const lisE=(t,l,c)=>`<div class="${c}"><h4>${t}</h4><ul>${l.map(([r,n])=>`<li><a href="#${NOMAP[r[0]]}-${r.slice(2)}" data-ir="${r}">${deExamen(r)?'★ ':''}${n}</a></li>`).join('')}</ul></div>`;
APR.e=[()=>Tx('Examen'),()=>[['inicio',Tx('Los 4 ejercicios del examen'),P(Tx('Son 120 minutos y cada ejercicio vale 2,5 puntos, así que salen a unos 30 minutos por ejercicio. Pulsa uno para ir a él. Para volver aquí, pulsa «Volver al examen».'))+
 `<div class="exas">${EXA().map(([n,q,p,s,t],i)=>`<section class="exs"><h3>${Tx`Ejercicio ${i+1}. ${n}`} <small>${Tx`${'2,5'} puntos`}</small></h3>${P(q)}<div class="exg">${lisE(Tx('Ejercicios de práctica'),p,'exj')}${lisE(Tx('Resueltos paso a paso'),s,'')}${lisE(Tx('Si te atascas, la teoría'),t,'')}</div></section>`).join('')}</div>`+
 ojo(Tx('No puedes usar calculadora ni llevar tu propio formulario. En cada ejercicio te dan las fórmulas que consideren necesarias. Las que no vengan se dan por sabidas. Escribe tu nombre y apellidos y entrega el examen antes de salir.'))]]];
$('ap-c').addEventListener('click',e=>{const a=e.target.closest('[data-ir]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();const r=a.dataset.ir;VOL=[{k:'e',s:'inicio',r,y:a.getBoundingClientRect().top}];vePagina(r[0],r.slice(2));arriba();const h=$('ap-c').querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true})});
/* botón de arriba en los ejercicios de práctica y los resueltos: vuelve al examen aunque no se haya entrado desde allí */
const esEje=r=>EXA().some(x=>[...x[2],...x[3]].some(y=>y[0]==r));
$('ap-c').addEventListener('click',e=>{const b=e.target.closest('[data-alex]');if(!b)return;const r=b.dataset.alex;VOL=[];vePagina('e','inicio');const a=$('ap-c').querySelector(`[data-ir="${r}"]`);a.scrollIntoView({block:'center',behavior:'instant'});a.focus({preventScroll:true});brilla(a)});

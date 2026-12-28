/* ---------- chuleta: fórmulas y plantillas generales, nunca la solución de un robot. Solo se ve con el cheat mode encendido ---------- */
let CHE=false,chuK='d';
const hazCHU=()=>({p:APRE.hojaP(),t:APRE.hojaT(),
d:[Tx('Directa'),[[Tx('Una fila por articulación'),Tx('El orden es siempre Z, d, a, X: theta, d, a, alpha.'),'A01 = rotaZ(theta) * tras(0,0,d) * tras(a,0,0) * rotaX(alpha);'],
 [Tx('Si gira: q va en theta'),Tx('Si en Home ya está girada, le sumas ese ángulo: q1+90.'),'A01 = rotaZ(q1) * tras(0,0,d1) * tras(a1,0,0) * rotaX(90);'],
 [Tx('Si es prismática: q va en d'),Tx('Lo que mida cuando q vale 0 se suma ahí mismo: q2+d2.'),'A12 = rotaZ(0) * tras(0,0,q2+d2) * tras(0,0,0) * rotaX(0);'],
 [Tx('Cómo sacar cada casilla'),Tx('<ul><li><b>theta:</b> cuánto gira la X alrededor de la Z actual.</li><li><b>d:</b> cuánto avanzas por la Z actual.</li><li><b>a:</b> cuánto avanzas por la X nueva.</li><li><b>alpha:</b> cuánto gira la Z alrededor de la X nueva, para quedar en el eje del motor siguiente. Suele ser 0, 90, -90 o 180.</li></ul>')],
 [Tx('Acumular'),Tx('Empieza en T{1}: no hay T{0}.'),'T = cell(1,3);\nT{1} = A01;\nT{2} = T{1} * A12;\nT{3} = T{2} * A23;'],
 [Tx('Las tres salidas'),Tx('El 3 es el último sistema: pon el que toque.'),'posicionTCP = T{3}(1:3,4);\norientacionEulerTCP = rot2euler(T{3}(1:3,1:3));\npuntoMunyeca = [T{2}(1:3,4); 1];'],
 [Tx('Si la muñeca no es el origen de ningún T'),Tx('Retrocedes desde el TCP lo que mida el último tramo.'),'puntoMunyeca = [posicionTCP - d4*T{3}(1:3,3); 1];']]],
i:[Tx('Inversa'),[[Tx('1. Sacar los datos'),'','R = locDeseada(1:3,1:3);\np = locDeseada(1:3,4);'],
 [Tx('2. Ir a la muñeca'),Tx('Retrocedes el último tramo por la flecha que lo sigue. Si es la X, usa R(:,1).'),'pw = p - d4*R(:,3);'],
 [Tx('3. Los motores del brazo'),Tx('Mira cuál de estos casos es.<br><b>Giro de base:</b>'),'q1 = atan2d(pw(2), pw(1));'],
 ['',Tx('<b>Prismática:</b> es una resta.'),'q2 = pw(3) - d1;'],
 ['',Tx('<b>Brazo plano de dos tramos:</b> teorema del coseno. x e y son la muñeca vista desde el primer motor.'),'D = (x^2 + y^2 - l2^2 - l3^2) / (2*l2*l3);\nD = max(-1, min(1, D));\nq3 = atan2d(sqrt(1-D^2), D);\nq2 = atan2d(y,x) - atan2d(l3*sind(q3), l2+l3*cosd(q3));'],
 [Tx('4. Muñeca de tres giros'),Tx('Es lo que falta por girar desde el sistema 3.'),"T = cinematicaDirecta([q1 q2 q3 0 0 0]);\nr = T{3}(1:3,1:3)' * R;\nq5 = atan2d(hypot(r(1,3), r(2,3)), r(3,3));\nq4 = atan2d(r(2,3), r(1,3));\nq6 = atan2d(r(3,2), -r(3,1));"],
 ['',Tx('Vale si la fila de q4 tiene alpha -90 y la de q5 tiene 90.')],
 [Tx('5. La salida'),Tx('Las que no existan, a 0.'),'q_deseada = [q1 q2 q3 q4 q5 q6];']]],
j:[Tx('Jacobiana'),[[Tx('La plantilla'),Tx('Una columna por articulación. Cada una usa la z y la p del sistema anterior.'),"T = cinematicaDirecta(articulaciones);\nz0 = [0;0;1];      p0 = [0;0;0];\nz1 = T{1}(1:3,3);  p1 = T{1}(1:3,4);\nz2 = T{2}(1:3,3);  p2 = T{2}(1:3,4);\npe = T{3}(1:3,4);\n\nJ = zeros(6,3);"],
 [Tx('Si gira'),'','J(:,1) = [cross(z0, pe - p0); z0];'],[Tx('Si es prismática'),'','J(:,2) = [z1; 0; 0; 0];'],
 [Tx('Para no fallar'),Tx('<ul><li>La columna 1 usa z0 y p0. La 2, T{1}. La 3, T{2}.</li><li><b>pe</b> sale del mismo T que posicionTCP.</li><li>El tamaño es 6 por el número real de articulaciones: con cuatro, zeros(6,4).</li></ul>')]]],
r:['RAPID',[[Tx('La plantilla'),'','MODULE Examen\n  CONST robtarget P1 := [[x,y,z],[q1,q2,q3,q4],[0,0,0,0],[9E+09,9E+09,9E+09,9E+09,9E+09,9E+09]];\n\n  PROC main()\n    MoveJ Offs(P1,0,0,100), v200, z50, Hta1;\n    MoveL P1, v10, fine, Hta1;\n    SetDO DO1, 1;\n    WaitTime 0.5;\n    MoveL Offs(P1,0,0,100), v10, z50, Hta1;\n  ENDPROC\nENDMODULE'],
 [Tx('Hacia dónde apunta'),'AP'],
 [Tx('Del enunciado al código'),'<table class="apu"><tbody>'+[[Tx('punto a punto'),'MoveJ'],[Tx('en línea recta'),'MoveL'],[Tx('arco'),Tx('MoveC medio, final')],[Tx('parando'),'fine'],[Tx('precisión z50'),'z50'],[Tx('activar la salida 1'),'SetDO DO1, 1;'],[Tx('esperar 0,5 s'),'WaitTime 0.5;'],[Tx('esperar la entrada 1'),'WaitDI DI1, 1;']].map(([a,b])=>`<tr><th>${a}</th><td><code>${b}</code></td></tr>`).join('')+'</tbody></table>'],
 [Tx('Repetir'),Tx('La etiqueta lleva dos puntos y el GOTO no. El contador se declara con VAR num n := 0;'),'otra:\n  ! lo que se repite\n  n := n + 1;\n  IF n < 3 GOTO otra;'],
 [Tx('Otro ángulo'),Tx('El primer número es cos(ángulo/2). El sen(ángulo/2) va en la casilla del eje: 2ª X, 3ª Y, 4ª Z.')],
 [Tx('Para no fallar'),Tx('<ul><li>Cada movimiento lleva punto, velocidad, precisión y herramienta, en ese orden.</li><li>Offs suma en los ejes de la base. Te acercas por el lado contrario al que apunta.</li><li>Un círculo entero son dos MoveC.</li></ul>')]]]});let CHU=hazCHU();
function pintaChu(){const b=$('chu-c');$('chu-t').innerHTML=Object.entries(CHU).map(([k,[n]])=>`<button role="tab" data-k="${k}" id="ch-${k}" aria-selected="${k==chuK}">${n}</button>`).join('');
 const ap=Tx('<table class="apu"><thead><tr><th>Apunta a</th><th>Orientación</th><th>Acercarse a 100</th></tr></thead><tbody>')+APUNTA.map(r=>`<tr><th>${Tx(r[0]).split(',')[0]}<br><small>${Tx(r[1])}</small></th><td><code>${r[2].replace(/,/g,',<wbr>')}</code></td><td><code>${r[3].replace(/,/g,',<wbr>')}</code></td></tr>`).join('')+'</tbody></table>';
 b.innerHTML=CHU[chuK][1].map(([t,x,c])=>(t?`<h3>${t}</h3>`:'')+(x=='AP'?ap:!x?'':x[0]=='<'&&x[1]!='b'?x:`<p>${x}</p>`)+(c?Tx`<div class="chc"><pre>${html(Tcod(c))}</pre><button class="chb">Copiar</button></div>`:'')).join('');b.scrollTop=0}
/* al cambiar de fichero o de parte, la chuleta cambia sola */
const chuVa=()=>{const k=AP=='t'?'t':AP?'p':RAP.on?'r':fic;if(k!=chuK){chuK=k;if(CHE)pintaChu()}};
function ponChe(){document.body.classList.toggle('che',CHE);$('chu').hidden=!CHE;$('b-che').setAttribute('aria-checked',CHE);if(CHE)pintaChu();else $('chu-c').innerHTML=''}
$('b-che').onclick=()=>{CHE=!CHE;ponChe();if(CHE)$('aj').close();guarda()};$('chu-x').onclick=()=>{CHE=false;ponChe();guarda();$('b-aj').focus()};
$('chu-t').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){chuK=b.dataset.k;pintaChu();$('ch-'+chuK).focus()}});
$('chu-c').addEventListener('click',async e=>{const b=e.target;if(!b.matches('.chb'))return;const p=b.previousElementSibling;try{await navigator.clipboard.writeText(p.textContent);b.textContent=Tx('Copiado')}catch{getSelection().selectAllChildren(p);b.textContent=Tx('Seleccionado')}setTimeout(()=>b.textContent=Tx('Copiar'),1500)});

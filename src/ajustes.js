/* ---------- ajustes: la ventana que abre la rueda de arriba a la derecha. Guardar, cargar, modo oscuro, cheat mode, idioma y borrar todo el progreso ---------- */
const verAj=()=>{if($('aj').open)return;noTodo();$('aj-ok').textContent='';dice('');$('aj').showModal();$('b-aj').setAttribute('aria-expanded',true)};
$('b-aj').onclick=verAj;$('aj-x').onclick=()=>$('aj').close();$('aj').addEventListener('close',()=>{noTodo();$('b-aj').setAttribute('aria-expanded',false)});
/* pulsar fuera de la ventana la cierra */
$('aj').addEventListener('pointerdown',e=>{if(e.target==$('aj')){const r=$('aj').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('aj').close()}});
/* borrar todo el progreso, el de MATLAB y el de RAPID. La primera pulsación pregunta y la segunda borra. El código no se toca */
let tTodo=0;const noTodo=()=>{clearTimeout(tTodo);tTodo=0;$('b-todo').textContent=Tx('Borrar todo el progreso');$('b-todo').classList.remove('ya')};
$('b-todo').onclick=()=>{if(!tTodo){$('aj-ok').textContent='';$('b-todo').textContent=Tx('¿Seguro? Pulsa otra vez para borrarlo todo');$('b-todo').classList.add('ya');tTodo=setTimeout(noTodo,5000);return}
 noTodo();for(const k in PRO)PRO[k]={x:Date.now(),f:PRO[k].f};for(const k in APRE.TST)delete APRE.TST[k];if(AP=='t')APRE.pintaAp('t');toca(PROG);guarda();progreso();progresoR();pintaRobs();pintaEjs();$('aj-ok').textContent=Tx('Todo el progreso está borrado.')};
/* los datos que llevan texto (robots, ejercicios y chuleta) se hacen de nuevo en el idioma elegido */
function rehazDatos(){const inv=ROB.filter(r=>r.sem).map(r=>inventa(r.sem));ROB.splice(0,ROB.length,...hazROB(),...inv);R=ROB.find(r=>r.id==R.id)||ROB[0];EJS.splice(0,EJS.length,...hazEJS());EJ=EJS.find(e=>e.id==EJ.id)||EJS[0];CHU=hazCHU();motK=motSK='';bu=roto=null}
/* cambia toda la página al momento, sin recargar: se conservan el código, la posición y lo que tengas abierto */
function ponIdioma(l){if(!IDIOMAS.includes(l)||l==IDI)return;IDI=l;const u=ult,ru=rUlt,x=$('robs').scrollLeft;rPara();textosFijos();rehazDatos();ponTapar();noTodo();pintaRobs();$('robs').scrollLeft=x;pintaRobot();if(u!=null){ult=u;$('b-vac').textContent=Tx('Deshacer')}
 for(const i of['gmsg','aj-ok'])$(i).textContent='';if($('sin3d'))$('sin3d').textContent=Tx('Este navegador no puede mostrar el 3D. Los números y tu código sí funcionan.');
 if(RAP.on){abreEj(EJ);if(ru!=null){rUlt=ru;$('rb-vac').textContent=Tx('Deshacer')}}else pintaEjs();if(AP)APRE.pintaAp(AP);progreso();progresoR();donde();cargados();pintaVer();if(CHE)pintaChu();$('s-idi').value=l;guarda()}
$('s-idi').onchange=e=>ponIdioma(e.target.value);

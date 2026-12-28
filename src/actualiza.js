/* ---------- aviso de versión nueva. Solo en el simulador descargado (el .html suelto y el .exe): la página de Claude ya es siempre la última ----------
   Al abrirse lee el número de versión del package.json de GitHub. No envía nada del usuario, y sin internet no pasa nada */
const VERSION='{{VERSION}}',REPO='https://github.com/Bladedragon2005/simulador-de-robots',DESC=/^(file|content):$/.test(location.protocol);
let ULTIMA='',SALTA='';
const esVer=v=>typeof v=='string'&&/^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(v),corta=v=>v.replace(/\.0$/,'');
const masNueva=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number),i=x.findIndex((n,j)=>n!=y[j]);return i>=0&&x[i]>y[i]};
/* el .exe abre la página desde su carpeta SimuladorRobots, y ahí lo que hay que bajar es el .exe */
const esExe=/\/SimuladorRobots\/simulador\.html$/i.test(decodeURI(location.pathname));
function pintaVer(){const hay=!!ULTIMA&&masNueva(ULTIMA,VERSION),url=REPO+'/raw/main/simulador-pc-movil/'+(esExe?'SimuladorRobots.exe':'simulador_robots.zip');
 $('nueva').hidden=!hay||SALTA==ULTIMA;for(const i of['nu-baja','ver-baja'])$(i).href=url;$('ver-baja').hidden=!hay;
 $('nu-t').textContent=hay?Tx`Hay una versión nueva del simulador, la ${corta(ULTIMA)}. Tú tienes la ${corta(VERSION)}.`:'';
 $('nu-c').textContent=esExe?Tx('Descarga el programa y ábrelo en lugar del que tienes. Tu progreso se mantiene.'):Tx('Descárgala y pon el archivo en la misma carpeta, en lugar del que tienes. Antes, guarda tu progreso desde los ajustes por si acaso.');
 $('ver-t').textContent=Tx`Versión ${corta(VERSION)}`+(hay?Tx`. Ya está la ${corta(ULTIMA)}.`:ULTIMA?Tx('. Es la última.'):'.')}
$('nu-no').onclick=()=>{SALTA=ULTIMA;pintaVer();guarda();$('b-aj').focus()};
async function miraVer(){if(!DESC||navigator.onLine===false)return;
 try{const r=await fetch('https://raw.githubusercontent.com/Bladedragon2005/simulador-de-robots/main/package.json',{cache:'no-cache',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout?.(10000)});if(!r.ok)return;const v=(await r.json())?.version;if(esVer(v)){ULTIMA=v;pintaVer()}}catch{}}

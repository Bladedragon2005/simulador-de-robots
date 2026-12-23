// Ejecuta las pruebas de pruebas/ de tres en tres y enseña lo que dice cada una
// Uso: node herramientas/probar.js [nombre ...]   (sin nombres, todas menos las que necesitan Octave)
const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const D=path.join(__dirname,'../pruebas'),S=path.join(D,'salidas');fs.mkdirSync(S,{recursive:true});
const pide=process.argv.slice(2),todas=fs.readdirSync(D).filter(f=>f.endsWith('.js')&&!f.startsWith('lib')&&!f.startsWith('octave')).map(f=>f.slice(0,-3));
const cola=(pide.length?pide:todas).slice(),t0=Date.now();let rotas=0;
const una=()=>{const n=cola.shift();if(!n)return;const t=Date.now(),h=spawn('node',[path.join(D,n+'.js')],{cwd:S});let o='';
 h.stdout.on('data',d=>o+=d);h.stderr.on('data',d=>o+=d);
 h.on('close',c=>{const mal=c!=0||/^(ERR|MAL)/m.test(o);if(mal)rotas++;console.log(`\n== ${n} (${((Date.now()-t)/1000).toFixed(0)} s)${mal?' CON ERRORES':''}\n${o.trim()}`);una()})};
process.on('exit',()=>{console.log(`\n${rotas} con errores, ${((Date.now()-t0)/1000).toFixed(0)} s`);if(rotas)process.exitCode=1});
for(let i=0;i<3;i++)una();
